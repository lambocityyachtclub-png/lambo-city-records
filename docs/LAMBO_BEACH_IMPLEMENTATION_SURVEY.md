# LAMBO Beach — Implementation Survey & Approved Site

**Status:** Site candidate confirmed by owner; rendered-scene survey still required before runtime geometry.
**Owner confirmation:** The owner confirmed the southwest/west-side villa rear as the intended location.
**Feature branch:** `feature/lambo-beach-southwest-villa-poc-2026-12-08`
**Source baseline:** `6ff83d52a3881f83f2c40a4837ce4569eb3f9608` — verified production source snapshot.
**Release boundary:** Preview proof-of-concept only. No merge, production deployment, alias change, or promotion is authorized.

## Approved experience

LAMBO Beach is a private luxury beach behind the southwest/west-side villa around the Convention Center. Access is on foot from the Boardwalk by following the outside street and going around the villa's south end to its rear/west side. The beach is the sole public watercraft launch and recovery point. Marina docks remain marina scenery/private infrastructure and are not public jet-ski launch points.

The beach must read as a natural coast: dry sand, damp/wet sand, shallow water, then deeper open water. No flat tan rectangle, floating slab, hard map edge, abrupt invisible wall, or forced teleport. Preserve all existing map geography, villa walls, boulevard, Convention Center, runway sightlines, Boardwalk, marina, Records HQ, stage, camera, player movement, and existing water module.

## Candidate parcel

- Scene object: `arenaDistrictVilla_0`
- Villa center: X = -68, Z = 78
- Approximate footprint: X [-74, -62], Z [73, 83]
- Rear/outward side: west (-X); public entry faces east toward boulevard.
- Candidate access: follow the west exterior sidewalk, go around the villa's south end, then reach the rear-side beach threshold.
- Preliminary land boundary: district slab ends at X = -80; do not assume this is a natural coastline.
- Existing water plane: 800 x 800 at Y = 0.3; visual water only, not a surveyed shoreline.

## Required pre-code scene survey

The owner has confirmed the intended parcel. The exact opening, sand polygon, shoreline points, elevations, and collision route are still unverified in the rendered scene. Before adding runtime geometry:

1. Inspect the current production scene in a browser at representative camera angles and confirm west-side water reads as open ocean.
2. Trace the exterior pedestrian route from Boardwalk to the villa's south end and around its rear; confirm no wall, tree, sidewalk, or collision obstruction.
3. Confirm the existing ground edge, visible waterline, terrain/ground height, villa rear wall, tree placements, and nearby sightlines.
4. Record final beach polygon vertices, waterline elevation, dry/wet sand bands, shallow-water depth transition, and pedestrian/craft collision openings.
5. If the west-side water does not read as the intended coastline, stop and present the discrepancy; do not silently rotate the beach or relocate protected assets.

## Implementation slices

1. **Beach-only visual slice:** additive beach landform, access path, natural sand-to-water transition, and matching pedestrian collision.
2. **Single-player craft slice:** only after the beach visual/access slice is reviewed; one jet ski with boarding/dismount, steering, acceleration, and safe recovery.
3. **Wake and water response:** speed/turn-linked wakes, without replacing the current production water module until a measured comparison supports it.
4. **Soft navigation envelope:** open recreational riding with gradual environmental return cues; no abrupt barrier or teleport.

Each slice must be independently testable and removable. Keep the existing water module as fallback. Do not add islands, public dock launches, paid services, or crypto features in this scope.

## Required verification and release boundary

- Syntax and startup-isolation checks.
- Geometry bounds and collision-route checks.
- Regression checks for Convention Center/runway, villa access, Boardwalk, marina/docks, HQ, stage, camera, keyboard/joystick controls, and staged world startup.
- Preview review on desktop and real iPad Safari; do not claim iPad verification until performed.
- Report exact changed files, commit SHA, preview URL, test results, and known limitations.

The feature branch may receive isolated proof-of-concept code and a preview under the owner's prior approval. It must never be merged or promoted without a separate, explicit owner approval of the exact reviewed candidate.
