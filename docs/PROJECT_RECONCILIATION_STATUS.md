# LAMBO CITY — Project Reconciliation Status

**Audit initiated:** 2026-12-04 (UTC repository activity may show 2026-12-05)  
**Status:** IN PROGRESS — production alias correction completed; full game reconciliation and remaining feature completion are underway on an isolated integration branch.  
**Production:** Public aliases now explicitly assigned to the READY integration deployment; the newer full-reconciliation branch is not yet deployed.  
**Current known production commit:** `582b1390114ba54b5183cb3f4e7489c0403abc33`  
**Production deployment:** `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` (READY; public aliases verified; visual confirmation by owner still pending)  
**Current integration branch:** `integration/complete-game-reconciliation-2026-12-05`


## 0. Production/deployment boundary update

The documentation-only fast-forward to `main` at `c35358f0788be4c22d70c4d518018d40ebda2ced` automatically triggered a Vercel Production-target build:
- Deployment: `dpl_B8fh8iGBpvm3NY5EvKpqWoHKqcGZ` — READY.
- It contains the same application runtime source as the `08c4633` recovery baseline; only repository documentation/agent instructions changed.
- Its Git-main deployment alias is separate from the public custom domains. The public aliases `www.lambocityrecords.com` and `lambocityrecords.com` remain assigned to `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2` at `08c4633`.
- No manual promotion or custom-domain reassignment was made. All new application code remains on the isolated integration branch and its Preview deployments.

## 1. Exhaustive branch enumeration

GitHub branch pagination was exhausted:
- Page 1: 100 branches
- Page 2: 100 branches
- Page 3: 65 branches
- Page 4: 0 branches

**Total enumerated: 265 branch refs.** This confirms that earlier audits limited to the first 100 branches were incomplete. Enumeration is exhaustive for the current repository state; not every branch has yet received a full commit/file comparison.

## 2. Important comparison findings

All ahead/behind counts below compare each branch head against `main` at `08c463335de6ea4d12cbffb625714c2b47bc8f23`.

| Branch | Ahead / behind | Changed files | Initial finding |
|---|---:|---:|---|
| `alive/guest-first-companion-current-main` | 132 / 24 | 50 | Significant unique guest-first Companion, appearance, identity API, player account, migrations, and tests. Requires selective reconciliation; not safe to merge wholesale. |
| `planning/lambo-city-alive-blueprint` | 469 / 139 | 35 | Contains older world-system architecture and major blueprints. Its `main.js`, `cityMap.js`, and `conferenceCenterDistrict.js` are older/different from current main; do not replace current runtime with it. |
| `feature/convention-center-world-core-mainline` | 29 / 117 | 26 | Older world-system implementation and district infrastructure; inspect module-by-module before integration. |
| `feature/convention-center-luxury-detail` | 12 / 53 | 3 | Older Convention Center/map changes; current main has a substantially larger/different district implementation. |
| `feature/convention-center-monumental-luxury` | 3 / 21 | 3 | Its monumental module and registration are already present in current main; likely superseded for those paths, but verify full diff. |
| `feature/hero-fashion-experience-release` | 18 / 22 | 12 | Older fashion experience and tests; current main has a larger implementation and an additional runway-show module. |
| `feature/hero-fashion-runway-show` | 7 / 12 | 4 | Runway-show source and registration are present in current main; compare exact source/tests before marking superseded. |
| `feature/lambo-city-signature-checker-craft-2026-12-01` | 8 / 13 | 6 | Unique dock/material palette, stage pier, waterfront-storefront and cohesion-test changes need file-level review. |
| `feature/lambocity-checker-timber-signature` | 6 / 14 | 3 | Checker/timber material and pier changes; compare against the later dock/checker cohesion baseline. |
| `feature/luxury-waterfront-cohesion` | 4 / 23 | 2 | Water and design-direction changes; inspect exact runtime and test evidence. |
| `feature/waterfront-storefront-luxury-finish` | 2 / 16 | 2 | Storefront module/test changes; verify current main's implementation and test coverage. |
| `studio/complete-one-stop-production` | 26 / 154 | 11 | Divergent Studio workflow work; compare actual shared-core and interface behavior. |
| `studio/final-unified-workflow` | 102 / 97 | 19 | Significant divergent Studio work. `studioDAWApp.js` differs from current main (73 KB vs 69 KB); inspect full diff and workflows before selecting improvements. |
| `studio/finish-shared-core` | 147 / 232 | 36 | Large, highly divergent Studio branch; do not merge wholesale. |
| `feature/floor2-studio-station-wiring` | 0 / 100 | 0 | No unique commits/files relative to current main in this comparison. |

## 3. Current main already contains substantial approved world work

Source inspection confirms current `main` includes and registers:
- Current world runtime and staged startup.
- Current Convention Center district and monumental luxury layer.
- HERO performance, fashion experience, runway show, character system, wardrobe and premium runway characters.
- Dock, marina, waterfront storefront, checker/timber material systems, stage and fireworks systems.
- Records HQ floors, elevator, executive experience and rooftop VIP. Current `recordsHQ.js` already removes the six decorative street-side pillars; its separate waterfront promenade overlay is intentionally not attached. Do not reattach that dead helper or reintroduce the removed pillars from older branches.
- Extensive Floor 2 Studio modules and shared audio/DAW files.

This matters because some older branches contain earlier versions of these modules. Their presence in branch history does not mean their older code should replace the newer current implementation.

## 4. Significant work not present on current main / requiring reconciliation

### ALIVE guest-first Companion
The companion branch contains unique files including:
- `aliveWorldCompanion.js`
- `alive/identity/guestIdentity.js`
- `alive/identity/companionAppearance.js`
- `alive/identity/companionAvatarVisual.js`
- `server/aliveIdentityApi.js`
- `api/alive/identity.js`
- player account/auth routes and database migrations
- associated identity, appearance, auth, and account tests
- guest-first product and setup documentation

Its documentation says guests can enter the world and save a Companion locally without registration, with account sync optional. It also says photo-to-avatar generation is not complete and that cloud account setup still needs real-device testing. The code is not wired into current main's world player runtime: current main's `player.js` does not contain the Companion appearance adapter, and current main has no `aliveWorldCompanion.js` or guest identity modules. This is real missing work, but integration must include the runtime adapter, UI entry point, tests, and correct account/database boundaries.

Draft PR #241 was opened against the isolated integration branch to record the source candidate. GitHub reports it is not mergeable as a whole. It remains draft/open and must not be merged without selective conflict resolution.

### Older world-system architecture
The planning/world-core branches contain files such as `worldBuilder.js`, `worldConnectionBuilder.js`, `worldDistrictFactory.js`, `worldSystemRuntime.js`, `worldTerrainBuilder.js`, and related district schemas, streaming, access, and tests. These are not present in current main's root tree. Their current compatibility with the newer current map and district code is unverified. Preserve these branches and inspect their contracts/dependencies before deciding whether to port selected capabilities or keep them as a separate architecture.

### Studio
Some Studio branches contain different DAW workflow revisions. Current main already has a large shared Studio implementation; the task is to identify genuinely missing workflow improvements, not replace the shared core or regress current interfaces.

## 5. Blueprint/document preservation

The integration branch now carries copies of important source-branch documents with source branch and blob provenance comments:
- Five-step master roadmap.
- Creative direction and hard-rollout brief.
- Creator advancement ecosystem.
- ALIVE master product/platform blueprint.
- Guest-first account/Companion sync specification.
- Autonomous Development Engine, commerce, digital real estate, entertainment ecosystem, and world plans.
- Conference Center completion blueprint and world-system guide.
- System direction questionnaire.

These are planning sources, not evidence that every described feature is implemented. The existing North Star and master city blueprint remain present in current main.

## 6. Integration work completed so far

- Created isolated branch `integration/complete-project-reconciliation-2026-12-04` from the current production commit.
- Added the full-project preservation and reconciliation rules to `PROJECT_GUARDRAILS.md`.
- Added `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`.
- Linked the protocol from `README.md`.
- Added root `AGENTS.md` so coding agents have an explicit mandatory startup instruction.
- Imported the strategic blueprints listed above.
- Opened draft PR #241 for the Companion candidate as an audit record only.

**Application runtime source now includes the isolated local-first Companion and ALIVE blueprint-discovery integrations described below. No production database or live custom-domain alias has been changed by this integration.**

## 7. Local-first ALIVE Companion integration

PR #242 was merged into the isolated reconciliation branch only:
- PR: https://github.com/lambocityyachtclub-png/lambo-city-records/pull/242
- Source: `alive/guest-first-companion-current-main` at `474f8a5266976cedd74c97548a7da1d643a45c48`
- Integration merge commit: `06192d82c232df04cf239f0eb969d82649cb6cd6`
- Target branch: `integration/complete-project-reconciliation-2026-12-04`

Restored locally:
- Guest identity validation and localStorage save/load.
- Companion appearance and procedural avatar visual modules.
- Player appearance adapter that preserves the existing base player rig and applies the saved Companion appearance.
- In-world phone ALIVE app entry that opens the Companion panel.
- Export/import profile backup controls.
- Player input lock while the Companion panel is open.
- Focused guest identity and appearance tests.

Validation on PR head `d4fc870d00d05ac9a6ba7dc37b6e6a34344d1627`:
- Development Engine Tests: success, including all `development/tests/*.test.js` and read-only blueprint discovery.
- World System Checks: success, including existing movement, HERO, runway, waterfront, material, and character regressions.

Scope limits:
- Cross-device account sync is deliberately not enabled in this integration. The connect-account control was removed from the local-only panel until the API, database isolation, environment variables, and account flow are reviewed separately.
- The account/API/migration work remains preserved on `alive/guest-first-companion-current-main` and draft PR #241; it has not been merged.
- Photo-based avatar generation is not implemented by this local Companion module.
- Automated checks passed, but the panel and avatar have not yet been visually verified on iPad Safari.
- This merge did not change the world map, Convention Center, dock, marina, HQ, stage, HERO performance, music, camera, or collision geometry.

## 8. ALIVE blueprint discovery and owner-review integration

PR #244 was merged into the isolated reconciliation branch:
- PR: https://github.com/lambocityyachtclub-png/lambo-city-records/pull/244
- Source: `alive/guest-first-companion-current-main` at `474f8a5266976cedd74c97548a7da1d643a45c48`
- Integration merge commit: `9758e222889b746c5e47f7f2b985b130eccc695b`

Restored:
- A read-only `GET /api/alive/blueprint` action using the existing `developmentSystem.discoverProject()` capability.
- A private ALIVE owner-console Department Systems panel showing scanned files, department counts, statically connected sources, tests, and unresolved local links.
- Owner proposal approve/reject controls with explicit no-deploy messaging.
- Database target helpers that prefer `ALIVE_DATABASE_URL` for ALIVE and `PLAYER_DATABASE_URL` for player accounts, with legacy `DATABASE_URL` fallback.
- Tests for database routing and owner-console integration.

Validation on PR head `ef626099954c2dc878a835f9119c5561bda9c8f3`:
- Development Engine Tests: success.
- Read-only blueprint discovery report generated and uploaded successfully.

Important environment boundary:
- Vercel currently has the dedicated `ALIVE_DATABASE_URL` configured for the isolated guest-first Preview branch, not for Production. Production continues using the legacy `DATABASE_URL` fallback until the owner explicitly approves a separate production database migration and environment setup.
- No production environment variables or database were changed. The integration branch currently has no branch-scoped Vercel Preview environment variables; the ALIVE owner console can build, but authenticated database-backed owner actions may not connect in its Preview until a dedicated branch-scoped configuration is approved. I did not copy secrets from another branch.
- The blueprint scan is evidence gathering, not proof that every feature is complete or runtime-connected.
- The owner-console scan and review controls have not yet been manually verified in Safari.

## 9. Studio unified-workflow candidate — preserved, not merged

Branch `studio/final-unified-workflow` (`4b266ef06cc7c67f1b93edd2e35880fc1c59c31d`) was compared against current main:
- 102 commits ahead / 97 behind.
- 19 changed files; approximately 915 additions and 119 deletions.
- Its Floor 2 Studio Checks workflow passed on branch head (run #2124).

Unique candidate improvements include:
- Saved session creation and recent-session reopening.
- Beat Lab pattern persistence and integration into multitrack export.
- MIDI take grouping, cycle recording, and drum input-source support.
- Non-destructive dry vocal recording with session effects applied in playback/export.

It is **not safe to merge wholesale**:
- The branch removes the existing Talkback control binding from the DAW.
- It removes existing Voice Notes / quick-note UI and related assertions from current tests.
- It changes the Vocal Booth controls and other recording paths.
- It is substantially divergent from current main, so a direct merge is not clean.

Draft PR #243 remains open as an audit record only. The next Studio step is a selective, additive integration that preserves current Talkback, Voice Notes, and working controls while porting verified saved-session, Beat Lab, MIDI-take, cycle-recording, and non-destructive recording improvements. Do not merge PR #243 wholesale.

## 10. HERO creator-advancement prototype preservation

PR #245 was merged into the isolated reconciliation branch:
- PR: https://github.com/lambocityyachtclub-png/lambo-city-records/pull/245
- Source branches: `feature/first-floor-hero-career-center` and `feature/hero-career-evidence-workflow`
- Integration merge commit: `dc6bd2b0bf38e4fa24b469c690e9b07745d96398`

Preserved under `prototypes/hero-artist-campaign/`:
- Standalone HERO artist campaign prototype.
- Local evidence-submission and review demonstration.
- Floor 1 Career Center front-end module.
- Floor 1 placement/integration notes.

Boundaries:
- The Career Center module is intentionally not registered in the live world. Its interaction coordinates and Floor 1 placement must be checked against the current Records HQ before activation.
- The campaign prototype stores records in browser localStorage and uses manually entered metrics. It is not a secure multi-user system, does not verify evidence independently, and does not connect to streaming, royalty, or distribution APIs.
- Do not present prototype milestones or figures as verified achievements or real royalty amounts.

## 11. Creator-safe Studio invitation and owner-session prototype preservation

PR #247 was merged into the isolated reconciliation branch:
- Source: `feature/creator-safe-hero-studio-invite` at `1b7125a6d2c8e5f16c04fd34a45e25e0d58eb139`
- Integration merge commit: `773ee59f103fcde9ef1720cd7a1028c315e8145a`
- Preserved under `prototypes/creator-safe-studio-access/`.

Included:
- HERO HQ invitation token module.
- Studio access gate.
- ALIVE owner-session security helpers and prototype API endpoint.
- The branch's alternate post-performance and input implementations.
- Original syntax-check workflow as a reference file.

Boundaries:
- The source branch is 11 ahead / 134 behind current main and rewrites `heroPostPerformance.js` substantially while also carrying an older divergent `input.js`.
- All files are archived under `prototypes/`; no active API endpoint, import, or runtime gate was added.
- Its branch workflow passed syntax checks only. Security behavior and complete end-to-end authorization are not proven.
- Before activation, reconcile with current ALIVE owner sessions and test invitation expiry/replay, session ownership, same-origin protections, cookie flags, and every protected action.
- Preserve current HERO performance, HQ access, and input behavior until a focused integration passes those checks.

## 12. ALIVE contract-checked release gate preservation

PR #246 was merged into the isolated reconciliation branch:
- Source: `alive/contract-checked-release-gate` at the branch candidate containing `contractCheckedReleasePublisher.js`.
- Integration merge commit: `70c7e54c3f7338df49e11d3bf88cf82047f5747a`.

The gate requires canonical contract version, allowlisted changed paths, low risk, passing automated tests, runtime smoke evidence, visual review, resource metrics, explicit proof that protected scope was untouched, rollback readiness, and idempotency before an injected publisher can act.

Validation:
- Development Engine Tests passed, including the release-gate tests.

Safety:
- The publisher is disabled by default.
- No GitHub/Vercel publisher adapter is connected.
- The module does not create branches, merge pull requests, or deploy on its own.
- No autonomous production release capability has been enabled.

## 13. GRAND STAGE side stairs restored against current HERO exit route

PR #248 was merged into the isolated reconciliation branch:
- Source evidence: `feature/hero-stage-side-stairs-exit`.
- Integration merge commit: `85f841a1bf2ce4788f81f813a7096f20af5fa608`.

Audit finding:
- Current `heroPerformance.js` already animates HERO down a right-side route from x=22.15/y=1.68 to x=29.55/y=0.67 at z=-74.
- Current `world.js` had no matching side-stair geometry.
- The old feature branch's original stairs used older coordinates and did not align with the current exit controller, so that geometry was not copied blindly.

Restored:
- Mirrored left/right side stairs added to the existing stage without moving the stage platform, stage ground, back wall, or other landmarks.
- Five stair treads and top landing per side, aligned to the current HERO exit coordinates.
- Restrained graphite and champagne-bronze materials, with no added real-time lights.
- Regression test `scripts/test-grand-stage-side-stairs.mjs` and registration in World System Checks.

Validation:
- World System Checks passed, including the new stair/exit alignment test.
- Festival Main Stage Upgrade Checks passed.
- No production deployment or custom-domain alias was changed. This is in the integration branch only.

## 14. Stage stair entrance clearance verified

PR #249 was merged into the isolated reconciliation branch:
- Integration merge commit: `24208909084a0da936064dfb525f1ad28544eabf`.
- Split the continuous stage-side trim into upper/lower returns at x=±22.1, leaving a 7-unit center opening around the 6.4-unit stair run.
- Preserved the front/back trim and existing stage dimensions.
- Extended `scripts/test-grand-stage-side-stairs.mjs` to assert the side openings remain clear.
- World System Checks and Festival Main Stage Upgrade Checks both passed.

## 15. HERO GLB acceptance and local visual-review pipeline restored

PR #250 was merged into the isolated reconciliation branch:
- Acceptance source: `feature/hero-glb-acceptance-pipeline-2026-11-18`.
- Visual-review source: `feature/hero-glb-visual-review-2026-11-18`.
- Integration merge commit: `96633610e44f4e991cd8142dbd1d1ef1dd6638ed`.

Restored:
- `development/engine/heroGlbAcceptance.js` and focused acceptance tests.
- CLI validator `scripts/validate-hero-glb.mjs`.
- HERO reference/acceptance specifications.
- Local browser review page at `development/hero-review/index.html` and its guide.

Validation:
- Development Engine Tests passed after correcting provenance headers in JavaScript files (219 tests).
- The first test attempt correctly failed on an HTML comment accidentally placed at the top of a JavaScript test; it was fixed to a valid JavaScript comment and the suite was rerun successfully.

Safety:
- This is development-only tooling. It does not replace or register a new HERO model.
- The active HERO model, identity, outfit, performance, choreography, and music remain unchanged.
- A candidate GLB must pass the acceptance checks and local visual/animation review before any runtime integration.

## 16. Remaining work — do not mark complete until done

1. Inspect all remaining branch heads and group them by unique capability, ancestry, changed paths, and duplicate implementations.
2. Compare every candidate that may contain unique approved work, including all relevant world, HQ, Studio, HERO, water, character, creator, and ALIVE branches.
3. Build the capability ledger required by `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`.
4. Reconcile the guest-first Companion in isolation, including runtime player appearance binding, panel entry point, guest local save/export/import, optional account path, database migration safety, and tests.
5. Audit older world-system modules for reusable functionality without replacing the current map or Convention Center.
6. Audit Studio divergent changes at file and workflow level; preserve current shared core.
7. Run the full current CI suite and relevant branch-specific tests after each capability integration.
8. Verify the integrated world in a real browser/device. READY build status is not visual verification.
9. Obtain owner review before merging to main or deploying.
10. Update this status file with every decision and evidence; never label the project fully restored while any known unique work remains unexplained.

**Current conclusion:** The project is not yet fully reconciled. The live world has been preserved; this integration branch now contains the permanent policy and key blueprints. Significant ALIVE Companion and older world-system work has been identified for careful integration, and substantial Studio/feature branches remain under review.


## 17. Integration candidate promoted to production

**Production deployment:** `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` — READY; aliases explicitly reassigned and re-verified  
**Source branch:** `integration/complete-project-reconciliation-2026-12-04`  
**Source commit:** `582b1390114ba54b5183cb3f4e7489c0403abc33`  
**Promoted aliases:** `www.lambocityrecords.com`, `lambocityrecords.com`, and `lambo-city-records.vercel.app` (verified against Vercel alias records).

This production release includes the isolated integration branch's 66 commits beyond the then-current `main` baseline. It brings the following additional work into the live deployment:
- HERO-aligned mirrored Grand Stage side stairs and clear stair entrance openings, with regression coverage.
- Guest-first ALIVE Companion identity, appearance customization, local save/backup import/export, and the in-game phone entry point.
- HERO GLB acceptance and local visual-review tooling; this does not replace the active HERO model.
- Preserved existing Convention Center/runway, waterfront, HQ, Studio, HERO performance, and world runtime source as the base of the integration.

Verification evidence: the exact integration commit had a READY Vercel preview before promotion; the production redeployment reached READY; all three public aliases now resolve to the promoted deployment. The existing stage-stair and development-engine test passes are recorded in the preceding integration entries. A live visual review on physical iPad/Safari has not been performed by this agent and is not claimed.

**Important:** This is an upgraded production milestone, not a claim that the entire game is complete. Studio branch reconciliation, remaining feature/blueprint inventory, visual-world finishing, and physical-device gameplay verification remain open. Preserve the previous deployment and do not call this a new owner-approved recovery point until the owner accepts it.


## 18. Full-game reconciliation — December 5, 2026

**Owner direction:** Build one coherent, fullest-complete version from the full repository, blueprint, approved creative direction, and existing project history. Preserve the approved world and do not treat this as permission to rebuild from scratch.

### Production delivery correction

A prior promotion request did not move the public custom-domain aliases. Direct alias inspection showed all three still assigned to the older deployment `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2`, despite a newer READY deployment existing. This was the reason the owner did not see the recovered integration work on the public domains. The aliases were explicitly reassigned to `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` and verified afterward:

- `www.lambocityrecords.com`
- `lambocityrecords.com`
- `lambo-city-records.vercel.app`

The deployment source is integration commit `582b1390114ba54b5183cb3f4e7489c0403abc33`. The deployment returns HTTP 200 for the game entry HTML. This verifies routing and the correct source deployment, not a complete visual/game acceptance test.

### New isolated working branch

`integration/complete-game-reconciliation-2026-12-05` was created from the recovered integration baseline. It is the working branch for the complete-game pass. It is separate from production and preserves the prior deployment.

### Additional work integrated on the branch

- Merged PR #98: Studio cycle-recording/session reliability, MIDI take lanes, pitch-correction state restoration, input-monitor cleanup, and approved Edit transport restoration.
- Integrated `playerPhone.js` and `playerProgression.js` with the existing staged startup, existing citizen phone, and HUD. HERO's Studio invitation is delivered to the in-game phone when the performance begins; local inbox state is deduplicated and persisted.
- Added Node regression tests for phone persistence/deduplication/read state and HERO progression timing.
- Merged PR #236: responsive startup/loading overlay, Three.js module preload, and staged progress reporting. The core city becomes playable while optional experiences continue loading.
- Reconciled `LAMBO_CITY_MASTER_BLUEPRINT.md` to the active runtime coordinates and clarified which separate World System work is still only a draft.

### Automated verification

- Development Engine Tests run #1956: **SUCCESS** (phone/progression tests included).
- Floor 2 Studio Checks run #2246: **SUCCESS** (shared Studio regression suite).
- Vercel deployment check: **FAILURE due to account deployment-rate limit** (`api-deployments-free-per-day`, over 100 deployments in 24 hours). This is not a code-build failure. No new production deployment has been created from the new working branch.

### Current source-backed completion gaps

- The approved HERO visual reference images are available in the Library, and the repository has a procedural HERO plus GLB validation/review tools. The repository tree contains no production GLB/GLTF model asset; the high-fidelity rigged HERO asset remains incomplete.
- The playable player avatar remains a procedural low-detail model; Companion appearance controls are not a substitute for a complete high-fidelity avatar asset.
- The Arena District is implemented in `conferenceCenterDistrict.js` at the active `cityMap.js` coordinates (center X=0, Z=97; 66 × 52 footprint), with the boulevard, arrival/public realm, landscaping, collision, and eight low-rise villa exteriors. Customizable villa interiors/property gameplay remain incomplete.
- The separate World System/vehicle foundation in the draft PR #19/#68 is not registered in the active runtime. Its proposed `world.js` patch changes the Grand Stage width from 44 to 34 units; do not merge it as-is because that violates the protected stage footprint. Port only after preserving the current stage geometry and running the full district/collision suite.
- `cars.js` is not active in `main.js`; live vehicle driving and Grand Prix remain incomplete.
- Sports court, skate park, golf range, arcade/cinema, broader creator/social systems, and future digital-property features remain roadmap items unless their code is integrated and verified.
- Core Phase 1 remains single-player; no crypto, wallet, token, payment, or multiplayer dependency is to be introduced as part of this game-completion pass.

### Release rule

Do not label the game complete until every approved core feature is integrated into the actual runtime, tests pass, the exact candidate builds, and desktop plus iPad/Safari visual/gameplay acceptance is completed. The current production deployment remains the recovery point; the owner decides when a later deployment becomes the new recovery point.


## 19. Full integration-branch verification — December 5, 2026

The isolated integration branch `integration/complete-game-reconciliation-2026-12-05` was cloned into a clean Vercel sandbox and checked locally after installing the repository's declared dependencies.

- JavaScript syntax check across root-level `.js` modules: **passed**.
- `scripts/test-*.mjs`: **44 passed**.
- `development/tests/*.test.js`: **31 passed**.
- Total automated tests: **75 passed, 0 failed**.
- The initial run of `hostedAliveRoutes.test.js` was blocked only because the sandbox had not installed the declared `pg` dependency; after `npm install`, that test passed. No source changes were needed to obtain the passing result.

This evidence is for the isolated integration branch only. It does not verify the current production aliases, desktop/iPad visual acceptance, live audio input permissions, or real-device gameplay. Do not mark the full game complete or deploy solely on this test result.
