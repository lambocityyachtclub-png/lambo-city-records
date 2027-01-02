import test from "node:test";
import assert from "node:assert/strict";
import { createAnonymousAccountLinkHandler } from "../../server/anonymousAccountLink.js";

function mockPool({ targetHasIdentity }) {
  const calls = [];
  const client = {
    async query(sql, params) {
      const normalized = sql.trim().replace(/\s+/g, " ");
      calls.push({ sql: normalized, params });
      if (normalized.startsWith("SELECT identity_id FROM alive_personal_identities WHERE owner_id = $1") && params[0] === "guest") {
        return { rows: [{ identity_id: "guest-mini" }] };
      }
      if (normalized.startsWith("SELECT identity_id FROM alive_personal_identities WHERE owner_id = $1") && params[0] === "account") {
        return { rows: targetHasIdentity ? [{ identity_id: "account-mini" }] : [] };
      }
      if (normalized.startsWith("UPDATE alive_personal_identities")) return { rowCount: 1, rows: [{ identity_id: "guest-mini" }] };
      return { rowCount: 0, rows: [] };
    },
    release() { calls.push({ released: true }); }
  };
  return { calls, pool: { connect: async () => client } };
}

test("both accounts have a Mini-Me: account recovery linking succeeds without overwriting either identity", async () => {
  const { calls, pool } = mockPool({ targetHasIdentity: true });
  await createAnonymousAccountLinkHandler({ pool })({
    anonymousUser: { user: { id: "guest" } },
    newUser: { user: { id: "account" } }
  });
  assert.ok(calls.some(call => call.sql === "COMMIT"));
  assert.ok(!calls.some(call => call.sql?.startsWith("UPDATE alive_personal_identities")));
  assert.ok(!calls.some(call => call.sql === "ROLLBACK"));
  assert.ok(calls.some(call => call.released));
});

test("guest Mini-Me transfers when the recovered account has no Mini-Me", async () => {
  const { calls, pool } = mockPool({ targetHasIdentity: false });
  await createAnonymousAccountLinkHandler({ pool })({
    anonymousUser: { user: { id: "guest" } },
    newUser: { user: { id: "account" } }
  });
  assert.ok(calls.some(call => call.sql?.startsWith("UPDATE alive_personal_identities")));
  assert.ok(calls.some(call => call.sql === "COMMIT"));
});
