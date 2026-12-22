# HERO — First LAMBO CITY Player Account

## Purpose

HERO is intended to be the first ordinary LAMBO CITY player account and artist identity. This account is separate from the private ALIVE owner identity. It does not grant Yacht Club membership, a member-only Boarding Pass, admin rights, or owner access.

## Preview account foundation

The Preview branch now includes:
- Better Auth email one-time-code authentication at `/api/auth/*`.
- A dedicated player database selected only through `PLAYER_DATABASE_URL`; it never falls back to ALIVE or a generic database variable.
- Authenticated player profile read/write at `/api/player/profile`.
- Same-origin protection on profile writes, short-lived OTPs, limited attempts, rate limiting, and device passkey enrollment.
- A prefilled `HERO` username in the account creation form.
- A separate Preview-only Vercel environment configuration for this player-account branch.

The dedicated Neon project is `lambo-city-player-accounts`, branch `player-accounts-preview`. At the time of this audit, it contained zero users, zero profiles, zero passkeys, and zero sessions.

## First-account activation

1. Open the LAMBO CITY Preview deployment for this exact branch after Vercel reports the deployment as READY.
2. Open the Player Account panel.
3. Keep the username as `HERO` (or choose another username if desired).
4. Enter the email address HERO should own. The email address must be controlled by the user; it is not prefilled or inferred.
5. Request the six-digit one-time code and enter the code received by email.
6. Complete the device passkey prompt. The passkey belongs to the player account and is separate from ALIVE owner authentication.
7. Confirm the account panel reports the account connected and the profile survives a reload/sign-in test.

The assistant cannot complete the email verification or device passkey ceremony on the user's behalf. No account row should be manually inserted or created without the user's verified email and passkey ceremony.

## Current check status

The four existing repository checks on this PR's latest commit passed: Development Engine Tests, World System Checks, Floor 2 Studio Checks, and Festival Main Stage Upgrade Checks. Vercel has not yet produced a deployment for the latest account-backend commit because the project hit its daily Preview deployment build-rate limit. The only currently listed READY deployment is an earlier commit and must not be used to test first-account enrollment.

## Release and privacy boundaries

- Preview only. No production environment variables, production database, or production deployment were changed.
- The first HERO player account is not an ALIVE owner account.
- Public profile fields must never expose email, authentication credentials, passkeys, or session tokens.
- Passport/collectible display does not prove Yacht Club membership and grants no access.
- No NFT mint, wallet connection, payment, follow/friend persistence, player messaging, or player-to-player lookup is activated.
- First account creation is not considered complete until the user verifies email, registers a passkey, and the account/profile survive reload and sign-in on the Preview.
