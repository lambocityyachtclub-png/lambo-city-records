# Celebrity Country Club Golf — LAMBO CITY Integration Blueprint

**Status:** Phase 1 architecture and spatial feasibility record. No runtime integration implemented.
**Branch:** `integration/celebrity-country-club-golf-lambo-city-2026-12-19`
**Base:** Current `main` at branch creation.
**Owner direction:** Preserve the standalone nine-hole golf experience and develop a genuine golf destination inside LAMBO CITY.
**Authorization boundary:** This branch is for isolated planning and future additive integration. It does not authorize changes to production or protected city runtime behavior.

## 1. Goal

Make Celebrity Country Club a discoverable, physical destination inside LAMBO CITY. Players should be able to arrive at a golf clubhouse, socialize, and enter a playable nine-hole experience that reuses the proven golf rules and mechanics.

The standalone golf game remains an independent product and development harness. It must continue to work without LAMBO CITY, ALIVE, login, or cross-world services.

## 2. Verified source facts

### LAMBO CITY current-main runtime

- The world is a browser-native Three.js 0.160.0 modular runtime. `main.js` registers systems and loads optional modules in staged groups; `engine.js` initializes and updates registered systems.
- `cityMap.js` is the shared coordinate registry. Its documented axes are +X east/right, -X west/left, +Z inland/north, and -Z ocean/stage.
- The map currently defines marina/boardwalk, Records HQ, Grand Stage, Convention Center/Arena District and provisional villa parcels.
- The arena district has bounds x=-80..80 and z=36..170, with a 160-by-134 ground footprint. Its boulevard, arena and villa parcels have explicit constraints.
- Protected landmarks include Records HQ, Grand Stage, marina boardwalk and central dock approach.
- `conferenceCenterDistrict.js` consumes the map registry. Its implementation and camera/approach sightlines are protected.
- The world runtime already has staged loading and shared context. A future golf system should be an optional module and must not delay core player/camera/input startup.

### Standalone golf branch

Source reviewed on `feature/celebrity-country-club-golf-standalone-2026-12-18`:

- `src/course.js` exports nine hole definitions and `buildCourse(scene,index)`.
- Each hole is currently built at a local origin using one world unit per yard. The nine definitions are sequential gameplay states, not nine already-positioned, geographically distinct parcels in one combined map.
- Individual hole lengths range from 164 to 535 yards. Hole geometry includes a fairway ribbon, green, tee, hazards, trees, a cart-path ribbon, a clubhouse façade and coastal bluff scenery.
- The course builder creates the hole group and adds it to the supplied scene. The active game builds/loads one hole at a time; the nine holes share local coordinate space.
- `src/main.js` owns the standalone scene, camera, renderer, ball, shot state, UI, scorekeeping and game loop. It is not currently an engine-agnostic gameplay module.
- The standalone game also has separate practice, physics, profile, progress and cart modules. Some state is stored locally in browser storage.
- The identity/avatar document defines a future shared contract, not a live cross-world account or avatar integration.

## 3. Critical integration finding

**The nine holes cannot be copied into the city as nine independent calls to the current course builder.** They would overlap because each hole is authored around the same local origin, and the builder also creates its own clubhouse and coastal-edge scenery for each active hole.

The correct approach is to separate reusable golf gameplay from the standalone presentation and then author a dedicated nine-hole spatial master plan for the LAMBO CITY district.

Do not treat the existing standalone hole coordinate values as city coordinates. Do not place the golf district by visual guesswork.

## 4. Proposed destination structure

The future district should contain:

1. A signature Celebrity Country Club arrival and clubhouse.
2. Starter / first-tee arrival and player gathering space.
3. Nine separately located golf holes with tees, fairways, greens, hazards and safe boundaries.
4. Connected cart paths and walking routes with sensible crossing and access rules.
5. Practice areas and warm-up putting green where the surveyed footprint permits.
6. Maintenance/service access that does not conflict with player routes.
7. A social/event area for tournaments and club gatherings.

The clubhouse should be the recognizable destination anchor. The nine-hole course should be laid out around the actual available site, not forced into the existing arena district.

## 5. Spatial feasibility and protected constraints

No golf parcel has been approved yet.

Before assigning coordinates, the next survey must:
- Inspect the complete current city geometry and map registry, not only the arena district.
- Inventory actual ground meshes, water boundaries, roads, sidewalks, buildings, collisions, camera limits, player spawn and existing movement routes.
- Inspect preserved branches and blueprints for any prior approved golf/expansion land intent.
- Establish a proposed district envelope and a nine-hole routing diagram with measurable yardage and safe clearances.
- Check whether the full course belongs on currently available land or needs a separately approved expansion parcel.

Must preserve:
- Existing city geography, land and water boundaries.
- Records HQ, Grand Stage, marina, boardwalk, yacht and central dock approach.
- Convention Center/Arena footprint, arrival plaza, boulevard, villa parcel intent and all runway/camera sightlines.
- Existing player spawn, camera, controls, collision and navigation.
- Existing world loading sequence and performance budgets.

If a full nine-hole footprint cannot fit without changing protected geography, stop and present alternatives rather than shrinking holes, overwriting buildings, or moving landmarks.

## 6. Runtime integration architecture

Recommended future architecture, subject to dependency review:

- `cityMap.js`: Add a golf-district registry entry only after spatial approval.
- `celebrityCountryClubDistrict.js`: New additive world module responsible for clubhouse, course environment, paths, props and district collision declarations.
- `golfRuntimeAdapter.js`: New boundary adapter translating LAMBO CITY player/world context into the golf gameplay API.
- Golf gameplay core: Extract rules, club/shot calculations, ball simulation, hole state and scoring from the standalone UI/scene controller into engine-independent modules. Keep standalone UI and rendering as one client of that core.
- LAMBO CITY presentation: Use existing city scene, camera, input and player systems. Do not create a second WebGL renderer or competing animation loop inside the city.
- Optional identity adapter: Read shared identity/avatar information only when a real compatible provider is available. Guest play must remain possible.
- Cart system: Reuse golf cart handling logic only after input, collision, surface and camera ownership are adapted to LAMBO CITY. Avoid two systems reading the same keys or moving the player simultaneously.

Do not directly import the standalone `src/main.js` into the city. It creates its own renderer, camera, scene, DOM UI and frame loop.

## 7. Data and coordinate model

- Keep the standalone golf gameplay unit convention (one world unit = one yard) internal to golf simulation.
- Define a documented transform from local golf coordinates to district/world coordinates.
- Keep each hole's tee, green, hazards, landing corridor, playable bounds, cart paths and walk paths in a course-layout data model.
- Define course routing as nine distinct hole transforms and connections. Each hole should have a tee-to-green playable length consistent with its scorecard.
- Separate visual terrain from gameplay boundaries so scenery cannot silently change hazard or out-of-bounds behavior.
- The district map should declare ground, water edge, roads, pedestrian links, service routes, parcels and collision together, consistent with the existing map expansion rules.

## 8. Delivery phases

### Phase 1 — Read-only survey and design
Inventory current world geometry, protected areas, relevant branches, golf source modules, and available land. Produce a coordinate-backed district proposal and dependency map. No runtime source changes.

### Phase 2 — Gameplay-core separation
Create a focused extraction plan and tests for the reusable gameplay core. Keep the standalone game working. No city integration until standalone parity is demonstrated.

### Phase 3 — District shell
On this integration branch, add the approved map entry and new district module. Build only the clubhouse and non-destructive district shell after the footprint is approved.

### Phase 4 — Nine-hole course layout
Implement nine spatially distinct holes using the existing course data and mechanics. Verify yardages, routing, hazards, collision, cart/walking access and device performance.

### Phase 5 — Player and social integration
Connect player/avatar adapters, carts, social entry, club events and membership presentation only after the underlying identity and permissions services are verified. Never trust client-only membership flags for restricted access.

## 9. Validation and release gates

For each phase:
- Run syntax, unit/calibration and dependency checks.
- Compare full diffs against the base branch and verify out-of-scope files are unchanged.
- Build a preview from the integration branch only.
- Verify the city and nearby protected areas in the actual browser.
- Test desktop and iPad Safari gameplay, camera, controls, collision, loading and performance.
- Keep production aliases untouched until the exact integrated commit has passed checks and the owner approves that exact release.

## 10. Current non-goals

This blueprint does not implement or authorize:
- Any production deployment or alias change.
- Changes to current city geography, arena, Convention Center, Records HQ, Grand Stage, marina or boardwalk.
- A new account provider, ALIVE backend, payments, membership enforcement or crypto.
- A replacement of the standalone game or its existing nine-hole gameplay.
- An invented golf-course location or unverified claim that nine holes fit within current available land.

## 11. Additional branch and property-inventory findings

A related preserved branch, `feature/lambo-city-creative-district-blueprint-2026-12-06`, contains a founder-approved creative-district blueprint and a source-based property inventory. Those documents were reviewed as planning evidence.

They record that:
- Current-main source instantiates eight low-rise villa buildings on the Arena District outer parcels. These are occupied runtime assets, not verified empty golf land.
- The three confirmed boardwalk storefronts have distinct identities, and Club Vista is private. They should not be assumed available for golf facilities.
- The Convention Center, Records HQ, stage, boardwalk and waterfront are all active/protected destinations.
- Separate public cabins, arcade, cinema and film/fashion studios are not verified as current-main runtime assets.
- The arena district coordinates and villa parcels are provisional and must not be reused as an approved golf site.

A comparison of `feature/arena-district-full-upgrade` against current `main` showed it is 7 commits ahead and 98 behind, with changes concentrated in `conferenceCenterDistrict.js` and `characterSystem.js`. It is not a clean golf-site source and must not be merged wholesale or used to replace current-main geometry.

**Result:** no suitable, owner-approved golf footprint has yet been established. The current evidence argues against assuming the arena's villa parcels, waterfront properties, or protected central districts are available. The next spatial survey must inspect the broader world source and preserved planning branches before any location recommendation is made.

## 12. Luxury destination identity and sponsor-ready design direction

The owner's creative direction is to treat Celebrity Country Club as a prestigious sporting institution within one connected luxury LAMBO CITY lifestyle destination. Golf should complement—not compete with—the Yacht Club, Records HQ, Convention Center, Grand Stage and waterfront.

### Destination relationship

- **LAMBO CITY Yacht Club:** waterfront prestige, yachts, private docks, marina arrivals and private dock gatherings.
- **Celebrity Country Club:** golf, sportsmanship, practice, competition, hospitality and club events.
- **LAMBO CITY Records:** artists, music, entertainment and culture.
- **Convention Center / Grand Stage:** major events, exhibitions, launches, ceremonies and celebrations.
- **ALIVE:** the underlying technology layer where appropriate, without making ALIVE branding dominate the physical club experience.

Each destination should retain its own visual identity while sharing a consistent standard of luxury, detail, hospitality and world-building. The golf club should feel like a natural part of the same city and lifestyle.

### Visual and hospitality direction

- Southern California coastal country-club atmosphere, with refined landscaping, palms, premium materials, carefully controlled lighting and views that respond to the surveyed site.
- A signature clubhouse and arrival sequence that feel prestigious without overwhelming the golf course.
- A focused first release: arrival, starter/check-in, pro-shop presentation, lounge/terrace, practice warm-up where space permits, and the playable nine-hole route.
- The Yacht Club and golf club can share the broader city's event calendar and social identity, while retaining separate venues and activities.
- Preserve a premium visual balance: no cluttered sponsor walls, excessive logos, or arcade-like advertising.

### Sponsor-ready architecture—not assumed partnerships

The owner cited Rolex and State Farm as examples of the caliber of established sponsors associated with prestigious sports and golf. These are creative references only; no partnership, endorsement, permission, or sponsorship relationship is claimed.

Design the experience so future approved sponsors can be incorporated cleanly:
- Reserved, appropriately scaled sponsor placements at tournament scoreboards, tee signage, event hospitality and selected clubhouse displays.
- Sponsor placements should be configurable and removable without rebuilding course geometry.
- Use official logos, brand assets, product claims and sponsor names in public-facing production only with the relevant authorization.
- Keep the club's own identity primary. Sponsors should elevate the event and player experience, not make the destination feel like an advertising environment.
- Do not promise sponsorship revenue, paid activations, or real-world partnerships before agreements exist.

### Event concepts for a later phase

Potential future formats include invitation tournaments, celebrity/amateur events, club championships, charity or community events where appropriate, and golf-to-Yacht-Club social evenings. These are experience concepts, not currently implemented features or confirmed event commitments.

### Implementation consequence

This direction informs the art brief, clubhouse program, district signage system and future event/sponsor configuration. It does **not** change the spatial safety gate: first complete the read-only world survey and establish a genuinely available footprint. No protected land, production geography or existing destination is to be moved to make room.
