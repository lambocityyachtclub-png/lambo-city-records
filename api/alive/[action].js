import { Pool } from "pg";
import { authenticateAliveOwner, getAliveDatabaseUrl } from "../../alive/server/ownerAuth.js";
import { isSameOriginRequest } from "../../alive/server/originPolicy.js";
import { createPerformanceTelemetryStore } from "../../alive/server/performanceTelemetry.js";
import { createHostedAliveControlPlane } from "../../development/runtime/hostedAliveControlPlane.js";

let pool;
let controlPlane;
let telemetryStore;

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(payload));
}
function getControlPlane() {
  if (controlPlane) return controlPlane;
  const databaseUrl = getAliveDatabaseUrl();
  pool = new Pool({
    connectionString: databaseUrl, ssl: { rejectUnauthorized: false }, max: 3,
    idleTimeoutMillis: 10000, connectionTimeoutMillis: 10000
  });
  controlPlane = createHostedAliveControlPlane({ pool });
  return controlPlane;
}
function getTelemetryStore() {
  if (telemetryStore) return telemetryStore;
  getControlPlane();
  telemetryStore = createPerformanceTelemetryStore({ pool });
  return telemetryStore;
}
function getAction(req) {
  if (typeof req.query?.action === "string") return req.query.action;
  const pathname = new URL(req.url || "/", "https://alive.internal").pathname;
  return pathname.split("/").filter(Boolean).pop() || "";
}
function readBody(req) {
  const body = req.body && typeof req.body === "object" && !Array.isArray(req.body) ? req.body : {};
  if (JSON.stringify(body).length > 16 * 1024) throw new Error("Request body exceeds the 16 KB limit.");
  return body;
}
function validationStatus(error) {
  const message = String(error?.message || "");
  if (/not found/i.test(message)) return 404;
  if (/already received|only.*pending/i.test(message)) return 409;
  if (/schema|database|postgres|connection|configured/i.test(message)) return 503;
  return 400;
}
export const config = { maxDuration: 30 };

export default async function aliveAction(req, res) {
  const method = String(req.method || "GET").toUpperCase();
  if (method !== "GET" && method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return send(res, 405, { error: "Method not allowed." });
  }
  let owner;
  try { owner = await authenticateAliveOwner(req); }
  catch { return send(res, 503, { error: "ALIVE owner authentication is unavailable." }); }
  if (!owner) return send(res, 401, { error: "A verified ALIVE owner session is required." });
  if (method !== "GET" && !isSameOriginRequest(req, process.env)) {
    return send(res, 403, { error: "A same-origin owner request is required." });
  }
  const action = getAction(req);
  if (action === "telemetry-session" && method === "GET") {
    return send(res, 200, {
      enabled: process.env.ALIVE_PERFORMANCE_TELEMETRY_ENABLED === "true",
      intervalSeconds: 30
    });
  }
  if (action === "status" && method === "GET") {
    try {
      const control = getControlPlane();
      const snapshot = control.getSnapshot();
      const developmentSystem = await control.withSystem({}, async ({ system }) => system.getSnapshot());
      return send(res, 200, {
        service: "lambo-city-alive",
        owner: { email: owner.email },
        databaseConfigured: Boolean(process.env.ALIVE_DATABASE_URL || process.env.DATABASE_URL),
        persistentTaskStorage: true,
        developmentSystem,
        aiProviderConfigured: snapshot.aiProviderConfigured,
        aiExecutionEnabled: snapshot.workerEnabled,
        isolatedSandboxEnabled: snapshot.sandboxEnabled,
        autoRunEnabled: snapshot.autoRunEnabled,
        autonomousProductionDeployment: snapshot.productionDeployment,
        controlPlane: snapshot,
        nextMilestone: snapshot.workerEnabled
          ? "Complete the contract-checked release publisher before enabling low-risk automatic production deployment."
          : "Approve the AI Gateway budget and enable the isolated sandbox when ready to let ALIVE prepare tested proposals."
      });
    } catch {
      return send(res, 503, { error: "ALIVE development storage is unavailable or its schema is incomplete." });
    }
  }
  let control;
  try { control = getControlPlane(); }
  catch { return send(res, 503, { error: "ALIVE hosted storage is not configured." }); }

  if (action === "telemetry-report" && method === "GET") {
    if (process.env.ALIVE_PERFORMANCE_TELEMETRY_ENABLED !== "true") {
      return send(res, 200, { enabled: false, count: 0, reports: [] });
    }
    try {
      const result = await getTelemetryStore().latest(12);
      return send(res, 200, { enabled: true, ...result });
    } catch {
      return send(res, 503, { error: "ALIVE could not read its private performance reports." });
    }
  }
  if (action === "telemetry" && method === "POST") {
    if (process.env.ALIVE_PERFORMANCE_TELEMETRY_ENABLED !== "true") {
      return send(res, 409, { error: "Owner performance telemetry is not enabled for this deployment." });
    }
    let body;
    try { body = readBody(req); }
    catch (error) { return send(res, 413, { error: error.message }); }
    try {
      const result = await getTelemetryStore().record(body);
      return send(res, 202, { accepted: result.stored, reason: result.reason || null });
    } catch {
      return send(res, 503, { error: "ALIVE telemetry storage is unavailable or its migration has not been applied." });
    }
  }
  if (action === "performance" && method === "GET") {
    try {
      const audit = await control.withSystem({}, async ({ system }) => system.auditPerformance());
      return send(res, 200, { audit });
    } catch {
      return send(res, 503, { error: "ALIVE could not complete its read-only performance audit." });
    }
  }
  if (action === "tasks" && method === "GET") {
    try {
      const result = await control.withSystem({}, async ({ system }) => ({ tasks: system.director.listTasks() }));
      return send(res, 200, result);
    } catch { return send(res, 503, { error: "ALIVE task storage is unavailable or its schema is incomplete." }); }
  }
  if (action === "tasks" && method === "POST") {
    let body;
    try { body = readBody(req); }
    catch (error) { return send(res, 413, { error: error.message }); }
    if (typeof body.intent !== "string" || !body.intent.trim()) {
      return send(res, 400, { error: "A clear development intent is required." });
    }
    try {
      const result = await control.withSystem({}, async ({ system }) => {
        const plan = system.planIntent(body.intent);
        if (plan.status !== "planned") return plan;
        return system.submitIntent(body.intent);
      });
      let execution = null;
      if (result.status === "submitted" && control.getSnapshot().autoRunEnabled) {
        execution = await control.withSystem({ execution: true }, async ({ system }) => system.runWorkerOnce());
      }
      return send(res, result.status === "submitted" ? 201 : 200, { result, execution });
    } catch (error) {
      return send(res, validationStatus(error), { error: error.message || "Unable to submit ALIVE intent." });
    }
  }
  if (action === "run" && method === "POST") {
    if (!control.getSnapshot().workerEnabled) {
      return send(res, 409, { error: "ALIVE execution is disabled until all owner-approved AI and sandbox gates are enabled." });
    }
    try {
      const execution = await control.withSystem({ execution: true }, async ({ system }) => system.runWorkerOnce());
      return send(res, 200, { execution });
    } catch (error) {
      return send(res, validationStatus(error), { error: error.message || "ALIVE could not run the next task." });
    }
  }
  if (action === "reviews" && method === "GET") {
    try {
      const result = await control.withSystem({}, async ({ storage }) => ({
        reviews: await storage.listReviews({ status: "awaiting_owner_review", limit: 50, offset: 0 })
      }));
      return send(res, 200, result);
    } catch { return send(res, 503, { error: "ALIVE review storage is unavailable." }); }
  }
  if (action === "reviews" && method === "POST") {
    let body;
    try { body = readBody(req); }
    catch (error) { return send(res, 413, { error: error.message }); }
    if (!["approved", "rejected"].includes(body.decision)) {
      return send(res, 400, { error: "Decision must be approved or rejected." });
    }
    try {
      const result = await control.withSystem({}, async ({ storage }) => storage.decideReview({
        reviewId: body.reviewId, decision: body.decision, ownerNote: body.ownerNote || null
      }));
      return send(res, 200, { review: result, productionChangesMade: false });
    } catch (error) {
      return send(res, validationStatus(error), { error: error.message || "Unable to record review decision." });
    }
  }
  return send(res, 404, { error: "Unknown ALIVE action." });
}
