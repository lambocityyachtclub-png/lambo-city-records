# ALIVE Water & Beach Experience

**Lifecycle:** Designed — implementation not started  
**Owner direction:** Approved feature concept; no production or deployment authorization  
**Design branch:** `feature/alive-water-beach-experience-design-2026-12-08`  
**Source baseline:** Production deployment `dpl_4PSFdLjrhaRpx4zPfCydHjALAXYS`, commit `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`  
**Scope:** One private beach entrance behind one Convention Center-area property, open-water jet-ski recreation, and a future-expandable water navigation layer.

## 1. Owner-approved experience

LAMBO CITY's public water activity is entered from one designated sandy beach behind one of the properties around the Convention Center.

- The marina docks remain marina scenery and private dock infrastructure. They are not public jet-ski launch points.
- The beach is the only public watercraft entry/exit point in this feature.
- Sand transitions naturally through wet sand and shallow water into deeper ocean.
- Players can launch, accelerate, steer, turn, ride together, race, and create wakes.
- The riding area feels open. There is no abrupt invisible wall, forced teleport, or sudden loss of control at an arbitrary radius.
- Farther offshore, ALIVE uses gradual, diegetic return cues that invite players back toward LAMBO CITY.
- The same navigation layer may later add approved island or destination routes without redesigning the beach or replacing the water renderer.

## 2. Preservation invariants

The implementation must be additive and isolated. Preserve:

- Existing production source and deployment until a separately approved release.
- Existing map geography, Convention Center footprint and runway sightlines, marina, dock structures, yacht, boardwalk, Records HQ, Grand Stage, roads, and approved property geometry.
- Existing camera, player movement, keyboard/joystick input, collision, scene startup order, and staged loading behavior.
- Existing music, HERO performance, Studio, HQ, and other registered experiences.
- Three.js 0.160.0 browser-native ES-module architecture and iPad/mobile Safari support.
- The existing water surface as a protected baseline until a replacement/refinement is validated against it.

Do not move buildings, extend roads across water, turn dock edges into launch ramps, replace the world engine, or import a whole divergent feature branch.

## 3. Verified production-source observations

These observations were read from the source at the production deployment SHA above:

- `cityMap.js` defines world axes as +X east, -X west, +Z inland/north, and -Z ocean/stage. It places the boardwalk road at Z 46 and the Convention Center/Arena District around Z 97.
- The active `conferenceCenterDistrict.js` builds eight low-rise villas outside the boulevard:
  - West parcels: (-68, 78) and (-68, 112), facing west.
  - East parcels: (68, 78) and (68, 112), facing east.
  - North parcels: (-36, 164), (-12, 164), (12, 164), and (36, 164), facing north.
- The Convention Center district's ground footprint is defined in `cityMap.js` as 160 by 134 units centered at (0, 103), with a documented planning envelope from Z 36 to 170.
- The arena is centered at (0, 97), has a 66-by-52-unit footprint, and its main public entrance faces south.
- The active `water.js` creates an 800-by-800 plane at Y 0.3 with a 48-by-48 segment grid. It animates restrained broad waves and adds a lightweight view-angle sheen. This is a visual water surface, not a complete shoreline, watercraft, or navigation implementation.
- `main.js` loads water as a staged module. No jet-ski/watercraft controller was found registered in the production startup sequence or among the initial direct source-path checks. This does not prove that no historical prototype exists; relevant branch and commit search found no jet-ski/watercraft commit matches in the repository at the time of this design.
- The production Vercel deployment record returned at design time identifies the public aliases on the READY deployment built from this SHA. The repository's capability ledger and guardrail documents contain older/conflicting deployment notes; those records must be reconciled before any release decision.

## 4. Beach siting — owner clarification recorded; parcel survey still required

The owner has clarified the intended location in plain language: the beach belongs behind the properties/villas along the **outside street that runs around the Convention Center**—the properties a player passes when walking from the Boardwalk and continuing around the Convention Center's exterior. The beach is on the back side of that property row, creating a private beach discovery behind the buildings. A screenshot is not required to understand this design intent.

The production source confirms the villa locations, but it does not yet establish a surveyed, continuous ocean shoreline behind a particular parcel. The map registry also calls the Arena District coordinates provisional and requires a geometry/collision audit. So the **location concept is now settled; the exact property-side opening, shoreline points, and beach bounds still need to be mapped against the rendered production scene before coding**.

Therefore:

- Treat the exterior-street property row around the Convention Center as the intended beach frontage zone; do not reinterpret this as the marina docks, boardwalk storefronts, or the Convention Center's public arrival plaza.
- Place the beach on the rear/ocean side of the relevant property in that row, with a natural sand-to-water transition.
- Keep the marina docks as scenery/private marina infrastructure; they are not public jet-ski launch points.
- Do not select a parcel from compass labels alone; the map defines +Z as inland and -Z as ocean, and the active scene must be reconciled with that orientation.
- Before placing beach geometry, inspect the rendered production scene and reconcile the ground footprint, terrain, water edge, property walls, rear access, and collision.
- Choose the single approved pedestrian/watercraft access opening along that property row only after confirming a continuous route to the actual water edge without moving buildings or blocking arena circulation and sightlines.
- Record the chosen property ID, world-space shoreline points, beach bounds, waterline elevation, and collision openings in the implementation plan before coding.

**Acceptance condition:** a player can walk around the Convention Center on its outside street, reach the rear side of the intended property, step onto a private sandy beach, and wade/ride into the ocean with no gap, floating slab, building relocation, or dock-based shortcut.

### Follow-up production geometry survey

A deeper read of the production geometry and pedestrian collision source confirms that the beach cannot yet be assigned to one of the eight villas:

- `conferenceCenterDistrict.js` creates a single `arenaDistrictGround` box using the registry's 160-by-134 dimensions centered at (0, 103). Its south edge is Z 36. This is a large district platform, not a surveyed natural shoreline.
- The eight active villas are at (-68,78), (-68,112), (68,78), (68,112), (-36,164), (-12,164), (12,164), and (36,164). Their entries face the boulevard; their balconies face outward. The villa builder registers architectural wall collision, but no beach gate or water access.
- `world.js` creates two existing land plates, each 44-by-35, centered at (-43, 0.4, 27.5) and (43, 0.4, 27.5). These support the Records HQ/stores/boardwalk-side area; they are not proof of a beach behind a villa.
- `water.js` creates a single 800-by-800 plane at Y 0.3. It visually spans beneath multiple districts; it does not describe the true shoreline or establish where land ends.
- `collision.js` defines the current pedestrian-safe waterfront surfaces around the existing left/right land plates, central dock, stage pier, HQ spur, and boardwalk. It has no watercraft launch envelope or beach-to-ocean transition.
- The map registry itself marks the arena district's master-plan coordinates provisional until a full geometry and collision audit. The active renderer does build the district and villas, so the live implementation—not the planning status alone—must be the source of truth for siting.

**Survey conclusion:** the intended zone is the property row along the Convention Center's outside street. The source code provides enough geometry to identify a strong first candidate, but it does not contain a surveyed natural coastline. The recommended parcel and preliminary beach envelope are recorded below; the shoreline remains a design proposal until a running-scene review confirms the water presentation and sightlines.

### Parcel-level siting recommendation

**Recommended first candidate: southwest/west-side villa, `arenaDistrictVilla_0`.**

- Villa center: **X = -68, Z = 78**; footprint approximately X -74 to -62 and Z 73 to 83.
- It sits directly outside the west leg of the Convention Center loop, along the exterior street the owner described.
- Its public entry faces east toward the boulevard; its outward balcony/rear side faces west.
- The district ground slab ends at X = -80, leaving approximately **6 world units** between the villa's rear wall and the slab edge.
- The existing 800-by-800 water plane extends beyond that slab edge, so this parcel has the clearest code-defined rear-side route to water without moving the villa, Convention Center, boulevard, or Boardwalk.
- It is the first west-side villa encountered near the southwest corner when approaching from the Boardwalk and following the outside street.

**Proposed pedestrian route:** Boardwalk → west exterior sidewalk → the south end of the recommended villa → around its west/rear side → a private beach threshold. Keep the route outside the villa shell; do not cut a new door through the building or turn the street into a launch ramp. The current villa collision walls remain intact because the route passes around the building's south end.

**Preliminary beach envelope:** use the open-water area immediately beyond the west edge of the district ground, aligned with the rear of this villa. Reserve a narrow access apron in the existing 6-unit rear strip, then create a shaped sand landform beyond X = -80 with a dry-sand shelf, wet-sand band, shallow-water slope, and deeper-water transition. Keep the shoreline length local to this property rather than extending it into a second public beach or a new district. Final polygon vertices and the exact waterline must be set in the implementation plan after the scene-level visual check; the current water plane is a broad visual surface, not a surveyed shoreline.

**Orientation caveat:** the shared map registry labels -Z as the city's primary ocean/stage direction, while this villa's architectural rear faces -X. The existing water plane spans the west side as well, but the source does not prove that the west-side water reads as the intended open ocean in the rendered scene. This is why the west villa is a geometry-backed *candidate*, not a claim that the final coastline has already been visually verified. Do not silently rotate the site to the south side: that would put the beach into the protected south arrival/Boardwalk circulation zone. Preserve the candidate in design, and validate the actual view and water continuity before any runtime work.

**Protection rules for this candidate:** no changes to the villa footprint, road/sidewalk alignment, Convention Center ground slab outside the approved beach cutout design, Boardwalk, dock, HQ, stage, camera, or runway sightlines. Do not add a public launch at any marina dock. The beach remains a single private access point associated with this property.

## 5. ALIVE system boundaries

Keep the experience in separate, testable modules. Exact filenames and registration points are to be decided only after dependency inspection.

### A. Beach access and shoreline
- Build a bounded sandy landform that meets the surveyed land edge and waterline.
- Create dry sand, damp sand, shallow-water transition, and deeper-water transition using coherent material/height cues.
- Preserve the property's building shell and existing walls; add only the approved entrance/path and collision opening.
- The shoreline must not look like a flat tan rectangle or a ramp floating above the water.
- No other property or dock becomes an unapproved public launch.

### B. Ocean rendering
- Keep visual rendering independent from the gameplay riding envelope.
- Evaluate multi-scale wave motion, view-dependent Fresnel response, environment reflections, depth/absorption cues, shoreline foam, and wake interaction.
- Compare candidate reflection paths by measured GPU/frame cost and visual result; do not assume a high-cost full-scene planar reflection is appropriate.
- Avoid neon color overlays and avoid adding extra real-time lights as a shortcut.
- Maintain a baseline/off switch and a safe fallback renderer path.

### C. Watercraft and wakes
- Introduce a jet-ski system only after checking all relevant historical branches and assets for a usable prototype.
- Define acceleration, top speed, steering response, turning radius, pitch/roll, buoyancy, boarding, dismount, and recovery.
- Wake response should follow the craft's speed and turn, remain visually attached to the craft, and fade naturally.
- Multiplayer/group riding and racing must not be assumed complete until synchronized state and collisions are verified.

### D. Water navigation and return guidance
- Keep the visible water mesh size separate from the playable water envelope.
- Start with a generous recreational area and tune distances from actual craft speed and playtesting, not guessed travel-time targets.
- Use soft outer-zone cues such as changing wave character, distant city framing, subtle audio, horizon/navigation hints, or a gentle reduction in outward progress only if needed.
- No abrupt boundary collision, invisible wall, forced teleport, or punitive reset.
- Reserve future destination slots for islands/routes, but do not build islands in this scope.

### E. Access and collision rules
- Beach is the single public entry/exit point for watercraft.
- Marina dock surfaces remain separate and do not become public watercraft launch points.
- Walking access, craft access, waterline transition, and property privacy must be checked together.
- Collision must match visible sand, walls, water access, and craft movement.

## 6. Implementation sequence

1. **Survey:** inspect production rendering, property parcels, terrain/ground, water edge, collision, camera sightlines, and any existing vehicle prototypes. Reconcile conflicting map/blueprint coordinates.
2. **Siting decision:** identify the single eligible property and produce a coordinate drawing/plan. Do not code the beach before this passes review.
3. **Feature contract:** define module interfaces, cleanup/ownership, startup stage, collision IDs, watercraft state, navigation envelope, and fallback behavior.
4. **Beach slice:** implement only the beach landform, property access path, waterline transition, and collision. Verify the marina and all protected locations remain unchanged.
5. **Watercraft slice:** implement one craft and single-player movement first; then wakes and boarding/dismount.
6. **Navigation slice:** add the soft riding envelope and gradual return cues, tuned through actual playtests.
7. **Water visual slice:** evaluate renderer improvements independently, then integrate only the measured, compatible option.
8. **Verification:** run syntax, startup-isolation, collision, geometry bounds, and regression checks. Verify the preview on desktop and real iPad Safari. Check camera, joystick/WASD, stage/runway visibility, HQ, Studio, marina, and startup completion.
9. **Owner review:** provide exact changed files, commit SHA, preview URL, test results, known limitations, and before/after evidence. Production remains unchanged until the owner approves that exact candidate.

## 7. Related branch research and disposition

- `feature/luxury-water-surface-response` has a water module matching the current production water implementation; it does not justify replacing the production file.
- `feature/luxury-waterfront-cohesion` and `release/natural-marina-water-current-main` contain a simpler water implementation and are substantially behind/diverged from the production source. Do not replace current production water with them.
- `feature/lambo-city-visual-engine-foundation` contains an older, divergent visual-engine experiment with opt-in cube-map and throttled planar reflection paths. Treat as research material only; do not merge wholesale.
- `feature/premium-ipad-graphics-profile` contains an adaptive graphics profile experiment. It is not part of the production startup and requires file-level compatibility and device testing before any use.
- No repository commit-search results were returned for “jet ski”, “jetski”, “watercraft”, “personal watercraft”, or “wave runner”. Historical prototypes may still exist in branches or assets and must be checked before building a duplicate.

## 8. ALIVE Water System — long-term living-system charter

The beach and jet-ski experience is the first consumer-facing slice of a larger **ALIVE Water System**. Water is a persistent world system with its own state, rules, visual presentation, and upgrade path—not a one-off effect attached to the beach.

### System ownership

ALIVE owns the water experience as a coordinated set of independent capabilities:

1. **Water world state:** shared definitions for water level, broad wave conditions, local disturbance, and future environmental conditions. Start with a small deterministic state model; do not introduce a costly simulation service.
2. **Ocean and surface presentation:** the renderer turns water state into waves, reflections, depth cues, shoreline response, and surface detail. Rendering can improve without changing gameplay rules.
3. **Shoreline and beach:** land/water transitions, sand response, shallow-water cues, and approved access points.
4. **Watercraft and interaction:** craft movement, buoyancy feel, boarding, dismounting, and recovery.
5. **Disturbance and wakes:** craft-generated wakes and local surface disturbance, designed so future boats or events can use the same interface.
6. **Navigation and boundaries:** the approved riding area, destination routing hooks, and gradual return guidance.
7. **Environmental response:** later capabilities may include wind, changing conditions, rain, tides, lighting response, and ambient audio—but only when they improve the experience at an acceptable browser cost.

These capabilities should communicate through small, documented interfaces. The renderer must not own vehicle physics; a jet ski must not hard-code ocean visual details; navigation must not depend on mesh dimensions; and the beach must not become the owner of the entire water system.

### Progressive upgrade path

ALIVE should be able to improve water in stages while preserving the same system contracts:

- **Stage 1 — believable launch experience:** coherent ocean surface, one convincing beach entrance, shallow-to-deep transition, one responsive jet ski, and a visible wake. This is the initial consumer standard.
- **Stage 2 — richer water behavior:** more layered wave motion, better reflections and depth, shoreline foam, stronger turn/speed-based wakes, and more convincing craft response.
- **Stage 3 — living conditions:** coordinated wind/current/weather cues, changing surface character, environmental audio, and water interaction that responds to world conditions.
- **Stage 4 — shared activities and destinations:** group riding, verified synchronized craft state, races/events, and additional destinations or islands when separately approved.

Stages are a roadmap, not a promise that every capability ships in the first release. Each stage must remain useful on its own and must not require a rewrite of earlier stages.

### Browser-first visual and performance standard

The target is **credible, polished, responsive water in a browser**, not a research-grade ocean simulator. LAMBO CITY can compete through focused quality in its compact world rather than trying to reproduce the scale of a much larger open-world game.

- Prioritize what players actually see: stable wave motion, convincing light/reflection response, believable shoreline transitions, readable wakes, and responsive watercraft.
- Use layered visual techniques where they provide the strongest quality-to-cost result. Measure expensive reflections and simulation before adopting them.
- Keep high-quality visual intent; adapt optional rendering cost to the device rather than redesigning the art direction downward.
- Detect browser/device capabilities and provide a graceful fallback. The experience must not require WebGPU or a high-end desktop GPU to start.
- Verify real frame pacing and interaction on desktop browsers and the owner's iPad Safari before calling a stage ready. Record device, browser, test scene, and observed performance rather than promising an untested frame rate.
- Keep water-system loading staged and isolated so a water failure cannot prevent the rest of LAMBO CITY from starting.

### Upgrade and safety rules

- Give the system a stable module boundary and versioned data contracts. New capabilities should be additive where practical.
- Keep a known-good baseline and a way to disable or fall back from each optional visual/behavioral upgrade.
- Test a candidate against the previous baseline before adopting it. A visual improvement is not an improvement if it breaks startup, movement, camera sightlines, or another district.
- Do not let an automatic or future self-improvement process edit production or promote changes. ALIVE may propose and test upgrades in isolation; human review and explicit owner approval remain required for any release.
- Keep diagnostics lightweight and useful: capability availability, selected quality tier, water-module startup status, and relevant performance observations.
- Do not add paid services, external simulation dependencies, crypto, or token mechanics as part of this water-system roadmap.

**Definition of success:** players experience water as a coherent, responsive part of LAMBO CITY; ALIVE can make it more convincing over time through isolated, testable upgrades; and the rest of the world remains stable throughout those upgrades.

## 9. Explicit exclusions

This feature does not authorize:

- Production deployment, alias changes, or promotion.
- Replacing `water.js`, `engine.js`, `main.js`, or the renderer wholesale.
- Moving the Convention Center, villas, marina, docks, boardwalk, HQ, stage, roads, or camera.
- Public jet-ski access from the marina docks.
- Adding islands, new land districts, or unrelated waterfront redesign.
- Enabling paid AI services, crypto, wallets, tokens, or external paid rendering services.
- Claiming multiplayer races, advanced ocean simulation, or device performance is complete before verification.

## 10. Status

This document records the owner-approved design direction and the source survey performed for the feature. The feature remains **Designed**. No runtime code has been changed, no pull request has been merged, and no deployment has been created by this design step.
