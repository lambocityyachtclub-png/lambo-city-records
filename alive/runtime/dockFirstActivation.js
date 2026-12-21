/**
 * ALIVE — Dock-First Essential Core Readiness Contract.
 *
 * Tracks the synchronous controls foundation and the three world systems
 * that must be initialized before optional world add-ons begin loading.
 * This is readiness governance, not a second renderer or activation loop.
 */

const DEFAULT_REQUIRED_SYSTEMS = Object.freeze(["water", "dock", "dockPath"]);
const TERMINAL_STATES = new Set(["ready", "failed"]);

export function createDockFirstActivation({
  controlsReady = false,
  requiredSystems = DEFAULT_REQUIRED_SYSTEMS
} = {}) {
  const required = Object.freeze([...requiredSystems]);
  const states = Object.fromEntries(required.map(name => [name, "waiting"]));
  const errors = {};

  let phase = "waiting";

  function currentStatus() {
    const values = Object.values(states);
    const allReady = values.length > 0 && values.every(value => value === "ready");
    const allTerminal = values.length > 0 && values.every(value => TERMINAL_STATES.has(value));
    if (allReady) return controlsReady ? "ready" : "degraded";
    if (allTerminal) return "degraded";
    return phase;
  }

  function getSnapshot() {
    const systems = Object.freeze({ ...states });
    const failedSystems = Object.freeze(
      Object.keys(states).filter(name => states[name] === "failed")
    );
    const ready = currentStatus() === "ready";
    return Object.freeze({
      version: "1.0.0",
      authority: "dock-essential-readiness-only",
      status: currentStatus(),
      controlsReady: Boolean(controlsReady),
      ready,
      requiredSystems: required,
      systems,
      failedSystems,
      errors: Object.freeze({ ...errors })
    });
  }

  function publish(context) {
    const snapshot = getSnapshot();
    if (context && typeof context === "object") {
      context.aliveDockReadiness = snapshot;
    }
    if (typeof window !== "undefined") {
      window.__lamboCityDockReadiness = snapshot;
    }
    return snapshot;
  }

  function begin(context) {
    phase = "loading";
    for (const name of required) {
      if (states[name] === "waiting") states[name] = "loading";
    }
    return publish(context);
  }

  function markReady(name, context) {
    if (!Object.prototype.hasOwnProperty.call(states, name)) {
      throw new TypeError("Unknown dock essential system: " + name);
    }
    states[name] = "ready";
    delete errors[name];
    return publish(context);
  }

  function markFailed(name, error, context) {
    if (!Object.prototype.hasOwnProperty.call(states, name)) {
      throw new TypeError("Unknown dock essential system: " + name);
    }
    states[name] = "failed";
    errors[name] = String(error?.message || error || "Initialization failed");
    return publish(context);
  }

  return Object.freeze({
    begin,
    markReady,
    markFailed,
    publish,
    getSnapshot
  });
}

export default { createDockFirstActivation };
