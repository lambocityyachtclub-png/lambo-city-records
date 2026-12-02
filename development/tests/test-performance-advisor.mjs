import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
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

const root = await fs.mkdtemp(path.join(os.tmpdir(), "alive-performance-audit-"));
try {
  await Promise.all([
    fs.writeFile(path.join(root, "main.js"), "const startupStages = []; await Promise.all([]); const yieldToRender = () => {};"),
    fs.writeFile(path.join(root, "index.html"), '<script type="importmap">https://unpkg.com/three</script>'),
    fs.writeFile(path.join(root, "premiumFashionCharacters.js"), 'const ARA3D_MODULE = "https://cdn.jsdelivr.net/npm/ara3d"; if (distance <= 70) import(ARA3D_MODULE); // Waiting until the runway is nearby\nexistingModel.visible = false; // keeping the existing cast'),
    fs.writeFile(path.join(root, "performanceMonitor.js"), "worldReadyMs resourceBytes longTasks")
  ]);
  const audit = await createPerformanceAdvisor({ projectRoot: root }).auditProject();
  assert.equal(audit.status, "review_required");
  assert.equal(audit.checks.every(item => item.passed), true);
  assert.ok(audit.remoteOrigins.includes("unpkg.com"));
  assert.ok(audit.remoteOrigins.includes("cdn.jsdelivr.net"));
  assert.equal(audit.filesModified, false);
  assert.equal(audit.networkRequestsMade, false);
} finally {
  await fs.rm(root, { recursive: true, force: true });
}
console.log("ALIVE local performance advisor checks passed.");
