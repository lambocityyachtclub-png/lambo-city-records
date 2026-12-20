# LAMBO CITY — Interaction Arbitration Implementation Spec

**Status:** Approved task direction; implementation is gated by the repository recovery/reconciliation requirements.  
**Scope:** Make one world interaction respond to one E action at a time, while preserving every existing interaction and location.

## Problem confirmed in current main source

The current world has multiple independent interaction paths:

- `input.js` records keyboard E in shared input state and the mobile E button briefly sets the same state.
- `recordsHQElevator.js` has its own keydown handler and explicitly stops propagation when it opens.
- `stageVideo.js` has a separate keydown handler for the Records HQ official YouTube performance station.
- `recordsHQMerchDetails.js` has both a keydown handler and a per-frame E-key edge detector.
- `heroCareerCenter.js` has its own per-frame E-key edge detector.
- These systems are initialized in stages by `main.js`, so event-listener order is not a safe interaction priority system.
- The Career Center point (22.3, 21.0) lies inside the broad Records HQ video activation radius (center 28, 22; radius 16). Therefore both can be eligible at the same time.
- The current E handling is split across event listeners and per-frame key-state readers. A single physical press can reach more than one independent consumer depending on initialization order and current state.

This is a real architecture issue, not simply a matter of changing prompt styling.

## Desired user experience

**One E press = one action.** The visitor should see one clear contextual prompt and activate only that interaction. No double-open, stacked modals, competing audio pauses, or accidental second action.

The same rule must apply to:
- Physical keyboard E.
- The on-screen iPad/mobile E button.
- Tapping an interaction's visible prompt.
- Closing a panel and immediately moving into another interaction area.

## Recommended architecture

Create one small `interactionManager.js` as the single owner of E-action dispatch.

### Registration contract

Each interactable registers a stable ID, a live eligibility/range signal, a priority or specificity score, a prompt descriptor, and an activation callback. The manager chooses exactly one active owner per frame.

Candidate initial registrations:
- `records-hq-elevator`
- `hero-career-center`
- `records-hq-performance`
- `records-hq-merch`

The manager should not own each feature's UI or business logic. It only arbitrates ownership and dispatches one activation.

### Selection rules

1. If a blocking modal/menu is already open, no new world E interaction may open.
2. The elevator owns E while its actual interaction state is active or its menu/travel state is open; preserve the existing elevator safety/priority rule.
3. Otherwise choose the most specific eligible nearby interaction, not the broadest proximity radius.
4. Where two non-elevator candidates are both eligible, choose the nearest interaction anchor; use a stable explicit priority only as a tie-breaker.
5. Only the winner's prompt is visible. Losing candidates remain eligible and become visible when the player leaves the winning range.
6. A tap on a prompt must pass through the same ownership check. A stale prompt cannot activate a non-owner.
7. An activation consumes the current E edge once. It cannot trigger another system during the same press/repeat/touch window.
8. Escape closes only the topmost active modal. It must not also trigger another interaction.
9. Leaving a feature's valid floor/range closes or hides it only according to its existing behavior; don't silently change floor access or interaction geometry.

The exact elevator eligibility shape must be confirmed from the full current controller before coding. Do not shrink its radius or move any interaction point as a shortcut.

## Input contract

- Keep `input.js` responsible for keyboard state, joystick, and mobile controls.
- Keep the mobile E button's visual design and existing location.
- Normalize keyboard and mobile E into one pressed/released edge.
- Prevent key repeat from creating repeated activations.
- Ensure a short mobile tap cannot remain stuck and that pointer cancel/blur/visibility changes release the action state.
- The manager is the only module that consumes E for world-interaction dispatch. Feature modules must stop registering independent E keydown handlers or independently edge-triggering the shared E state after migration.
- Do not change WASD, joystick, phone F, camera, or movement behavior.

## Modal and audio coordination

- Keep each feature's modal implementation and close behavior unless a minimal change is required to support ownership.
- Expose a consistent open/closed state to the manager.
- Do not allow two interaction modals to open together.
- Preserve existing behavior for ambient Radio, HERO stage performance, Jumbotron visuals, and official Records HQ YouTube playback.
- If opening/closing a modal currently pauses/resumes audio, preserve the prior user state rather than blindly starting audio that the user had paused. This is a separate regression check; only make the smallest required change.

## Approved file scope for the eventual implementation PR

Expected minimum:
- `input.js` — normalize E press/release edge only if needed.
- New `interactionManager.js` — sole arbitration owner.
- `main.js` — register/init/update the manager in a deterministic order.
- `recordsHQElevator.js` — register elevator eligibility/open state and remove duplicate E dispatch, preserving elevator behavior.
- `stageVideo.js` — register performance station and remove its independent E listener.
- `recordsHQMerchDetails.js` — register merch interaction and remove duplicate E dispatch.
- `heroCareerCenter.js` — register Career Center and remove duplicate E dispatch.

No unrelated files should be touched. If source inspection reveals another E-driven interactable that shares these zones, add it only after documenting why it belongs in the same interaction arbitration scope. Any scope expansion must be explained in the PR.

## Required tests and acceptance criteria

Automated/unit or lightweight browser tests should verify:
- At most one owner is selected for any player position/state.
- Exactly one callback runs for one E press.
- A held key and keyboard auto-repeat do not re-trigger.
- One mobile E tap produces exactly one action and releases cleanly.
- Elevator retains priority in its true interaction state.
- Career Center wins over the broad HQ performance radius when it is the more specific/nearer eligible target, unless elevator state legitimately owns E.
- Merch and performance station activate only in their intended areas.
- Stale/hidden prompts cannot activate.
- Escape closes only the active top modal.
- Floor changes and leaving a zone do not leave stale prompts or modal flags.
- Existing elevator travel, official video, merch browse panel, and Career Center all still work independently.
- iPad Safari touch behavior is verified on device or explicitly marked not yet verified.

Regression checks must also confirm:
- WASD, joystick, and phone F remain unchanged.
- Floor 2 Studio is untouched.
- No stage, world geometry, camera, collision, or HUD layout changes.
- Radio, stage performance, and Jumbotron playback retain their current behavior.
- No production aliases or deployments are changed.

## Recovery and release gate

The repository's `PROJECT_GUARDRAILS.md`, `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`, and `docs/PROJECT_CAPABILITY_LEDGER.md` currently record that no owner-approved rollback point exists and the complete branch-head reconciliation is not finished. Therefore this spec does **not** authorize immediate runtime edits or deployment.

Before the implementation branch is cut:
1. Verify current production aliases and deployment commit again.
2. Establish an owner-approved recovery point through the documented preservation process; do not assume the current live deployment is that point.
3. Complete the required branch/head and relevant capability reconciliation, including interaction-related candidate branches.
4. Update the capability ledger with the interaction systems' source provenance and runtime registration.
5. Create a task-specific branch from the verified integration baseline.

Then implement only this task, run checks, inspect the complete diff, produce a preview, and request owner review of the exact candidate. Production remains untouched unless the owner later approves that exact release.

## Current disposition

This file captures the agreed implementation design and test contract. No application runtime source, interaction behavior, geometry, deployment, or production alias was changed.

## 2026-12-20 baseline verification addendum

A fresh read-only GitHub/Vercel check was performed before any runtime implementation:

- All branch pages were enumerated: **311 branch refs** (100 + 100 + 100 + 11). This supersedes the older 274-branch count in the existing reconciliation-status document.
- The repository's Git tag refs query returned **no tags**.
- Open pull requests currently total **110** (100 on page 1 and 10 on page 2). The older 94-PR figure is stale.
- The current GitHub `main` head observed during this check is `0cc25588ead123aa4e6a9f818ed91a5bed1ae006`.
- Both public domains, `lambocityrecords.com` and `www.lambocityrecords.com`, currently resolve to Vercel deployment `dpl_4PSFdLjrhaRpx4zPfCydHjALAXYS`, READY / production, from `integration/runtime-repair-candidate-2026-12-05` at `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`.
- That exact source is PR #255, still open and draft. Its body records founder authorization for the scoped candidate and says final release approval and complete gameplay/iPad verification remain outstanding. Treat the commit as the protected live-site baseline, **not** as an owner-approved rollback point.
- Comparing the live commit with current `main` shows they are diverged: live candidate is 19 commits ahead and 1 behind main. Its eight-file diff includes startup-failure isolation in `main.js`/`engine.js`, camera disposal, explicit Three.js injection in `characterWardrobeSystem.js`, CI coverage, and supporting documentation/tests. Do not start the eventual runtime interaction implementation from `main` alone or overwrite these live runtime repairs.
- The interaction-specific modules reviewed so far are not among those eight changed files. The next implementation audit must still verify their exact source at the protected live commit and inspect every caller/registration before editing.
- PR #273 remains a draft documentation-only plan; it is not a runtime fix. The preview deployments generated from documentation branches are not the public production domains.

**Decision:** No production alias, deployment, source file, or existing branch was changed during this check. The interaction implementation remains blocked until the project owner explicitly identifies an approved recovery point and the required capability/branch reconciliation is complete. When that gate is satisfied, build the task branch from a verified integration baseline that preserves the current live startup repairs and any newer approved mainline work; do not blindly branch from either side of the divergence.

## 2026-12-20 deeper live-source interaction findings

A second source pass was performed against the exact protected live commit `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`, not only current `main`.

Additional findings that change the eventual implementation scope:

- `recordsHQFloor3Experience.js` is another active E-key consumer. It selects the nearest executive room and independently reads `window.__lamboCityInput.keys.e`; it must be included in the arbitration plan. It also clears the shared E state after opening, which can make behavior depend on update order.
- `heroMentorInteraction.js` is a click-prompt interaction tied to HERO's post-performance state; it does not currently consume E. It should be checked for prompt conflicts, but it must not be converted to E without a separate product reason.
- `stageVideo.js` already suppresses its prompt/action when elevator or merch is active, but it does not check the HERO Career Center or Floor 3 experience state.
- `recordsHQMerchDetails.js` has both a keyboard keydown handler and a separate per-frame shared-input edge detector. The duplicate dispatch paths must be consolidated.
- `heroCareerCenter.js` uses the shared input E state in its update loop and does not currently coordinate with the broad stage-video activation area.
- `recordsHQElevator.js` handles E through a keyboard keydown listener and stops propagation. It does not consume the shared mobile E state through the same path as the other modules.
- `stageVideo.js` also opens from a keyboard keydown listener. The mobile E button in `input.js` sets `keys.e` for 200 ms; it does not synthesize a keyboard event. Therefore keyboard and iPad currently do not activate all of these interactions consistently.
- `recordsHQFloor3Experience.js` and the Career Center / merchandise systems consume shared E state in their frame updates; stage video and elevator listen for keyboard events. Event-listener order and update order are not a reliable substitute for a single dispatcher.

### Updated implementation scope

The eventual single-owner interaction layer must cover at least:
- Records HQ elevator.
- Records HQ official performance video station.
- Records HQ Floor 1 merchandise panel.
- HERO Career Center.
- Records HQ Floor 3 executive experience.

It must also preserve and account for click-only prompts such as HERO Mentor without forcing them onto E. The manager should support late registration because Floor 3 modules are loaded dynamically after the initial world startup.

### Updated acceptance tests

Add tests for:
- Floor 3 executive room activation never colliding with elevator travel/landing interaction.
- Stage video never opening simultaneously with Career Center or Floor 3 executive experience.
- Merch keyboard and mobile activation each dispatching exactly once.
- Elevator and stage video working from the mobile E button as well as keyboard E, if that is the intended existing control affordance.
- Dynamic Floor 3 module registration/unregistration and floor transitions.
- HERO Mentor's click prompt and existing post-performance availability remaining unchanged.

This deeper pass still did not change runtime source. It supersedes the earlier four-item candidate list in this spec.

## Final scope correction after live-source audit

The earlier "Approved file scope" list must be read with this correction:

- Add `recordsHQFloor3Experience.js` to the minimum expected runtime scope because it independently consumes the shared E key.
- The interaction manager must support dynamic registration/unregistration for Floor 3 because its experience module is loaded after the initial startup stages.
- Keep `heroMentorInteraction.js` click-only unless a separate overlap audit proves its prompt competes with another active prompt. Preserve its post-performance availability and content.
- Route all interaction prompt clicks through the same ownership validation as E dispatch; do not allow a stale prompt's direct callback to bypass arbitration.
- Keep `input.js` responsible for keyboard/mobile state normalization. The manager should consume one pressed edge and feature modules must no longer independently consume the same E edge.

The exact implementation file list must be re-confirmed against the selected integration baseline immediately before coding. Do not copy this list blindly if current source registrations have changed.
