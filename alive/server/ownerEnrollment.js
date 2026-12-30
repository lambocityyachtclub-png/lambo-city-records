import { timingSafeEqual } from "node:crypto";

export function isOwnerSignupRequest(req) {
  if (String(req?.method || "").toUpperCase() !== "POST") return false;
  try {
    const pathname = new URL(req.url || "/", "https://alive.invalid").pathname;
    return pathname.startsWith("/api/alive/auth/sign-up/");
  } catch {
    return false;
  }
}

export function getOwnerEnrollmentTokenFailureReason(req, env = process.env, now = Date.now()) {
  if (env.VERCEL_ENV !== "preview") return "preview_only";
  const expected = env.ALIVE_OWNER_ENROLLMENT_SECRET;
  const expiresAt = Number(env.ALIVE_OWNER_ENROLLMENT_EXPIRES_AT);
  if (typeof expected !== "string" || expected.length < 48) return "enrollment_secret_not_configured";
  if (!Number.isSafeInteger(expiresAt)) return "expiration_not_configured";
  if (now >= expiresAt) return "invitation_expired";
  const headers = req?.headers || {};
  const supplied = headers["x-alive-owner-enrollment-token"] || headers["X-ALIVE-OWNER-ENROLLMENT-TOKEN"];
  if (typeof supplied !== "string" || !supplied) return "invitation_token_missing";
  const left = Buffer.from(expected, "utf8");
  const right = Buffer.from(supplied, "utf8");
  if (left.length !== right.length) return "invitation_token_invalid";
  return timingSafeEqual(left, right) ? null : "invitation_token_invalid";
}

export function isValidOwnerEnrollmentToken(req, env = process.env, now = Date.now()) {
  return getOwnerEnrollmentTokenFailureReason(req, env, now) === null;
}
