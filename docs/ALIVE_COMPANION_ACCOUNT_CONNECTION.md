# ALIVE Account Foundation — Preview 1.0

**Status:** Isolated development candidate. Not production account launch.
**Owner-approved scope:** Issue #332.
**Protected production base:** `ca32cbafb516bcd0c498c470fca6e33d2c1da264`.
**Working branch:** `alive/official-account-foundation-preview-2027-01-02`.

## Purpose

Connect the accepted guest-first MY ALIVE Companion to a real LAMBO CITY player account. The account owns the ALIVE identity record; the Companion reads and saves that identity through an authenticated, server-side API.

## What this candidate is designed to provide

- A guest player session that can be used without providing personal information.
- A passkey that can secure the same player identity for later sign-in on supported devices.
- Player profile storage in a dedicated LAMBO CITY player-account database.
- ALIVE Companion identity storage in the same dedicated player-account database.
- Server-derived identity ownership; clients cannot choose or impersonate an owner ID.
- Same-origin protection for identity writes, no-store responses, bounded payloads, and private-by-default identity/memory fields.
- Explicit guest-to-account linking. A guest identity is transferred with the account profile in one database transaction. If the destination account already owns a different Companion identity, linking fails safely rather than overwriting either identity.
- Companion UI reads the authenticated account's saved identity and sends future edits to the account API. Guest-only use continues to save locally.

## Sign-in methods in this Preview

This isolated Preview is configured for passkey testing. Email and social sign-in are not enabled in this candidate until their provider configuration is separately approved and verified. A guest identity is temporary until a passkey or another supported sign-in method is attached.

A passkey is a sign-in credential. The user must test that their chosen device ecosystem can make that passkey available on the other device they intend to use.

## Database and environment boundaries

- Use `PLAYER_DATABASE_URL` only. The server deliberately does not fall back to `DATABASE_URL` or `ALIVE_DATABASE_URL`.
- Use the dedicated LAMBO CITY player-account Preview database only.
- The database tables are already present on the dedicated Preview database: Better Auth user/session/account/verification/passkey tables, player profiles, and ALIVE personal identities.
- The SQL migration files are included for reproducibility. They are not permission to apply migrations to production.
- No production database, production authentication, production environment variables, or ALIVE Owner database are changed.
- No Resend email delivery, paid AI, external OAuth, crypto, payments, or account-provider activation is included.

## Identity and recovery behavior

- The server derives `ownerId` from the verified Better Auth session.
- The API permits one active Companion identity per owner. A second different identity is rejected with a conflict rather than silently replacing the existing one.
- Guest-to-account transfer updates the identity row's `owner_id` and JSON `ownerId` together.
- If a destination account already has its own Companion identity, the guest record remains preserved; this Preview does not merge two identities automatically.
- A local guest backup remains on the device. A cloud account identity is not considered cross-device verified until a second-browser/device recovery test succeeds.

## Required verification before owner Preview

1. Exact-head Development Engine Tests and World System Checks pass.
2. Muse reviews the exact changed files and account/data ownership boundaries.
3. Vercel Preview uses branch-scoped `PLAYER_DATABASE_URL` and a unique `BETTER_AUTH_SECRET`; no production variables are inherited.
4. A guest can create a Companion and save it to the account API.
5. Add a passkey, sign out, and sign back in with that passkey.
6. On a second browser/device, sign in with the same passkey and confirm the same Companion loads from the account.
7. Confirm unauthenticated identity reads are denied, cross-origin writes are denied, and another account cannot read or replace the identity.
8. Confirm full LAMBO CITY, movement, Citizen Phone, Studio, audio, and iPad Safari remain intact.

## Release boundary

This is a Preview-only implementation candidate. It must not be merged or deployed to production until automated checks, independent review, and the owner's hands-on Preview acceptance are complete. The owner has approved development of this milestone, not a production account launch.
