# ALIVE Companion ↔ LAMBO CITY Account Connection

## Purpose

Connect a visitor's guest-first LAMBO CITY player identity to an account the visitor explicitly controls, then attach the ALIVE Companion's private identity record to that same authenticated account. ALIVE identity remains reusable outside LAMBO CITY; this is the first host integration.

## Current implementation slice

- Better Auth player session endpoint at `/api/auth/*`.
- Guest-first player session, email one-time-code sign-in, device passkeys, and optional Google / Apple sign-in when their Preview provider credentials are configured.
- Google / Apple account linking is explicit. Implicit same-email account merging is disabled.
- Player profile API is owner-session scoped and same-origin protected for writes.
- ALIVE identity API is owner-session scoped. It derives `ownerId` from the verified server session, never from request input.
- Guest Companion profile can be synchronized from local storage to the authenticated account after sign-in. Local backup remains intact.
- When a guest account is claimed, the server attempts to transfer its ALIVE identity record to the claimed account and updates the JSON owner field in the same database statement.
- A small account entry point is added to the existing HUD; player account initialization is loaded after the current world/HUD startup stages.

## Account and data ownership

- Player accounts use `PLAYER_DATABASE_URL` only. There is no fallback to ALIVE owner database or generic database environment variables.
- ALIVE identity records reference the authenticated account ID.
- Private memory access remains owner-only; training use remains false; sharing remains private by default.
- OAuth credentials and tokens are not written to source. Provider buttons are shown only when the corresponding server-side provider configuration exists.
- Email OTP requires a verified sender configuration. Missing mail/provider configuration is reported as unavailable; it is not bypassed.
- Account linking is an explicit authenticated action. A same-email social login does not silently merge accounts.

## Preview database migration order

Apply only to the dedicated, isolated LAMBO CITY player-account Preview database, after its owner verifies the target:

1. `migrations/001_player_accounts.sql`
2. `migrations/002_anonymous_player_accounts.sql`
3. `migrations/003_alive_personal_identities.sql`

These migrations have not been applied by this change. Do not apply them to production or the ALIVE owner database.

## Preview configuration requirements

Required server-side Preview variables:

- `PLAYER_DATABASE_URL` — dedicated player-account database only.
- `BETTER_AUTH_SECRET` — high-entropy Better Auth signing secret.
- `RESEND_API_KEY` and `EMAIL_FROM` — required for email one-time-code delivery.

Optional Preview provider variables:

- Google: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`.
- Apple: `APPLE_CLIENT_ID`, `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_PRIVATE_KEY`.

No variable values or credentials are included in this branch. No Vercel environment settings, database, billing, project settings, or production configuration were changed.

## Boundaries / remaining work

- This slice connects the Companion identity record to an authenticated player account; it does not yet connect third-party productivity accounts such as Google Drive, Gmail, calendar, or social networks as Companion tools.
- It does not yet bind the record to HERO's exact live Three.js model object. That remains a separate host-runtime integration using the existing playable model, without recreating or visually redesigning HERO.
- The actual Companion creation/editor experience and account-link smoke test on a configured Preview still need verification.
- The dedicated Preview database migrations and environment readiness must be owner-verified before claiming live account persistence.
- No production merge or deployment is authorized.

## Validation plan

- Run the full Development Engine Tests and Change Scope Guard on the exact PR head.
- Verify unauthenticated identity GET returns 401 and cross-origin identity writes return 403.
- Verify the authenticated identity owner is always derived from the server session.
- Verify guest-to-account claim preserves the Companion record and does not overwrite another account's identity.
- Verify a fresh Preview account can sign in, save/reload a Companion identity, and link a provider only after explicit user action.
- Verify existing LAMBO CITY startup, movement, Records HQ, Floor 2 Studio, audio/session, and iPad Safari behavior remain intact.
