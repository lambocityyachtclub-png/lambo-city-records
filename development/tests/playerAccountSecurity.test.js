import test from "node:test";
import assert from "node:assert/strict";
import { getPlayerDatabaseUrl } from "../../server/databaseTargets.js";
import { getPlayerAuthOriginConfig, isSameOriginRequest } from "../../server/origin.js";

test("player account database never falls back to generic or ALIVE owner database URLs", () => {
  assert.equal(getPlayerDatabaseUrl({
    DATABASE_URL: "postgres://production.invalid/db",
    ALIVE_DATABASE_URL: "postgres://owner.invalid/db"
  }), "");
  assert.equal(getPlayerDatabaseUrl({
    PLAYER_DATABASE_URL: " postgres://player-preview.invalid/db ",
    DATABASE_URL: "postgres://production.invalid/db"
  }), "postgres://player-preview.invalid/db");
});

test("Preview auth origin is derived from its own Vercel branch URL", () => {
  const config = getPlayerAuthOriginConfig({
    VERCEL_ENV: "preview",
    VERCEL_BRANCH_URL: "lambo-city-preview.vercel.app",
    VERCEL_URL: "deployment-123.vercel.app"
  });
  assert.equal(config.baseURL, "https://lambo-city-preview.vercel.app");
  assert.equal(config.rpID, "lambo-city-preview.vercel.app");
  assert.ok(config.trustedOrigins.includes(config.baseURL));
});

test("production auth origin uses only canonical LAMBO CITY origins unless explicitly configured", () => {
  const config = getPlayerAuthOriginConfig({ VERCEL_ENV: "production" });
  assert.equal(config.baseURL, "https://lambocityrecords.com");
  assert.ok(config.trustedOrigins.includes("https://www.lambocityrecords.com"));
});

test("account writes require an exact trusted same-origin request", () => {
  const env = {
    VERCEL_ENV: "preview",
    VERCEL_BRANCH_URL: "lambo-city-preview.vercel.app"
  };
  assert.equal(isSameOriginRequest({
    headers: { origin: "https://lambo-city-preview.vercel.app", "sec-fetch-site": "same-origin" }
  }, env), true);
  assert.equal(isSameOriginRequest({
    headers: { origin: "https://evil.example", "sec-fetch-site": "same-origin" }
  }, env), false);
  assert.equal(isSameOriginRequest({
    headers: { origin: "https://lambo-city-preview.vercel.app", "sec-fetch-site": "cross-site" }
  }, env), false);
});
