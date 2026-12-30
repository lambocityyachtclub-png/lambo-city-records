import { getAliveOwnerAuth, isAliveOwnerEnrollmentOpen } from "../../alive/server/ownerAuth.js";
import { getOwnerEnrollmentTokenFailureReason } from "../../alive/server/ownerEnrollment.js";

function respond(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  return res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (req.method !== "GET") return respond(res, 405, { error: "Method not allowed." });
  if (process.env.VERCEL_ENV !== "preview") return respond(res, 404, { error: "Not found." });

  const tokenFailure = getOwnerEnrollmentTokenFailureReason(req, process.env);
  if (tokenFailure) {
    const messages = {
      preview_only: "This invitation can only be used on the isolated Preview site.",
      enrollment_secret_not_configured: "The Preview invitation security setting is missing. No account was created.",
      expiration_not_configured: "The Preview invitation expiration setting is missing. No account was created.",
      invitation_expired: "This invitation has expired. No account was created.",
      invitation_token_missing: "The invitation token did not reach the Preview server. No account was created.",
      invitation_token_invalid: "This invitation could not be verified. No account was created."
    };
    return respond(res, 403, { error: messages[tokenFailure] || "The invitation could not be verified. No account was created.", code: tokenFailure });
  }

  try {
    getAliveOwnerAuth();
    const open = await isAliveOwnerEnrollmentOpen();
    if (!open) return respond(res, 409, { error: "The Preview owner account has already been created. Do not submit another activation.", code: "enrollment_closed" });
    const ownerEmail = String(process.env.ALIVE_OWNER_EMAIL || "").trim().toLowerCase();
    if (!ownerEmail) return respond(res, 503, { error: "The authorized owner email is not configured in Preview. No account was created.", code: "owner_email_not_configured" });
    return respond(res, 200, { ready: true, ownerEmail, database: "connected", enrollment: "open" });
  } catch (error) {
    const name = error instanceof Error ? error.name : "UnknownError";
    const code = error && typeof error === "object" && "code" in error ? String(error.code) : "UNCLASSIFIED";
    console.error("[ALIVE_OWNER_ENROLLMENT] preflight_failed", { name, code });
    return respond(res, 503, { error: "The Preview authentication database could not be verified. No account was created. Please retry after the Preview configuration is repaired.", code: "preview_auth_database_unavailable" });
  }
}
