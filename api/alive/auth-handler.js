import { toNodeHandler } from "better-auth/node";
import { getAliveOwnerAuth, getAliveDatabaseUrl, isAliveOwnerEnrollmentOpen } from "../../alive/server/ownerAuth.js";
import { isOwnerSignupRequest, isValidOwnerEnrollmentToken } from "../../alive/server/ownerEnrollment.js";
import { Pool } from "pg";

export const config = {
  api: { bodyParser: false }
};

let enrollmentPool;

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  return res.end(JSON.stringify(payload));
}

function restoreAuthPath(req) {
  const raw = req.query?.path;
  const relativePath = (Array.isArray(raw) ? raw.join("/") : String(raw || ""))
    .replace(/^\/+|\/+$/g, "");
  if (!relativePath || relativePath.split("/").some(part => !part || part === "." || part === "..")) {
    return false;
  }
  const incoming = new URL(req.url || "/", "https://alive.internal");
  incoming.searchParams.delete("path");
  req.url = "/api/alive/auth/" + relativePath +
    (incoming.searchParams.size ? "?" + incoming.searchParams.toString() : "");
  return true;
}

async function handleFounderEnrollmentInfo(req, res) {
  if (String(req.method || "GET").toUpperCase() !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed." });
  }
  if (!isValidOwnerEnrollmentToken(req, process.env)) {
    return send(res, 403, { error: "This private setup invitation is invalid or expired. Request a fresh owner setup link." });
  }
  try {
    if (!enrollmentPool) {
      enrollmentPool = new Pool({
        connectionString: getAliveDatabaseUrl(),
        ssl: { rejectUnauthorized: false },
        max: 1,
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 10000
      });
    }
    const result = await enrollmentPool.query(
      "SELECT EXISTS (SELECT 1 FROM alive_owner_user LIMIT 1) AS has_owner"
    );
    if (result.rows?.[0]?.has_owner !== false) {
      return send(res, 409, { error: "Owner setup has already been completed." });
    }
    const email = String(process.env.ALIVE_OWNER_EMAIL || "").trim().toLowerCase();
    if (!email) return send(res, 503, { error: "The private owner identity is not configured." });
    return send(res, 200, { email });
  } catch {
    return send(res, 503, { error: "ALIVE could not verify the private owner invitation. Please try again later." });
  }
}

export default async function handler(req, res) {
  if (!restoreAuthPath(req)) return send(res, 400, { error: "Invalid ALIVE authentication path." });

  const pathname = new URL(req.url || "/", "https://alive.internal").pathname;
  if (pathname === "/api/alive/auth/founder-enrollment-info") {
    return handleFounderEnrollmentInfo(req, res);
  }

  try {
    if (isOwnerSignupRequest(req)) {
      if (!isValidOwnerEnrollmentToken(req, process.env)) {
        return send(res, 403, { error: "Founder enrollment invitation is invalid or expired." });
      }
      if (!(await isAliveOwnerEnrollmentOpen())) {
        return send(res, 409, { error: "Founder enrollment has already been completed." });
      }
    }
    const auth = getAliveOwnerAuth();
    return await toNodeHandler(auth.handler)(req, res);
  } catch {
    return send(res, 503, { error: "ALIVE owner authentication is temporarily unavailable." });
  }
}
