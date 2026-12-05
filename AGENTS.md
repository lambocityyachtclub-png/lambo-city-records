# Mandatory agent instructions for LAMBO CITY

Before inspecting, planning, editing, testing, merging, restoring, or deploying this repository, read these files in order:

1. `PROJECT_GUARDRAILS.md`
2. `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`
3. `docs/PROJECT_CAPABILITY_LEDGER.md`
4. `docs/PROJECT_RECONCILIATION_STATUS.md`
5. `LAMBO_CITY_NORTHSTAR.md`
6. `LAMBO_CITY_MASTER_BLUEPRINT.md`
7. `docs/LAMBO_CITY_FIVE_STEP_MASTER_ROADMAP.md`
8. `docs/LAMBO_CITY_CREATIVE_DIRECTION_AND_HARD_ROLLOUT.md`
9. `development/blueprints/departmentCatalog.json`
10. `development/blueprints/dependencyGraph.mjs`
11. The relevant department blueprints, source modules, tests, and change history.

## Never assume one branch is the whole project

The current production deployment at 08c4633 has been explicitly rejected by the owner as the correct rollback point. No owner-approved rollback point is currently identified. Current `main` is a source tree for integration, not proof that all previously built work is present. Enumerate every page of Git branches, open pull requests, relevant tags, and deployments; record the total page counts and whether each inventory is complete. Compare branch heads, commit ancestry, unique changed files, and deployment evidence. Preserve unique work even when it is not ready to merge.

## Never make destructive recovery decisions

Do not reset, force-push, mass-merge, delete branches, remove features, or deploy an older snapshot as a shortcut. Create an isolated integration branch. Reconcile one capability at a time, inspect full diffs and dependencies, run tests, and record source provenance. Production remains unchanged until the owner approves the exact verified candidate.

## Required truthfulness

Separate implemented/runtime-connected, code-only, partial, planned, experimental, superseded, and unverified work. A successful build or READY deployment does not prove visual correctness. Do not claim a full restoration while any relevant branch or capability remains unaudited.

## Protected invariants

Preserve the approved world, geography, landmarks, Convention Center/runway sightlines, waterfront, HQ, Grand Stage/HERO performance, player camera/movement/controls/collisions, Studio workflows, ALIVE privacy/owner boundaries, and iPad/mobile Safari compatibility unless the owner explicitly authorizes a specific scoped change.

**Default: preserve all work, make no destructive change, and continue the audit when uncertain.**
