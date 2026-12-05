# LAMBO CITY — Master City Blueprint

**Status:** Active scene baseline reconciled against `cityMap.js` and the currently registered runtime modules. This document supersedes older provisional coordinates that conflict with the implemented city.

## Design intent

LAMBO CITY is an original luxury coastal culture and entertainment destination: a believable place for music, fashion, creative work, live events, social discovery, and future creator opportunities. The current game remains a single-player browser experience. Do not make multiplayer, accounts, crypto, payments, or a third-party AI service a prerequisite for the core world.

The active runtime is Three.js 0.160.0 with native JavaScript ES modules. Keep it iPad/Safari-compatible and preserve staged startup, controls, camera, collision, and the existing feature lifecycle.

## Coordinate system

- Three.js world units.
- +X east/right; -X west/left.
- +Z inland/north; -Z ocean/stage.
- Shared coordinates are defined in `cityMap.js`. That file and the active scene modules are authoritative over older planning text.

## Protected active anchors

| Feature | Active location / extent | Rule |
|---|---|---|
| Marina / boardwalk street | X -55 to +55; Z 42–50; center Z 46; width 8 | Preserve; pedestrian-priority; ordinary driving restricted |
| Boardwalk sidewalks | Centerlines Z 39.5 and 52.5 | Preserve continuous pedestrian access |
| Existing north land | Z 10–45 | Preserve |
| Records HQ | Center (28, 22) | Protected private label / executive destination |
| Grand Stage | Center (0, -74); active stage deck 44 × 18 | Protected performance destination; preserve stage footprint, HERO entry/exit, and camera |
| Convention Center / Arena | Center (0, 97); active footprint 66 × 52; south-facing main entrance | Protected cultural destination; do not replace with the older 28 × 24 or (-43, 97) concept |

**Legacy note:** Older blueprint revisions described a smaller Conference Center around (-43, 97). Those coordinates and dimensions are superseded. The active registry is `cityMap.js`; the live scene implementation is `conferenceCenterDistrict.js`.

## Active Arena District envelope

The active `cityMap.js` registry defines:

- District center approximately (0, 96.5), with surveyed planning bounds X -80 to +80 and Z 36 to 170.
- Continuous district ground centered at (0, 103), 160 × 134 units, top Y 0.65.
- Four-sided square boulevard centered at (0, 96.5), outer dimensions 110 × 110, road width 9, sidewalks 3.
- South approach connects to the existing boardwalk street. Do not create a second parallel south street.
- The Convention Center remains the central landmark with its entrance facing south.

The active `conferenceCenterDistrict.js` already builds the arena landmark, arrival plaza, connected boulevard/public realm, landscape, collision boundaries, and eight low-rise villa exteriors on west, north, and east parcels. These are not merely planned parcels. Villa interiors, resident customization, and full property gameplay are still incomplete.

## Active runtime ownership

- `main.js` stages and initializes `world.js`, water, dock, marina, waterfront storefront details, `conferenceCenterDistrict.js`, Convention Center luxury, fashion/runway, stage systems, Records HQ, and Floor 2 Studio systems.
- `heroPerformance.js` uses the existing HERO root and stage-audio clock; keep its performance and exit choreography intact.
- `npc.js` creates HERO through `hero-model.js`; the procedural model is the current fallback/runtime visual.
- `player.js` owns the playable character and movement; `input.js`, `camera.js`, and `collision.js` remain authoritative.
- `conferenceCenterDistrict.js` is the active Arena District scene module. Do not activate an alternative World System or duplicate the district geometry without a reviewed integration.
- The separate World System draft (district factory, terrain/parcel builders, streaming, navigation, vehicle-road controller) is not the same thing as the active `conferenceCenterDistrict.js`. It must be reconciled before registration.

## Creative direction — permanent quality standard

LAMBO CITY is **THE HOUSE OF CULTURE**.

1. **Automotive precision and presence** — confident proportions, purposeful geometry, engineered silhouettes, performance, and cinematic arrival.
2. **Luxury craftsmanship and cultural presentation** — exceptional materials, joinery, tailored finishes, walnut/cognac wood, warm stone, champagne metal, reflective glass, considered signage, hospitality, and product presentation.
3. **Art, imagination, and expressive culture** — original characters, expressive color, collectible identity, and selective moments of playful art.

Pharrell Williams' cross-disciplinary fashion/music/art/architecture direction informs how experiences combine into one cultural moment. Translate the coastal/wave runway inspiration into original LAMBO CITY forms and experiences. References are private creative inspiration only; do not imply partnerships or copy trademarks, monograms, signature artwork, products, or trade dress. The LAMBO CITY checker is original.

**Operating principle:** Luxury is the foundation. Art is the expression. Performance is the engine. ALIVE connects the work under owner control.

## Non-negotiable preservation rules

- Never reset, replace, or rebuild the city to solve a local problem.
- Preserve all approved geometry and positions: Convention Center, runway, Grand Stage, marina, docks, boardwalk, stores, Records HQ, roundabout, camera, and player movement.
- Do not move approved land or buildings to make a new feature fit.
- Keep the Convention Center runway visible from the actual player camera. Check ceilings, slabs, balconies, and rooflines; prefer camera-aware fade/cutaway over moving approved geometry.
- The boardwalk is pedestrian/VIP access, not a public driving lane. Vehicle features must use the verified road network and access rules.
- Avoid black cones, cluttered sidewalk objects, duplicate geometry, excessive real-time lights, and heavy post-processing.
- Keep feature modules additive, testable, and removable. Preserve the current runtime fallback when adding a higher-quality asset.

## Completion gates

The game is not complete merely because files or blueprints exist. Every feature must be registered, initialized, reachable in the actual game, tested, and visually reviewed on desktop and iPad.

1. **World and navigation:** protected landmarks, continuous walkable surfaces, connected roads/sidewalks, accurate collision, and clear sightlines.
2. **Characters and social believability:** approved HERO asset, player appearance, fashion characters, animation, and meaningful NPC interactions.
3. **Signature experiences:** Convention Center fashion/culture events, HERO performance and invitation journey, Yacht Club access, storefront discovery, and Records HQ/Studio.
4. **Creator experiences:** functional music-production workflow, portable projects, creator identity, and future commerce/property surfaces behind separate product boundaries.
5. **Release quality:** automated tests, successful build, browser runtime checks, and physical iPad/Safari review before a new recovery point is accepted.

## Known unfinished items

- The approved HERO reference requires a 4.0-unit high-quality rigged GLB. The repository currently contains a procedural fallback and GLB validation/review tools, but no production HERO GLB asset.
- The active Arena District has villa exteriors; customizable residential interiors and property gameplay remain open.
- Vehicle driving / Grand Prix are not part of the active runtime; `cars.js` and the separate vehicle-road foundation must not be enabled without full integration and tests.
- Studio reliability has improved, but a complete end-to-end iPad microphone/touch/export acceptance run is still required.
- Remaining signature experiences (such as sports, skate, golf, arcade/cinema, and expanded social features) are roadmap items until implemented and verified.
- No crypto, wallet, token, payment, or multiplayer dependency is authorized for the core Phase 1 game.

## Change control

Before every project change, inspect the current production alias, source commit, active runtime registrations, relevant code, branch history, and this blueprint. Never assume `main`, a branch name, or a READY preview is the complete project. Preserve prior work, use an isolated integration branch, run focused regression checks, and record the exact source/deployment SHA. The founder decides when a deployment becomes the new recovery point.
