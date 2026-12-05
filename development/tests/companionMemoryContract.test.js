import test from "node:test";
import assert from "node:assert/strict";
import {
  MEMORY_CATEGORIES,
  MEMORY_SOURCES,
  MEMORY_STATES,
  createCompanionMemory,
  validateCompanionMemory,
  canAccessCompanionMemory,
  approveCompanionMemory,
  updateCompanionMemory,
  archiveCompanionMemory,
  exportCompanionMemory
} from "../../alive/companion/memoryContract.js";

const createdAt = "2026-11-29T20:00:00.000Z";
const approvedAt = "2026-11-29T20:01:00.000Z";
const nextApproval = "2026-11-29T21:00:00.000Z";

function makeMemory(overrides = {}) {
  return createCompanionMemory({
    memoryId: "memory-001",
    identityId: "identity-hero-001",
    ownerId: "owner-001",
    category: "preference",
    content: "The owner prefers a calm, direct planning style.",
    source: "owner-stated",
    ownerApproved: true,
    createdAt,
    approvedAt,
    tags: ["planning", "planning", "owner preference"],
    ...overrides
  });
}

function makeSuggestion(overrides = {}) {
  return createCompanionMemory({
    memoryId: "memory-suggestion-001",
    identityId: "identity-hero-001",
    ownerId: "owner-001",
    category: "fact",
    content: "The Companion suggests remembering a project milestone.",
    source: "companion-suggested",
    createdAt,
    ...overrides
  });
}

test("matches the existing ALIVE memory table vocabulary", () => {
  assert.deepEqual(MEMORY_CATEGORIES, ["fact", "preference", "goal", "relationship", "project", "experience"]);
  assert.deepEqual(MEMORY_SOURCES, ["owner-stated", "companion-suggested"]);
  assert.deepEqual(MEMORY_STATES, ["proposed", "approved", "archived"]);
  assert.equal(makeMemory().state, "approved");
  assert.equal(makeSuggestion().state, "proposed");
});

test("creates owner-stated memories as explicitly approved and private", () => {
  const memory = makeMemory();
  assert.equal(memory.schema, "alive-companion-memory");
  assert.equal(memory.state, "approved");
  assert.equal(memory.approvedBy, "owner-001");
  assert.equal(memory.approvedAt, approvedAt);
  assert.equal(memory.visibility, "owner-only");
  assert.equal(memory.trainingUse, false);
  assert.equal(memory.shareWithDevelopment, false);
  assert.equal(memory.archivedAt, null);
  assert.deepEqual(memory.tags, ["planning", "owner preference"]);
  assert.deepEqual(validateCompanionMemory(memory), []);
});

test("keeps Companion suggestions proposed until the owner explicitly approves them", () => {
  const proposed = makeSuggestion();
  assert.equal(proposed.state, "proposed");
  assert.equal(proposed.approvedAt, null);
  assert.equal(proposed.approvedBy, null);
  assert.throws(
    () => makeSuggestion({ ownerApproved: true }),
    error => error.code === "ALIVE_MEMORY_APPROVAL_REQUIRED"
  );
  const approved = approveCompanionMemory(proposed, "owner-001", approvedAt);
  assert.equal(approved.state, "approved");
  assert.equal(approved.approvedBy, "owner-001");
  assert.equal(approved.approvedAt, approvedAt);
  assert.deepEqual(validateCompanionMemory(approved), []);
});

test("requires a personal owner, identity, stable memory ID, content, and explicit owner approval", () => {
  assert.throws(() => makeMemory({ ownerId: "" }), /owner ID/);
  assert.throws(() => makeMemory({ identityId: "" }), /identity ID/);
  assert.throws(() => makeMemory({ memoryId: "" }), /memory ID/);
  assert.throws(() => makeMemory({ content: "  " }), /Memory content/);
  assert.throws(() => makeMemory({ ownerApproved: false }), error => error.code === "ALIVE_MEMORY_APPROVAL_REQUIRED");
  assert.throws(() => makeMemory({ approvedAt: "not-a-date" }), /valid timestamp/);
  assert.throws(() => makeMemory({ category: "unknown" }), /category is unsupported/);
  assert.throws(() => makeMemory({ source: "unknown" }), /source is unsupported/);
});

test("only the personal owner can read, update, approve, archive, delete, or export a memory", () => {
  const memory = makeMemory();
  for (const action of ["read", "update", "approve", "archive", "delete", "export"]) {
    assert.equal(canAccessCompanionMemory(memory, "owner-001", action), true);
    assert.equal(canAccessCompanionMemory(memory, "invited-editor", action), false);
    assert.equal(canAccessCompanionMemory(memory, "stranger", action), false);
  }
  assert.equal(canAccessCompanionMemory(memory, "owner-001", "share"), false);
  assert.equal(canAccessCompanionMemory(memory, "", "read"), false);
});

test("requires fresh owner approval for every memory update", () => {
  const memory = makeMemory();
  assert.throws(
    () => updateCompanionMemory(memory, "owner-001", { content: "Changed preference." }),
    error => error.code === "ALIVE_MEMORY_APPROVAL_REQUIRED"
  );
  assert.throws(
    () => updateCompanionMemory(memory, "invited-editor", {
      ownerApproved: true,
      approvedAt: nextApproval,
      content: "Changed preference."
    }),
    error => error.code === "ALIVE_MEMORY_OWNER_REQUIRED"
  );
  const updated = updateCompanionMemory(memory, "owner-001", {
    ownerApproved: true,
    approvedAt: nextApproval,
    content: "The owner prefers concise project updates.",
    tags: ["planning", "communication"]
  });
  assert.equal(updated.content, "The owner prefers concise project updates.");
  assert.equal(updated.state, "approved");
  assert.equal(updated.approvedAt, nextApproval);
  assert.equal(updated.approvedBy, "owner-001");
  assert.deepEqual(updated.tags, ["planning", "communication"]);
});

test("prevents changes to memory ownership, identity binding, provenance, and protected fields", () => {
  const memory = makeMemory();
  for (const key of ["ownerId", "identityId", "memoryId", "visibility", "trainingUse", "source", "shareWithDevelopment", "sharedWith"]) {
    assert.throws(() => updateCompanionMemory(memory, "owner-001", {
      ownerApproved: true,
      approvedAt: nextApproval,
      [key]: key === "sharedWith" ? ["friend"] : "changed"
    }), new RegExp("cannot be changed"));
  }
});

test("archives proposed or approved memories without falsifying their approval history", () => {
  const proposed = makeSuggestion();
  const archivedSuggestion = archiveCompanionMemory(proposed, "owner-001", nextApproval);
  assert.equal(archivedSuggestion.state, "archived");
  assert.equal(archivedSuggestion.approvedAt, null);
  assert.equal(archivedSuggestion.approvedBy, null);
  assert.equal(archivedSuggestion.archivedAt, nextApproval);
  const archivedApproved = archiveCompanionMemory(makeMemory(), "owner-001", nextApproval);
  assert.equal(archivedApproved.state, "archived");
  assert.equal(archivedApproved.approvedAt, approvedAt);
  assert.equal(archivedApproved.approvedBy, "owner-001");
  assert.equal(archivedApproved.archivedAt, nextApproval);
  assert.throws(() => updateCompanionMemory(archivedApproved, "owner-001", {
    ownerApproved: true, approvedAt: nextApproval, content: "No update"
  }), error => error.code === "ALIVE_MEMORY_ARCHIVED");
});

test("exports only after owner authorization and returns a detached copy", () => {
  const memory = makeMemory();
  assert.throws(() => exportCompanionMemory(memory, "invited-editor"), error => error.code === "ALIVE_MEMORY_OWNER_REQUIRED");
  const exported = exportCompanionMemory(memory, "owner-001");
  assert.deepEqual(exported, memory);
  assert.notStrictEqual(exported, memory);
  assert.notStrictEqual(exported.tags, memory.tags);
  assert.equal(Object.hasOwn(exported, "sharedWith"), false);
});

test("memory records are immutable and tampering with privacy or state audit fails validation", () => {
  const memory = makeMemory();
  assert.equal(Object.isFrozen(memory), true);
  assert.equal(Object.isFrozen(memory.tags), true);
  assert.throws(() => { memory.ownerId = "attacker"; }, TypeError);

  const publicMemory = { ...memory, visibility: "public", trainingUse: true };
  const errors = validateCompanionMemory(publicMemory);
  assert.ok(errors.some(error => /owner-only/.test(error)));
  assert.ok(errors.some(error => /model training/.test(error)));

  const invalidProposed = { ...memory, state: "proposed", approvedAt, approvedBy: "owner-001" };
  assert.ok(validateCompanionMemory(invalidProposed).some(error => /Proposed memories/.test(error)));
  const sharedMemory = { ...memory, shareWithDevelopment: true };
  assert.ok(validateCompanionMemory(sharedMemory).some(error => /development/.test(error)));
});
