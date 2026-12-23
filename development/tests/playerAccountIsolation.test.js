import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getPlayerDatabaseUrl } from "../../server/databaseTargets.js";
import { getPlayerAuthOriginConfig, isSameOriginRequest } from "../../server/origin.js";

test("player accounts require their own database and never fall back to ALIVE storage", () => {
  assert.equal(getPlayerDatabaseUrl({ PLAYER_DATABASE_URL: "postgres://player", ALIVE_DATABASE_URL: "postgres://owner" }), "postgres://player");
  assert.equal(getPlayerDatabaseUrl({ ALIVE_DATABASE_URL: "postgres://owner", DATABASE_URL: "postgres://legacy" }), "");
});

test("player auth uses a separate cookie namespace and no account auto-linking", async () => {
  const [player, owner] = await Promise.all([
    readFile(new URL("../../server/auth.js", import.meta.url), "utf8"),
    readFile(new URL("../../alive/server/ownerAuth.js", import.meta.url), "utf8")
  ]);
  assert.match(player, /cookiePrefix:\s*"lambo-player"/);
  assert.match(owner, /cookiePrefix:\s*"alive-owner"/);
  assert.match(player, /accountLinking:\s*\{\s*enabled:\s*true,\s*disableImplicitLinking:\s*true,\s*allowDifferentEmails:\s*true\s*\}/);
  assert.match(player, /encryptOAuthTokens:\s*true/);
  assert.match(player, /GOOGLE_CLIENT_ID/);
  assert.match(player, /APPLE_CLIENT_ID/);
  assert.match(player, /APPLE_TEAM_ID/);
  assert.match(player, /APPLE_KEY_ID/);
  assert.match(player, /APPLE_PRIVATE_KEY/);
  assert.match(player, /apple\.placeholder\.invalid/);
  assert.match(player, /https:\/\/appleid\.apple\.com/);
  assert.match(player, /webAuthnChallengeCookie:\s*"lambo-player-passkey"/);
  assert.match(owner, /alive-owner-passkey/);
});

test("player profile API authenticates through player auth and protects writes by origin", async () => {
  const api = await readFile(new URL("../../api/player/profile.js", import.meta.url), "utf8");
  assert.match(api, /auth\.api\.getSession/);
  assert.match(api, /isSameOriginRequest\(req\)/);
  assert.match(api, /player_profiles/);
  const hud = await readFile(new URL("../../hud.js", import.meta.url), "utf8");
  assert.match(hud, /import\("\.\/playerAccounts\.js"\)/);
  assert.match(hud, /lc-open-player-account/);
});

test("player database migration contains no ALIVE owner tables", async () => {
  const sql = await readFile(new URL("../../migrations/001_player_accounts.sql", import.meta.url), "utf8");
  assert.match(sql, /CREATE TABLE IF NOT EXISTS "user"/);
  assert.match(sql, /CREATE TABLE IF NOT EXISTS player_profiles/);
  assert.doesNotMatch(sql, /alive_owner|ALIVE_DATABASE_URL/i);
});

test("Preview passkeys are scoped to the stable branch origin", () => {
  const config = getPlayerAuthOriginConfig({
    VERCEL_ENV: "preview",
    VERCEL_BRANCH_URL: "player-accounts.example.vercel.app",
    VERCEL_URL: "deployment.example.vercel.app"
  });
  assert.equal(config.baseURL, "https://player-accounts.example.vercel.app");
  assert.equal(config.rpID, "player-accounts.example.vercel.app");
  assert.deepEqual(config.passkeyOrigins, ["https://player-accounts.example.vercel.app"]);
});

test("dedicated player Preview domain overrides deployment aliases for OAuth and passkeys", () => {
  const config = getPlayerAuthOriginConfig({
    VERCEL_ENV: "preview",
    BETTER_AUTH_URL: "https://player-preview.lambocityrecords.com",
    VERCEL_BRANCH_URL: "lambo-city-records-git-45c3a6-lambocityyachtclub-2911s-projects.vercel.app",
    VERCEL_URL: "deployment.example.vercel.app"
  });
  assert.equal(config.baseURL, "https://player-preview.lambocityrecords.com");
  assert.equal(config.rpID, "player-preview.lambocityrecords.com");
  assert.deepEqual(config.passkeyOrigins, ["https://player-preview.lambocityrecords.com"]);
  assert.ok(config.trustedOrigins.includes("https://lambo-city-records-git-45c3a6-lambocityyachtclub-2911s-projects.vercel.app"));
});

test("player profile writes reject cross-origin requests", () => {
  const env = { VERCEL_ENV: "preview", VERCEL_BRANCH_URL: "player-accounts.example.vercel.app" };
  assert.equal(isSameOriginRequest({ headers: { origin: "https://player-accounts.example.vercel.app", "sec-fetch-site": "same-origin" } }, env), true);
  assert.equal(isSameOriginRequest({ headers: { origin: "https://attacker.example", "sec-fetch-site": "cross-site" } }, env), false);
});

test("social providers are exposed only when Preview credentials are configured", async () => {
  const providers = await readFile(new URL("../../api/player/providers.js", import.meta.url), "utf8");
  assert.match(providers, /GOOGLE_CLIENT_ID && process\.env\.GOOGLE_CLIENT_SECRET/);
  assert.match(providers, /APPLE_CLIENT_ID && process\.env\.APPLE_TEAM_ID && process\.env\.APPLE_KEY_ID && process\.env\.APPLE_PRIVATE_KEY/);
  assert.match(providers, /RESEND_API_KEY && process\.env\.EMAIL_FROM/);
  const client = await readFile(new URL("../../playerAccounts.js", import.meta.url), "utf8");
  assert.match(client, /client\.signIn\.social/);
  assert.match(client, /client\.linkSocial/);
  assert.match(client, /client\.passkey\.addPasskey/);
  assert.match(client, /api\/player\/providers/);
});

test("guest-first player identity is created automatically and can be claimed without losing its profile", async () => {
  const [auth, client, profileApi, player, hud, migration, passport, phone, companion, companionApi] = await Promise.all([
    readFile(new URL("../../server/auth.js", import.meta.url), "utf8"),
    readFile(new URL("../../playerAccounts.js", import.meta.url), "utf8"),
    readFile(new URL("../../api/player/profile.js", import.meta.url), "utf8"),
    readFile(new URL("../../player.js", import.meta.url), "utf8"),
    readFile(new URL("../../hud.js", import.meta.url), "utf8"),
    readFile(new URL("../../migrations/002_anonymous_player_accounts.sql", import.meta.url), "utf8"),
    readFile(new URL("../../yachtClubPassportExperience.js", import.meta.url), "utf8"),
    readFile(new URL("../../playerProfilePhoneExperience.js", import.meta.url), "utf8"),
    readFile(new URL("../../aliveWorldCompanion.js", import.meta.url), "utf8"),
    readFile(new URL("../../server/aliveIdentityApi.js", import.meta.url), "utf8")
  ]);
  assert.match(auth, /anonymous\(\{/);
  assert.match(auth, /onLinkAccount/);
  assert.match(auth, /INSERT INTO player_profiles/);
  assert.match(client, /anonymousClient\(\)/);
  assert.match(client, /client\.signIn\.anonymous\(\)/);
  assert.match(client, /function ensurePlayerSession/);
  assert.match(client, /CONTINUE AS GUEST/);
  assert.match(client, /STARTING YOUR PLAYER IDENTITY/);
  assert.match(client, /client\.signIn\.emailOtp/);
  assert.match(profileApi, /INSERT INTO player_profiles/);
  assert.match(profileApi, /isAnonymous: session\.user\.isAnonymous === true/);
  assert.match(player, /player\.userData\.lamboCityIdentity/);
  assert.match(hud, /module\.default\.init\(\)/);
  assert.match(client, /client\.passkey\.listUserPasskeys\(\)/);
  assert.match(client, /RECOVER MY EXISTING PLAYER WITH A PASSKEY/);
  assert.match(client, /WELCOME BACK\. YOUR EXISTING PLAYER PROFILE HAS BEEN RESTORED\./);
  assert.match(client, /if \(user\.isAnonymous && availableProviders\.email\)[\s\S]*?\n  }\s*\n\s*if \(user\.isAnonymous\) \{\s*const recoverDivider/);
  assert.match(client, /RECOVER MY EXISTING PLAYER WITH A PASSKEY/);
  assert.match(client, /const isSecured = !user\.isAnonymous \|\| hasPasskey \|\| hasSocialProvider/);
  assert.match(hud, /identity\.isSecured \? "PLAYER ACCOUNT  ·  SECURED" : "PLAYER ACCOUNT  ·  GUEST"/);
  assert.match(migration, /ADD COLUMN IF NOT EXISTS "isAnonymous" boolean/);
  assert.match(client, /openYachtClubPassport\(\{ displayName:[^}]*avatarImage:[^}]*isSecured \}\)/);
  assert.match(passport, /"PLAYER PASSPORT"/);
  assert.match(passport, /"ISSUED ONLY AFTER APPROVED YACHT CLUB ADMISSION"/);
  assert.match(passport, /"PLAYER ACCOUNT • SECURED"/);
  assert.doesNotMatch(passport, /makeElement\("div", "YACHT CLUB",/);
  assert.match(passport, /makeElement\("div", "LC",/);
  assert.doesNotMatch(passport, /makeElement\("div", "LCYC",/);
  assert.match(phone, /\["MY PASSPORT","Your universal LAMBO CITY player identity"\]/);
  assert.match(phone, /openYachtClubPassport\(\{/);
  assert.match(companion, /fetch\("\/api\/alive\/identity"/);
  assert.match(companionApi, /const ownerId = session\?\.user\?\.id/);
  assert.match(companionApi, /WHERE owner_id = \$1/);
});
