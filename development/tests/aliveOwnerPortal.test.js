import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createPerformanceTelemetryStore } from "../../alive/server/performanceTelemetry.js";

test("ALIVE owner portal keeps its enrollment invitation in the URL fragment only", async () => {
  const html = await readFile(new URL("../../alive-owner/index.html", import.meta.url), "utf8");
  assert.match(html, /location\.hash/);
  assert.match(html, /history\.replaceState/);
  assert.match(html, /x-alive-owner-enrollment-token/);
  assert.match(html, /api\/alive\/auth\/sign-up\/email/);
  assert.match(html, /api\/alive\/auth\/sign-in\/email/);
  assert.doesNotMatch(html, /localStorage|sessionStorage/);
  assert.doesNotMatch(html, /ALIVE_OWNER_ENROLLMENT_SECRET/);
});

test("telemetry dashboard read returns a bounded, privacy-minimized report list", async () => {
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
    async connect() { throw new Error("readLatest must not need a write connection"); }
  };
  const store = createPerformanceTelemetryStore({ pool });
  const result = await store.latest(500);
  assert.equal(result.count, 2);
  assert.equal(result.reports.length, 1);
  assert.equal(calls[1].values[0], 12);
  assert.equal(result.reports[0].metrics.fps, 12);
  assert.equal(result.reports[0].metrics.ownerEmail, "must-not-be-present");
});
