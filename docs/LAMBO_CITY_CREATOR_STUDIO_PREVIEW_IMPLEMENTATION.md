# LAMBO CITY Creator Studio — Preview Implementation Notes

Status: isolated Preview candidate; not merged or deployed to production.

## Property and access

- Candidate location: existing Music Estate at world position X=-16, Z=-20.
- This is a Preview candidate, not a permanent property reassignment.
- The existing estate positions and the other four waterfront estates remain unchanged.
- The existing timber approach runs from the central dock toward the Music Estate's east-side wall.
- The Music Estate shell now has a 2.2-unit east-side pedestrian opening aligned with that timber approach.
- Movement boundaries include the five existing estate approaches, but only the Music Estate candidate receives an open interior footprint.
- The Creator Studio doorway has matching visual and collision openings. Side walls remain collidable.
- Creator Estate remains reserved for the separate Fashion Atelier candidate in PR #268.

## Studio product boundary

- The cabin is a public-facing Creator Studio experience, not a second DAW or a duplicate Records HQ.
- Its workstation opens the existing shared StudioDAWApp in the current browser session.
- The shared Floor 2 Studio/audio/recording core remains the single production engine.
- Records HQ Floor 2 remains the one official exclusive Records studio.
- This Preview does not grant Records artist status, private HQ access, property ownership, or special campus privileges.
- No license gate, checkout, payment, purchase, or account entitlement is activated in this milestone.

## First-playable performance direction

The user's priority is that a new player should be able to move in the world as early as possible, without waiting for every district and optional experience to finish loading.

The next dedicated performance milestone must:
1. Measure the current time from navigation to first visible frame, first responsive movement, and full world readiness on desktop and iPad Safari.
2. Preserve the current production world and establish a repeatable baseline before optimizing.
3. Keep the player controller, camera, collision, spawn surface, and immediate surroundings available first.
4. Prioritize assets and interactions by the player's active zone; load distant districts and optional experiences in the background.
5. Keep current visuals and interactions intact; do not solve load time by stripping the world or lowering quality without approval.
6. Report first-playable time separately from full-world-ready time, so users can move while the rest of the world continues loading.

No broad startup-order rewrite or performance-quality reduction is included in this Creator Studio milestone.

## Release gates

- Exact-head automated checks pass.
- Vercel Preview is READY for the exact PR head.
- Manual desktop and iPad Safari review confirms the timber path, doorway clearance, interior movement, and workstation interaction.
- Owner approval is required before merge or production deployment.
