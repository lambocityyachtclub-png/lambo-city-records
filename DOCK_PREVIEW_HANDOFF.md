# LAMBO CITY Dock Preview — Project Handoff

This note is the handoff point for the December 3, 2026 luxury dock/cabin/HQ-path preview work.

## How to resume
If the project owner asks for **"the dock preview"**, **"dock preview inside my project"**, or similar, resume this exact work:
- Repository: `lambocityyachtclub-png/lambo-city-records`
- Pull request: [#237 — Unify luxury timber, checker and brass details across dock, HQ and cabin paths](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/237)
- Branch: `feature/luxury-dock-checker-cohesion-2026-12-03`
- Current intended preview: the Vercel Preview Deployment attached to PR #237 (check the latest PR status before sharing; do not reuse an older deployment URL).

## Design direction approved by the owner
Treat the main dock, all five private cabin approaches, and the Records HQ dock spur as one coherent luxury marina environment:
- Rich, warm walnut/cognac timber with the shared procedural grain material.
- Preserve the violet-and-ivory LAMBO CITY checker as a recognizable signature, used as a refined inlay rather than covering every surface.
- Restrained champagne-brass edging/hardware; luxury craftsmanship, not gold everywhere.
- Natural-looking, continuous pedestrian routes with clear walking lanes.
- Preserve existing dock/cabin/HQ/map geometry, path widths and working systems. No world expansion or broad redesign.
- The target mood is an exclusive, welcoming luxury marina with Pharrell × Louis Vuitton-level material quality as inspiration, but use original LAMBO CITY branding only (never copy Louis Vuitton logos or monograms).

## Current implementation on the branch
- `dockPath.js`: shared timber and checker inlay on the Records HQ approach, with brass edge details.
- `dockLuxuryOverhaul.js`: matching checker inlays and champagne-brass edge trim on the five cabin approach walkways; preserve the Gaming Estate's quieter lighting.
- `scripts/test-world-material-cohesion.mjs`: regression assertions for shared timber/checker/brass continuity.

## Verification and deployment rules
- This is a development-branch change and PR #237, not a production deployment.
- At last check, Vercel status was pending; no successful preview build or visual inspection was confirmed.
- When resuming, check PR #237's newest Vercel status, open the preview only after it is ready, inspect the actual scene, and run the project checks.
- Do not merge or deploy to production until the preview and tests are verified. Do not claim the preview is ready until the Vercel deployment reports success.
- Keep all unrelated game, Studio, HERO/music, gameplay, and world systems untouched.
