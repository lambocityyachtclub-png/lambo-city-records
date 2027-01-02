import test from "node:test";
import assert from "node:assert/strict";
import { signInToExistingPlayer, syncGuestCompanionIdentity } from "../../playerAccounts.js";

test("cancelled passkey recovery does not sign out the guest session", async () => {
  const guestUser = { id: "guest-account", isAnonymous: true }; let currentUser = guestUser; let signOutCalls = 0;
  const client = { signIn: { passkey: async () => { throw new Error("NotAllowedError: request cancelled"); } }, getSession: async () => ({ data: { user: currentUser } }), signOut: async () => { signOutCalls++; currentUser = null; } };
  await assert.rejects(() => signInToExistingPlayer(client), /cancelled/);
  assert.equal(signOutCalls, 0); assert.equal((await client.getSession()).data.user, guestUser);
});
test("successful passkey recovery does not pre-sign-out the guest", async () => {
  const user = { id: "account", isAnonymous: false }; let signOutCalls = 0;
  const client = { signIn: { passkey: async () => ({}) }, getSession: async () => ({ data: { user } }), signOut: async () => { signOutCalls++; } };
  assert.equal(await signInToExistingPlayer(client), user); assert.equal(signOutCalls, 0);
});
test("orphaned guest identity ID rotates locally and retries", async () => {
  const guest = { guestId: "old", companion: { displayName: "My Mini-Me", characterForm: "stylized", appearanceProfile: {}, personality: {} } };
  const attempted = []; let persisted;
  const result = await syncGuestCompanionIdentity({ guest, createGuestId: () => "new", persistGuest: value => (persisted = value), putIdentity: async body => {
    attempted.push(body.identityId); if (attempted.length === 1) { const e = new Error("owned"); e.code = "IDENTITY_ID_OWNED_BY_ANOTHER_ACCOUNT"; throw e; }
    return { synced: true };
  }});
  assert.deepEqual(attempted, ["guest-old", "guest-new"]); assert.equal(persisted.guestId, "new"); assert.equal(result.synced, true);
});
test("destination Companion conflict does not rotate local guest identity", async () => {
  let saves = 0; const error = new Error("already exists"); error.code = "ACCOUNT_ALREADY_HAS_DIFFERENT_COMPANION";
  await assert.rejects(() => syncGuestCompanionIdentity({ guest: { guestId: "old", companion: { displayName: "Mini-Me" } }, persistGuest: () => saves++, putIdentity: async () => { throw error; } }), e => e === error);
  assert.equal(saves, 0);
});
