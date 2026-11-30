# ALIVE ID — Apple and Google Sign-In Setup

Status: Integration code added; provider credentials and external-console setup remain
Scope: Configure and verify Preview first. Do not add these credentials to Production until separately approved.

## What the code now does

- Better Auth uses the existing player account system and database.
- Google is enabled only when both `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` exist.
- Apple is enabled only when all four Apple values exist: `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, and `APPLE_PRIVATE_KEY`.
- Apple's ES256 client-secret JWT is generated server-side at runtime with a 180-day lifetime; it is not stored as a static expiring secret.
- The public `GET /api/player/auth-options` endpoint returns only provider availability booleans. It never returns credentials.
- The ALIVE ID screen displays only providers that are fully configured. Email remains an optional fallback and guest entry remains available.
- After a social sign-in, a visitor chooses an ALIVE username; the existing profile API then links their Companion to that authenticated account.
- If a provider is missing or sign-in fails, the visitor can continue as a guest. No production authentication rules are weakened.

## Preview callback base

Use the current Preview branch hostname:

`https://lambo-city-records-git-3f366a-lambocityyachtclub-2911s-projects.vercel.app`

Google redirect URI:

`https://lambo-city-records-git-3f366a-lambocityyachtclub-2911s-projects.vercel.app/api/auth/callback/google`

Apple return URL:

`https://lambo-city-records-git-3f366a-lambocityyachtclub-2911s-projects.vercel.app/api/auth/callback/apple`

If the Preview branch hostname changes, update the provider-console callback/return URL to match the active `VERCEL_BRANCH_URL` hostname. Do not use an individual deployment's one-off URL when the stable branch hostname is available.

## Google setup

1. Create or select the LAMBO CITY project in Google Cloud Console.
2. Configure the OAuth consent screen and add the test users required while the app remains in testing.
3. Create an OAuth Client ID of type **Web application**.
4. Add the Preview callback above under **Authorized redirect URIs**.
5. Store the resulting values in Vercel as **Preview-only, branch-scoped** environment variables on `alive/guest-first-companion-current-main`:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
6. Redeploy Preview and verify `/api/player/auth-options` reports `google: true`.
7. Test new sign-in, returning sign-in, cancellation, profile username creation, Companion sync, and sign-out.

Google's official Better Auth guide: https://better-auth.com/docs/authentication/google

## Apple setup

Apple requires an active Apple Developer Program account.

1. In Apple Developer > Certificates, Identifiers & Profiles, create an App ID with **Sign in with Apple** enabled.
2. Create a **Services ID** for web sign-in and enable **Sign in with Apple** for it. The Services ID is `APPLE_CLIENT_ID`.
3. Configure the Services ID with the Preview domain and Apple return URL above. Apple may require domain association/verification; if the Vercel branch hostname cannot be verified, use a verified custom Preview hostname under `lambocityrecords.com` before enabling Apple.
4. Create a Sign in with Apple key and download the `.p8` private key. Record its Key ID and your Apple Team ID.
5. Store these as **Preview-only, branch-scoped** Vercel variables:
   - `APPLE_CLIENT_ID` — Services ID
   - `APPLE_TEAM_ID` — Apple Developer Team ID
   - `APPLE_KEY_ID` — Sign in with Apple key ID
   - `APPLE_PRIVATE_KEY` — full PEM contents of the downloaded `.p8` key; keep it server-side and never paste it into chat or source control
6. Redeploy Preview and verify `/api/player/auth-options` reports `apple: true`.
7. Test first authorization (including Apple's optional name/email disclosure), repeat sign-in, cancellation, username setup, Companion sync, and sign-out.

The server generates the Apple client-secret JWT from the private key and rotates it on demand. The private key itself must remain confidential.

Apple's official Better Auth guide: https://better-auth.com/docs/authentication/apple

## Acceptance checklist

- [ ] Google credentials are configured in Preview only.
- [ ] Google sign-in works on iPad Safari and desktop browser.
- [ ] Apple credentials and verified Preview callback are configured.
- [ ] Apple sign-in works on iPad Safari and desktop browser.
- [ ] Returning users restore the same ALIVE ID.
- [ ] New social users can choose a unique ALIVE username.
- [ ] Guest Companion data is preserved and linked after successful sign-in.
- [ ] Provider cancellation/failure leaves guest mode usable.
- [ ] Email OTP remains a fallback, not a requirement to enter the world.
- [ ] Production environment and deployment remain unchanged.
