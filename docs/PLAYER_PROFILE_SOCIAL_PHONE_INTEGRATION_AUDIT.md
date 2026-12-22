# Player Profile, Yacht Club ID & City Phone — Integration Audit

**Status:** Player-account backend routes restored on the isolated Preview branch; first-player enrollment is ready for user verification. Live player-to-player social integration remains inactive.  
**Audited ref:** `preview/player-profile-social-phone-2026-12-22`  
**Related work:** PR #297, stacked on PR #296.  
**Release boundary:** Preview only. No production merge, deployment, database migration, wallet action, or membership change is authorized by this audit.

## What the repository currently proves

- `playerAccounts.js` uses the Better Auth browser client for email OTP/passkey sign-in and sign-out.
- After sign-in, the account UI calls `GET /api/player/profile`; account creation also calls `PUT /api/player/profile` with username, avatarImages, and bio.
- The account UI can open the profile and phone preview modules.
- `playerProfilePhoneExperience.js` displays the profile/phone interface. Follow and Add Friend only change local button text; they do not persist or send a request.
- `characterSystem.js` attaches local persona metadata to 16 stage crowd NPC meshes. These are named stage personas, not authenticated player records.
- `input.js` owns keyboard and mobile joystick/action-button input and an existing legacy phone overlay. The audited character system does not register a character-selection or profile-click handler.
- The new profile-open event contract is present, but no verified world-character click owner currently dispatches it.

## Blocking integration finding

The player-profile endpoint was missing from the initial PR #297 branch snapshot. It has now been restored at `api/player/profile.js`, with a dedicated Better Auth server at `server/auth.js`, the `/api/auth/*` handler, same-origin write protection, and an explicit `PLAYER_DATABASE_URL` target. The separate Neon project `lambo-city-player-accounts` is the only player-account database target. Its preview branch currently has zero users, profiles, passkeys, and sessions. The endpoint is code-complete but still requires a successful Preview deployment and real email/passkey acceptance.

Before implementing a real profile service, confirm the authoritative player identity/session source and the intended database/project/branch. Do not reuse ALIVE owner authentication or its private owner data for ordinary player accounts.

## Required next engineering sequence

1. **Player identity and profile API**
   - Confirm the Better Auth user/session schema and the correct non-production database branch.
   - Add a stable opaque public player ID tied to the authenticated player, not an email or client-supplied identifier.
   - Implement authenticated profile read/update endpoints with strict input validation, same-origin/CSRF protection, ownership checks, rate limits, and safe error handling.
   - Add explicit public visibility controls and privacy-safe defaults. Never return email, passkey, session, or private account metadata.
   - Add tests for unauthenticated access, cross-account access, invalid fields, URL/avatar validation, and privacy filtering.

2. **Yacht Club identity**
   - Link the player passport/ID to the same stable public player ID.
   - Keep universal player collectible, passport identity, approved Yacht Club membership, and member-only Boarding Pass status separate.
   - Display membership status only from an authoritative verified source. A decorative passport panel is not a credential and grants no access.

3. **Actual player character selection**
   - First identify the live player-avatar registry and the exact canvas/scene pointer-selection owner.
   - Distinguish authenticated player avatars from stage NPC personas in `characterSystem.js`.
   - Add a narrow, tested selection-to-profile bridge only after the source of player identity is known. Preserve movement, camera, joystick, existing interaction zones, and iPad touch behavior.

4. **Social relationships**
   - Add server-backed follow and friend-request actions only after stable player IDs and profile privacy exist.
   - Enforce server-side authorization, duplicate/idempotency rules, rate limits, blocking/reporting, and privacy controls.
   - Do not treat client-side button state as a relationship or acceptance record.

5. **LAMBO CITY Phone**
   - Keep the phone as a single player-facing hub.
   - Connect Profile and Yacht Club ID to the verified player services first.
   - Keep Contacts, Messages, City Map, and H.E.R.O Learn clearly marked as previews until each real service exists. Do not read device contacts or location without a separate explicit product decision and permission flow.

## Acceptance gates

- Account profile survives sign-out/sign-in and reload using the authenticated player identity.
- A second test account can view only public fields and cannot read or edit another player's private profile.
- A real player avatar click opens the correct player's profile; stage NPCs are not misrepresented as accounts.
- Follow/friend actions persist and are reflected consistently across two test accounts, with block/report/privacy behavior tested.
- Passport ID and membership status match authoritative account records; no preview credential grants entry.
- Phone and profile flows pass desktop and iPad Safari checks without changing world geometry, player controls, camera, HQ elevator, or Floor 2 Studio.
- Preview build and runtime checks pass before the work is considered complete.

## Current decision

The player identity/profile service foundation is now restored against the dedicated non-production player database. The first account is not created automatically: the user must enter an email, verify the one-time code, and register a device passkey in the Preview. The first account's display name is prefilled as `HERO`. Do not connect stage NPC personas to player accounts or treat the first enrollment as an ALIVE owner account. Continue to keep this Preview-only until deployment and desktop/iPad acceptance pass.
