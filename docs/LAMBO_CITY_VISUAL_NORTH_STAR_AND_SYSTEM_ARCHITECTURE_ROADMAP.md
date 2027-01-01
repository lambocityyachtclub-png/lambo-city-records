# LAMBO CITY — Visual North Star, Modular World Architecture & Delivery Roadmap

**Version:** 1.0  
**Created:** 2027-01-01  
**Owner:** Hero — final creative and release approval  
**Project:** `lambocityyachtclub-png/lambo-city-records`  
**Status:** Isolated owner-review candidate; direction and acceptance framework, not a claim that the target is already built.

## 1. Why this document exists

This document preserves the owner's direction for what finished LAMBO CITY should look and feel like, how the current world progresses toward that destination, and how its major environments and capabilities are organized as independent, reusable systems.

It supplements `docs/LAMBO_CITY_STANDARD_V1.md`. The Standard v1 defines what the first playable release must prove. This document defines the longer-term visual destination and modular architecture that the first release must grow toward.

The central principle is:

**One recognizable city. Many independently developed systems. One shared foundation. A clear visual destination.**

Do not restart or replace the existing city. Protect its approved geography, buildings, waterfront, dock, boardwalk, yacht, Records HQ, Convention Center shell, stage, Jumbotron, HERO, Studio, camera and controls. Improve the existing world additively and prove each change.

## 2. The finished-world destination: the LAMBO CITY visual North Star

LAMBO CITY should ultimately feel like a believable, premium coastal entertainment city with a distinct fashion, music, skate and creator identity. It should be a place a player wants to explore even when no mission is active.

The creative inspiration combines:
- The convincing scale, spatial continuity, street-level detail, exploration and environmental storytelling associated with leading open-world games such as Grand Theft Auto.
- The responsive, expressive skateboarding feel and culture associated with Tony Hawk's Pro Skater.
- The bold fashion, material quality, merchandising, architecture, art direction and cultural energy associated with Pharrell's creative work and Louis Vuitton destinations.
- The personal expression, homes, characters and social routines of life-simulation experiences.
- LAMBO CITY's own waterfront, music, Records identity, HERO, Yacht Club, ALIVE companions and community.

These are quality and mood references, not instructions to copy protected buildings, logos, clothing, characters, maps, interfaces, music, or signature designs. All finished assets and brand expressions must be original to LAMBO CITY.

### 2.1 What "finished" means visually

**A. Believable city and environment**
- Streets, paths, waterfront edges, building entrances and public spaces feel connected and spatially plausible.
- Buildings have convincing scale, structure, depth, material transitions, windows, doors, signage, service areas and believable points of entry.
- The city has a coherent coastal atmosphere, with purposeful day/night and weather choices when supported.
- Water reads as water at the correct scale: shoreline transitions, reflections, waves, foam or wake where appropriate, docks, boats and contact with structures.
- Streets and public areas have layered details: furniture, landscaping, lighting, railings, paving, signs, trash/recycling, utilities and other context-appropriate elements.
- Distant scenery, skyline and transitions avoid obvious empty voids or abrupt asset cutoffs.

**B. Premium architecture and destinations**
- Each building has a recognizable silhouette and a clear purpose.
- Facades, entrances, lobbies, interiors and transitions receive consistent art direction.
- Materials are selected and scaled plausibly: glass, stone, metal, concrete, timber, textiles, water and vegetation.
- Lighting, reflections, shadows and emissive signage support the architecture instead of overwhelming it.
- Retail and hospitality spaces feel curated and functional, not like repeated generic storefronts.
- Flagship destinations can feel spectacular, but the whole city must remain visually coherent.

**C. Fashion and identity**
- Clothing, accessories, hairstyles, footwear, props and character proportions have a deliberate LAMBO CITY design language.
- Characters feel like individuals, not identical copies.
- Fashion moments can appear naturally in the Yacht Club, boardwalk, events, stores and public spaces.
- HERO's approved likeness and signature identity remain consistent.
- The mini-me system supports personal expression without implying that a profile or placeholder is already a fully animated, intelligent 3D companion.

**D. Living world**
- People, vehicles, boats, events, screens, storefronts and environmental activity make the city feel inhabited.
- Crowd behavior, animation, movement and interactions are believable at the distance and level of detail being shown.
- Places communicate what is happening and what a visitor can do.
- The city should not fake activity with nonfunctional controls or claim a building is operational merely because its exterior looks complete.

**E. Gameplay readability**
- Players can understand where they are, where they can go and what is interactive.
- Skateboarding has responsive movement, grounded board contact, convincing trick feedback, clear challenge goals and satisfying completion.
- Camera, controls, collision, ramps and surfaces support play rather than fight it.
- Visual effects enhance feedback without obscuring the world or harming performance.

**F. Presentation quality**
- Screens, Jumbotrons, billboards, displays and media surfaces show correctly framed, appropriately scaled content.
- Sound and visual programming are coordinated, with no accidental competing audio.
- Menus and interaction prompts are legible and visually consistent.
- Desktop and iPad Safari both receive intentional presentation, not merely a desktop layout squeezed onto a tablet.

### 2.2 The quality bar

The target is not "maximum polygons everywhere." It is **convincing visual quality at a stable, usable frame rate**.

Quality should come from good composition, original art direction, appropriate geometry, high-quality materials and textures, efficient lighting, animation, sound and environmental storytelling. Use baked lighting, emissive materials, instancing, level of detail, texture atlases, culling and progressive loading where appropriate.

The existing project uses a browser-based Three.js architecture. Do not change frameworks or introduce heavy infrastructure solely to chase a visual label. Measure each choice on supported devices. The initial performance target in Standard v1 remains the acceptance reference: aim for stable 30 FPS on the agreed supported iPad Safari device, report actual results and bottlenecks, and preserve important world content.

## 3. A practical visual maturity ladder

Use these stages to show where each location is today and what remains before it reaches the North Star. A stage is awarded only with evidence.

| Stage | Name | What it means |
|---|---|---|
| 0 | Inventory | Asset/code/location identified; condition and dependencies recorded. |
| 1 | Recognizable | Correct location, silhouette, scale and visual identity are present. |
| 2 | Art-directed | Materials, lighting, composition, signage and surrounding context meet the approved style. |
| 3 | Believable | Detail, transitions, animation and environmental behavior withstand close exploration. |
| 4 | Functional | The destination's advertised interactions work end-to-end. |
| 5 | Integrated | It connects correctly to player identity, events, audio, world state and other relevant systems. |
| 6 | Optimized and accepted | Desktop/iPad performance, regression, visual review and evidence pass; owner accepts the exact candidate. |

A destination can be visually mature but functionally incomplete. Track visual stage and functional status separately. Never collapse them into one misleading percentage.

## 4. Modular architecture: independent systems, shared city

A system is an independently owned unit of logic, assets, state, interfaces and tests. It should be possible to improve or replace that system without rewriting unrelated systems.

This does not mean every system needs a separate website, repository, server or deployment. Start with clear module boundaries inside the existing browser application. Split services or infrastructure only when scale, security, reliability or team ownership makes that necessary.

### 4.1 Shared platform services

These are common services; individual world systems should consume them rather than create competing versions.

1. **World Runtime and Scene Coordinator** — startup, scene lifecycle, module registration, world loading/unloading and shared render loop.
2. **Player and Input Service** — player state, keyboard/touch input, joystick, camera contract, movement and interaction dispatch.
3. **Spatial and Physics Service** — coordinate conventions, collision layers, surfaces, triggers, movement constraints and physics integration.
4. **Identity and Access Service** — guest/citizen identity, authentication boundary, permissions, ownership and access decisions.
5. **ALIVE Companion Platform** — personal identity, companion profile, approved memory, capability contracts, user controls and adapters into individual worlds.
6. **Asset and Content Registry** — asset identifiers, versions, loading policy, licenses, provenance and reuse.
7. **Audio Session Manager** — one authority for music, radio, TV audio, voice, Studio and event priorities.
8. **Event and Schedule Service** — shared event records, timing, hosts, destinations, status and approved content references.
9. **World State and Persistence Service** — scoped save data, ownership, versioning, recovery and sync boundaries.
10. **Diagnostics and Performance Service** — startup milestones, FPS/frame time, draw calls, resource counts, errors and device profile.
11. **UI and Interaction Service** — consistent prompts, menus, accessibility, input modality and action feedback.
12. **Safety, Moderation and Consent Service** — reporting, blocking, voice permissions, content controls and user consent.

### 4.2 Independent world and destination systems

| System | Owns | Connects through |
|---|---|---|
| Water and Coastal Environment | Ocean surface, shoreline, waves, reflections, water zones, wake and water interactions | Spatial/physics, weather/time, boats, dock, rendering |
| Dock and Boardwalk | Dock layout, boardwalk-specific props, access points and local interactions | World runtime, properties, Yacht, water, events |
| Yacht | Vessel model, boarding, decks, interiors, navigation and onboard activities | Water/physics, player, identity/access, audio, events |
| Building and Interior Framework | Reusable building shell, floors, doors, elevators, portals and interior loading | World runtime, spatial service, access, asset registry |
| Records HQ | HQ-specific spaces, elevators and approved floor functions | Building framework, identity/access, Studio |
| Records Studio | Official Floor 2 Studio, session-specific interactions and production environment | Audio manager, player identity, media/content, persistence |
| Convention Center | Venue configuration, event hall, entrances, backstage, audience flow and event lifecycle | Building framework, event service, Jumbotron, seating, audio |
| Jumbotron and Display Network | Screen surfaces, display layout, playback state, schedules, fallback and content routing | Media registry, event service, TV, audio policy |
| Cabin System | Individual cabin shells/interiors, access, furnishing/customization and local interactions | Building framework, property/access, identity, persistence |
| Property and Store System | Property/store catalog, access, business identity, furnishing and commerce interfaces when approved | Identity/access, persistence, UI, event/media |
| Skateboarding System | Board controller, stance, balance, trick state, ramps, grind surfaces, scoring and challenges | Player/input, physics, animation, activity/progression |
| Character and Crowd System | Character rigs/adapters, animation, locomotion, crowd placement and behavior | Player/world state, animation, ALIVE where permissioned |
| ALIVE Companion Runtime Adapter | In-world presentation and actions for the user's companion | ALIVE platform, character framework, identity/access, UI |
| HERO Character and Guide Behavior | HERO's preserved model, approved appearance, performance and context-triggered guide behavior | Character framework, event, audio, interaction |
| Radio | Audio programming, playlist/stream state, metadata and user controls | Shared editorial records, audio manager, rights/provenance |
| TV | Visual programming, schedule, screen content and fallback | Shared editorial records, Jumbotron/display network |
| Social and Presence | Presence, friend relationships, invitations, voice-room lifecycle and safety | Identity/access, audio manager, moderation, world state |
| Creator and Capture | In-world capture, approved recording/export and creator workflows | Player identity, media registry, consent, storage and external connectors |
| City Block / District Coordinator | Local arrangement of buildings, paths, street furniture and shared neighborhood context | Building framework, world runtime, shared city coordinates |

### 4.3 Physical blocks versus independent systems

A real-estate block may contain multiple buildings and shared public space. Keep the block's physical layout and local coordination together, but do not bury reusable capabilities inside it.

For example:
- The Convention Center block owns its building arrangement, entrances, nearby plaza and local paths.
- The Convention Center system owns venue and event behavior.
- The Jumbotron system owns display behavior and can serve the Grand Stage, Convention Center and other approved screens.
- The Water system owns water behavior and can serve the yacht, dock, shoreline and future districts.
- The Cabin system can power cabins in more than one district.
- ALIVE is a platform-level capability that can appear in the city, not a one-building feature.

This distinction is central to scalability: **place-specific composition belongs to the block; reusable behavior belongs to its system.**

## 5. System contract: how modules work together

Every system must provide a small, documented contract:
- Unique system ID and version.
- What it owns and what it explicitly does not own.
- Required shared services and optional integrations.
- Public events/actions it exposes.
- Data it reads and writes, including ownership and privacy classification.
- Asset and loading requirements.
- Startup, shutdown, failure and fallback behavior.
- Performance budget and supported device expectations.
- Automated tests, manual acceptance path and evidence.
- Migration and rollback/recovery approach.

Systems communicate through documented interfaces and events, not by reaching into each other's private variables or duplicating databases. The World Runtime coordinates lifecycle. Shared services remain the source of truth for cross-world concerns such as identity, audio, events and access.

Do not create a separate database or network service for every module by default. Keep data local to the module's domain while using the existing approved persistence layer and explicit service contracts.

## 6. AI-assisted production model

Use AI to accelerate bounded work, not to create uncontrolled parallel versions.

**Hero — Owner and final authority**
- Sets creative direction, priorities and approvals.
- Approves protected changes and exact production releases.

**ChatGPT — Engineering and integration**
- Audits existing source and runtime evidence.
- Maintains architecture and interfaces.
- Implements bounded changes in isolated branches.
- Runs tests, reviews diffs and records evidence.
- Integrates compatible work without replacing protected systems.

**Muse — ALIVE intelligence and planning collaborator**
- Helps develop companion intelligence, memory, capabilities and user experience.
- Helps organize the shared project knowledge and research platform integrations.
- Can contribute proposals and bounded work through the agreed project interfaces.
- Must not be assumed to have direct access to ChatGPT's internal context or authority. Share versioned documents, issues and exact repository references between tools.

**GitHub — Project source of truth**
- Requirements, architecture, issues, branches, code, reviews, tests and evidence.
- One canonical document per standard; version changes instead of scattering conflicting copies.

**Vercel — Isolated preview and delivery**
- Preview deployments and build evidence.
- Production stays protected until the owner approves the exact release.

Specialist tools may be used for modeling, animation, texturing, audio, video and testing after checking licensing, maintenance, security, browser compatibility, cost and export formats.

### 6.1 Parallel work rules

Parallelize independent modules only after their contracts and dependencies are defined. Each assignment must specify:
- Exact base commit and branch.
- Allowed files and system boundary.
- Protected files and behavior that must not change.
- Acceptance criteria and tests.
- Required evidence.
- Whether the work is documentation, prototype, code-only, Preview-verified or device-accepted.

One integration owner reconciles all contributions. Do not merge branches wholesale simply because they contain useful work. Port exact changes against the verified current baseline and run regression checks.

## 7. Roadmap: from the current world to the North Star

The roadmap is dependency-driven. The phases describe outcomes, not invented completion dates. A phase closes only when its evidence exists.

### Phase 0 — Preserve the vision and map reality
- Keep this document and Standard v1 in the repository.
- Inventory every existing destination, system, code module, asset and interaction.
- Record the exact production baseline and the latest approved Preview candidates.
- Give every capability an evidence-backed status: runtime-connected, code-only, partial, planned, experimental, superseded or unverified.
- Map system ownership, dependencies, duplicates, risks and missing tests.
- Build a visual reference board using original, licensed or properly attributed reference material; separate inspiration from assets permitted for use.

**Exit:** complete, reviewed system registry and baseline evidence.

### Phase 1 — Protect and stabilize the shared foundation
- Confirm the existing world startup, player, camera, controls, collision, interaction and scene lifecycle.
- Define module registration, contracts and failure isolation.
- Improve first meaningful interaction and progressive loading.
- Establish repeatable performance measurements on desktop and iPad Safari.
- Preserve all protected landmarks and approved geography.

**Exit:** reliable world foundation with regression evidence and documented module contracts.

### Phase 2 — Finish the first connected playable experience
- Complete the entry, orientation and exploration path.
- Make one skateboarding activity genuinely satisfying and testable.
- Verify the guest-first ALIVE companion experience and local save/restore; keep cloud sync claims gated on real account testing.
- Complete one entertainment journey through the existing Studio or stage/event path.
- Verify the Jumbotron as an independent display system.
- Preserve and regression-test other existing destinations.
- Improve the visual quality of the actual route a first visitor experiences.

**Exit:** one coherent first-playable journey passes the seven Standard v1 gates.

### Phase 3 — Establish destination systems
- Define and verify the water, dock, yacht, building/interior, cabin, property/store and Convention Center boundaries.
- Complete the Convention Center event lifecycle.
- Make reusable systems work in more than one appropriate location where practical.
- Build interiors and close-up detail to the visual maturity ladder.
- Preserve the existing district layout and expand rather than replace.

**Exit:** priority destinations have documented contracts, visual/functional status and independent regression tests.

### Phase 4 — Build the living entertainment city
- Connect shared editorial records to TV, Radio and Jumbotron.
- Implement independent visual and audio playback, fallback and audio priority.
- Expand events, social discovery, character behavior and creator capture with consent and safety controls.
- Add content and crowd activity only within measured performance budgets.

**Exit:** media and social experiences work together without conflicting state, rights or audio.

### Phase 5 — Raise the city to the full visual North Star
- Upgrade architectural detail, materials, interiors, lighting and environmental storytelling district by district.
- Improve water, shoreline, vegetation, street furniture, vehicles, boats, crowd variety and animation.
- Develop original LAMBO CITY fashion, storefronts, event staging and flagship destinations.
- Refine weather/time-of-day and atmosphere where supported.
- Tune every upgrade against desktop and iPad performance.

**Exit:** owner-reviewed visual acceptance for each priority district, with no hidden performance regression.

### Phase 6 — Scale and operate responsibly
- Add more districts, cabins, properties, activities, creator tools and companion capabilities.
- Introduce external streaming, storage, AI or social integrations only when their service, cost, licensing, privacy and failure modes are understood and approved.
- Establish monitoring, support, content operations, backups, recovery and release procedures.
- Publish the White Paper only from verified current capabilities and clearly labeled roadmap items.

**Exit:** repeatable process for expanding the city without weakening the first release.

## 8. First priority order

The order below balances preservation, dependencies and what a first visitor experiences:

1. **Protected baseline and full-world inventory** — know exactly what exists before modifying it.
2. **Core runtime and performance** — all systems depend on reliable loading, input, camera and rendering.
3. **First-visit route and existing world presentation** — make the current city feel intentional.
4. **ALIVE guest companion foundation** — connect personal identity to the world with honest privacy and capability boundaries.
5. **Skateboarding activity loop** — prove a distinctive, enjoyable gameplay experience.
6. **Jumbotron/display and stage flow** — make the existing entertainment destination visibly work.
7. **Records Studio regression and event journey** — preserve the official Studio and complete one event workflow.
8. **Water, yacht, cabins, properties and district systems** — formalize and improve each reusable destination capability.
9. **TV, Radio, social and creator systems** — build on the shared media, audio, identity and safety services.

This is not a reason to ignore other existing features. It is the order for choosing the next bounded implementation task after the inventory identifies actual blockers.

## 9. Required project artifacts

Maintain these as canonical, versioned project documents:
- `docs/LAMBO_CITY_STANDARD_V1.md` — first-release product and acceptance standard.
- `docs/LAMBO_CITY_VISUAL_NORTH_STAR_AND_SYSTEM_ARCHITECTURE_ROADMAP.md` — finished-world target, module map and staged roadmap (this document).
- A system registry — system ID, owner, paths, status, dependencies, contract version, tests and evidence.
- A visual acceptance ledger — destination, current maturity stage, approved references, next visual gap and device evidence.
- A dependency and integration ledger — shared services, module contracts, cross-system journeys and known conflicts.
- A release evidence pack — exact commit, changed files, CI, Preview, desktop/iPad evidence, performance, security, known limitations and recovery plan.

Update canonical documents in place through reviewed versioned changes. Link related documents rather than maintaining multiple conflicting copies. Keep important decisions in GitHub issues or PRs linked to the relevant document so they survive loss of chat context.

## 10. Definition of success

LAMBO CITY is moving toward its intended destination when:
- The city is recognizable, coherent, beautiful and believable at street level.
- Flagship spaces have original, exceptional architecture and fashion identity.
- The waterfront, buildings, people, media and activities make the world feel inhabited.
- Skateboarding and exploration are fun, not just visually represented.
- The ALIVE companion is useful, personal, transparent and under the user's control.
- Jumbotron, cabins, Convention Center, water and other capabilities can evolve independently without fragmenting the city.
- Systems share identity, audio, events, world state and safety correctly.
- Performance and reliability are measured on real target devices.
- Every claim is supported by evidence, and every production release remains under Hero's authority.

**The destination is a premium, believable, living LAMBO CITY. The method is modular systems, a shared foundation, original art direction, staged visual maturity and evidence-backed delivery. The first playable release is the first milestone on that road—not the ceiling of the vision.**
