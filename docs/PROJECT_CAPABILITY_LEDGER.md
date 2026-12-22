# LAMBO CITY — Project Capability Ledger

**Audit status:** IN PROGRESS. This is an evidence ledger, not a release approval.  
**Last updated:** 2026-12-21 UTC (see the superseding verification addendum at the end of this ledger).
**Repository:** lambocityyachtclub-png/lambo-city-records.

## 1. Current production and recovery state

**There is currently no owner-approved rollback point identified. Do not treat the live site or commit 08c4633 as the correct recovery point.**

- **Current live alias assignment (rechecked 2026-12-05 UTC):** all three public aliases currently resolve to deployment dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC, built from the unapproved integration branch integration/complete-project-reconciliation-2026-12-04 at commit 582b1390114ba54b5183cb3f4e7489c0403abc33:
  - www.lambocityrecords.com
  - lambocityrecords.com (redirects to www)
  - lambo-city-records.vercel.app
- This is an assistant-generated integration snapshot, not an owner-approved release or recovery point. The deployment is READY and has target=production; its READY status does not establish visual or gameplay correctness.
- The previously live deployment dpl_6eMo3AiXjk9KzpbMRhPdst841PR2 (commit 08c463335de6ea4d12cbffb625714c2b47bc8f23) is no longer assigned to the public aliases. The owner explicitly rejected it as the correct rollback point; preserve it only as historical evidence.
- Current GitHub main at the time of this update is db8bd17da79a0b49656e217a106afacdc7e8752f. Its runtime base must be treated separately from the current live integration deployment.
- Vercel deployment dpl_B8fh8iGBpvm3NY5EvKpqWoHKqcGZ is a READY production-target build of an earlier documentation-only main commit and is not assigned to the public aliases.
- The source diff from deployed commit 582b139 to current main includes 46 changed files, with 5,082 deletions on the deployed integration snapshot relative to main. It removes ALIVE identity/Companion sources, HERO GLB review tooling, archived creator prototypes, and other source; the world.js diff also removes the newer HERO stage side-stair work. Do not use this deployment as a complete source baseline.
- The current live source also contains two confirmed runtime defects: camera.js assigns pointer-listener cleanup through unbound `this`, which throws during the camera update loop before rendering; characterWardrobeSystem.js calls a mesh helper that references `THREE` without receiving it, which throws during the staged NPC initialization and prevents later stages (including marina/boardwalk, storefront detail, Convention Center, and Records HQ) from completing.
- Safety refs created during this audit:
  - safety/verified-main-before-first-experience-2026-12-05 -> db8bd17da79a0b49656e217a106afacdc7e8752f
  - safety/live-unapproved-integration-snapshot-2026-12-05 -> 582b1390114ba54b5183cb3f4e7489c0403abc33
  These refs preserve both snapshots; neither is an owner-approved rollback point.
- The earlier Walk-of-Fame deployment dpl_34WFv77bu6MQFqLVEq3uZaGzan4P is not assigned to the public aliases. Do not reintroduce the stars.
- No complete, reconciled project candidate has been deployed to the public aliases.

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
- Current main defines five VIP waterfront estates in dockLuxuryOverhaul.js at x=-16 and z=-50, -35, -20, -5, and 10; each includes a building shell/roof, estate plaque, landscaping, and a private timber/checker walkway. conferenceCenterDistrict.js separately builds eight low-rise villas. Both groups are registered in late staged startup and must be visually verified after startup repairs. The legacy models/cityModels.js helper contains three primitive cabin placeholders and a block-like HERO mansion, but is not registered and must not be activated over the current map.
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

## 6. Runtime repair candidate — 2026-12-05 verification update

**Candidate branch:** `integration/runtime-repair-candidate-2026-12-05`  
**Runtime and regression-test candidate commit:** `612d566a20ee9730553dcd3fbcc95dd15b17a238` (the ledger update is a documentation-only follow-up on the same branch).  
**Draft review:** PR #255 — https://github.com/lambocityyachtclub-png/lambo-city-records/pull/255  
**Release status:** NOT APPROVED FOR PRODUCTION.

### Confirmed fixes in the candidate
- `camera.js`: pointer-control cleanup no longer assigns through unbound `this`; a disposer is included.
- `characterWardrobeSystem.js`: the shared mesh helper receives the Three.js namespace explicitly. Browser verification exposed two additional call sites that still omitted it (the signature-chain and close-crop details); both are now corrected.
- `engine.js`: runtime update/render exceptions are recorded and isolated so one feature does not terminate unrelated systems.
- `main.js`: staged imports and initialization are isolated per module; startup reports `loading`, `ready`, `degraded`, or `failed`, with progress by stage/module. The loader yields with a zero-delay timer rather than waiting for animation-frame delivery, avoiding a startup stall when requestAnimationFrame is throttled.
- `scripts/test-startup-isolation.mjs`: regression checks cover camera cleanup, isolated runtime failures, startup progress/yield behavior, and every wardrobe mesh-helper call passing `THREE`.

### Verification evidence
- GitHub Actions **World System Checks** passed on candidate commit `612d566a20ee9730553dcd3fbcc95dd15b17a238` (run #1738).
- **Floor 2 Studio Checks** passed on the same candidate commit (run #2266).
- **Festival Main Stage Upgrade Checks** passed on the same candidate commit (run #235).
- **LAMBO CITY Change Scope Guard** passed after the PR body recorded the exact authorized file scope and founder approval (run #961).
- A Chromium WebGL2 browser test injected the latest candidate `main.js` into the existing preview deployment (the remaining modules came from that preview's earlier commit). It reached `ready` across all 16 startup stages, loaded 73 systems, and built a scene with 4,790 objects. The audit found five VIP estate groups at the five documented coordinates, three storefront-detail roots (Club Vista, Music Store, Producer Store), seven boardwalk-named objects, fourteen runway objects, eleven Records HQ objects, both HERO security escorts, and 43 Grand Stage pier-detail objects. It recorded zero startup/system failures, zero console errors, and zero failed network requests. A mobile-sized browser context rendered the scene, showed the joystick and action buttons, and verified keyboard movement (player Z changed from 10 to 9.076); a synthetic touch event updated the joystick state. This is strong integration evidence, but it is **not** an actual iPad Safari test or owner visual acceptance, and the exact latest candidate has not yet been deployed.

### Deployment and remaining release gates
- The most recent Vercel preview deployment is still commit `b1cd46b62e94774a623f37e671c3f5912411c6ce`; it predates the latest staged-loader change in commit `334c7afc8c320175bd9567652b2b2c2159e99083` and the corrected regression test in the current head.
- A fresh preview deployment request was blocked by Vercel's `api-deployments-free-per-day` limit (100 deployments per 24 hours; retry window 86,400 seconds). No CLI deployment fallback was available in the sandbox. Do not attempt to evade the quota.
- Preview deployments are protected by Vercel SSO. A READY deployment or successful build alone does not prove that the owner can open the world or that it renders correctly.
- After the deployment quota resets: deploy the exact current candidate to preview only; verify the real deployed build in Chromium and iPad Safari; inspect actual screenshots and player movement; confirm the marina, boardwalk, storefronts, five VIP waterfront estates, eight district villas, Convention Center/runway, Records HQ/Floor 2 Studio, Grand Stage, and full HERO performance.
- Keep PR #255 draft and unmerged until those checks pass. Do not change production aliases, use the live deployment as a rollback point, or declare the first-open experience complete before owner review.


## 12. Superseding verification addendum — 2026-12-21

This addendum supersedes stale deployment/branch references in earlier dated sections above where they conflict with the verified state below. Historical findings remain useful provenance, but must not be mistaken for current deployment facts.

### Current public production assignment
- Vercel deployment: `dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd`
- State / target: READY / production.
- Commit: `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`
- Branch: `release/interaction-manager-candidate-2026-12-20`
- Verified public aliases include `www.lambocityrecords.com`, `lambocityrecords.com`, and `lambo-city-records.vercel.app`, plus Vercel project aliases.
- No production deployment, alias change, or promotion was made during the current event-hall work.

### Current ALIVE Preview and task provenance
- ALIVE/Companion Preview branch: `alive/finish-accounts-character-preview-2026-12-21`, starting commit `26b99bebb02aa9a7981af9d11c0d7771ec9e8b20`.
- Draft PR #287 remains open and unmerged; it targets the isolated player-account branch, not production.
- The ALIVE/Companion Preview deployment is READY as `dpl_5H9gro3sgwAsBzAGXFCRTjHNKFXL`, built from `26b99bebb02aa9a7981af9d11c0d7771ec9e8b20`. Six CI suites passed on that commit. Real owner sign-in, private telemetry session, and device acceptance remain manual verification items.
- Convention Center event-hall task branch: `preview/convention-center-event-hall-milestone-2026-12-21`, created directly from the ALIVE Preview commit above.
- The event-hall task branch remains isolated. It has not been merged into the ALIVE Preview branch, main, or production.
- Draft PR #289 targets the ALIVE Preview branch and remains open/unmerged for review: https://github.com/lambocityyachtclub-png/lambo-city-records/pull/289.
- Main remains divergent; the task branch is not a mass merge and does not claim the full branch inventory is complete.

### Convention Center event-hall implementation status
- Existing Convention Center shell, district, stage/exhibition elements, runway-related systems, and monumental exterior were retained.
- Added `conventionCenterEventHall.js` and `conventionCenterEventHallConfig.js` as an additive runtime module and pure seating-plan source.
- Added reversible concert and fashion-show seating configurations, instanced seating geometry, touch/keyboard interaction prompt, selectable 3D seats, smooth seat-specific camera transitions, overview return, clear-selection control, and a clearly labeled preview-only confirmation state. Added resource cleanup for the event-hall scene objects and listeners.
- Added a camera override that is active only during venue preview and leaves the ordinary player camera path in place when the panel closes.
- Added `scripts/test-convention-center-event-hall.mjs` and registered it in World System Checks.
- Runtime code commit `e9acf711e03e1a5afc5f2552213e88634d81bce0` passed World System Checks (PR run #50973672673 and push run #50973666711), Floor 2 Studio Checks (#50973672789), and Festival Main Stage Upgrade Checks (#50973672671). World System Checks explicitly passed module syntax, the new seating/camera-plan tests, and staged-startup regression tests. The latest PR head is documentation-only commit `03d864b534719a96a9945ebcc79e9debf86fcd6d`.
- Premiere/awards and convention/expo configurations remain planned, not implemented in this first prototype.
- A fresh Vercel Preview deployment for the exact candidate is blocked by the team's `api-deployments-free-per-day` limit (more than 100 deployments in 24 hours); Vercel bot reported the same limit on PR #289. No quota bypass or production deployment was attempted.
- Browser visual inspection, actual desktop interaction, iPad Safari testing, and owner acceptance remain outstanding. Automated tests do not substitute for those checks.

### ALIVE owner verification boundary
- The current Preview branch has passing automated checks, but a real owner sign-in, private telemetry session, cross-device Companion persistence, and iPad Safari end-to-end verification have not been established by this addendum.
- Keep ALIVE owner identity, HERO identity, and ordinary player accounts separate.
- Production remains untouched pending exact-candidate owner review and explicit release approval.

## 13. Convention Center programming expansion — 2026-12-22

The Convention Center is the LAMBO CITY House of Culture, Innovation & Entertainment: one adaptable destination for fashion/design showcases, music and live entertainment, premieres/awards/screenings, technology and software demonstrations, developer/platform-owner gatherings, AI/product launches, producer/creator/artist collaboration, panels/workshops/networking, and conventions/exhibitions.

Preserve the existing Convention Center shell, district footprint, entrance, stage/runway, Jumbotron, exhibition elements, and working interactions. Do not create disconnected replacement venues.

Current event-hall runtime:
- Concert layout and 98-seat selectable seating plan: implemented in the isolated event-hall branch.
- Fashion-show layout and 70-seat runway-side seating plan: implemented in the isolated event-hall branch.
- Technology & creator summit: added as an additional selectable layout with 72 deterministic seats and six perimeter demo/showcase booths for software, AI, product, creator and producer presentations.
- Seat-specific camera previews, comparison by selecting another seat, overview return, and exit to the ordinary player camera remain part of the prototype.
- Seating is sample preview only. No ticket inventory, reservations, payments or sales are represented.
- Premiere/awards and full convention/exhibition layouts remain future configurations; this addendum does not claim they are implemented.
- Desktop/iPad Safari visual verification and owner acceptance remain required. Preview deployment status must be checked against the exact latest branch commit, not an older successful deployment.
- No production merge, deployment, or public alias change is authorized.


## 2026-12-22 — Convention Center visual auditorium milestone (Preview only)

- Added a dedicated, additive Three.js auditorium-architecture module registered after the existing event-hall module.
- Added two elevated side-gallery levels on both sides of the existing hall, with separate deck structures, glass balustrades, champagne-metal reveals, and framed VIP viewing suites.
- Added inward-facing side media blades, a monumental proscenium around the existing presentation wall, layered overhead halo rings, and a refined entrance threshold/runner.
- Extended concert, fashion-show, and technology/creator seating plans with 32 selectable elevated gallery seats per layout (two levels, left and right sides). Existing ground-floor seating and event layouts remain in place.
- Corrected seat-support placement so the upper-level seats rest at their own gallery elevations; camera previews use each selected seat's actual height and position.
- Existing Convention Center district shell, footprint, entrance, stage, Jumbotron/presentation wall, exterior architecture, HQ elevator, Floor 2 Studio, city movement, and public production aliases are unchanged by this additive milestone.
- Validation is pending for this new visual branch. Automated source checks and Preview deployment must complete before any visual milestone is considered verified. Manual desktop and iPad Safari review are still required.
- This work remains in an isolated Preview branch and draft pull request. It is not production approval.
