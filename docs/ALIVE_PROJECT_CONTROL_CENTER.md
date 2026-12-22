# ALIVE — LAMBO CITY Project Control Center

**Status:** First evidence-backed portfolio map; project-wide reconciliation remains in progress.  
**Snapshot date:** 2026-12-21 (Pacific).  
**Repository:** `lambocityyachtclub-png/lambo-city-records`  
**Audit branch:** `alive/project-control-center-roadmap-2026-12-21`  
**Audit base:** `main` at `6134353c9d0e45ca3820db031a094abda682c310`.  
**Purpose:** Keep every owner-approved LAMBO CITY priority visible, connect each to real source/PR evidence, and show what is complete, in progress, blocked, planned, or still unverified.

This document is a read-only project map. It does not merge feature branches, change runtime behavior, alter databases or environment variables, deploy to production, or change public aliases.

## 1. Operating model

- **LAMBO CITY** is the world and entertainment destination.
- **ALIVE** is the separate, reusable technology and governed development layer that supports planning, identity, monitoring, and authorized development.
- The owner is Creative Director and final release approver. Technical contributors carry implementation and verification work where connected tools permit.
- Visible world development and ALIVE development proceed in parallel. ALIVE must not become a prerequisite that stops independent visual work.
- A blueprint, branch, pull request, passing unit test, successful build, Preview deployment, and owner-accepted release are different evidence states. Never describe one as another.
- Each workstream keeps its own branch/PR, acceptance criteria, dependencies, tests, preview evidence, and owner decision.
- No production merge, deployment, alias change, spending, destructive action, or permission expansion occurs without the specific approval required by project policy.

## 2. Verified repository and release snapshot

| Item | Verified state |
|---|---|
| Repository default branch | `main` |
| Current main head at audit | `6134353c9d0e45ca3820db031a094abda682c310` |
| Enumerated branch refs | **334** across four pages (100 + 100 + 100 + 34) |
| Open pull requests | **122** from GitHub's repository-wide open-PR search |
| Tag inventory | Not verified; the available repository connector did not expose a supported tag-list route in this audit |
| Full branch comparison | Not complete. Branch names and heads were enumerated, but every branch's ancestry, unique commits, diffs, and runtime contribution have not yet been reconciled |
| Current public production deployment | `dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd`, READY, commit `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`, branch `release/interaction-manager-candidate-2026-12-20` |
| Public aliases on that deployment | `www.lambocityrecords.com`, `lambocityrecords.com`, `lambo-city-records.vercel.app` |
| Main-head Vercel production-target attempt | `dpl_FK9KyWgWEbT4spsSyE31Cibx5xF7`, CANCELED; it is not the public production deployment |
| Convention Center visual candidate | PR #290, branch `preview/convention-center-visual-auditorium-2026-12-22`, head `ac1fd091aae778970e8548bc51c65619cdb113c6`; no exact-head Preview deployment found at audit time |

**Important:** `main` is not the current public production commit. The current main head's attempted Vercel production-target build is CANCELED. The public aliases remain on the READY release deployment above. Do not infer that a branch is live from its name or from a Vercel target label.

## 3. Owner-priority portfolio

The five additional priorities are tracked separately from the Convention Center. Rooftop skate park is also retained as its own approved future milestone.

### A. Convention Center — active visual milestone

**Status:** Building in isolated Preview; exact candidate verification blocked.

- Functional event-hall foundation: [PR #289](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/289), with concert, fashion, and technology/creator layouts and sample seat-selection experience.
- Visual auditorium expansion: [PR #290](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/290), adding curved elevated galleries, VIP suites, media blades, overhead halo rings, and selectable upper-gallery seats.
- PR #290 is a draft stacked Preview candidate. GitHub Actions had not reported a run for the exact head at the last check; Vercel was rejecting new builds due to a build-rate limit. Desktop visual review and iPad Safari review remain outstanding.
- Preserve the existing shell, footprint, entrance, stage, Jumbotron/presentation wall, exterior, surrounding city, HQ/elevator, Floor 2 Studio, controls, dock, and boardwalk.
- No tickets, seat inventory, reservations, payments, or sales are implemented by the seat-preview work.

**Next:** Obtain exact-head CI and Preview deployment, then verify the actual full-world experience on desktop and iPad Safari. Do not merge or deploy without separate approval.

### B. LAMBO CITY Yacht Club

**Status:** Identity and visual foundations exist; account-connected passport and membership operations are not verified complete.

- [PR #256](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/256) merged the owner-approved Yacht Club passport and membership direction.
- [PR #231](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/231) added the looping Yacht Club runway show.
- [PR #234](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/234) added the procedural character identity/wardrobe foundation.
- The Yacht Club blueprint explicitly says the passport is for every account, while LCYC membership is earned and separately approved. The blueprint is not proof that account persistence, passport UI, or membership adjudication is connected to the runtime.
- [PR #287](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/287) is a separate guest Companion/player-account identity Preview candidate; its completion is not the same as completing the Yacht Club membership system.

**Next:** Reconcile the passport/member-seal requirements against the actual player-account and Companion implementation. Keep ALIVE owner identity, HERO artist identity, ordinary player accounts, and LCYC membership distinct.

### C. LAMBO CITY Headquarters

**Status:** Established protected destination; remaining completion scope needs a fresh source/runtime inventory.

- Current project source and the protected-world rules identify Records HQ, its elevator, floors, private areas, Studio workflows, and rooftop as existing protected systems.
- No separate current completion candidate for the whole Headquarters was verified in this first-pass audit.
- Do not modify the HQ elevator or Floor 2 Studio as part of unrelated work. Preserve existing floor access and private/team boundaries.

**Next:** Inventory HQ exterior/arrival, elevator, Floor 1, Floor 2, Floor 3, and rooftop separately; identify only genuine unfinished items and verify against the current world before proposing changes.

### D. Cabins

**Status:** Existing property work is present, but the complete cabin program is not verified.

- [PR #270](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/270) is a Preview candidate covering dock craftsmanship and restoration of five waterfront cabins to their original production-baseline appearance. Its stated iPad Safari acceptance remains pending.
- The Creative District property inventory on the separate planning branch records eight Convention Center-area villa exteriors and says standalone public cabin interiors/experiences were not verified in that inspected main snapshot.
- This is a source-reconciliation issue, not permission to assume cabins are missing or to rebuild them. The five waterfront cabins, eight arena-district villas, and any other owner-referenced properties must be mapped as distinct assets until source and live-preview evidence proves otherwise.

**Next:** Produce a property-by-property cabin/villa inventory with source paths, coordinates, visual state, access, interactions, and evidence. Preserve all existing geometry and approved cabin appearance.

### E. Surrounding properties and stores

**Status:** Several storefront foundations are complete; additional destination work is in Preview or blueprint stage.

- [PR #65](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/65) merged detailed facades for the three existing west-side waterfront storefronts.
- [PR #227](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/227) merged crafted luxury display-window showcases.
- [PR #268](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/268) is a Fashion Atelier foundation Preview candidate in the existing Creator Estate. Its automated world checks and Vercel Preview were reported successful in the PR; actual iPad/mobile Safari visual acceptance remains outstanding.
- [PR #270](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/270) also contains the dock/cabin restoration candidate.
- The Creative District blueprints [PR #259](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/259) and [PR #260](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/260) describe property programming and business direction; they are planning documents, not proof of operational arcade, cinema, marketplace, checkout, or revenue features.

**Next:** Keep each property distinct, verify its existing use and access, then finish one destination at a time without moving parcels or duplicating the HQ Studio.

### F. Citywide Store & Property Collection

**Status:** Architecture and inventory are not yet consolidated into one verified, runtime-connected system.

- The Creative District blueprint and property inventory/revenue plans exist on separate branches/PRs (#259 and #260).
- The source-backed inventory identifies existing storefronts and villa exteriors, but also flags unresolved property/source discrepancies and unverified cabin interiors.
- No single runtime-connected citywide Store & Property Collection registry, property lifecycle, or owner-facing catalog was verified in this audit.
- Do not treat a business/revenue blueprint as an active marketplace, inventory, payment, property ownership, or booking system.

**Next:** Reconcile the approved property inventory against current source and Preview evidence; then define one canonical collection model with property identity, location, purpose, owner/access rules, runtime status, dependencies, and future commerce status. Do not activate payments or external agreements.

### G. Rooftop skate park + dedicated elevator

**Status:** Owner-approved future milestone; not started in this workstream.

- Keep it separate from the existing Records HQ elevator and separate from the current Convention Center milestone.
- No implementation branch or verified candidate was identified in this first-pass audit.
- Preserve the existing rooftop and elevator while the Convention Center remains the active visual milestone.

**Next:** Start only after the Convention Center milestone is accepted, with its own source audit, isolated branch, preview, and device verification.

## 4. ALIVE — central oversight workstream

**Status:** Meaningful foundations exist; owner-access, telemetry, task handoff, and end-to-end coordination still need completion and verification.

| Capability | Evidence | Honest status / remaining gate |
|---|---|---|
| Owner priority and operating rules | [PR #285](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/285) | Documentation priority recorded; owner account and telemetry must be verified |
| Email-first owner access | [PR #286](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/286) | 239 development tests reported passing; actual founder account creation and full session round-trip not yet confirmed |
| Private owner telemetry | [PR #283](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/283) | Preview candidate reported READY; actual owner enrollment and telemetry round-trip still required |
| Runtime diagnostics | [PR #281](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/281) | Isolated diagnostic candidate; CI/Preview and runtime evidence required |
| Performance health detection | [PR #282](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/282) | Conservative in-page alert proposal; not a background push/remote monitoring service |
| Spatial awareness | [PR #276](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/276) | Observe-only adaptive-priority candidate; exact integration and device verification required |
| Destination preparation scheduler | [PR #277](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/277) | Bounded optional preparation candidate; does not authorize pausing or unloading core world systems |
| Private no-paid proposal queue | [PR #266](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/266), [PR #271](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/271) | Keep the isolated core and live-source wiring distinct; PR #271 says it carries the relevant core forward. Do not merge both implementations together |
| Guest Companion + player accounts | [PR #287](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/287) | Isolated Preview candidate; account, guest save, cloud restore, and iPad flow remain to be verified |
| Blueprint discovery / project map | Existing department catalog, dependency graph, [PR #291](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/291), and [PR #292](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/292) | Read-only portfolio data and a panel in the existing `/alive/` owner console are implemented in an isolated branch; exact-head Preview and authenticated owner/iPad verification remain outstanding |

The ALIVE architecture document describes implemented development-side foundations but explicitly does **not** describe ALIVE as a continuously running agent. No claim of unattended background execution, fully autonomous coordination, paid model activation, or autonomous production deployment is made here.

## 5. Audit gaps and document conflicts

1. The repository's branch-name/head inventory is complete for the 334 refs returned in four pages, but per-branch ancestry, unique commits, changed-file diffs, runtime registration, and test evidence have not all been compared.
2. GitHub reports 122 open PRs. The current review has inspected only the most relevant recent and named PRs; it is not a complete triage of all 122.
3. Tag inventory was not verified.
4. The current `PROJECT_GUARDRAILS.md`, `docs/PROJECT_CAPABILITY_LEDGER.md`, and `docs/PROJECT_RECONCILIATION_STATUS.md` contain older December 4 production/audit snapshots. Their historical notes must not override the freshly verified December 21 production deployment above. Reconcile those documents in a separate, tightly scoped documentation update.
5. The existing task-board work on branch `planning/project-master-task-board-2026-12-16` is 23 commits ahead and 2 behind current `main`, with nine changed files including runtime files. Do not merge that branch wholesale or copy its source changes. This control-center document carries forward its useful planning intent without importing its divergent application changes.
6. The Creative District property inventory is source-only and based on an earlier main snapshot. It requires refresh against current source and an actual full-world Preview before implementation decisions.
7. A current source file, a branch, or a successful deployment does not prove that an experience is visible, usable, or accepted on desktop/iPad.

## 6. Next execution order

1. **Keep the Convention Center moving** in its isolated Preview; obtain exact-head CI and retry the Vercel Preview when build-rate limits permit.
2. **Finish the ALIVE owner-access and telemetry proof**: verify the owner account can be created, sign in, read private telemetry, and remain isolated from HERO and ordinary player accounts. Do not make owner enrollment a prerequisite for normal development.
3. **Refresh the property inventory**: HQ, five waterfront cabins, eight arena-district villas, three waterfront storefronts, Creator Estate, and any other approved properties. Record source path, position, purpose, access, interaction, runtime registration, and verification.
4. **Verify the read-only portfolio panel in the existing ALIVE owner console** from PR #292. The implementation reuses the current workspace and static, versioned portfolio data; it does not create a competing dashboard or duplicate task database. Exact-head Preview and authenticated owner/iPad review remain required.
5. **Advance independent property work** in separate scoped branches where dependencies and source evidence allow. Keep the Yacht Club, HQ, cabins, surrounding stores/properties, and citywide collection visible as separate workstreams.
6. **Start the rooftop skate park milestone** after the Convention Center is accepted.
7. Complete the exhaustive branch/PR/tag reconciliation in parallel as capacity allows. Preserve unique work and document every defer/integration decision.

## 7. Definition of done for the ALIVE project control center

The milestone is complete only when the owner can see, in one place:

- Every approved workstream, including the five additional priorities and the rooftop skate park.
- A truthful status, goal, next action, blocker, dependency, and owner decision for each.
- Links to the exact source branch, commit, PR, test results, and Preview when they exist.
- Clear distinction between blueprint, branch-only, runtime-connected, tested, Preview-verified, and production-released work.
- A resume-here record showing the last completed task and next safe action.
- Read-only project visibility that does not expose secrets, private player data, owner credentials, or production controls.
- No automatic merge, deployment, spending, deletion, or permission expansion.

**Current milestone result:** The evidence-backed project map is documented, and a read-only portfolio panel has been connected to the existing ALIVE owner console in PR #292. The change remains an isolated draft Preview candidate: Vercel deployment is currently blocked by the team's daily deployment API limit, and authenticated owner/iPad verification is still pending. Exhaustive branch/PR/property reconciliation is also still outstanding. No production merge or deployment has occurred.
