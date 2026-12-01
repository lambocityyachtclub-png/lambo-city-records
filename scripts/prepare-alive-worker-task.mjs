import { readFile, writeFile, unlink } from "node:fs/promises";
import { validateWorkerTask } from "../development/automation/specialistWorkerPolicy.js";

const [taskPath, metadataPath, proposalPath] = process.argv.slice(2);
if (!taskPath || !metadataPath || !proposalPath) {
  throw new Error("Usage: node scripts/prepare-alive-worker-task.mjs <task.json> <metadata.json> <proposal.patch>");
}

const source = await readFile(taskPath, "utf8");
if (Buffer.byteLength(source, "utf8") > 600 * 1024) {
  throw new Error("Queued task file exceeds the 600 KB limit.");
}
const task = validateWorkerTask(JSON.parse(source));
const proposalReady = typeof task.proposalPatch === "string" && task.proposalPatch.length > 0;
const metadata = {
  id: task.id,
  ownerTaskId: task.ownerTaskId,
  workerId: task.workerId,
  workerName: task.workerName,
  title: task.title,
  priority: task.priority,
  proposalReady,
  proposalBaseSha: task.proposalBaseSha
};

await writeFile(metadataPath, JSON.stringify(metadata, null, 2) + "\n", {
  encoding: "utf8",
  mode: 0o600
});
if (proposalReady) {
  await writeFile(proposalPath, task.proposalPatch, {
    encoding: "utf8",
    mode: 0o600
  });
} else {
  try { await unlink(proposalPath); } catch { /* no prior proposal artifact exists */ }
}

console.log(
  "Validated ALIVE task " + task.id + " for " + task.workerName +
  "; assistant proposal ready: " + (proposalReady ? "yes" : "no") + "."
);
