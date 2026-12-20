# LAMBO CITY Private Coastal District — Spatial Survey Map

**Status:** Read-only spatial survey and concept routing. No world geometry changed.
**Branch:** `integration/celebrity-country-club-golf-lambo-city-2026-12-19`
**Base city:** Current `main` source, inspected 2026-12-19.
**Purpose:** Map the proposed private connection among Grand Stage, the Yacht Club Tower, Celebrity Country Club Tower, the Lamborghini yacht and a Torrey Pines-inspired coastal golf estate.

## 1. Survey result at a glance

The existing source establishes a clear stage-to-marina spine and a separate yacht position. It does **not** yet establish two habitable club towers or a complete private entrance behind the stage.

The preferred concept remains:
- A discreet members' entrance at the rear/landward edge of the Grand Stage event environment, subject to confirming the user's intended meaning of "behind."
- Two distinct club destinations: LAMBO CITY Yacht Club Tower and Celebrity Country Club Tower.
- A private pedestrian promenade linking the towers and the marina.
- A dedicated boarding spur/gangway from the existing dock to the Lamborghini yacht.
- A coastal golf estate beyond the club arrival zone, inspired by Torrey Pines.

This is a measured concept map, not an approved construction layout. No new geometry should be placed until the full site, stage orientation, tower identities, water boundary, collisions and course footprint are verified.

## 2. Verified coordinate references from current-main source

World axes in `cityMap.js`: +X east/right, -X west/left, +Z inland/north, -Z ocean/stage.

| Element | Source-backed geometry / location | Notes |
|---|---|---|
| Grand Stage | Center X=0, Z=-74; stage half-width 22, half-depth 9 | Protected landmark |
| Stage support towers | X=-22.8 and X=+22.8; structural truss spans approximately Z=-83.58 to -84.42 | These are stage rigging supports in source, **not confirmed club towers** |
| Circular stage pier | Center X=0, Z=-74; radius 44 | Existing circular promenade and dock connection |
| Stage-to-dock connector | Centered at X=0 on positive-Z side of pier; 14 wide, 12 deep | Existing connector; keep intact |
| Main dock | X=-7..+7; Z=-41..+35; deck centered on X=0 | Existing dock; protected connection |
| Lamborghini yacht | Group origin X=38, Y=-2, Z=-28; Y rotation=30 degrees | Existing yacht; do not move |
| Yacht hull local dimensions | 22 long x 9 wide | Approximate rotated horizontal footprint is X=26.2..49.8 and Z=-37.4..-18.6 |
| Existing Records HQ dock spur | X=5.25..20.10; center Z=13.75; width 2.4 | This is a spur to the Records HQ elevator, **not** the yacht boarding route |
| Marina boardwalk street | Center Z=46; X=-55..55 | Existing pedestrian waterfront street |
| Waterfront land registry | X=-65..65, Z=10..45 | Registry description only; water edge and actual meshes still need complete audit |

The yacht's approximate rotated footprint is calculated from its 22-by-9 hull dimensions and 30-degree rotation. It is an orientation-based bounding estimate, not a collision survey.

## 3. Conceptual route diagram

The following is a relationship diagram. It is intentionally not a coordinate-accurate site plan.

```text
                  PRIVATE COASTAL GOLF ESTATE
             Torrey Pines-inspired nine-hole routing
                    |                    |
          Celebrity Country Club   Clubhouse / practice
                    Tower                |
                    |                    |
          MEMBERS' PROMENADE — PRIVATE DISTRICT
                    |
             Yacht Club Tower
                    |
          Private marina promenade
                    |
       Yacht boarding spur / gangway
                    |
             LAMBORGHINI YACHT

     PRIVATE ARRIVAL / CHECK-IN CONNECTION
                    |
          REAR EDGE OF GRAND STAGE
                    |
                GRAND STAGE
                    |
        Existing circular stage pier
                    |
             Existing main dock
```

Important: the exact route topology and whether the promenade branches from the dock or a separate landward plaza must be determined from the full geometry. The diagram does not imply that the golf course sits on the stage pier.

## 4. Route design proposal

### A. Private entrance behind Grand Stage

- First identify which side the owner means by "behind the stage" from the player's normal viewing orientation.
- Preserve the stage deck, screens, stage support trusses, event circulation, stage pier and camera sightlines.
- Prefer a discreet, controlled pedestrian threshold integrated into an actually available approach, rather than cutting through the stage structure or blocking public event circulation.
- The route should have clear visual wayfinding and no invisible wall or unexplained teleport.

### B. Club tower pair

- Confirm the two exact tower structures visible in the live world and record their object names, positions, footprints, existing uses and access.
- Assign Yacht Club Tower and Celebrity Country Club Tower only after that identity check.
- If the apparent "towers" are only the stage's structural truss supports at X=±22.8, do not convert them into buildings. Instead, propose separate additive club buildings or gateways on surveyed available land.
- Keep the two club identities distinct while allowing both to access the shared private promenade.

### C. Yacht Club Tower to Lamborghini yacht

- The yacht is currently east of the main dock: its origin is X=38, Z=-28, while the main dock occupies X=-7..+7.
- A dedicated east-side boarding spur is therefore a likely solution to test. It must be designed around the yacht's actual rotated hull, safe boarding side, water boundary and existing dock circulation.
- Use a continuous pedestrian gangway with a stable landing/boarding platform, appropriate rails and a clear boarding threshold.
- Keep the existing Records HQ elevator spur separate; it serves a different destination.
- Do not move the yacht or widen/relocate the existing main dock as a shortcut.

### D. Golf estate connection

- The Celebrity Country Club Tower should provide the clear arrival/check-in gateway to the golf estate.
- The nine-hole course should extend into surveyed coastal land beyond the arrival zone, with separate cart and pedestrian circulation.
- The golf route must not cross the yacht boarding spur or block dock circulation.
- Use coastal bluff holes only where safe setbacks, ball boundaries, cart paths and actual land/water geometry allow them.
- If nine holes do not fit, report the measured footprint and recommend a phased course or separately approved expansion rather than compressing the holes into an unrealistic footprint.

## 5. What is confirmed versus unresolved

### Confirmed in current-main source
- Grand Stage center and stage dimensions.
- Two stage-support truss tower positions.
- Circular stage pier and its connector to the main dock.
- Main dock footprint.
- Lamborghini yacht origin, rotation and hull dimensions.
- Existing dock spur to Records HQ elevator.
- Boardwalk street and provisional waterfront land registry.

### Must be surveyed before selecting exact coordinates
- Exact identity and position of the two user-referenced club towers.
- Whether a separate pair of architectural towers already exists in runtime or a new pair is required.
- The intended "behind stage" entrance side and player-facing left/right.
- Full ground meshes, terrain, shoreline and water boundaries around the stage and yacht.
- Existing dock and yacht collision volumes, player paths and safe gangway geometry.
- Available coastal estate footprint and whether nine holes can fit at credible yardages.
- Current camera, player spawn, event circulation and approach sightlines.

## 6. Recommended implementation sequence

1. **Complete the read-only site audit:** inspect the entire stage/pier/dock/yacht region and identify the referenced towers.
2. **Draw a coordinate-backed pedestrian route:** private entrance → club tower pair → promenade → yacht boarding point.
3. **Measure the coastal golf envelope:** map available land, shoreline, setbacks and possible nine-hole routing.
4. **Present one integrated site plan:** include coordinates, route widths, footprints, access points, protected clearances and open questions.
5. **Only after review:** build a separate preview on this integration branch. No production deployment or changes to protected city geometry.

## 7. Preservation rules

- Do not move Grand Stage, its screens, support trusses, circular pier, main dock, yacht, Records HQ, boardwalk or existing waterfront geometry.
- Do not repurpose stage rigging as occupied club towers.
- Do not assume a private entrance or coastal golf parcel is empty.
- Do not route players through water or use invisible barriers as a substitute for a mapped path.
- Keep the standalone golf game intact.
- Keep all work on the isolated integration branch until a specific preview and release are reviewed.


## 8. Full stage-rear and waterfront audit — verified 2026-12-19

This section records the additional read-only source audit. It supersedes any assumption that the area behind the stage is already a golf-ready land parcel.

### A. What physically exists behind the stage

| Asset | Verified source geometry | Spatial meaning |
|---|---|---|
| Stage ground slab | `world.js`: 130 x 55, centered at (0, 0.4, -72); horizontal bounds X=-65..65, Z=-99.5..-44.5; top Y≈0.65 | A finite stage support slab, not a broad coastal estate |
| Circular stage pier | `grandStagePier.js`: center (0,-74), radius 44; deck/promenade at approximately Y=1.08 | Walkable circular pier extends to Z=-118 at its rear edge |
| Stage platform | `world.js`: 44 x 18, center (0,-74) | Protected event structure |
| Stage back wall | `world.js`: center Z=-83.5, 44 wide | Physical rear wall; do not cut through |
| Backstage collision | `collision.js`: center (0,-88), width 50, depth 10; bounds X=-25..25, Z=-93..-83 | Blocks the central rear backstage zone |
| Water | `water.js`: 800 x 800 plane, centered at world origin after rotation, surface Y=0.3 | Water extends well beyond the finite stage/pier structures; it is not buildable land |

**Finding:** the existing rear-side walking surface is the back arc of the circular stage pier, not a nine-hole coastal parcel. At its far rear edge (Z≈-118), the pier ends and the existing water plane continues. A full golf estate behind the stage therefore requires a separately designed landform/peninsula extension or another owner-approved parcel. Do not place holes on the pier, stage slab, marina, or protected arena/villa district.

### B. The two visible stage-side tower structures

The source contains two different structural layers that can look like towers:

- `world.js` creates two vertical stage-side columns at X=-17 and X=+17, centered around Z=-83, each 2.5 x 26 x 2.5.
- `festivalStageArchitecture.js` creates the main overhead truss and tower cross-bracing at X=-22.8 and X=+22.8, with the tower bracing extending vertically from Y≈1.6 to Y≈26.72 near the stage rear.

These are parts of the Grand Stage rigging/architecture. They are not habitable buildings, do not have floors or access, and must not be relabeled or converted into occupied club towers. The background skyline blocks in `world.js` are visual scenery, not verified walkable tower buildings.

**Consequence:** unless the owner is referring to different structures visible in a particular live preview, the Yacht Club Tower and Celebrity Country Club Tower need to be designed as new, separate destinations. Their final footprints cannot be placed until the new landform/site envelope is approved and measured.

### C. Rear access and player movement

- The circular pier gives a real pedestrian route around the back arc of the stage, but the central backstage collision zone and rear wall remain blocked.
- `collision.js` restricts movement in the waterfront zone to declared connected surfaces: the circular pier, main dock, HQ spur, boardwalk and the two shore plates. It does not automatically make newly added ground walkable.
- A new landform, entrance promenade, gangway or club route must have matching movement-surface and obstacle/collision definitions. Visual geometry alone is not sufficient.
- The stage approach, event circulation, camera framing and the existing circular-pier walking surface must remain unchanged.

### D. Existing marina and yacht access

- The two existing shore plates are separate: left X=-65..-21 and right X=21..65, both Z=10..45. They are not a continuous rear-stage golf parcel.
- The main dock is centered on X=0 and occupies X=-7..+7, Z=-41..35.
- The yacht group is at (38,-2,-28), rotated 30 degrees. Its 22 x 9 hull is east of the main dock.
- `dockPath.js` is the narrow spur to the Records HQ elevator at Z=13.75. It is not a yacht access route.
- A dedicated east-side yacht boarding spur remains a viable design direction, but its final landing point must be calculated against the rotated yacht model and existing dock rails, not guessed from the hull's approximate bounding rectangle.

### E. Site decision and next design gate

The most faithful way to realize the owner's Torrey Pines-inspired idea is to treat the rear of Grand Stage as the **arrival gateway** and design a new coastal landform beyond the existing circular pier as a distinct private estate. The new landform can carry the cliffside course, clubhouse and two separate club towers while the existing stage/pier remains the dramatic city-side threshold.

Before any runtime geometry is written, the next site plan must include:
1. A measured tie-in at the rear edge of the existing circular pier (without changing the pier).
2. A proposed peninsula/landform boundary, elevations, cliff edge and water setbacks.
3. Exact, non-overlapping tower and clubhouse footprints.
4. Nine distinct hole centerlines/tee-green coordinates, playable yardages, safety buffers, cart routes and walking routes.
5. A continuous yacht-tower-to-marina-to-yacht route with a verified gangway landing.
6. A collision and walkable-surface plan matching every new path and land parcel.
7. A camera/sightline and iPad performance check.

**Do not fabricate a nine-hole coordinate layout yet.** The current source does not contain a pre-existing nine-hole land footprint. The new peninsula is a design proposal requiring a separate, explicit spatial approval before implementation.


## 9. Wider-world site selection audit — 2026-12-19

### A. Existing outer-world land survey

The current production branch does not expose a second, already-built coastal estate or an unassigned outer-world land parcel suitable for the golf resort.

The current-main source survey confirms:
- `world.js` creates the two existing marina shore plates and the finite stage support slab. It does not create a larger natural coastal terrain system beyond them.
- `cityMap.js` reserves the arena district and villa parcels; these are not available golf land.
- `water.js` creates an 800 × 800 water surface centered on the world origin. This is a water rendering surface, not evidence of available buildable land.
- `collision.js` only grants waterfront movement on its explicitly connected existing surfaces. A new landform would need its own verified walkable and collision support.
- The current production `main.js` does not register a golf estate or an outer coastal district.

The available alternatives in current production are therefore not three existing empty parcels. They are:
1. **Stage-rear peninsula concept:** a new, purpose-designed coastal landform connected to the rear edge of the Grand Stage circular pier. This best preserves the camera reveal and the private-district story, but requires new terrain and a measured tie-in.
2. **Separate outer-world expansion:** a new land parcel elsewhere beyond the current city footprint. This could give the resort more separation, but the current production map does not yet identify a verified land connector or terrain envelope there.
3. **Repurpose existing city land:** rejected. It would consume protected marina, boardwalk, arena, Convention Center or villa space and would compromise the established city plan.

### B. Golf scale and gameplay fit

The standalone golf course currently authors each hole in yards, with individual hole lengths from 164 to 535 yards. Its course builder places one hole around a local origin; it does not yet define a complete nine-hole resort routing in one shared geographic footprint.

That distinction matters: nine playable holes cannot be placed by simply repeating the current hole builder, because the holes would overlap at the same origin. A true LAMBO CITY resort needs a new nine-hole master routing with:
- Nine distinct tee and green locations.
- A continuous, believable course sequence with correct par and yardage.
- Safe separation between adjacent fairways, greens, clubhouse, roads and guest areas.
- Coastal bluff setbacks and out-of-bounds boundaries.
- Separate pedestrian and golf-cart circulation.
- A clubhouse, practice facilities and arrival court placed outside active play.

The current 800 × 800 water rendering footprint is not a golf-site measurement and must not be used as a substitute for a land survey. Before fixing coordinates, the course routing must be laid out at the golf gameplay scale and reconciled with the intended landform size and the existing LAMBO CITY player scale.

### C. Current recommendation

**Preferred design direction: a dedicated coastal estate expansion, with the Grand Stage retained as the cinematic city-side gateway.**

Do not yet lock the estate to the stage-rear peninsula or to a different outer-world location. The source audit has not established a verified alternative land parcel, and the stage-rear option still needs a terrain, route and course-scale study.

The next design deliverable should compare two honest proposals:
- **Option A — Stage-rear coastal estate:** a peninsula/landform beyond the existing circular pier, connected by a controlled private arrival route.
- **Option B — Detached coastal estate:** a separately placed outer-world landform, with a dedicated private road or pedestrian connection from the club arrival district.

Score both against the same criteria: cinematic reveal, ocean/cliff scenery, full nine-hole routing, usable land area, clubhouse/tower placement, private road and cart access, safe yacht access, continuity of movement, and iPad performance.

The private arrival district must keep the brands explicit and separate:
- **LAMBO CITY Yacht Club Tower** — marina-facing, with its own promenade and a verified boarding connection to the Lamborghini yacht.
- **Celebrity Country Club Tower** — the golf-club arrival/check-in gateway, with direct land access to the golf estate.

A yacht ride may be offered as an optional luxury arrival experience; it is not a required route to play golf.

### D. Implementation boundary

This remains a read-only planning phase. No production runtime files, terrain, coordinates, player controls, camera, collision, stage, marina, yacht or protected district geometry have been changed.

The World System documentation in the current repository describes capabilities that are not all present in the current production runtime tree. Do not treat that documentation as proof that an outer district or terrain builder is already active in production. Any future integration must first verify the exact runtime modules and initialization path on the target branch.

**Decision gate:** present the two coordinate-backed estate concepts and recommend one before creating runtime geometry. Do not deploy or modify the live LAMBO CITY world as part of this survey.


## 10. Creative direction update — nearshore private island resort

### User-approved experience direction

The Celebrity Country Club golf destination should be a **nearshore private island**, visually close to the existing LAMBO CITY world. It should not be a distant separate world, and it should not be reachable by an ordinary public road or pedestrian route.

The island should evoke a prestigious coastal golf resort with a Torrey Pines-inspired atmosphere: dramatic ocean-facing cliffs, sculpted coastal landscape, mature planting, a refined clubhouse, and nine genuinely playable holes. This is an aesthetic and environmental reference, not a copy of Torrey Pines' course design.

The short water crossing is part of the identity and arrival ritual:
- Guests depart from a verified LAMBO CITY marina/private embarkation point.
- Guests may travel by boat or jet ski, subject to the intended access rules.
- The island has a dedicated private arrival dock/landing area.
- The crossing should feel exclusive but remain short and convenient, approximately comparable in perceived travel scale to the Records HQ elevator journey rather than a long voyage.
- The island should be visible from suitable LAMBO CITY viewpoints so the destination feels connected to the city.

### Access control concept

**Water access does not equal permission to enter.** The dock/landing is a controlled threshold. A visitor without the required Celebrity Country Club membership, invitation, or other explicitly approved credential may approach the island but must not be able to enter its private grounds.

The access system should eventually verify credentials at the landing/entry point and control the physical gate/arrival transition. Do not treat proximity, arriving on a jet ski, owning a boat, or being able to reach the dock as authorization.

Credential rules, membership tiers, guest invitations, and enforcement implementation remain to be specified. No real identity, payment, blockchain, or paid service should be assumed for the initial build.

### Relationship to the other LAMBO CITY destinations

- **Grand Stage:** remains the cinematic introduction to the private-district experience.
- **LAMBO CITY Yacht Club Tower:** retains its separate marina-facing identity and direct relationship to the Lamborghini yacht.
- **Celebrity Country Club Tower:** becomes the city-side country-club arrival/dispatch landmark, clearly branded and separate from the Yacht Club Tower. It should guide authorized guests toward the correct private departure point.
- **Celebrity Country Club island:** is the actual golf destination, not merely a game portal or remote mini-game. The nine-hole resort, clubhouse, practice facilities, paths, cart circulation and social areas belong physically on the island.
- **LAMBO CITY marina:** remains protected. The final departure point and any new gangway/boarding spur must fit verified geometry without displacing existing docks or yacht access.

The two club identities must remain explicit in all plans and signage: **LAMBO CITY Yacht Club** and **Celebrity Country Club**. Do not shorten the Yacht Club's brand name to "Yacht Club" in formal plans.

### Revised site-selection decision

The next comparison is no longer between a faraway detached estate and a stage-rear peninsula. It is between carefully surveyed **nearshore island placements** that satisfy the user's short-crossing requirement.

Survey at least:
1. A compact island concept near the existing marina, with a protected boat/jet-ski arrival channel and a short controlled crossing.
2. A nearshore island concept visually aligned with the Grand Stage/private entrance reveal, without blocking the stage, marina, yacht, or protected sightlines.

For each, verify actual water distance, usable island land area, nine-hole course fit, cliff edge and fairway safety, arrival dock location, vessel approach/departure clearance, player movement/collision, credential gate placement, camera reveal, and iPad performance.

Do not invent a land bridge or pedestrian connection. The intended island identity depends on water-only access. Do not lock coordinates until the full geometry and route checks are complete.

### Build boundary

This is an approved creative direction for the next design milestone, not approval to alter protected production geometry or deploy. Keep all work isolated on the golf integration branch until the nearshore island site plan is reviewed. The existing LAMBO CITY world, camera, controls, marina, yacht, stage, Convention Center, villas, and Records HQ remain unchanged.
