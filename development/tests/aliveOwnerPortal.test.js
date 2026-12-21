import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createPerformanceTelemetryStore } from "../../alive/server/performanceTelemetry.js";

test("ALIVE owner portal keeps its enrollment invitation in the URL fragment only", async () => {
  const html = await readFile(new URL("../../alive-owner/index.html", import.meta.url), "utf8");
  assert.match(html, /location\.hash/);
  assert.match(html, /history\.replaceState/);
  assert.match(html, /x-alive-owner-enrollment-token/);
  assert.match(html, /api\/alive\/auth\/founder-enrollment-info/);
  assert.match(html, /api\/alive\/auth\/sign-up\/email/);
  assert.doesNotMatch(html, /api\/alive\/auth\/sign-in\/email/);
  assert.match(html, /@better-auth\/passkey/);
  assert.match(html, /authClient\.passkey\.addPasskey/);
  assert.match(html, /authClient\.signIn\.email/);
  assert.doesNotMatch(html, /randomTemporaryPassword|signInWithPasskey/);
  assert.match(html, /id="setupPassword"/);\n  assert.match(html, /id="setupPasswordConfirm"/);\n  assert.match(html, /id="loginEmail"/);\n  assert.match(html, /id="loginPassword"/);\n  assert.match(html, /Face ID \/ passkeys remain optional/);
  assert.doesNotMatch(html, /localStorage|sessionStorage/);
  assert.doesNotMatch(html, /ALIVE_OWNER_ENROLLMENT_SECRET/);
});

test("owner signup is handled by an explicit Vercel API route", async () => {
  const route = await readFile(new URL("../../api/alive/auth/sign-up/email.js", import.meta.url), "utf8");
  assert.match(route, /isValidOwnerEnrollmentToken/);
  assert.match(route, /isAliveOwnerEnrollmentOpen/);
  assert.match(route, /toNodeHandler\(auth\.handler\)/);
  assert.match(route, /bodyParser: false/);
  assert.match(route, /Cache-Control/);
  assert.doesNotMatch(route, /ALIVE_OWNER_ENROLLMENT_SECRET/);
});

test("telemetry dashboard read returns bounded, sanitized report data", async () => {
  const calls = [];
  const pool = {
    async query(sql, values) {
      calls.push({ sql, values });
      if (sql.startsWith("SELECT COUNT")) return { rows: [{ count: 2 }] };
      return { rows: [{
        received_at: "2026-12-21T05:00:00.000Z",
        metrics: { fps: 12, frameMs: 80, drawCalls: 5000, ownerEmail: "must-not-be-present" }
      }] };
    },
    async connect() { throw new Error("latest must not need a write connection"); }
  };
  const store = createPerformanceTelemetryStore({ pool });
  const result = await store.latest(500);
  assert.equal(result.count, 2);
  assert.equal(result.reports.length, 1);
  assert.equal(calls[1].values[0], 12);
  assert.equal(result.reports[0].metrics.fps, 12);
  assert.equal("ownerEmail" in result.reports[0].metrics, false);
});


test("ALIVE owner sessions use a long rolling lifetime", async () => {
  const source = await readFile(new URL("../../alive/server/ownerAuth.js", import.meta.url), "utf8");
  assert.match(source, /expiresIn: 60 \* 60 \* 24 \* 90/);
  assert.match(source, /updateAge: 60 \* 60 \* 24 \* 7/);
});


test("owner enrollment identity check has a dedicated exact API route", async () => {
  const route = await readFile(new URL("../../api/alive/auth/founder-enrollment-info.js", import.meta.url), "utf8");
  assert.match(route, /isValidOwnerEnrollmentToken/);
  assert.match(route, /SELECT EXISTS \(SELECT 1 FROM alive_owner_user LIMIT 1\)/);
  assert.match(route, /Cache-Control/);
  assert.match(route, /status, payload/);
  assert.doesNotMatch(route, /ALIVE_OWNER_ENROLLMENT_SECRET/);
});
