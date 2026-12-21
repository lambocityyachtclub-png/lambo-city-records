# ALIVE — Dock-First Adaptive Activation V1

**Status:** Candidate implementation; automated checks and iPad preview acceptance required before release.

## Purpose

HERO starts in the dock area, so the dock is the first active destination—not an optional destination to be loaded later. The existing synchronous boot continues to initialize input, collision, HERO, camera, renderer, and the animation loop first. Immediately after that core boot, ALIVE now loads and initializes the three essential dock-world modules before the remaining staged world add-ons:

1. Water surface
2. Structural dock
3. Dock-to-HQ path

The dock path initializes after the structural dock because it opens the existing rail for the path connection.

## Readiness contract

The new readiness controller reports the availability of the synchronous controls foundation and the three dock essentials. It publishes an immutable snapshot to `engine.context.aliveDockReadiness` and `window.__lamboCityDockReadiness`. The adaptive spatial plan also exposes that snapshot, and the optional `?alive=1` diagnostics show the dock-core state.

If an essential import or initialization fails, the state becomes explicitly degraded and the existing startup failure isolation remains in force; optional world startup continues.

## Protected boundaries

- No player spawn, camera, joystick, keyboard, collision, or movement changes.
- No water geometry, shader, wave math, or update cadence changes.
- No dock geometry, dimensions, path placement, or collision changes.
- No change to the interaction manager or existing interaction arbitration.
- No unloading, throttling, or pausing of existing systems.
- No Floor 2 Studio, HQ floor, stage, yacht, or Convention Center source changes.
- The remaining world add-ons retain their existing staged order after the essential dock core.
- No new dependencies, network services, or external AI.

## Verification

Automated tests cover dock-core readiness transitions, degraded startup, immutable diagnostics, and exposure of readiness in the spatial plan. Full CI and an iPad Safari preview pass are required before release.
