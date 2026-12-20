# Celebrity Country Club Golf — Complete Experience Roadmap

## Product direction

Build a premium, believable golf-club experience rather than a bare shot simulator. The game should combine satisfying golf, understandable controls, a living private-club environment, personal style, equipment, hospitality, competition, and social play. Keep the nine-hole coastal Southern California course foundation and its original hole layouts intact while expanding the experience around it.

The real-world golf companion is a separate product. Do not make this game depend on companion-app GPS, accounts, or ALIVE services to be playable.

## Priority 0 — Core playability and controls

- Full 360-degree shot direction relative to the current ball-to-pin bearing.
- Camera follows the selected direction, so a player can turn around and deliberately aim away from the pin.
- Fine aim controls, clear shot guide, stable camera, and touch-friendly iPad controls.
- Optional drag-to-orbit camera, with a clear reset-to-target action.
- Show hole overview before tee shot; show pin position, front/center/back green distances, lie, wind, elevation, and carry/roll estimate without forcing a slow pre-shot ritual.\n- Live optional caddie card: transparent suggested club and power from yardage, lie, and wind; player always has final control. (First version implemented.)
- Personal carry profile for key clubs, editable and stored locally, used by the caddie and shot carry solver. (Expanded to a standard 14-club setup: 13 carry distances plus putter.)
- Shot types: full, partial, punch, chip, pitch, flop, bunker/splash, and putt, introduced with understandable controls. (Full, punch, pitch, and chip profiles are now implemented; flop and specialized bunker/splash remain planned.)
- Shot shaping: draw/fade, high/low trajectory, controlled power, and lie-aware club recommendations. (Wind/lie/distance caddie advice and personal carry yardages are implemented; deliberate draw/fade controls remain planned.)
- Ball behavior: realistic landing, bounce, roll, slopes, green contours, lip-outs, rough depth, bunker lies, water/out-of-bounds drops, and penalty rules.
- Putting: readable break/contour cues, distance control, optional beginner assist, and a no-assist skill mode.
- Scorekeeping: stroke play, match play, skins, stableford, mulligans only in casual modes, penalties, concessions, and full scorecard.
- Replays and shot history, with quick-play options to skip repeated animations.

## Priority 1 — Complete private-club day

- A premium golf cart with driver/passenger seating, steering, acceleration/braking, camera views, course paths, cart staging, and sensible cart restrictions. Walking remains available.
- Player avatar customization: face/body options, hair, hats, visors, sunglasses, gloves, shoes, shirts, polos, pants, shorts, belts, outerwear, and color/material choices. (A first local golfer profile foundation—display name, optional self-reported handicap, and handedness preference—is implemented; rendered avatar customization remains planned.)
- Golf bag, club presentation, headcovers, ball appearance, tees, towels, gloves, and equipment identity. (A standard 14-club selector and editable local carry profile are implemented; visual equipment customization and alternate bag composition remain planned.)
- Clubhouse arrival, bag drop, pro shop, locker-room / changing area, practice putting green, driving range, short-game area, starter and first-tee flow.
- Course marshal / caddie options, concise yardage and club advice, optional quiet mode, and pace-of-play settings.
- Ambient course life: believable golfer/NPC routines, cart movement, staff, maintenance, wildlife, clubhouse activity, weather shifts, and natural sound.
- Audio layers: strike sounds by club and lie, ball landing, cup, wind, ocean, birds, cart, clubhouse, crowd reactions, and optional music controls.

## Priority 2 — Competition, identity, and club culture

- Shared identity/avatar/permissions baseline is defined in [IDENTITY_AVATAR_PERMISSIONS.md](./IDENTITY_AVATAR_PERMISSIONS.md). Use one character foundation across golf, social spaces, and future LAMBO CITY integration; keep identity, appearance, membership, and authority separate. Human performers use player accounts with scoped role grants; NPCs are system-managed entities that may reuse compatible visual assets. The golf game remains playable without a cross-world login.

- Solo practice, quick round, full round, challenge modes, daily/weekly events, club championships, invitational events, and seasonal leaderboards.
- Multiplayer with turn-based play as a first-class option, plus simultaneous play where appropriate; private friend groups and spectator/replay tools.
- Golfer profiles, handicaps, skill progression, personal records, shot dispersion, fairways hit, greens in regulation, putts, scrambling, and scoring trends.
- Sponsor system: fictional founding partners first; sponsor placements on apparel, bags, carts, tee signage, scorecards, clubhouse displays, and event broadcasts. Real brand logos/names require permission or a licensing agreement.
- Sponsor challenges and rewards must be cosmetic or transparent; no pay-to-win equipment advantages.
- Pro shop with curated drops, club apparel collections, equipment cosmetics, tournament merchandise, and full catalog browsing rather than frustrating rotating-only availability.
- Club events: celebrity pro-am formats, charity/brand invitationals where properly represented, member-guest, team scrambles, closest-to-pin, long-drive, and hole-in-one celebrations.

## Priority 3 — Craft, creator tools, and future expansion

- Course preview and flyover, practice mode, camera/photo mode, shot replay, and shareable highlight clips.
- Course setup tools for pin positions, tee selection, weather, wind, difficulty, and casual/custom rounds.
- More coastal course environments and future destinations only after the current nine-hole experience is polished.
- Optional accessibility presets: simplified controls, larger UI, color-safe indicators, camera comfort settings, subtitles, and adjustable motion.
- Performance profiles for iPad Safari and desktop browsers; quality scaling must preserve the premium art direction.

## Practice facility milestone (implemented in source; preview validation pending)

- A dedicated three-bay driving range is integrated beside the clubhouse, with covered hitting bays, hitting mats, and marked 100/150/200/250-yard targets.
- Players can enter from the round HUD, choose a target distance, hit score-neutral practice shots, reset the ball, and return to the same hole with their ball position and scorecard preserved.
- A four-station Short-Game Academy is now integrated in source: driving range, putting green, chipping green, and bunker practice. Stations use score-neutral shots, distance presets, suitable default clubs/shot modes, and preserve the active round when entering/exiting. Full browser/iPad play-testing remains pending.
- More advanced putting-break challenges, bunker lie variation, shot dispersion statistics, and scored academy competitions remain follow-on work.

## Current implementation status

Implemented in the current prototype: nine-hole coastal course, basic full-swing flight/roll/putting, hazards and penalties, scorecard/round completion, 360-degree aim and drag-to-turn controls, optional wind/lie/distance caddie advice, editable personal carry distances for 13 clubs plus putter, distinct full/punch/pitch/chip shot profiles with trajectory preview, front/center/back green yardages, current lie display, and last-shot carry/roll feedback. The remaining roadmap items below are not yet implemented just because they are listed here.

## Player feedback themes to design against

Community discussions about golf games repeatedly surface the same avoidable frustrations: limited camera control and aiming precision; unclear or inconsistent swing feel; missing practice facilities and replays; thin character customization; weak caddie/NPC presence; poor sound and lifeless course atmosphere; clumsy menus; online connection/format limitations; missing shot types; unrealistic rough and putting behavior; and overcomplicated or intrusive pre-shot interfaces.

The design response is not to copy one game's control scheme. Offer both a satisfying accessible mode and a deeper skill mode, keep aiming and camera control predictable, make practice/replay easy to reach, make the club feel alive, and let players shorten or deepen the round to suit their mood.

## Delivery and scope guardrails

1. Preserve the current nine-hole course, physics calibration, and existing scorecard while fixing core controls.
2. Complete and test the golf loop before adding large decorative systems.
3. Add the cart, avatars/apparel, equipment, clubhouse, and sponsors as coherent modular systems—not one giant scene script.
4. Use original/fictitious sponsor identities until rights are secured. Never imply a real company sponsors the game without permission.
5. Keep production LAMBO CITY untouched. Golf work remains on its dedicated feature branch and preview deployments until separately reviewed.
6. Do not describe a feature as complete until it exists, works, and has been tested on the target devices.


## Full club bag milestone (source implemented; device play-test pending)
- The club selector and shot physics now cover a standard 14-club setup: driver, 3 wood, 5 wood, 4–9 irons, pitching wedge, gap wedge, sand wedge, lob wedge, and putter.
- Thirteen clubs accept personal carry yardages. The putter is green-only and remains a rolling shot with no carry input.
- The existing four saved carry values migrate forward automatically; new clubs use editable starting estimates. The caddie compares the full personal bag and uses those yardages for recommendations; shot launch uses the same personal carry values.
- This milestone does not yet support removing clubs, changing the club count, shafts/grips, or rendered bag/club models. Browser and iPad Safari play-testing remains required.


## Short-Game Academy milestone (source implemented; device play-test pending)
- Expanded the practice facility with four selectable stations: the existing three-bay driving range, dedicated putting green, chipping green, and practice bunker.
- Station-specific target distances and automatic starting club/shot profile help players enter the right kind of practice quickly.
- Practice attempts remain score-neutral. The player's current hole, ball position, lie, and scorecard are preserved on exit.
- The physics shot-profile set now includes a bunker practice shot profile. This is a first playable practice representation, not a complete sand-explosion simulation or measured real-world bunker model.
- Browser runtime validation and iPad Safari play-testing are still required before calling the facility fully tested.


## Golfer Improvement History milestone (source implemented; device play-test pending)
- Local shot history records club, shot profile, lie, carry, roll, total distance, remaining distance, hole/practice context, and holed result.
- A collapsible dashboard summarizes shot volume, practice use, completed rounds, average carry, average leave, putts, 10-yard proximity, and average round score.
- The most recent six shots are displayed. Storage is isolated from golfer identity and bag settings, bounded to 300 shots and 50 rounds, and remains device-local.
- This is a first personal feedback log, not a verified handicap index, strokes-gained engine, GPS measurement, or cloud account service. Browser/iPad QA and statistical calibration remain required.

## Golf cart driving milestone (source implemented; device play-test pending)
- Added a modular two-seat electric cart scene with body, roof, windshield, seats, wheels, and gold detailing.
- Enter/exit preserves ball position and score. Driving has acceleration, coasting, braking/reverse, steering, speed feedback, and a follow camera.
- Keyboard WASD/arrow keys and on-screen touch controls are supported. Water and out-of-bounds areas stop the cart; rough and sand reduce speed.
- Authored cart paths, player/passenger avatar rigs, NPC traffic, passenger interaction, and desktop/iPad Safari QA remain future work.