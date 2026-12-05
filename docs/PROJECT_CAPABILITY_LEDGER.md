# LAMBO CITY — Project Capability Ledger

**Audit status:** IN PROGRESS. This is an evidence ledger, not a release approval.  
**Last updated:** 2026-12-04 (repository activity may display 2026-12-05 UTC).  
**Repository:** lambocityyachtclub-png/lambo-city-records.

## 1. Current production and recovery state

**There is currently no owner-approved rollback point identified. Do not treat the live site or commit 08c4633 as the correct recovery point.**

- The three public aliases currently resolve to deployment `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC`, built from commit `582b1390114ba54b5183cb3f4e7489c0403abc33` on `integration/complete-project-reconciliation-2026-12-04`:
  - `www.lambocityrecords.com`
  - `lambocityrecords.com`
  - `lambo-city-records.vercel.app`
- The owner rejected the older `08c4633` snapshot as a complete recovery point. The currently assigned `dpl_Da4q` deployment is a partial integration milestone, not an owner-accepted final release or recovery point.
- The prior alias assignment error was identified: the production promotion request had not changed the custom-domain aliases. On 2026-12-05 the aliases were explicitly reassigned to `dpl_Da4q` and independently re-verified with Vercel alias lookups and a public-domain HTTP 200 fetch.
- Current GitHub `main` at the clean-branch starting point is `db8bd17da79a0b49656e217a106afacdc7e8752f`. The new clean integration branch was created from that SHA.
- Vercel has rejected further deployment attempts with `api-deployments-free-per-day` (over 100 deployments in 24 hours). This is an account deployment-rate limit, not a code-build failure. The new clean integration branch is not deployed yet.
- safety/approved-pre-walk-of-fame-2026-12-04 points to 08c4633. safety/production-baseline-2026-12-04 points to ccaf7ba. Both are preserved snapshots only; neither is an owner-approved rollback point.
- The earlier Walk-of-Fame deployment dpl_34WFv77bu6MQFqLVEq3uZaGzan4P is not assigned to the public aliases. Do not reintroduce the stars.
- No complete, reconciled project candidate has been deployed to the public aliases. The currently assigned dpl_Da4 integration milestone remains incomplete and is not a recovery point.

**Release rule:** do not reset, promote, reassign aliases, or deploy a proposed recovery until the capability ledger is complete, the exact candidate has passed its checks, and the owner approves that exact commit.

## 2. Repository inventory

- All Git branch-list pages were enumerated: 274 unique branch refs (100 + 100 + 74 + 0).
- GitHub reports 94 open pull requests.
- Targeted comparisons have been performed for the major World System, Visual Engine, Studio, ALIVE identity/Companion, dock, stage, and creator branches.
- The branch-name inventory is exhaustive for the observed repository state. The head-SHA/unique-commit comparison is not yet exhaustive for every branch; relevant branches remain under review.
- A tag inventory has not been verified. The available GitHub connector does not expose a tag-list operation in this workflow; do not claim tag enumeration is complete.
- Do not use the earlier 265-branch count or claim the full branch-head audit is complete.

## 3. Current main: runtime-connected work to preserve

Direct inspection of main.js, engine.js, and the referenced source modules confirms that current main already contains and stages a substantial later world implementation, including:

- Browser-native Three.js world startup with staged module loading.
- Current city map, marina, dock, boardwalk, dock/checker/timber materials, waterfront storefront details, yacht, and waterfront systems.
- Current Convention Center district plus the monumental luxury layer.
- Grand Stage, stage architecture/finishing, stage media/audio, HERO performance, fireworks, security experience, and song-driven systems.
- HERO fashion experience, runway show, premium runway characters, and character systems.
- Records HQ, floors, elevator, executive/VIP areas, and the active HERO Career Center.
- Floor 2 Studio application, shared audio/DAW systems, Beat Lab, Live Drummer, Vocal Booth, City Synth, session handling, and export workflows.
- ALIVE owner console, hosted control-plane foundation, Living Contract/development system, owner review controls, identity domain contract, department catalog, dependency graph, and project-discovery method.

These current implementations are the protected runtime base. Older branches must not replace them wholesale merely because they contain a module with a similar name.

### Specific runtime checks

- The current Convention Center implementation is source-defined around the arena at x=0, z=97 with a 66-by-52 footprint. The current district ground is larger. Preserve the actual current source geometry.
- The current main city master blueprint is only 57 lines and contains older/provisional layout information. A fuller blueprint on a separate branch has valuable owner-approved layout intent but also older Convention Center coordinates and dimensions. Reconcile the intent with current source; do not copy its old coordinates over the current world.
- cars.js exists but is not registered in current main.js. The engine has a cars call, but the main system registry does not provide that module. There is no active drivable car experience in the current runtime.
- villaLuxuryDetails is referenced by engine.js but the corresponding module is absent from current main. Do not assume it is active.
- heroCareerCenter is loaded by the current staged startup. It is not missing from the live code.
- The current Studio shared core is present. A branch diff must be checked against these current files before claiming that a feature is missing.

## 4. ALIVE: implemented, partial, and missing

### Present in current main

- The ALIVE owner console and owner-authenticated API.
- Current API actions for status, tasks, run, and reviews, with execution/deployment gates.
- developmentSystem.discoverProject() and the department/dependency blueprint foundation.
- The personal identity domain contract and ALIVE master product blueprint.
- AI, sandbox, automatic execution, and production deployment are gated; do not enable paid services or autonomous production actions by default.

### Gaps verified in current main

- The discovery method exists, but the current /api/alive/[action] endpoint does not expose a blueprint action and the owner console does not yet show the full read-only department scan.
- playerAccounts.js exists, but current main.js does not register or import it. The current main branch also lacks the profile API route referenced by that module. Treat it as code-only, not a working account system.
- alive/identity/identityContract.js is a domain contract. It does not itself provide persistent identity storage, account linking, cross-device sync, Companion runtime, or a production identity endpoint.
- aliveWorldCompanion.js, guestIdentity.js, companionAvatarVisual.js, the identity runtime adapter, and the fuller player identity API are not present in current main.

### Relevant preserved branches

- alive/guest-first-companion-current-main: 132 commits ahead / 44 behind main in the recorded comparison. Contains guest-first local Companion, appearance/identity modules, identity API, player profile/auth routes, migrations, and tests. It is not integrated into current main and is not safe to merge wholesale because it also changes player/input/runtime files.
- alive/identity-runtime-adapter-current-main-2026-12-02: 4 ahead / 32 behind. Adds the identity runtime adapter, focused tests, and binding documentation. This is a small candidate, but it is not wired into current main.
- alive/no-paid-private-proposal-handoff-mainline-2026-11-30: 12 ahead / 43 behind. Adds a private assistant-proposal queue, API/owner-console changes, tests, and documentation. It avoids paid AI generation and Vercel Sandbox, but references an older worker branch and an allowlist that includes deviceGraphics.js, which is not present in current main. Reconcile its branch references and file allowlist before use.
- alive/companion-memory-contract-mainline-2026-11-29: adds a memory contract and tests not present in current main.
- alive/contract-checked-release-gate: contains a disabled-by-default contract-checked publisher and tests. It is not in current main. Any release publisher must remain disconnected from automatic merge or deployment.
- Other identity, private vault, owner review, and hosted-control-plane branches remain candidates for file-level comparison; do not merge them as a batch.

### ALIVE boundary

ALIVE is the independent technology/software platform. LAMBO CITY is an entertainment world/project using ALIVE. Keep identity ownership, credentials, data, permissions, and financial records separated according to the approved company boundary. No crypto, token, wallet, or paid AI integration is authorized merely because a branch contains provider code.

## 5. World System and residential generation

The World System is documented in docs/WORLD_SYSTEM_GUIDE.md, but its host and district runtime are not connected to current main.

Relevant branches include restore/latest-integrated-features-2026-11-12 and feat/floor2-studio-primary-flow. They contain modules such as worldSystemHost.js, worldSystem.js, worldDistrictFactory.js, worldParcelBuilder.js, worldDistrictSchema.js, worldNavigation.js, worldAccessGate.js, worldDistrictStreaming.js, worldTerrainBuilder.js, and vehicleRoadController.js.

Important boundaries and gaps:

- These branches also contain older engine, map, player, and Convention Center implementations. Do not merge their main.js, engine.js, cityMap.js, player.js, or conferenceCenterDistrict.js wholesale over current main.
- The World System schema provides useful district validation, protected-landmark checks, access tiers, route validation, terrain and parcel bounds, and road/sidewalk clearance. These are potential additive capabilities.
- The World System guide documents a maximum of 256 parcels per district and a detailed parcel budget capped at 24. Its Conference Center district blueprint describes six villas, not a completed 300-home residential system.
- Access tiers are not yet connected to authenticated player profiles or invitations.
- The vehicle road controller exists in the branch, but the guide explicitly says the decorative cars.js module remains disabled and no drivable vehicle is active.
- The owner's 300-home direction is a product requirement, not proof that 300 homes have been built. The parcel cap, current parcel definitions, streaming budgets, and iPad performance must be reconciled before claiming that milestone.
- Any World System integration must be opt-in and additive. It must not duplicate the existing Convention Center roads, sidewalks, ground, or villas.

## 6. Visual Engine and world presentation

- feature/lambo-city-visual-engine-foundation contains a Visual Engine 2.0 module and water/sky work not present in current main.
- visualEngine.js manages renderer pixel-ratio quality profiles and makes adaptive scaling opt-in; its stated safe boundary is not to change geometry, materials, lights, camera, navigation, Studio, or gameplay.
- Its water branch contains optional environment/planar reflections with refresh intervals and opacity controls; reflection features can remain disabled by default until performance is measured on iPad Safari.
- This branch is divergent from current main and must be reconciled file-by-file. Do not replace the current renderer, water, sky, camera, or world files wholesale.
- The fuller LAMBO_CITY_MASTER_BLUEPRINT.md on that branch contains valuable owner-approved district intent, including a square loop and 300-home target, but its earlier Convention Center coordinates are superseded by current source. Use the intent; re-derive geometry from current code.

## 7. Studio

Current main already includes a substantial shared Studio engine and user-facing workflows. The studio/final-unified-workflow branch is 102 ahead / 117 behind main in the recorded comparison and changes 19 files.

Verified overlap in current main includes saved-session/recent-session UI, Beat Lab pattern persistence, Live Drummer recording support, shared audio/recording modules, and non-destructive vocal behavior. The branch contains additional MIDI cycle-take grouping and input-monitoring changes that are not present in the current main files inspected.

The branch's actual diff retains Voice Notes mode; do not repeat the earlier inaccurate claim that it removes Voice Notes. Its branch-specific Floor 2 Studio checks passed in the recorded run, but the whole divergent branch must not be merged wholesale. Port only the missing, tested behavior while preserving the current Talkback, Voice Notes, session, audio, and export interfaces.

## 8. HERO, stage, and creator advancement

- Current main includes HERO performance, stage systems, fashion/runway, character systems, security experience, and the active Career Center.
- Current heroPerformance.js contains a stage exit route, but current world.js has no matching physical side-stair geometry.
- feature/hero-stage-side-stairs-exit contains an older stair implementation and PR #76 remains an unmerged candidate. Its geometry must be reconciled to current exit coordinates and current stage trim before use.
- The previous assistant created custom stage stair/trim changes in integration PRs #248 and #249. These are assistant-generated experiments, not owner-approved restoration work. Exclude them from any release unless separately reviewed and approved.
- The creator-advancement ecosystem blueprint exists. The standalone HERO artist-campaign prototype uses browser localStorage and manually entered metrics; it is not a secure multi-user career, evidence-verification, royalty, or marketplace system.
- Preserve the current Career Center; do not claim the full creator marketplace or royalty platform is live.

## 9. Company boundary and canonical documents

- PR #239 contains the founder-approved root document COMPANY_BOUNDARIES_ALIVE_LAMBO_CITY.md. It is not yet in current main.
- The document states ALIVE is an independent technology/software company and LAMBO CITY is an independent entertainment/digital-world operator using ALIVE technology under a documented service relationship.
- LAMBO CITY must not depend on token prices, liquidity, speculative trading, token fundraising, or wallets for ordinary entertainment. No token issuance, public sale, liquidity pool, or investment promise is authorized by that document.
- Current main already contains the five-step roadmap, creative direction/hard-rollout brief, Studio workflow blueprint, HERO Fashion Experience specification, LAMBO CITY design direction, living-code direction, independent entertainment blueprint, ALIVE master product blueprint, personal identity contract, creator-advancement ecosystem, and world/Conference Center planning documents.
- The current main LAMBO_CITY_MASTER_BLUEPRINT.md is materially shorter and older than the fuller branch version. Reconcile and update it against current source geometry before treating either copy as the final master blueprint.
- The no-paid proposal handoff document and some Companion/memory specifications remain on branches rather than current main.

## 10. Prior assistant-generated integration branch — not a release candidate

The branch integration/complete-project-reconciliation-2026-12-04 was created from 08c and then modified by the previous assistant. It is not a clean recovery point and must not be promoted or deployed.

It contains assistant-generated integrations/prototypes including:
- A partial local-first Companion port.
- PR #244: read-only ALIVE blueprint panel and database-target helper.
- PR #245: archived HERO career/artist-campaign prototype.
- PR #246: disabled-by-default contract release-gate copy.
- PR #247: archived creator-safe Studio invitation/security prototype.
- PR #248 and #249: assistant-generated stage stairs and trim openings.
- PR #243 remains a separate Studio workflow candidate.

These changes are not in current main. They were briefly included in the unapproved dpl_Da4q production deployment described in Section 1; that alias assignment has been reversed and the public aliases now point back to dpl_6eMo3AiXjk9KzpbMRhPdst841PR2. Their presence in an integration branch or past deployment does not make them owner-approved or complete. Use a fresh clean integration branch from current main for the eventual reconciled candidate; do not build the final release on this contaminated branch.

## 11. Required next sequence

1. Finish branch-head and open-PR triage for every relevant capability; record provenance and exact disposition. The 274 branch names and 94 open PRs are not yet fully compared.
2. Reconcile the master city blueprint with current cityMap.js, conferenceCenterDistrict.js, and current runtime registration. Protect the current Convention Center and all approved geography.
3. Integrate the missing World System capabilities as an opt-in additive layer, beginning with schema/road/access validation and no automatic geometry generation.
4. Add the safe Visual Engine quality controls as opt-in behavior; test water reflections separately and keep them off by default until iPad measurements pass.
5. Port the missing Studio MIDI cycle-take/input-monitor behavior without changing current Talkback, Voice Notes, session, audio, or export workflows.
6. Reconcile guest-first Companion and identity in isolation. Guest/local use must work without registration; account sync is optional and requires a verified API, database separation, recovery path, and device testing.
7. Keep ALIVE proposal handoff no-paid and owner-controlled. No paid AI, autonomous merge, or automatic production deployment.
8. Preserve creator-advancement work as a roadmap/prototype until evidence, identity, privacy, and multi-user storage are production-grade.
9. Run exact-candidate CI, protected-world regression tests, and a real iPad Safari verification.
10. Obtain owner approval of the exact integrated commit before production deployment. The current live alias and old safety branches are not approved rollback points.

**This ledger is intentionally incomplete where evidence is incomplete. Do not mark the project fully restored until every known unique contribution has an explicit disposition and the owner approves the exact release.**


## 12. Clean full-game integration branch — 2026-12-05

**Working branch:** `integration/lambo-city-full-game-2026-12-05`  
**Base:** current `main` at `db8bd17da79a0b49656e217a106afacdc7e8752f`  
**Latest recorded branch head at ledger update:** `121177e906d0b03ca706ce9c7d2480b3c0963d0f`  
**Production status:** not deployed; current public aliases remain on the partial `dpl_Da4q` integration milestone.

This branch was created directly from current main, rather than continuing to use the assistant-generated `integration/complete-project-reconciliation-2026-12-04` branch as a release candidate. Only selected capabilities were ported; no mass merge was performed.

### Ported to the clean branch

- Guest-first ALIVE Companion identity, appearance profile, avatar visual adapter, local save/import/export modules, and regression tests.
- Player phone inbox and HERO-led first-visit progression through Records HQ, Floor 2, and the first Studio session.
- Staged startup registration for the progression and phone modules; responsive loading overlay with module progress.
- Updated HUD objective panel and phone access key; existing player movement/camera architecture preserved.
- Studio shared-session improvements from the reconciled source: MIDI cycle takes, input monitoring, Beat Lab pattern persistence/export, and regression tests.
- HERO GLB acceptance/validation tools and reference specifications. The reference images remain the approved visual source; no production GLB has been added.
- Corrected master city blueprint with active coordinates and the three creative pillars/Pharrell direction.

### Deliberately excluded from the clean branch

- Assistant-generated Grand Stage side-stair/trim experiments and their world.js geometry changes. The approved stage footprint remains untouched.
- The disabled-by-default contract-checked release publisher and its tests.
- Archived creator-safe Studio access and HERO artist-campaign prototypes.
- The separate World System/vehicle draft PR #19/#68, which changes protected world geometry and is not registered in the active runtime.
- Any crypto, wallet, token, paid AI, automatic merge, or autonomous production deployment.

### Remaining release gaps

- Production-quality rigged HERO GLB is still absent; only the procedural runtime character and GLB acceptance/review pipeline exist.
- Customizable villa interiors/property gameplay are not complete.
- Vehicles, Grand Prix, sports court, skate park, golf range, arcade/cinema, and broader social/multiplayer systems are not active.
- Companion is guest/local-first; secure player account linking and cross-device sync remain separate work.
- Real iPad Safari visual/gameplay acceptance has not been performed.

The clean branch is an integration candidate, not a claim that the game is complete. Keep the current production deployment and prior branches available. Do not update the recovery point until the complete-game acceptance gates pass.
