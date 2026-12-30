import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const registerPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-conflict-register-2026-12-24.json", import.meta.url));
const register = JSON.parse(await fs.readFile(registerPath, "utf8"));

test("Slice 0 conflict register contains six sourced items and never silently clears owner blocks", () => {
  assert.equal(register.schemaVersion, 1);
  assert.equal(register.conflicts.length, 6);
  assert.equal(register.noAutonomousClearance, true);
  assert.ok(register.conflicts.every(item =>
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    Array.isArray(item.affectedScopes) &&
    Array.isArray(item.sources) &&
    item.sources.length > 0 &&
    Array.isArray(item.options) &&
    item.options.length > 0
  ));
  assert.ok(register.conflicts
    .filter(item => item.status === "unresolved")
    .every(item => item.scopeGate === "blocked" && item.ownerDecision));
  assert.ok(register.enforcementLimitations.some(note => /planner enforces only the explicit blockedIntentTriggers/.test(note)));
});

test("the inventory-count discrepancy is resolved only for its dated snapshot", () => {
  const item = register.conflicts.find(conflict => conflict.id === "F03-C06");
  assert.ok(item);
  assert.equal(item.status, "resolved-metadata-only");
  assert.equal(item.scopeGate, "open-for-count-reporting-only");
  assert.match(item.evidence, /358 branch refs, 348 unique head SHAs, and 142 open PRs/);
  assert.match(item.evidence, /F01 remains partial/);
});

test("Slice 0 inventory labels every PR, branch head, deployment and capability with provenance and next action", async () => {
  const inventoryPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-repository-inventory-2026-12-24.json", import.meta.url));
  const inventory = JSON.parse(await fs.readFile(inventoryPath, "utf8"));
  assert.equal(inventory.counts.branchRefs, 358);
  assert.equal(inventory.counts.uniqueBranchHeadShas, 348);
  assert.equal(inventory.counts.openPullRequests, 142);
  assert.equal(inventory.counts.vercelDeployments, 1375);
  assert.equal(inventory.counts.productionDeployments, 67);
  assert.equal(inventory.counts.previewDeployments, 1308);
  assert.equal(inventory.counts.deploymentPaginationComplete, true);
  assert.equal(inventory.branches.length, 358);
  assert.equal(inventory.branchHeads.length, 348);
  assert.equal(inventory.branchHeads.filter(item => item.sha !== inventory.mainSha).length, 347);
  assert.equal(inventory.openPullRequests.length, 142);
  assert.equal(inventory.counts.prChangedFileListsCompleted, 142);
  assert.equal(inventory.counts.prChangedFileListsPending, 0);
  assert.ok(inventory.openPullRequests.every(item => item.changedFilesStatus === "complete" && item.changedFiles.length === item.changedFileCount));
  assert.equal(inventory.deployments.length, 1375);
  assert.equal(inventory.capabilityMatrix.length, 33);
  assert.ok(inventory.openPullRequests.every(item =>
    item.disposition === "unverified" &&
    typeof item.headSha === "string" &&
    typeof item.baseSha === "string" &&
    typeof item.prUrl === "string" &&
    typeof item.diffUrl === "string" &&
    typeof item.checksUrl === "string" &&
    typeof item.nextAction === "string" &&
    Array.isArray(item.candidateCapabilityIds)
  ));
  assert.ok(inventory.branchHeads.every(item => typeof item.sha === "string" && typeof item.commitUrl === "string" && typeof item.nextAction === "string"));
  assert.equal(inventory.branchHeads.filter(item => item.changedFilesStatus === "covered-by-complete-open-pr-diff").length, 139);
  assert.equal(inventory.branchHeads.filter(item => item.changedFilesStatus === "unverified-no-open-pr-diff").length, 87);
  assert.equal(inventory.branchHeads.filter(item => item.changedFilesStatus === "complete").length, 122);
  assert.equal(
    inventory.branchHeads.filter(item => item.changedFilesStatus !== "covered-by-complete-open-pr-diff").length,
    inventory.counts.unlinkedHeadComparisonsCompleted
  );
  assert.equal(inventory.branchHeads.find(item => item.sha === inventory.mainSha).disposition, "superseded");
  assert.equal(inventory.branchHeads.find(item => item.sha === inventory.currentPublicAliasEvidence.commitSha).disposition, "runtime-connected");
  assert.ok(inventory.deployments.every(item =>
    ["unverified", "runtime-connected"].includes(item.disposition) &&
    typeof item.id === "string" &&
    typeof item.nextAction === "string"
  ));
});

test("current public alias provenance is distinct from PR 309 and canceled main deployment records", async () => {
  const inventoryPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-repository-inventory-2026-12-24.json", import.meta.url));
  const inventory = JSON.parse(await fs.readFile(inventoryPath, "utf8"));
  const alias = inventory.currentPublicAliasEvidence;
  assert.equal(alias.deploymentId, "dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd");
  assert.equal(alias.commitSha, "fc5f224bc0352568c501e1a4416ba1e8f96d17ab");
  assert.deepEqual(alias.customAliases, ["www.lambocityrecords.com", "lambocityrecords.com"]);
  assert.equal(alias.pr309HistoricalDeployment.customAliases.length, 0);
  assert.equal(alias.currentMainProductionRecord.state, "CANCELED");
  assert.equal(alias.limitation.includes("does not select an owner-approved recovery baseline"), true);
});

test("small owner inventory summary is consistent with the full evidence artifact", async () => {
  const inventoryPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-repository-inventory-2026-12-24.json", import.meta.url));
  const summaryPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-inventory-summary-2026-12-24.json", import.meta.url));
  const inventory = JSON.parse(await fs.readFile(inventoryPath, "utf8"));
  const summary = JSON.parse(await fs.readFile(summaryPath, "utf8"));
  for (const key of ["branchRefs", "uniqueBranchHeadShas", "duplicateHeadRefs", "openPullRequests", "vercelDeployments", "productionDeployments", "previewDeployments", "readyDeployments", "canceledDeployments", "queuedDeployments", "buildingDeployments", "unclassifiedDeployments", "deploymentPaginationComplete"]) {
    assert.equal(summary.counts[key], inventory.counts[key], key);
  }
  assert.equal(Object.hasOwn(summary.counts, "prChangedFileListsCompleted"), false);
  assert.equal(summary.mainSha, inventory.mainSha);
  assert.deepEqual(summary.currentPublicAliasEvidence, inventory.currentPublicAliasEvidence);
  assert.equal(summary.diffAnalysis.documentationOnlyPullRequests + summary.diffAnalysis.codeTouchPullRequests, 142);
  assert.equal(summary.diffAnalysis.codeTouchPullRequestsWithoutTestFiles, 25);
  assert.equal(summary.review.openPRsPendingSemanticReview, 142);
  assert.equal(summary.review.uniqueBranchHeadsPendingReview, 332);
  assert.equal(summary.review.deploymentsPendingLineageReview, 1374);
  assert.equal(summary.review.deploymentAncestryBranchesProcessed, 132);
  assert.equal(summary.review.deploymentAncestryBranchesPending, 91);
  assert.equal(
    summary.review.deploymentAncestryBranchesProcessed + summary.review.deploymentAncestryBranchesPending,
    inventory.counts.deploymentBranchRefs
  );
});
