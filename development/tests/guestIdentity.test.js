import test from "node:test";
import assert from "node:assert/strict";
import {
  GUEST_IDENTITY_STORAGE_KEY,
  createGuestIdentity,
  loadGuestIdentity,
  saveGuestIdentity,
  saveGuestCompanion,
  clearGuestIdentity,
  exportGuestIdentity,
  importGuestIdentity
} from "../../alive/identity/guestIdentity.js";

function memoryStorage() {
  const values = new Map();
  return {
    getItem: key => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, String(value)),
    removeItem: key => values.delete(key)
  };
}

const companion = (overrides = {}) => ({
  displayName: "Nova",
  characterForm: "stylized",
  appearanceProfile: { hairStyle: "braids", hairColor: "auburn", accentColor: "violet" },
  personality: { summary: "Curious creator building a future", traits: ["curious", "creative"] },
  ...overrides
});

test("guest identity starts without an account or a saved mini-me", () => {
  const identity = createGuestIdentity({
    id: "guest-test",
    now: () => "2026-12-30T00:00:00.000Z"
  });
  assert.equal(identity.guestId, "guest-test");
  assert.equal(identity.companion, null);
  assert.equal(identity.schema, "alive-guest-identity");
});

test("mini-me profile saves and restores from local device storage", () => {
  const storage = memoryStorage();
  const saved = saveGuestCompanion(companion(), {
    storage,
    now: () => "2026-12-30T00:00:00.000Z"
  });
  const restored = loadGuestIdentity(storage);
  assert.equal(restored.guestId, saved.guestId);
  assert.equal(restored.companion.displayName, "Nova");
  assert.equal(restored.companion.appearanceProfile.hairStyle, "braids");
  assert.deepEqual(restored.companion.personality.traits, ["curious", "creative"]);
});

test("guest profile contains no account owner, login, or cloud-sync fields", () => {
  const storage = memoryStorage();
  const saved = saveGuestCompanion(companion(), { storage });
  assert.equal("ownerId" in saved, false);
  assert.equal("email" in saved, false);
  assert.equal("accountId" in saved, false);
  assert.equal("cloudSync" in saved, false);
});

test("normalization constrains appearance choices and personality traits", () => {
  const storage = memoryStorage();
  saveGuestCompanion(companion({
    appearanceProfile: { hairColor: "not-a-color", extra: "ignored" },
    personality: { traits: ["curious", "curious", "not-a-trait", "playful", "creative", "calm", "witty", "focused"] }
  }), { storage });
  const restored = loadGuestIdentity(storage);
  assert.equal(restored.companion.appearanceProfile.hairColor, "black");
  assert.equal("extra" in restored.companion.appearanceProfile, false);
  assert.deepEqual(restored.companion.personality.traits, ["curious", "playful", "creative", "calm", "witty"]);
});

test("invalid profile names and malformed identity records are rejected", () => {
  const storage = memoryStorage();
  assert.throws(() => saveGuestCompanion(companion({ displayName: " " }), { storage }), /two characters/);
  assert.throws(() => saveGuestIdentity({ schema: "wrong", schemaVersion: 1, guestId: "x" }, storage));
  assert.equal(loadGuestIdentity(storage), null);
});

test("unsupported or malformed stored records are ignored without being rewritten", () => {
  const storage = memoryStorage();
  const malformed = JSON.stringify({
    schema: "alive-guest-identity", schemaVersion: 1, guestId: "guest-bad",
    createdAt: "not-a-date", updatedAt: "not-a-date", companion: null
  });
  storage.setItem(GUEST_IDENTITY_STORAGE_KEY, malformed);
  assert.equal(loadGuestIdentity(storage), null);
  assert.equal(storage.getItem(GUEST_IDENTITY_STORAGE_KEY), malformed);
});

test("guest mini-me backup exports and imports a validated local profile", () => {
  const source = memoryStorage();
  const saved = saveGuestCompanion(companion(), { storage: source });
  const backup = exportGuestIdentity(source);
  const destination = memoryStorage();
  const restored = importGuestIdentity(backup, destination);
  assert.equal(restored.guestId, saved.guestId);
  assert.equal(loadGuestIdentity(destination).companion.displayName, "Nova");
});

test("invalid backup imports never overwrite an existing local identity", () => {
  const storage = memoryStorage();
  saveGuestCompanion(companion({ displayName: "Existing" }), { storage });
  const before = storage.getItem(GUEST_IDENTITY_STORAGE_KEY);
  const invalid = JSON.stringify({
    format: "alive-guest-export",
    formatVersion: 1,
    identity: { schema: "wrong", schemaVersion: 1 }
  });
  assert.throws(() => importGuestIdentity(invalid, storage), /valid mini-me/);
  assert.equal(storage.getItem(GUEST_IDENTITY_STORAGE_KEY), before);
  assert.equal(loadGuestIdentity(storage).companion.displayName, "Existing");
});

test("oversized backups and invalid backup formats are rejected", () => {
  const storage = memoryStorage();
  assert.throws(() => importGuestIdentity("x".repeat(24001), storage), /invalid or too large/);
  assert.throws(() => importGuestIdentity(JSON.stringify({ format: "other", formatVersion: 1 }), storage), /supported ALIVE/);
  assert.throws(() => exportGuestIdentity(storage), /Create and save/);
});

test("storage failures are surfaced and do not silently report a save", () => {
  const storage = memoryStorage();
  const failingStorage = {
    getItem: storage.getItem,
    setItem() { throw new Error("quota exceeded"); },
    removeItem: storage.removeItem
  };
  assert.throws(() => saveGuestCompanion(companion(), { storage: failingStorage }), /quota exceeded/);
  assert.equal(storage.getItem(GUEST_IDENTITY_STORAGE_KEY), null);
});

test("guest identity can be explicitly cleared from local device storage", () => {
  const storage = memoryStorage();
  saveGuestCompanion(companion(), { storage });
  clearGuestIdentity(storage);
  assert.equal(storage.getItem(GUEST_IDENTITY_STORAGE_KEY), null);
});
