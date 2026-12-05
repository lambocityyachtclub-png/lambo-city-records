# LAMBO CITY — First Open Experience Creative Direction & Delivery Brief

**Purpose:** Define the first coherent, playable LAMBO CITY experience from the existing project—not a rebuild and not a claim that every future ALIVE capability is complete.

**Creative direction:** LAMBO CITY — THE HOUSE OF CULTURE.

## 1. The experience we are finishing

A premium, believable coastal culture destination where visitors arrive, explore, gather, experience fashion and music, meet characters, and discover the LAMBO CITY creative world. The first release should feel like one connected place, not a set of disconnected demos.

The desired feeling is: **“I haven't been anywhere quite like this before.”**

The creative references are private inspiration only:
- Precision, dramatic silhouette, performance, reflective finish, and engineered detail.
- Luxury craftsmanship, tailored materials, warm wood, leather, stone, glass, and curated presentation.
- Expressive art, original character identity, color, and playful cultural moments used with restraint.
- Pharrell-era coastal fashion/culture energy translated into original LAMBO CITY design—not copied logos, monograms, products, artwork, characters, or trade dress.

LAMBO CITY must own its own visual language: original violet-and-ivory checkerwork, walnut/cognac timber, cream/sand stone, champagne-bronze metal, reflective water, sculptural coastal architecture, original fashion, and recognizable characters.

## 2. Protected geography and destinations

Do not move land, roads, sidewalks, buildings, the marina, the boardwalk, the central dock approach, the Convention Center, Records HQ, or the Grand Stage. Do not rebuild the map from an older branch.

The first experience is organized around the existing connected geography:

1. **Waterfront arrival and marina:** existing water, dock, yacht, marina, street, boardwalk, paths, and public arrival routes.
2. **Boardwalk and storefront row:** preserve the pedestrian promenade and the three existing storefront shells (Club Vista and two stores). The waterfront storefront detail module supplies the luxury facade/display treatment; it is visual presentation, not a completed commerce backend.
3. **Residential / retreat area:** the current Convention Center district source defines eight low-rise villas. Five private cabin approaches are referenced by the dock/cabin path work. The legacy city-model helper contains three primitive cabin placeholders and a block-like HERO mansion, but that helper is not registered by current main startup and must not be activated as-is: it duplicates large water/dock geometry and uses unverified legacy coordinates. The final cabin buildings must be reconciled to the five existing approaches and current survey before additive construction.
4. **Convention Center — House of Culture:** preserve the existing shell, glass facade, entrances, reception, stairs, gallery, arrival plaza, runway installation, seating, fashion experience, and looping runway presentation. Keep the runway visible from the player camera; solve obstruction with camera-aware fade/cutaway or framing before changing approved geometry.
5. **Grand Stage and Jumbotron:** preserve the existing stage footprint, media, audio, crowd, lighting, and event systems.
6. **Records HQ:** preserve the existing building, entrance, exterior plaza, elevator, floors, executive areas, and Floor 2 Studio. HQ remains a controlled destination, not an unrestricted public lobby.

The first release should use the actual current source coordinates and collision data. Older blueprints and feature branches are valuable evidence, not permission to copy stale coordinates over the current map.

## 3. Signature first-visit journey

The player should be able to:

1. Load into a visible, responsive world on iPad Safari and desktop.
2. Move with the existing WASD / touch controls, orbit the camera, and collide correctly with world geometry.
3. Read the world at a glance: water, marina, yacht, boardwalk, storefront row, residential landmarks, Convention Center, Records HQ, and Grand Stage.
4. Walk the boardwalk, approach the dock, view the storefronts, and reach the Convention Center without crossing blocked or floating geometry.
5. Enter the Convention Center and see the runway, audience seating, looping fashion presentation, and event/gallery environment.
6. Approach the Grand Stage and activate the established HERO performance.
7. Watch the HERO entrance, song-synchronized performance, stage media, crowd reaction, two original security guards, finale effects, and exit sequence.
8. Reach Records HQ and explore the permitted demo areas, including the Floor 2 Studio workflow.
9. Return to the public world without losing movement, camera, audio, or scene state.

No first-release requirement should silently depend on a paid AI service, crypto/token/wallet feature, unverified account provider, or autonomous ALIVE deployment worker.

## 4. HERO performance — protected signature experience

The existing HERO stage performance is a launch-critical feature and must be verified end-to-end, not replaced.

Source evidence in current main:
- heroPerformance.js owns the stage approach, entrance, song-clock choreography, and exit state.
- stageMusic.js identifies the track as **HERO - Lets Rage** and references the existing Let_s_Rage_Show_Version media asset.
- stageScreenMedia.js owns the Jumbotron artwork loop.
- stageFireworks.js provides the HERO finale effect.
- heroSecurityExperience.js keeps the two original security escorts and explicitly disables paparazzi.

Preserve the approved performance behavior, music timing, HERO identity, two guards, Jumbotron, and fireworks. Do not add paparazzi or alter the performance while fixing unrelated startup issues.

## 5. First-release scope: what is real versus what still needs work

### Existing source modules that must be runtime-connected and verified
- World, water, dock, dock paths, marina/boardwalk, yacht, waterfront stores and facade details.
- Convention Center district and monumental luxury layer.
- Fashion experience, runway show, runway characters, and character system.
- Grand Stage, Jumbotron/media/audio, crowd, HERO performance, security, and finale.
- Records HQ, foundation, floors, elevator, Floor 2 Studio, and supporting music/recording workflows.
- Existing player, camera, input, collision, and mobile control behavior.

### Specific gaps to close before calling the first experience complete
- Repair camera update lifecycle so one pointer-listener cleanup bug cannot stop every render frame.
- Repair character wardrobe mesh construction so Three.js is passed explicitly to the mesh helper.
- Make staged startup report per-module failures and continue loading independent optional systems; one failed optional module must not silently hide every later destination.
- Verify the player spawn, full route, collisions, camera sightlines, storefronts, boardwalk, Convention Center, runway, HQ floors, and HERO performance in a real browser and on iPad Safari.
- Reconcile the five cabin approaches with a real, visually coherent cabin building implementation. Do not count the legacy primitive cabin placeholders or walkway inlays as completed cabins.
- Verify that the storefronts are visible and navigable; treat purchase/catalog/creator commerce as later functionality unless already separately proven.
- Keep real-time multiplayer, full player accounts, cloud Companion sync, drivable vehicles, and full marketplace/royalty systems out of the first release unless their complete end-to-end runtime is independently verified.

## 6. ALIVE boundary

ALIVE is the separate technology/software platform. LAMBO CITY is an entertainment project using ALIVE.

For the first open experience:
- Keep ALIVE's owner console and development controls separate from the public visitor experience.
- Preserve the read-only discovery, owner review, contract, and approval foundations.
- Keep paid AI providers, external paid services, autonomous production execution, and deployment publishers disabled unless separately approved.
- Do not introduce a coin, token, wallet, liquidity pool, or financial dependency into LAMBO CITY.

## 7. Technical and performance guardrails

- Three.js 0.160.0 CDN and the existing native JavaScript ES-module architecture.
- No React, TypeScript, bundler rewrite, or unnecessary framework migration.
- Keep the world rich and detailed; optimize by staged loading, shared geometry/materials, instancing, restrained real-time lights, and deferred premium details—not by flattening the visual ambition.
- Preserve player speed, joystick/WASD behavior, camera framing, collision, stage positions, HQ access boundaries, and all approved building footprints.
- Keep the Convention Center runway sightline clear from actual player camera positions.
- Test iPad Safari touch input/audio policy and desktop keyboard/mouse separately.

## 8. Integration and release method

Do not deploy each feature branch to production. Do not mass-merge every branch or every Vercel deployment.

Use this release sequence:
1. Preserve the exact live deployment and create named safety refs for both the verified main snapshot and the current live integration snapshot.
2. Reconcile source by capability, not by branch name or deployment recency. Record provenance and whether each capability is runtime-connected, code-only, partial, planned, experimental, or superseded.
3. Build one clean integration branch from the verified main source.
4. Port only the required, reviewed changes. Keep unrelated ALIVE prototypes, account migrations, and experiments separate until their dependencies and security are proven.
5. Run all relevant automated tests, syntax checks, build checks, and regression tests.
6. Verify browser runtime, world landmarks, gameplay, audio, and visual performance. A READY Vercel build is not proof of a playable game.
7. Create one owner-reviewable preview of the coherent first experience. Keep the current production aliases untouched during review.
8. After the owner has tested and approved the exact candidate, deploy one consolidated production release and retain the prior deployment and safety refs as recovery options.

## 9. Definition of done

The first open experience is done only when:
- The world renders consistently without console/runtime errors.
- The player can move and navigate the connected world.
- The boardwalk, marina, storefronts, residential destinations, Convention Center, runway, Grand Stage, and Records HQ are visibly present in their approved locations.
- The HERO performance plays with its established song, choreography, Jumbotron, two guards, finale, and exit.
- The Convention Center runway remains visible from the gameplay camera.
- The core route and HQ demo experiences work on desktop and iPad Safari.
- The five cabin approaches are either completed as real cabin destinations or explicitly excluded from the launch build with the owner's agreement; they are never represented as finished when only paths exist.
- All integrated capabilities have source provenance and test evidence.
- The owner can play the preview, approve the exact candidate, and retain a known recovery path.

**Status:** Creative direction and scope definition. This document does not certify that the first experience is already integrated, visually accepted, or deployed.
