# Unified Capability & Provenance Ledger — Initial Snapshot

**Date:** 2027-01-01  
**Status:** Initial family-level inventory; exhaustive branch-by-branch classification remains in progress.  
**Master plan:** docs/ALIVE_LAMBO_CITY_UNIFIED_MASTER_PLAN.md  
**Tracking issue:** https://github.com/lambocityyachtclub-png/lambo-city-records/issues/328  
**Working branch:** alive/unified-reconciliation-masterplan-2027-01-01

## A. Verified source baselines

| Item | Verified value | Meaning |
|---|---|---|
| Public www alias | www.lambocityrecords.com | Maps to production deployment below |
| Apex domain | lambocityrecords.com | Redirects to www; alias maps to same deployment |
| Production deployment | dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd | READY, target production |
| Production commit | fc5f224bc0352568c501e1a4416ba1e8f96d17ab | release/interaction-manager-candidate-2026-12-20 |
| GitHub main | 6134353c9d0e45ca3820db031a094abda682c310 | Not identical to production |
| GitHub compare | 20 ahead / 2 behind | Histories diverged; do not branch from main by default |
| Branch count | 372 | Fresh exhaustive pagination after creating this reconciliation branch |
| Open PR count | 155 | Fresh paginated read after creating PR #329 (100 + 55); re-query before final inventory |
| Tag count | Unverified | Tags endpoint unavailable through current read route |

## B. Live production-only source delta versus main

GitHub compare of main to the live production SHA reports 20 commits ahead and 2 behind. The production-only diff contains these paths:

- .github/workflows/interaction-manager-checks.yml — added
- .github/workflows/world-system-checks.yml — modified
- camera.js — modified
- characterWardrobeSystem.js — modified
- docs/LAMBO_CITY_FIRST_OPEN_EXPERIENCE_CREATIVE_BRIEF.md — added
- docs/PROJECT_CAPABILITY_LEDGER.md — modified
- engine.js — modified
- heroCareerCenter.js — modified
- input.js — modified
- interactionManager.js — added
- main.js — modified
- recordsHQElevator.js — modified
- recordsHQMerchDetails.js — modified
- scripts/fixtures/interaction-manager.html — added
- scripts/test-interaction-manager.browser.mjs — added
- scripts/test-interaction-manager.mjs — added
- scripts/test-startup-isolation.mjs — added
- stageVideo.js — modified

This is a source-diff inventory, not a claim that every behavior has been manually retested in the current session. It proves why the live production tree must be preserved during reconciliation.

## C. Branch-family inventory snapshot

Fresh paginated branch read: 372 refs. Prefix counts: alive 117; feature 66; fix 35; integration 35; studio 14; preview 13; docs 12; feat 12; planning 7; release 6; release-backup 4; safety 4; architecture 3; backup 3; polish 3; visual-engine 3; other one-off families make up the remainder. Open PR pagination: 155 (100 + 55), including this new draft documentation PR #329. The inventory still requires branch-head and diff-level classification; a count is not a completed provenance audit.

## C. Capability family register

| Family | Evidence / candidate set | Initial status | Required disposition work |
|---|---|---|---|
| Live city/world | Public aliases + production commit fc5f224; current world runtime | Live production baseline; exact device parity evidence must be preserved | Protect geometry, districts, roads, buildings, camera, movement, collisions, audio and interactions; map runtime modules and tests |
| Startup / performance | Live production chain includes staged startup isolation/progress and optional-module failure handling; PRs #306–#308 | Live source delta + related branch candidates | Compare candidates to live startup code; measure on iPad; no content removal |
| Interaction arbitration | Live production commit adds interactionManager.js, tests and workflow | Live production code present; complete UX audit still needed | Establish one interaction owner and map interaction consumers; avoid a second manager |
| Companion / identity | PRs #318, #319, #320, #321, #312, #313, #299, #287, #204, #214, #230 | Mixed: contract, local-first candidate, adapter, account proposals and older prototypes | One identity contract; inspect paths and exact ancestry; port only validated deltas to live baseline |
| ALIVE account / memory | Master product blueprint, account roadmap, memory-contract branches | Roadmap/specification plus partial candidate code | Keep My ALIVE separate from ALIVE Account; define ownership, privacy, memory, consent, portability and recovery; no cloud-sync claim without evidence |
| ALIVE governance / collaboration | PR #326, collaboration architecture document | Merged into non-main branch; not proven on production | Preserve doc; port after reviewing exact content; test tool access and approval workflow before claiming agents are connected |
| ALIVE discovery / owner console | Main contains owner console and discovery foundations; branch candidates extend reporting | Partial | Read-only discovery UI/API, capability provenance and evidence; fail closed for all write actions |
| Convention Center | PRs #289/#290 and current live venue | Existing venue live; event-hall expansion candidates | One event mode/config model; preserve shell, stage, runway, Jumbotron and geography; connect seating/camera |
| Studio / audio | Current live Studio; PRs #96/#243 share same head with different bases | Live base + candidate enhancements | Diff same-head PRs; preserve Floor 2 Studio, Talkback, Voice Notes, sessions, recording, export and audio manager |
| HERO / stage | Live HERO/performance systems; side-stair and character branches | Existing live systems + isolated proposals | Keep HERO distinct from owner Companion; verify character assets and triggers; do not import stale stage geometry wholesale |
| Yacht Club / waterfront | PRs #301/#302, yacht club visual plans and existing dock/marina | Existing waterfront + design candidates | Consolidate visual direction and interactions; preserve existing geography and waterfront performance |
| Properties / stores | PRs #293–#295 and existing live stores/buildings | Registry/architecture candidates | One property registry, coordinate source and access model; compare against actual live locations |
| Passport / membership | PRs #296/#297 | Architecture candidates | One optional non-crypto-first pass/ID; no wallet/token/mint/payment activation |
| Visual Engine | PR #86 / Visual Engine foundation | Branch candidate, not assumed live | Port only safe opt-in quality controls; reflections off until measured on iPad |
| World System | world system host/factory/schema/streaming branches | Code/spec candidates, not assumed live | Extract schema/access/route validation first; do not replace live map or Convention Center |
| Creator / royalty / career | Live Career Center + campaign/evidence/royalty roadmap | Career Center live; broader platform partial/planned | Separate verified/reported/estimated/unavailable data; secure artist-only records and evidence; no unsupported earnings claims |
| Company boundaries | PR #239 and ALIVE/LAMBO CITY company boundary doc | Preserved proposal; main presence to verify | Establish independent ALIVE platform vs LAMBO CITY operator relationship; keep credentials, identity and financial records separated |
| Standards / blueprint chain | PRs #309, #310, #322, #325 and visual North Star docs | Mixed docs on non-main branches | Select canonical docs, preserve owner-approved direction, revalidate geometry against live source |

## D. Known duplicate, stacked or non-main review paths

- PR #96 and PR #243 point to the same studio/final-unified-workflow head but use different bases. Compare unique changes; avoid duplicate integration.
- PR #289 and #290 are stacked Convention Center candidates; compare parent/child deltas and current production venue.
- PR #318–#321 and #312/#313 represent multiple generations of Companion/identity work. Do not merge them as a batch.
- PR #301 → #302 and #296 → #297 are stacked visual/passport work paths.
- PR #293 → #294 → #295 is a property/HQ/Yacht Club reconciliation chain.
- PR #306 → #307 → #308 is a startup/performance sequence; compare against production-only startup code.
- PR #325 → #322 → #310/#309 contains standards/blueprint work across non-main bases.
- PR #326 is closed/merged, but its base is alive/lambo-city-visual-north-star-2027-01-01; its merge does not mean it is in main or production.
- Do not treat any intermediate-branch merge as mainline or production delivery.

## E. Required row format for the exhaustive inventory

For every relevant branch/PR, record:
1. Capability family and unique identifier.
2. Branch name and exact head SHA.
3. PR number, state, base branch/SHA and head branch/SHA.
4. Merge base, ahead/behind and unique commits.
5. Changed paths and substantive behavior from the diff.
6. Runtime registration/import/call sites.
7. Shared contracts, schemas, events and dependencies.
8. Tests/checks and exact commit evidence.
9. Relationship to current live production implementation.
10. Status category (live, implemented-not-accepted, code-only, partial, plan, prototype, superseded, unverified).
11. Proposed disposition (retain, port, adapt, merge docs, archive after owner review, or preserve as future roadmap).
12. Risks, protected behavior and acceptance criteria.

## F. Next inventory actions

1. Re-query all branch pages and open PR pages; record retrieval time and stable totals.
2. Enumerate tags through a supported endpoint or explicitly record why unavailable.
3. Produce a family-to-branch/PR cross-reference with exact head/base SHAs.
4. Inspect substantive diffs in each family, starting with live-runtime divergence, Companion, Convention Center, Studio, property registry, startup/performance and ALIVE governance.
5. Refresh this ledger after each family is reviewed; do not label it exhaustive until every known relevant contribution has a disposition.


## G. Priority-family disposition update — 2027-01-01

See the detailed evidence and decisions in docs/PRIORITY_FAMILY_CODE_RECONCILIATION_2027-01-01.md.

- Companion #321: preserve local-first UI/profile candidate; selective port only, preserving production InteractionManager and staged startup. Guest schema requires explicit conversion/claim before authenticated identity.
- Existing character adapter #312: preserve as read-only code candidate; host player resolver not yet identified.
- Account sync #313: preserve as proposal; do not activate automatic anonymous session, provider auth, or migrations until explicit consent, guest claim/recovery, schema and isolated Preview gates are closed.
- Identity blueprints #318/#319: preserve as product documentation, not runtime features.
- Convention Center #289/#290: preserve as event-hall/gallery source family; selective port only. Concert/fashion/innovation implemented in candidate; premiere/convention not implemented; no reservation backend identified.
- Studio #96/#243: same head and same changed-file set; duplicate review path; per-file compare against live Studio required.
- Startup/performance #306–#308: sequential candidates; isolate diagnostics and benchmark loading variants on iPad Safari.
- Governance #326: preserve architecture doc; merged into non-main branch, not production.

These are priority-family dispositions only. The full 372-branch / 155-open-PR inventory still needs exhaustive diff-level review.
