# LAMBO CITY Arcade & Cinema — Visual Design and Safe Implementation Specification

**Date:** 7 December 2026  
**Status:** Design specification for founder review  
**Companion plan:** Creative District Property & Revenue Blueprint (PR #260)  
**Baseline inspected:** `main` at `0cc25588ead123aa4e6a9f818ed91a5bed1ae006`  
**This document is not an implementation or release.** No runtime source, geometry, collision, gameplay, or production deployment is changed by this specification.

## 1. Goal

Visually establish two recognizable LAMBO CITY destinations using structures that already exist:

1. **Club Vista storefront → LAMBO CITY Arcade**
2. **Stage-adjacent Movie Estate → LAMBO CITY Cinema**

The goal is to make the properties feel intentional, premium, social, and unmistakably part of LAMBO CITY. Do not build a separate game studio, add unrelated properties, move buildings, expand the map, or imply that third-party games, films, sponsors, tournaments, or events have already been secured.

The first implementation is visual architecture and dressing only. Chess and other interactions, cinema playback, licensed content, partner integrations, and revenue systems remain separately scoped future work.

## 2. Source inspection and exact existing assets

The current `main` source already contains the two property foundations. Do not create replacement buildings.

### A. Club Vista storefront

Verified in:
- `marina.js` — `_buildStores(scene)`
- `waterfrontStorefrontDetails.js` — the `club-vista` storefront treatment
- `main.js` — staged registration of `waterfrontStorefrontDetails.js`
- `engine.js` — marina initialization followed by storefront-detail initialization

Current source facts:
- Club Vista is the first of the three waterfront storefronts.
- Center X coordinate: `-20`.
- Base building center: `(x=-20, y=4.5, z=31)`.
- Existing base dimensions: `10 × 8 × 12`.
- Boardwalk street centerline: `Z=46`.
- Existing facade-detail front plane: `Z=37.085`.
- The other two stores are at X=-32 (Music Store) and X=-44 (Producer Store).

**Preserve:** Club Vista's exact building position and dimensions, the other two storefronts, road and sidewalk geometry, storefront entry/threshold, existing collision behavior, and all waterfront circulation.

### B. Existing Movie Estate

Verified in:
- `dockLuxuryOverhaul.js` — `THEMES`, `buildEstate()`, and `buildEstates()`
- `main.js` — staged registration of `dockLuxuryOverhaul.js`
- `engine.js` — initialization of the dock luxury layer

Current source facts:
- Five estate structures are generated at X=-16 and Z positions -50, -35, -20, -5, and 10.
- The first estate theme is currently named `MOVIE ESTATE`.
- That first estate is centered at `(-16, 0, -50)` and is the stage-adjacent estate in the five-property row.
- The estate uses existing shared geometry: lower body 9×4.5×7, upper body 7×3.5×6, glass facade elements, roof, plaque, and an existing timber/checker walkway.
- Its current plaque is on the positive-Z/front side of the estate.
- The Grand Stage circular pier is centered at `(0, -74)` with a 44-unit radius.
- The main-stage screen/Jumbotron objects are centered around `(0, 12, -83)`.

The existing `MOVIE ESTATE` is the intended cinema candidate because it is already the stage-adjacent estate and is already distinguished from the four other estate identities. The implementation must still confirm this is the exact cabin the founder means in the running preview before modifying the property.

**Preserve:** the estate's exact position, footprint, height, existing roof and facade silhouette, entry, timber/checker walkway, neighboring four estates, stage pier, Jumbotron, dock-to-stage connection, and all sightlines.

### C. Important implementation status

The current source provides the storefront facade treatments and five estate structures. It does **not** establish a verified working arcade, chess game, cinema playback system, film catalog, ticketing, or content-licensing workflow. This specification must not present those systems as already implemented.

## 3. Shared LAMBO CITY visual language

Use the approved House of Culture direction:
- Warm walnut and cognac timber.
- Cream/ivory stone and restrained warm neutral surfaces.
- Champagne bronze and brushed metal details.
- Dark graphite and deep navy for contrast.
- Clear, crafted glass.
- Original LAMBO CITY checker/geometric motifs, used sparingly.
- Warm architectural glow with restrained red and blue accents.
- Believable construction details: trim, seams, sign housings, hardware, poster frames, furniture, and clean surface transitions.

Use original LAMBO CITY artwork and typography. Inspiration from California piers and luxury fashion presentations is not permission to copy another venue's trade dress, marks, campaign artwork, or protected patterns.

Performance rules:
- Three.js 0.160.0, browser-native ES modules.
- Reuse materials and geometries where practical.
- No new dynamic PointLights, SpotLights, or DirectionalLights for these facade treatments.
- Prefer restrained emissive materials and baked-looking presentation.
- Keep object counts and draw calls appropriate for iPad/mobile Safari.
- Avoid large transparent layers, heavy shadow additions, and unnecessary post-processing.

## 4. LAMBO CITY Arcade — Club Vista conversion

### Identity

**Main sign:** LAMBO CITY ARCADE  
**Supporting line:** CHESS • SOCIAL GAMES • CHALLENGES

The former Club Vista identity becomes a boardwalk gaming lounge. Keep the original building and property location; change only the approved venue identity and visual dressing.

### Exterior treatment

- Replace the existing Club Vista sign presentation with a clear LAMBO CITY ARCADE sign.
- Use deep navy/graphite sign backing, ivory typography, champagne-bronze edging, and controlled cobalt-blue/red accents.
- Give the existing canopy a refined arcade identity using narrow accent bands or inset lighting details; do not add a tall roof feature or broad overhead structure.
- Keep the facade glass readable so the interior activity is visible from the boardwalk.
- Use original arcade wayfinding at the existing entry; do not create a new entrance or alter the threshold.
- Do not add exterior props that narrow the sidewalk or interfere with the road, storefront doors, player camera, or approach.

### Visible interior dressing

The storefront should read as a social arcade rather than a nightclub:
- A central, premium chess table as the visual anchor.
- A small number of crafted game-station silhouettes or display kiosks.
- Comfortable social seating and warm timber details.
- A restrained screen/display surface reserved for future game instructions or scores; do not show fictional leaderboards, players, rankings, or scheduled tournaments.
- No nightclub bar, alcohol presentation, VIP club rope, or dance-floor-first layout.

The first functional game is intended to be chess, but chess interaction is not included in this visual-only change. Any playable chess system must be a separate, touch-first feature with its own tests.

### Arcade acceptance criteria

- Existing Club Vista building remains at (-20, 4.5, 31), dimensions 10×8×12.
- Music Store and Producer Store remain visually and functionally unchanged.
- New sign reads LAMBO CITY ARCADE and does not leave the former Club Vista sign visible behind it.
- The facade still reads clearly at normal gameplay camera distance.
- The entrance and sidewalk remain open.
- No collision, movement, camera, input, or road changes.
- No dynamic lights are added.
- No playable games, tournaments, leaderboards, sponsors, or developer partnerships are claimed by the visual pass.

## 5. LAMBO CITY Cinema — existing Movie Estate conversion

### Identity and atmosphere

**Main sign:** LAMBO CITY CINEMA  
**Supporting line:** FILM • MUSIC • CULTURE

The visual inspiration is a classic Southern California pier cinema, interpreted through LAMBO CITY's own luxury material language. It should be a charming landmark beside the Grand Stage—not a giant multiplex or a new district.

### Exterior treatment

- Use the requested red-and-blue striped awning/canopy as the signature feature. Use original alternating deep-red and cobalt-blue panels with restrained ivory/cream separators.
- Keep the striped element shallow and attached to the existing facade; do not extend it into the Jumbotron view, the stage approach, or player circulation.
- Replace the existing MOVIE ESTATE plaque with a crafted LAMBO CITY CINEMA marquee/sign.
- Use warm, low-intensity marquee bulbs or emissive pin details; no new dynamic lights.
- Add a small number of framed film-poster display cases beside the existing entry.
- Include a compact ticket-window detail integrated into the existing facade, not a separate booth with a new footprint.
- Keep the existing roof silhouette and estate proportions.
- Do not create a large freestanding sign, tower, arch, canopy roof, or projecting screen that competes with the Jumbotron.

### Visible screening-room dressing

If the existing glazing and interior volume allow a clean view:
- Add a compact screening-room composition behind the facade glass.
- Use dark navy acoustic wall panels, warm burgundy/red seating, subtle brass details, and soft aisle markers.
- A small projection-screen surface may be included as a static visual element only.
- Do not embed movie files, stream third-party content, create a film schedule, or imply screening rights as part of this visual pass.

### Cinema acceptance criteria

- Reuse the existing MOVIE ESTATE at (-16, 0, -50); do not add another building.
- Preserve its existing geometry, roof, height, entry, walkway, and the other four estates.
- The awning and sign remain low-profile and do not obstruct the Jumbotron, Grand Stage, dock connection, or camera sightlines.
- The cinema identity is legible from the dock/boardwalk approach.
- No new land, pier, road, sidewalk, collision, or player route.
- No film playback, ticket sales, event calendar, licensed films, or paid screenings are claimed by the visual pass.

## 6. Exact implementation scope proposed for the next code PR

After this specification is reviewed and approved, the first visual implementation should be limited to:

1. `marina.js` — update only the Club Vista storefront label/awning identity while preserving the store array's coordinates and base dimensions.
2. `waterfrontStorefrontDetails.js` — update only the Club Vista title/subtitle/material accents and its visible window dressing; preserve the Music Store and Producer Store objects and their existing displays.
3. `dockLuxuryOverhaul.js` — update only the existing MOVIE ESTATE theme/sign and add the cinema's shallow striped awning, marquee, poster cases, ticket-window detail, and restrained visible screening-room dressing. Preserve the other four estate themes and all shared dock/cabin details.
4. `scripts/test-waterfront-storefront-details.mjs` — update assertions for the new arcade identity while retaining coordinate, dimension, initialization-order, and other-store preservation checks.
5. A new focused regression test, `scripts/test-creative-district-venue-visuals.mjs`, to assert the cinema uses the existing Movie Estate, preserves the five estate Z positions, preserves the stage/Jumbotron coordinates, uses restrained emissive materials, and adds no collider, input listener, or dynamic light.

No other files are authorized by this visual-only specification. If implementation requires `main.js`, `engine.js`, collision, camera, player, input, map, water, stage, Convention Center, Records HQ, ALIVE, or additional files, stop and request a separate scope review first.

## 7. Explicit non-goals for this pass

- No world rebuild, map expansion, property relocation, or building replacement.
- No changes to Convention Center, runway, Main Stage, Jumbotron, HERO, performance audio, Records HQ, Studio, marina geometry, docks, roads, sidewalks, or player controls.
- No new arcade game logic, chess AI, multiplayer, scoring, tournaments, or leaderboard backend.
- No cinema playback, external movie app integration, streaming service integration, film licensing, ticketing, or cash-for-viewing.
- No sponsor outreach, developer recruitment, external game loading, or revenue-sharing promises.
- No payment collection, creator payouts, ALIVE account or inventory implementation, crypto, or new paid services.
- No production deployment, merge, promotion, or alias change.

## 8. Validation required after implementation

Before a preview is offered:
1. Confirm the exact current branch/base and re-read the relevant source files.
2. Reconfirm the two target properties visually in the running world.
3. Run syntax checks on every changed JavaScript file.
4. Run the existing waterfront storefront regression test.
5. Run the new Arcade/Cinema visual regression test.
6. Run relevant dock/material-cohesion checks.
7. Inspect the complete diff and verify only the five scoped paths changed.
8. Confirm no changes to building positions, dimensions, collision, movement, camera, input, stage, Jumbotron, Convention Center, HQ, or other stores.
9. Create an isolated preview only after the source checks pass; inspect the affected locations and adjacent protected landmarks.
10. Record limitations honestly. A desktop or automated preview is not a physical iPad Safari acceptance test.

Production remains untouched. A preview is for review only. Merge and production release require separate approval of the exact verified commit.

## 9. Founder decision gate

This document defines the proposed exact visual direction and file scope. The next code change may begin only after the founder has reviewed and approved this specification. Approval of this document will authorize only the five scoped files listed in Section 6, not gameplay systems, commerce, external partnerships, or production release.
