export function getPlayerSocialProviders(env = process.env) {
  const providers = {};
  const googleClientId = env.GOOGLE_CLIENT_ID?.trim();
  const googleClientSecret = env.GOOGLE_CLIENT_SECRET?.trim();
  if (googleClientId && googleClientSecret) {
    providers.google = { clientId: googleClientId, clientSecret: googleClientSecret };
  }

  const appleClientId = env.APPLE_CLIENT_ID?.trim();
  const appleClientSecret = env.APPLE_CLIENT_SECRET?.trim();
  if (appleClientId && appleClientSecret) {
    providers.apple = { clientId: appleClientId, clientSecret: appleClientSecret };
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
