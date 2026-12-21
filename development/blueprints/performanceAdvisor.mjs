/**
 * ALIVE — Local Performance Advisor
 *
 * Deterministic, read-only analysis of measurements collected by LAMBO CITY.
 * No network calls, AI provider, paid service, file writes, or auto-tuning.
 */
import { getProjectContract } from "../../alive/contracts/projectContracts.js";
import fs from "node:fs/promises";
import path from "node:path";

export const PERFORMANCE_ADVISOR_VERSION = "1.1.0";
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
  const optional = {};
  if (typeof source.deviceMemoryGB === "number" && Number.isFinite(source.deviceMemoryGB) && source.deviceMemoryGB > 0) optional.deviceMemoryGB = source.deviceMemoryGB;
  if (Number.isInteger(source.hardwareThreads) && source.hardwareThreads > 0) optional.hardwareThreads = source.hardwareThreads;
  if (typeof source.graphicsTier === "string") optional.graphicsTier = source.graphicsTier.toLowerCase();
  return {
    metrics, missing, optional,
    device: ["ipad", "desktop", "mobile"].includes(source.device) ? source.device : "unknown"
  };
}

function recommendResourceGovernance(metrics, optional, device) {
  const constrained = (optional.deviceMemoryGB > 0 && optional.deviceMemoryGB <= 4) ||
    (optional.hardwareThreads > 0 && optional.hardwareThreads <= 4) ||
    /low|mobile|conserve/.test(optional.graphicsTier || "");
  const highCapacity = optional.deviceMemoryGB >= 8 && optional.hardwareThreads >= 8 &&
    !/low|mobile|conserve/.test(optional.graphicsTier || "");
  const deviceTier = constrained ? "constrained" : highCapacity ? "high-capacity" : "balanced";
  const signals = [];
  if (metrics.fps < 30) signals.push("fps_below_30");
  else if (metrics.fps < THRESHOLDS.fpsMinimum) signals.push("fps_below_target");
  if (metrics.frameMs > 33.3) signals.push("frame_time_above_33ms");
  else if (metrics.frameMs > THRESHOLDS.frameMsMaximum) signals.push("frame_time_above_target");
  if (metrics.longTasks >= 8) signals.push("repeated_long_tasks");
  else if (metrics.longTasks > THRESHOLDS.longTasksMaximum) signals.push("long_tasks_above_target");
  if (metrics.drawCalls > THRESHOLDS.drawCallsMaximum) signals.push("draw_calls_above_target");
  if (metrics.triangles > THRESHOLDS.trianglesMaximum) signals.push("triangles_above_target");
  if (metrics.textures > THRESHOLDS.texturesMaximum) signals.push("textures_above_target");
  if (metrics.resourceBytes > THRESHOLDS.resourceBytes) signals.push("transfer_above_target");
  const critical = metrics.fps < 30 || metrics.frameMs > 33.3 || metrics.longTasks >= 8;
  const pressure = critical ? "critical" : signals.length ? "elevated" : "stable";
  return Object.freeze({
    version: "1.0.0",
    authority: "advisory-only",
    pressure,
    deviceTier,
    recommendedMaxConcurrentPreparations: pressure !== "stable" || constrained ? 1 : highCapacity ? 3 : 2,
    recommendedPreparationBudgetMs: critical ? 0.25 : pressure !== "stable" || constrained ? 0.5 : highCapacity ? 1.25 : 0.8,
    signals: Object.freeze(signals),
    applied: false,
    worldSystemsThrottled: false,
    visualQualityChanged: false,
    rendererChanged: false,
    device
  });
}

export function analyzePerformanceEvidence(evidence = {}) {
  const contract = getProjectContract(CONTRACT_ID);
  if (!contract) throw new Error("The canonical ALIVE performance contract is unavailable.");
  const normalized = normalizeEvidence(evidence);
  const { metrics, missing, optional, device } = normalized;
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
      resourceGovernance: null,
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

  const resourceGovernance = recommendResourceGovernance(metrics, optional, device);
  if (resourceGovernance.pressure !== "stable") recommendations.push({
    priority: resourceGovernance.pressure === "critical" ? "high" : "medium",
    area: "optional-preparation",
    finding: "Measured runtime pressure suggests reducing optional preparation concurrency.",
    action: "Use the advisory preparation ceiling of " + resourceGovernance.recommendedMaxConcurrentPreparations + " concurrent task(s); do not reduce visual quality or essential world systems."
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
    resourceGovernance,
    recommendations: Object.freeze(recommendations.map(item => Object.freeze(item))),
    changesApplied: false,
    externalAIRequired: false,
    productionDeploymentAuthorized: false
  });
}

export function createPerformanceAdvisor(options = {}) {
  const contract = getProjectContract(CONTRACT_ID);
  if (!contract) throw new Error("The canonical ALIVE performance contract is unavailable.");
  const projectRoot = path.resolve(options.projectRoot || process.cwd());

  async function auditProject() {
    const names = ["main.js", "index.html", "premiumFashionCharacters.js", "performanceMonitor.js"];
    const sources = {};
    for (const name of names) {
      try {
        sources[name] = await fs.readFile(path.join(projectRoot, name), "utf8");
      } catch {
        sources[name] = "";
      }
    }
    const startup = sources["main.js"];
    const html = sources["index.html"];
    const runway = sources["premiumFashionCharacters.js"];
    const monitor = sources["performanceMonitor.js"];
    const checks = [
      { id: "staged-startup", passed: /startupStages/.test(startup) && /Promise\.all/.test(startup) && /yieldToRender/.test(startup),
        detail: "Core startup is separated from optional world systems, with render yields between staged modules." },
      { id: "deferred-runway", passed: /distance <= 70/.test(runway) && /import\(ARA3D_MODULE\)/.test(runway) && /Waiting until the runway is nearby/.test(runway),
        detail: "Premium runway generation waits until the player approaches; the existing procedural cast remains available during initial startup." },
      { id: "runway-fallback", passed: /existingModel\.visible = false/.test(runway) && /keeping the existing cast/.test(runway),
        detail: "The original runway cast remains the fallback if premium character generation fails." },
      { id: "runtime-telemetry", passed: /worldReadyMs/.test(monitor) && /resourceBytes/.test(monitor) && /longTasks/.test(monitor),
        detail: "The runtime monitor records world-ready time, aggregate transfer size, frame pacing, and long-task counts." }
    ];
    const remoteOrigins = [...new Set(
      (html + "\n" + runway).match(/https?:\/\/[^\s"'`<>]+/g) || []
    )].map(value => {
      try { return new URL(value).host; } catch { return null; }
    }).filter(Boolean);
    const recommendations = [];
    if (checks.some(check => !check.passed)) recommendations.push("Complete the failed startup or fallback checks before changing production performance settings.");
    if (remoteOrigins.length) recommendations.push("For stronger infrastructure independence, review and vendor the required open-source runtime assets under the LAMBO CITY repository, then replace remote CDN imports. Do not remove a dependency until its license, worker files, and assets are accounted for.");
    recommendations.push("Collect a real iPad and desktop performance snapshot before changing renderer quality or world geometry.");
    return Object.freeze({
      version: PERFORMANCE_ADVISOR_VERSION,
      contractId: CONTRACT_ID,
      mode: "local-static-read-only",
      status: checks.every(check => check.passed) ? (remoteOrigins.length ? "review_required" : "checks_passed") : "checks_failed",
      checks: Object.freeze(checks.map(check => Object.freeze(check))),
      remoteOrigins: Object.freeze(remoteOrigins),
      recommendations: Object.freeze(recommendations),
      sourceFilesInspected: Object.freeze(names),
      sourceContentsReturned: false,
      filesModified: false,
      networkRequestsMade: false,
      externalAIRequired: false,
      productionDeploymentAuthorized: false
    });
  }

  return Object.freeze({
    analyze: analyzePerformanceEvidence,
    auditProject,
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
