# LAMBO CITY — Master Project Task Board

**Purpose:** One persistent operating plan for LAMBO CITY, ALIVE, Studio, Radio, creator identity, and future company/product blueprints.
**Status:** Initial audit and reconciliation plan. Tasks are not complete until the exact target branch, runtime behavior, test evidence, and owner preview are recorded.
**Created:** 2026-12-16
**Protected production baseline:** Vercel deployment dpl_4PSFdLjrhaRpx4zPfCydHjALAXYS; source branch integration/runtime-repair-candidate-2026-12-05; commit 6ff83d52a3881f83f2c40a4837ce4569eb3f9608.
**Working rule:** All work starts from the protected production baseline or a verified descendant. Never merge a divergent branch wholesale. Never promote to production without owner approval.

## Product operating model

- The owner is Creative Director and final release approver.
- ChatGPT acts as creative director, project coordinator, implementation lead, and test/review partner.
- ALIVE is the reusable, contract-governed software/development layer.
- LAMBO CITY is the immersive entertainment world and creator ecosystem.
- LAMBO CITY Records is the music, artist development, and rights/industry division.
- LAMBO CITY Studio is a standalone production app plus the in-world Floor 2 studio, sharing one production core.
- LAMBO CITY Radio is a distinct radio/listening/programming and future royalty/reporting business capability.
- A blueprint can be complete and embedded in the project before its operational service is built. Blueprint status must never be confused with runtime readiness.

## Release workflow — mandatory for every task

1. Read the latest project state and the active task board before doing work.
2. Identify the protected baseline and exact source branch/commit.
3. Inspect the target module, dependencies, registration, lifecycle, assets, and relevant history.
4. Classify the task: blueprint/documentation, isolated implementation, integration, or operational launch.
5. Define protected invariants, acceptance criteria, and tests before editing.
6. Implement on an isolated branch/workspace only.
7. Run syntax, unit, integration, world-regression, and relevant device/browser tests.
8. Open the complete game preview—not a reduced subsystem preview—and verify required landmarks and interactions.
9. Present a concise change report, known limitations, test evidence, and preview.
10. Owner reviews the preview. Only explicit owner release approval can promote it to production.
11. Record the resulting commit/deployment and keep the previous known-good deployment available for rollback.
12. Update this board with status, evidence, and the next exact task.

## Phase 0 — Stop branch drift and establish project continuity

- [ ] P0.1 Re-verify current public production deployment, domain aliases, source commit, and rollback candidate.
- [ ] P0.2 Enumerate every Git branch (all pages) and create a branch inventory with head SHA, ancestry, ahead/behind, changed paths, last activity, and purpose.
- [ ] P0.3 Group branches by capability: world/visuals, Convention Center, HERO, Studio, accounts/Companion, ALIVE, Radio/rights, creator economy, performance, and recovery.
- [ ] P0.4 Identify duplicate, superseded, abandoned, and uniquely valuable changes. Do not merge entire divergent branches.
- [ ] P0.5 Create a capability ledger: implemented in production / present only in branch / blueprint only / missing / needs visual or device verification.
- [ ] P0.6 Reconcile the North Star, active Master Blueprint, department catalog, project guardrails, and current runtime. Resolve contradictory or stale planning documents.
- [ ] P0.7 Create one authoritative project status file and keep it updated after every task.
- [ ] P0.8 Create a resume-here record: last completed task, active branch/commit, open issues, next task, latest preview, and approval state.
- [ ] P0.9 Establish one canonical development branch from the verified live baseline. Port only reviewed changes into it.

## Phase 1 — World Integrity Guardian and reliable preview/release workflow

- [ ] P1.1 Build a versioned manifest of required world systems, destinations, assets, interactions, and expected entry points.
- [ ] P1.2 Check that required modules are imported, registered, initialized, updated, and reachable—not merely present as files.
- [ ] P1.3 Add critical-versus-optional failure classification. Optional decorative failures may be isolated; missing critical destinations or gameplay must fail preview acceptance.
- [ ] P1.4 Add dependency and branch-ancestry checks so a preview cannot silently be built from an outdated/divergent source.
- [ ] P1.5 Add asset checks for missing models, textures, audio, fonts, and media.
- [ ] P1.6 Add runtime smoke tests for world startup, movement, camera, collision, interactions, audio unlock, and navigation.
- [ ] P1.7 Add world-completeness checks for Grand Stage/Jumbotron, Convention Center/Arena, villas, boardwalk/stores/cabins, marina/docks, Records HQ, floors, rooftop, LAMBO Beach, and other approved locations.
- [ ] P1.8 Add visual regression/review checkpoints; a successful Vercel build alone is not a completed game test.
- [ ] P1.9 Add desktop, iPad Safari, and mobile device profiles; test touch, keyboard, viewport, audio, memory, load, and sustained frame performance.
- [ ] P1.10 Connect existing ALIVE contract/evidence/review concepts to a real preview gate and release record.
- [ ] P1.11 Add a known-good recovery/rollback procedure with deployment and commit references.
- [ ] P1.12 Keep production deployment locked behind owner approval. No autonomous production promotion in this workflow.

## Phase 2 — Stabilize and finish the existing LAMBO CITY game

- [ ] P2.1 Verify the complete public world from the actual production baseline before changing it.
- [ ] P2.2 Audit main.js and engine.js startup order, system failure isolation, lifecycle, update loops, and duplicate systems.
- [ ] P2.3 Verify protected camera, movement, WASD/joystick/touch controls, collision, road/sidewalk boundaries, and player start.
- [ ] P2.4 Verify Grand Stage, Jumbotron, HERO entrance/performance/exit, approved track, security guards, effects, and stair clearance.
- [ ] P2.5 Verify Convention Center/Arena footprint, arrival, runway sightline, connected streets, sidewalks, collision, and eight villa exteriors.
- [ ] P2.6 Verify boardwalk, stores, cabins, HQ roundabout, marina, dock, yacht, water, and all previously approved geography.
- [ ] P2.7 Verify LAMBO Beach location, private-property access boundary, natural sand/shallow-water transition, jet-ski launch behavior, and return guidance.
- [ ] P2.8 Verify Records HQ exterior, elevator, Floor 1, Floor 2 Studio, Floor 3 private area, and rooftop. Floor 2 room/production workflow remains protected except for explicitly approved fixes.
- [ ] P2.9 Resolve duplicate or orphaned modules only after their ownership and runtime purpose are established.
- [ ] P2.10 Run full-world regression and record a new owner-accepted recovery point only after preview approval.

## Phase 3 — ALIVE: make the development workflow useful and continuous

- [ ] P3.1 Audit the live ALIVE owner console, authentication, database routing, task storage, review queue, contracts, discovery, worker, sandbox, and status endpoints.
- [ ] P3.2 Clearly label each capability as active, disabled, blueprint-only, branch-only, or not connected.
- [ ] P3.3 Connect a reliable project inventory and capability ledger to the owner console.
- [ ] P3.4 Make “where we left off” visible: current project state, active task, last successful test, last preview, pending owner decision, and next action.
- [ ] P3.5 Add task creation, dependency mapping, priorities, acceptance criteria, estimates, and evidence links.
- [ ] P3.6 Ensure the task runner works without requiring paid AI providers or paid services unless separately approved.
- [ ] P3.7 Reconcile private queue, worker, isolated workspace, contract executor, and release-gate branches selectively.
- [ ] P3.8 Add World Integrity Guardian checks as required evidence for world-changing tasks.
- [ ] P3.9 Ensure failed checks block preview approval and explain the reason in plain language.
- [ ] P3.10 Keep owner authentication, least privilege, secrets isolation, audit trail, and emergency stop intact.
- [ ] P3.11 Do not allow ALIVE to expand its own permissions or deploy to production without explicit owner authorization.

## Phase 4 — Accounts, player identity, and Companion experience

- [ ] P4.1 Reconcile player-account and guest-first Companion branches against the current protected production baseline.
- [ ] P4.2 Verify sign-up, sign-in, sign-out, recovery, session expiry, origin protections, cookie settings, and database separation.
- [ ] P4.3 Preserve guest-first entry: a visitor can explore and create a local Companion without being forced to register first.
- [ ] P4.4 Integrate Companion appearance with the actual player avatar and preserve the base character rig.
- [ ] P4.5 Verify the in-world phone/ALIVE entry point and touch-friendly Companion editor.
- [ ] P4.6 Verify local save, export/import backup, and clear recovery behavior.
- [ ] P4.7 Add optional account sync only after database migrations, identity ownership, privacy, and cross-device conflict handling pass tests.
- [ ] P4.8 Verify account and Companion flows on desktop and iPad Safari.
- [ ] P4.9 Keep photo-to-avatar generation marked as future work unless a real, tested generation pipeline is connected.
- [ ] P4.10 Define user privacy, profile controls, safety/moderation, age protections, and data portability before public social expansion.

## Phase 5 — LAMBO CITY Studio: one shared production experience

- [ ] P5.1 Inventory the active Floor 2 Studio and all Studio/DAW branches; preserve the current room, MPC design, and approved producer workflow.
- [ ] P5.2 Reconcile the standalone Studio app entry point with the in-world Floor 2 experience.
- [ ] P5.3 Enforce one shared audio engine, song/session model, transport, timeline, recording system, and project format.
- [ ] P5.4 Verify MPC hardware and DIGITAL/VINTAGE MPC paths, touch access, pads, sampling, save/load, and audio routing.
- [ ] P5.5 Verify Edit, MPC, Piano/City Synth, Vocal Booth, Voice Notes, Beat Lab, Live Drummer, and Mix & Master use the same session.
- [ ] P5.6 Preserve Talkback, Voice Notes, existing controls, and approved interface behavior when porting improvements from divergent branches.
- [ ] P5.7 Complete and test portable .lcp project export/import, including metadata, settings, patterns, arrangement, clips, MIDI/audio session data, and MPC assets where supported.
- [ ] P5.8 Verify session save/reopen, autosave, undo/redo, transport, cycle takes, recording cancellation, pitch correction, non-destructive effects, and WAV/MP3 export.
- [ ] P5.9 Verify standalone Studio does not require Three.js and Floor 2 opens the same projects/tools.
- [ ] P5.10 Test real microphone permission, audio input/output, latency, Safari behavior, and iPad touch workflow.
- [ ] P5.11 Clearly label incomplete DAW capabilities; do not claim professional multitrack, automation, mastering, or export features are complete without tests.

## Phase 6 — LAMBO CITY Radio and royalty blueprint

- [ ] P6.1 Create/confirm the owner-approved LAMBO CITY Radio blueprint: stations, programming, DJs/hosts, playlists, schedules, listening surfaces, artist discovery, and content governance.
- [ ] P6.2 Define how Radio relates to ambientMusic.js, stageMusic.js, Studio, Records HQ, Jumbotron, and any future broadcast service without duplicating audio players.
- [ ] P6.3 Create a rights-aware track metadata schema: composition, master recording, writers, publishers, performers, labels, ownership/control, territories, licenses, and usage permissions.
- [ ] P6.4 Define performance/playback event records: track ID, event ID, start/end, duration, playback type, audience metrics only where appropriate, and review status.
- [ ] P6.5 Define the royalty/reporting blueprint, including eligible use cases, rights-holder responsibilities, collection/reporting organizations, audit evidence, statements, splits, fees, and dispute handling.
- [ ] P6.6 Distinguish composition/public-performance rights from sound-recording/master rights and other applicable rights.
- [ ] P6.7 Confirm actual licensing and reporting requirements with relevant rights organizations and qualified counsel before any commercial radio/royalty operation.
- [ ] P6.8 Do not promise royalties, payment, or eligibility from an in-game play log alone.
- [ ] P6.9 Keep this phase blueprint-first unless the owner separately approves operational licensing, reporting, payment, and accounting integrations.

## Phase 7 — Luxury world design and visual finish

- [ ] P7.1 Reconcile all approved visual direction and existing material systems into one LAMBO CITY luxury design language.
- [ ] P7.2 Upgrade realism and craftsmanship additively: premium materials, joinery, lighting discipline, signage, furniture, landscaping, reflections, and architectural detailing.
- [ ] P7.3 Complete the Fashion Atelier base and creator workflow as an original LAMBO CITY design; use luxury fashion inspiration without copied trademarks, logos, monograms, or implied partnerships.
- [ ] P7.4 Review Convention Center interiors/exteriors, runway, fashion seating, display showcases, and sightlines.
- [ ] P7.5 Review villas and property exteriors; blueprint resident interiors/customization/property gameplay separately.
- [ ] P7.6 Finish HQ arrival and public-facing floors without changing protected private/team access.
- [ ] P7.7 Finish boardwalk stores, cabins, marina, docks, yacht, waterfront, and LAMBO Beach as one coherent luxury destination.
- [ ] P7.8 Keep the world visually rich while respecting the approved light budget, device performance, and geometry.
- [ ] P7.9 Run visual review at actual player viewpoints and on iPad Safari.

## Phase 8 — Company and future product blueprints

- [ ] P8.1 Reconcile the full company/product map and boundaries: ALIVE, LAMBO CITY, LAMBO CITY Records, Studio, Radio, creator advancement, commerce, digital real estate, events, and future education/university.
- [ ] P8.2 Ensure each approved company/product has a concise blueprint embedded in the repository with purpose, customer, ownership, interfaces, dependencies, phase, risks, and what is deliberately not operational yet.
- [ ] P8.3 Preserve creator-advancement direction: creator profiles, discovery, industry education, publishing/royalty/distribution concepts, collaborations, career opportunities, and properly structured rewards.
- [ ] P8.4 Preserve the distinction between a concept, a prototype, a tested feature, a production service, and a commercial agreement.
- [ ] P8.5 Define commerce/property/reward business models before enabling payments, cash-equivalent rewards, wallets, tokens, or marketplace transactions.
- [ ] P8.6 Keep optional products independently maintainable; the world must not fail because a future business service is offline.

## Phase 9 — Owner preview and release acceptance

- [ ] P9.1 Generate a full-game preview from the canonical integration branch, never a reduced subsystem build presented as the whole game.
- [ ] P9.2 Show the exact change list, baseline comparison, tests, known limitations, and preview link.
- [ ] P9.3 Verify required destinations and interactions in the browser and on iPad Safari.
- [ ] P9.4 Owner reviews and explicitly approves or rejects the preview.
- [ ] P9.5 If rejected, preserve the candidate branch and return the preview environment to the last known-good version without deleting the candidate work.
- [ ] P9.6 If approved, create a release commit and promote it to production; verify public aliases and runtime health.
- [ ] P9.7 Keep the previous known-good deployment and recovery instructions available.

## Initial audit findings — not final completion claims

- Repository branch enumeration returned 304 branch refs across four pages (100 + 100 + 100 + 4). Only the highest-priority candidate branches have been compared so far; the full branch-by-branch capability inventory remains open.

- The protected production deployment is identified as dpl_4PSFdLjrhaRpx4zPfCydHjALAXYS at commit 6ff83d52a3881f83f2c40a4837ce4569eb3f9608.
- The live startup code has staged optional-system loading and failure isolation. It reports degraded startup when optional modules fail, but the quality gate still needs to decide which failures mean the preview is incomplete and must be blocked.
- The live ALIVE API/control-plane exists, but the live status response and exact enabled capabilities must be checked against the deployed environment. A code module alone does not prove its worker, model provider, sandbox, or release adapter is active.
- The protected production baseline contains a playerAccounts.js client, but the inspected baseline does not contain the matching player auth/profile API routes or player-account migration files. Complete account registration is therefore not verified and appears incomplete in this production snapshot. Guest-first Companion modules and the in-world Companion integration are present on divergent branches, not in this baseline; they require selective reconciliation.
- The protected production baseline already contains studio.html, studioStandalone.js, studioDAWApp.js, and studioProjectPackage.js. The standalone Studio is therefore not merely branch-only; its actual route, workflow, and project round-trip still need runtime verification.
- The Floor 2 Studio is registered in the protected production runtime. Preserve the existing room and workflow; fix only specifically approved gaps.
- The Radio catalog currently appears in the department blueprint/discovery system as a discovery draft with no path-matched runtime module in that scan. Existing ambient city music is not proof of a full Radio product or royalty system.
- Royalty concepts are blueprint scope until rights, licensing, reporting, accounting, and payment requirements are established. Event logging alone is not proof of royalties.
- The protected production cityMap.js still labels villa parcels planned-not-built and carries interim/arena planning language, while conferenceCenterDistrict.js contains code that builds eight villa exteriors. This is a source-of-truth contradiction that must be reconciled by checking the actual rendered scene. A newer integration-branch Master Blueprint documents the active arena and eight villa exteriors, but that document must not be mistaken for the protected production file.
- The project has multiple historical and divergent branches. Never assume branch name or “ahead” count means it is safe to merge.

## Next execution order

1. Complete P0.1–P0.9 and publish the capability ledger.
2. Build P1.1–P1.12 as the project-wide quality and release gate.
3. Run P2 baseline verification on the complete production world.
4. Selectively reconcile accounts/Companion, Studio standalone/shared-core, and ALIVE enhancements.
5. Embed and reconcile Radio/royalty and other approved company blueprints.
6. Resume luxury visual work only on the stable, complete, previewable world.
