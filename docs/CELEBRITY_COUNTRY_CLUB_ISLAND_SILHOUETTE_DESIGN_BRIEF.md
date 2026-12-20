# Celebrity Country Club — Nearshore Island Silhouette Design Brief

**Status:** Approved creative direction; spatial study only.  
**Branch:** `integration/celebrity-country-club-golf-lambo-city-2026-12-19`  
**Purpose:** Make the island's distant silhouette a signature LAMBO CITY waterfront view while preserving the existing city.

## 1. Core visual idea

Celebrity Country Club should be recognizable from LAMBO CITY before a guest boards a boat. The island is a real, nearshore destination across open water—not a floating golf-game platform and not a distant separate world.

The first impression should be a refined Southern California coastal resort: a sculpted island profile, dramatic ocean-facing bluffs, a small number of mature coastal trees, and a distinctive clubhouse roofline. Its silhouette should read clearly against the horizon in daylight, sunset and evening.

The island should feel close enough to belong to LAMBO CITY, but separated enough by water to communicate privacy and arrival.

## 2. Signature silhouette composition

Build the island's outline from a few strong, readable layers rather than many small objects:

1. **Coastal landform:** a broad, believable island mass with an irregular natural shoreline and raised coastal bluff. Avoid a flat rectangular platform or a thin floating slab.
2. **Cliff profile:** selected ocean-facing sections rise into dramatic but plausible coastal cliffs. Vary the height and contour; do not make a continuous vertical wall around the island.
3. **Clubhouse landmark:** a low, elegant clubhouse with a memorable roofline, terraces and warm interior glow. It should be the primary architectural identifier, not a skyscraper.
4. **Landscape accents:** a restrained arrangement of mature coastal trees and sculptural planting. Use varied heights and spacing so the skyline remains legible.
5. **Golf-course hints:** reveal a few subtle green contours and fairway shapes from the city side, without turning the entire island into a bright green billboard.

The strongest profile should be visible from more than one city viewpoint. The clubhouse and bluff should work together as one recognizable composition.

## 3. Viewpoints to design and test

The design study must evaluate the island from these existing or planned viewing experiences:

- **Waterfront / boardwalk:** a clear horizon view where the island reads as a private destination across the water.
- **Grand Stage and circular pier:** a cinematic reveal that lets the island sit beyond the entertainment landmark without covering the stage, screen, event circulation or protected sightlines.
- **Marina approach:** the island should remain visually connected to the water and the boat journey, while preserving the Lamborghini yacht and its approach channel.
- **Departure / arrival approach:** as a guest travels toward the island, the silhouette should gradually resolve into the actual dock, cliffs, clubhouse and landscape—not pop into view abruptly.
- **Island return view:** from the island, guests should still recognize LAMBO CITY across the water, reinforcing that the resort belongs to the same world.

Do not assume every view has an unobstructed line of sight. Existing skyline scenery, stage structures, camera framing and the actual player camera must be checked before fixing a location.

## 4. Distance, scale and atmosphere

The island should be near enough to remain visually present and make the crossing feel short. Do not choose a distance based only on a guessed world coordinate.

The site study must measure:
- Actual water gap from a viable departure point to the island landing.
- Island dimensions needed for a credible nine-hole routing, clubhouse, practice space and circulation.
- The apparent island width and height from the main waterfront viewpoints.
- How much of the island is visible above the waterline at typical camera angles.
- Whether the island is hidden by existing stage-side scenery or skyline blocks.

A small silhouette at the horizon can still feel substantial if the landform has depth, the clubhouse has a distinct profile and the water gap is calibrated correctly. Do not make the island oversized just to make it visible.

## 5. Lighting and material direction

- Daylight: natural coastal greens, warm stone, restrained timber, pale architectural surfaces and deep blue-green water.
- Sunset: warm edge light on the bluff and clubhouse roofline; preserve readable dark-to-light separation.
- Evening: a restrained warm clubhouse glow and low-level path/arrival lighting. The island should feel inhabited and welcoming to authorized guests without becoming a bright glowing mass.
- Avoid excessive point lights, large emissive outlines, animated neon, giant signage or sponsor clutter.
- Use silhouette, material contrast and a small number of carefully placed light sources to carry the view.

The existing water system is a large animated plane with a low-cost material response. Do not add expensive reflection passes or a second scene render just to make the island visible. Any reflection treatment must be performance-tested on iPad Safari.

## 6. Arrival experience and access

The water crossing is part of the destination identity. The island remains water-only access: no ordinary public road, pedestrian bridge or land bridge.

- A verified LAMBO CITY departure point must be selected without displacing the existing marina, dock or yacht route.
- Boat and jet-ski arrival can be supported where the final vehicle and water systems permit.
- The island has a dedicated landing dock and a separate controlled entry threshold.
- Reaching the dock does not grant permission to enter the private grounds.
- Membership, invitation and guest credentials remain future permission-system requirements; visual gates alone are not secure access enforcement.

The arrival should reveal the island in stages: distant profile, closer coastal face, landing dock, then the clubhouse and course beyond the entry threshold.

## 7. Course and resort relationship

The island silhouette is not a substitute for a real nine-hole destination. The island must physically contain the course and its supporting spaces.

The master plan must fit nine distinct holes, safe fairway separation, tees and greens, golf-cart paths, walking paths, cliff setbacks, practice facilities, clubhouse and guest areas. The standalone game currently defines individual holes around a local origin; it is not yet a geographically complete island routing.

Do not shrink holes or compromise safety just to force a preferred island outline. If the required course footprint and a convincing island shape cannot coexist, revise the landform proposal and show the measured trade-off.

## 8. Preservation and implementation rules

- Keep all current production geometry unchanged.
- Preserve Grand Stage, its screen and pier, marina, boardwalk, Convention Center, villas, Records HQ, yacht and existing dock approaches.
- Do not use the stage's structural trusses as club towers.
- Do not block the Grand Stage reveal or the Lamborghini yacht's water approach.
- Do not assign island coordinates until the site and camera survey is complete.
- Keep all work on this integration branch; no production deployment.
- Any future preview must include the full existing city context, not an isolated island-only scene.

## 9. Next spatial deliverable

Produce a coordinate-backed comparison of at least two nearshore placements:
- A marina-side placement with a protected vessel channel.
- A Grand Stage-aligned placement that creates the strongest cinematic silhouette without obstructing the stage, pier, yacht or protected views.

For each placement, provide a top-down plan and at least three camera/view studies (waterfront, stage/pier, and approach). Include measured crossing distance, island footprint, course envelope, dock and channel clearance, elevation profile, access gate, and a clear preservation overlay.

**Recommendation criterion:** choose the placement that gives the strongest recognizable island silhouette while still fitting a credible nine-hole resort and the shortest safe water crossing. Do not lock the coordinates until all of those conditions are demonstrated.


## 10. Two-tier loading and distant silhouette

The island should use a deliberate **visual proxy + on-demand full destination** architecture.

### Tier A — always-visible silhouette proxy

Keep a very lightweight representation available as part of the city view. It should contain only the visual elements needed to read the island at a distance:
- A simplified, low-detail coastal landform and bluff profile.
- A simplified clubhouse mass and roofline.
- A small number of silhouette trees / vegetation masses.
- Optional restrained distant lighting at night.

This proxy is not the playable island. It must not include detailed hole meshes, individual grass, bunkers, trees, props, clubhouse interiors, NPCs, carts, collision, physics, course logic or gameplay UI.

Use simple geometry and low material count. Keep draw calls, material changes, geometry and texture memory low. The silhouette should remain attractive at its intended distance and should not need high-frequency detail.

### Tier B — full island, loaded on demand

The full resort is a separate module / scene layer. Load it only when a user deliberately activates the destination or starts an authorized journey, subject to the world architecture.

The full tier may include:
- Detailed terrain, cliffs, shoreline and course surfaces.
- Nine-hole course routing and gameplay.
- Clubhouse, practice facilities and social spaces.
- Golf carts, local paths, props, characters and interactions.
- Collision, access checks, course state and golf UI.

The full tier must not be instantiated merely because the player can see the silhouette. Arrival should trigger a controlled loading sequence early enough to avoid a visible pop-in or hitch. The system should show an appropriate transition/loading state if the detailed resort is not ready when the player reaches the landing.

### Activation and access

Visual visibility is public; physical entry is credential-controlled. A guest may see the silhouette without membership. A user reaching the departure point or landing dock does not automatically gain access to the private island. The authorization check must be enforced by the access system, not just by hiding a gate or UI.

The activation action should:
1. Confirm the destination is available and the user is allowed to initiate the journey.
2. Begin loading the full resort assets and gameplay systems.
3. Prepare the destination and verify it is ready.
4. Start the boat / jet-ski journey or arrival transition.
5. Enforce the island entry permission at the controlled threshold.
6. Release detailed resort resources when the user leaves, subject to safe cleanup and any shared-session requirements.

If authorization fails, keep the user in the city-side experience and do not load the private playable destination unnecessarily.

### Streaming, memory and performance requirements

- Keep the silhouette proxy independent of the full island module so it can remain visible while the resort is unloaded.
- Avoid loading the full course and resort textures, geometry, collision or gameplay code into the initial city session.
- Use the project's existing module registration / lifecycle conventions; inspect the current engine before choosing the exact loader API.
- Ensure repeated activate/deactivate cycles do not duplicate scene objects, event listeners, animation loops or GPU resources.
- Dispose of geometries, materials, textures and render resources on unload when they are not shared.
- Do not add expensive real-time reflection passes or additional global lights for the proxy.
- Test memory and frame time on the target iPad Safari environment, including first activation, return to city, and a second activation.
- Preserve the existing city camera, controls, spawn, collision and protected world geometry.

### Acceptance tests

1. The distant silhouette is visible from the intended city viewpoints while the full resort is not loaded.
2. Initial city load does not fetch or instantiate the detailed nine-hole course or resort interiors.
3. Activating the destination loads the full resort without blocking the main city or causing duplicate objects.
4. Unauthorized users cannot enter even if they can see the island or reach its dock.
5. Leaving the resort returns the user to the city and releases non-shared resort resources safely.
6. Re-entering works correctly without duplicated objects or steadily increasing memory.
7. iPad Safari maintains acceptable frame pacing both with the silhouette alone and during the full resort session.

**Implementation status:** This section defines the intended architecture only. It does not claim that lazy loading, authorization, or island streaming has been implemented in the runtime.
