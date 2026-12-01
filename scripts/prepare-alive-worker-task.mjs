import { readFile, rm, writeFile } from "node:fs/promises";
import { validateWorkerTask } from "../development/automation/specialistWorkerPolicy.js";

const [taskPath, metadataPath, patchPath] = process.argv.slice(2);
if (!taskPath || !metadataPath || !patchPath) {
  throw new Error("Usage: node scripts/prepare-alive-worker-task.mjs <task.json> <metadata.json> <proposal.patch>");
}
const source = await readFile(taskPath, "utf8");
if (Buffer.byteLength(source, "utf8") > 5 * 1024 * 1024 + 20000) {
  throw new Error("Queued task and proposal exceed the 5 MiB limit.");
}
const task = validateWorkerTask(JSON.parse(source));
if (task.proposalPatch) {
  await writeFile(patchPath, task.proposalPatch, { encoding: "utf8", mode: 0o600 });
} else {
  await rm(patchPath, { force: true });
}
await writeFile(metadataPath, JSON.stringify({
  id: task.id,
  workerId: task.workerId,
  workerName: task.workerName,
  priority: task.priority,
  hasProposalPatch: Boolean(task.proposalPatch)
}, null, 2) + "\n", { encoding: "utf8", mode: 0o600 });
console.log("Validated ALIVE task " + task.id + "; assistant proposal " +
  (task.proposalPatch ? "ready." : "pending."));
