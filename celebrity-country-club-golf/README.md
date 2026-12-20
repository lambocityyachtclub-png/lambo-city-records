# Celebrity Country Club Golf

Standalone browser-based golf game candidate developed alongside LAMBO CITY.

## Guardrails
- This package is isolated from the LAMBO CITY runtime.
- It does not edit or import LAMBO CITY world, camera, player, input, collision, ALIVE, or marketplace systems.
- Uses Three.js 0.160.0 from the existing project CDN convention.
- The shared identity/avatar/permissions contract is documented in `IDENTITY_AVATAR_PERMISSIONS.md`. The golf game remains standalone and playable without ALIVE or cross-world login; future identity and appearance adapters must be optional. Privileged permissions must be enforced by a trusted server, never by client-side flags.
- No production deployment or live-world integration is authorized by this branch.

## Current engineering status
The current branch has a nine-hole course, standalone Three.js rendering, club selection, aim/power controls, a live nine-hole scorecard with par for each hole, round totals and restart, a club- and power-aware trajectory preview, directional wind indicator, live distance-to-pin display, live front/center/back green yardages and current-lie display, plus a last-shot carry/roll/distance feedback card, and a live caddie panel that estimates club/power from distance, lie, and wind with an optional one-tap recommendation, thirteen editable personal carry yardages saved locally, and selectable full/punch/pitch/chip shot profiles with matching flight previews, plus editable personal carry distances for driver, 3 wood, 5 wood, 4–9 irons, and four wedges stored locally on the player device, calibrated yard-based course coordinates, first-pass ball-flight and roll physics, contoured putting greens with gravity-driven break, synthesized shot and cup audio feedback, cup-capture logic, lie classification for fairway/green/rough/bunker, landing-surface friction, and water-hazard/out-of-bounds penalties with a drop at the previous safe lie. The flag responds visually to the wind indicator. The clubhouse arrival building now has a detailed façade, glazing, canopy, columns, sign and planting. The active hole also receives a Southern California coastal bluff environment with a Pacific Ocean horizon, cliff face, surf glints, wind-shaped coastal pines and native scrub; sky, haze and sunlight are tuned for a coastal atmosphere.

The course and physics are still a prototype. The full-power carry targets are 245 yd (driver), 215 yd (3 wood), 150 yd (7 iron), and 90 yd (wedge) under calm, level conditions. These targets are now expressed in the same world unit as course geometry: one world unit equals one yard.

A browser-run calibration page is available at `tests/calibration.html`. It checks full-power carry against the target values, a controlled 10-yard putt, a fast putt that should not be captured, landing-surface response, water-stop behavior, and downhill putting break. Serve this directory over HTTP and open the page in a modern browser. Passing this harness is not a substitute for visual gameplay testing or iPad Safari testing.

## Latest validation (2026-12-19)
The deployed source modules pass JavaScript ES-module syntax checks under Node.js 24. A separate engine-level verification run using Three.js 0.160.0 passed the following checks:
- Full-power carry: driver 244.0/245 yd, 3 wood 214.3/215 yd, 7 iron 149.3/150 yd, pitching wedge 89.6/90 yd.
- Controlled 10-yard putt capture and high-speed putt miss behavior.
- Rough landing-surface assignment and water-landing stop behavior.
- Directional wind influence on ball flight.
- All nine course builds produced finite geometry attributes (1,210 meshes generated across the nine individual course builds).

Engine checks now also confirm that full/punch/pitch/chip wedge shots produce distinct launch profiles and that personal carry overrides of 245, 180, and 120 yd produce approximately those carry distances. These are source/runtime-engine checks, not a full browser play-test. They do not establish that the rendered scene, controls, audio, or performance have been verified in desktop browsers or iPad Safari.

## Practice range addition (2026-12-19)
The three-bay practice range is integrated into the round HUD. Players can choose 100, 150, 200, or 250 yards, enter score-neutral practice mode, hit and reset practice shots, then return to the exact hole state with the scorecard and ball position preserved. The scene includes covered bays, mats, target greens, and distance rings. Source syntax checks passed; browser and iPad interaction testing remains pending.

## Latest player-help addition (2026-12-19)
The target panel displays approximate front, center, and back yardages using the modeled 15-yard green radius, plus current lie. After each completed shot, feedback reports estimated carry, roll, and remaining distance to the cup. These figures are in-game estimates based on the current simplified ball model.
Players can set their own average carry yardages for 13 clubs plus putter. The shot selector also now offers distinct full, punch, pitch, and chip profiles, and the trajectory preview uses the selected profile. These values are saved locally on the device, drive caddie suggestions, and are passed into the shot physics so ball flight reflects the entered bag distances. Default values remain the calibrated starting profile.
The in-round caddie panel now offers a transparent, optional club and power suggestion based on current pin distance, lie classification, and wind component. The player can apply the pick and still adjust aim/power manually. A local personal-bag panel lets players enter carry yardages for driver, 3 wood, 7 iron, and wedge; those values influence caddie recommendations and the shot carry solver. Full, punch, pitch, and chip shot profiles now use different launch loft/carry behavior, with the trajectory preview using the selected profile. Green lie classification now matches the 15-yard modeled putting surface. These are gameplay aids and should not be mistaken for professional fitting or guaranteed real-world distances.\n\n## Practice facility work
A modular three-bay driving range is integrated through `src/practice.js` and the in-round HUD. Players can enter the range, choose 100/150/200/250-yard targets, hit score-neutral practice shots, reset the ball, and return to the same hole with their ball position and scorecard preserved. The range has covered bays, hitting mats, target greens, and distance markers. This is source-level integration; visual and interaction testing in desktop browsers and iPad Safari remains outstanding.

## Remaining work
- Run the calibration harness in a real browser and correct any failures.
- Play-test all nine holes in desktop and iPad Safari.
- Run the browser calibration harness for carry, putting, landing-surface, hazard-stop, slope and directional-wind checks; then test hazard edge cases, out-of-bounds, and the complete scorecard/round flow on desktop and iPad Safari.
- Validate trajectory previews, directional wind, putting break, green contours, and audio in live play; improve camera behavior after testing.
- Complete scorecard, round restart, accessibility, and performance profiling.
- Validate the new coastal bluff, ocean horizon, and vegetation composition on desktop and iPad Safari; tune coastline placement and performance if needed.
- Add practice facilities, golf carts, tournaments, and ALIVE integration only after core play is reliable.

## Run locally
Serve this directory over HTTP (ES modules require a local web server) and open `index.html`. Open `tests/calibration.html` to run the browser physics checks.

## Architecture
- `index.html`: standalone shell and HUD.
- `styles.css`: responsive club UI.
- `src/course.js`: hole definitions and procedural course geometry.
- `src/physics.js`: ball flight, bounce, roll, and cup capture.
- `src/main.js`: scene, camera, game loop, gameplay, and scorecard.
- `tests/calibration.html`: browser-run shot-distance and putting checks.


## Golfer profile foundation (2026-12-19)
A local player profile now supports a display name, optional self-reported handicap index, and preferred handedness. It is versioned and stored on the current device only; it does not create an account, sync across devices, grant permissions, or change shot physics. Existing personal carry distances remain a separate local equipment profile. A shared avatar renderer, handed swing presentation, and account-backed sync remain future work.


## Full club bag milestone (2026-12-19)
The equipment system now includes a standard 14-club setup: driver, 3 wood, 5 wood, 4–9 irons, pitching wedge, gap wedge, sand wedge, lob wedge, and putter. Thirteen clubs have editable carry estimates; the putter remains a green-only rolling club. Existing saved values for driver, 3 wood, 7 iron, and pitching wedge are preserved when the expanded bag loads, while new clubs receive clearly labeled starting estimates. Personal yardages feed the ball-flight carry override and caddie club selection. These values are local to the current device and are not a professional fitting or measured performance record. The standard setup is currently fixed; player-specific club removal and alternate bag composition are future work.


## Short-Game Academy milestone (2026-12-19)
The practice facility now offers four stations: driving range, putting green, chipping green, and bunker practice. Each station has relevant target-distance presets and a default club/shot profile. Practice strokes do not affect the active round score, and entering/exiting preserves the golfer's course position and scorecard. A first bunker shot profile supports the practice station; advanced bunker physics, putting-break drills, scored challenges, and device play-testing remain future validation/work.


## Golfer improvement history milestone (2026-12-19)
The game now records shot outcomes locally on the current device: club, shot profile, starting lie, carry, roll, total distance, distance remaining to the active target, whether the ball was holed, and whether the shot was practice or course play. A collapsible progress panel summarizes recorded shots, practice shots, completed nine-hole rounds, average non-putter carry, average leave distance, putts recorded, proximity within 10 yards, and average completed-round score. The latest six shots are shown with their context. Data is stored in a separate versioned localStorage key, capped at 300 shots and 50 rounds; it is not account-backed, synced, or a certified handicap/statistics service.

## Golf cart driving milestone (source implemented; device play-test pending)
A modular two-seat electric club cart is available from the round HUD. Players can enter and exit without moving the golf ball or changing the score. Driving uses WASD/arrow keys on keyboard or on-screen touch controls, with acceleration, coasting, braking/reverse, steering, speed feedback, wheel rotation, and a follow camera. Water and out-of-bounds zones stop the cart; rough and sand reduce speed. The current course has no authored cart-path network, player avatar seating/animation, passenger controls, or AI traffic. Cart movement is a first playable traversal foundation and needs desktop/iPad Safari play-testing and course-specific path rules before it is considered finished.