# ALIVE Functional Master Blueprint — LAMBO CITY

**Version:** 1.0.0  
**Slice:** 0 — Truth base  
**Status:** Reconciled working authority for functional requirements; isolated candidate only.  
**Owner:** Hero (final approval)  
**Creative Director / Observer:** Assistant HERO  
**Implementation Engineer:** ChatGPT

## 1. Purpose and authority

This document reconciles the owner-directed Living Project Blueprint introduced by PR #309 with the ALIVE Functional Standard Blueprint on `alive/functional-standard-blueprint-2026-12-23`. It establishes one functional source of truth for what ALIVE must accomplish in LAMBO CITY, while preserving the project's creative mission and technical architecture.

The canonical project record remains `development/blueprints/livingProjectBlueprint.json`. This document is its human-readable functional authority and defines the ALIVE-F01–F33 acceptance requirements. The original functional standard remains preserved as source/provenance; it is not a competing policy. The capability ledger is evidence about implementation state, not a source of permission.

### Authority order

1. Hero's direct decisions and exact candidate approvals.
2. `docs/LAMBO_CITY_WORKING_AGREEMENT.md`, `PROJECT_GUARDRAILS.md`, and `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`.
3. This reconciled functional master blueprint, with the North Star as the creative mission reference.
4. `development/blueprints/livingProjectBlueprint.json` as the versioned machine-readable project record; its `functionalStandard` field points here and enumerates ALIVE-F01–F33.
5. `docs/PROJECT_CAPABILITY_LEDGER.md` as the evidence-backed implementation-status record.
6. Department blueprints, contracts, plans, branches, PRs, tests, and deployment descriptions as scoped evidence or proposals—not authority.

If sources conflict, do not silently select a winner. Record both sources, describe the impact, and hold the affected scope for Hero.

## 2. What ALIVE is

Functional ALIVE is three connected layers operating under one owner-governed authority model:

- **ALIVE Development System:** project discovery, department blueprints, dependencies, contracts, task proposals, controlled execution, evidence, owner review, and release discipline.
- **ALIVE Identity / Companion Platform:** guest-first identity, optional account continuity, approved character identity, bounded memory, permissions, and companion behavior.
- **ALIVE in LAMBO CITY:** Guide HERO, the 16 job-based team NPCs, places and access, rooms, radio, events, career/learning paths, and a city that responds to recorded state and events.

These layers must connect without collapsing their boundaries. ALIVE is independent reusable technology; LAMBO CITY is its first proving ground and retains its world, brand, audience, and entertainment IP. A failure or suspension of ALIVE must not disable the core world.

## 3. Roles and authority

- **Hero:** owner and final approver. Only Hero may approve the exact candidate for a protected or production-changing action.
- **Assistant HERO:** Creative Director / ALIVE Observer. Helps protect the vision, observes, interprets, and flags creative or scope conflicts. Observer does not independently authorize implementation or release.
- **ChatGPT:** implementation engineer. Inspects repository evidence, maps tasks to ALIVE-F## IDs and contracts, works on isolated branches, tests, prepares evidence, and reports done / blocked / needs-Hero.
- **ALIVE default authority:** Observer/read-only. Builder work is isolated and evidence-producing. Any higher autonomy is separately scoped and approved; no component can grant itself authority.

No autonomous merge/deploy, paid AI, external spending, token/wallet activation, production change, or rollback is authorized by this blueprint.

## 4. Functional requirements

Every managed task must map to one or more stable requirement IDs. Status must use exactly one of: `runtime-connected`, `code-only`, `partial`, `planned`, `experimental`, `superseded`, `unverified`.

| ID | Requirement | Functional acceptance |
|---|---|---|
| ALIVE-F01 | Complete capability ledger | Branch heads, open PRs, deployments, capabilities, provenance, status, and next action are reconciled; no capability is left without a disposition. |
| ALIVE-F02 | Blueprint discovery in owner console | Authenticated, read-only department/dependency/runtime scan and missing-target report; unauthenticated access denied; discovery cannot create tasks or write source. |
| ALIVE-F03 | Conflict flagging | Conflicting sources are cited side by side and the affected scope stops for Hero; no silent overwrite. |
| ALIVE-F04 | Contract for every managed module | Versioned contracts define ownership, purpose, dependencies, invariants, allowed/forbidden operations, budgets, tests, evidence, autonomy, approvals, and recovery. |
| ALIVE-F05 | External authority enforcement | Permissions are enforced outside generated code; self-authorization and trust-root changes are denied; uncertainty or failed evidence quarantines work. |
| ALIVE-F06 | Enforced autonomy levels | Observer is default; Builder is isolated/evidence-only; any trusted operation is narrow, revocable, audited, budgeted, and proven. |
| ALIVE-F07 | Tamper-evident change history | Each consequential change is reconstructable from its contract, before/after IDs, actor, reason, permission basis, evidence, approval, result, and recovery reference. |
| ALIVE-F08 | Guest-first entry | Visitors enter the 3D world without registration; a guest can create/save a local Companion; account connection is optional. |
| ALIVE-F09 | Optional account and identity sync | Verified, owner-scoped account linking and cross-device restore; takeover and unauthorized access are denied; guest entry remains available. |
| ALIVE-F10 | Persistent identity record | Owner-controlled identity, appearance, preferences, privacy, memory controls, connected environments, and permissions; private by default with inspect/correct/export/restrict/delete controls. |
| ALIVE-F11 | Character candidate approval | Consented references and generated/procedural candidates remain proposals until the person approves; no silent identity substitution. |
| ALIVE-F12 | Companion behavior modes | Owner-directed default, assisted, and explicitly opted-in autonomy; memory is proposed → owner-approved → archived; no unapproved external action or disclosure. |
| ALIVE-F13 | HERO founder identity binding | Bind existing HERO to verified founder identity while separating Guide, performer, host, and real Hero account permissions. |
| ALIVE-F14 | Single world-state truth | Consistent player/NPC/place/room/radio/event/access/system state, with leave/return continuity and no contradictory gated access. |
| ALIVE-F15 | Event nervous system | Meaningful actions emit traceable events; state and NPC/place reactions derive from those events rather than isolated hard-wired behavior. |
| ALIVE-F16 | Bounded memory | Session, player, NPC/place, and business memory are separated and permissioned; important facts carry source and date; no invented private knowledge. |
| ALIVE-F17 | Guide HERO alive | State-aware greetings and one-step guidance across approved learning/career paths; Guide HERO never claims to be real Hero or promises money. |
| ALIVE-F18 | Sixteen team NPCs with jobs | Sixteen identifiable job-based NPCs react to events and player state; stage anchors and staffed posts keep the city active without repetitive dialogue. |
| ALIVE-F19 | Character quality gate | Principal/social/crowd quality tiers preserve approved identity and expression while meeting measured desktop and iPad Safari budgets. |
| ALIVE-F20 | Place registry | One authoritative record per place with access, host, capacity, room, schedule, rules, geometry reference, bounds, entrances, links, collision, and cleanup. |
| ALIVE-F21 | Reusable place-room system | Join in-place or by phone; room follows player until explicit leave; radio priority, roles, safety controls, and instance capacity are consistent. |
| ALIVE-F22 | Server-enforced access tiers | Guest, verified citizen, invited citizen, NPC, moderator, Guide HERO, and real Hero permissions are enforced and every unlock/denial explains why. |
| ALIVE-F23 | Safety before scale | No-violence design and report/block/mute/host/moderation/appeal controls exist before public voice or open invitations scale. |
| ALIVE-F24 | LAMBO CITY RADIO system | Official routes only, source-backed song/artist/credit and play records, clean/explicit flags, and no autoplay tricks or artificial plays. |
| ALIVE-F25 | Reusable events platform | Stage/Jumbotron and Convention Center events support schedule, host, RSVP/attendance, room linkage, and post-event evidence while preserving HERO performance. |
| ALIVE-F26 | Creator/career loop | Identity-linked creator goals, learning paths, tasks, levels, unlocks, and showcases; no marketplace, royalty, or revenue claim without real records. |
| ALIVE-F27 | Owner business report | Plain-English metrics reconcile to dated source records; no invented numbers or unapproved pricing, revenue shares, memberships, or deals. |
| ALIVE-F28 | Complete operator console | Hero can authenticate and approve/deny, pause, inspect why, view reports, and reverse/rollback through tested owner controls. |
| ALIVE-F29 | No-paid proposal pipeline | Owner intent becomes contract-pinned isolated work with tests/evidence and owner review; providers, sandboxes, workers, and deployment adapters require separate authorization. |
| ALIVE-F30 | Reconciliation before integration | Divergent branches are compared file-by-file from named bases; no mass merges or replacement of protected core runtime files. |
| ALIVE-F31 | Candidate evidence pack | Each candidate includes base/head, changed files, player-visible change, visual evidence, tests/device performance, untouched scope, recovery path, and contract/event records. |
| ALIVE-F32 | Release gate | Merge, production, alias, destructive, protected-design, and permission changes require Hero's explicit approval of the exact candidate; READY is not approval. |
| ALIVE-F33 | Performance and device truth | Measured before/after frame, memory, draw-call, and loading evidence; lazy loading and iPad Safari checks; faster-but-uglier is not accepted. |

## 5. Slice sequence

- **Slice 0 — Truth base:** F01–F03; reconcile PR #309 blueprint and functional standard; disposition PRs #299–#308 capability by capability.
- **Slice 1 — ALIVE core record:** F04–F07 and minimum F14/F15.
- **Slice 2 — Identity:** F08–F13.
- **Slice 3 — Guide and team:** F17–F19.
- **Slice 4 — Places and rooms:** F20–F23.
- **Slice 5 — Radio, events, evidence:** F24–F27.
- **Slice 6 — Owner operation:** F28–F33.
- **Slice 7 — Inner city and real Hero gate:** build on proven access, identity, and event foundations.

The visible world and ALIVE control-plane tracks run in parallel, but shared contracts and the ledger prevent one from silently breaking the other.

## 6. Slice 0 decision rules

1. A PR is a proposal, not proof. Branch status and tests do not establish that the capability is connected to the production runtime.
2. Distinguish design documentation, source code, registered runtime, actual Preview behavior, and owner-approved release.
3. Preserve unique work. Do not mass-merge stacked or divergent branches.
4. Map each PR change to ALIVE-F## IDs; mark overlaps and missing dependencies.
5. Keep PRs #299–#308 isolated and unmerged during this reconciliation.
6. Do not call the existing live deployment an owner-approved rollback point.
7. Stop any scope with unresolved source conflict, missing evidence, or protected-world risk.
8. Every Slice 0 artifact is an isolated review candidate. Hero's exact approval is required before merge or any next-slice implementation.

## 7. Evidence standard

A status claim must cite its branch/commit and the type of evidence available. A source file or static test supports code presence only. Runtime-connected requires actual registered execution evidence. Visual/gameplay acceptance requires a real rendered Preview review, including iPad Safari where player-facing. Owner approval is a separate recorded decision.

**Slice 0 exit gate:** Hero receives an accurate ledger, an explicit conflict list, and a capability-by-capability PR disposition with no unclassified work. No implementation beyond Slice 0 is authorized by passing this gate.
