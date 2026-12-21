# ALIVE — Controlled Preparation Scheduling V1

**Status:** Candidate implementation; preview and owner acceptance required before release.

## Authority boundary

ALIVE's runtime scheduler has one narrowly scoped authority: queue and coordinate explicitly requested optional destination-preparation jobs. It does not control the per-frame world update loop and cannot pause, unload, throttle, or initialize arbitrary world systems.

The scheduler accepts only the named spatial areas: Dock, Records HQ, Grand Stage, and City. It requires a stable task ID, an authorized area, and an explicit preparation function. Duplicate in-flight IDs share one promise. Queue size and concurrency are bounded. Failed jobs reject their caller, are counted, and do not prevent later jobs from running.

## Priority and device budget

The current ALIVE spatial plan determines queue order:
- Active area: priority 100
- Predicted next area: priority 80
- Nearby area: priority 55
- Other authorized area: priority 15

Concurrency is read from the device budget in the current plan and clamped to one through three. Missing or invalid measurements default to one. A running task is never forcibly interrupted if the device budget later decreases.

## Current integration

The existing Records HQ Floor 3 and rooftop demand-load entry point now submits preparation work through this scheduler. Existing floor selection, destination-load deduplication, module validation, initialization order, and error propagation remain in place. Floor 2 Studio is not a scheduler target and is not modified.

## Explicit non-goals

- No system update throttling or pausing.
- No unloading or disposal of scene assets.
- No change to water, dock, stage, audio, camera, player controls, collision, or geometry.
- No change to existing staged world startup.
- No automatic retry, production deployment, or permission expansion.
- No new dependencies, network services, or external AI.

## Verification

The scheduler test suite covers device concurrency limits, active-area priority, duplicate task IDs, failure isolation, area authorization, and immutable diagnostics. The integrated project checks and a real iPad Safari acceptance pass are still required before calling the milestone release-ready.
