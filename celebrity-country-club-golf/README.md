# Celebrity Country Club Golf

Standalone browser-based golf game candidate for development alongside LAMBO CITY.

## Guardrails
- This package is isolated from the LAMBO CITY runtime.
- It does not edit or import LAMBO CITY world, camera, player, input, collision, ALIVE, or marketplace systems.
- Uses Three.js 0.160.0 from the existing project CDN convention.
- Player identity, outfits, skins, memberships, and marketplace integration are deliberately deferred to ALIVE adapters.
- No production deployment or live-world integration is authorized by this branch.

## Current build
The initial standalone vertical slice establishes a playable 9-hole round shell, procedural course generation, local ball-flight simulation, club selection, shot power/aim controls, score tracking, and touch-friendly controls.

## Development status
This is an early playable foundation, not a completed production golf simulator. Remaining work includes richer hole-by-hole course design, validated golf physics, putting-specific mechanics, hazards/rules, audio, accessibility, multiplayer, performance profiling, and iPad Safari testing.

## Run locally
Serve this directory over HTTP (ES modules require a local web server) and open `index.html`.

## Architecture
- `index.html`: standalone shell and HUD.
- `styles.css`: responsive club UI.
- `src/course.js`: procedural course geometry and hole definitions.
- `src/physics.js`: ball flight and ground response.
- `src/main.js`: scene, camera, game loop, gameplay, and scorecard.
