import test from "node:test";
import assert from "node:assert/strict";
import Engine from "../../engine.js";
import { evaluatePerformanceHealth } from "../../performanceMonitor.js";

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

test("ALIVE health evaluator identifies sustained performance risk signals", () => {
  const result = evaluatePerformanceHealth({
    fps: 11, frameMs: 94.6, drawCalls: 5995, programs: 221
  });
  assert.equal(result.healthy, false);
  assert.equal(result.severity, "critical");
  assert.deepEqual([...result.signals], [
    "low_fps", "high_frame_time", "high_draw_calls", "high_shader_programs"
  ]);
});

test("ALIVE health evaluator does not alert on healthy metrics", () => {
  const result = evaluatePerformanceHealth({
    fps: 60, frameMs: 16.7, drawCalls: 1200, programs: 60
  });
  assert.equal(result.healthy, true);
  assert.equal(result.severity, "healthy");
  assert.deepEqual([...result.signals], []);
});
