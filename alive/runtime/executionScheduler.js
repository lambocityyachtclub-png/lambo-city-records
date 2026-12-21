/**
 * ALIVE — Controlled Preparation Scheduler.
 *
 * Execution authority is deliberately limited to explicitly submitted,
 * optional destination-preparation jobs. It never gates the world update loop,
 * player controls, water, stage, audio, or Studio systems.
 */

const ALLOWED_AREAS = new Set(["dock", "records-hq", "grand-stage", "city"]);
const MAX_CONCURRENCY = 3;
const MAX_QUEUED = 6;

function readConcurrency(plan) {
  const requested = Number(plan?.resourceBudget?.maxConcurrentPreparations);
  if (!Number.isFinite(requested) || requested < 1) return 1;
  return Math.min(MAX_CONCURRENCY, Math.max(1, Math.floor(requested)));
}

function areaPriority(area, plan) {
  if (plan?.activeArea === area) return 100;
  if (plan?.predictedArea === area) return 80;
  if (Array.isArray(plan?.nearbyAreas) && plan.nearbyAreas.includes(area)) return 55;
  return 15;
}

export function createExecutionScheduler() {
  let plan = null;
  let sequence = 0;
  let completed = 0;
  let failed = 0;
  const queue = [];
  const active = new Map();
  const pendingById = new Map();

  function getSnapshot() {
    const snapshot = {
      version: "1.0.0",
      mode: "contract-governed-preparation-only",
      authority: "optional-destination-preparation",
      maxConcurrent: readConcurrency(plan),
      activeTaskIds: Object.freeze([...active.keys()]),
      queuedTaskIds: Object.freeze(queue.map(item => item.id)),
      completed,
      failed,
      queued: queue.length,
      running: active.size
    };
    return Object.freeze(snapshot);
  }

  function publish(context) {
    const snapshot = getSnapshot();
    if (context && typeof context === "object") {
      context.aliveSchedulerSnapshot = snapshot;
    }
    if (typeof window !== "undefined") {
      window.__lamboCityExecutionScheduler = snapshot;
    }
    return snapshot;
  }

  function pump(context) {
    const limit = readConcurrency(plan);
    queue.sort((a, b) =>
      areaPriority(b.area, plan) - areaPriority(a.area, plan) ||
      a.sequence - b.sequence
    );

    while (active.size < limit && queue.length) {
      const task = queue.shift();
      active.set(task.id, task);
      Promise.resolve()
        .then(() => task.run())
        .then(value => {
          completed += 1;
          task.resolve(value);
        })
        .catch(error => {
          failed += 1;
          task.reject(error);
        })
        .finally(() => {
          active.delete(task.id);
          pendingById.delete(task.id);
          publish(context);
          pump(context);
        });
    }
    return publish(context);
  }

  function schedule({ id, area, run } = {}, context = null) {
    if (typeof id !== "string" || !id.trim() || id.length > 120) {
      return Promise.reject(new TypeError("A preparation task needs a short, stable id."));
    }
    if (!ALLOWED_AREAS.has(area)) {
      return Promise.reject(new TypeError("The preparation area is not authorized."));
    }
    if (typeof run !== "function") {
      return Promise.reject(new TypeError("A preparation task needs a run function."));
    }

    const existing = pendingById.get(id);
    if (existing) return existing.promise;
    if (queue.length >= MAX_QUEUED) {
      return Promise.reject(new Error("ALIVE preparation queue is full; retry when capacity is available."));
    }

    let resolve;
    let reject;
    const promise = new Promise((resolvePromise, rejectPromise) => {
      resolve = resolvePromise;
      reject = rejectPromise;
    });
    const task = { id, area, run, resolve, reject, promise, sequence: sequence++ };
    pendingById.set(id, task);
    queue.push(task);
    pump(context);
    return promise;
  }

  function update(_delta, context = {}) {
    if (context.aliveExecutionPlan) plan = context.aliveExecutionPlan;
    return pump(context);
  }

  return Object.freeze({
    schedule,
    update,
    getSnapshot,
    getAllowedAreas: () => Object.freeze([...ALLOWED_AREAS])
  });
}

export default { createExecutionScheduler };
