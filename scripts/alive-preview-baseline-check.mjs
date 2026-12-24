#!/usr/bin/env node
import fs from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { validateLivingBaseline, evaluateBaselinePreview, createPreviewBaselineContext } from "../development/blueprints/livingBaselineSystem.mjs";

const git = args => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();
const outputPath = process.argv[2] || (process.env.RUNNER_TEMP ? process.env.RUNNER_TEMP + "/alive-preview-baseline-context.json" : null);

function newestApprovedBaselineTag() {
  let tags = [];
  try { tags = git(["tag", "--list", "alive-baseline-*", "--sort=-creatordate"]).split("\n").filter(Boolean); } catch {}
  for (const tag of tags) {
    try {
      const record = JSON.parse(git(["for-each-ref", "--format=%(contents)", "refs/tags/" + tag]));
      if (!validateLivingBaseline(record).length && record.ownerApproval.status === "approved" && record.verification.sourceTreeVerified) {
        return { record, commit: git(["rev-list", "-n", "1", tag]), tag };
      }
    } catch {}
  }
  return null;
}

async function main() {
  const tagged = newestApprovedBaselineTag();
  const baseline = tagged?.record || JSON.parse(await fs.readFile("development/blueprints/activeBaseline.json", "utf8"));
  const baselineCommit = tagged?.commit || baseline.source.commitSha;
  const errors = validateLivingBaseline(baseline);
  if (errors.length) throw new Error("Invalid baseline: " + errors.join(" "));
  git(["cat-file", "-e", baselineCommit + "^{commit}"]);
  const previewCommit = git(["rev-parse", "HEAD"]);
  let isAncestor = true;
  try { git(["merge-base", "--is-ancestor", baselineCommit, previewCommit]); } catch { isAncestor = false; }
  const baselineFiles = git(["ls-tree", "-r", "--name-only", baselineCommit]).split("\n").filter(Boolean);
  const previewFiles = git(["ls-tree", "-r", "--name-only", previewCommit]).split("\n").filter(Boolean);
  const evaluation = evaluateBaselinePreview({ baselineCommitIsAncestor: isAncestor, baselineFilePaths: baselineFiles, previewFilePaths: previewFiles });
  const changed = git(["diff", "--name-only", baselineCommit + ".." + previewCommit]).split("\n").filter(Boolean);
  const context = createPreviewBaselineContext({
    baseline,
    preview: { commitSha: previewCommit, branch: process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME, pullRequest: process.env.GITHUB_EVENT_NUMBER },
    evaluation: { ...evaluation, baselineTag: tagged?.tag || null, baselineSource: tagged ? "latest-owner-approved-baseline-tag" : "bootstrap-reference-manifest", changedSinceBaselineCount: changed.length, changedSinceBaseline: changed.slice(0, 250) }
  });
  const json = JSON.stringify(context, null, 2) + "\n";
  if (outputPath) await fs.writeFile(outputPath, json, { mode: 0o600 });
  const summary = [
    "## ALIVE Preview Baseline",
    "",
    "- **Status:** " + context.status,
    "- **Preview commit:** `" + previewCommit + "`",
    "- **Baseline commit:** `" + baselineCommit + "`",
    "- **Baseline deployment:** " + baseline.deployment.deploymentId,
    "- **Baseline files retained:** " + evaluation.retainedBaselineFileCount + "/" + evaluation.baselineFileCount + " (" + Math.round(evaluation.baselineFileCoverage * 100) + "%)",
    "- **Changed files since baseline:** " + changed.length,
    "- **Full recovery point:** " + (context.recoveryReady ? "verified" : "not yet verified"),
    "",
    evaluation.complete ? "Baseline ancestry and tracked-file preservation passed." : "### BLOCKED: this preview does not preserve its complete baseline.",
    ...(!isAncestor ? ["- Preview commit is not descended from the selected baseline."] : []),
    ...evaluation.missingBaselineFiles.slice(0, 100).map(file => "- Missing baseline file: `" + file + "`"),
    "",
    "Baseline context JSON is attached as a workflow artifact. This check does not authorize production deployment or rollback."
  ].join("\n") + "\n";
  if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
  process.stdout.write(summary);
  if (!evaluation.complete) process.exitCode = 1;
}
main().catch(error => { process.stderr.write("ALIVE baseline check failed: " + error.message + "\n"); process.exitCode = 1; });
