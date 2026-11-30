import test from "node:test";
import assert from "node:assert/strict";
import {
  MEMORY_CATEGORIES,
  MEMORY_SOURCES,
  createCompanionMemory,
  validateCompanionMemory,
  canAccessCompanionMemory,
  updateCompanionMemory,
  exportCompanionMemory
} from "../../alive/companion/memoryContract.js";

const approvedAt = "2026-11-29T20:00:00.000Z";

function makeMemory(overrides = {}) {
  return createCompanionMemory({
    memoryId: "memory-001",
    identityId: "identity-hero-001",
    ownerId: "owner-001",
    category: "preference",
    content: "The owner prefers a calm, direct planning style.",
    source: "owner-authored",
    ownerApproved: true,
    approvedAt,
    tags: ["planning", "planning", "owner preference"],
    ...overrides
  });
}

test("creates private, owner-controlled memories with explicit approval", () => {
  const memory = makeMemory();
  assert.equal(memory.schema, "alive-companion-memory");
  assert.equal(memory.ownerApproval.status, "approved");
  assert.equal(memory.ownerApproval.approvedBy, "owner-001");
  assert.equal(memory.privacy.visibility, "private");
  assert.equal(memory.privacy.trainingUse, false);
  assert.equal(memory.retention.mode, "owner-controlled");
  assert.equal(memory.retention.expiresAt, null);
  assert.deepEqual(memory.tags, ["planning", "owner preference"]);
  assert.deepEqual(validateCompanionMemory(memory), []);
});

test("exposes a small, stable memory vocabulary and supported source types", () => {
  assert.deepEqual(MEMORY_CATEGORIES, ["preference", "experience", "goal", "relationship", "project", "other"]);
  assert.deepEqual(MEMORY_SOURCES, ["owner-authored", "owner-approved-companion", "owner-approved-import"]);
  assert.equal(makeMemory({ category: undefined }).category, "other");
  assert.equal(makeMemory({ source: undefined }).source, "owner-authored");
  assert.throws(() => makeMemory({ category: "unknown" }), /category is unsupported/);
  assert.throws(() => makeMemory({ source: "unknown" }), /source is unsupported/);
});

test("requires a personal owner, identity, stable memory ID, content, and explicit approval", () => {
  assert.throws(() => makeMemory({ ownerId: "" }), /owner ID/);
  assert.throws(() => makeMemory({ identityId: "" }), /identity ID/);
  assert.throws(() => makeMemory({ memoryId: "" }), /memory ID/);
  assert.throws(() => makeMemory({ content: "  " }), /Memory content/);
  assert.throws(() => makeMemory({ ownerApproved: false }), error => error.code === "ALIVE_MEMORY_APPROVAL_REQUIRED");
  assert.throws(() => makeMemory({ approvedAt: "not-a-date" }), /valid timestamp/);
});

test("only the personal owner can read, update, delete, or export a memory", () => {
  const memory = makeMemory();
  for (const action of ["read", "update", "delete", "export"]) {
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
      approvedAt: "2026-11-29T21:00:00.000Z",
      content: "Changed preference."
    }),
    error => error.code === "ALIVE_MEMORY_OWNER_REQUIRED"
  );
  const updated = updateCompanionMemory(memory, "owner-001", {
    ownerApproved: true,
    approvedAt: "2026-11-29T21:00:00.000Z",
    content: "The owner prefers concise project updates.",
    tags: ["planning", "communication"]
  });
  assert.equal(updated.content, "The owner prefers concise project updates.");
  assert.equal(updated.ownerApproval.approvedAt, "2026-11-29T21:00:00.000Z");
  assert.equal(updated.createdAt, memory.createdAt);
  assert.equal(updated.updatedAt, "2026-11-29T21:00:00.000Z");
  assert.deepEqual(updated.tags, ["planning", "communication"]);
});

test("prevents changes to memory ownership, identity binding, and protected fields", () => {
  const memory = makeMemory();
  for (const key of ["ownerId", "identityId", "memoryId", "privacy", "retention", "source", "sharedWith"]) {
    assert.throws(() => updateCompanionMemory(memory, "owner-001", {
      ownerApproved: true,
      approvedAt: "2026-11-29T21:00:00.000Z",
      [key]: key === "sharedWith" ? ["friend"] : "changed"
    }), new RegExp("cannot be changed"));
  }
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

test("memory records are immutable and tampering with privacy or retention fails validation", () => {
  const memory = makeMemory();
  assert.equal(Object.isFrozen(memory), true);
  assert.equal(Object.isFrozen(memory.privacy), true);
  assert.equal(Object.isFrozen(memory.ownerApproval), true);
  assert.equal(Object.isFrozen(memory.tags), true);
  assert.throws(() => { memory.ownerId = "attacker"; }, TypeError);

  const publicMemory = { ...memory, privacy: { visibility: "public", trainingUse: true } };
  const errors = validateCompanionMemory(publicMemory);
  assert.ok(errors.some(error => /remain private/.test(error)));
  assert.ok(errors.some(error => /model training/.test(error)));

  const expiringMemory = { ...memory, retention: { mode: "automatic", expiresAt: "2026-12-01T00:00:00.000Z" } };
  assert.ok(validateCompanionMemory(expiringMemory).some(error => /owner control/.test(error)));
  const duplicateTags = { ...memory, tags: ["same", "same"] };
  assert.ok(validateCompanionMemory(duplicateTags).some(error => /unique/.test(error)));
});
