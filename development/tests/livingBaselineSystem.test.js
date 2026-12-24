import test from "node:test";
import assert from "node:assert/strict";
import { validateLivingBaseline, evaluateBaselinePreview, createPreviewBaselineContext } from "../blueprints/livingBaselineSystem.mjs";

const baseline = {
  schema: "alive-baseline-manifest", schemaVersion: 1, baselineId: "test-baseline",
  ownerApproval: { status: "approved" }, deployment: { deploymentId: "dpl_test" },
  source: { commitSha: "a".repeat(40), trackedFileCount: 2 },
  verification: { status: "source-verified", sourceTreeVerified: true, fullProjectRecoveryReady: true },
  policy: { readOnly: true, neverOverwritePriorBaseline: true }
};

test("validates immutable baseline records", () => {
  assert.deepEqual(validateLivingBaseline(baseline), []);
  const invalid = structuredClone(baseline);
  invalid.policy.neverOverwritePriorBaseline = false;
  assert.ok(validateLivingBaseline(invalid).some(error => /immutability/.test(error)));
});

test("rejects previews that are not descendants or omit baseline files", () => {
  const result = evaluateBaselinePreview({ baselineCommitIsAncestor: false, baselineFilePaths: ["main.js", "world.js"], previewFilePaths: ["main.js"] });
  assert.equal(result.complete, false);
  assert.deepEqual(result.missingBaselineFiles, ["world.js"]);
});

test("accepts a complete descendant preview and carries provenance", () => {
  const evaluation = evaluateBaselinePreview({ baselineCommitIsAncestor: true, baselineFilePaths: ["main.js", "world.js"], previewFilePaths: ["main.js", "world.js", "feature.js"] });
  const context = createPreviewBaselineContext({ baseline, preview: { commitSha: "b".repeat(40) }, evaluation });
  assert.equal(context.status, "verified-recovery-baseline");
  assert.equal(context.baseline.deploymentId, "dpl_test");
  assert.equal(context.productionChangesAuthorized, false);
});

test("does not label a source-only snapshot as full recovery", () => {
  const sourceOnly = structuredClone(baseline);
  sourceOnly.verification.fullProjectRecoveryReady = false;
  const evaluation = evaluateBaselinePreview({ baselineCommitIsAncestor: true, baselineFilePaths: ["main.js"], previewFilePaths: ["main.js"] });
  const context = createPreviewBaselineContext({ baseline: sourceOnly, preview: { commitSha: "b".repeat(40) }, evaluation });
  assert.equal(context.status, "baseline-anchored-recovery-not-yet-verified");
  assert.equal(context.recoveryReady, false);
});
