import { randomBytes } from "node:crypto";

const PRIVATE_OWNER = "lambocityyachtclub-png";
const PRIVATE_REPOSITORY = "lambo-city-alive-control";
const PRIVATE_BRANCH = "integration/lc-alive-agentic-worker-2026-11-10";
const PUBLIC_OWNER = "lambocityyachtclub-png";
const PUBLIC_REPOSITORY = "lambo-city-records";
const PUBLIC_BRANCH = "integration/lc-alive-agentic-worker-2026-11-10";
const PUBLIC_WORKFLOW = "development-engine-tests.yml";
const NO_PAID_WORKFLOW_MARKER = "# ALIVE_ASSISTANT_PATCH_HANDOFF: v1";
const TASK_ID_PATTERN = /^[a-z0-9][a-z0-9-]{2,63}$/;

const CONTRACT_WORKERS = Object.freeze({
  "convention-center-materials": Object.freeze({
    workerId: "convention-center",
    filePaths: Object.freeze(["conferenceCenterDistrict.js"])
  }),
  "dock-entrance-materials": Object.freeze({
    workerId: "environment-water",
    filePaths: Object.freeze(["dockEntranceLuxury.js"])
  }),
  "waterfront-storefront-materials": Object.freeze({
    workerId: "world-architecture",
    filePaths: Object.freeze(["waterfrontStorefrontDetails.js"])
  }),
  "yacht-luxury-materials": Object.freeze({
    workerId: "yachts-vehicles",
    filePaths: Object.freeze(["yachtLuxuryDetails.js"])
  }),
  "cinematic-branding": Object.freeze({
    workerId: "world-architecture",
    filePaths: Object.freeze(["cinematicWorldSkin.js"])
  }),
  "world-performance": Object.freeze({
    workerId: "performance-qa",
    filePaths: Object.freeze(["deviceGraphics.js", "performanceMonitor.js"])
  })
});

function requireText(value, name, maxLength) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(name + " is required.");
  }
  const normalized = value.trim();
  if (normalized.length > maxLength) {
    throw new Error(name + " exceeds the " + maxLength + " character limit.");
  }
  return normalized;
}

function encodePath(path) {
  return path.split("/").map(encodeURIComponent).join("/");
}

function apiHeaders(token) {
  return {
    Authorization: "Bearer " + token,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "Content-Type": "application/json"
  };
}

function safeTaskId(ownerTaskId) {
  const suffix = ownerTaskId.toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 58);
  const id = "alive-" + (suffix || randomBytes(6).toString("hex"));
  if (!TASK_ID_PATTERN.test(id)) {
    throw new Error("The ALIVE worker task ID is invalid.");
  }
  return id;
}

export function createOwnerContractWorkerTask(input = {}) {
  const ownerIntent = requireText(input.ownerIntent, "Owner direction", 4000);
  const plannedTask = input.plannedTask;
  const submittedTask = input.submittedTask;
  if (!plannedTask || typeof plannedTask !== "object" || Array.isArray(plannedTask)) {
    throw new Error("A Living Contract task is required.");
  }
  if (!submittedTask || typeof submittedTask !== "object" || Array.isArray(submittedTask)) {
    throw new Error("A submitted Development Director task is required.");
  }

  const contractId = requireText(plannedTask.contractId, "Living Contract ID", 100);
  const contract = CONTRACT_WORKERS[contractId];
  if (!contract) {
    throw new Error("This Living Contract has no authorized hosted specialist.");
  }

  const ownerTaskId = requireText(submittedTask.taskId, "Owner task ID", 128);
  if (!/^[A-Za-z0-9_-]+$/.test(ownerTaskId)) {
    throw new Error("The owner task ID contains unsupported characters.");
  }
  const title = requireText(plannedTask.title, "Task title", 140);
  const description = requireText(plannedTask.description, "Task description", 1000);
  const filePaths = plannedTask.filePaths;
  if (!Array.isArray(filePaths) ||
      filePaths.length !== contract.filePaths.length ||
      filePaths.some((path, index) => path !== contract.filePaths[index])) {
    throw new Error("The Living Contract target files do not match the specialist allowlist.");
  }

  if (!Array.isArray(plannedTask.acceptanceCriteria) ||
      plannedTask.acceptanceCriteria.length < 1 ||
      plannedTask.acceptanceCriteria.length > 12) {
    throw new Error("Living Contract acceptance criteria are invalid.");
  }
  const acceptanceCriteria = plannedTask.acceptanceCriteria.map((item, index) =>
    requireText(item, "Acceptance criterion " + (index + 1), 400)
  );

  const vision = [
    "Owner direction: " + ownerIntent,
    "Living Contract: " + contractId,
    "Implementation brief: " + description,
    "Authorized target files:",
    ...contract.filePaths.map(path => "- " + path),
    "Acceptance criteria:",
    ...acceptanceCriteria.map((item, index) => (index + 1) + ". " + item),
    "Preservation boundary: keep approved LAMBO CITY geography, world layout, camera, controls, stage/Jumbotron, existing Studio interfaces, and audio/session behavior unchanged. Do not add paid services, change security or ownership, merge, or deploy."
  ].join("\n\n");

  if (vision.length > 8000) {
    throw new Error("The private ALIVE worker direction exceeds the 8,000 character limit.");
  }

  return Object.freeze({
    id: safeTaskId(ownerTaskId),
    ownerTaskId,
    workerId: contract.workerId,
    title,
    vision,
    acceptanceCriteria,
    priority: "high",
    referenceFiles: [...contract.filePaths]
  });
}

export function createPrivateTaskQueue(options = {}) {
  const env = options.env || process.env;
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  if (typeof fetchImpl !== "function") {
    throw new Error("A fetch implementation is required for the private ALIVE queue.");
  }

  async function inspect() {
    const token = typeof env.ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN === "string"
      ? env.ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN.trim()
      : "";
    if (!token) return { ok: false, reason: "setup_required" };

    const headers = apiHeaders(token);
    const privateRoot = "https://api.github.com/repos/" + PRIVATE_OWNER + "/" + PRIVATE_REPOSITORY;
    const publicRoot = "https://api.github.com/repos/" + PUBLIC_OWNER + "/" + PUBLIC_REPOSITORY;

    try {
      const privateResponse = await fetchImpl(privateRoot, { headers });
      if (!privateResponse?.ok) return { ok: false, reason: "private_repository_unavailable" };
      const privateRepo = await privateResponse.json();
      if (privateRepo?.private !== true || privateRepo.archived === true || privateRepo.disabled === true) {
        return { ok: false, reason: "repository_must_be_private" };
      }

      const privateBranchResponse = await fetchImpl(
        privateRoot + "/branches/" + encodeURIComponent(PRIVATE_BRANCH),
        { headers }
      );
      if (!privateBranchResponse?.ok) return { ok: false, reason: "private_queue_branch_unavailable" };

      const publicBranchResponse = await fetchImpl(
        publicRoot + "/branches/" + encodeURIComponent(PUBLIC_BRANCH),
        { headers }
      );
      if (!publicBranchResponse?.ok) return { ok: false, reason: "public_worker_branch_unavailable" };

      const workflowResponse = await fetchImpl(
        publicRoot + "/contents/.github/workflows/" + PUBLIC_WORKFLOW +
          "?ref=" + encodeURIComponent(PUBLIC_BRANCH),
        { headers }
      );
      if (!workflowResponse?.ok) return { ok: false, reason: "public_worker_workflow_unavailable" };
      const workflow = await workflowResponse.json();
      if (workflow?.type !== "file" || workflow?.name !== PUBLIC_WORKFLOW ||
          workflow?.encoding !== "base64" || typeof workflow?.content !== "string") {
        return {
          ok: false,
          reason: "public_worker_workflow_unavailable",
          privateRepositoryConnected: true,
          workerWorkflowReady: false
        };
      }
      const workflowText = Buffer.from(workflow.content, "base64").toString("utf8");
      const paidGeneratorPresent = /@github\/copilot|copilot-requests\s*:\s*write|uses:\s*github\/copilot/i.test(workflowText);
      if (!workflowText.includes(NO_PAID_WORKFLOW_MARKER) || paidGeneratorPresent) {
        return {
          ok: false,
          reason: "worker_workflow_not_no_paid",
          privateRepositoryConnected: true,
          workerWorkflowReady: false
        };
      }

      return {
        ok: true,
        token,
        privateRepositoryConnected: true,
        workerWorkflowReady: true
      };
    } catch {
      return { ok: false, reason: "queue_unavailable" };
    }
  }

  async function getStatus() {
    const state = await inspect();
    return Object.freeze({
      connected: state.ok,
      reason: state.ok ? null : state.reason,
      privateRepositoryConnected: state.privateRepositoryConnected === true,
      workerWorkflowReady: state.workerWorkflowReady === true,
      privateRepository: PRIVATE_REPOSITORY,
      privateBranch: PRIVATE_BRANCH,
      workerRepository: PUBLIC_REPOSITORY,
      workerBranch: PUBLIC_BRANCH,
      workflow: PUBLIC_WORKFLOW,
      workerAccessVerified: false
    });
  }

  async function readBackJsonFile(url, branch, matches, headers) {
    try {
      const response = await fetchImpl(url + "?ref=" + encodeURIComponent(branch), {
        headers
      });
      if (response?.status === 404) return { state: "absent" };
      if (!response?.ok) return { state: "unknown" };
      const file = await response.json();
      if (file?.encoding !== "base64" || typeof file.content !== "string" ||
          typeof file.sha !== "string") {
        return { state: "unknown" };
      }
      const value = JSON.parse(Buffer.from(file.content, "base64").toString("utf8"));
      return matches(value) ? { state: "present", sha: file.sha } : { state: "absent" };
    } catch {
      return { state: "unknown" };
    }
  }

  async function rollbackPrivateTask(privateUrl, headers, contentSha) {
    if (typeof contentSha !== "string" || !contentSha) return false;
    try {
      const rollback = await fetchImpl(privateUrl, {
        method: "DELETE",
        headers,
        body: JSON.stringify({
          message: "Rollback incomplete ALIVE private task submission",
          sha: contentSha,
          branch: PRIVATE_BRANCH
        })
      });
      return rollback?.ok === true;
    } catch {
      return false;
    }
  }

  async function queueContractTask(input = {}) {
    const task = createOwnerContractWorkerTask(input);
    if (input.submittedTask?.status !== "queued") {
      return Object.freeze({ queued: false, reason: "owner_approval_required" });
    }

    const state = await inspect();
    if (!state.ok) {
      return Object.freeze({ queued: false, reason: state.reason });
    }

    const token = state.token;
    const headers = apiHeaders(token);
    const privatePath = "development/queue/incoming/" + task.id + ".json";
    const pointerPath = privatePath;
    const privateUrl = "https://api.github.com/repos/" + PRIVATE_OWNER + "/" +
      PRIVATE_REPOSITORY + "/contents/" + encodePath(privatePath);
    const publicUrl = "https://api.github.com/repos/" + PUBLIC_OWNER + "/" +
      PUBLIC_REPOSITORY + "/contents/" + encodePath(pointerPath);

    const privateBody = {
      message: "ALIVE private contract task: " + task.id,
      content: Buffer.from(JSON.stringify(task, null, 2) + "\n", "utf8").toString("base64"),
      branch: PRIVATE_BRANCH
    };

    let privateResult;
    const privateWriteMatches = value =>
      value?.id === task.id && value?.ownerTaskId === task.ownerTaskId &&
      value?.workerId === task.workerId;
    try {
      const response = await fetchImpl(privateUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify(privateBody)
      });
      if (response?.ok) {
        privateResult = await response.json();
      }
      if (!response?.ok || typeof privateResult?.commit?.sha !== "string" ||
          typeof privateResult?.content?.sha !== "string") {
        const readBack = await readBackJsonFile(privateUrl, PRIVATE_BRANCH, privateWriteMatches, headers);
        if (readBack.state !== "present") {
          return Object.freeze({
            queued: false,
            reason: readBack.state === "absent"
              ? "private_task_write_failed"
              : "private_task_write_unconfirmed"
          });
        }
        privateResult = { content: { sha: readBack.sha } };
      }
    } catch {
      const readBack = await readBackJsonFile(privateUrl, PRIVATE_BRANCH, privateWriteMatches, headers);
      if (readBack.state !== "present") {
        return Object.freeze({
          queued: false,
          reason: readBack.state === "absent"
            ? "private_task_write_failed"
            : "private_task_write_unconfirmed"
        });
      }
      privateResult = { content: { sha: readBack.sha } };
    }

    const pointer = {
      id: task.id,
      proposalRevision: 0,
      privateQueue: {
        owner: PRIVATE_OWNER,
        repo: PRIVATE_REPOSITORY,
        branch: PRIVATE_BRANCH,
        path: privatePath
      }
    };
    const publicBody = {
      message: "ALIVE private task pointer: " + task.id,
      content: Buffer.from(JSON.stringify(pointer, null, 2) + "\n", "utf8").toString("base64"),
      branch: PUBLIC_BRANCH
    };
    const pointerMatches = value =>
      value?.id === task.id &&
      value?.privateQueue?.owner === PRIVATE_OWNER &&
      value?.privateQueue?.repo === PRIVATE_REPOSITORY &&
      value?.privateQueue?.branch === PRIVATE_BRANCH &&
      value?.privateQueue?.path === privatePath;

    let pointerCommitSha = null;
    let pointerConfirmed = false;
    try {
      const response = await fetchImpl(publicUrl, {
        method: "PUT",
        headers,
        body: JSON.stringify(publicBody)
      });
      let result = null;
      if (response?.ok) {
        try {
          result = await response.json();
        } catch {
          result = null;
        }
      }
      if (response?.ok && typeof result?.commit?.sha === "string") {
        pointerCommitSha = result.commit.sha;
        pointerConfirmed = true;
      } else {
        const readBack = await readBackJsonFile(publicUrl, PUBLIC_BRANCH, pointerMatches, headers);
        if (readBack.state === "present") {
          pointerConfirmed = true;
        } else if (readBack.state === "unknown") {
          return Object.freeze({
            queued: false,
            reason: "public_pointer_write_unconfirmed",
            rolledBack: false
          });
        }
      }
    } catch {
      const readBack = await readBackJsonFile(publicUrl, PUBLIC_BRANCH, pointerMatches, headers);
      if (readBack.state === "present") {
        pointerConfirmed = true;
      } else if (readBack.state === "unknown") {
        return Object.freeze({
          queued: false,
          reason: "public_pointer_write_unconfirmed",
          rolledBack: false
        });
      }
    }

    if (!pointerConfirmed) {
      const rolledBack = await rollbackPrivateTask(
        privateUrl,
        headers,
        privateResult.content.sha
      );
      return Object.freeze({
        queued: false,
        reason: "public_pointer_write_failed",
        rolledBack
      });
    }

    return Object.freeze({
      queued: true,
      taskId: task.id,
      ownerTaskId: task.ownerTaskId,
      workerId: task.workerId,
      title: task.title,
      state: "awaiting_assistant_proposal",
      branch: PUBLIC_BRANCH,
      pointerCommitSha,
      pointerVerifiedByReadback: pointerCommitSha === null
    });
  }

  return Object.freeze({ getStatus, queueContractTask });
}

export const PRIVATE_TASK_QUEUE_CONFIG = Object.freeze({
  privateOwner: PRIVATE_OWNER,
  privateRepository: PRIVATE_REPOSITORY,
  privateBranch: PRIVATE_BRANCH,
  publicOwner: PUBLIC_OWNER,
  publicRepository: PUBLIC_REPOSITORY,
  publicBranch: PUBLIC_BRANCH,
  workflow: PUBLIC_WORKFLOW
});
