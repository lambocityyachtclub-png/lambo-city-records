import test from "node:test";
import assert from "node:assert/strict";
import { getPlayerSocialProviders, getPublicPlayerSocialProviderStatus } from "../../server/socialProviders.js";

test("social sign-in stays unavailable unless a complete provider credential pair exists", () => {
  assert.deepEqual(getPlayerSocialProviders({}), {});
  assert.deepEqual(getPublicPlayerSocialProviderStatus({}), { google: false, apple: false });
  assert.deepEqual(getPlayerSocialProviders({ GOOGLE_CLIENT_ID: "id-only" }), {});
  assert.deepEqual(getPlayerSocialProviders({ APPLE_TEAM_ID: "team", APPLE_KEY_ID: "key", APPLE_PRIVATE_KEY: "private" }), {});
});

test("Google is enabled only when both server credentials are configured", () => {
  const env = { GOOGLE_CLIENT_ID: " google-id ", GOOGLE_CLIENT_SECRET: " google-secret " };
  assert.deepEqual(getPlayerSocialProviders(env), {
    google: { clientId: "google-id", clientSecret: "google-secret" }
  });
  assert.deepEqual(getPublicPlayerSocialProviderStatus(env), { google: true, apple: false });
});

test("Apple is enabled only when both server credentials are configured", () => {
  const env = { APPLE_CLIENT_ID: "apple-service-id", APPLE_TEAM_ID: "apple-team", APPLE_KEY_ID: "apple-key", APPLE_PRIVATE_KEY: "private-key" };
  assert.equal(typeof getPlayerSocialProviders(env).apple, "function");
  assert.deepEqual(getPublicPlayerSocialProviderStatus(env), { google: false, apple: true });
});

test("both providers can be enabled independently", () => {
  assert.deepEqual(getPublicPlayerSocialProviderStatus({
    GOOGLE_CLIENT_ID: "google-id",
    GOOGLE_CLIENT_SECRET: "google-secret",
    APPLE_CLIENT_ID: "apple-id",
    APPLE_TEAM_ID: "apple-team",
    APPLE_KEY_ID: "apple-key",
    APPLE_PRIVATE_KEY: "private-key"
  }), { google: true, apple: true });
});
