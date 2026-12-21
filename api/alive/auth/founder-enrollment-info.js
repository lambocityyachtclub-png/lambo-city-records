import { getAliveDatabaseUrl, isAliveOwnerEnrollmentOpen } from "../../../../alive/server/ownerAuth.js";
import { isValidOwnerEnrollmentToken } from "../../../../alive/server/ownerEnrollment.js";
import { Pool } from "pg";

let pool;

function send(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.end(JSON.stringify(payload));
}

export default async function handler(req, res) {
  if (String(req.method || "GET").toUpperCase() !== "GET") {
    res.setHeader("Allow", "GET");
    return send(res, 405, { error: "Method not allowed." });
  }

  if (!isValidOwnerEnrollmentToken(req, process.env)) {
    return send(res, 403, { error: "This private setup invitation is invalid or expired. Request a fresh owner setup link." });
  }

  try {
    if (!pool) {
      pool = new Pool({
        connectionString: getAliveDatabaseUrl(),
        ssl: { rejectUnauthorized: false },
        max: 1,
        idleTimeoutMillis: 10000,
        connectionTimeoutMillis: 10000
      });
    }
    const result = await pool.query("SELECT EXISTS (SELECT 1 FROM alive_owner_user LIMIT 1) AS has_owner");
    if (result.rows?.[0]?.has_owner !== false) {
      return send(res, 409, { error: "Owner setup has already been completed." });
    }
    const email = String(process.env.ALIVE_OWNER_EMAIL || "").trim().toLowerCase();
    if (!email) {
      return send(res, 503, { error: "The private owner identity is not configured." });
    }
    return send(res, 200, { email });
  } catch {
    return send(res, 503, { error: "ALIVE could not verify the private owner invitation. Please try again later." });
  }
}
