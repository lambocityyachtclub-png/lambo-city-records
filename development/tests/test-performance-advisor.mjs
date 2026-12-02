import assert from "node:assert/strict";
import { analyzePerformanceEvidence, createPerformanceAdvisor } from "../blueprints/performanceAdvisor.mjs";

const healthy = {
  device: "ipad", worldReadyMs: 8000, resourceBytes: 7_000_000,
  fps: 58, frameMs: 16.8, drawCalls: 240, triangles: 850_000,
  textures: 72, longTasks: 1
};
const ok = analyzePerformanceEvidence(healthy);
assert.equal(ok.status, "within_initial_thresholds");
assert.equal(ok.changesApplied, false);
assert.equal(ok.externalAIRequired, false);
assert.equal(ok.productionDeploymentAuthorized, false);

const slow = analyzePerformanceEvidence({
  ...healthy, worldReadyMs: 22000, resourceBytes: 19_000_000,
  fps: 31, frameMs: 32, drawCalls: 760, triangles: 2_100_000,
  textures: 190, longTasks: 9
});
assert.equal(slow.status, "recommendations_available");
assert.ok(slow.recommendations.some(item => item.area === "startup"));
assert.ok(slow.recommendations.some(item => item.area === "downloads"));
assert.ok(slow.recommendations.some(item => item.area === "main-thread"));
assert.equal(slow.changesApplied, false);

const incomplete = analyzePerformanceEvidence({ fps: 50 });
assert.equal(incomplete.status, "needs_measurement");
assert.ok(incomplete.missingMetrics.includes("worldReadyMs"));
assert.deepEqual(incomplete.recommendations, []);

const advisor = createPerformanceAdvisor();
assert.equal(advisor.getSnapshot().status, "ready");
assert.equal(advisor.getSnapshot().externalAIRequired, false);
assert.equal(typeof advisor.analyze, "function");
console.log("ALIVE local performance advisor checks passed.");
