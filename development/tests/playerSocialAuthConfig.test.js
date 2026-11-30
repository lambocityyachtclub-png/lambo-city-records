import test from "node:test";
import assert from "node:assert/strict";
import { generateKeyPairSync, verify } from "node:crypto";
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

test("Apple client secret is generated as a signed ES256 JWT with a six-month-safe expiry", async () => {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "prime256v1" });
  const env = {
    APPLE_CLIENT_ID: "com.lambocity.records.signin",
    APPLE_TEAM_ID: "TEAM123",
    APPLE_KEY_ID: "KEY123",
    APPLE_PRIVATE_KEY: privateKey.export({ type: "pkcs8", format: "pem" })
  };
  const provider = await getPlayerSocialProviders(env).apple();
  const [headerPart, payloadPart, signaturePart] = provider.clientSecret.split(".");
  const header = JSON.parse(Buffer.from(headerPart, "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(payloadPart, "base64url").toString("utf8"));
  assert.deepEqual(header, { alg: "ES256", kid: "KEY123" });
  assert.equal(payload.iss, "TEAM123");
  assert.equal(payload.sub, "com.lambocity.records.signin");
  assert.equal(payload.aud, "https://appleid.apple.com");
  assert.equal(payload.exp - payload.iat, 180 * 24 * 60 * 60);
  assert.equal(verify(
    "sha256",
    Buffer.from(headerPart + "." + payloadPart),
    { key: publicKey, dsaEncoding: "ieee-p1363" },
    Buffer.from(signaturePart, "base64url")
  ), true);
});
