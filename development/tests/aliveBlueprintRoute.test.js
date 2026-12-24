import test from "node:test";
import assert from "node:assert/strict";
import { createAliveActionHandler } from "../../api/alive/[action].js";

function responseRecorder() {
  return {
    headers: {},
    statusCode: 0,
    body: null,
    setHeader(name, value) { this.headers[name] = value; },
    end(serialized) { this.body = JSON.parse(serialized); }
  };
}

function blueprintRequest() {
  return { method: "GET", url: "/api/alive/blueprint", headers: {} };
}

test("ALIVE blueprint endpoint returns 401 before discovery when no verified owner exists", async () => {
  let discoveryCalls = 0;
  const handler = createAliveActionHandler({
    authenticateOwner: async () => null,
    discoveryFactory: () => {
      discoveryCalls += 1;
      throw new Error("Discovery must not run for an unauthenticated request.");
    }
  });
  const res = responseRecorder();

  await handler(blueprintRequest(), res);

  assert.equal(res.statusCode, 401);
  assert.match(res.body.error, /verified ALIVE owner session is required/i);
  assert.equal(discoveryCalls, 0);
  assert.equal(res.headers["Cache-Control"], "no-store");
  assert.equal(res.headers["X-Content-Type-Options"], "nosniff");
});

test("ALIVE blueprint endpoint serves bounded read-only discovery after owner authentication", async () => {
  let authenticatedOwner = false;
  const handler = createAliveActionHandler({
    authenticateOwner: async () => {
      authenticatedOwner = true;
      return { email: "owner@example.test", emailVerified: true };
    }
  });
  const res = responseRecorder();

  await handler(blueprintRequest(), res);

  assert.equal(authenticatedOwner, true);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.ownerAuthenticated, true);
  assert.equal(res.body.readOnly, true);
  assert.equal(res.body.report.status, "discovery-only");
  assert.equal(res.body.report.summary.departmentCount, 10);
  assert.equal(res.body.report.safety.readOnly, true);
  assert.equal(res.body.report.safety.sourceFilesModified, false);
  assert.equal(res.body.report.safety.blueprintModified, false);
  assert.equal(res.body.report.safety.tasksCreated, false);
  assert.equal(res.body.report.safety.rawFileContentsReturned, false);
  assert.equal(res.body.report.safety.privateQueueAndEnvironmentPathsExcluded, true);
  assert.equal(res.body.conflictRegister.conflicts.length, 6);
  assert.equal(res.body.conflictRegister.noAutonomousClearance, true);
  assert.equal(res.body.inventorySummary.counts.branchRefs, 358);
  assert.equal(res.body.inventorySummary.counts.uniqueBranchHeadShas, 348);
  assert.equal(res.body.inventorySummary.counts.openPullRequests, 142);
  assert.equal(res.body.inventorySummary.counts.vercelDeployments, 1375);
  assert.equal(res.body.inventorySummary.counts.productionDeployments, 67);
  assert.equal(res.body.inventorySummary.counts.previewDeployments, 1308);
  assert.equal(res.body.inventorySummary.prDispositions.total, 142);
  assert.equal(res.body.inventorySummary.prDispositions.exactChangedFileLists, 142);
  assert.equal(res.body.inventorySummary.branchHeadDispositions.uniqueHeads, 348);
  assert.equal(res.body.inventorySummary.branchHeadDispositions.diffScopesCaptured, 348);
  assert.equal(res.body.inventorySummary.capabilityDispositions.total, 33);
  assert.equal(res.body.inventorySummary.capabilityDispositions.withDisposition, 33);
  assert.match(res.body.inventorySummary.prDispositions.artifactUrl, /alive-slice0-pr-dispositions-2026-12-24\.json$/);
  assert.match(res.body.inventorySummary.branchHeadDispositions.artifactUrl, /alive-slice0-branch-head-dispositions-2026-12-24\.json$/);
  assert.match(res.body.inventorySummary.capabilityDispositions.artifactUrl, /alive-slice0-capability-dispositions-2026-12-24\.json$/);
  assert.deepEqual(res.body.inventorySummary.currentPublicAliasEvidence.customAliases, ["www.lambocityrecords.com", "lambocityrecords.com"]);
  assert.equal(res.body.inventorySummary.currentPublicAliasEvidence.deploymentId, "dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd");
  assert.equal(res.body.inventorySummary.review.openPRDiffListsCompleted, 142);
  assert.equal(res.body.inventorySummary.review.openPRDiffListsPending, 0);
  assert.equal(res.body.inventorySummary.review.openPRsPendingSemanticReview, 142);
  assert.equal(res.body.inventorySummary.review.uniqueBranchHeadsPendingReview, 332);
  assert.equal(res.body.inventorySummary.review.uniqueBranchHeadsWithDisposition, 348);
  assert.equal(res.body.inventorySummary.review.uniqueBranchHeadsSuperseded, 16);
  assert.equal(res.body.inventorySummary.review.uniqueBranchHeadDiffScopesCaptured, 348);
  assert.equal(res.body.inventorySummary.review.capabilitiesWithDisposition, 33);
  assert.equal(res.body.inventorySummary.review.capabilitiesTotal, 33);
  assert.equal(res.body.inventorySummary.review.uniqueBranchHeadsCoveredByOpenPrDiff, 139);
  assert.equal(res.body.inventorySummary.review.deploymentsPendingLineageReview, 1375);
  assert.equal(Object.hasOwn(res.body, "openPullRequests"), false);
  assert.equal(Object.hasOwn(res.body, "deployments"), false);
  assert.match(res.body.inventoryArtifactUrl, /alive-slice0-repository-inventory-2026-12-24\.json$/);
  assert.equal(res.headers["Cache-Control"], "no-store");
});

test("ALIVE blueprint endpoint fails closed when owner authentication is unavailable", async () => {
  let discoveryCalls = 0;
  const handler = createAliveActionHandler({
    authenticateOwner: async () => { throw new Error("auth unavailable"); },
    discoveryFactory: () => {
      discoveryCalls += 1;
      throw new Error("Discovery must not run when authentication fails.");
    }
  });
  const res = responseRecorder();

  await handler(blueprintRequest(), res);

  assert.equal(res.statusCode, 503);
  assert.match(res.body.error, /owner authentication is unavailable/i);
  assert.equal(discoveryCalls, 0);
});
