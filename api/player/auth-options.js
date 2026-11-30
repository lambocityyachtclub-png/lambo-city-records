import { getPublicPlayerSocialProviderStatus } from "../../server/socialProviders.js";

export default function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Vary", "Host");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed." });
  }
  return res.status(200).json({
    providers: getPublicPlayerSocialProviderStatus()
  });
}
