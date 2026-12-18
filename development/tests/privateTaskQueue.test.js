import test from "node:test";
import assert from "node:assert/strict";
import {
  createOwnerContractWorkerTask,
  createPrivateTaskQueue,
  PRIVATE_TASK_QUEUE_CONFIG
} from "../../alive/server/privateTaskQueue.js";

function plannedTask(overrides = {}) {
  return {
    contractId: "convention-center-materials",
    title: "Review Convention Center glass realism",
    description: "Improve the existing Convention Center glass presentation while preserving its approved footprint and camera views.",
    filePaths: ["conferenceCenterDistrict.js"],
    acceptanceCriteria: [
      "Preserve the approved building footprint and entrance position.",
      "Improve glass material realism without changing camera, controls, or visitor navigation."
    ],
    ...overrides
  };
}

function submittedTask(overrides = {}) {
  return { taskId: "task_1764540000_ab12cd", status: "queued", ...overrides };
}

function response(value, ok = true, status = ok ? 200 : 404) {
  return { ok, status, json: async () => value };
}

function createFetch(options = {}) {
  const calls = [];
  let publishedPointer = null;
  let privateTaskRecord = null;
  const fetchImpl = async (url, init = {}) => {
    calls.push({ url: String(url), init });
    const method = String(init.method || "GET").toUpperCase();
    const value = String(url);

    if (method === "GET" && value === "https://api.github.com/repos/lambocityyachtclub-png/lambo-city-alive-control") {
      return response({ private: true, archived: false, disabled: false });
    }
    if (method === "GET" && value.includes("/repos/lambocityyachtclub-png/lambo-city-alive-control/branches/")) {
      return response({ name: PRIVATE_TASK_QUEUE_CONFIG.privateBranch });
    }
    if (method === "GET" && value.includes("/repos/lambocityyachtclub-png/lambo-city-records/branches/")) {
      return response({ name: PRIVATE_TASK_QUEUE_CONFIG.publicBranch });
    }
    if (method === "GET" && value.includes("/contents/.github/workflows/development-engine-tests.yml")) {
      const source = options.legacyWorkflow
        ? "name: Development Engine Tests\npermissions:\n  copilot-requests: write\n"
        : "# ALIVE_ASSISTANT_PATCH_HANDOFF: v1\nname: Development Engine Tests\n";
      return response({
        type: "file",
        name: "development-engine-tests.yml",
        encoding: "base64",
        content: Buffer.from(source, "utf8").toString("base64")
      });
    }
    if (method === "GET" && value.includes("/lambo-city-alive-control/contents/")) {
      if (options.privateWriteUnknown) return response({ message: "read-back unavailable" }, false, 503);
      if (!privateTaskRecord) return response({ message: "not found" }, false, 404);
      return response({
        encoding: "base64",
        content: Buffer.from(JSON.stringify(privateTaskRecord), "utf8").toString("base64"),
        sha: "private-task-file-sha"
      });
    }
    if (method === "GET" && value.includes("/lambo-city-records/contents/development/queue/incoming/")) {
      if (options.pointerReadbackUnavailable) return response({ message: "read-back unavailable" }, false, 503);
      if (!publishedPointer) return response({ message: "not found" }, false, 404);
      return response({
        encoding: "base64",
        content: Buffer.from(JSON.stringify(publishedPointer), "utf8").toString("base64"),
        sha: "pointer-file-sha"
      });
    }
    if (method === "PUT" && value.includes("/lambo-city-alive-control/contents/")) {
      if (options.privateWriteUnknown) throw new Error("connection lost during private write");
      if (options.privateWriteCommittedThenThrow) {
        privateTaskRecord = JSON.parse(Buffer.from(JSON.parse(init.body).content, "base64").toString("utf8"));
        throw new Error("connection lost after private task was committed");
      }
      return response({
        content: { sha: "private-content-sha" },
        commit: { sha: "private-commit-sha" }
      }, true, 201);
    }
    if (method === "PUT" && value.includes("/lambo-city-records/contents/")) {
      if (options.failPointer) return response({ message: "simulated pointer failure" }, false, 422);
      if (options.pointerWriteOutcomeUnknown) throw new Error("connection lost during pointer write");
      publishedPointer = JSON.parse(Buffer.from(JSON.parse(init.body).content, "base64").toString("utf8"));
      if (options.commitPointerThenMalformedResponse) {
        return { ok: true, status: 201, json: async () => { throw new Error("malformed response"); } };
      }
      if (options.commitPointerThenThrow) {
        throw new Error("connection lost after GitHub accepted the write");
      }
      return response({ commit: { sha: "public-pointer-commit-sha" } }, true, 201);
    }
    if (method === "DELETE" && value.includes("/lambo-city-alive-control/contents/")) {
      return response({ commit: { sha: "rollback-commit-sha" } }, true, 200);
    }
    return response({}, false, 404);
  };
  return { fetchImpl, calls };
}

test("Living Contract tasks map only to their explicitly approved specialist and target files", () => {
  const task = createOwnerContractWorkerTask({
    ownerIntent: "Improve Convention Center glass realism while preserving the approved layout.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });
  assert.equal(task.workerId, "convention-center");
  assert.equal(task.referenceFiles[0], "conferenceCenterDistrict.js");
  assert.equal(task.ownerTaskId, "task_1764540000_ab12cd");
  assert.match(task.id, /^alive-task-1764540000-ab12cd$/);
  assert.match(task.vision, /preserving the approved layout/i);
});

test("unknown contracts and mismatched target files fail closed", () => {
  assert.throws(() => createOwnerContractWorkerTask({
    ownerIntent: "Change an unregistered feature.",
    plannedTask: plannedTask({ contractId: "unregistered-contract" }),
    submittedTask: submittedTask()
  }), /no authorized hosted specialist/);

  assert.throws(() => createOwnerContractWorkerTask({
    ownerIntent: "Improve the Convention Center.",
    plannedTask: plannedTask({ filePaths: ["main.js"] }),
    submittedTask: submittedTask()
  }), /do not match the specialist allowlist/);
});

test("private queue status verifies the private repository, both branches, and worker workflow without exposing credentials", async () => {
  const { fetchImpl, calls } = createFetch();
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token-not-a-real-secret" },
    fetchImpl
  });
  const status = await queue.getStatus();

  assert.equal(status.connected, true);
  assert.equal(status.privateRepositoryConnected, true);
  assert.equal(status.workerWorkflowReady, true);
  assert.equal(status.workerAccessVerified, false);
  assert.equal("token" in status, false);
  assert.equal(calls.length, 4);
  assert.ok(calls.every(call => call.init.headers.Authorization === "Bearer test-token-not-a-real-secret"));
});

test("missing private queue credential reports setup required and never calls GitHub", async () => {
  let calls = 0;
  const queue = createPrivateTaskQueue({
    env: {},
    fetchImpl: async () => { calls += 1; return response({}); }
  });
  const status = await queue.getStatus();
  assert.equal(status.connected, false);
  assert.equal(status.reason, "setup_required");
  assert.equal(calls, 0);
});

test("owner approval is required before a task can enter the private worker queue", async () => {
  const { fetchImpl, calls } = createFetch();
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask({ status: "pending_approval" })
  });
  assert.equal(result.queued, false);
  assert.equal(result.reason, "owner_approval_required");
  assert.equal(calls.length, 0);
});

test("a queued Living Contract task is written privately and only a non-sensitive pointer is published", async () => {
  const { fetchImpl, calls } = createFetch();
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism while preserving the approved layout.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, true);
  assert.equal(result.workerId, "convention-center");
  assert.equal(result.ownerTaskId, "task_1764540000_ab12cd");
  assert.equal(result.state, "awaiting_assistant_proposal");

  const privateWrite = calls.find(call =>
    call.init.method === "PUT" && call.url.includes("/lambo-city-alive-control/contents/")
  );
  const publicWrite = calls.find(call =>
    call.init.method === "PUT" && call.url.includes("/lambo-city-records/contents/")
  );
  assert.ok(privateWrite);
  assert.ok(publicWrite);

  const privatePayload = JSON.parse(Buffer.from(
    JSON.parse(privateWrite.init.body).content,
    "base64"
  ).toString("utf8"));
  assert.equal(privatePayload.workerId, "convention-center");
  assert.equal(privatePayload.ownerTaskId, "task_1764540000_ab12cd");
  assert.match(privatePayload.vision, /Improve Convention Center glass realism/);

  const publicPayload = JSON.parse(Buffer.from(
    JSON.parse(publicWrite.init.body).content,
    "base64"
  ).toString("utf8"));
  assert.deepEqual(Object.keys(publicPayload).sort(), ["id", "privateQueue", "proposalRevision"]);
  assert.equal(publicPayload.id, result.taskId);
  assert.equal(publicPayload.proposalRevision, 0);
  assert.ok(!JSON.stringify(publicPayload).includes("Convention Center glass realism"));
  assert.equal(JSON.parse(publicWrite.init.body).branch, PRIVATE_TASK_QUEUE_CONFIG.publicBranch);
});

test("a committed public pointer is recovered when GitHub returns a malformed response", async () => {
  const { fetchImpl, calls } = createFetch({ commitPointerThenMalformedResponse: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, true);
  assert.equal(result.pointerVerifiedByReadback, true);
  assert.equal(result.pointerCommitSha, null);
  assert.ok(calls.some(call =>
    String(call.init.method || "GET").toUpperCase() === "GET" &&
    call.url.includes("/lambo-city-records/contents/development/queue/incoming/")
  ));
  assert.equal(calls.some(call => call.init.method === "DELETE"), false);
});

test("a committed public pointer is recovered when the connection is lost after the write", async () => {
  const { fetchImpl, calls } = createFetch({ commitPointerThenThrow: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, true);
  assert.equal(result.pointerVerifiedByReadback, true);
  assert.equal(calls.some(call => call.init.method === "DELETE"), false);
});

test("a failed public pointer write rolls back the private task", async () => {
  const { fetchImpl, calls } = createFetch({ failPointer: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, false);
  assert.equal(result.reason, "public_pointer_write_failed");
  assert.equal(result.rolledBack, true);
  assert.ok(calls.some(call => call.init.method === "DELETE"));
});

test("a private task committed before a lost response is recovered by authenticated read-back", async () => {
  const { fetchImpl, calls } = createFetch({ privateWriteCommittedThenThrow: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, true);
  assert.ok(calls.some(call =>
    String(call.init.method || "GET").toUpperCase() === "GET" &&
    call.url.includes("/lambo-city-alive-control/contents/") &&
    call.init.headers?.Authorization === "Bearer test-token"
  ));
  assert.ok(calls.some(call => call.init.method === "PUT" &&
    call.url.includes("/lambo-city-records/contents/")));
});

test("an unavailable private-task read-back keeps the uncertain task unexposed and unmodified", async () => {
  const { fetchImpl, calls } = createFetch({ privateWriteUnknown: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, false);
  assert.equal(result.reason, "private_task_write_unconfirmed");
  const privateReadBack = calls.find(call => String(call.init.method || "GET").toUpperCase() === "GET" &&
    call.url.includes("/lambo-city-alive-control/contents/"));
  assert.equal(privateReadBack?.init.headers?.Authorization, "Bearer test-token");
  assert.equal(calls.some(call => call.init.method === "PUT" &&
    call.url.includes("/lambo-city-records/contents/")), false);
  assert.equal(calls.some(call => call.init.method === "DELETE"), false);
});

test("an unavailable public-pointer read-back never deletes a possibly referenced private task", async () => {
  const { fetchImpl, calls } = createFetch({
    pointerWriteOutcomeUnknown: true,
    pointerReadbackUnavailable: true
  });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });

  assert.equal(result.queued, false);
  assert.equal(result.reason, "public_pointer_write_unconfirmed");
  assert.equal(result.rolledBack, false);
  const publicReadBack = calls.find(call => String(call.init.method || "GET").toUpperCase() === "GET" &&
    call.url.includes("/lambo-city-records/contents/development/queue/incoming/"));
  assert.equal(publicReadBack?.init.headers?.Authorization, "Bearer test-token");
  assert.equal(calls.some(call => call.init.method === "DELETE"), false);
});

test("private queue refuses to route tasks to a legacy paid worker workflow", async () => {
  const { fetchImpl, calls } = createFetch({ legacyWorkflow: true });
  const queue = createPrivateTaskQueue({
    env: { ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN: "test-token" },
    fetchImpl
  });
  const status = await queue.getStatus();
  assert.equal(status.connected, false);
  assert.equal(status.privateRepositoryConnected, true);
  assert.equal(status.workerWorkflowReady, false);
  assert.equal(status.reason, "worker_workflow_not_no_paid");

  const result = await queue.queueContractTask({
    ownerIntent: "Improve Convention Center glass realism.",
    plannedTask: plannedTask(),
    submittedTask: submittedTask()
  });
  assert.equal(result.queued, false);
  assert.equal(result.reason, "worker_workflow_not_no_paid");
  assert.equal(calls.filter(call => call.init.method === "PUT").length, 0);
});
