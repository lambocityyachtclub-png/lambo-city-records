<!-- Preserved from alive/guest-first-companion-current-main at 8f32cd90bce0ccf90f4aa72bfe35bc5271b703cc. Imported for reconciliation; verify against current implementation before treating as runtime truth. -->

# ALIVE Guest-First Account and Companion Sync

## Product behavior

- Visitors enter the 3D LAMBO CITY world directly. There is no new welcome page or mandatory account prompt.
- A visitor can create and save a Companion locally without registering.
- The Companion panel offers an optional **Connect Account / Sync Companion** action.
- The player account uses email one-time verification and a device passkey. Password login is disabled.
- After a verified session exists, the Companion identity is restored from the account or the local guest profile is claimed by that account.
- A saved identity can be restored on another supported device after the person signs in.

## Separation of concerns

- playerAccounts.js owns the optional account panel and loads only when requested.
- server/auth.js owns Better Auth, email OTP, passkeys, and the PostgreSQL pool.
- api/player/profile.js owns the username profile.
- api/alive/identity.js exposes the authenticated Companion identity sync endpoint.
- server/aliveIdentityApi.js contains the testable, owner-scoped identity API logic.
- alive/identity/identityContract.js remains the canonical identity and privacy contract.
- aliveWorldCompanion.js keeps guest-first local behavior and only attempts cloud sync when an authenticated account session exists.

## Ownership and privacy guarantees

- The API derives ownerId from the verified server-side Better Auth session. Client-supplied owner IDs are ignored.
- Identity reads are scoped to the authenticated owner.
- Writes are same-origin only and use an upsert guarded by the existing owner ID.
- An identity ID already owned by another account cannot be taken over.
- The identity contract keeps memory owner-only, private by default, and excluded from model training.
- The world remains a client presentation layer; it never receives database credentials or session secrets.
- No account or cloud sync is required to enter or explore LAMBO CITY.

## Isolated development resources

- Neon project: lambo-city-alive
- Neon branch: player-accounts-dev (isolated development branch)
- Vercel variables for alive/guest-first-companion-current-main are Preview-only. PLAYER_DATABASE_URL points to player-accounts-dev; ALIVE_DATABASE_URL points to alive-dev. BETTER_AUTH_SECRET and EMAIL_FROM configure the optional player account flow.
- ALIVE_OWNER_EMAIL, ALIVE_OWNER_AUTH_SECRET, ALIVE_OWNER_ENROLLMENT_SECRET, a newly generated one-time enrollment token, and its seven-day expiry are also scoped only to this Preview branch.
- The player-accounts-dev database currently has zero users, zero player profiles, and zero ALIVE identities. The alive-dev database currently has zero ALIVE owner accounts, zero tasks, and zero owner reviews.
- The legacy DATABASE_URL variable remains as a fallback only; new code explicitly routes player auth and ALIVE owner/control-plane work to their separate databases.
- The first ALIVE owner account has not been created. A Preview-only one-time invitation is configured to activate the owner passkey; the enrollment gate closes automatically after the first owner is created.
- ALIVE's task queue and owner-review storage are connected in local, owner-controlled planning mode. Paid AI, hosted sandbox execution, background automation, and autonomous production deployment remain disabled.
- No production database or production environment variables were changed.

## Verification — 29 November 2026

Latest verified Preview commit: `730831c56a59c424a1b0d80572a798e685e003d2` on `alive/guest-first-companion-current-main`.

- Development Engine Tests: **238 passed, 0 failed**.
- Player Account and ALIVE Identity Checks: **26 passed, 0 failed**.
- World System Checks: workflow completed successfully, including HERO performance, character/crowd synchronization, waterfront storefront details, material cohesion, sidewalk clearance, and movement-related checks.
- The development workflow generated a read-only discovery artifact covering **278 repository files and 10 department blueprint drafts**. These are discovery drafts, not proof that every department feature is complete or connected at runtime.
- Vercel Preview deployment for the exact commit above is **READY**. The public world entry page and `/alive/` owner-console page both returned HTTP 200. The owner API remains protected; unauthenticated requests correctly returned HTTP 401. This does not prove an authenticated owner session or end-to-end owner workflow.
- All three GitHub Actions workflows and the Vercel Preview status for this exact commit reported success.

## Remaining activation and end-to-end checks

- The first ALIVE owner account has not yet been activated. Its private Preview-only invitation must be used in the owner console, then secured with a passkey. I cannot retrieve or disclose the private enrollment token through the repository or deployment metadata.
- Player email OTP delivery still requires a valid `RESEND_API_KEY` or a separately selected email provider. Without it, the player signup and email recovery path cannot be fully exercised.
- The guest-first Companion path and visual appearance controls are implemented, but the complete account-sync flow still needs a real authenticated iPad Safari and desktop pass. The current automated API tests are not a substitute for that manual device test.
- Photo-based mini-me/avatar generation, voice/chat, friends/following, and reputation are not complete features in this integration. The current Companion offers selectable appearance attributes and a procedural in-world visual; it should not be described as photo-to-avatar generation.
- ALIVE is intentionally in owner-controlled planning mode. Paid AI, hosted sandbox execution, background automation, and autonomous deployment remain disabled by design. The task queue and review records exist, but a code-generation/execution proposal cycle has not been proven in the current no-AI configuration.

## Release boundary

Preview and development only. No merge to `main`, no production deployment, and no production database or production environment changes. HERO, stage performance, approved world layout, player movement, camera, and music were not changed in this ALIVE integration pass.
