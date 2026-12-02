/**
 * ALIVE — Local Performance Advisor
 *
 * Deterministic, read-only analysis of measurements collected by LAMBO CITY.
 * No network calls, AI provider, paid service, file writes, or auto-tuning.
 */
import { getProjectContract } from "../../alive/contracts/projectContracts.js";

export const PERFORMANCE_ADVISOR_VERSION = "1.0.0";
const CONTRACT_ID = "performance-quality";
const THRESHOLDS = Object.freeze({
  worldReadyMs: 15000,
  resourceBytes: 12 * 1024 * 1024,
  fpsMinimum: 45,
  frameMsMaximum: 22.2,
  drawCallsMaximum: 500,
  trianglesMaximum: 1500000,
  texturesMaximum: 150,
  longTasksMaximum: 5
});

const METRICS = Object.freeze([
  "worldReadyMs", "resourceBytes", "fps", "frameMs", "drawCalls",
  "triangles", "textures", "longTasks"
]);

function normalizeEvidence(input = {}) {
  const source = input && typeof input === "object" && !Array.isArray(input) ? input : {};
  const metrics = {};
  const missing = [];
  for (const key of METRICS) {
    const value = source[key];
    if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
      missing.push(key);
    } else {
      metrics[key] = value;
    }
  }
  return { metrics, missing, device: ["ipad", "desktop", "mobile"].includes(source.device) ? source.device : "unknown" };
}

export function analyzePerformanceEvidence(evidence = {}) {
  const contract = getProjectContract(CONTRACT_ID);
  if (!contract) throw new Error("The canonical ALIVE performance contract is unavailable.");
  const normalized = normalizeEvidence(evidence);
  const { metrics, missing, device } = normalized;
  const recommendations = [];

  if (missing.length) {
    return Object.freeze({
      version: PERFORMANCE_ADVISOR_VERSION,
      contractId: CONTRACT_ID,
      mode: "local-deterministic-read-only",
      status: "needs_measurement",
      device,
      missingMetrics: Object.freeze(missing),
      recommendations: Object.freeze([]),
      changesApplied: false,
      externalAIRequired: false
    });
  }

  if (metrics.worldReadyMs > THRESHOLDS.worldReadyMs) recommendations.push({
    priority: "high", area: "startup", finding: "The complete world is taking too long to become ready.",
    action: "Keep the core scene first; defer optional districts, media, and character generation until the player approaches them."
  });
  if (metrics.resourceBytes > THRESHOLDS.resourceBytes) recommendations.push({
    priority: "high", area: "downloads", finding: "The measured resource transfer is above the initial mobile budget.",
    action: "Identify the largest assets, compress textures/audio, reuse shared assets, and avoid downloading off-screen content."
  });
  if (metrics.fps < THRESHOLDS.fpsMinimum || metrics.frameMs > THRESHOLDS.frameMsMaximum) recommendations.push({
    priority: "high", area: "rendering", finding: "Frame pacing is below the initial smooth-play target.",
    action: "Profile draw calls, shader cost, pixel ratio, and visible geometry before changing visual quality."
  });
  if (metrics.drawCalls > THRESHOLDS.drawCallsMaximum) recommendations.push({
    priority: "medium", area: "draw-calls", finding: "The scene is issuing a high number of draw calls.",
    action: "Reuse materials and geometry, merge static compatible meshes, and instance repeated props."
  });
  if (metrics.triangles > THRESHOLDS.trianglesMaximum) recommendations.push({
    priority: "medium", area: "geometry", finding: "Visible triangle count is above the initial scene budget.",
    action: "Use level-of-detail and distance-based visibility while preserving close-up hero assets."
  });
  if (metrics.textures > THRESHOLDS.texturesMaximum) recommendations.push({
    priority: "medium", area: "textures", finding: "The active scene is using many separate textures.",
    action: "Atlas compatible materials, reuse texture maps, and dispose only resources proven unused."
  });
  if (metrics.longTasks > THRESHOLDS.longTasksMaximum) recommendations.push({
    priority: "high", area: "main-thread", finding: "The browser recorded repeated long main-thread tasks.",
    action: "Move optional generation off the critical path and yield between nonessential initialization steps."
  });

  return Object.freeze({
    version: PERFORMANCE_ADVISOR_VERSION,
    contractId: CONTRACT_ID,
    contractVersion: contract.version,
    mode: "local-deterministic-read-only",
    status: recommendations.length ? "recommendations_available" : "within_initial_thresholds",
    device,
    metrics: Object.freeze({ ...metrics }),
    thresholds: THRESHOLDS,
    recommendations: Object.freeze(recommendations.map(item => Object.freeze(item))),
    changesApplied: false,
    externalAIRequired: false,
    productionDeploymentAuthorized: false
  });
}

export function createPerformanceAdvisor() {
  const contract = getProjectContract(CONTRACT_ID);
  if (!contract) throw new Error("The canonical ALIVE performance contract is unavailable.");
  return Object.freeze({
    analyze: analyzePerformanceEvidence,
    getSnapshot: () => Object.freeze({
      version: PERFORMANCE_ADVISOR_VERSION,
      status: "ready",
      contractId: contract.id,
      contractVersion: contract.version,
      mode: "local-deterministic-read-only",
      externalAIRequired: false,
      autoOptimizationEnabled: false,
      productionDeploymentAuthorized: false
    })
  });
}
