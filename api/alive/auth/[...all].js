import { toNodeHandler } from "better-auth/node";
import { getAliveOwnerAuth, isAliveOwnerEnrollmentOpen } from "../../../alive/server/ownerAuth.js";
import { isOwnerSignupRequest, isValidOwnerEnrollmentToken } from "../../../alive/server/ownerEnrollment.js";

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  const pathname = (() => {
    try { return new URL(req.url || "/", "https://alive.invalid").pathname; }
    catch { return "/"; }
  })();
  let phase = "auth_initialization";
  try {
    const auth = getAliveOwnerAuth();
    if (isOwnerSignupRequest(req)) {
      phase = "enrollment_token_validation";
      if (!isValidOwnerEnrollmentToken(req, process.env)) {
        console.warn("[ALIVE_OWNER_AUTH] Founder enrollment rejected.", {
          pathname,
          method: req.method,
          environment: process.env.VERCEL_ENV || "unset",
          tokenConfigured: Boolean(process.env.ALIVE_OWNER_ENROLLMENT_TOKEN || process.env.ALIVE_OWNER_ENROLLMENT_SECRET),
          expiryConfigured: Boolean(process.env.ALIVE_OWNER_ENROLLMENT_EXPIRES_AT),
          tokenHeaderPresent: Boolean(req.headers?.["x-alive-owner-enrollment-token"])
        });
        res.statusCode = 403;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        return res.end(JSON.stringify({ error: "Founder enrollment invitation is invalid or expired." }));
      }
      phase = "enrollment_database_gate";
      if (!(await isAliveOwnerEnrollmentOpen())) {
        res.statusCode = 409;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        return res.end(JSON.stringify({ error: "Founder enrollment has already been completed." }));
      }
    }
    phase = "better_auth_request";
    return await toNodeHandler(auth.handler)(req, res);
  } catch (error) {
    // Record only non-secret diagnostic metadata. Never log request headers,
    // cookies, enrollment tokens, passwords, or database connection strings.
    console.error("[ALIVE_OWNER_AUTH] Request failed.", {
      phase,
      pathname,
      method: req.method,
      environment: process.env.VERCEL_ENV || "unset",
      errorName: typeof error?.name === "string" ? error.name : "Error",
      errorCode: typeof error?.code === "string" ? error.code : undefined
    });
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ error: "ALIVE owner authentication could not complete. The Preview diagnostic log now records the failing stage." }));
  }
}
