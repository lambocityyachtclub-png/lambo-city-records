import test from "node:test";
import assert from "node:assert/strict";
import Engine from "../../engine.js";

test("per-system timing is published only when explicit performance diagnostics are enabled", () => {
  const originalWindow = globalThis.window;
  try {
    globalThis.window = { location: { search: "?perf=1" } };
    const engine = new Engine();
    engine.systems = {
      sampleSystem: {
        update() {}
      }
    };
    engine.lastSystemPerformancePublishAt = performance.now() - 1100;
    engine.update(1 / 60);
    const result = globalThis.window.__lamboCitySystemPerformance;
    assert.ok(result);
    assert.ok(result.systems.some(item => item.system === "sampleSystem"));
    assert.equal(typeof result.systems[0].totalMs, "number");
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});

test("normal runtime does not create per-system timing records", () => {
  const originalWindow = globalThis.window;
  try {
    globalThis.window = { location: { search: "" } };
    const engine = new Engine();
    engine.systems = { sampleSystem: { update() {} } };
    engine.update(1 / 60);
    assert.equal(engine.performanceDiagnosticsEnabled, false);
    assert.equal(engine.systemPerformance.size, 0);
    assert.equal(globalThis.window.__lamboCitySystemPerformance, undefined);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});
