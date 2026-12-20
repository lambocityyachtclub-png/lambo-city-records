# Interaction Runtime Audit — Owner-Approved Live Baseline

**Audit date:** 20 December 2026  
**Source baseline:** `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`  
**Recovery ref:** `recovery/owner-approved-production-baseline-2026-12-20`  
**Scope:** Read-only inspection of the exact source commit deployed to the public production domains.

## Important correction to earlier planning notes

Earlier planning documents described the HQ video station and Career Center as if they were the only overlapping systems, and described several handlers too broadly. The exact live source has more nuanced guards already in place. This audit supersedes earlier assumptions when describing the current production runtime.

## Files inspected at the exact deployed commit

- `main.js`
- `engine.js`
- `input.js`
- `heroCareerCenter.js`
- `recordsHQElevator.js`
- `recordsHQMerchDetails.js`
- `stageVideo.js`
- `stageScreenMedia.js`
- `stageAudioZone.js`
- `stageMusic.js`
- `ambientMusic.js`

## Verified behavior

### Input layer

- `input.js` captures keyboard E into `window.__lamboCityInput.keys.e`.
- The iPad/mobile E button sets the same state true on `pointerdown` and uses a 200ms timer to set it false.
- The current mobile E control does not show a matching pointer-cancel / pointer-up release in the inspected handler.
- Keyboard keydown uses a capture-phase listener and sets the state; it does not reject `event.repeat` for E.
- Blur/visibility cleanup currently clears movement keys, but the inspected cleanup does not clear E or F.
- The phone F action is separately toggled in the input layer and must not be changed as part of E arbitration.

### Elevator

- The elevator has a keyboard keydown handler.
- When in its tight cabin interaction bounds, it calls `preventDefault`, `stopPropagation`, and `stopImmediatePropagation`, then opens its menu.
- It also independently reads the shared E state in its update loop for mobile/iPad activation and resets E after opening.
- It publishes `__lamboCityElevatorInRange` and `__lamboCityElevatorOpen` state flags.
- Its actual activation bounds are much tighter than the surrounding HQ video radius. Preserve the existing bounds and floor/travel logic.

### Records HQ performance video

- The Records HQ YouTube video station is distinct from the Grand Stage Jumbotron.
- Its E keydown handler checks its own range, the elevator state, and merchandise range before opening.
- Its click prompt uses the same guards.
- Its update loop hides the prompt while elevator or merchandise owns the local interaction.
- Do not describe this as a completely unguarded interaction: it already contains elevator and merch suppression logic.

### Merchandise

- The merchandise module has an independent keydown handler for E and also independently reads the shared E state in its update loop.
- It resets the shared E state after mobile activation.
- This dual dispatch path is a concrete source of possible duplicate or order-dependent behavior and should be normalized carefully.

### HERO Career Center

- The Career Center is at `(22.3, 21.0)` with a 5.5-unit activation radius.
- It reads shared E state in its update loop using its own `lastE` edge detector.
- It does not currently reset/consume the shared E state after opening.
- It publishes `__lamboCityHeroCareerInRange` and `__lamboCityHeroCareerOpen`.
- The Career Center sits inside the broad HQ video activation radius. The video module's prompt/keyboard guard does not currently include the Career Center state flag. As a result, while both are eligible, the Career Center and video may both respond to one keyboard E depending on listener/frame timing. Mobile behavior can differ because the elevator and merch modules consume the shared E state.

### Initialization/update ordering

- `main.js` stages the imports, with stageVideo earlier than recordsHQMerchDetails, heroCareerCenter, and recordsHQElevator.
- `engine.js` explicitly initializes systems in a fixed sequence, then its update loop iterates registered systems.
- A centralized arbiter must not assume that import order alone establishes ownership.
- Existing open/close behavior, audio side effects, floor restrictions, and per-system failure isolation must remain intact.

## Current risk assessment

The main issue is **fragmented ownership of the same E input**, not simply missing proximity guards everywhere.

- Keyboard E can be handled by multiple independent DOM keydown listeners.
- Mobile E is a shared state edge that more than one update loop can observe; some modules clear it and others do not.
- The mobile press currently relies on a timer release rather than a complete pointer lifecycle.
- Prompt visibility and activation ownership are not governed by one shared decision.
- The video station has useful existing elevator/merch guards, but no Career Center suppression.
- The elevator intentionally uses immediate event propagation control. A migration must preserve its priority without allowing it to bypass a future manager.

## Recommended implementation — staged, not a wholesale rewrite

### Stage 0: freeze and test the exact live baseline

- Keep the recovery ref immutable.
- Run baseline static checks/build and capture current behavior before editing.
- Do not use current `main` as the integration base; it is divergent from production.
- Do not merge divergent branches wholesale.

### Stage 1: central E ownership

Introduce a small interaction arbiter with explicit registration and deterministic priority. The manager should:
- Select one eligible interaction per frame from the player's live position/floor and open-modal state.
- Give elevator cabin interaction first priority.
- Resolve overlapping HQ interactions using explicit specificity/distance and a stable tie-break.
- Show only the selected prompt.
- Dispatch a single press edge once, for keyboard and touch.
- Reject key-repeat and stale prompt taps.
- Release held E on pointerup, pointercancel, lostpointercapture, window blur, and document hidden.
- Preserve click-to-open for all existing prompts, but validate ownership at click time.
- Ensure only the active modal handles Escape.

### Stage 2: migrate only verified E consumers

Expected initial scope:
- New `interactionManager.js`
- `input.js` (E edge lifecycle only; preserve movement and F/phone)
- `main.js` and `engine.js` (deterministic registration and manager lifecycle)
- `recordsHQElevator.js`
- `stageVideo.js`
- `recordsHQMerchDetails.js`
- `heroCareerCenter.js`

Before including any other system, inspect its exact live-source interaction path and explain the reason for scope expansion. Do not modify Floor 2 Studio merely because it contains controls; only include an actual conflicting E world interaction after proof.

### Stage 3: regression validation

Required checks:
- Exactly one interaction owner at every tested position/floor.
- One callback per keyboard E press, including held key and auto-repeat.
- One callback per iPad pointer tap, including quick taps and interrupted/cancelled touches.
- Elevator retains its existing tight activation zone, menu, floor selection, travel, and landing behavior.
- Video opens only in its current allowed Floor 1 zone and never from the elevator or merch zone.
- Career Center wins when its specific point is the active owner; no simultaneous video open.
- Merch still opens only at its existing location and does not steal elevator E.
- Prompts match the selected owner; hidden/stale prompts cannot open.
- Escape closes only the topmost active interaction.
- No stale global flags after leaving a zone, changing floors, or closing a panel.
- Radio, HERO stage performance, Jumbotron visuals, and official HQ video remain independent and unchanged.
- WASD, joystick, camera, F/phone, movement, and Floor 2 Studio remain unchanged.
- Desktop Chrome/Safari and iPad Safari testing. If physical iPad testing is unavailable, explicitly report that limitation rather than claiming it passed.

## Branch and PR reconciliation notes

At audit time, repository branch search returned 313 branch refs over four pages. There are many open PRs touching world runtime, startup, player input, Studio, visual systems, and other features. Relevant open PRs surfaced by focused searches include:
- The draft interaction arbitration planning PR.
- The open original-WASD restoration PR.
- Multiple Floor 2 MPC touch-routing PRs.
- A broader first-open startup repair PR.

These must be checked by exact head/base SHA and changed files before any implementation or integration decision. The existence of an open PR does not prove its changes are safe, current, or deployed.

Comparisons against the live deployed commit show:
- `main` is divergent (one commit ahead, nineteen behind); do not merge/reset from it as a shortcut.
- The earlier HERO direction branch is divergent and contains an additional Yacht Club identity document beyond the three HERO documents.
- The earlier interaction-spec branch is divergent and also contains that unrelated Yacht Club identity document.
- Therefore those documentation branches must not be merged wholesale into the live baseline. Port only reviewed documents through a clean branch if needed.

## Release safety

- No production aliases, deployment targets, or live code are changed by this audit.
- The owner-approved recovery branch remains the protected source baseline.
- Any runtime change must be isolated on a task branch created from the verified recovery commit, with a minimal diff and exact-source review.
- A preview and desktop/iPad regression review are required before any production release decision.
- Do not claim implementation is finished until the interaction manager is running in the preview and every required regression check has a recorded result.

## Disposition

This is a read-only audit and corrected implementation plan. No application runtime source, player behavior, media, geometry, HUD, Studio workflow, or production deployment was changed.
