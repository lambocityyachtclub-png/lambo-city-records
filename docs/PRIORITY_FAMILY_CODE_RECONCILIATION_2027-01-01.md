# Priority Family Code Reconciliation — 2027-01-01

**Status:** First evidence-backed source/diff review of the highest-priority families completed. This is not the final all-branch disposition.  
**Review baseline:** public production commit fc5f224bc0352568c501e1a4416ba1e8f96d17ab.  
**Working branch:** alive/unified-reconciliation-masterplan-2027-01-01.  
**Tracking:** Issue #328; documentation PR #329.  
**Scope:** read-only source and PR inspection. No runtime code was ported, merged, deployed, migrated, or deleted during this review.

## Executive result

The repository contains useful work that should be preserved, but several candidate PRs are based on older or intermediate histories. The correct approach is selective integration of unique changes, not merging entire branch histories.

1. **Companion:** the local-first Mini-Me candidate (#321) is a useful functional foundation and has successful automated checks plus the owner's prior manual save/reopen and movement test. Its branch is based on main, which is 20 commits behind live production. Port the Companion files and specific Citizen Phone/keyboard changes selectively, while preserving production's InteractionManager E-key activation and all production startup changes. The guest-local schema must be mapped to the canonical authenticated identity contract only through an explicit consent/claim flow.
2. **Existing-character adapter:** #312 is a narrow, read-only adapter candidate with focused tests. Preserve it, but do not connect it until the exact host-owned playable player object resolver is identified and verified. It is not currently connected to LAMBO CITY.
3. **Account sync:** #313 is a broad account/authentication/database proposal. It has useful server-side ownership and same-origin protections, but playerAccounts.init() automatically creates an anonymous server session when none exists. That conflicts with the approved local-first guest experience unless made transparent and explicitly opted into. No account activation or database migration is authorized by this review.
4. **Convention Center:** #289 and #290 form a useful staged event-hall candidate. #290 is a direct child of #289 and adds elevated seating/gallery architecture. Concert, fashion and innovation seating are represented; premiere/awards and convention/expo are explicitly marked unimplemented. The seat-selection/camera work is a client-side preview, not a live seat reservation or payment system.
5. **Studio:** #96 and #243 point to the same exact head and same 19-file change set, but have different bases. The shared head is heavily divergent from current production. Preserve unique Studio improvements; do not merge either whole PR/branch into production.
6. **Startup/performance:** #306 → #307 → #308 is a sequential chain based on a branch already 22 commits ahead of production. #306 adds profiling/metrics, #307 prioritizes the base world as the first deferred stage, and #308 moves world/water/dock/path/sky/lighting into synchronous initialization before the animation loop. The last change may improve first-frame completeness but could delay first render. Measure on iPad Safari before selecting a loading order.
7. **Governance:** #326 contains a useful collaboration architecture document, but it was merged into a non-main branch. Its process model is documentation, not proof that direct agent-to-agent communication or background execution is active.

## 1. Companion and identity family

### Canonical source

The verified production tree contains alive/identity/identityContract.js (blob 84f42e604a5108d8d8f32542632d56cf0573f4e7). The same file and blob are present on the #321 branch. It defines authenticated owner identity, stable identity ID, character model reference, private-by-default privacy, owner-only memory access, no training use, and delegated access validation. It explicitly does not create accounts, persist private data, invoke AI providers, or connect a character to the runtime.

**Decision:** keep this as the canonical identity domain contract. Do not introduce a competing authenticated identity schema.

### PR #321 — local-first Mini-Me UI

- PR head: 65904e420b0b5c702a9cc33191167edbb437bf70.
- Base: main at 6134353c9d0e45ca3820db031a094abda682c310.
- PR-specific scope: 7 commits, 5 changed files.
- Compared with live production: diverged; 9 commits ahead / 20 behind, with a merge base older than the deployed commit.
- Changed files: alive/identity/guestIdentity.js, aliveWorldCompanion.js, development/tests/guestIdentity.test.js, docs/ALIVE_GUEST_MINI_ME_PREVIEW_1_0.md, input.js.
- Current checks observed: Development Engine Tests succeeded; World System Checks succeeded; Change Scope Guard had successful runs (and one cancelled run).
- Previously recorded automated test report: 198 passed, 0 failed, 0 skipped.
- Owner's manual acceptance already recorded: personal details persisted after closing/reopening the Companion and Citizen Phone; player movement continued to work. This does not prove cloud sync, encryption, cross-device continuity, or 3D character embodiment.

**What is actually implemented**
- Local browser guest identity record and Companion profile.
- Appearance/personality settings and an illustrated 2D portrait preview.
- Save/restore, JSON export/import backup, input validation and local storage size limits.
- Citizen Phone MY ALIVE entry point that dynamically imports the Companion UI.
- Modal keyboard guard so typing in the Companion form is not interpreted as world movement.

**Boundaries**
- The portrait is a 2D CSS-built preview; it does not alter or replace the playable 3D character.
- Storage is local browser storage, not an encrypted vault or cloud account.
- It is not the structured long-term memory archive described in the product blueprint.
- Guest records use schema alive-guest-identity with guestId, while the canonical authenticated contract uses alive-personal-identity with ownerId and identityId. An explicit mapping and guest-claim consent step is required before account sync.

**Critical integration hazard**
- The candidate branch is 20 commits behind live production. Its input.js does not contain the production tree's InteractionManager import and E-key activation path. That is a baseline difference, not an intentional deletion in the PR's own five-file patch. A wholesale branch merge/replacement could therefore lose the production interaction path.
- Port only the local-first Companion files and the targeted input.js additions onto the live baseline. Preserve production's InteractionManager.activate() behavior for E, and preserve all production-only startup, camera and interaction changes.
- Add a regression test proving that opening the Companion suppresses text keystrokes but normal E interactions still work after it closes. Re-run full world and Studio checks on the production-based candidate.

**Disposition:** preserve #321 as the UI/guest-profile source candidate. Do not merge it wholesale. It is the strongest next Companion integration candidate after the baseline-safe port and keyboard interaction regression test.

### PR #312 — existing playable character adapter

- Head: 48e0c5fdb6a28f8b2ed7d7fdcf448c9b9808950c; base main; 7 commits ahead / 20 behind live production.
- Three PR files: alive/runtime/identityRuntimeAdapter.js, focused tests, and its design note.
- Adapter requires an owner-scoped identity service, checks delegated access and canonical identity validation, requires a model reference, and calls an injected resolveExistingModel() host resolver.
- It is intentionally read-only: it does not create, clone, insert, replace, or visually mutate a model.
- It is not wired into the LAMBO CITY player runtime; no verified resolver for the actual playable player object is supplied.

**Disposition:** preserve as a separate code-only adapter. Port only after identifying and testing the exact owner-controlled playable model resolver. Do not bind to the stage HERO/NPC or guess which runtime object is the player.

### PR #313 — account and identity persistence

- Head: 70929b868a8cdf718513397cbfde925276dce146; base main; 25 commits ahead / 20 behind live production.
- 20 changed files across auth routes, player profile API, ALIVE identity API, server auth/origin/database helpers, player account UI, migrations, tests and vercel.json.
- Successful Development Engine Tests, Floor 2 Studio Checks, World System Checks and Festival Main Stage Upgrade Checks observed on the PR head.
- The server derives identity ownership from the authenticated session, checks same-origin writes, sends no-store responses, validates payloads and stores identity against the authenticated owner. These are useful security properties.
- playerAccounts.init() calls ensurePlayerSession(); when no account exists, this creates an anonymous Better Auth account/session and requests a profile. This is an automatic server-side account/database operation, even if no visible signup form appears.
- Migrations create account/auth and alive_personal_identities structures; the identity migration references the Better Auth user table. The player profile API also expects player_profiles fields. The complete isolated target schema/migration provenance must be confirmed before any migration or account runtime is activated.
- The identity endpoint is not the complete memory card, My Data center, consent/grant management, likeness revocation, or export/delete system.

**Disposition:** preserve as an account-sync proposal, not an activated capability. Before implementation: explicit visitor consent for account/session creation; explicit guest-to-account claim and conflict recovery; schema/migration audit against an isolated Preview database; verify provider and environment readiness without exposing secrets; distinguish private account contact fields from public profile fields; end-to-end tests. Do not run migrations or activate auth as part of this reconciliation.

### PRs #318 and #319 — product and reconciliation documents

- #318 is a single documentation-only ALIVE Personal Identity System 1.0 blueprint. It clearly separates person, player account, ALIVE identity, Mini-Me, memory card, LAMBO CITY profile, property and artist/business identity. It defines owner-controlled likeness, structured memory provenance and privacy/data controls. Preserve as product source material.
- #319 is a single documentation-only reconciliation report. Its core three-layer recommendation (guest/local profile, account sync, existing-character adapter) aligns with the review above. Its baseline statements refer to main; update them against the verified production SHA before treating it as current.
- Neither document is runtime implementation.

## 2. Convention Center family

### PR #289 — event-hall foundation

- Base: alive/finish-accounts-character-preview-2026-12-21 at 26b99bebb02aa9a7981af9d11c0d7771ec9e8b20; this base itself is 134 commits ahead of live production.
- PR head: f2fe4b911f22dafcf0e68edd7349525082196445; 22 PR commits, 11 changed files.
- PR-specific changes include event-hall module (542 lines), seat configuration (92 lines), camera override support (9 lines), main runtime registration (2 lines), and focused test (49 lines), plus design/guardrail docs.
- The base branch already contains 134 commits and 62 changed paths relative to production. Do not merge the whole inherited branch to obtain the event-hall feature.

### PR #290 — auditorium and upper galleries

- Direct child of #289: base SHA exactly #289 head.
- Head: 598f0934e5f0898eb02dc61de0ddc9972bcb835a; 19 incremental commits, 7 changed files.
- Adds conventionCenterAuditoriumArchitecture.js (174 lines), extends event seating configuration, updates event-hall seat-leg placement, registers the architecture after the event hall, and expands tests.
- Seat layouts after #290: concert 130, fashion 102, innovation 104. Added seats occupy two elevated side gallery levels. Tests check unique seat IDs, coordinates, sightlines and camera-view calculations.
- The event-hall UI uses the existing InteractionManager with priority 35 and provides a camera override. The candidate camera.js change from #289 consumes that override. The runtime update context receives the player from the Player update, so the event-hall proximity check can resolve the active player when initialized in the intended order.
- premiere and convention are explicitly implemented:false; no seat layouts exist for them. Only concert, fashion and innovation are currently represented.
- Seat selection and camera view are local interaction behavior. No persistent seat inventory, booking/reservation API, payment, ticket issuance or event backend was identified in these changes.
- PR #290's World System Checks and Floor 2 Studio Checks succeeded on its head.

**Disposition:** retain #289/#290 as the preferred Convention Center feature source family. Port the event-hall modules/config/tests and required camera override as a bounded vertical slice from the production baseline, preserving the existing shell, stage, runway, Jumbotron and district. Keep premiere/awards and convention/expo visibly marked as future modes until implemented. Before acceptance, test the venue on iPad Safari, verify seat hit-testing/camera restore/interaction arbitration, and measure draw calls/frame time with galleries enabled.

## 3. Studio family

- PR #96 and PR #243 have the same head branch and exact head SHA: 4b266ef06cc7c67f1b93edd2e35880fc1c59c31d.
- Both expose the same 19 changed files: Floor 2 Studio app/instruments, DAW app/edit/arrangement/export/workspace, multitrack workspace, project package, recording/audio engine, sound kit, three focused tests and one workflow.
- Their bases differ: #96 targets main at ccaf7ba91f7072ddc073f8f3bad76e1df5a265ca; #243 targets integration/complete-game-reconciliation-2026-12-05 at 85762dddefd81ad4d5d289e8de63ac6818045ce7.
- The Studio head is 102 commits ahead / 144 behind live production, with a much older merge base. The two PRs are duplicate review paths, not two independent Studio implementations to merge.
- The candidate changes core Studio workflow/recording/export files. The current live Studio must remain the accepted baseline; a whole-branch merge is unsafe.

**Disposition:** treat #96/#243 as one candidate source head. Preserve unique workflow and test improvements, but perform a per-file comparison against the live Floor 2 Studio and port only verified missing behavior. Keep the one official Records Studio on Floor 2; do not create a second Studio or replace the current audio/session engine without owner review and regression evidence.

## 4. Startup and performance family

### Chain facts

- #306 base is fc64dbfee7042babb054c858670ec4bc2f79d990, itself 22 commits ahead of production. PR #306 adds 4 commits and changes engine.js, main.js, performanceMonitor.js, player.js.
- #307 is a direct child of #306: 2 incremental commits, changes main.js and performanceMonitor.js.
- #308 is a direct child of #307: 8 incremental commits, changes engine.js, index.html, main.js, performanceMonitor.js, scripts/test-startup-isolation.mjs.
- #308 head is 36 commits ahead of production, 0 behind; that includes the inherited base plus the three PR slices. The actual PR changes remain the incremental counts above.
- Successful World System Checks, Floor 2 Studio Checks, Adaptive Graphics Checks and Festival Main Stage Upgrade Checks were observed on #308 head.

### Technical assessment

- #306 adds opt-in per-system update profiling and startup stage/init timing. These diagnostics are useful and can be isolated from visual/loading changes.
- #307 moves the base world import into its own first deferred stage, so the world is assembled before optional stage enhancements, without blocking the initial core animation loop.
- #308 moves world, water, dock, dock path, sky and lighting into synchronous imports/initialization before the animation loop starts. It also records the first complete city frame and adjusts the page background. This could deliver a more complete first city frame, but it may increase time before the first render on slower devices.
- Passing automated checks do not resolve the iPad Safari trade-off. The owner's stated goal is an immediately recognizable, complete arrival experience, not merely a movable player before the world loads.

**Disposition:** preserve the chain as three separately reviewable candidates. First port opt-in diagnostics where compatible. Then benchmark at least the production baseline, #307-style first deferred world stage, and #308-style synchronous initial scene on iPad Safari. Measure first render, first city frame, world-ready time, movement-ready time, frame rate, draw calls and memory. Select the loading strategy from observed results; do not adopt #308 wholesale or let optimization omit approved content.

## 5. ALIVE collaboration / governance

- PR #326 is closed and marked merged, but its base is alive/lambo-city-visual-north-star-2027-01-01, not main or production.
- It changes one file: docs/ALIVE_COLLABORATION_ARCHITECTURE.md.
- The document correctly defines owner authority, least-privilege roles, task/branch/PR/review/evidence workflow, and explicitly warns that this protocol is not proof of direct Muse↔ChatGPT communication, background work, or autonomous execution.

**Disposition:** preserve and use the governance principles already reflected in the master plan. Port the source document itself into the canonical documentation set after a final wording reconciliation. Do not claim the agents are directly connected or continuously coordinating unless that capability is independently verified.

## 6. Consolidated integration decisions

| Family | Keep | Do not do | Next safe action |
|---|---|---|---|
| Companion #321 | Local-first UI, guest profile, backup/export, phone entry | Do not merge stale branch wholesale or replace production input/startup | Port files selectively onto production baseline; preserve E-key interaction; add regression test |
| Identity adapter #312 | Read-only adapter and focused tests | Do not guess host player object or connect to stage HERO | Identify exact playable model resolver and test read-only behavior |
| Account sync #313 | Security boundaries and optional sync proposal | No auto anonymous session, auth activation, secrets or migrations without explicit consent/readiness | Redesign for explicit opt-in and audit isolated schema/claim/recovery |
| Identity blueprint #318/#319 | Product boundaries, owner-control, privacy and layer separation | Do not label specs as implemented | Keep canonical docs and align terminology |
| Convention Center #289/#290 | Event hall, selectable seating/camera, side galleries, focused tests | Do not merge inherited 134-commit base or claim every mode/booking is live | Port as bounded feature from production; test visual fit, camera restore, performance |
| Studio #96/#243 | Unique Studio workflow and test improvements | Do not merge duplicate PRs or stale 102-commit head wholesale | Per-file diff against live Studio and selective port |
| Performance #306–#308 | Diagnostics and staged loading experiments | Do not adopt synchronous load without iPad evidence | Isolate diagnostics, benchmark competing load sequences |
| Governance #326 | Owner-governed task/review/recovery protocol | Do not infer agent-to-agent or background capabilities | Canonicalize documentation and later enforce via software |

## 7. Work completed and remaining

### Completed in this review
- Verified PR base/head SHAs, changed-file lists and relevant ancestry against the exact production commit.
- Identified stale-main divergence in Companion and identity PRs.
- Inspected the Companion guest schema, canonical identity contract, input/phone patch, runtime adapter, account API/auth initialization and migration.
- Inspected Convention Center event-hall configuration, registration, camera override, auditorium geometry and tests.
- Confirmed duplicate Studio PR head and branch divergence.
- Separated the three startup/performance increments and inspected their changes.
- Verified the governance document is on a non-main branch.
- Observed current workflow results for PR #321, #313, #290 and #308.

### Still open — not claimed complete
- Exhaustive diff-level disposition of every relevant contribution across 372 branches and 155 open PRs.
- Full runtime call-site and asset/dependency graph across all city modules.
- Detailed per-file Studio comparison and port selection.
- Actual iPad Safari benchmark of startup alternatives and Convention Center gallery load.
- Exact playable player model resolver for Companion embodiment.
- Explicit account consent/claim, database schema and provider readiness.
- Full owner acceptance and release.

### Next safe implementation order
1. Create a fresh Companion integration candidate from the verified production baseline. Port only #321's UI/profile/phone entry and modal keyboard guard; retain the production InteractionManager and all production startup/runtime code. Add tests for E interactions, Citizen Phone open/close, modal keyboard behavior, save/restore and export/import.
2. Build a separate Convention Center candidate from the same full-world baseline, selectively porting #289/#290's event-hall and gallery modules/config/tests plus camera override. Keep scope isolated from Companion.
3. Review Studio files against production one subsystem at a time.
4. Add performance instrumentation as a separate opt-in diagnostic slice, then benchmark loading choices on iPad Safari.
5. Only after those slices pass should account sync and Companion character embodiment be connected.

No new runtime branch or code integration was created during this documentation/reconciliation pass. Each implementation slice remains separately testable and owner-reviewable.
