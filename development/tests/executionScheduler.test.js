import test from "node:test";
import assert from "node:assert/strict";
import { createExecutionScheduler } from "../../alive/runtime/executionScheduler.js";

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

function plan({ activeArea = "records-hq", predictedArea = null, nearbyAreas = [], max = 1 } = {}) {
  return {
    activeArea,
    predictedArea,
    nearbyAreas,
    resourceBudget: { maxConcurrentPreparations: max }
  };
}

test("scheduler limits concurrent preparation to the current device budget", async () => {
  const scheduler = createExecutionScheduler();
  const gates = [deferred(), deferred(), deferred()];
  const started = [];
  scheduler.update(0, { aliveExecutionPlan: plan({ max: 1 }) });

  const jobs = gates.map((gate, index) => scheduler.schedule({
    id: "job-" + index,
    area: "records-hq",
    run: () => { started.push(index); return gate.promise; }
  }));

  await Promise.resolve();
  assert.deepEqual(started, [0]);
  assert.equal(scheduler.getSnapshot().running, 1);
  gates[0].resolve("first");
  assert.equal(await jobs[0], "first");
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual([...started], [0, 1]);
  gates[1].resolve("second");
  gates[2].resolve("third");
  assert.deepEqual(await Promise.all(jobs), ["first", "second", "third"]);
  assert.equal(scheduler.getSnapshot().completed, 3);
});

test("scheduler uses active-area priority for queued destination preparation", async () => {
  const scheduler = createExecutionScheduler();
  const blocker = deferred();
  const order = [];
  scheduler.update(0, { aliveExecutionPlan: plan({ activeArea: "records-hq", max: 1 }) });

  const first = scheduler.schedule({
    id: "blocker", area: "city", run: () => blocker.promise
  });
  const dock = scheduler.schedule({
    id: "dock-job", area: "dock", run: async () => { order.push("dock"); }
  });
  const hq = scheduler.schedule({
    id: "hq-job", area: "records-hq", run: async () => { order.push("hq"); }
  });

  blocker.resolve();
  await Promise.all([first, dock, hq]);
  assert.deepEqual(order, ["hq", "dock"]);
});

test("duplicate task ids share one in-flight preparation", async () => {
  const scheduler = createExecutionScheduler();
  const gate = deferred();
  let runs = 0;
  scheduler.update(0, { aliveExecutionPlan: plan() });
  const input = { id: "floor-3", area: "records-hq", run: () => { runs += 1; return gate.promise; } };
  const first = scheduler.schedule(input);
  const second = scheduler.schedule(input);
  assert.equal(first, second);
  await Promise.resolve();
  assert.equal(runs, 1);
  gate.resolve("ready");
  assert.equal(await second, "ready");
});

test("a failed preparation is reported and does not block the next task", async () => {
  const scheduler = createExecutionScheduler();
  const failure = scheduler.schedule({
    id: "bad-job", area: "records-hq", run: async () => { throw new Error("expected failure"); }
  });
  const next = scheduler.schedule({
    id: "next-job", area: "records-hq", run: async () => "continued"
  });
  await assert.rejects(failure, /expected failure/);
  assert.equal(await next, "continued");
  assert.equal(scheduler.getSnapshot().failed, 1);
  assert.equal(scheduler.getSnapshot().completed, 1);
});

test("unsupported areas and missing task functions are rejected", async () => {
  const scheduler = createExecutionScheduler();
  await assert.rejects(
    scheduler.schedule({ id: "unsafe", area: "floor-2-studio", run: async () => {} }),
    /not authorized/
  );
  await assert.rejects(
    scheduler.schedule({ id: "missing-run", area: "records-hq" }),
    /run function/
  );
});

test("scheduler snapshot is immutable and exposes no task callbacks", () => {
  const scheduler = createExecutionScheduler();
  const snapshot = scheduler.getSnapshot();
  assert.equal(snapshot.mode, "contract-governed-preparation-only");
  assert.throws(() => { snapshot.running = 99; }, TypeError);
  assert.equal("run" in snapshot, false);
});
