# LAMBO CITY Standard v1 — Milestone 2: Protected Playable-World Proof

**Status:** Source-audited evidence package; Preview-only; owner review required.  
**Date:** 2026-12-31  
**Branch:** `alive/protected-playable-world-proof-2026-12-31`  
**Verified production source:** `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`  
**Related Standard v1:** PR #322 (`alive/lambo-city-standard-v1-2026-12-31`)  
**Related guest identity candidate:** PR #320 (`alive/guest-mini-me-preview-2026-12-30`)

## 1. Purpose and safety boundary

This milestone establishes a source-backed record of the playable world that must be preserved before more gameplay and ALIVE work is layered onto it. The branch was created directly from the verified production deployment commit above, not from current `main`, PR #320, or a reduced preview.

This milestone changes documentation only. It does not change runtime code, world geometry, controls, player or HERO models, audio, Studio, data, credentials, environment settings, Vercel configuration, production aliases, or the live deployment. No merge or production deployment is authorized by this evidence package.

## 2. Baseline identity and repository integrity

- Production deployment commit: `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`.
- Production deployment ID previously verified: `dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd`.
- Production aliases: `www.lambocityrecords.com`, `lambocityrecords.com`, and `lambo-city-records.vercel.app`.
- The recursive Git tree at the production commit contains 332 paths and is not truncated.
- The current `main` ref is divergent from this production baseline (previously verified as 2 commits ahead / 20 behind). It is not an acceptable full-world Preview base.
- PR #320 independently compares as 9 commits ahead / 0 behind this exact production commit, with exactly five changed files, 855 additions, and zero deletions.
- This proof branch starts at the exact production SHA and contains this single evidence document.

## 3. Protected playable-world inventory

The following runtime source files exist at the verified production baseline:

| Area | Source evidence | What must be preserved |
|---|---|---|
| Startup and orchestration | `main.js`, `engine.js` | Existing system registration, ordered staged loading, isolated optional-system failure handling, animation loop |
| Scene and rendering | `scene.js`, `renderer.js`, `deviceGraphics.js` | Three.js scene, existing rendering pipeline, device-aware quality profiles and adaptive pixel ratio |
| Player and camera | `player.js`, `camera.js` | Existing player model, movement integration, third-person follow/orbit camera and HQ camera behavior |
| Controls | `input.js` | Keyboard movement, E interaction, F Citizen Phone, mobile joystick and mobile action controls |
| Collision and interaction | `collision.js`, `interactionManager.js` | Waterfront walkable-surface limits, stage barriers, HQ floors/elevator boundaries, one-owner interaction arbitration |
| Core world | `world.js`, `water.js`, `dock.js`, `dockPath.js`, `marina.js`, `yacht.js` | Existing marina, shore, dock, yacht and stage geography |
| Stage and audience | `festivalStageUpgrade.js`, `festivalStageArchitecture.js`, `festivalStageFinishing.js`, `festivalAudienceZone.js`, plus stage media/audio/effects modules | Existing stage, screen/Jumbotron layers, audience/security access, media and performance systems |
| Records HQ | `recordsHQ*.js`, `elevator.js`, `floor2*.js` | Existing HQ, elevator, official Floor 2 Studio and instrument/recording experiences |
| Convention Center and district | `conferenceCenterDistrict.js`, `conventionCenterMonumentalLuxury.js` | Existing Convention Center and district layers; expand rather than replace |
| Dock and character life | `npc.js`, `characterSystem.js`, `dockLife.js`, HERO systems | Existing character/NPC and HERO experiences |
| Diagnostics | `performanceMonitor.js` | Opt-in `?perf=1` diagnostics for frame rate, frame time, draw calls, triangles, resources and world-ready timing |

The baseline HTML imports Three.js 0.160.0 through an import map and starts `main.js` as a native ES module. The current runtime is not a React/TypeScript/bundler application; future work must preserve this architecture unless separately approved.

## 4. Startup and playable-world findings

### Verified in source

1. `engine.init()` synchronously initializes the scene, camera, renderer, input, collision and player-facing core before optional world modules are loaded.
2. `main.js` loads optional world systems in 16 ordered stages. Modules within a stage are imported together, then initialized in their declared order, yielding between module initializations.
3. Import, validation and initialization failures are recorded in `window.__lamboCityStartupFailures`; failed optional systems are isolated so later systems can still attempt to load.
4. The runtime publishes startup progress and status through `window.__lamboCityStartupProgress` and `window.__lamboCityStartupStatus`.
5. The world-ready flag is set after all declared startup stages finish. If any optional module failed, status becomes `degraded` rather than `ready`.
6. Floor 3 and rooftop are separately prepared when requested; they are not evidence that every destination is already initialized at initial load.
7. The camera source documents a unified third-person exploration camera and pointer orbit; on touch devices, the left-side area is reserved for the movement joystick.
8. Collision source defines explicit connected walkable surfaces, stage/audience barriers and HQ floor/elevator boundaries. These are movement rules, not a replacement for visible geometry.
9. The existing performance monitor exposes an opt-in overlay and renderer/resource metrics; the renderer adjusts pixel ratio based on sustained frame time within the selected device profile.

### Important interpretation

The `__lamboCityWorldReady` flag means the declared startup stages completed. It does not, by itself, prove that every module succeeded, every asset is visually present, the world is fully interactive, or the device meets the frame-rate target. Acceptance must inspect both startup status and failure records, then verify the rendered world and interactions on supported devices.

## 5. Guest-first ALIVE companion candidate — exact boundary

PR #320 is a separate isolated candidate based on the same verified production baseline. Its exact diff is:

- Added `alive/identity/guestIdentity.js`: validated guest identity and companion data, local browser persistence, and validated JSON import/export.
- Added `aliveWorldCompanion.js`: Citizen Phone companion panel and a simple editable 2D portrait preview.
- Added `development/tests/guestIdentity.test.js`: unit tests for creation, normalization, local persistence, backup/restore, invalid data and storage failures.
- Added `docs/ALIVE_GUEST_MINI_ME_PREVIEW_1_0.md`: user-facing scope and limitation record.
- Modified `input.js` additively: adds MY ALIVE to the existing Citizen Phone and prevents world keydown controls from consuming keys while the panel is open.

The PR reports 198 automated tests passed in Development Engine Tests and World System Checks passed on the final candidate SHA. The interaction-manager browser fixture was skipped. The Vercel Preview was READY. These are automated and deployment checks, not manual desktop or iPad Safari acceptance.

### What the candidate actually provides

- Guest-first identity record without account creation.
- Editable display name, appearance choices, personality traits and short vision statement.
- Live 2D portrait-style preview.
- Local browser save/restore and explicit JSON backup import/export.

### What it does not provide yet

- No 3D digital human or replacement of the existing player/HERO/NPC models.
- No photo-based likeness capture, face recognition, biometric inference or voice cloning.
- No cloud account, cross-device sync, encrypted vault, AI conversation, memory archive, friends/following or full data-permissions dashboard.
- Local browser storage is not an encrypted vault; browser/device access and exported backups remain the user's responsibility.

This is a deliberate foundation, not a completed 3D mini-me or complete ALIVE companion. Keep the existing player and HERO identities intact while the 3D character integration is designed and separately tested.

## 6. Performance evidence and unresolved acceptance

The previously captured live `?perf=1` baseline reported approximately:

- 11 FPS and 89.6 ms frame time in one sample.
- 5,780 draw calls and 341,766 triangles.
- 2,794 geometries, 85 textures and 53 programs.
- 177 ms TTFB, 343 ms FCP and 820 ms World Ready in that sample.

A later sample reported 11 FPS / 91.5 ms, 5,818 draw calls, 347,632 triangles, 2,327 geometries, 78 textures and 205 programs; World Ready was 6,807 ms. These are historical observations, not a fresh measurement made by this documentation-only branch. Differences between samples show why a repeatable device-and-scene test is required.

The Standard v1 target is stable 30 FPS on the agreed supported iPad Safari device. The current source includes adaptive pixel-ratio behavior, but the existence of that adaptation does not establish that the target is met. Do not meet a performance target by silently removing world landmarks, reducing artistic intent, or substituting a reduced preview.

## 7. Acceptance matrix

| Gate | Current evidence | Status |
|---|---|---|
| Correct full-world source baseline | Production deployment SHA and recursive source tree verified | PASS — source identity |
| Existing runtime architecture inventoried | Startup, engine, scene, renderer, input, player, camera, collision and interaction sources reviewed | PASS — source audit |
| Existing landmark/system inventory | Core world, stage, dock, HQ, Studio, Convention Center and character systems identified in production tree | PASS — source inventory; visual presence not device-verified |
| Guest identity logic | PR #320 exact five-file diff reviewed; unit tests and workflow results recorded | PASS — automated candidate checks |
| Existing phone and mobile controls | Additive source diff reviewed; browser interaction fixture was skipped | NOT YET VERIFIED — manual interaction |
| Full-world rendered preservation | No desktop/iPad visual session captured in this milestone | NOT YET VERIFIED |
| iPad Safari movement, camera and touch | No physical-device test evidence attached | NOT YET VERIFIED |
| 30 FPS supported-device target | Historical samples are below target; no new controlled benchmark | NOT MET / NOT YET RETESTED |
| All optional systems healthy at startup | Startup failure/status telemetry exists; no current runtime failure report captured | NOT YET VERIFIED |
| Production safety | This branch is documentation-only and based on production source | PASS — scope and branch boundary |

## 8. Required next verification sequence

1. Open the Preview built from the exact production baseline plus the narrowly scoped candidate; verify that the complete world—not a reduced or current-main reconstruction—is present.
2. Verify initial load, startup status, failure list, and that the stage, dock, yacht, HQ, stores, Convention Center, existing characters and Jumbotron remain visible.
3. Verify keyboard movement, E interaction, F phone, mobile joystick, camera orbit, collision boundaries and leaving/re-entering interactive areas.
4. Verify the Citizen Phone's existing Studio and Meeting actions before and after opening/closing MY ALIVE.
5. Verify mini-me create/edit/save/restore/export/import and confirm no personal profile is transmitted to a server.
6. Run a repeatable performance capture on the agreed iPad Safari device, recording device model/iPadOS/Safari, quality tier, viewport, location/scene, warm-up duration, median and low-percentile FPS/frame time, draw calls, triangles, resource counts, world-ready duration and startup failures.
7. Record screenshots/video and test results against each Standard v1 gate. A READY deployment or passing unit suite alone is not acceptance.

## 9. Release decision

**Milestone 2 source audit is complete; full playable-world proof is not yet accepted.** The production baseline is identified, core systems are inventoried, the guest-first candidate's actual capabilities and limits are recorded, and the performance gap is explicit.

This milestone does not merge PR #320 or PR #322, does not merge this branch, and does not deploy or change production. The next engineering work should be the controlled Preview/device verification and evidence capture, followed by narrowly scoped fixes only where the evidence identifies a real defect.
