# Mandatory agent instructions for LAMBO CITY

Before inspecting, planning, editing, testing, merging, restoring, or deploying this repository, read these files in order:

1. `PROJECT_GUARDRAILS.md`
2. `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`
3. `LAMBO_CITY_NORTHSTAR.md`
4. `LAMBO_CITY_MASTER_BLUEPRINT.md`
5. `docs/LAMBO_CITY_FIVE_STEP_MASTER_ROADMAP.md`
6. `docs/LAMBO_CITY_CREATIVE_DIRECTION_AND_HARD_ROLLOUT.md`
7. `development/blueprints/departmentCatalog.json`
8. `development/blueprints/dependencyGraph.mjs`
9. The relevant department blueprints, source modules, tests, and change history.

## Never assume one branch is the whole project

The current production deployment and `main` are safety anchors, not proof that all previously built work is present. Enumerate every page of Git branches and relevant deployments. Compare branch heads, commit ancestry, unique changed files, and deployment evidence. Preserve unique work even when it is not ready to merge.

## Never make destructive recovery decisions

Do not reset, force-push, mass-merge, delete branches, remove features, or deploy an older snapshot as a shortcut. Create an isolated integration branch. Reconcile one capability at a time, inspect full diffs and dependencies, run tests, and record source provenance. Production remains unchanged until the owner approves the exact verified candidate.

## Required truthfulness

Separate implemented/runtime-connected, code-only, partial, planned, experimental, superseded, and unverified work. A successful build or READY deployment does not prove visual correctness. Do not claim a full restoration while any relevant branch or capability remains unaudited.

## Protected invariants

Preserve the approved world, geography, landmarks, Convention Center/runway sightlines, waterfront, HQ, Grand Stage/HERO performance, player camera/movement/controls/collisions, Studio workflows, ALIVE privacy/owner boundaries, and iPad/mobile Safari compatibility unless the owner explicitly authorizes a specific scoped change.

**Default: preserve all work, make no destructive change, and continue the audit when uncertain.**
