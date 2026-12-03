# LAMBO CITY Dock and Boardwalk Preview — Project Handoff

This note is the handoff point for the December 3, 2026 dock/cabin/HQ-path design and the newly approved boardwalk sidewalk direction.

## How to resume
If the project owner asks for **"the dock preview"**, **"boardwalk sidewalk"**, **"Hollywood Boulevard sidewalk"**, or similar, resume this exact work:
- Repository: `lambocityyachtclub-png/lambo-city-records`
- Pull request: [#237 — Unify luxury timber, checker and brass details across dock, HQ and cabin paths](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/237)
- Branch: `feature/luxury-dock-checker-cohesion-2026-12-03`
- Check the latest PR and Vercel status before sharing a preview URL; never reuse an older deployment URL without confirming it is current and ready.

## Approved design direction: boardwalk sidewalk to Records HQ
The owner approved a Hollywood Boulevard-inspired sidewalk, with stars in the ground and the LAMBO CITY checker pattern incorporated. The sidewalk must extend continuously from the boardwalk all the way to the Records HQ entrance. It should look realistic, cohesive, and physically believable—not fake, cartoonish, overly glossy, or like disconnected decorative pieces.

Design it as a refined LAMBO CITY Walk of Fame along a luxury waterfront boulevard:
- Use realistic architectural concrete or restrained terrazzo, with believable aggregate/texture, joints, scale, wear variation, and transitions. Avoid a plastic, mirror-polished, or obviously procedural look.
- Integrate original champagne-brass or bronze star plaques flush into the walking surface. Use LAMBO CITY artists/creators/community honorees as the concept; do not copy Hollywood Walk of Fame plaques exactly or use real celebrity names without authorization.
- Incorporate the violet-and-ivory LAMBO CITY checker as a carefully proportioned border, inset band, or occasional pavement detail. Keep the stars legible and the checker recognizable without covering the entire sidewalk.
- Add only context-appropriate boulevard details where the existing scene supports them: palms, tasteful period-inspired streetlights, restrained signage/marquees, and storefront/display character. Maintain believable scale, spacing, shadows, and lighting.
- Keep a clear, uninterrupted pedestrian lane. All plaques and decorative elements must be flush and must not create trip hazards or block navigation.
- Make the sidewalk read as one continuous designed route all the way to Records HQ, with carefully handled material transitions at the boardwalk, existing paths, and HQ entry.
- Preserve the existing map layout, route alignment, sidewalk/path widths, geometry, structures, and gameplay/navigation. Do not expand the world or invent a new route.
- Keep the overall mood polished, welcoming, cinematic, and distinctly LAMBO CITY—not a literal copy of Hollywood Boulevard or another brand.

## Existing dock/cabin/HQ material direction
Treat the main dock, all five private cabin approaches, and the Records HQ dock spur as one coherent luxury marina environment:
- Rich, warm walnut/cognac timber with the shared procedural grain material.
- Preserve the violet-and-ivory LAMBO CITY checker as a recognizable signature, used as a refined inlay rather than covering every surface.
- Restrained champagne-brass edging/hardware; luxury craftsmanship, not gold everywhere.
- Natural-looking, continuous pedestrian routes with clear walking lanes.
- Preserve existing dock/cabin/HQ/map geometry, path widths and working systems. No world expansion or broad redesign.
- The target mood is an exclusive, welcoming luxury marina with exceptional fashion-house-level material quality as inspiration, but use original LAMBO CITY branding only (never copy another brand's logos or monograms).

## Current implementation on the branch
- `dockPath.js`: shared timber and checker inlay on the Records HQ approach, with brass edge details.
- `dockLuxuryOverhaul.js`: matching checker inlays and champagne-brass edge trim on the five cabin approach walkways; preserve the Gaming Estate's quieter lighting.
- `scripts/test-world-material-cohesion.mjs`: regression assertions for shared timber/checker/brass continuity.
- The newly approved Hollywood Boulevard-inspired boardwalk sidewalk is a design scope addition; do not claim it has been implemented until code changes, tests, and visual inspection confirm it.

## Verification and deployment rules
- This is a development-branch change and PR #237, not a production deployment.
- At last recorded check, Vercel status was pending; re-check the newest commit's status before sharing a preview.
- When resuming, inspect the relevant scene code and current map layout first; identify the actual boardwalk sidewalk geometry/material and its continuous route to Records HQ before changing anything.
- Implement on the development branch only. Preserve existing geometry and systems; do not replace the boardwalk or HQ path wholesale.
- Run project checks and regression tests. Inspect the actual Vercel preview when ready, checking material realism, star scale/flush placement, checker balance, continuity to HQ, and pedestrian clearance.
- Do not merge or deploy to production until preview and tests are verified. Do not claim the preview is ready until Vercel reports success and the actual scene has been inspected.
- Keep all unrelated game, Studio, HERO/music, gameplay, and world systems untouched.
