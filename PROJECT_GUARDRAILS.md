# LAMBO CITY — Protected Development Rules

**Owner direction:** LAMBO CITY is a continuously improving world and platform. Existing approved work is the protected foundation. Development should make it richer, more cinematic, more detailed, more capable, and more reliable — not repeatedly replace completed work.

## Current production state — NOT AN APPROVED ROLLBACK POINT

- The public aliases currently resolve to Vercel production deployment `dpl_8DDRFekhtjbQLjghA2mJxdU47Nhd`, built from commit `fc5f224bc0352568c501e1a4416ba1e8f96d17ab` on `release/interaction-manager-candidate-2026-12-20` (verified 2026-12-21 UTC). The assigned aliases are `www.lambocityrecords.com`, `lambocityrecords.com`, `lambo-city-records.vercel.app`, and the listed Vercel project aliases.
- GitHub `main` is at `6134353c9d0e45ca3820db031a094abda682c310`; it is divergent from the release/Preview work and is not a safe wholesale merge source.
- Preserve the older `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2` deployment and its commit as historical evidence only; it is not the current public alias target and must not be selected as a rollback point.
- The recovery branch `recovery/owner-approved-production-baseline-2026-12-20` remains preserved. Do not assume its name alone authorizes rollback or replace it.
- **No independently verified owner-approved rollback point has been designated. No fully reconciled project candidate has been deployed.**
- `safety/approved-pre-walk-of-fame-2026-12-04` and `safety/production-baseline-2026-12-04` are preserved snapshots only. Neither is an owner-approved recovery point.
- **No owner-approved rollback point has been identified. No fully reconciled project candidate has been deployed.**
- Production must never be used as an experimental workspace. Do not deploy, promote, or change aliases until the capability ledger is complete and the owner approves the exact integrated commit.
- Use current main only as a source tree for a clean integration branch after checking all relevant branches and blueprints. It is not a claim that main or the live site contains every approved feature.

## Non-negotiable development rules

1. **Preserve first.** Existing locations, systems, interfaces, interactions, content, visual design, navigation, audio workflows, and approved behavior remain intact unless the owner explicitly asks to change a specific part.
2. **Additive-first development.** Prefer new modules, assets, details, layers, configuration, and isolated enhancements. Do not replace an existing system when an additive extension can achieve the goal.
3. **No unrequested scope.** Change only files required for the stated task. Do not opportunistically refactor, rename, reorganize, simplify, optimize, redesign, or delete unrelated work.
4. **No silent removal.** Deleting or disabling a feature, module, asset, location, interaction, collision, or content requires explicit owner authorization for that specific removal.
5. **Preserve approved design.** A design described as perfect/approved is locked. Improve details around it; do not redesign it.
6. **Dependency awareness.** Before editing a module, identify its callers, registrations, imports, shared state, assets, collisions, input bindings, and dependent workflows.
7. **Isolated delivery.** One task per branch and pull request. Keep diffs small and explain every changed file.
8. **Preview before production.** Build and test a preview first. Production deployment is allowed only after required checks pass and the owner approves the exact change.
9. **No false completion claims.** Distinguish code review, automated test, successful build, preview verification, and real device/gameplay testing. Never claim a test that was not run.
10. **Recoverability.** Keep known-good commits and deployments available. Never force-push, rewrite shared history, or reset production to an older state as a convenience.

## Protected systems and experiences

These are protected product areas, not permission to assume their internal implementation. Confirm actual paths and dependencies before changing them.

- World runtime, scene orchestration, navigation, movement, camera, input, physics, collisions, and loading.
- Existing city districts, roads, sidewalks, marina, waterfront, boardwalk, stage, stores, Records HQ, and all completed locations.
- Records HQ building, lobby, floors, rooftop, elevator, branding, and approved architectural direction.
- Floor 2 Studio production core, standalone Studio, in-world Studio, Edit, MPC, Beat Lab, Piano/City Synth, Vocal Booth, Voice Notes, effects, recording, monitoring, transport, Mix & Master, save/load/export.
- ALIVE foundation, blueprints, registries, automation, and owner-control workflows.
- Player identity, accounts, profiles, events, HERO, communications, and business systems.

## Required task authorization record

Every pull request must state:
- **Goal:** the exact owner-requested outcome.
- **Allowed files/areas:** exact file paths or narrowly scoped directories.
- **Must preserve:** existing behavior, visuals, dependencies, and interfaces that must remain unchanged.
- **Validation:** the checks that were run and their actual results.
- **Founder authorization:** explicit approval for changes to application source, protected systems, or deletions.

A PR must not expand its own scope. If implementation requires additional files or a different approach, stop and obtain owner direction before proceeding.

## Required development sequence

1. Read the current production baseline and relevant source files.
2. Map dependencies and identify protected behavior.
3. Write a short change plan and exact file scope.
4. Create a task-specific branch from current `main`.
5. Implement the smallest additive change.
6. Run syntax/build/tests available for the project and inspect the full diff.
7. Verify that files outside the approved scope are unchanged.
8. Open a pull request with the authorization record and preview URL.
9. Review the preview against the current production world, including affected interactions and nearby systems.
10. Merge and deploy only after the required checks and owner approval.
11. Record the new known-good production commit and deployment.

## Expansion philosophy

LAMBO CITY should scale upward:
- Stores become richer, more cinematic, and more detailed without losing their existing identity or functionality.
- Records HQ becomes more complete and realistic without disturbing its completed layout, navigation, floors, or approved experiences.
- Floor 2 Studio gains complete plug-ins and workflows without replacing the shared production core or approved interfaces.
- The world gains detail, graphics, assets, atmosphere, and new experiences without removing existing locations or behavior.

**Default decision when uncertain: preserve the existing implementation and stop for clarification.**


## GitHub main-branch enforcement (required)

The repository files above define the policy and automated scope check. GitHub repository settings must also enforce the check; a workflow and CODEOWNERS file alone cannot prevent a direct push or make a review mandatory.

In **Settings → Rules → Rulesets** (or Branch protection rules), create an active rule targeting `main` with:

- Require a pull request before merging.
- Require at least one approving review.
- Require review from Code Owners.
- Require the status check **LAMBO CITY Change Scope Guard**.
- Block force pushes.
- Block branch deletion.
- Do not allow bypass for routine automation or collaborators.
- Keep production changes flowing through reviewed pull requests only.

Until that repository rule is active, the workflow can report unauthorized scope but GitHub may still allow a merge or direct push. Treat this enforcement setting as a required final setup item, not as completed.


## Critical rule: complete-project preservation, branch reconciliation, and recovery

**This section supersedes any older baseline reference above when the recorded baseline conflicts with the latest verified production deployment or an owner-approved recovery record.** Always verify the actual current refs and deployment aliases before acting.

### The project is larger than `main`

The default branch, current production deployment, and any single feature branch are NOT assumed to contain the complete project. LAMBO CITY has accumulated substantial work across parallel feature, fix, integration, planning, creative, documentation, and ALIVE branches. A branch may contain work that is absent from production even when production is currently healthy.

Before any restoration, integration, major implementation, or claim that the project has been fully inspected:

1. Read this file and the canonical North Star, master blueprint, five-step roadmap, creative direction, department catalog, dependency graph, and relevant department/feature blueprints.
2. Enumerate **all pages** of repository branches and tags; do not stop at the first 100 branches or a convenient subset.
3. Inventory recent and historically relevant deployments, their commit SHAs, branch names, timestamps, build state, and aliases.
4. Compare the current production SHA, current `main`, the last owner-approved recovery point, and every relevant branch head. Inspect commit histories and changed-file lists, not only branch names.
5. Search for work by product area and capability: world/map, Convention Center, waterfront/marina/docks/boardwalk, Records HQ, Grand Stage/HERO, characters/wardrobe, Studio/MPC/vocals, creator ecosystem, ALIVE identity/companion/accounts, blueprints, tests, and documentation.
6. Classify every discovered item as **implemented and runtime-connected**, **implemented but not runtime-connected**, **partial**, **documentation/plan only**, **experimental**, **superseded**, or **unverified**. A branch existing or a test passing does not prove its feature is active in the current world.
7. Record provenance: source branch, commit SHA, changed paths, dependencies, tests, deployment evidence, and any conflicting implementation.

### Never restore from one snapshot without a completeness audit

- A known-good production deployment is a safety anchor, not proof that it contains every feature ever built.
- Never reset, replace, or simplify the world to an older commit merely because it builds or was once deployed.
- Never assume that a branch with a promising name is the latest or complete implementation.
- Never merge every branch wholesale. Branches may be divergent, stale, experimental, mutually incompatible, or based on different generations of the project.
- Never discard, overwrite, force-push, delete, or silently abandon a branch containing unique work.
- Preserve every original branch and known-good deployment while reconciling. Create a separate integration branch from the verified current baseline.
- Reconcile by capability and dependency, using focused cherry-picks or carefully authored integrations only after examining full diffs and conflicts. Preserve the best compatible implementation and retain provenance.
- If two branches implement the same capability differently, compare behavior, tests, deployment evidence, and blueprint intent. Do not decide based on commit date or branch name alone.
- Do not call the project "fully restored" until the inventory shows which work is integrated, intentionally deferred, superseded, or blocked, with reasons.

### Protected world invariants

Unless the owner explicitly approves a specific change, preserve:
- The existing Three.js/browser-native world architecture, map geography, land, district layout, road and sidewalk network, building footprints, docks, marina, Yacht Club, yacht, Records HQ, Convention Center, Grand Stage, and Jumbotron.
- Convention Center architecture and interior/runway experience, including clear camera sightlines; do not allow ceilings, slabs, balconies, or decorative structures to hide the runway.
- Player spawn, camera, movement, joystick/WASD controls, collision behavior, and existing navigation.
- HERO identity and approved performance, music, timing, stage behavior, guards, and established presentation.
- Existing Studio production core, Floor 2 workflows, saved project behavior, and working audio features.
- Existing ALIVE and account/identity contracts, owner boundaries, privacy, and safety gates.
- iPad/mobile Safari compatibility and performance.
- Existing visual work and content that the owner has approved. No feature may be removed simply because it is absent from a selected branch.

### Mandatory change and recovery procedure

Before changing code:
1. Confirm the current production aliases resolve to the expected deployment and record its SHA.
2. Confirm `main` and recovery branches; create a new immutable safety branch if needed without moving existing safety refs.
3. Read the relevant source, blueprints, tests, and all branch candidates for the requested capability.
4. Produce a file-level inventory and dependency map; identify additions, modifications, deletions, and conflicts.
5. State the exact scope and preservation checks. Do not change production during audit or reconciliation.

During integration:
1. Work only on a dedicated integration branch, never directly on production or the recovery branch.
2. Integrate one coherent capability at a time; retain source branch/commit provenance in the integration log.
3. Resolve conflicts deliberately. No broad reset, force push, mass merge, or deletion to make a build pass.
4. Run relevant unit, integration, world-system, syntax, build, and regression checks available. Inspect the complete diff and verify protected paths/behaviors.
5. Verify the actual integrated runtime, not just documentation or isolated modules. Clearly report unverified manual iPad/Safari checks.
6. Keep production unchanged until the integration inventory is complete, checks pass, and the owner approves the exact release.

After recovery:
1. Record the recovered commit, branch, deployment ID, and aliases.
2. Keep the prior production and recovery points available.
3. Ask the owner to visually verify the world on device.
4. Only create a new owner-approved recovery point when the owner explicitly says the result is accepted/saved.

### Owner & technical working agreement (mandatory)

All ChatGPT, AI assistants, ALIVE workers, coding agents, developers, and contributors must follow [`docs/LAMBO_CITY_WORKING_AGREEMENT.md`](docs/LAMBO_CITY_WORKING_AGREEMENT.md). It defines the standing owner/technical-team relationship, preservation-first execution, visual-quality protection, bounded ALIVE autonomy, plain-language communication, task verification, and explicit owner approval gates. This agreement supplements the guardrails and recovery protocol; it does not grant blanket permission to deploy, merge to production, delete work, or make irreversible changes.

### Mandatory ChatGPT / AI agent startup instruction

Any ChatGPT, coding agent, automated worker, or future contributor working in this repository MUST read `PROJECT_GUARDRAILS.md`, `docs/LAMBO_CITY_WORKING_AGREEMENT.md`, and `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md` before planning or editing. It must then read the applicable canonical blueprints and inspect the live project and relevant branch history. It must not treat chat memory, a prior assistant summary, a single branch, or a successful deployment as a substitute for repository inspection.

**Default when uncertain: preserve all existing work, make no destructive change, and continue the audit.**
