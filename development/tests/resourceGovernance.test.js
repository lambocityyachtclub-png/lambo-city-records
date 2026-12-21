import test from "node:test";
import assert from "node:assert/strict";
import { analyzePerformanceEvidence } from "../blueprints/performanceAdvisor.mjs";

const baseline = {
  device: "ipad", worldReadyMs: 8000, resourceBytes: 7_000_000,
  fps: 58, frameMs: 16.8, drawCalls: 240, triangles: 850_000,
  textures: 72, longTasks: 1
};

test("stable performance produces a bounded advisory preparation budget", () => {
  const result = analyzePerformanceEvidence({
    ...baseline, deviceMemoryGB: 8, hardwareThreads: 8, graphicsTier: "high"
  });
  assert.equal(result.resourceGovernance.pressure, "stable");
  assert.equal(result.resourceGovernance.deviceTier, "high-capacity");
  assert.equal(result.resourceGovernance.recommendedMaxConcurrentPreparations, 3);
  assert.equal(result.resourceGovernance.applied, false);
  assert.equal(result.resourceGovernance.visualQualityChanged, false);
  assert.equal(result.resourceGovernance.worldSystemsThrottled, false);
});

test("elevated frame pressure recommends one optional preparation at a time", () => {
  const result = analyzePerformanceEvidence({
    ...baseline, fps: 41, frameMs: 25, longTasks: 2,
    deviceMemoryGB: 8, hardwareThreads: 8
  });
  assert.equal(result.resourceGovernance.pressure, "elevated");
  assert.equal(result.resourceGovernance.recommendedMaxConcurrentPreparations, 1);
  assert.ok(result.recommendations.some(item => item.area === "optional-preparation"));
  assert.equal(result.changesApplied, false);
});

test("critical pressure never authorizes renderer or essential-world throttling", () => {
  const result = analyzePerformanceEvidence({
    ...baseline, fps: 24, frameMs: 38, longTasks: 9,
    deviceMemoryGB: 8, hardwareThreads: 8
  });
  assert.equal(result.resourceGovernance.pressure, "critical");
  assert.equal(result.resourceGovernance.recommendedMaxConcurrentPreparations, 1);
  assert.equal(result.resourceGovernance.recommendedPreparationBudgetMs, 0.25);
  assert.equal(result.resourceGovernance.rendererChanged, false);
  assert.equal(result.resourceGovernance.worldSystemsThrottled, false);
  assert.equal(result.productionDeploymentAuthorized, false);
});

test("constrained device evidence caps optional preparation despite healthy frame pacing", () => {
  const result = analyzePerformanceEvidence({
    ...baseline, deviceMemoryGB: 4, hardwareThreads: 4
  });
  assert.equal(result.resourceGovernance.pressure, "stable");
  assert.equal(result.resourceGovernance.deviceTier, "constrained");
  assert.equal(result.resourceGovernance.recommendedMaxConcurrentPreparations, 1);
});

test("incomplete telemetry cannot produce a resource-governance recommendation", () => {
  const result = analyzePerformanceEvidence({ device: "ipad", fps: 58 });
  assert.equal(result.status, "needs_measurement");
  assert.equal(result.resourceGovernance, null);
  assert.equal(result.changesApplied, false);
});
