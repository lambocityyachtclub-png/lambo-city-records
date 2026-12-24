/**
 * ALIVE Living Baseline & Recovery System — deterministic policy helpers.
 * Provider operations are isolated in scripts/workflows.
 */
export const LIVING_BASELINE_SCHEMA = "alive-baseline-manifest";
export const LIVING_BASELINE_SCHEMA_VERSION = 1;
const isRecord = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const isSha = value => typeof value === "string" && /^[a-f0-9]{40}$/i.test(value);

export function validateLivingBaseline(baseline) {
  const errors = [];
  if (!isRecord(baseline)) return ["A baseline record is required."];
  if (baseline.schema !== LIVING_BASELINE_SCHEMA) errors.push("Baseline schema is invalid.");
  if (baseline.schemaVersion !== LIVING_BASELINE_SCHEMA_VERSION) errors.push("Baseline schema version is unsupported.");
  if (typeof baseline.baselineId !== "string" || !baseline.baselineId.trim()) errors.push("Baseline ID is required.");
  if (!isRecord(baseline.ownerApproval) || !["approved", "not-established"].includes(baseline.ownerApproval.status)) errors.push("Owner approval status is invalid.");
  if (!isRecord(baseline.deployment) || typeof baseline.deployment.deploymentId !== "string") errors.push("Deployment ID is required.");
  if (!isRecord(baseline.source) || !isSha(baseline.source.commitSha)) errors.push("A full source commit SHA is required.");
  if (!Number.isInteger(baseline.source?.trackedFileCount) || baseline.source.trackedFileCount < 1) errors.push("A positive tracked-file count is required.");
  if (!isRecord(baseline.verification) || typeof baseline.verification.sourceTreeVerified !== "boolean") errors.push("Source-tree verification evidence is required.");
  if (!isRecord(baseline.policy) || baseline.policy.readOnly !== true || baseline.policy.neverOverwritePriorBaseline !== true) errors.push("Baseline immutability policy is required.");
  return errors;
}

export function evaluateBaselinePreview({ baselineCommitIsAncestor, baselineFilePaths, previewFilePaths }) {
  const baseline = new Set(baselineFilePaths || []);
  const preview = new Set(previewFilePaths || []);
  const missingBaselineFiles = [...baseline].filter(file => !preview.has(file)).sort();
  const retained = baseline.size - missingBaselineFiles.length;
  return Object.freeze({
    baselineCommitIsAncestor: baselineCommitIsAncestor === true,
    baselineFileCount: baseline.size,
    previewFileCount: preview.size,
    retainedBaselineFileCount: retained,
    missingBaselineFiles: Object.freeze(missingBaselineFiles),
    baselineFileCoverage: baseline.size ? retained / baseline.size : 0,
    complete: baseline.size > 0 && baselineCommitIsAncestor === true && missingBaselineFiles.length === 0
  });
}

export function createPreviewBaselineContext({ baseline, preview, evaluation }) {
  const errors = validateLivingBaseline(baseline);
  if (errors.length) throw new Error("Invalid baseline: " + errors.join(" "));
  if (!isRecord(preview) || !isSha(preview.commitSha)) throw new Error("A preview commit SHA is required.");
  if (!isRecord(evaluation)) throw new Error("Baseline evaluation evidence is required.");
  const recoveryReady = baseline.ownerApproval.status === "approved" &&
    baseline.verification.status === "source-verified" &&
    baseline.verification.fullProjectRecoveryReady === true;
  return Object.freeze({
    schema: "alive-preview-baseline-context",
    schemaVersion: 1,
    preview: Object.freeze({ commitSha: preview.commitSha, branch: preview.branch || null, pullRequest: preview.pullRequest || null }),
    baseline: Object.freeze({
      baselineId: baseline.baselineId,
      status: baseline.status,
      deploymentId: baseline.deployment.deploymentId,
      deploymentUrl: baseline.deployment.url || null,
      commitSha: baseline.source.commitSha,
      trackedFileCount: baseline.source.trackedFileCount,
      ownerApprovalStatus: baseline.ownerApproval.status,
      recoveryReady
    }),
    evaluation,
    status: evaluation.complete ? (recoveryReady ? "verified-recovery-baseline" : "baseline-anchored-recovery-not-yet-verified") : "incomplete-baseline-preview",
    recoveryReady,
    productionChangesAuthorized: false,
    rollbackAuthorized: false
  });
}
