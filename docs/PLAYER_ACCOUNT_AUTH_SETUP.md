# LAMBO CITY Player Account Sign-In Setup

This setup is for the isolated Preview branch only. Do not copy these credentials into Production.

## Preview address

- Player Preview: https://player-preview.lambocityrecords.com
- Google authorized JavaScript origin: https://player-preview.lambocityrecords.com
- Google authorized redirect URI: https://player-preview.lambocityrecords.com/api/auth/callback/google
- Apple return URL: https://player-preview.lambocityrecords.com/api/auth/callback/apple
- Apple website domain: player-preview.lambocityrecords.com

The dedicated Preview host is assigned to branch `alive/player-accounts-isolation-2026-12-21`. Its `BETTER_AUTH_URL` is set only for that Preview branch.

## Google

Create a Web application OAuth client in Google Auth Platform. Register the authorized JavaScript origin and redirect URI above. Add the resulting values to this Vercel Preview branch only:

- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

No Google Drive, Gmail, or other account data scopes are requested by the player sign-in flow.

## Apple

Sign in with Apple for a website requires an Apple Developer account, a Sign in with Apple-enabled primary App ID, a Services ID, and a Sign in with Apple private key.

Configure the Services ID with:

- Domain: `player-preview.lambocityrecords.com`
- Return URL: the Apple return URL above

Apple also requires its domain-association verification file to be served from this host at `/.well-known/apple-developer-domain-association.txt`. Obtain that file from Apple Developer and add it to the Preview before completing Apple verification.

Add these values to the Preview branch only:

- `APPLE_CLIENT_ID` (the Services ID)
- `APPLE_TEAM_ID`
- `APPLE_KEY_ID`
- `APPLE_PRIVATE_KEY` (the contents of the downloaded .p8 file)

The server generates Apple's short-lived ES256 client-secret JWT automatically and renews it as needed. Do not create or store a static Apple client-secret JWT.

## Optional email backup

Email-code sign-in stays hidden until both `RESEND_API_KEY` and `EMAIL_FROM` are configured on this same Preview branch. It is not required for Google or Apple sign-in.

## Safety rules

- Never commit OAuth secrets, Apple private keys, or Resend keys to Git.
- Never place these values in Production for Preview testing.
- Google and Apple sign-in remain separate from ALIVE Owner and HERO.
- Same-email provider sign-ins are not silently merged. Users must already be signed in to deliberately link another provider.
