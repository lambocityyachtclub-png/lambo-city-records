import test from "node:test";
import assert from "node:assert/strict";
import { createAdaptiveExecutionEngine } from "../../alive/runtime/adaptiveExecutionEngine.js";

function harness() {
  let time = 0;
  const engine = createAdaptiveExecutionEngine({ now: () => time, evaluationIntervalMs: 100 });
  return {
    engine,
    setTime(value) { time = value; },
    update(x, z) {
      return engine.update(0, { player: { position: { x, y: 1.3, z } } });
    }
  };
}

test("dock position receives highest dock-system priority without changing execution", () => {
  const h = harness();
  h.setTime(100);
  const plan = h.update(0, 10);
  assert.equal(plan.activeArea, "dock");
  assert.equal(plan.mode, "observe-only");
  assert.equal(plan.priorities.water, 100);
  assert.equal(plan.priorities.dockLife, 100);
  assert.ok(plan.activeSystems.includes("yacht"));
  assert.deepEqual(plan.preparationSystems, []);
});

test("Records HQ becomes the active spatial priority at its protected location", () => {
  const h = harness();
  h.setTime(100);
  const plan = h.update(28, 22);
  assert.equal(plan.activeArea, "records-hq");
  assert.equal(plan.priorities.recordsHQ, 100);
  assert.equal(plan.priorities.recordsHQElevator, 100);
});

test("Grand Stage is recognized independently of the dock connector", () => {
  const h = harness();
  h.setTime(100);
  const plan = h.update(0, -74);
  assert.equal(plan.activeArea, "grand-stage");
  assert.equal(plan.priorities.heroPerformance, 100);
  assert.ok(plan.activeSystems.includes("stageMusic"));
});

test("nearby destinations are prepared as priorities, not activated or unloaded", () => {
  const h = harness();
  h.setTime(100);
  const plan = h.update(11, 10);
  assert.equal(plan.activeArea, "city");
  assert.ok(plan.preparationSystems.includes("recordsHQ"));
  assert.equal(plan.mode, "observe-only");
});

test("player movement can predict entry into the next destination", () => {
  const h = harness();
  h.setTime(100);
  h.update(0, 10);
  h.setTime(200);
  const plan = h.update(2.8, 11.2);
  assert.equal(plan.predictedArea, "records-hq");
});

test("missing player data is safe and does not replace the last valid plan", () => {
  const h = harness();
  h.setTime(100);
  const valid = h.update(0, 10);
  h.setTime(300);
  const invalid = h.engine.update(0, {});
  assert.equal(invalid, valid);
});

test("evaluation is rate-limited and plans are immutable", () => {
  const h = harness();
  h.setTime(100);
  const first = h.update(0, 10);
  h.setTime(150);
  const skipped = h.update(28, 22);
  assert.equal(skipped, first);
  assert.throws(() => first.priorities.water = 0, TypeError);
  h.setTime(250);
  const next = h.update(28, 22);
  assert.equal(next.activeArea, "records-hq");
});


test("dock-first readiness is exposed to the spatial plan without changing area priorities", () => {
  const h = harness();
  h.setTime(100);
  const readiness = Object.freeze({
    status: "ready",
    controlsReady: true,
    ready: true,
    systems: Object.freeze({ water: "ready", dock: "ready", dockPath: "ready" })
  });
  const plan = h.engine.update(0, {
    player: { position: { x: 0, y: 1.3, z: 10 } },
    aliveDockReadiness: readiness
  });
  assert.equal(plan.activeArea, "dock");
  assert.equal(plan.priorities.water, 100);
  assert.equal(plan.dockReadiness, readiness);
});
