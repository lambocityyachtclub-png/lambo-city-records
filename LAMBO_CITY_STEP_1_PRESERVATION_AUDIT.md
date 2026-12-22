# LAMBO CITY — Step 1 Preservation & Implementation Audit

**Audit date:** 2026-12-03  
**Audited source:** `main` at `ccaf7ba91f7072ddc073f8f3bad76e1df5a265ca`  
**Production deployment:** Vercel deployment `dpl_7RauEy2bAp4kmxHqtR63vX7afjmu`, status `READY`  
**Audit type:** Read-only repository, deployment metadata, CI, and generated discovery-report review  
**Production changes made:** None

## Executive finding

The current production source contains a substantial existing LAMBO CITY world and a real, modular ALIVE development foundation. The right next move is preservation, verification, and targeted completion—not a rebuild.

This audit does not claim that every feature has been visually inspected in live gameplay. Source registration, automated tests, deployment status, and real-device experience are separate forms of evidence.

## 1. Repository and runtime foundation

- GitHub tree contains 275 tracked files: 154 at the repository root, 33 Markdown documents, 43 scripts, 23 ALIVE development tests, and 6 GitHub Actions workflows.
- The project is browser-native JavaScript using ES modules and Three.js 0.160.0 from the unpkg CDN.
- `package.json` declares Node.js 24.x and server-side dependencies for Better Auth, passkeys, PostgreSQL, and the Vercel Sandbox adapter. It has no npm scripts and no frontend bundler/framework declared.
- `index.html` starts `main.js`; `studio.html` starts the separate standalone Studio.
- `main.js` initializes the core engine first, then loads world systems in ordered asynchronous stages so the initial controls/rendering can start before optional modules finish loading.
- `engine.js` owns system initialization, per-frame updates, and rendering.

**Preservation rule:** Continue using the existing modular Three.js architecture. Do not replace it with a framework or bundler as part of routine feature work.

## 2. Existing world and experiences

| Area | Evidence in current source | Audit status |
|---|---|---|
| World runtime, camera, player, input, collision | `main.js`, `engine.js`, `camera.js`, `player.js`, `input.js`, `collision.js` | Implemented and registered |
| Marina, water, docks, boardwalk, yacht | `water.js`, `dock.js`, `marina.js`, `yacht.js`, dock-detail modules | Implemented and registered |
| Convention Center district | `conferenceCenterDistrict.js` and `conventionCenterMonumentalLuxury.js` | Implemented and registered; live visual state not independently inspected in this audit |
| HERO fashion and runway | `heroFashionExperience.js`, `heroFashionRunwayShow.js`, `premiumFashionCharacters.js` | Implemented and registered |
| HERO performance and stage | `heroPerformance.js`, `stageMusic.js`, `stageLiveDrummer.js`, crowd/effects modules | Implemented and registered; regression tests pass on audited baseline |
| Records HQ and Floor 1 | HQ modules registered in staged startup | Implemented and registered |
| Floor 2 Studio | Physical Studio and multiple app/workspace modules registered in staged startup | Substantial implementation; do not assume every workflow has been manually tested |
| Floor 3 executive experience | Floor 3 modules are dynamically loaded when requested by the floor-preparation function | Implemented as lazy-loaded experience |
| Rooftop VIP | Loaded on demand by the floor-preparation function | Implemented as lazy-loaded experience |
| Villas | `conferenceCenterDistrict.js` contains eight low-rise villa builds/parcels | Geometry is present in source; exact live appearance and interaction remain to be visually verified |
| Cars | `cars.js` exists, but it is not imported or registered by the current `main.js` staged startup | Present but not connected to the audited startup path; treat as unverified/not currently active until traced |

The Convention Center, HERO runway, waterfront, HQ, and Studio are not blank plans. They have substantial source implementations and must be preserved.

## 3. Characters

- `characterSystem.js` defines 16 named crowd personas with distinct roles, personality descriptions, traits, energy, movement speed, roaming range, and pause timing.
- `characterWardrobeSystem.js` provides separate identity and wardrobe profile systems with tailored clothing details and accessories.
- `premiumFashionCharacters.js` adds a higher-quality rigged runway-character layer using Ara 3D and CC0/ MIT-licensed runtime/data references; the existing runway rigs remain as fallbacks.
- The runway-character layer currently requests medium detail and idle/walk animations.

**Classification:** A real character and wardrobe foundation exists. The requested next-generation face, hair, clothing, expression, animation, and social-behavior quality is still an upgrade target—not something to claim as finished.

## 4. World-layout discrepancy requiring careful reconciliation

- `cityMap.js` labels the Arena District master-plan coordinates as provisional and says a full geometry/collision audit is still needed.
- `conferenceCenterDistrict.js` builds the district and includes eight villa parcels.
- Therefore, code implementation and map-documentation certainty are not perfectly aligned.

**Required treatment:** Do not move or rebuild anything based on provisional coordinates. Reconcile the current geometry, collision, and camera sightlines against the live approved world before any layout-related change.

## 5. ALIVE implementation status

The repository contains more than a conceptual ALIVE document. It has server-side modules for:

- Project contracts and identity contracts.
- Development director, registry, system, and worker.
- World and Studio development runners.
- Living Contract Engine and development policy.
- Project blueprint discovery and dependency analysis.
- Controlled executor and isolated workspace adapter.
- AI Gateway proposal providers.
- Vercel Sandbox test-runner adapter.
- PostgreSQL task/review storage and migrations.
- Hosted ALIVE control plane, owner API, and API routes.
- Owner authentication/enrollment server modules.

Important verified boundaries in source:

- `developmentSystem.js` defaults its worker to disabled.
- The hosted control plane requires explicit server-side flags and configured approval/credentials before enabling AI or sandbox execution.
- The current hosted control-plane description states it prepares proposals for owner review; it does not merge or deploy production changes.
- Runtime reporting explicitly sets Git commit/merge and production deployment to false.
- The controlled executor requires an explicit path allowlist and isolated workspace/review adapters; it does not write directly to the live game.
- The world runner converts structured findings into contract-pinned tasks; it is not itself a live game-file editor.

**Classification:** ALIVE has a meaningful protected development foundation. Continuous autonomous operation and production publishing are not verified as active capabilities.

**Cost/permission note:** The repository includes AI Gateway provider code and the `@vercel/sandbox` dependency. Their presence does not prove they are enabled or being used. Do not activate paid AI, hosted sandbox, or background execution without explicit owner approval and a clear cost review. This is especially important given the project's no-paid-AI/no-paid-sandbox direction.

## 6. Automated discovery report

The existing read-only ALIVE discovery workflow ran successfully on the audited production commit and uploaded its report.

Its generated report states:

- 272 files scanned by the discovery tool.
- 228 source files, 33 documentation files, and 11 configuration files classified.
- 10 department discovery drafts.
- 228 source files analyzed for static dependencies.
- 295 resolved dependency edges, 1 unresolved local reference, 11 unresolved test-fixture references, and 244 external references.
- 116 files statically reachable from the three identified entrypoints.
- 43 files contain planning markers such as TODO, FUTURE, PLANNED, or INCOMPLETE.

These are machine-generated clues, not authoritative feature-completion labels. The report itself marks departments as discovery drafts and warns that keyword matches do not prove implementation or completion.

Two examples show why human reconciliation matters:

- The Radio department draft found zero source files, while `ambientMusic.js` visibly contains a playlist and radio/stage-audio hooks. The department catalog/discovery hints need refinement; Radio should not be declared missing from that result.
- The Convention Center department draft identifies only two source files and no department-specific tests, even though the wider world test suite covers related fashion/runway and world integration behavior.

The one unresolved local reference is `/` from `alive/index.html`; this may be an intentional root route and needs route-context review rather than being labeled a confirmed defect.

## 7. CI and production evidence

For audited production commit `ccaf7ba91f7072ddc073f8f3bad76e1df5a265ca`, the latest recorded GitHub Actions runs on 2026-12-02 all completed successfully:

- Development Engine Tests.
- World System Checks.
- Adaptive Graphics Checks.
- Floor 2 Studio Checks.
- GitHub Pages build/deployment workflow.

The World System Checks include regressions for dock visitors, palm canopy, lighting budget, concert approach audio, HERO choreography and music lifecycle, HERO visibility/security/fireworks, player movement, fashion/runway integration, performance advisor, waterfront storefronts, material cohesion, sidewalk clearance, character identities, and crowd/song synchronization.

**Limit:** Passing automated tests is not the same as inspecting the running world on an iPad or desktop. This audit did not perform a fresh interactive gameplay session or device visual test.

## 8. Open development work and review gates

### Roadmap and audit documentation PR #238

- Documentation-only branch.
- The PR currently contains the five-step roadmap; this audit is being added to the same documentation-only review.
- The Change Scope Guard initially failed because the PR body did not use the exact required scope heading. The PR description was corrected and the subsequent guard run passed.
- The PR remains draft/open and unmerged. No production deployment is involved.

### Existing dock/material work PR #237

- Separate draft PR with code changes to dock/cabin/HQ-path material details and a handoff note for the approved boardwalk sidewalk direction.
- Its World System Checks passed on the PR branch.
- Its Change Scope Guard failed because the PR body uses `## Authorized scope` rather than the exact `## Authorized change scope` heading required by the workflow.
- A Vercel preview was reported READY by the integration, but an actual iPad visual review is not established by that status.
- This audit did not change, merge, or deploy PR #237.

### Main-branch protection

- The repository's `PROJECT_GUARDRAILS.md` states that main-branch protection must require pull requests, code-owner review, the Change Scope Guard, and block force-push/deletion.
- The GitHub rulesets endpoint returned an empty list.
- The legacy branch-protection endpoint could not be read with the available integration permissions.

**Classification:** Main-branch protection is not independently verified. Do not claim it is enforced until the repository settings are checked by an authorized owner.

## 9. Documentation drift and follow-up corrections

- `PROJECT_GUARDRAILS.md` still lists `1a8ce6d...` as the production baseline. The audited Vercel production deployment is based on `ccaf7ba...`. The guardrails baseline should be reconciled after owner review.
- The map's provisional-coordinate wording should be reconciled with the current approved geometry and collision evidence.
- The automated department catalog should be reviewed so implemented areas such as Radio are represented correctly.
- Pull request templates and the Change Scope Guard must continue using the exact required heading `## Authorized change scope`.

These are documentation/process follow-ups, not authorization to change application code or production.

## 10. Final Step 1 status

**Step 1 is substantially complete at the source, CI, and deployment-metadata level.** The preservation inventory now distinguishes source implementation from machine-generated plans and unverified live behavior.

Remaining owner-facing verification before calling the audit fully closed:

1. Confirm the main branch's actual protection settings.
2. Review the approved live world on a real target device, especially Convention Center, marina/docks, HQ, HERO performance, and the Villa parcels.
3. Reconcile the provisional district map documentation against the approved live geometry/collision.
4. Record the corrected production baseline in the project guardrails after approval.
5. Review the existing dock/material PR #237 separately; do not merge it merely because its preview is READY.

No application source, assets, production settings, or live deployment were changed during this audit.

**Decision:** Preserve the audited production baseline. Use this inventory to select the next small, isolated, owner-approved task. Do not begin Step 2 or broader redesign until the remaining verification items are addressed.
