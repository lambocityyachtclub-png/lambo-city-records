import { toNodeHandler } from "better-auth/node";
import { getAliveOwnerAuth, isAliveOwnerEnrollmentOpen } from "../../../../../alive/server/ownerAuth.js";
import { isValidOwnerEnrollmentToken } from "../../../../../alive/server/ownerEnrollment.js";

export const config = {
  api: { bodyParser: false }
};

export default async function handler(req, res) {
  if (String(req.method || "").toUpperCase() !== "POST") {
    res.setHeader("Allow", "POST");
    res.statusCode = 405;
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ error: "Method not allowed." }));
  }

  if (!isValidOwnerEnrollmentToken(req, process.env)) {
    res.statusCode = 403;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ error: "Founder enrollment invitation is invalid or expired." }));
  }

  try {
    if (!(await isAliveOwnerEnrollmentOpen())) {
      res.statusCode = 409;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      return res.end(JSON.stringify({ error: "Founder enrollment has already been completed." }));
    }
    const auth = getAliveOwnerAuth();
    return await toNodeHandler(auth.handler)(req, res);
  } catch {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    return res.end(JSON.stringify({ error: "ALIVE owner account creation is temporarily unavailable." }));
  }
}
