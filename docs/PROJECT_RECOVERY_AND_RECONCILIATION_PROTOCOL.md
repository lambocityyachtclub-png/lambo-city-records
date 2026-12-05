# LAMBO CITY — Project Recovery & Reconciliation Protocol

**Status:** Mandatory development policy  
**Applies to:** ChatGPT, coding agents, ALIVE workers, contributors, and maintainers  
**Scope:** Every restoration, integration, release, and substantial development task

## Purpose

LAMBO CITY is a long-running project whose work is distributed across production deployments, parallel Git branches, source modules, tests, and canonical blueprints. A healthy production deployment is not necessarily the complete project. A single branch is not necessarily the complete project. This protocol prevents a partial snapshot from being mistaken for the full body of approved work.

## Read before acting

Every agent must read:
- `PROJECT_GUARDRAILS.md`
- `LAMBO_CITY_NORTHSTAR.md` and `LAMBO_CITY_MASTER_BLUEPRINT.md` (or the current canonical locations recorded in the repository)
- `LAMBO_CITY_FIVE_STEP_MASTER_ROADMAP.md`
- `docs/LAMBO_CITY_CREATIVE_DIRECTION_AND_HARD_ROLLOUT.md`
- `development/blueprints/departmentCatalog.json`
- `development/blueprints/dependencyGraph.mjs`
- Relevant department blueprints, implementation status, tests, and change history

If a canonical file is missing on the checked-out branch, search all branches and document the canonical source. Do not silently substitute a guessed document or assume a missing file means the project direction no longer applies.

## Full inventory is required

Before restoration or broad integration, build a branch/deployment inventory:
- Enumerate every branch page and relevant tag; pagination must be exhausted.
- Capture branch name, head SHA, last commit, ancestry/merge base, and unique commits.
- Inspect production and preview deployments, including commit SHA, branch metadata, timestamps, state, and aliases.
- Compare relevant branches against current production and the last owner-approved recovery point.
- Inspect changed files and commit diffs for relevant work; do not rely on branch names alone.
- Search all major capability areas, including world and districts, Convention Center, waterfront, HQ, stage/HERO, characters, Studio, creator ecosystem, ALIVE, tests, and blueprints.

Create a capability ledger with these fields:

| Field | Required content |
|---|---|
| Capability | Feature or experience |
| Intended behavior | Canonical blueprint requirement |
| Existing implementation | Actual source paths and runtime registration |
| Provenance | Branch, commit SHA, PR, deployment |
| Status | Runtime-connected / code-only / partial / planned / experimental / superseded / unverified |
| Dependencies | Imports, registries, assets, APIs, data, controls |
| Verification | Tests and real-device checks actually performed |
| Integration decision | Integrate / retain separately / defer / superseded, with reason |

The ledger must distinguish source-code existence from runtime activation. A passing isolated test is not proof of a working in-world experience. Keep the canonical ledger at docs/PROJECT_CAPABILITY_LEDGER.md and update it before each integration and release decision.

## Reconciliation rules

1. Preserve the current production deployment and every existing recovery branch during the audit.
2. Create a new integration branch from a verified current baseline. Never use production as a workspace.
3. Never reset the project to an old commit merely because it builds.
4. Never mass-merge all branches. Branches may be divergent, stale, experimental, or incompatible.
5. Reconcile one capability at a time after comparing full diffs, dependencies, tests, runtime registration, and blueprint intent.
6. Preserve unique work from all branches. If code is not ready to integrate, retain it and record why it is deferred.
7. Resolve duplicate implementations by evidence and owner-approved direction, not by branch recency alone.
8. Do not delete or disable existing functionality without explicit owner approval for that specific removal.
9. Keep a provenance log for every integrated capability.
10. If the audit is incomplete, state that it is incomplete. Never claim “everything restored” prematurely.

## Protected project invariants

Unless the owner explicitly approves a scoped change, preserve the approved world geography and format; Convention Center and runway; marina, dock, yacht, Yacht Club and boardwalk; Records HQ and its access rules; Grand Stage, Jumbotron and HERO performance; player movement, camera, input and collision; existing Studio workflows; ALIVE identity, companion, privacy and owner-control boundaries; and iPad/mobile Safari compatibility.

Use the canonical source and actual runtime to confirm exact behavior. Do not infer implementation from a roadmap.

## Release gate

A release candidate is eligible for owner review only when:
- The capability ledger identifies every known branch contribution and its disposition.
- The full integration diff has been reviewed.
- Relevant automated tests and build checks have passed, with failures disclosed.
- Protected world invariants have been checked.
- Runtime registration and dependent workflows have been verified.
- Any unverified manual device checks are explicitly listed.
- A new safety point exists without overwriting older recovery points.

Production deployment requires explicit owner approval of the exact integrated candidate. A successful build or READY deployment does not prove visual correctness. The owner must be able to inspect the result on device and retain the previous working recovery point until they approve a new one.

## Required agent handoff

Every agent handoff must report:
- Production SHA/deployment that was preserved.
- Integration branch and candidate SHA.
- Branches and blueprints inspected, including pagination status.
- Capability ledger location.
- Integrated, deferred, conflicting, and unverified work.
- Tests actually run and results.
- Whether production was changed (default: no).
- Exact next safe action.

**If uncertain: stop destructive work, preserve every source of truth, and continue the inventory.**
