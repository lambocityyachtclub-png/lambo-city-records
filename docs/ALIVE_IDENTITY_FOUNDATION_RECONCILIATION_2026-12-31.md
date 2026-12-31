# ALIVE Identity Foundation Reconciliation — Milestone B

**Date:** 2026-12-31  
**Status:** Reconciliation complete at source/PR/document level; integration and runtime acceptance remain deferred.  
**Repository:** `lambocityyachtclub-png/lambo-city-records`  
**Branch:** `alive/identity-foundation-reconciliation-2026-12-31`  
**Base:** `main` at `6134353c9d0e45ca3820db031a094abda682c310`  
**Owner:** Hero is the owner and final approver.

## 1. Executive decision

The existing identity work should be preserved as three distinct, cooperating layers:

1. **Guest identity and optional account connection** — PR #313 provides the broadest account/persistence proposal. Retain its guest-first intent, server-derived ownership, explicit provider linking, and isolated-database boundaries, but do not merge or activate it until the unresolved consent, guest-claim, schema, and Preview validation gates below are closed.
2. **Existing-character runtime adapter** — PR #312 is a narrow, reusable read-only adapter. Preserve it as a separate candidate. It must resolve a host-owned existing character by reference and must never construct, clone, replace, insert, or visually modify a model. It is not yet connected to the LAMBO CITY runtime.
3. **Personal identity and memory policy** — keep `alive/identity/identityContract.js` on current `main` as the canonical domain boundary. Retain the Companion Memory Contract proposal as a separate privacy/approval policy candidate; reconcile its actual storage schema and API before claiming memory is connected.

**Do not mass-merge PR #312 and #313.** They are compatible in broad intent and have non-overlapping changed-file lists, but they have different dependencies and acceptance criteria. Integrate them in separately testable slices only after the gates below are met.

## 2. Baseline and exact PR facts

The current `main` was compared with the previously recorded base SHA `6134353c9d0e45ca3820db031a094abda682c310`; it is identical (0 commits ahead, 0 behind). This reconciliation branch is based on that same mainline.

| Work | PR / branch | Current proposal scope | Current assessment |
|---|---|---|---|
| Identity contract | Main: `alive/identity/identityContract.js` | Stable owner identity, character reference, private-by-default identity, delegated roles, Companion policy | Canonical domain boundary; no persistence or live UI implied |
| Account / guest sync | PR #313, `alive/companion-account-connection-current-main-2026-12-27` | 23 commits ahead of main; 20 changed files | Broad candidate; requires security/consent/schema/Preview gates |
| Existing character binding | PR #312, `alive/identity-runtime-adapter-current-main-2026-12-26` | 5 commits ahead of main; 3 changed files | Narrow candidate; no LAMBO CITY host resolver yet |
| Companion memory policy | `alive/companion-memory-contract-mainline-2026-11-29` | Preserved contract document | Useful owner-approval/privacy rules; persistent UI/API not proven |
| Product definition | PR #318 | One new blueprint file, 301 additions, 0 deletions | Documentation-only product definition; remains draft |

Both #312 and #313 target the same current main SHA and have no base drift at the time of this review. Their changed-file lists do not overlap. This does not replace a fresh diff and test run at integration time.

## 3. PR #313 — account and guest identity candidate

### Preserve

- Existing player-account entry point and guest-first product intent.
- Guest Companion profile helper with local backup and portable JSON export/import.
- Authenticated server session as the source of `ownerId`; do not trust owner IDs from browser input.
- Same-origin protection on writes and `no-store` responses for private identity data.
- Explicit Google/Apple account linking; implicit same-email linking is disabled.
- Separate `PLAYER_DATABASE_URL` target and isolated Preview-only migration/configuration instructions.
- Identity ownership constraints and private-by-default memory policy fields.
- Existing world startup remains staged; account module is proposed after HUD startup, not inserted into the synchronous core engine registration.

### Reconciliation findings / required corrections

1. **Anonymous account creation is automatic in the proposal.** `playerAccounts.init()` calls `ensurePlayerSession()`; if no session exists, it creates a Better Auth anonymous account and requests the player profile. This is not a mandatory visible signup prompt, but it is still a server-side account/session and database write. It must be made transparent to visitors. Product decision: either keep identity creation local until the person explicitly chooses sync, or clearly explain the anonymous player session and data it creates before it happens. Do not describe the proposal as purely local guest identity.
2. **Guest local storage is not the same as a durable memory system.** `alive/identity/guestIdentity.js` stores a small profile/appearance/personality object in browser local storage. It is device-local, can be cleared with browser data, and is not the structured ALIVE memory card. Keep an export/backup route and explain its limits.
3. **Guest Companion UI integration is not proven by this PR.** The account module can read a saved local guest companion and sync it, but the PR does not itself demonstrate the complete visitor flow that creates/edits/saves that companion in the world UI. Verify the actual writer/UI path and event contract before connecting account sync.
4. **Account claim needs a conflict-safe, recoverable flow.** The Better Auth anonymous-account linking callback copies profile data and attempts to move an ALIVE identity. A target identity conflict is not a merge decision. Preserve the source record and both versions; require an explicit owner resolution or a documented safe recovery path. Verify retries, interrupted linking, duplicate requests, and rollback/idempotency. Do not silently overwrite or discard either identity.
5. **The player profile schema is a prerequisite.** `api/player/profile.js` expects `player_profiles` columns including `user_id`, `username`, `avatar_images`, and `bio`. The three migrations added in PR #313 create Better Auth tables and `alive_personal_identities`, but do not themselves create `player_profiles`. Confirm the exact isolated target schema and migration provenance before any Preview database use; this review does not assert that the table is absent from every other project migration.
6. **Database and provider readiness are not independently verified here.** The PR documentation describes an isolated Neon Preview target and Preview-only variables, but this review did not inspect or modify Neon/Vercel state. Do not apply migrations, configure credentials, or claim email/passkey/provider flows work until the owner-authorized target and end-to-end tests are verified.
7. **The account API is profile persistence, not full personal data control.** It does not yet deliver the full My Data inventory, per-purpose likeness grants, revocation UI, memory archive, memory export/delete, or meaningful access history from the 1.0 blueprint.
8. **Memory is not synced by this endpoint.** `api/alive/identity.js` stores identity/appearance/personality fields. It is not the Companion memory API and does not implement idea/creation/project/experience records.
9. **Review the profile API's data surface.** It returns account name/email and profile fields to the authenticated owner. Keep private account contact details separate from public profile presentation; define exactly which fields are public before exposing a social profile.
10. **Startup and performance require device verification.** The module is loaded after HUD in the proposed startup stages but initiates asynchronous auth/network work. Verify it does not delay world readiness, create repeated sessions, degrade iPad Safari, or disturb existing controls/audio.

### PR #313 test evidence

The latest observed checks for head `70929b868a8cdf718513397cbfde925276dce146` included successful Development Engine Tests, Floor 2 Studio Checks, World System Checks, Festival Main Stage Upgrade Checks, and successful Change Scope Guard runs. An earlier Change Scope Guard attempt failed because the PR body did not include the exact heading required by the guard; later observed runs succeeded. These are automated checks on that proposal head, not a real authenticated Preview account/guest-claim/iPad acceptance test.

## 4. PR #312 — existing-character runtime adapter

### Preserve

- It requires an authenticated actor and an owner-scoped identity service.
- It checks the identity record against the shared identity contract and delegated grants before resolving a host object.
- The host supplies `resolveExistingModel(modelRef, context)`.
- It returns the exact existing model object by reference.
- It does not import Three.js, create geometry, clone/replace/insert scene objects, change appearance, fetch arbitrary model URLs, or execute Companion actions.
- Its documented LAMBO CITY boundary says to resolve the existing playable HERO object, not the separate HERO NPC/stage object.

### Required before host integration

- Confirm the exact host-owned resolver source and how it identifies the existing playable character.
- Confirm the model reference points to the intended player object and not the stage performance/NPC instance.
- Confirm no second HERO, duplicate model, transform/material/animation mutation, camera change, or player-control regression occurs.
- Bind only after the identity/account owner is authenticated and the host has granted the requested access.
- Keep the adapter read-only until a separate owner-approved task defines any permitted visual customization layer.

### PR #312 test evidence

The latest observed checks for head `48e0c5fdb6a28f8b2ed7d7fdcf448c9b9808950c` included successful Development Engine Tests and successful Change Scope Guard runs; an earlier scope-guard attempt was cancelled. This validates the adapter's isolated tests and scope, not a live LAMBO CITY host binding.

## 5. Canonical ownership and memory rules

Use the existing mainline identity contract as the canonical owner/access boundary. Do not create a second identity owner model inside player accounts or character runtime.

Keep these separations explicit:

- Authentication session identifies the signed-in actor; it is not the ALIVE identity itself.
- ALIVE identity has one personal human owner; a world, business, bot, character renderer, or property does not become owner.
- Character grants (viewer/editor) do not grant private memory access.
- Memory records are tied to both stable identity ID and authenticated owner ID.
- Owner-stated memories and Companion-suggested memories must retain provenance.
- Companion-suggested records begin as proposals; owner approval is required before becoming durable approved memory.
- Edits to approved memory require owner confirmation and preserve history.
- Memory sharing is off by default and requires a separate explicit grant contract.
- Private memory is owner-only and excluded from model training by default.
- The Companion cannot silently change identity, grants, retention, or external-action authority.

The Companion Memory Contract proposal defines useful rules, but its document explicitly says it is a pure domain policy and does not itself authenticate, persist, infer, or delete memory. Its statement that certain tables exist in a development database is not independently verified by this source/PR review. Before storage implementation, perform an owner-authorized read-only schema inspection of the exact isolated Neon development target and map every field/constraint. Do not run migrations as part of reconciliation.

## 6. Integration order

### Step 1 — Resolve guest consent and identity lifecycle

- Decide and implement transparent guest semantics: local-only identity until explicit sync, or a clearly disclosed anonymous server session.
- Verify where the guest companion is created and saved, including the phone/world UI entry point.
- Preserve guest local backup and add a clear export/restore path.
- Define stable guest identity IDs and collision-safe account claim.
- Design conflict resolution and recovery before enabling claim.

### Step 2 — Reconcile account connection on an isolated Preview

- Review PR #313 file-by-file against the current base again.
- Verify the exact isolated player database target and all required schema, including `player_profiles`.
- Verify Better Auth dependencies and server-only environment handling.
- Exercise guest entry, companion creation, local save/reload, optional sign-in, email/passkey setup, explicit provider linking, account claim, cross-device restore, and sign-out/recovery.
- Confirm no secret is sent to the browser, no owner ID is trusted from the client, and private API responses are not cached.
- Test startup time, iPad Safari, movement, radio, voice/audio behavior, and Studio/world regressions.
- Keep all migrations and configuration changes Preview-only and separately authorized.

### Step 3 — Integrate the existing-character adapter separately

- Rebase/port the exact three-file PR #312 scope onto the selected, validated identity service only after Step 2's identity ownership interface is stable.
- Add a LAMBO CITY host resolver as a separate, narrow integration only after the exact playable character object is identified.
- Prove exact object identity and no model mutation in a Preview.
- Keep the Stage HERO/NPC and playable HERO distinction explicit.

### Step 4 — Connect owner-controlled memory

- Reconcile the Companion Memory Contract with the actual schema in the isolated database.
- Define an owner-authenticated memory API/repository, provenance and approval state, version history, retention, export, archive, deletion, and access audit.
- Never infer durable memory from raw chat or auto-save private content without owner control.
- Keep memory data separate from public profile and artist-business reporting.

### Step 5 — Build My Data and permissions

- Inventory actual fields, sources, stores, integrations, access grants, and retention.
- Build owner-readable data visibility, purpose-specific likeness controls, connected-service revocation, export and deletion.
- Do not claim data transparency is complete until the actual UI and server enforcement are tested.

## 7. Explicit integration decision matrix

| Area | Decision | Reason / gate |
|---|---|---|
| Mainline identity contract | KEEP as canonical | Stable owner and permission boundary already exists |
| PR #313 guest storage helpers | KEEP candidate | Useful local guest profile/backup; confirm actual creation UI and local-storage limitations |
| PR #313 anonymous session at startup | REVISE / OWNER REVIEW | Server-side account creation should be transparent and aligned with guest consent |
| PR #313 player account API | KEEP candidate, gated | Server-derived owner and same-origin checks are sound direction; schema and Preview tests required |
| PR #313 guest-to-account transfer | REVISE / TEST | Need idempotent conflict-safe claim and recoverability; no silent overwrite |
| PR #313 player profile surface | REVISE / VERIFY | Separate private account details from public brand; confirm `player_profiles` schema |
| PR #313 database migrations | DEFER | Isolated target, schema provenance, backups, and explicit migration approval required |
| PR #312 identity runtime adapter | KEEP as separate candidate | Read-only host resolver boundary preserves existing model |
| PR #312 LAMBO CITY host binding | DEFER | No exact playable-character resolver wired or runtime-tested |
| Companion Memory Contract | KEEP policy candidate | Strong owner approval/privacy/provenance rules; storage integration remains unverified |
| My Data / likeness permissions UI | PLAN NEXT | Not delivered by either PR |
| Studio connection | DEFER | No Studio source or workflow changes in this milestone; review separately with owner |

## 8. Acceptance gates for calling the identity foundation integrated

Do not mark identity foundation runtime-complete until all are demonstrated on an isolated Preview:

1. Visitor enters the existing world without a forced account prompt.
2. Guest identity behavior is clearly explained and its local/server storage behavior is visible.
3. A guest can create/edit/save/restore the mini-me using the actual visitor UI.
4. A guest can choose whether and when to sync; account claim preserves the identity, local backup, and owner control.
5. Account-claim conflicts, retries, interrupted requests, and recovery are tested without data loss or silent merge.
6. Player profile database schema is verified on the exact isolated target.
7. Authenticated APIs derive ownership server-side and enforce same-origin writes.
8. Account and identity data are not exposed in public profile views or caches.
9. The Companion Memory API enforces owner-only reads/writes and explicit approval/provenance.
10. The host adapter resolves the exact existing playable model by reference without creating or modifying it.
11. Desktop and iPad Safari pass identity, account, and protected-world regression checks.
12. No production DB, environment settings, or production deployment is changed.

## 9. Scope and release boundary for this reconciliation

This milestone is documentation and source/PR review only.

- No source code changed.
- No branch proposal was merged.
- No database was queried or modified.
- No migrations were applied.
- No Vercel settings, secrets, providers, or billing were changed.
- No AI provider, paid AI, voice cloning, autonomous agent, crypto, wallet, or payment feature was activated.
- No world, HERO model, citizen phone, Studio, MPC, Beat Lab, recording, mixing, audio, camera, controls, or building was changed.
- No production deployment or alias was changed.

**Next implementation recommendation:** first deliver the smallest guest-identity/consent/creation UI slice on an isolated Preview, then account claim and sync. Keep the existing-character adapter separate until identity ownership is stable. Connect memory only after the exact development schema and owner-approved memory API are verified.
