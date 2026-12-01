import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, writeFile, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const SCRIPT = resolve(ROOT, "scripts/prepare-alive-worker-task.mjs");
const PATCH = [
  "diff --git a/conferenceCenterDistrict.js b/conferenceCenterDistrict.js",
  "--- a/conferenceCenterDistrict.js",
  "+++ b/conferenceCenterDistrict.js",
  "@@ -1,1 +1,1 @@",
  "-const oldValue = 1;",
  "+const newValue = 1;",
  ""
].join("\n");

function task(overrides = {}) {
  return {
    id: "alive-task-1764540000-ab12cd",
    ownerTaskId: "task_1764540000_ab12cd",
    workerId: "convention-center",
    title: "Review Convention Center glass realism",
    vision: "Keep the approved Convention Center footprint unchanged.",
    acceptanceCriteria: ["Preserve the approved building footprint."],
    priority: "high",
    referenceFiles: ["conferenceCenterDistrict.js"],
    ...overrides
  };
}

async function runTask(value) {
  const directory = await mkdtemp(join(tmpdir(), "alive-worker-task-"));
  const taskPath = join(directory, "task.json");
  const metadataPath = join(directory, "metadata.json");
  const proposalPath = join(directory, "proposal.patch");
  await writeFile(taskPath, JSON.stringify(value), "utf8");
  const result = spawnSync(process.execPath, [
    "--experimental-default-type=module",
    SCRIPT,
    taskPath,
    metadataPath,
    proposalPath
  ], {
    cwd: ROOT,
    encoding: "utf8"
  });
  return { directory, metadataPath, proposalPath, result };
}

test("task preparation stages only metadata and the assistant patch, not private vision", async () => {
  const prepared = await runTask({
    ...task(),
    proposalPatch: PATCH,
    proposalBaseSha: "a".repeat(40)
  });
  try {
    assert.equal(prepared.result.status, 0, prepared.result.stderr);
    const metadata = JSON.parse(await readFile(prepared.metadataPath, "utf8"));
    assert.equal(metadata.proposalReady, true);
    assert.equal(metadata.ownerTaskId, "task_1764540000_ab12cd");
    assert.equal(metadata.proposalBaseSha, "a".repeat(40));
    assert.equal("vision" in metadata, false);
    assert.equal("proposalPatch" in metadata, false);
    assert.equal(await readFile(prepared.proposalPath, "utf8"), PATCH);
  } finally {
    await rm(prepared.directory, { recursive: true, force: true });
  }
});

test("a task without an assistant proposal remains queued without creating a patch artifact", async () => {
  const prepared = await runTask(task());
  try {
    assert.equal(prepared.result.status, 0, prepared.result.stderr);
    const metadata = JSON.parse(await readFile(prepared.metadataPath, "utf8"));
    assert.equal(metadata.proposalReady, false);
    assert.equal(metadata.proposalBaseSha, null);
    await assert.rejects(readFile(prepared.proposalPath, "utf8"), { code: "ENOENT" });
  } finally {
    await rm(prepared.directory, { recursive: true, force: true });
  }
});

test("task preparation rejects a proposal that escapes the Living Contract target", async () => {
  const prepared = await runTask({
    ...task(),
    referenceFiles: ["world.js"],
    proposalPatch: PATCH.replaceAll("conferenceCenterDistrict.js", "world.js"),
    proposalBaseSha: "a".repeat(40)
  });
  try {
    assert.notEqual(prepared.result.status, 0);
    assert.match(prepared.result.stderr, /outside its scope/);
  } finally {
    await rm(prepared.directory, { recursive: true, force: true });
  }
});
