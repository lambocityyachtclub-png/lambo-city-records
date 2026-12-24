#!/usr/bin/env node
import fs from "node:fs/promises";
import { execFileSync } from "node:child_process";

const OWNER = "lambocityyachtclub-png";
const run = (command, args) => execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).trim();

function inventoryTree(commitSha) {
  const rows = run("git", ["ls-tree", "-r", "-z", commitSha]).split("\0").filter(Boolean);
  const entries = rows.map(row => {
    const [meta, filePath] = row.split("\t");
    const [mode, type, sha] = meta.split(" ");
    return { mode, type, sha, path: filePath };
  });
  const unsafe = entries.find(file =>
    /(^|\/)\.env($|\/)|(^|\/)\.env\.(?!example$|sample$|template$)[^/]+$/i.test(file.path) ||
    /(^|\/)(id_rsa|id_ed25519|credentials\.json|service-account[^/]*\.json)$/i.test(file.path) ||
    /\.(pem|p12|pfx|key)$/i.test(file.path)
  );
  if (unsafe) throw new Error("Potential secret/private-key file in tracked source: " + unsafe.path);
  let bytes = 0;
  let lfs = 0;
  const suspicious = [];
  for (const file of entries) {
    if (file.type !== "blob") continue;
    bytes += Number(run("git", ["cat-file", "-s", file.sha]));
    const body = run("git", ["cat-file", "blob", file.sha]);
    if (body.startsWith("version https://git-lfs.github.com/spec/v1")) lfs++;
    if (/-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/.test(body) ||
        /\bAKIA[0-9A-Z]{16}\b/.test(body) ||
        /\bgh[pousr]_[A-Za-z0-9]{20,}\b/.test(body) ||
        /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/.test(body)) suspicious.push(file.path);
  }
  if (suspicious.length) throw new Error("Potential credential material in tracked files: " + suspicious.slice(0, 20).join(", "));
  if (lfs) throw new Error("Git LFS pointers detected (" + lfs + "); external objects must be captured before baseline approval.");
  return { treeSha: run("git", ["rev-parse", commitSha + "^{tree}"]), trackedFileCount: entries.length, totalTrackedBytes: bytes, lfsPointerCount: lfs, secretPathScan: "passed", targetedSecretPatternScan: "passed" };
}

async function main() {
  const event = JSON.parse(await fs.readFile(process.env.GITHUB_EVENT_PATH, "utf8"));
  const deployment = event.deployment || {};
  const status = event.deployment_status || {};
  if (status.state !== "success") throw new Error("Only successful deployment events can be captured.");
  if (String(deployment.environment || "").toLowerCase() !== "production") throw new Error("Only production deployments can be captured.");
  if (deployment.creator?.login !== OWNER) throw new Error("Deployment creator is not the configured repository owner; refusing to infer owner approval.");
  if (!/^[a-f0-9]{40}$/i.test(deployment.sha || "") || !deployment.id) throw new Error("Exact deployment ID and full source SHA are required.");
  const sha = deployment.sha.toLowerCase();
  run("git", ["cat-file", "-e", sha + "^{commit}"]);
  const manifest = {
    schema: "alive-baseline-manifest", schemaVersion: 1,
    baselineId: "lambo-city-" + deployment.id + "-" + sha.slice(0, 12),
    status: "owner-approved-source-baseline",
    ownerApproval: { status: "approved", method: "owner-created-github-production-deployment", approver: OWNER, githubDeploymentId: deployment.id },
    deployment: { provider: "vercel", deploymentId: String(deployment.payload?.deploymentId || deployment.id), githubDeploymentId: deployment.id, target: "production", state: status.state, url: status.target_url || null, createdAt: deployment.created_at || null },
    source: { repository: process.env.GITHUB_REPOSITORY, commitSha: sha, ...inventoryTree(sha) },
    verification: { status: "source-verified", sourceTreeVerified: true, fullProjectRecoveryReady: false, scope: "complete-git-tracked-source-tree", unverifiedAreas: ["External media/assets not tracked in Git", "Safe deployment configuration references and runtime settings", "External data stores and user-generated runtime data"] },
    policy: { readOnly: true, neverOverwritePriorBaseline: true, secretsIncluded: false, productionChangesAuthorized: false, rollbackAuthorized: false, previewsMustRetainBaselineFiles: true }
  };
  const tag = "alive-baseline-" + deployment.id + "-" + sha.slice(0, 12);
  try { run("git", ["rev-parse", "--verify", "refs/tags/" + tag]); throw new Error("Baseline tag already exists; immutable history will not be overwritten."); }
  catch (error) { if (error.message.includes("immutable history")) throw error; }
  const serialized = JSON.stringify(manifest, null, 2);
  await fs.writeFile(process.env.RUNNER_TEMP + "/alive-baseline-manifest.json", serialized + "\n", { mode: 0o600 });
  run("git", ["config", "user.name", "github-actions[bot]"]);
  run("git", ["config", "user.email", "41898282+github-actions[bot]@users.noreply.github.com"]);
  run("git", ["tag", "-a", tag, sha, "-m", serialized]);
  run("git", ["push", "origin", "refs/tags/" + tag]);
  run("gh", ["release", "create", tag, "--title", "ALIVE verified source baseline " + sha.slice(0, 12), "--notes", serialized, "--verify-tag"]);
  process.stdout.write("Created source baseline " + tag + ". It is not yet a full-project recovery point.\n");
}
main().catch(error => { process.stderr.write("ALIVE baseline capture failed: " + error.message + "\n"); process.exitCode = 1; });
