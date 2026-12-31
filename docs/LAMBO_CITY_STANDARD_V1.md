# LAMBO CITY Standard v1

**Version:** 1.0.0  
**Status:** Isolated owner-review candidate; controlling acceptance specification for Version 1 planning and implementation.  
**Owner:** Hero — final approval  
**Creative Director / ALIVE Observer:** Assistant HERO  
**Implementation Engineer:** ChatGPT  
**Created:** 2026-12-31  
**Repository:** `lambocityyachtclub-png/lambo-city-records`

> The first release is not a miniature attempt to build all of GTA. It is a coherent, believable, enjoyable LAMBO CITY experience in which the existing world, personal identity, entertainment, and media systems work together.

This document converts the owner-approved LAMBO CITY Standard v1 direction into acceptance criteria. It complements—not replaces—the ALIVE Functional Master Blueprint, project guardrails, working agreement, and evidence ledger. It does not authorize production deployment, merging, paid services, external spending, crypto activation, or autonomous action.

## 1. Product promise

LAMBO CITY is a browser-based entertainment world with its own identity: music, fashion, skating, creativity, learning, social discovery, luxury places, and opportunity. It should feel like a place people want to explore and return to.

ALIVE is the reusable intelligence, identity, companion, and operating technology supporting that experience. LAMBO CITY is ALIVE's first proving ground, not a disposable demo. The two are developed together while retaining separate product, data, permission, and company boundaries.

The first release must be fun and understandable before it is large. A smaller connected experience that works is better than a large collection of unfinished features.

## 2. Non-negotiable preservation and authority

1. Preserve the verified current production world as the protected visual/runtime reference. Improve it additively; do not redesign or replace it wholesale.
2. Preserve the existing city geography, waterfront, dock, boardwalk, yacht, Records HQ, current Convention Center shell and district, Grand Stage, Jumbotron, HERO performance, runway, characters, Floor 2 Studio, camera, controls, collisions, and working audio/session behavior unless a separately scoped owner-approved change says otherwise.
3. Build only in isolated branches and Preview environments. A Preview is not production and a READY deployment is not acceptance.
4. No merge, production deployment, alias change, rollback, destructive change, account/security setting, secret, environment variable, billing change, paid AI, token, wallet, or autonomous external action without the required separate authorization.
5. ALIVE defaults to Observer/read-only. Builder work is isolated, bounded, tested, and evidence-producing. No component may grant itself more authority.
6. If sources conflict, preserve both references, register the conflict, and hold the affected scope for Hero. Never silently choose a stale branch or blueprint over current runtime evidence.

## 3. The seven quality gates

Every player-facing feature and system must be assessed against all seven dimensions. A feature is not complete because a file exists or a build passes.

| Gate | Acceptance meaning | Required proof |
|---|---|---|
| Visual | Looks finished, intentional, coherent, and belongs in LAMBO CITY. | Rendered Preview evidence on desktop and supported iPad Safari; approved references and untouched landmarks recorded. |
| Functional | The advertised action works from beginning to end. | Reproducible user journey, expected result, failure/empty state, and regression test where practical. |
| Integrated | Connects to the shared identity, event, world, audio, access, and data systems it depends on. | Dependency map and cross-system test; no duplicate source of truth. |
| Performance | Loads and runs reliably without sacrificing the intended visual quality. | Before/after startup, frame-time/FPS, draw calls, geometry, texture, memory where available, and device evidence. |
| Security | Protects identity, private data, permissions, accounts, and owner authority. | Authentication/authorization tests, negative tests, data-boundary review, and documented limitations. |
| Tested | Claims are backed by evidence on the exact candidate. | Exact commit, CI results, Preview URL, test/device matrix, screenshots or recording, known gaps. |
| Expandable | Can grow without avoidable rewrites or conflicting duplicate systems. | Versioned contracts, stable interfaces, documented dependencies, migration/recovery approach. |

A status must be one of: `runtime-connected`, `code-only`, `partial`, `planned`, `experimental`, `superseded`, or `unverified`. The status must be evidence-backed. Do not describe a planned or code-only feature as live.

## 4. Version 1 experience pillars

### V1-A — A believable living city

**Goal:** The existing world feels like one intentional, navigable place rather than disconnected demonstrations.

Acceptance:
- The current world opens reliably and communicates where the visitor is and what they can do next.
- Navigation, camera, movement, collisions, interaction prompts, entrances, and return paths behave consistently.
- Existing landmarks and approved geography remain present and recognizable.
- Places have clear purposes and usable interactions; decorative buildings are not represented as operational businesses.
- Loading is staged so the visitor reaches a meaningful playable experience promptly, with later content loading without blocking essential controls.
- Visual quality remains intentional across desktop and iPad Safari. Adaptive quality may protect frame rate but must not silently remove important artistic content.
- Known nonfunctional or incomplete elements are labeled honestly.

**Proof:** exact-candidate full-world regression, first-entry journey, landmark/interaction checklist, desktop and iPad Safari recordings, and performance comparison against a captured baseline.

### V1-B — ALIVE identity and personal companion

**Goal:** Every visitor can begin a personal identity experience from the beginning, without making account registration a barrier to entering the city.

Acceptance:
- Guest-first entry remains available.
- A guest can create and keep a local companion/mini-me without registering.
- The person can inspect and control the identity information and appearance they choose to save.
- Account connection is optional and only presented when the verified account and recovery path are ready.
- Verified accounts are owner-scoped; one person cannot read, overwrite, or claim another person's identity.
- Cross-device sync is claimed only after an end-to-end desktop/iPad test.
- Companion memory is transparent and permissioned. Sensitive conversation is not silently made permanent; owner approval controls persistent memory.
- Companion behavior is useful in the world: guidance, identity/profile access, approved actions, and continuity—not merely a decorative avatar.
- HERO's existing identity and approved appearance are preserved. Guide HERO, performer, host, and the real founder account remain distinct identities/permissions.

**Proof:** fresh guest browser journey, local save/restore, identity ownership negative tests, consent/permission tests, account and cross-device tests when enabled, and rendered companion Preview.

### V1-C — Entertainment that works

**Records Studio**
- Preserve the current Floor 2 Studio as the official Records Studio.
- Existing session, audio, Beat Lab, Live Drummer, Vocal Booth, and export behavior must not regress.
- Studio entry, session start, recording, save/restore, and exit are tested end-to-end.
- A second Records Studio must not be created. Any separate dock Creator Studio is a distinct product/place and must not duplicate the official Records Studio.

**Stage and Jumbotron**
- Preserve the current Grand Stage, HERO performance, media, and existing activation behavior.
- Jumbotron content must have a defined source, schedule or event context, fallback state, and safe playback behavior.
- Announcements/promotions must not create unwanted audio overlap or interfere with social conversation, studio, or concert audio.

**Convention Center**
- Preserve the existing shell, district, stage/runway, Jumbotron, and current interactions.
- Establish a reliable event flow: event information, schedule, host, visitor entry, attendance/RSVP where supported, and post-event state.
- Event configurations may support concerts, fashion shows, premieres/screenings, conventions, and technology/culture events.
- Seat selection, seat camera, ticketing, or advanced venue functions are not claimed operational until individually implemented and tested.

**Proof:** one complete Studio workflow, one complete stage/Jumbotron content workflow, and one complete Convention Center event journey on the exact candidate.

### V1-D — LAMBO CITY TV and Radio

**Goal:** Two complementary media networks share editorial intelligence while retaining independent playback.

**Shared media management**
- One canonical content/artist/brand/event record and editorial calendar.
- Each item identifies its media type, source/rights status, schedule, duration where applicable, destination, and fallback.
- Jumbotron, TV, and Radio can consume approved campaign/event records without maintaining conflicting copies.

**LAMBO CITY TV**
- Visual programming for city information, artist/brand features, event announcements, interviews, and entertainment.
- Scheduled playback with a clear idle/fallback playlist when a live source is unavailable.
- Visual programming may continue while Radio audio plays independently.
- Actual 24/7 live broadcasting is not claimed until a reliable streaming/scheduling provider, operational monitoring, rights, and fallback are integrated.

**LAMBO CITY Radio**
- Independent audio channel and playback controls.
- Official music routes and source-backed artist/track/credit information; no artificial plays, autoplay tricks, or unsupported royalty/earnings claims.
- Conversations, concerts, and Studio sessions follow explicit audio-priority rules so two audio sources do not compete.
- Leaving a conversation/room follows the approved room behavior; Radio resumes only according to the shared audio manager's rules and user choice.

**Proof:** schedule/playlist tests, unavailable-source fallback test, TV visual + Radio audio coexistence test, room/concert/Studio audio-priority test, and source/rights metadata check.

### V1-E — Gameplay and social discovery

**Goal:** Give visitors meaningful reasons to explore, meet people, and return.

Version 1 should prove a small, coherent set of activities rather than promise every future game system:
- Skateboarding or a defined skate challenge with understandable controls, feedback, and a finish/reward state.
- Character/profile customization with saved, user-controlled choices.
- Social discovery and meaningful interactions in approved public spaces.
- Events, performances, and creator/learning paths that connect to identity and progression.
- Achievements/unlocks that are transparent and do not imply real-world earnings, property ownership, or financial value.
- Access, voice, invitations, and moderation must respect the approved guest/citizen/invited access model and safety controls.

**Proof:** at least one complete activity loop, save/return test, two-user test for any claimed multiplayer interaction, and moderation/access negative tests before public social scale.

### V1-F — Professional operation and public trust

- ALIVE's development, identity/companion, and in-world layers remain connected but separately permissioned.
- One current evidence ledger tracks capability status, source, exact candidate, dependencies, tests, and next action.
- Conflicts block affected work until resolved by Hero.
- Privacy, data retention, export/correction/deletion capabilities, and account recovery are described accurately.
- Operational monitoring and clear fallback behavior exist for external services.
- No white paper or marketing page describes planned, experimental, or code-only functionality as operational.
- Release candidates have a recovery plan and exact owner approval record.

**Proof:** release evidence pack, security review, privacy/data-flow summary, dependency/service inventory, failure-mode tests, and owner review.

## 5. First playable vertical slice

The first public-facing milestone should prove one connected journey through the existing world:

1. A new visitor opens LAMBO CITY and enters without mandatory signup.
2. The visitor can orient themselves, move, explore, and interact with a small set of clearly functioning destinations.
3. The visitor creates or customizes a guest companion and can save/restore it locally.
4. The visitor experiences one complete entertainment workflow: Studio session OR a scheduled stage/Jumbotron/Convention Center event. The other preserved systems must still pass regression checks.
5. TV visual programming and Radio audio demonstrate independent playback and correct audio priority when their first operational implementation is ready.
6. The visitor completes one defined activity or social discovery loop.
7. The visitor leaves and returns; supported local identity and progress persist.
8. No broken critical path, unauthorized data access, or unhandled audio conflict remains in the tested scope.

The vertical slice is not permission to remove or hide the rest of the existing city. It is a focused acceptance path through the full preserved world.

## 6. Performance and device acceptance

- Capture a repeatable baseline before optimizing; use the same route, device class, browser, and quality settings for comparisons.
- Report startup milestones, time to first meaningful interaction, sustained FPS/frame time, draw calls, triangles, geometry, textures, memory where measurable, and major stalls.
- Initial gameplay target: aim for a stable 30 FPS on the agreed supported iPad Safari test device and a higher-quality desktop profile, while preserving approved visual quality. If the device cannot meet this, report the measured result and bottleneck; do not conceal it by changing the scene or claiming success.
- Prioritize essential world arrival and dock/visitor activity; load nonessential detail progressively.
- Keep real-time lights and expensive reflections within measured budgets; use baked/emissive lighting where visually appropriate.
- No performance improvement is accepted if it breaks camera, movement, collisions, water/world appearance, Studio, HERO performance, or landmark presence.

## 7. Build and integration rules

- Inspect current production source and the capability ledger before selecting a branch or porting code.
- Use the existing Three.js browser-native architecture and module conventions unless a measured, documented need justifies a change.
- Reuse compatible open-source components only after checking maintenance, license, security, bundle/runtime impact, browser support, and fit with the existing architecture.
- Do not introduce a framework or backend merely because it is popular. Avoid duplicate identity, audio, event, world-state, media-scheduling, or account systems.
- Port divergent work file-by-file. Never wholesale-replace protected `main.js`, `engine.js`, `player.js`, city map, Convention Center, camera, controls, or Studio files from an older branch.
- Every task maps to one or more ALIVE-F01–F33 requirements or a clearly named LAMBO CITY Standard v1 criterion.
- Every implementation candidate states what changed, what did not change, dependencies, tests, device evidence, known limitations, and recovery approach.

## 8. Release gates

A candidate may be presented for owner review only when:
- Its base is verified and preserves the complete intended world.
- Changed files and exact commit are listed.
- All required automated checks pass or failures are explicitly explained and accepted as blockers.
- Protected-world regression tests pass.
- Visual/gameplay evidence exists for the changed experience.
- Desktop and iPad Safari results are reported.
- Security, privacy, performance, and external-service dependencies are reviewed.
- No unresolved conflict affects the candidate.
- The candidate has a recovery path and clear known limitations.

A candidate is not released until Hero approves that exact commit and exact production action. This document itself does not authorize a merge or deployment.

## 9. White paper standard

The LAMBO CITY White Paper is a public explanation of the product, not a speculative investment document. It should cover:
- What LAMBO CITY is and why it exists.
- What ALIVE is and how its three layers support the world.
- The guest identity and personal companion model.
- World, entertainment, TV, Radio, and gameplay systems.
- What is operational, partial, experimental, and planned at publication time.
- Identity, privacy, permissions, moderation, and user control.
- Technical approach and service dependencies at a level useful to readers.
- Roadmap, limitations, and how progress is verified.

Do not imply token issuance, investment opportunity, guaranteed returns, royalties, earnings, ownership rights, 24/7 broadcast, multiplayer scale, or AI autonomy unless those capabilities and legal terms actually exist and have been approved. The white paper is drafted after evidence-backed acceptance, not used as a substitute for it.

## 10. Implementation sequence

The tracks run together where dependencies permit, but each uses the same acceptance and evidence rules.

1. **Milestone 1 — Standard and baseline:** publish this controlling specification on an isolated branch; reconcile it with ALIVE-F01–F33 and the current capability ledger; record open conflicts and evidence gaps.
2. **Milestone 2 — Protected playable-world proof:** verify full-world preservation, startup, movement, camera, dock/landmark interactions, and desktop/iPad performance.
3. **Milestone 3 — Guest companion foundation:** connect the existing guest-first mini-me/identity work additively to the current runtime; prove local save/restore and privacy boundaries.
4. **Milestone 4 — Entertainment proof:** verify current Studio and stage/Jumbotron flows; then complete the Convention Center event journey without replacing its shell.
5. **Milestone 5 — TV/Radio foundation:** implement shared editorial records and independent visual/audio playback with fallback and audio-priority behavior.
6. **Milestone 6 — Social/activity loop:** prove one polished activity and safe social discovery path; expand only after the loop works.
7. **Milestone 7 — Public readiness:** complete security, device, performance, operational, privacy, documentation, and owner review; prepare the factual white paper and controlled release candidate.

The sequence is a planning order, not a claim that later systems are already built. The next implementation task must be selected from current source evidence and the dependency ledger, not from branch names alone.

## 11. Current known boundaries

At the time this specification is written, do not assume:
- A permanent full-world development twin exists.
- The guest mini-me preview is integrated into the production runtime.
- Persistent account identity, cross-device sync, or long-term companion memory is production-ready.
- Cars, full residential generation, multiplayer voice at scale, or all planned world systems are operational.
- The Convention Center has a complete event/seat-selection/ticketing workflow.
- LAMBO CITY TV is a true 24/7 broadcast or Radio has a fully licensed, automated broadcast backend.
- Any external streaming, AI, payment, token, or wallet service is authorized or activated.

The capability ledger and exact-candidate evidence supersede this list as implementation status changes.

## 12. Change control

Changes to this standard require a versioned proposal with rationale, affected acceptance criteria, dependencies, and impact on existing work. Hero approves changes to protected creative direction, release authority, identity permissions, data policy, and production scope. The standard may be clarified by evidence, but no implementation branch may silently weaken its requirements.

---

**Version 1 principle:** Make the existing world feel complete, make the companion genuinely useful, make entertainment work, and make every claim provable. Build the scale after the experience earns it.
