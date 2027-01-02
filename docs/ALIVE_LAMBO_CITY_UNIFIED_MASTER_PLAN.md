# LAMBO CITY + ALIVE — Unified Product, Architecture & Reconciliation Master Plan

**Version:** 1.0  
**Recorded:** 2027-01-01  
**Status:** Owner-approved working master plan; implementation and repository reconciliation in progress.  
**Owner:** Project owner — vision, product direction, policy and final release authority.  
**Working branch:** alive/unified-reconciliation-masterplan-2027-01-01  
**Baseline:** verified public production deployment commit fc5f224bc0352568c501e1a4416ba1e8f96d17ab.  
**Tracking issue:** https://github.com/lambocityyachtclub-png/lambo-city-records/issues/328

> Durable return point: if a conversation, agent session, or development task is interrupted, resume from this document, the capability ledger beside it, and Issue #328. Update the progress log before changing direction.

## 1. Owner's objective

Bring every valuable approved idea and implementation from the repository into one coherent, connected LAMBO CITY + ALIVE product.

The architecture remains modular. The goal is not one giant file or a monolith. It is one product experience made from well-defined modules that share canonical contracts, lifecycle rules, data ownership, events, navigation, and permissions.

The finished system should feel like one connected world and platform—not a collection of unrelated prototypes, duplicated features, conflicting branches, or disconnected interfaces.

Preserve the existing live LAMBO CITY world as the foundation and expand it. Do not redesign the city from scratch or replace functioning systems merely because a newer branch exists.

## 2. Verified baseline and critical finding

### Public production mapping checked on 2027-01-01

- Vercel project: lambo-city-records
- Project ID: prj_W4OBy3U1AUhbdjYf506pbD7M5yFg
- www.lambocityrecords.com maps to deployment dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd.
- lambocityrecords.com redirects to www.lambocityrecords.com and its alias maps to the same deployment.
- Deployment state: READY; target: production.
- Production branch: release/interaction-manager-candidate-2026-12-20.
- Exact deployed commit: fc5f224bc0352568c501e1a4416ba1e8f96d17ab.

### Main is not the same as live production

- GitHub main at the time of this check: 6134353c9d0e45ca3820db031a094abda682c310.
- GitHub compare reports the live production commit and main have diverged: production is 20 commits ahead and 2 commits behind main.
- The production-only chain includes first-open/loading resilience, camera cleanup, Three.js wardrobe safeguards, world startup isolation/progress, interaction arbitration, and related tests/documentation.
- The production/live source changes important runtime files including main.js, engine.js, camera.js, input.js, characterWardrobeSystem.js, elevator/merch interaction files, stage video, and test workflows.
- Therefore, do not create the unified implementation branch from main by default. That would risk starting from a source tree that does not exactly match the owner's live world.
- This master-plan branch was intentionally created from the exact verified production commit above. It contains documentation-only work so far.

### Stale repository records

The copies of docs/PROJECT_RECONCILIATION_STATUS.md and docs/PROJECT_CAPABILITY_LEDGER.md on main are dated 2026-12-04 and describe 274 branches / 94 open PRs and an older production mapping. They are historical snapshots, not current truth. Do not overwrite or treat them as current without careful reconciliation.

Before creating this reconciliation branch, a completed branch inventory returned 371 refs and a later open-PR read returned 154 (an earlier pass returned 164). After creating this branch and PR #329, a fresh paginated read returned **372 branches and 155 open PRs** (100 + 55). These are current snapshot counts as of this document update; they must be re-queried for each subsequent inventory snapshot. Tags remain unverified because the connected GitHub read interface rejected the tags endpoint.

## 3. Non-negotiable preservation and operating rules

1. Preserve the verified live world: city geography, buildings, cabins, stores, boardwalk, Records HQ, Convention Center, Studio, stage/Jumbotron, characters, player movement, camera, collisions, input, audio, and working interactions.
2. Use the exact production commit above as the preservation baseline unless a new owner-approved production release becomes the baseline.
3. Every Preview intended for owner acceptance must include the complete verified live world plus proposed additions. A reduced/stale Preview is not acceptable.
4. Additive-first: connect and extend existing systems before replacing them.
5. Keep code modular, but connect modules through shared canonical contracts and a single registration/lifecycle model.
6. Do not duplicate identity, player, Companion, account, Studio/audio, event, world, or governance implementations.
7. Do not delete branches, close PRs, discard unique ideas, force-push, rewrite history, or remove features as part of reconciliation without separate review and authorization.
8. No production merge, deployment, alias change, or irreversible change without the owner's approval of the exact candidate.
9. No paid AI, crypto/token/mint/wallet/payment activation, or autonomous external action without separate explicit approval.
10. Keep private identity and personal memory private by default. The person controls their identity, likeness, IP, data, permissions, sharing, portability, and recovery.
11. Every completion claim must identify what is implemented, documented, tested, manually verified, and unfinished.
12. The owner receives plain-English progress and evidence, not technical coordination work.

## 4. Product architecture — one connected system

ALIVE is the independent intelligence, identity and operating foundation. LAMBO CITY is its first proving environment.

### Identity & Ownership Core
One identity and ownership contract; authenticated account is not the same thing as the identity asset; controls consent, likeness, IP, data, permissions, sharing, portability and recovery.

### My ALIVE (everyday Companion)
The everyday personal Companion experience: personal Mini-Me/digital counterpart, conversation and assistance, owner-approved memory and continuity, milestones, creations and personal archive. It is not merely a profile page, avatar editor, or Citizen Phone menu.

### ALIVE Account
The owner's control center for identity, IP/contributions, memory, data, permissions, privacy, access, export/import, backup, recovery, retention, correction and deletion. Keep this distinct from the everyday Companion interface while connecting both to the same identity contract.

### Player & World Runtime
Owns the active in-world character, movement, camera, collision, interactions and scene lifecycle. A profile portrait must not silently replace the 3D player character.

### Citizen Phone
One consistent entry/navigation surface for personal identity, Companion, profile, follows, Yacht Club ID and city services. It routes into canonical modules rather than cloning them.

### Studio & Audio
Preserve the existing shared Studio/session/audio foundations. No second DAW, second Floor 2 Records Studio, or competing audio engine.

### HERO & Stage
HERO remains a distinct artist/community identity, not the owner's ALIVE identity. Connect performance, stage, character and invitation behavior to shared world events.

### Convention Center
One event-hall system integrated into the existing shell, geography, stage, runway and Jumbotron. Support concert, runway, premiere/awards/screening, convention, technology and culture events without separate competing venues.

### Yacht Club / Properties / Stores
One connected property and destination system integrated with existing geography, access rules, stores and visitor experiences.

### Creator Advancement
One roadmap for career, creator evidence, music activity, royalties and payments. Distinguish verified, reported, estimated and unavailable data. Do not imply marketplace or royalty features are live until required systems exist.

### ALIVE Operations & Governance
Read-only discovery, task planning, approvals, audit, test gates, recovery and scoped execution. The owner remains final authority.

### Performance & Loading
A shared budget and staged loading system. Optimize delivery without hiding, deleting or permanently omitting parts of the city.

## 5. Canonical architecture rules

- One authoritative schema/contract per shared domain; other modules import or adapt to it.
- One runtime registration and lifecycle path; no parallel bootstraps silently starting the same system.
- One shared event vocabulary for cross-module signals: identity ready, player ready, location entered, interaction requested, room entered/exited, event started/ended, permission granted/revoked, save/export requested, etc.
- Modules declare dependencies, public interface, owned state, events emitted/consumed, assets, startup cost, failure behavior, and tests.
- Optional modules fail independently. A nonessential feature failure must not stop the city render loop or block core movement.
- Core world and player become ready first; nearby and optional experiences load progressively. Loading status must reflect actual readiness.
- Shared data has one source of truth. Avoid localStorage copies or branch-local schemas becoming competing account databases.
- Security and permission checks fail closed. Read-only discovery cannot mutate project state.
- Device-specific performance profiles may adjust quality, but not remove approved world content or alter the owner's design.

## 6. Capability status categories

Every capability in the ledger must use an evidence-based status:

- Live / runtime-connected: registered, callable, and observed in the actual running experience.
- Implemented / not yet accepted: code exists and tests may pass, but owner/device acceptance remains.
- Code-only / unregistered: module exists but is not connected to the active runtime or UI.
- Partial: some required behavior exists; important workflow or data path is missing.
- Plan / specification only: product direction is documented, not implemented.
- Prototype / experimental: useful demonstration, not production-grade.
- Superseded / duplicate candidate: overlaps another implementation; preserve unique contributions until reviewed.
- Unverified: insufficient evidence to classify safely.

A PR marked merged into a non-main branch is not automatically part of main or production. A passing test is not proof of user-facing functionality. A successful Preview build is not proof of full-world parity.

## 7. Known candidate families and initial disposition

This is a first-pass family map, not yet the exhaustive 371-branch/PR disposition. The next inventory pass must capture exact branch heads, ancestry, commits, changed paths, unique behavior, dependencies, tests and a final keep/port/archive decision.

- **Companion / identity:** PRs #318, #319, #320, #321, #312, #313, #299, #287 and older #204/#214/#230. Keep one identity contract. PR #321 is the clean current-main local-first UI candidate; compare it against live baseline before integration. Keep #312 read-only host adapter separate until exact player resolver is verified. Account/persistence proposals are separate design/code candidates, not automatic merges.
- **ALIVE account / memory:** ALIVE master product blueprint, account roadmap, memory-contract branches. Preserve My ALIVE vs ALIVE Account distinction. Build ownership/control center after Companion foundation; do not claim cloud memory or account sync is live.
- **ALIVE collaboration / governance:** PR #326 is merged to alive/lambo-city-visual-north-star-2027-01-01, not main. Preserve its collaboration architecture document and verify/port into canonical docs on verified production baseline. It does not prove direct Muse↔ChatGPT communication or background execution is active.
- **Convention Center:** PRs #289 and #290. Reconcile event-hall behavior and auditorium architecture against existing live shell, stage, runway, Jumbotron and geography. Do not replace live venue.
- **Studio:** PRs #96 and #243 point to the same studio/final-unified-workflow head but use different bases. Treat as one duplicate review path until diffs establish unique changes. Preserve current Floor 2 workflow, Talkback, Voice Notes, session, recording, audio and export behavior.
- **Visual Engine:** PR #86 / Visual Engine foundation branch. Review quality controls and water features independently; opt-in and off by default until iPad Safari performance evidence supports them.
- **World System / districts:** World System branches and docs. Treat schemas, access, route and parcel validation as candidate additive capabilities. Older map/runtime branches are not safe wholesale replacements for current city.
- **Properties / registry:** PR #293, #294, #295. Reconcile a single property registry with actual live coordinates, access rules and existing buildings/stores.
- **Yacht Club / visual direction:** PRs #301, #302 and related blueprint branches. Preserve original luxury coastal / living-fashion direction; merge intent and unique approved content into one destination roadmap.
- **Passport / membership:** PRs #296, #297. One non-crypto-first Yacht Club identity/pass system. No token or wallet activation.
- **Startup / performance:** PRs #306, #307, #308 and live production chain through fc5f224. Compare with production's existing startup isolation/progress and interaction arbitration. Do not regress actual live first-open experience.
- **Standards / blueprints:** PRs #309, #310, #322, #325. Choose canonical standards after checking each base and unique content; standards are product direction, not runtime implementation.
- **Career / creator / royalties:** Career Center in current live world; broader creator branches/specifications. Preserve Career Center. Separate actual verified music data from prototypes and future royalty/marketplace capability.

## 8. Delivery roadmap

### Milestone 0 — Protect the real product baseline
- [x] Verify public custom-domain aliases and exact deployment ID.
- [x] Verify exact deployed Git SHA and source branch.
- [x] Compare live production SHA with GitHub main.
- [x] Establish that main and production diverge; prevent accidental use of the wrong baseline.
- [x] Create this documentation branch from the exact live production SHA.
- [ ] Record immutable snapshot/recovery evidence for verified baseline (without changing aliases or promoting a deployment).
- [ ] Reconcile stale baseline statements in older guardrails/status/ledger without deleting historical records.

### Milestone 1 — Repository inventory and provenance
- [x] Exhaust branch pagination: 372 refs in the current snapshot.
- [x] Exhaust open-PR pagination: 155 PRs in the current snapshot.
- [x] Capture every branch name/head SHA and every open PR's title/state/base/head/head SHA in docs/UNIFIED_BRANCH_AND_PR_INDEX_2027-01-01.md.
- [x] Identify major cross-branch families and several duplicate/stacked PR paths.
- [x] Re-query branch and PR totals and enumerate every page with a dated snapshot.
- [ ] Enumerate tags through a supported read route.
- [x] Capture branch names and exact head SHAs for every branch.
- [x] Capture open PR state, title, base/head and head SHA for every open PR.
- [ ] Capture merge base, ahead/behind, changed paths, diff, checks and unique commits for every relevant PR.
- [x] Inspect substantive diffs in the highest-priority families: Companion/identity, Convention Center, Studio, startup/performance and ALIVE governance.
- [x] Assign evidence-backed initial dispositions to these priority families in docs/PRIORITY_FAMILY_CODE_RECONCILIATION_2027-01-01.md.
- [ ] Inspect substantive diffs and assign dispositions to all remaining relevant families and every known unique contribution.
- [ ] Publish refreshed capability ledger and branch/PR family index.

### Milestone 2 — Canonical modular architecture
- [ ] Map current live runtime registration and module lifecycle from production source.
- [ ] Compare architecture candidates, including PR #326, with current live source.
- [ ] Define canonical identity/player/Companion/account contracts.
- [ ] Define module registry, dependency declarations, events and failure isolation.
- [ ] Define Citizen Phone navigation and module entry points.
- [ ] Define Studio/audio, HERO/stage, Convention Center, Yacht Club/property and creator interfaces.
- [ ] Define privacy, data ownership, permission, audit and recovery boundaries.
- [ ] Define world readiness and performance budgets for iPad Safari.

### Milestone 3 — Conflict resolution and integration plan
- [ ] For each capability choose: retain live implementation; port missing behavior; adapt; merge documentation; archive as duplicate; or preserve as future roadmap.
- [ ] Record why each choice is safe and which tests prove it.
- [ ] Build dependency order and identify cross-module integration risks.
- [ ] Obtain owner review of decisions that change protected experiences or discard unique work.

### Milestone 4 — Safe vertical implementation
Implement one bounded, testable slice at a time on an isolated branch created from the latest owner-approved full-world baseline. Every Preview must retain the full city. Each PR lists allowed files, preservation requirements, tests, evidence and unfinished work.

Proposed sequence:
1. Canonical contracts and runtime registry (no visual change).
2. Read-only ALIVE project discovery and capability reporting.
3. Companion integration against canonical identity contract.
4. Citizen Phone as the connected entry point.
5. Studio/audio and HERO/stage integration.
6. Convention Center event modes and seating experience.
7. Yacht Club, property/store registry and destination connections.
8. Creator evidence and royalty data boundaries.
9. Performance/loading improvements that preserve all world content.

### Milestone 5 — Acceptance and release
- [ ] Automated tests on exact candidate SHA.
- [ ] Protected-world regression checks.
- [ ] Full-world Preview parity against current production.
- [ ] Physical iPad Safari acceptance.
- [ ] Owner review of exact commit and evidence pack.
- [ ] Only then request separate production approval.
- [ ] After approved deployment, create immutable approved snapshot and update Approved Collection / recovery record.

## 9. Release and recovery rules

- No branch or PR is deleted merely because it is old, stale, or duplicated.
- Preserve unique ideas and original assets even when implementation is superseded.
- Never use stale December 4 baseline statements as current truth.
- Never use current main SHA as the live recovery point until its relation to production has been reconciled.
- Never treat live production commit as automatically approved for rollback merely because it is live; the owner has said the live world is the foundation to preserve, while the correct rollback point still needs explicit verification.
- Keep production untouched throughout inventory and architecture work.
- Approved snapshots record commit, deployment, assets/docs and safe configuration references; never store secrets.

## 10. Progress log and resume instructions

### 2027-01-01 — priority family code reconciliation
- Completed source/diff review of PR #321, #312, #313, #318, #319, #289, #290, #96, #243, #306, #307, #308 and #326 against the exact public production baseline.
- Saved docs/PRIORITY_FAMILY_CODE_RECONCILIATION_2027-01-01.md with exact base/head SHAs, changed-file scope, ancestry, workflow evidence, risks and selective integration decisions.
- Key safeguard: Companion #321 is a useful local-first candidate but based on main, 20 commits behind production; port only its files and preserve production InteractionManager E-key activation.
- Key account boundary: PR #313 automatically creates an anonymous server session when none exists; do not activate until explicit consent, guest-claim/recovery and isolated schema gates are complete.
- Convention Center #289/#290 are a useful staged candidate; only concert, fashion and innovation layouts are implemented; premiere/awards and convention/expo remain future work. No reservation backend was found in the reviewed changes.
- Studio PR #96/#243 share one head; preserve unique improvements but do not merge the stale branch wholesale.
- Startup chain #306–#308 is incremental; benchmark first-frame completeness versus time-to-first-render on iPad Safari before selecting loading behavior.
- No runtime code was ported or changed in this review.

### 2027-01-01 — initial verified pass
- Confirmed public production aliases map to dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd at fc5f224bc0352568c501e1a4416ba1e8f96d17ab.
- Confirmed main is 6134353c9d0e45ca3820db031a094abda682c310.
- GitHub comparison: production 20 commits ahead / 2 behind main; histories diverged.
- Identified 18 changed paths in live-only comparison, including protected runtime files and startup/interaction tests.
- Confirmed PR #326 is merged into a non-main branch; do not assume its document is in main or production.
- Confirmed PR #321 is a draft, unmerged, five-file local-first Companion candidate based on main, with manual acceptance outstanding; compare before porting to live baseline.
- Confirmed main's December 4 reconciliation ledger/status are stale.
- Created this branch from exact live production commit. No runtime source, production deployment, alias, or branch deletion changed.
- Re-enumerated all open PR pages after creating PR #329: 155 open PRs; re-enumerated branch pages: 372 branch refs. The increase from 371/154 is this new branch and PR.
- Saved a complete metadata index of all 372 branch heads and all 155 open PRs at docs/UNIFIED_BRANCH_AND_PR_INDEX_2027-01-01.md. Diff-level provenance and disposition remain in progress.

### Resume checklist
1. Read this file first.
2. Read docs/UNIFIED_CAPABILITY_RECONCILIATION_LEDGER.md.
3. Read docs/UNIFIED_BRANCH_AND_PR_INDEX_2027-01-01.md.
4. Read Issue #328 and its latest comments.
5. Re-check whether live aliases still map to the recorded deployment and whether a new owner-approved baseline exists.
6. Continue Milestone 1 diff-level family review; do not jump to bulk merges.
7. Update this progress log and ledger with evidence after each bounded work session.
8. Keep the owner informed in plain English; ask only when a real product or safety decision is needed.

**Definition of complete:** all approved product capabilities are represented in one architecture; every relevant branch/PR contribution has an evidence-backed disposition; duplicates and conflicts are resolved without losing unique ideas; modules are connected through canonical contracts; the complete live world is preserved; tests and iPad acceptance pass; and the owner approves the exact release candidate.
