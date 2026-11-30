import { createPrivateKey, sign } from "node:crypto";

function base64url(value) {
  return Buffer.from(value).toString("base64url");
}

async function generateAppleClientSecret({ teamId, keyId, privateKey, clientId }) {
  const key = createPrivateKey(privateKey.replace(/\\n/g, "\n"));
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "ES256", kid: keyId }));
  const payload = base64url(JSON.stringify({
    iss: teamId,
    iat: now,
    exp: now + 180 * 24 * 60 * 60,
    aud: "https://appleid.apple.com",
    sub: clientId
  }));
  const unsigned = header + "." + payload;
  const signature = sign("sha256", Buffer.from(unsigned), {
    key,
    dsaEncoding: "ieee-p1363"
  });
  return unsigned + "." + signature.toString("base64url");
}

export function getPlayerSocialProviders(env = process.env) {
  const providers = {};
  const googleClientId = env.GOOGLE_CLIENT_ID?.trim();
  const googleClientSecret = env.GOOGLE_CLIENT_SECRET?.trim();
  if (googleClientId && googleClientSecret) {
    providers.google = { clientId: googleClientId, clientSecret: googleClientSecret };
  }

  const appleClientId = env.APPLE_CLIENT_ID?.trim();
  const appleTeamId = env.APPLE_TEAM_ID?.trim();
  const appleKeyId = env.APPLE_KEY_ID?.trim();
  const applePrivateKey = env.APPLE_PRIVATE_KEY?.trim();
  if (appleClientId && appleTeamId && appleKeyId && applePrivateKey) {
    providers.apple = async () => ({
      clientId: appleClientId,
      clientSecret: await generateAppleClientSecret({
        clientId: appleClientId,
        teamId: appleTeamId,
        keyId: appleKeyId,
        privateKey: applePrivateKey
      })
    });
  }

  return Object.freeze(providers);
}

export function getPublicPlayerSocialProviderStatus(env = process.env) {
  const providers = getPlayerSocialProviders(env);
  return Object.freeze({
    google: Boolean(providers.google),
    apple: Boolean(providers.apple)
  });
}
