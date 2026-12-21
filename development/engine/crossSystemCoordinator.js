/**
 * ALIVE — Cross-System Coordination Planner.
 *
 * Routes an existing Living Contract plan to the registered ALIVE capability
 * owners and returns a dependency-ordered coordination plan. Planning only:
 * this module never invokes runners, creates tasks, changes files, or deploys.
 */
const CAPABILITY_BY_PROJECT_CONTRACT = Object.freeze({
  "world-material-quality": "world-quality-improvements",
  "performance-quality": "local-performance-analysis"
});
const MAX_COORDINATION_STEPS = 12;

function result(status, reason, sourcePlan = null) {
  return Object.freeze({
    status, mode: "capability-routed-plan-only",
    intent: sourcePlan?.intent || null, reason,
    totalSteps: 0, steps: Object.freeze([]),
    executionAuthorized: false, codeChangesMade: false, productionChangesMade: false
  });
}

function requireRegistry(registry) {
  if (!registry || typeof registry.findByCapability !== "function" ||
      typeof registry.listModules !== "function") {
    throw new Error("A valid ALIVE development registry is required.");
  }
}

export const CROSS_SYSTEM_COORDINATOR_VERSION = "1.0.0";

export function createCrossSystemCoordinator({ registry, livingContractEngine } = {}) {
  requireRegistry(registry);
  if (!livingContractEngine || typeof livingContractEngine.planIntent !== "function") {
    throw new Error("A valid Living Contract Engine is required.");
  }
  let enabled = true;

  function coordinatePlan(sourcePlan) {
    if (!enabled) throw new Error("ALIVE Cross-System Coordinator is disabled.");
    if (!sourcePlan || typeof sourcePlan !== "object" || sourcePlan.status !== "planned" ||
        !Array.isArray(sourcePlan.tasks)) {
      return result(sourcePlan?.status || "invalid_plan",
        sourcePlan?.reason || "A valid planned Living Contract result is required.", sourcePlan);
    }
    if (sourcePlan.tasks.length === 0 || sourcePlan.tasks.length > MAX_COORDINATION_STEPS) {
      return result("invalid_plan", "A coordination plan must contain between one and twelve steps.", sourcePlan);
    }

    const rawSteps = [];
    const seen = new Set();
    for (const task of sourcePlan.tasks) {
      const id = task?.contractId;
      const projectContractId = task?.projectContractId;
      if (typeof id !== "string" || !id.trim() || seen.has(id)) {
        return result("invalid_plan", "Every coordination step needs a unique contract task ID.", sourcePlan);
      }
      seen.add(id);

      const capability = typeof projectContractId === "string" &&
        Object.hasOwn(CAPABILITY_BY_PROJECT_CONTRACT, projectContractId)
        ? CAPABILITY_BY_PROJECT_CONTRACT[projectContractId]
        : null;
      if (!capability) {
        return result("unsupported_contract",
          "No registered capability route exists for project contract: " + String(projectContractId), sourcePlan);
      }

      const candidates = registry.findByCapability(capability);
      if (candidates.length > 1) {
        return result("ambiguous_capability", "More than one enabled module claims capability: " + capability, sourcePlan);
      }
      if (candidates.length === 0) {
        const disabled = registry.listModules({ enabled: false })
          .filter(module => module.capabilities.includes(capability));
        return result(disabled.length ? "module_disabled" : "capability_unavailable",
          disabled.length
            ? "The required capability is registered but disabled: " + capability
            : "No enabled ALIVE module provides capability: " + capability,
          sourcePlan);
      }

      const dependencies = Array.isArray(task.dependsOn) ? [...task.dependsOn] : [];
      if (dependencies.some(value => typeof value !== "string" || !value.trim()) ||
          new Set(dependencies).size !== dependencies.length || dependencies.includes(id)) {
        return result("invalid_dependency_graph", "A coordination step contains invalid dependencies.", sourcePlan);
      }

      rawSteps.push({
        id,
        title: typeof task.title === "string" ? task.title : id,
        projectContractId, capability,
        moduleId: candidates[0].id,
        moduleName: candidates[0].name,
        moduleType: candidates[0].type,
        filePaths: Object.freeze(Array.isArray(task.filePaths) ? [...task.filePaths] : []),
        dependsOn: Object.freeze(dependencies)
      });
    }

    const byId = new Map(rawSteps.map(step => [step.id, step]));
    for (const step of rawSteps) {
      if (step.dependsOn.some(id => !byId.has(id))) {
        return result("invalid_dependency_graph",
          "A coordination dependency references a step that is not in this plan.", sourcePlan);
      }
    }

    const ordered = [];
    const visiting = new Set();
    const visited = new Set();
    let cycle = false;
    function visit(id) {
      if (visited.has(id)) return;
      if (visiting.has(id)) { cycle = true; return; }
      visiting.add(id);
      for (const dependencyId of byId.get(id).dependsOn) visit(dependencyId);
      visiting.delete(id);
      visited.add(id);
      ordered.push(byId.get(id));
    }
    for (const step of rawSteps) visit(step.id);
    if (cycle) {
      return result("invalid_dependency_graph", "A cycle was found in the cross-system dependency graph.", sourcePlan);
    }

    const steps = ordered.map((step, index) => Object.freeze({ ...step, order: index + 1 }));
    return Object.freeze({
      status: "coordinated",
      mode: "capability-routed-plan-only",
      intent: typeof sourcePlan.intent === "string" ? sourcePlan.intent : null,
      sourceStatus: sourcePlan.status,
      totalSteps: steps.length,
      steps: Object.freeze(steps),
      executionAuthorized: false,
      codeChangesMade: false,
      productionChangesMade: false
    });
  }

  function planIntent(intent) {
    if (!enabled) throw new Error("ALIVE Cross-System Coordinator is disabled.");
    return coordinatePlan(livingContractEngine.planIntent(intent));
  }

  function setEnabled(value) {
    if (typeof value !== "boolean") throw new Error("Enabled state must be true or false.");
    enabled = value;
    return getSnapshot();
  }

  function getSnapshot() {
    return Object.freeze({
      version: CROSS_SYSTEM_COORDINATOR_VERSION,
      enabled,
      mode: "capability-routed-plan-only",
      mappedProjectContracts: Object.freeze(Object.keys(CAPABILITY_BY_PROJECT_CONTRACT)),
      maximumSteps: MAX_COORDINATION_STEPS,
      executionEnabled: false,
      productionDeploymentEnabled: false
    });
  }
  return Object.freeze({ coordinatePlan, planIntent, setEnabled, getSnapshot });
}
export default { createCrossSystemCoordinator };
