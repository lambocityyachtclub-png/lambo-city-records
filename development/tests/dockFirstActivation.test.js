import test from "node:test";
import assert from "node:assert/strict";
import { createDockFirstActivation } from "../../alive/runtime/dockFirstActivation.js";

test("dock readiness starts loading while synchronous controls stay available", () => {
  const manager = createDockFirstActivation({ controlsReady: true });
  const context = {};
  const snapshot = manager.begin(context);
  assert.equal(snapshot.status, "loading");
  assert.equal(snapshot.controlsReady, true);
  assert.equal(snapshot.ready, false);
  assert.equal(context.aliveDockReadiness, snapshot);
});

test("dock core becomes ready only after water, dock, and path initialize", () => {
  const manager = createDockFirstActivation({ controlsReady: true });
  manager.begin();
  manager.markReady("water");
  manager.markReady("dock");
  assert.equal(manager.getSnapshot().status, "loading");
  const ready = manager.markReady("dockPath");
  assert.equal(ready.status, "ready");
  assert.equal(ready.ready, true);
  assert.deepEqual(ready.failedSystems, []);
});

test("a failed essential module produces an explicit degraded state", () => {
  const manager = createDockFirstActivation({ controlsReady: true });
  manager.begin();
  manager.markFailed("water", new Error("water unavailable"));
  manager.markReady("dock");
  const degraded = manager.markReady("dockPath");
  assert.equal(degraded.status, "degraded");
  assert.equal(degraded.ready, false);
  assert.deepEqual(degraded.failedSystems, ["water"]);
  assert.match(degraded.errors.water, /water unavailable/);
});

test("unknown systems cannot silently expand the dock readiness contract", () => {
  const manager = createDockFirstActivation();
  assert.throws(() => manager.markReady("floor2Studio"), /Unknown dock essential system/);
  assert.throws(() => manager.markFailed("yacht", new Error("x")), /Unknown dock essential system/);
});

test("published readiness snapshots are immutable", () => {
  const manager = createDockFirstActivation({ controlsReady: true });
  const snapshot = manager.begin();
  assert.throws(() => { snapshot.status = "ready"; }, TypeError);
  assert.throws(() => { snapshot.systems.water = "ready"; }, TypeError);
});

test("dock readiness cannot become ready when the controls foundation is unavailable", () => {
  const manager = createDockFirstActivation({ controlsReady: false });
  manager.begin();
  manager.markReady("water");
  manager.markReady("dock");
  const snapshot = manager.markReady("dockPath");
  assert.equal(snapshot.status, "degraded");
  assert.equal(snapshot.controlsReady, false);
  assert.equal(snapshot.ready, false);
});
