# LAMBO CITY — Project Capability Ledger

**Audit status:** IN PROGRESS — Slice 0 interim draft; not an approval or release record.  
**Last reconciled:** 2026-12-24 (owner decision comment `8027983391`).  
**Repository:** `lambocityyachtclub-png/lambo-city-records`.  
**Current main SHA verified in this run:** `6134353c9d0e45ca3820db031a094abda682c310`.

## 1. Current production and recovery state

**No owner-approved rollback point is established by the evidence reviewed here.** The baseline reference in PR #309 is not an owner-approved rollback point and is not a full recovery copy.

- **Fresh Vercel alias check (2026-12-24):** deployment `dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd` is `READY`, target `production`, source commit `fc5f224bc0352568c501e1a4416ba1e8f96d17ab` on `release/interaction-manager-candidate-2026-12-20`. Its alias list includes `www.lambocityrecords.com` and `lambocityrecords.com`; this is the currently verified public-alias-bearing production deployment.
- The later production-target record `dpl_FK9KyWgWEbT4spsSyE31Cibx5xF7` for current `main` SHA `6134353c9d0e45ca3820db031a094abda682c310` is `CANCELED` and carries only generated Git aliases. It did not replace the public aliases.
- The PR #309 bootstrap reference `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2` at source `08c463335de6ea4d12cbffb625714c2b47bc8f23` is `READY` as a production-target record but its current alias list contains only a generated Git alias, not the public custom domains. It is historical reference only.
- The earlier `dpl_B8fh8iGBpvm3NY5EvKpqWoHKqcGZ` and alias-reassignment incident `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` remain historical investigation records, not release or rollback authorization.
- Do not reset, promote, reassign aliases, deploy, or roll back based on this ledger. Production state must be freshly reconciled from Vercel before any release decision.

## 2. Repository inventory — refreshed metadata snapshot

The inventory artifact `docs/evidence/alive-slice0-repository-inventory-2026-12-24.json` was read from the Slice 0 branch and its internal counts were checked:

- **358 branch refs** recorded.
- **348 unique branch head SHAs** computed from those 358 records.
- **142 open pull requests** recorded.
- The JSON contains 358 branch entries, 348 unique head records, 142 open-PR metadata entries, and 1,375 Vercel deployment records. Its scope note explicitly says this is inventory evidence, **not** a complete capability-by-capability disposition of every open PR.
- The branch and PR metadata snapshot is dated 2026-12-24. It is not a guarantee that refs or PR states remain unchanged after capture; refresh it immediately before final Slice 0 approval.
- The inventory now assigns every PR, unique head SHA, and deployment a conservative `unverified` disposition, provenance, candidate ALIVE-F labels where supported, and an explicit next action. The 142 PRs are classified by area (26 ALIVE engine, 48 identity/owner, 39 world/visitor, 13 Studio/audio, 13 other, 3 documentation). These are metadata/title-based labels, not semantic approval. Exact diff and unique-head content review, dependency decisions, CI/Preview proof, and active-alias lineage remain outstanding.
- Vercel deployment enumeration is complete for the captured snapshot: 1,375 records, 67 explicit Production targets and 1,308 explicit Preview targets (1,039 READY, 331 CANCELED, 4 QUEUED, 1 BUILDING). This does not establish current public-alias mapping or complete deployment-to-PR semantic lineage; no target is inferred from null values.
- A repository tag inventory remains unverified; the connected GitHub fetch operation did not permit the tag-list endpoint in this run.

**F01 status: PARTIAL / BLOCKING.** Every PR, unique branch head, and deployment now has a conservative `unverified` disposition, provenance, provisional ALIVE-F labels where supported, and an explicit next action. Exact-diff semantic review, unlinked-head ancestry/file review, exact-head CI/Preview reconciliation, and deployment-to-PR/current-alias lineage remain open.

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

- The current `main` still lacks the blueprint API/console scan. The isolated Slice 0 follow-up branch adds owner-authenticated `GET /api/alive/blueprint`, the manual scan panel, bounded department/dependency/reachability/missing-reference report, and conflict register rendering. It remains unverified on a live owner-authenticated Preview.
- The isolated follow-up branch adds owner-authenticated `GET /api/alive/blueprint`, the manual discovery panel, the six-item conflict register, and an owner-only repository inventory summary panel. CI route tests prove 401 before discovery without a verified owner, 200 with a verified-owner test double, bounded read-only response, and 503 fail-closed behavior. Actual BetterAuth cookie authentication and live owner Preview/browser/iPad review remain unverified. Current `main` remains unchanged.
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

1. Finish branch-head and open-PR triage for every relevant capability; record provenance and exact disposition. Historical audit count only; superseded by the 2026-12-24 paginated snapshot (358 branch refs / 348 unique heads / 142 open PRs).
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


## 12. ALIVE Slice 0 reconciliation — 2026-12-24

**Reconciliation branch:** `alive/slice-0-functional-reconciliation-2026-12-24`  
**Functional-standard source branch:** `alive/functional-standard-blueprint-2026-12-23`  
**Functional-standard source commit:** `84e1e2ec0d23f4014afbf527d3f1cde6505f22a2`  
**PR #309 source head:** `9201136cbc9a174a7d6e116e2e0bde3a9f2b022d`  
**Scope:** documentation and evidence reconciliation only. No PR was merged or deployed.

### Capability-by-capability PR disposition

| PR | Capability / ALIVE-F## | Evidence state | Slice 0 disposition |
|---|---|---|---|
| #299 | Guest-first player identity, optional account claim/sync, Companion appearance and City Phone — F08–F13 | **experimental**. Candidate code and static tests exist on a separate Preview branch; PR description reports automated checks, but that does not establish production runtime integration, cross-device restore, account security, or owner visual acceptance. | **Preserve; reconcile in Slice 2, not merge wholesale.** Separate local guest Companion from server account claims; verify database/auth isolation and runtime wiring; prove candidate approval and Guide/real-Hero boundaries. |
| #300 | HERO visual identity, stage readability and performance integration — F13, F19, F25, F31, F33 | **experimental**. Procedural HERO visual, three-light stage adjustment, spotlight palette, and regression tests; no sculpted GLB claim. Manual desktop/iPad performance acceptance is still required. | **Preserve as independent visual candidate.** Review exact reference fidelity and stage performance in a full-world Preview; do not combine with other branches before visual approval. |
| #301 | Yacht Club Coastal Collection 001 runway/fashion direction — F19, F20, F26, F31 | **experimental**. Original palette, woven texture, four runway looks, premium character styling, design brief, and static tests. No manufacturing or sales evidence. | **Preserve as creative candidate.** Keep original LAMBO CITY design language; treat it as presentation/wardrobe work, not a live commerce or property capability. |
| #302 | Living Fashion World / everyday crowd wardrobe — F18, F19, F20, F31 | **experimental**. Adds varied crowd wardrobe and dock-life styling while retaining documented crowd positions; PR is stacked on #301. | **Preserve stacked dependency; do not merge alone.** Reconcile against #301 and the exact world base; verify crowd count, identity, movement, and full-world appearance before acceptance. |
| #303 | Creator Studio and recording-software product boundaries — F20, F26, F32 | **planned**. Founder-approved product-contract documentation; no runtime room, license enforcement, checkout, payment, or sale is activated. | **Keep as policy/specification input.** Preserve Floor 2 as the one official Records Studio; dock cabin may be a separate Creator Studio; shared DAW core and separate entitlements remain required. |
| #304 | Creator Studio source/location and capability audit — F01, F20, F26, F30, F31 | **code-only**. Documentation audit identifies Music Estate (X=-16, Z=-20) as a candidate, Creator Estate as separate Fashion Atelier work, and existing shared DAW; no runtime acceptance. | **Retain as evidence, not a property decision.** Music Estate is only a candidate pending full-world visual review; preserve Creator Estate/Fashion Atelier and existing Floor 2. |
| #305 | Music Estate Creator Studio room, walkway access, collision, shared DAW entry — F20, F21, F26, F31, F33 | **experimental**. Preview source/tests and endpoint checks are reported; no manual desktop/iPad review, and no account/license gate. | **Preserve for later isolated test.** Do not treat room or location as approved permanently; verify all five estate paths, collision, access, shared DAW, and no Floor 2 changes. |
| #306 | First-playable startup/frame diagnostics — F31, F33 | **experimental**. Opt-in instrumentation is present on its branch; no target-device measurement report is included in the PR description. | **Preserve as diagnostic candidate.** Require actual before/after iPad and desktop measurements before using it to justify optimization. |
| #307 | Load base world before optional stage enhancements — F33, F31 | **experimental**. Changes staged startup order and adds base-world-ready metric; no measured device result is claimed. | **Do not accept as a standalone optimization.** Validate complete world parity, stage timing, and all module initialization/error paths against #306's base. |
| #308 | Render recognizable arrival scene before full world completes — F19, F20, F31, F33 | **experimental**. Changes initial synchronous imports/initialization for world, water, dock, path, sky, and lighting; test additions are source assertions, not a visual proof. | **Hold for full-world regression.** This is the highest-risk startup candidate in the chain because it moves more systems into initial synchronous startup. Verify no duplicate initialization, blank/partial scene, degraded frame time, or missing later systems. |
| #309 | Living Blueprint, discovery integration, baseline/recovery and Approved Collection foundation — F01–F07, F29–F32 | **partial**. Versioned blueprint and read-only discovery/development wiring exist on branch; Preview guard checks ancestry/file presence, not complete runtime or unchanged file contents. Owner-console scan exposure, complete branch/PR ledger, conflict report, tag immutability, external asset/runtime data recovery, and restore test remain incomplete. | **Use as foundation, not finished ALIVE.** Reconcile into this master standard; keep PR draft/unmerged; strengthen evidence before claiming full recovery or approval capture. |

### PR dependency and stacking notes

- #299 is a separate branch rooted in a Convention Center Preview chain; it is not a clean additive extension of the current #309 baseline.
- #300 and #301 are separate visual candidates. #302 is explicitly stacked on #301.
- #303 and #304 are documentation-only candidates on a separate release branch.
- #305 is a separate Creator Studio implementation branch; #306 is stacked on #305; #307 is stacked on #306; #308 is stacked on #307.
- #309 targets `main` directly and is not stacked on the #299–#308 Preview chain.
- These are distinct histories and cannot be safely treated as one merge queue. Any later integration must be file-level and requirement-level, from a named, verified base.

### Conflicts and unresolved evidence

The six-item machine-readable register is `docs/evidence/alive-slice0-conflict-register-2026-12-24.json`. Five unresolved scopes now include explicit blocked intent triggers. `development/contracts/ownerConflictScopeGuard.js` loads and validates the register fail-closed; `livingContractEngine.js` blocks matching intents with `owner_decision_required` before contract planning/submission. Negative tests cover all five scopes. This is intent-level enforcement, not a general changed-file authorization engine; normal path allowlists and review still apply.

1. **Baseline provenance conflict:** PR #303/#304 refer to production commit `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`, while PR #309 records deployment `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2` at `08c463335de6ea4d12cbffb625714c2b47bc8f23`. These are different snapshots. Do not silently equate them or call either an owner-approved rollback point.
2. **Recovery naming conflict:** PR #300/#305 refer to branch `recovery/owner-approved-production-baseline-2026-12-20`. The branch name is not proof of Hero's approval or full recovery readiness. Verify approval provenance before relying on it.
3. **Preview evidence gap:** READY status, HTTP 200 for selected files, and source-level assertions do not prove the full city rendered or remained interactive. #305–#308 need actual full-world and device evidence.
4. **Creator Studio location conflict:** #304 recommends Music Estate; #305 implements it as a Preview candidate. This is not a permanent owner-approved reassignment. Creator Estate/Fashion Atelier work remains separate.
5. **Identity status conflict:** #299 describes account/profile flows, while the functional standard and existing ledger say identity/authentication must be runtime-proven and owner-scoped. Treat it as experimental until guest entry, account claim, cross-device restore, and denial tests are demonstrated.
6. **Capability-count gap (metadata reconciled for 2026-12-24 snapshot):** the functional standard's 355 branch refs / 141 open PRs is a dated source statement. The refreshed snapshot records 358 branch refs, 348 unique head SHAs, and 142 open PRs. The count discrepancy is resolved for that snapshot only; per-item dispositions and deployment lineage remain incomplete.

### Slice 0 exit status

- Reconciled functional requirements: **drafted**; Hero review required.
- PR #299–#309 mapping: **initial capability disposition complete from PR metadata and patches**; exact branch-wide dependency/file comparison and all evidence links still need completion.
- Capability ledger update: **complete metadata snapshot refreshed**; per-item semantic PR/head review and deployment-to-PR lineage remain incomplete.
- F02 owner-console discovery proof: **implemented with route-level tests; live owner-session Preview/iPad proof remains outstanding**.
- F03 conflict register: **five unresolved scopes are enforced at intent-planning/submission time; changed-file authorization remains separate**.
- No PR merged, no production deployment, no paid AI, no autonomous action.


### Live repository inventory snapshot

A fresh paginated GitHub API read on 2026-12-24 returned **358 branch refs**, **348 unique branch head SHAs**, **142 open pull requests**, and 1,375 Vercel deployment records. The earlier functional-standard counts (355 branches / 141 open PRs) are therefore dated and no longer current. The exact branch names/head SHAs and open-PR metadata are preserved in `docs/evidence/alive-slice0-repository-inventory-2026-12-24.json`.

This completes the paginated inventory count and metadata disposition/provenance/next-action labeling. It does not complete exact-diff semantic review, unique-head ancestry/file review, CI/Preview evidence, or deployment-to-PR/current-alias lineage. F01 remains **partial** until those reviews are complete.
