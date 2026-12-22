import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const monitor = readFileSync(new URL("../../performanceMonitor.js", import.meta.url), "utf8");

test("ALIVE owner telemetry uses the dynamic action route segments", () => {
  assert.match(monitor, /fetch\("\/api\/alive\/telemetry-session"/);
  assert.match(monitor, /fetch\("\/api\/alive\/telemetry"/);
  assert.doesNotMatch(monitor, /\/api\/alive\?action=telemetry/);
});

test("ALIVE retries owner-session discovery after the world starts", () => {
  assert.match(monitor, /function scheduleOwnerTelemetryCheck\(delayMs\)/);
  assert.match(monitor, /credentials: "same-origin"/);
  assert.match(monitor, /scheduleOwnerTelemetryCheck\(retryMs\)/);
  assert.match(monitor, /scheduleOwnerTelemetryCheck\(15000\)/);
  assert.match(monitor, /telemetrySessionCheckInFlight/);
});
