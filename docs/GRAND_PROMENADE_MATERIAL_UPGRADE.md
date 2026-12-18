# LAMBO CITY Grand Promenade — Material Upgrade

Status: revised visual review branch / not deployed
Branch: feature/grand-promenade-luxury-materials-2026-12-16
Protected source baseline: 6ff83d52a3881f83f2c40a4837ce4569eb3f9608

## Creative approval

The owner approved the uploaded waterfront runway reference as the direction for the LAMBO CITY dock material upgrade. The reference is inspiration only. Shipped artwork must use original LAMBO CITY marks and patterns; do not reproduce Louis Vuitton logos, monograms, wordmarks, assets, or imply a collaboration.

## Visual language

- Restrained espresso woven signature inlay with subtle warm-stone detailing; no red runner or loud checker field.
- Natural smoked walnut / teak timber with visible, varied grain and individually articulated board seams.
- Aged champagne bronze edging, corner details, fasteners, and restrained hardware; no bright yellow-gold glow.
- Warm, restrained integrated emissive lighting and slim bronze window mullions on the existing villa glazing; no new dynamic lights.
- Lively waterfront ambience comes from the existing world, water, stage, people, and reflections; do not add expensive real-time lights or unnecessary animated objects.

## Hard constraints

- Material, texture, and lightweight non-structural facade-detail upgrade only. The new detail is slim instanced bronze mullions placed on the existing villa glass panels. Do not change any existing geometry dimensions, transforms, coordinates, dock/cabin/HQ layout, bridge connections, collision, camera, controls, player routes, or sightlines.
- Preserve all existing destinations and existing world content.
- Keep iPad/Safari compatibility and Three.js 0.160.0 CDN/module conventions.
- Do not add paid services, external texture requests, React, TypeScript, bundlers, or new runtime dependencies.
- Keep production untouched. This branch is a review candidate only. No production deployment or merge without explicit owner approval.
- Preserve Floor 2 Studio and all unrelated systems.

## Source audit notes

Inspected the protected production baseline:
- `dock.js`: main dock is 14 x 76 world units, X centered at 0, Z=-41..35; plank tops are around Y=1.355. It currently includes violet/ivory checker inlays.
- `grandStagePier.js`: circular pier center (0,-74), radius 44; raised promenade radius 43.3; dock connection is 14 x 12 centered at Z=-35. The circle currently has violet/ivory checker inlays and purple neon ring.
- `dockPath.js`: HQ elevator spur is 14.85 x 2.4, X=5.25..20.10, center Z=13.75, top Y=1.36; it currently has violet/ivory checker inlays and brass edge lines.
- `recordsHQ.js`: HQ promenade local center (-7,18), size 12 x 18, within HQ group at world (28,22); boardwalk transition connector is a separate sloped element and must be treated carefully.
- `dockLuxuryOverhaul.js`: creates five estate/cabin walkway elements with shared 7 x 3 geometry and existing checker/brass treatment. Their actual group placements must be preserved when adapting the surface finish.
- `dockMaterialPalette.js`: procedural wood grain texture is already shared by the dock systems. It is the natural place to refine the timber palette consistently, rather than layering conflicting wood materials.

## Implementation sequence

1. Keep this branch based on the protected production SHA and record all changed files.
2. Replace conflicting violet/ivory checker styling with a restrained espresso-and-stone LAMBO CITY signature language, without changing tile geometry or placement.
3. Add slim, instanced bronze mullions to the existing villa glass panels without changing their size, position, or the villa footprint.
4. Refine the shared timber palette to smoked walnut / cognac with richer grain, pores, board seams, and a more hand-finished surface.
5. Carry the same material system across the main dock, stage-side connection/circular pier, five estate walkways, HQ spur, HQ promenade, and HQ turnaround. Use each existing surface's actual transforms; do not invent new placements.
6. Retain restrained brass details and warm emissive fixtures. Avoid adding point lights unless an existing lighting budget review explicitly allows them.
7. Run static checks for imports/syntax, verify geometry constructors and transforms are unchanged, and review the complete world in a branch preview on iPad-sized viewport where possible.
8. Provide a visual review and change list to the owner. Stop before production merge/deployment.

## Acceptance checks

- Existing dimensions, positions, rotations, collision, route clearances, and camera sightlines are unchanged.
- Main dock to stage connection remains continuous and unobstructed.
- Five cabin walkways and HQ approach remain in their original positions and widths.
- HQ promenade and roundabout retain existing footprints.
- No Floor 2 Studio files or unrelated gameplay systems are modified.
- No missing/hidden districts or removed world content in the preview.
- No new runtime startup failures; performance is not materially worse on iPad.
- Visual treatment reads as crafted luxury marine joinery, travertine villa architecture, bronze-framed glass, and quiet couture-level detailing, not a copied third-party brand.
