import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = resolve(fileURLToPath(new URL("../..", import.meta.url)));
const script = resolve(root, "scripts/prepare-alive-worker-task.mjs");
const validPatch = [
  "diff --git a/conferenceCenterDistrict.js b/conferenceCenterDistrict.js",
  "--- a/conferenceCenterDistrict.js",
  "+++ b/conferenceCenterDistrict.js",
  "@@ -1 +1 @@",
  "-const glass = false;",
  "+const glass = true;"
].join("\n") + "\n";

test("prepares only a supplied assistant patch and writes private metadata without owner vision", async () => {
  const directory = await mkdtemp(join(tmpdir(), "alive-assistant-proposal-"));
  try {
    const taskPath = join(directory, "task.json");
    const metadataPath = join(directory, "metadata.json");
    const patchPath = join(directory, "proposal.patch");
    await writeFile(taskPath, JSON.stringify({
      id: "alive-task-123456",
      ownerTaskId: "task_123456_ab12cd",
      workerId: "convention-center",
      title: "Review venue materials",
      vision: "PRIVATE OWNER DIRECTION",
      acceptanceCriteria: ["Preserve the approved footprint."],
      referenceFiles: ["conferenceCenterDistrict.js"],
      proposalPatch: validPatch
    }));
    const run = spawnSync(process.execPath, ["--experimental-default-type=module", script,
      taskPath, metadataPath, patchPath], { cwd: root, encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr || run.stdout);
    assert.equal(await readFile(patchPath, "utf8"), validPatch);
    const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
    assert.equal(metadata.hasProposalPatch, true);
    assert.equal(metadata.workerId, "convention-center");
    assert.equal(JSON.stringify(metadata).includes("PRIVATE OWNER DIRECTION"), false);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test("a queued task without an assistant patch remains pending and creates no patch artifact", async () => {
  const directory = await mkdtemp(join(tmpdir(), "alive-assistant-pending-"));
  try {
    const taskPath = join(directory, "task.json");
    const metadataPath = join(directory, "metadata.json");
    const patchPath = join(directory, "proposal.patch");
    await writeFile(taskPath, JSON.stringify({
      id: "alive-task-654321",
      ownerTaskId: "task_654321_ab12cd",
      workerId: "convention-center",
      title: "Review venue materials",
      vision: "PRIVATE OWNER DIRECTION",
      acceptanceCriteria: ["Preserve the approved footprint."]
    }));
    const run = spawnSync(process.execPath, ["--experimental-default-type=module", script,
      taskPath, metadataPath, patchPath], { cwd: root, encoding: "utf8" });
    assert.equal(run.status, 0, run.stderr || run.stdout);
    const metadata = JSON.parse(await readFile(metadataPath, "utf8"));
    assert.equal(metadata.hasProposalPatch, false);
    await assert.rejects(readFile(patchPath, "utf8"), /ENOENT/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
