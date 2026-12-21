import test from "node:test";
import assert from "node:assert/strict";
import { createDevelopmentSystem } from "../engine/developmentSystem.js";
import { MODULE_TYPES } from "../engine/developmentRegistry.js";

async function createSystem() { return createDevelopmentSystem(); }

test("cross-system coordinator routes a multi-contract request in dependency order", async () => {
  const system = await createSystem();
  const plan = system.coordinateIntent("Improve waterfront dock entrance and storefront quality with performance optimization");
  assert.equal(plan.status, "coordinated");
  assert.equal(plan.mode, "capability-routed-plan-only");
  assert.equal(plan.totalSteps, 3);
  assert.deepEqual(plan.steps.map(step => step.capability), [
    "world-quality-improvements", "world-quality-improvements", "local-performance-analysis"
  ]);
  assert.deepEqual(plan.steps[2].dependsOn, [
    "dock-entrance-materials", "waterfront-storefront-materials"
  ]);
  assert.deepEqual(plan.steps.map(step => step.order), [1, 2, 3]);
  assert.equal(plan.executionAuthorized, false);
  assert.equal(plan.codeChangesMade, false);
  assert.equal(plan.productionChangesMade, false);
  assert.equal(system.director.listTasks().length, 0);
});

test("protected intent remains blocked and is never routed autonomously", async () => {
  const system = await createSystem();
  const plan = system.coordinateIntent("Improve the Studio vocal booth");
  assert.equal(plan.status, "owner_approval_required");
  assert.equal(plan.totalSteps, 0);
  assert.equal(plan.executionAuthorized, false);
  assert.equal(system.director.listTasks().length, 0);
});

test("unknown intent remains a clarification request", async () => {
  const system = await createSystem();
  const plan = system.coordinateIntent("Invent a new moon district");
  assert.equal(plan.status, "needs_clarification");
  assert.equal(plan.totalSteps, 0);
});

test("coordinator blocks a capability whose module is disabled", async () => {
  const system = await createSystem();
  system.registry.setModuleEnabled("alive-local-performance-advisor", false);
  const plan = system.coordinateIntent("Review world performance and device quality");
  assert.equal(plan.status, "module_disabled");
  assert.equal(plan.totalSteps, 0);
});

test("coordinator blocks ambiguous capability ownership", async () => {
  const system = await createSystem();
  system.registry.registerModule({
    id: "duplicate-world-capability",
    name: "Duplicate World Capability",
    type: MODULE_TYPES.SERVICE,
    version: "1.0.0",
    path: "development/tests/duplicate-world-capability.js",
    description: "Ambiguous capability test fixture.",
    capabilities: ["world-quality-improvements"]
  });
  const plan = system.coordinateIntent("Improve Convention Center glass realism");
  assert.equal(plan.status, "ambiguous_capability");
  assert.equal(plan.totalSteps, 0);
});

test("coordinator rejects missing dependencies and dependency cycles", async () => {
  const system = await createSystem();
  const coordinator = system.crossSystemCoordinator;
  const first = {
    contractId: "dock-entrance-materials",
    projectContractId: "world-material-quality",
    dependsOn: []
  };
  const missing = coordinator.coordinatePlan({
    status: "planned", intent: "test",
    tasks: [{ ...first, dependsOn: ["unknown-step"] }]
  });
  assert.equal(missing.status, "invalid_dependency_graph");

  const cycle = coordinator.coordinatePlan({
    status: "planned", intent: "test",
    tasks: [
      { ...first, dependsOn: ["waterfront-storefront-materials"] },
      { contractId: "waterfront-storefront-materials", projectContractId: "world-material-quality", dependsOn: ["dock-entrance-materials"] }
    ]
  });
  assert.equal(cycle.status, "invalid_dependency_graph");
});

test("coordinator rejects unsupported project contracts instead of guessing", async () => {
  const system = await createSystem();
  const plan = system.crossSystemCoordinator.coordinatePlan({
    status: "planned", intent: "unsupported",
    tasks: [{ contractId: "custom", projectContractId: "unmapped-contract", dependsOn: [] }]
  });
  assert.equal(plan.status, "unsupported_contract");
  assert.equal(plan.totalSteps, 0);
});

test("disabled coordinator refuses planning and exposes disabled state", async () => {
  const system = await createSystem();
  system.disable();
  assert.equal(system.getSnapshot().crossSystemCoordinator.enabled, false);
  assert.throws(() => system.crossSystemCoordinator.planIntent("Improve Convention Center glass realism"), /disabled/);
});

test("coordinator rejects inherited object keys as unsupported contract IDs", async () => {
  const system = await createSystem();
  const plan = system.crossSystemCoordinator.coordinatePlan({
    status: "planned",
    intent: "prototype safety",
    tasks: [{ contractId: "custom", projectContractId: "toString", dependsOn: [] }]
  });
  assert.equal(plan.status, "unsupported_contract");
  assert.equal(plan.totalSteps, 0);
});
