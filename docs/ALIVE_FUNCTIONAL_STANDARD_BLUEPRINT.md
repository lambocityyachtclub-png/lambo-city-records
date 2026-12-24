# ALIVE Functional Standard Blueprint for LAMBO CITY

**Status:** Owner-directed implementation blueprint. This document defines what ALIVE must accomplish for LAMBO CITY to function as designed in the project blueprint. It is not a future-vision document and it does not authorize production deployment.

**Prepared:** 2026-12-23, from an outside-perspective inspection of the GitHub account and the information already in the project.

**Audience:** ChatGPT (implementation engineer), assistant HERO (creative director / ALIVE Observer), and Hero (owner, final approval).

---

## 0. Read this first: the problem this blueprint solves

The project already contains the vision. What it does not yet contain is one functional standard that connects everything.

From the outside, ALIVE currently means three connected things in this project, and they must be connected without being mixed up:

1. **ALIVE the living-code / development system** — contracts, project discovery, department blueprints, dependency mapping, proposal queue, controlled executor, owner console, approval gates. Sources: `ALIVE_ARCHITECTURE.md`, `development/`, `alive/contracts/`, `docs/LAMBO_CITY_ALIVE_BLUEPRINT_DISCOVERY.md`.
2. **ALIVE the identity / companion platform** — persistent digital identity, guest-first companion, optional account sync, owner-approved memory, permissions. Sources: `docs/ALIVE_MASTER_PRODUCT_BLUEPRINT.md`, `docs/ALIVE_PERSONAL_IDENTITY_CONTRACT.md`, `docs/ALIVE_GUEST_FIRST_ACCOUNT_SYNC.md`, `alive/identity/`.
3. **ALIVE in the world** — HERO as guide/host/performer, the 16 team NPCs with jobs, places with access and rooms, radio, events, career paths, and a city that reacts instead of playing fixed cards. Sources: `LAMBO_CITY_NORTHSTAR.md`, character/mentor/performance systems, Records HQ Floor 3, Citizen Phone, and Hero's locked decisions recorded in Section 3.

**Functional ALIVE = these three layers operating as one system under Hero's contracts.** If any layer is built alone, LAMBO CITY does not function as designed: the world would have no trustworthy builder, the identity would have nowhere to live, or the city would have accounts but no life.

### The one-sentence standard

> ALIVE must know what LAMBO CITY is, who everybody is, what is true right now, what just changed, what Hero's rules allow, and what happens next — and it must prove every consequential action with evidence Hero can inspect.

### Non-negotiable trust rule (already in the project)

**ALIVE may exercise authority Hero explicitly grants. It may never grant itself additional authority.** No module, NPC, companion, agent, or generated change may expand its own permissions, weaken its contracts, bypass owner approval, expose secrets, spend money, or deploy to production outside authorization.

---

## 1. Source hierarchy: where truth lives

When documents conflict, do not silently choose. Flag the conflict for Hero and follow the more protective rule. Order of authority:

1. **Hero's direct decisions** (Section 3 of this blueprint records the locked ones).
2. `docs/LAMBO_CITY_WORKING_AGREEMENT.md` + `PROJECT_GUARDRAILS.md` + `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md` — how work is done and protected.
3. `LAMBO_CITY_NORTHSTAR.md` — creative vision, priorities, Version 1 definition.
4. `docs/PROJECT_CAPABILITY_LEDGER.md` — evidence of what is implemented, partial, code-only, or missing. **Update it; never contradict it without new evidence.**
5. `ALIVE_ARCHITECTURE.md` + `docs/ALIVE_MASTER_PRODUCT_BLUEPRINT.md` + `LAMBO_CITY_LIVING_CODE_DIRECTION.md` — ALIVE product/architecture direction.
6. Department blueprints and plans (city master blueprint, five-step roadmap, creative direction, guest-first sync, yacht club passport, creator ecosystem, commerce/real-estate/entertainment plans) — scope intent, verified against current source before treated as runtime truth.
7. Branch/PR descriptions — claims to verify, never proof by themselves.

**Truthfulness rule:** every capability is labeled exactly one of: `runtime-connected`, `code-only`, `partial`, `planned`, `experimental`, `superseded`, `unverified`. A successful build, READY preview, or merged PR does not prove visual correctness, gameplay correctness, or owner approval.

---

## 2. Current state evidence (outside inspection, 2026-12-23)

### Repository reality

- Account: `lambocityyachtclub-png`, 3 repositories.
- `lambo-city-records` (public): **355 branches, 141 open PRs.** `main` last changed 2026-12-20 (`6134353`, mandatory working agreement). **Main is not the latest work and is not proof the whole project is present.**
- Latest ALIVE work is PR #309, `alive/living-blueprint-foundation-2026-12-23` → `main` (draft, unmerged, head `9201136`, 2026-12-23 evening, 18 commits / 18 files): a Living Project Blueprint source of truth (`development/blueprints/livingProjectBlueprint.json`) with validated loader, read-only discovery/development-system integration with character/blockchain/crypto/autonomy safeguards, a Living Baseline & Recovery System, and an owner-gated ALIVE Approved Collection design (capture workflows/scripts + initialized index). The machinery and policy exist on the branch; **no approved release has been captured, the collection index is not populated, and nothing is live on main/production.**
- Separate Dec 23 preview chain (all draft/open, preview only, none merged to main or deployed to production): #299 player identity + City Phone + ALIVE 360 Character Studio in full-city preview (15 files); #300 locked-reference HERO character + coastal stage integration on `phase2/hero-character-visual-only-2026-12-23` (7 files, code + image — this branch has moved beyond the reference-image-only commit `5bd77fc`); #301 Yacht Club Coastal Collection 001; #302 Living Fashion World 001; #303 Creator Studio product spec (docs); #304 Creator Studio capability audit (docs); #305 Creator Studio / Music Estate room + character access; #306 first-playable performance diagnostics; #307 first playable world priority; #308 instant city arrival. PR #309 is not stacked on this chain; it targets main directly.
- `lambo-city-alive-control` (private): unchanged since 2026-12-03; owner directions + task queue records only. It is not where current ALIVE development happens.
- **No owner-approved rollback point exists.** The live deployment (`08c4633`) was explicitly rejected as the recovery point. Production aliases must not be moved without Hero approving the exact candidate commit.

### What already exists and must be preserved

Runtime-connected in main (per capability ledger + source inspection): Three.js staged world; city map, marina/dock/boardwalk, yacht; Convention Center district + monumental luxury layer; Grand Stage, stage media/audio, HERO performance, fireworks, security; fashion/runway + premium characters; character system (16 crowd personas); Records HQ floors/elevator/executive/VIP + Career Center; Floor 2 Studio/DAW/MPC/Beat Lab/Live Drummer/Vocal Booth/session/export; ALIVE owner console + owner-authenticated API; Living Contract/development system; department catalog + dependency graph + project discovery; identity domain contract.

Implemented ALIVE foundations: 7 canonical project contracts with autonomy levels and path allowlists; contract validation against real repo paths; controlled executor checks; World Development Runner + Living Contract Engine mapping owner intent to contract-pinned tasks; read-only Project Discovery Service; PostgreSQL storage adapter + migrations (isolated `alive-dev` branch); automated tests for contracts, discovery, executor boundaries, storage.

### Verified gaps ALIVE must close

- Discovery exists but `/api/alive/[action]` exposes no blueprint action and the owner console does not show the full read-only department scan.
- `playerAccounts.js` exists but is not registered/imported in `main.js`; the profile API route it references is absent in main. **Code-only, not a working account system.**
- `alive/identity/identityContract.js` is a domain contract only: no persistent identity storage, account linking, cross-device sync, Companion runtime, or production identity endpoint in main.
- Guest-first Companion, identity API, player profile/auth routes, memory contract, and identity runtime adapter exist on preserved branches (notably `alive/guest-first-companion-current-main`, 132 ahead / 44 behind in the recorded comparison) — **not integrated, not safe to merge wholesale.**
- ALIVE is not a continuously running agent; no model provider is connected; no paid AI, hosted sandbox execution, background automation, or autonomous deployment is enabled. This is by design until Hero authorizes otherwise.
- Mentor system is fixed advice cards; HERO has no realistic GLB/exact face yet; Records HQ Floor 3 clubroom is a local session planner (live mic/invitations/participant communication not active); `cars.js` is not registered (no drivable car); `villaLuxuryDetails` is referenced but absent.
- World System / residential generation, Visual Engine 2.0, and Studio unified-workflow improvements exist on divergent branches requiring file-level reconciliation.

---

## 3. Hero's locked decisions (do not re-litigate)

- **Roles:** Hero = owner/final approval. Assistant HERO (Muse) = creative director / ALIVE Observer / bridge between Hero's real life and LAMBO CITY. ChatGPT = implementation engineer (repo inspection, isolated implementation, testing, evidence, candidate preparation). GitHub = shared table. Evidence + Hero's yes before anything reaches production.
- **World:** LAMBO CITY (HERO is the artist/booking credit, not part of the game title). No violence; pure celebrity lifestyle: music, luxury, fashion, tech, skating, college/frat parties around the convention center, learning, career opportunity. GTA-level ambition with a twist; realistic stylized GLTF/PBR character level buildable in the existing Three.js browser system — no unbuildable mockups.
- **Identity lock:** album HERO = in-game HERO = Hero. Face identical to the locked reference, same smile, clean teeth with natural lines, dreadlocks with blonde tips, bandana; performance outfit (black leather jacket, white shirt, gold chains with round pendant, diamond bracelet, star sneakers); props (mic, red guitar with green stars, red board with lime wheels, PWD lips); separate convention host outfit to be designed with Hero. Characters must look identical to reference images people send.
- **Guide story:** outside performance, HERO is the player's guide and best friend who invited them to LAMBO CITY. Hero is busy and lets a friend crash at his mansion to experience the city and learn (crypto, music production, fashion/clothing design, skate filming for YouTube, unlimited paths).
- **Real Hero gate:** Hero operates his own real HERO account; players reach it only after the level/follow-back gate past the performance interaction. Guide HERO must never be mistaken for, or claim to be, the real Hero.
- **People model:** open guest front door (stage/radio/public areas); verified citizens can speak, save, and invite; invited inner-city access (cabins/properties/HQ). The 16 characters are labeled team NPCs with personalities/jobs/tasks; some always anchor the stage. One reusable place-voice-room system proven first on Records HQ Floor 3: join by place or Citizen Phone, room follows the player after leaving until explicit leave, radio pauses in channel. Capacity by instances/invite waves, not by limiting total accounts.
- **Music model:** LAMBO CITY RADIO is the premiere feature; official Spotify/YouTube embeds and real fan plays only; no autoplay tricks or artificial streaming; playlists roll out later so artists first want radio rotation. "Bounce to the Oz" is the clean record.
- **Independence:** LAMBO CITY is Hero's own platform/audience/leverage. Other platforms are discovery funnels; collaborations selective and non-dependent. ALIVE and LAMBO CITY keep separate company/data/permission boundaries; no crypto/token/wallet requirement for ordinary entertainment; no paid AI by default.
- **Preservation:** do not rebuild what works; connect first, finish second, polish third; protected landmarks/geography/camera/controls/collisions/Studio/HERO performance/iPad-mobile Safari compatibility unless Hero explicitly authorizes a scoped change.

---

## 4. What ALIVE must accomplish — functional requirements

Each requirement is written so ChatGPT can code it and Hero can verify it. `MUST` = required for LAMBO CITY to function as designed. Every requirement names its proof.

### A. Truth and inventory (ALIVE knows the project)

- **ALIVE-F01 — Complete capability ledger.** ALIVE MUST maintain one evidence ledger covering every branch head, open PR, deployment, and capability with disposition (`runtime-connected` / `code-only` / `partial` / `planned` / `experimental` / `superseded` / `unverified`), provenance (branch/commit), and next action. Branch-name inventory alone is not complete; head-SHA/unique-file comparison is required for relevant branches. *Proof: ledger report with counts that match GitHub at report time; zero capabilities without disposition.*
- **ALIVE-F02 — Blueprint discovery in the owner console.** The existing discovery service MUST be exposed read-only through the ALIVE API and owner console: department scan, dependency map, runtime reachability, missing-target report, and Living Project Blueprint load status (PR #309 wires the blueprint into discovery/development system on its branch; the console/API exposure is the remaining functional gap). Discovery never writes source, never creates tasks, and labels results `discovery-draft`. *Proof: owner-authenticated console view; unauthenticated request returns 401; scan output distinguishes evidence from approved direction.*
- **ALIVE-F03 — Conflict flagging.** When blueprint sources conflict (coordinates, scope, status), ALIVE MUST flag the conflict with both sources cited and stop that scope for Hero's decision instead of silently choosing. *Proof: conflict list in ledger; no silent overwrite in diffs.*

### B. Contracts and authority (ALIVE cannot exceed Hero's grant)

- **ALIVE-F04 — Contract for every managed module.** Every department/module ALIVE touches MUST have a versioned contract: stable ID, owner, purpose, dependencies, protected invariants, allowed paths/operations, forbidden operations, resource/performance budgets, quality criteria, required tests/evidence, autonomy level, approval requirements, rollback. The existing 7 canonical contracts are the seed; extend coverage department by department. *Proof: contract registry validates; every allowed path exists in repo; tasks pin contract ID + version.*
- **ALIVE-F05 — Authority enforcement outside generated code.** Permission checks MUST run outside the code being evaluated. Generated code cannot authorize itself, edit its own contract to expand permission, or weaken trust roots. Ambiguous scope, missing evidence, unknown dependencies, or failed tests = reject/quarantine, not bypass. *Proof: negative tests — unauthorized path, protected scope, and permission-expansion attempts are denied with reasons.*
- **ALIVE-F06 — Autonomy levels enforced per module/operation/risk.** Observer (read-only) is default. Builder = isolated branch + evidence only. Trusted/adaptive operation only for narrowly pre-authorized low-risk classes after contracts, budgets, audit, and rollback are proven. Hero can lower/revoke autonomy at any time; emergency stop exists. *Proof: autonomy matrix in console; revocation test.*
- **ALIVE-F07 — Tamper-evident change history.** Every proposed/executed change records module + contract version, before/after identifiers, author/agent, reason, permission basis, tests/evidence, approval record, execution result, rollback reference. *Proof: any past change can be reconstructed from the record alone.*

### C. Identity and companion (people exist in ALIVE, not just in the game)

- **ALIVE-F08 — Guest-first entry.** Visitors enter the 3D world directly; no mandatory account wall. A guest can create/save a local Companion without registering. Account connection is optional and offered in-world. *Proof: fresh browser enters world and saves local companion with no signup.*
- **ALIVE-F09 — Optional account + identity sync.** Email one-time verification + device passkey (password login disabled, per project design). Server derives owner ID from the verified session; client-supplied owner IDs are ignored; identity reads are owner-scoped; writes same-origin and owner-guarded; an identity owned by another account cannot be taken over. Local guest profile can be claimed by the verified account; identity restores on another supported device after sign-in. *Proof: authenticated iPad Safari + desktop end-to-end pass; cross-device restore; takeover attempt denied.*
- **ALIVE-F10 — Persistent identity record.** Stable ALIVE identity separate from any one world: display name/username, approved character form/appearance references, personality/preferences the owner chose, privacy/discoverability settings, memory controls, connected environments + permissions per environment. Private by default; no model-training use by default; owner can inspect, correct, export, restrict, delete supported data. *Proof: identity dashboard shows exactly what is stored and who can see it.*
- **ALIVE-F11 — Character candidate approval.** Appearance references are collected as guided separate views with consent explained in plain language; generated/procedural character is a proposal until the person approves it; never silently substitute another person's model. Realistic or stylized form is the person's choice. *Proof: candidate review/approve flow; unapproved candidate never becomes active identity.*
- **ALIVE-F12 — Companion behavior modes.** Owner-directed (default), assisted, and opt-in autonomous modes. Companion cannot change ownership/permissions, share private memory, or take external action without owner approval. Memory lifecycle is proposed → owner-approved → archived; sensitive conversation is never silently made permanent. *Proof: mode/permission tests; memory approval queue visible to owner.*
- **ALIVE-F13 — HERO founder identity binding.** Bind the existing HERO model/behavior to the verified founder identity without recreating or redesigning HERO. Guide HERO, performance HERO, host HERO, and the real Hero account are separate records with separate permissions. ALIVE connection never bypasses reputation/invitation/access rules or grants players owner privileges. *Proof: authenticated owner binding + runtime registration + authorization tests; Guide HERO cannot perform owner actions.*

### D. World state, events, and memory (the city is one system)

- **ALIVE-F14 — Single world-state truth.** ALIVE MUST maintain current state for: player location/tier/level/room/activity; NPC location/shift/task/availability; place occupancy/host/room status/capacity/instance; radio now-playing/rotation; event schedule/status; per-player door/gate locks; system health (voice, radio, saves, moderation queue). Leaving and returning restores place, progress, room choice, and unlocks. *Proof: leave/return test; two players never shown contradictory gated access.*
- **ALIVE-F15 — Event nervous system.** Meaningful changes emit one clear event other systems can react to, minimum set: `player.entered_place`, `player.left_place`, `citizen.verified`, `citizen.invited`, `invite.accepted`, `room.joined`, `room.left`, `room.host_changed`, `radio.started`, `radio.paused_for_room`, `song.played_official`, `npc.shift_started`, `npc.task_completed`, `npc.greeted_player`, `guide.suggested_path`, `lesson.completed`, `level.reached`, `event.scheduled`, `event.started`, `event.ended`, `reward.earned`, `access.unlocked`, `real_hero_gate.reached`, `report.filed`, `moderation.action_taken`, `approval.requested`, `approval.granted`, `approval.denied`, `build.candidate_ready`, `build.approved`, `build.deployed`. Each event records who/what/where/when, allowing contract, and what changed. *Proof: one player action produces one event, updates state, and an NPC/place reacts from the event — not from hard-wired feature code.*
- **ALIVE-F16 — Bounded memory.** Session, player, NPC/place, and business memory are separate stores with separate permissions. Remember only what serves the player, world, safety, or Hero's business; NPCs never claim private knowledge they were not given; important facts carry source + date. *Proof: Guide HERO's returning-player greeting cites a real completed-path record.*

### E. People in the world (Guide HERO + team NPCs)

- **ALIVE-F17 — Guide HERO alive.** Replace fixed mentor cards with state-aware guidance: greeting by player state (first visit / returning / invited / leveled), mansion-crash story told consistently, one next step at a time in plain English, learning paths (music production, crypto education, fashion/clothing design, skate filming, radio/artist, convention hosting, career), memory of completed paths, outfit by role. Never claims to be real Hero, never promises money, never presents crypto education as guaranteed financial advice. *Proof: first-visit, returning, and completed-path visits produce correct, different guidance.*
- **ALIVE-F18 — Sixteen team NPCs with jobs.** Each of the 16 has name, look reference, personality, job, home base, shift, skills, relationships, dialogue boundaries. Stage anchors rotate so the stage always feels alive; job NPCs staff real posts (stage host, DJ/radio desk, convention welcome, fashion, tech, skate, studio, HQ clubroom, cabin host, career center, welcome/security, content/photographer, merch, events, mentor assistant). NPCs are labeled team/NPC, react to events, vary dialogue by player state/place, and can hand the player to another NPC. Identical repeated lines are a defect. *Proof: 20-minute session — Guide + 3 job NPCs met, one activity completed, city visibly noticed.*
- **ALIVE-F19 — Character quality gate.** Principal characters highest detail, social characters recognizable/expressive, background crowds efficient. Faces identical to approved references; no invented faces. iPad/mobile Safari/desktop performance budgets enforced; quality adapts by measured device capability, never by silently stripping identity. *Proof: representative characters in the running world at target frame budgets on iPad Safari + desktop.*

### F. Places, rooms, and access (the doors of the city)

- **ALIVE-F20 — Place registry.** Every place (stage, convention center, Records HQ floors, cabins, properties/villas, mansion, marina/yacht, skate, DJ, stores, studio) has one record: ID, type, host/owner, access tier, capacity, room ID, schedule, rules, protected-geometry reference. District modules declare bounds, roads, pedestrian links, entrances, water crossings, collision, and cleanup root per the master blueprint contract. *Proof: registry matches current source geometry; no duplicate/conflicting place records.*
- **ALIVE-F21 — One reusable place-room system.** Proven first in Records HQ Floor 3, then copied: join in place or from Citizen Phone; room follows player after leaving the physical place until explicit leave; radio pauses in voice channel; host/co-host/speaker/listener/guest roles; text first, voice behind the same room record; invite/mute/block/report/remove/lock controls before public voice scales; capacity by instances/invite waves. *Proof: join Floor 3 room → walk to stage → keep room in phone → explicit leave → radio rule behaves exactly as promised.*
- **ALIVE-F22 — Access tiers enforced server-side where accounts exist.** Guest (look/listen, public areas) → verified citizen (speak/save/earn/invite within limits) → invited inner citizen (cabins/properties/HQ/special events) → team NPC (labeled, job-limited, no private player data) → human moderator (named, logged powers) → Guide HERO (in-world powers only) → real Hero (Hero's own account, gated). Every unlock/denial logs why. *Proof: each tier sees exactly its doors; ALIVE produces the reason record.*
- **ALIVE-F23 — Safety before scale.** No-violence world design; report/block/mute/host controls/moderator review/appeal path exist before public voice or open invitations scale. Explicit rules for minors, explicit music, crypto education, and brand events before those features open. *Proof: moderation drill — report filed, action taken, log + appeal path verified.*

### G. Music, radio, events, and business evidence

- **ALIVE-F24 — LAMBO CITY RADIO as a system, not a playlist widget.** Rotation record, now-playing state, official player/embed only, clean/explicit flags ("Bounce to the Oz" = clean), song/artist/ISRC/credit data attached, play log with source, DJ place/parties near convention center, playlists later. No autoplay, no artificial streaming, no fake engagement. *Proof: play log report with sources; zero plays counted outside official routes.*
- **ALIVE-F25 — Events as reusable platform.** Grand Stage/Jumbotron and Convention Center run scheduled events (performance, fashion presentation, premiere, exhibition, launch, community event) with RSVP/attendance records, host roles, room linkage, and post-event report. HERO performance timing/music/presentation preserved. *Proof: one scheduled event runs end-to-end with attendance + report.*
- **ALIVE-F26 — Creator/career loop with honest status.** Creator profiles, goals, education paths, HERO host tasks/missions/rewards, and Career Center connect to identity + level + unlocks. The localStorage artist-campaign prototype is not a secure multi-user marketplace/royalty system and must not be described as one. *Proof: completed path → level/unlock → showcase record; no revenue claim without source records.*
- **ALIVE-F27 — Owner business report.** Hero can open one plain-English report: citizens, official radio plays, event attendance, top places/paths/NPCs, invitations, moderation queue, revenue or revenue-ready activity — every number with source and date, no invented metrics. Money records name song/place/event/partner/contract. No price, revenue share, membership offer, or partner deal goes live without Hero's approval. *Proof: report reconciles to underlying event/play/attendance records.*

### H. Owner control (Hero runs the city without reading code)

- **ALIVE-F28 — Operator console complete.** Live city status; approve/deny queue (NPC, place, room, partner, reward, build candidate); pause controls (one NPC/room/place/radio/invitations/whole city); inspect-why for unlocks, NPC lines, moderation actions; plain-English daily/weekly reports; reverse/rollback actions. Owner authentication, enrollment, and session security per existing owner-auth design; first owner account activation completed by Hero personally. *Proof: Hero completes approve, pause, inspect, and reverse drills from the console alone.*
- **ALIVE-F29 — Proposal pipeline without paid AI by default.** Owner intent → contract-pinned task → isolated branch/workspace → tests + evidence → owner review → approval gate. No-paid handoff path preserved; any model provider, sandbox, background worker, or deployment adapter is separately authorized, budget-governed, and verified connected before it is described as available. *Proof: one full proposal cycle in no-paid mode with review record.*

### I. Build and release discipline (how ALIVE grows without breaking LAMBO CITY)

- **ALIVE-F30 — Reconciliation before integration.** Divergent branch capabilities (guest-first Companion/identity, World System, Visual Engine, Studio workflow, stage stairs, Approved Collection stack) are reconciled file-by-file on fresh isolated branches from a named base. Never mass-merge, never replace current `main.js`/`engine.js`/`cityMap.js`/`player.js`/Convention Center wholesale, never build the release on the contaminated `integration/complete-project-reconciliation-2026-12-04` branch. *Proof: per-capability disposition with diff + dependency check + tests.*
- **ALIVE-F31 — Candidate evidence pack.** Every candidate brings: branch + base commit, exact files changed, plain-English player-visible change, screenshots/video where visual, test results incl. performance on target device class, what was NOT touched, rollback path, ALIVE contract/event/record used. *Proof: Hero can approve/reject from the pack without reading code.*
- **ALIVE-F32 — Release gate.** Production deployment, alias changes, merges that change the live product, destructive changes, protected-design changes, and scope/permission expansion require Hero's explicit approval of the exact candidate. Preview READY ≠ approval. A contract-checked publisher, if used, stays disabled by default and disconnected from automatic merge/deploy. *Proof: release record naming exact approved commit; aliases verified after any approved change.*
- **ALIVE-F33 — Performance and device truth.** Measured baselines before optimization; frame time/FPS/draw calls/memory/loading tracked; expensive analysis outside the frame loop; lazy loading; iPad Safari verification for player-facing candidates. Faster-but-uglier is not an improvement. *Proof: before/after measurements on target devices attached to candidate.*

---

## 5. Build sequence (functional order, not future order)

Do not build all requirements at full size at once. Prove the shape in slices; each slice ends at an evidence gate + Hero's yes.

1. **Slice 0 — Truth base.** Finish F01–F03: ledger current to the 355-branch/141-PR reality, discovery in console, conflicts flagged. Reconcile PR #309's Living Project Blueprint with this functional standard (one source of truth, machine-readable where possible) and disposition the #299–#308 preview chain capability by capability. *Gate: Hero sees what exists and the safest next task.*
2. **Slice 1 — ALIVE core record.** F04–F07 + F14/F15 minimum: contracts extended to first departments, authority negative tests, world-state + event spine wired to existing character/mentor/phone systems. *Gate: enter-stage action → event → state → guest-vs-citizen NPC reaction.*
3. **Slice 2 — Identity that functions.** F08–F13 reconciled from preserved branches in isolation: guest-first local companion, optional account sync, identity record, HERO founder binding. *Gate: iPad + desktop authenticated end-to-end + cross-device restore.*
4. **Slice 3 — Guide + team alive.** F17–F19 with Phase 2 character visual proof. *Gate: 20-minute session test.*
5. **Slice 4 — One room, done right.** F20–F23 proven on Records HQ Floor 3 + Citizen Phone. *Gate: join/walk-away/keep/leave/radio test.*
6. **Slice 5 — Radio, events, evidence.** F24–F27. *Gate: owner report reconciles to sources.*
7. **Slice 6 — Owner operation.** F28–F29 drills + F30–F33 discipline across the stack. *Gate: Hero approves/pauses/inspects/reverses from console; one no-paid proposal cycle complete.*
8. **Slice 7 — Inner city + real Hero gate.** Cabins/properties rooms copied from proven system, convention hosting, level/follow-back gate. *Gate: Guide ≠ real Hero proven; gate opens only on recorded qualification.*

Parallel tracks per project direction: Track A visible world (waterfront → storefronts → convention center → stage → billboards) and Track B ALIVE. Neither track may silently break the other; shared contracts and the ledger keep them honest.

---

## 6. Instructions to ChatGPT (implementation engineer)

1. Read in order: `PROJECT_GUARDRAILS.md`, recovery protocol, capability ledger, reconciliation status, North Star, master blueprint, five-step roadmap, creative direction, department catalog, dependency graph, then this blueprint.
2. Inspect before writing. State exact goal, allowed files, protected behavior, validation plan, and base commit for every task.
3. Work only on isolated task branches. Smallest additive change. Preserve unique work across all 355 branches; one branch is never the whole project.
4. Map every task to requirement IDs (ALIVE-F##) and contract IDs. If a task maps to none, stop and flag it.
5. Never enable paid AI, background automation, autonomous merge/deploy, crypto/token/wallet features, or new frameworks (React/TypeScript/bundler) without Hero's explicit scoped approval.
6. Never invent faces, names, credits, splits, access rules, metrics, or implementation status. Label uncertainty.
7. Bring the evidence pack (F31) for every candidate. Report done / blocked / needs-Hero in plain English.
8. Production stays untouched until Hero approves the exact candidate commit.

## 7. Definition of done — functional ALIVE

ALIVE is functionally complete for LAMBO CITY when a guest can enter instantly, meet Guide HERO, verify as a citizen, join a place room from the phone, hear LAMBO CITY RADIO through official routes, complete a learning/career path, level toward invited inner-city access and the real Hero gate — while the 16 team NPCs keep the city alive, every door explains itself, every play/event/unlock is recorded with source, Hero can approve/pause/inspect/reverse from the console, and ChatGPT can improve any department through contracts and evidence without endangering the world Hero already built.

That is the standard. Build to it slice by slice, prove each slice, and let Hero's yes move it forward.
