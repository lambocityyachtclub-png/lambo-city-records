import { betterAuth } from "better-auth";
import { anonymous, emailOTP } from "better-auth/plugins";
import { passkey } from "@better-auth/passkey";
import { Pool } from "pg";
import { sign as cryptoSign } from "node:crypto";
import { getPlayerAuthOriginConfig } from "./origin.js";
import { getPlayerDatabaseUrl } from "./databaseTargets.js";

const databaseUrl = getPlayerDatabaseUrl();
const authSecret = process.env.BETTER_AUTH_SECRET;

if (!databaseUrl) {
  throw new Error("PLAYER_DATABASE_URL is required for LAMBO CITY player accounts.");
}
if (typeof authSecret !== "string" || authSecret.length < 32) {
  throw new Error("BETTER_AUTH_SECRET must be configured for LAMBO CITY player accounts.");
}

const authOrigin = getPlayerAuthOriginConfig();
function generateAppleClientSecret() {
  const clientId = process.env.APPLE_CLIENT_ID;
  const teamId = process.env.APPLE_TEAM_ID;
  const keyId = process.env.APPLE_KEY_ID;
  const privateKey = process.env.APPLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!clientId || !teamId || !keyId || !privateKey) {
    throw new Error("Sign in with Apple credentials are incomplete.");
  }
  const now = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "ES256", kid: keyId })).toString("base64url");
  const payload = Buffer.from(JSON.stringify({
    iss: teamId,
    iat: now,
    exp: now + 180 * 24 * 60 * 60,
    aud: "https://appleid.apple.com",
    sub: clientId
  })).toString("base64url");
  const signingInput = header + "." + payload;
  const signature = cryptoSign("sha256", Buffer.from(signingInput), {
    key: privateKey,
    dsaEncoding: "ieee-p1363"
  }).toString("base64url");
  return signingInput + "." + signature;
}

const appleConfigured = Boolean(
  process.env.APPLE_CLIENT_ID &&
  process.env.APPLE_TEAM_ID &&
  process.env.APPLE_KEY_ID &&
  process.env.APPLE_PRIVATE_KEY
);

export const pool = new Pool({
  connectionString: databaseUrl,
  ssl: { rejectUnauthorized: true },
  max: 5,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 10000
});

async function sendPlayerCode({ email, otp, type }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!apiKey || !from) {
    throw new Error("LAMBO CITY email delivery is not configured yet. Email verification will be enabled after the verified sender is connected.");
  }
  const purpose = type === "email-verification"
    ? "Verify your LAMBO CITY account"
    : type === "forget-password"
      ? "Recover your LAMBO CITY account"
      : "Your LAMBO CITY sign-in code";
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + apiKey,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: purpose,
      html: '<div style="background:#080611;color:#f7f1e6;padding:32px;font-family:Arial,sans-serif"><div style="color:#d8b66a;letter-spacing:4px;font-size:12px">LAMBO CITY RECORDS</div><h1 style="font-size:24px;margin:24px 0 8px">' + purpose + '</h1><p style="color:#c9c2b4">Use this one-time code to continue. It expires in five minutes.</p><div style="font-size:32px;letter-spacing:8px;font-weight:700;color:#e8c879;padding:20px 0">' + otp + '</div><p style="color:#8f887d;font-size:12px">If you did not request this code, you can ignore this message.</p></div>'
    })
  });
  if (!response.ok) {
    throw new Error("LAMBO CITY could not deliver the email code. Please try again later.");
  }
}

export const auth = betterAuth({
  appName: "LAMBO CITY",
  baseURL: authOrigin.baseURL,
  advanced: { cookiePrefix: "lambo-player" },
  secret: authSecret,
  trustedOrigins: [...authOrigin.trustedOrigins, ...(appleConfigured ? ["https://appleid.apple.com"] : [])],
  database: pool,
  emailAndPassword: { enabled: false },
  // Player accounts may add another provider only after an authenticated, explicit link action.
  // Same-email OAuth sign-ins never silently merge with an existing player account.
  account: {
    encryptOAuthTokens: true,
    accountLinking: { enabled: true, disableImplicitLinking: true, allowDifferentEmails: true }
  },
  socialProviders: {
    ...(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET ? {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET
      }
    } : {}),
    ...(appleConfigured ? {
      apple: async () => ({
        clientId: process.env.APPLE_CLIENT_ID,
        clientSecret: generateAppleClientSecret(),
        mapProfileToUser: profile => ({
          email: profile.email ?? `${profile.sub}@apple.placeholder.invalid`
        })
      })
    } : {})
  },
  plugins: [
    anonymous({
      generateName: () => "PLAYER_" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      onLinkAccount: async ({ anonymousUser, newUser }) => {
        const sourceId = anonymousUser?.user?.id;
        const targetId = newUser?.user?.id;
        if (!sourceId || !targetId || sourceId === targetId) return;

        // Transfer the guest profile and ALIVE identity together. If the target
        // account already owns a Companion identity, fail closed: never overwrite
        // it or silently create a second primary identity.
        const client = await pool.connect();
        try {
          await client.query("BEGIN");
          // Coordinate guest claims with normal account identity writes by locking
          // both account rows in a stable order.
          await client.query(
            `SELECT id FROM "user" WHERE id = ANY($1::text[]) ORDER BY id FOR UPDATE`,
            [[sourceId, targetId]]
          );
          await client.query(
            `INSERT INTO player_profiles (user_id, username, avatar_images, bio, created_at, updated_at)
             SELECT $2,
                    CASE
                      WHEN EXISTS (
                        SELECT 1 FROM player_profiles AS existing
                        WHERE existing.username = source.username AND existing.user_id <> $2
                      )
                      THEN 'PLAYER_' || upper(substr(md5($2), 1, 8))
                      ELSE source.username
                    END,
                    source.avatar_images, source.bio, source.created_at, now()
             FROM player_profiles AS source
             WHERE source.user_id = $1
             ON CONFLICT (user_id) DO NOTHING`,
            [sourceId, targetId]
          );

          const sourceIdentity = await client.query(
            `SELECT identity_id
             FROM alive_personal_identities
             WHERE owner_id = $1
             ORDER BY updated_at DESC
             LIMIT 1
             FOR UPDATE`,
            [sourceId]
          );
          if (sourceIdentity.rows?.[0]?.identity_id) {
            const targetIdentity = await client.query(
              `SELECT identity_id
               FROM alive_personal_identities
               WHERE owner_id = $1
               ORDER BY updated_at DESC
               LIMIT 1
               FOR UPDATE`,
              [targetId]
            );
            if (targetIdentity.rows?.length) {
              throw new Error("The destination account already has an ALIVE Companion identity. The guest identity was preserved; no identity was overwritten.");
            }
            const moved = await client.query(
              `UPDATE alive_personal_identities
               SET owner_id = $3,
                   record = jsonb_set(record, '{ownerId}', to_jsonb($3::text), true),
                   updated_at = now()
               WHERE identity_id = $1 AND owner_id = $2
               RETURNING identity_id`,
              [sourceIdentity.rows[0].identity_id, sourceId, targetId]
            );
            if (!moved.rowCount) {
              throw new Error("The guest Companion identity could not be transferred safely. The guest account was preserved.");
            }
          }

          await client.query("COMMIT");
        } catch (error) {
          await client.query("ROLLBACK").catch(() => {});
          throw error;
        } finally {
          client.release();
        }
      }
    }),
    emailOTP({
      otpLength: 6,
      expiresIn: 300,
      allowedAttempts: 5,
      storeOTP: "hashed",
      sendVerificationOTP: sendPlayerCode
    }),
    passkey({
      rpID: authOrigin.rpID,
      rpName: "LAMBO CITY",
      origin: authOrigin.passkeyOrigins,
      advanced: { webAuthnChallengeCookie: "lambo-player-passkey" }
    })
  ],
  session: { expiresIn: 60 * 60 * 24 * 30, updateAge: 60 * 60 * 24 },
  rateLimit: { enabled: true, window: 60, max: 10 }
});
