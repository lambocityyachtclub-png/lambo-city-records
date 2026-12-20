# Celebrity Country Club — Runtime and Course-Scale Integration Audit

**Status:** Read-only technical audit; no runtime files changed.  
**Branch:** `integration/celebrity-country-club-golf-lambo-city-2026-12-19`  
**Reviewed:** 2026-12-19  
**Purpose:** Establish the safe runtime integration path and identify scale constraints before committing to island coordinates.

## 1. Runtime loading findings

### Existing LAMBO CITY architecture

The current production `main.js` already uses ordered startup stages:
- Core scene, camera, renderer, input, collision and player start first.
- Optional world systems are dynamically imported in small groups.
- Each imported system is registered in `engine.systems`, initialized against the existing scene/context, then allowed to update through the engine loop.
- `engine.js` calls each registered system's `update(delta, context)` every frame.

The production `main.js` also contains an on-demand destination-loading pattern for Records HQ Floors 3 and 4. It uses a cached promise map to avoid duplicate imports and initialization on repeated activation.

**Implication:** Celebrity Country Club can follow the same native-module approach. The lightweight island silhouette should be a small independent system loaded during ordinary city startup. The detailed resort should be imported only after an explicit destination activation and successful permission check. The full standalone golf page must not be imported into the LAMBO CITY page.

### Required lifecycle contract for the golf destination

The integrated destination should expose explicit lifecycle operations:
- `init(scene, context)`: attach the destination layer once.
- `update(delta, context)`: update only while the destination is active.
- `dispose(scene, context)`: stop local activity, remove event listeners, detach owned objects, and dispose owned geometries/materials/textures.

The city-side loader should:
1. Cache the in-flight import/initialization promise.
2. Check permission before loading private playable content.
3. Register the module only after validation.
4. Initialize it once.
5. Mark the destination ready before allowing arrival.
6. On departure, call its cleanup contract and remove its update registration.
7. Permit a later re-entry without duplicate objects, listeners or GPU resources.

The existing engine does not currently define a universal destination-unload API. Do not pretend that simply removing a group from the scene is sufficient; the integration must explicitly own and release its resources.

## 2. Standalone golf code findings

The standalone course and game are not a single reusable LAMBO CITY module.

Reusable foundations include:
- `course.js`: hole geometry, fairways, greens, hazards, coastal scenery and green terrain sampling.
- `physics.js`: ball creation, launch and simulation, with yard-based shot distances.
- `cart.js`: electric two-seat cart geometry and local movement logic.
- Practice, profile, progress and club-selection modules.

The standalone `src/main.js` owns its own renderer, scene, camera, lighting, DOM controls, UI, animation loop, local storage, scorekeeping, ball state and cart state. Importing that page-level entry point into LAMBO CITY would create a second game runtime and conflicting controls. The integration must instead extract/adapt the reusable gameplay modules and connect them to the existing LAMBO CITY scene, camera, input and context.

## 3. Critical course-scale finding

The standalone golf code explicitly uses **one course unit per yard**. The nine authored hole lengths are:

| Hole | Yardage |
|---|---:|
| The Welcome | 382 |
| Palm Reach | 164 |
| Golden Bend | 518 |
| The Orchard | 405 |
| Island Crown | 344 |
| Windward | 181 |
| Clubhouse Run | 535 |
| The Long Table | 397 |
| Celebrity Finish | 366 |
| **Total** | **3,292** |

The longest individual hole is 535 yards. Each existing `buildCourse(scene, index)` call creates one hole around its own local origin. It does not create a nine-hole routing. Repeating the builder nine times without new placement transforms would overlap the holes.

The current hole builder also includes a large per-hole coastal backdrop, cliff, water plane and vegetation. Those pieces were authored for the standalone scene, not as nine separately tiled pieces in the LAMBO CITY world. They must be redesigned or shared when building the integrated island.

### Why this matters

The LAMBO CITY coordinate map is compact: major city landmarks and the waterfront are measured in tens to low hundreds of world units. A golf course authored at one world unit per yard is therefore not automatically compatible with the city scale.

Do not place the island or generate a nine-hole route until the team chooses and tests a consistent scale strategy. Scaling only the visible terrain while leaving ball physics, cart speed, shot distances, player height and collision in unrelated units would make the golf experience incorrect.

### Measured city-avatar comparison

The production city player is not authored at real-world human scale. Its visible character meshes extend approximately 4.1 city units from shoe bottom to cap top, and its movement speed is 28 city units per second. The standalone golf code, by contrast, treats a 150-yard shot as approximately 150 golf units and a typical fairway as roughly 30–40 units wide.

This means there is no safe assumption that one golf unit can simply equal one city unit. A direct 1:1 import would make a golf hole hundreds of city units long. A simple small multiplier would also make the fairway, ball, avatar and cart inconsistent unless all gameplay and camera systems use that same conversion.

**Scale decision still open:** evaluate a consistent destination-local scale, including the golfer/avatar, cart, collision, camera follow, movement, ball trajectory, terrain and displayed yardage. Do not change the production city avatar or its global movement settings to make the golf code fit.

## 4. Recommended integration approach

Build a dedicated LAMBO CITY golf adapter with a clearly defined conversion boundary between:
- **Golf simulation units:** yards, seconds and yards-per-second, as used by the existing ball physics.
- **LAMBO CITY world units:** the scale used by the city, player, camera, vehicle and collision systems.

The adapter must convert positions, velocities, distances, cart movement and terrain queries consistently. The ball's yardage readouts and club carry values must remain accurate. The player's apparent scale, golf-cart dimensions, camera framing and island footprint must remain visually credible relative to existing LAMBO CITY characters and buildings.

Before selecting a conversion factor, create a small isolated scale test containing:
- One representative fairway segment.
- A tee, green, bunker and water hazard.
- The ball and a club cart.
- A player/avatar reference-height marker from the existing city.
- A camera test using the existing city camera framing.

Test shot carry and roll against the standalone physics at the chosen scale. The test must demonstrate that a nominal 150-yard club carry still travels the correct displayed yardage while the rendered ball, cart, avatar and course proportions look natural.

Only after this scale test passes should the complete nine-hole routing and island boundary be authored.

## 5. Silhouette and detailed destination separation

The approved two-tier approach remains technically compatible with the current runtime:
- The silhouette proxy should use a few low-cost meshes and simple materials. It must not import `course.js`, `physics.js`, cart, practice or UI modules.
- The detailed destination should be dynamically imported only after explicit activation and permission validation.
- The destination should initialize against the existing scene/context rather than creating a second renderer or animation loop.
- The proxy remains in the city while the full destination is unloaded.
- Shared city water, camera, controls and renderer remain owned by LAMBO CITY.

No proxy coordinates are assigned in this audit. The proxy must use the same surveyed island center, orientation and scale as the final destination so the detailed island replaces the distant silhouette without a position jump.

## 6. Spatial and preservation constraints

The current source survey still applies:
- The circular Grand Stage pier ends at approximately Z=-118.
- The stage slab, stage wall, backstage collision, pier, central dock and yacht are protected.
- The current main water mesh is a rendering surface, not a buildable land parcel.
- The current collision system only defines movement on existing connected city surfaces in the waterfront zone. New island terrain and paths need their own walkable-surface and collision implementation.
- The marina-side option must preserve the Lamborghini yacht hull and approach channel.
- The Grand Stage-aligned option must preserve the stage screen, pier, event circulation and city camera sightlines.
- The island remains water-only access. Dock arrival is not authorization to enter.

The nearshore placement comparison must be redone using the selected golf scale and the actual nine-hole routing envelope. The previous spatial documents correctly leave final coordinates unresolved.

## 7. Next engineering gates

1. Build and test a destination-local golf scale adapter with one hole, an island-local golfer/avatar representation, cart, camera and collision. Preserve the production city avatar and movement settings.
2. Create a genuine nine-hole master routing with nine unique tee/green pairs, playable yardages, safety separation, practice facilities, clubhouse, cliff setbacks and separate cart/pedestrian routes.
3. Fit that measured course envelope to at least two nearshore island candidates.
4. Compare crossing distance, yacht clearance, camera reveal, dock approach and protected geometry.
5. Implement the lightweight silhouette proxy at the selected coordinates.
6. Implement the on-demand full destination loader and explicit cleanup lifecycle.
7. Test first load, return, second entry, unauthorized access and iPad Safari frame pacing.
8. Keep all work on this integration branch until the full city-context preview is reviewed. Do not deploy production.

**Implementation status:** This audit confirms the integration path and identifies the scale decision that must be solved before safe coordinate placement. No runtime code, city geometry, player controls, camera, collision, production branch or deployment has been changed.
