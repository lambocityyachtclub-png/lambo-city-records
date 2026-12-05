# LAMBO CITY — Project Reconciliation Status

**Status:** IN PROGRESS — full-game candidate being assembled from verified source capabilities.  
**Working branch:** `integration/lambo-city-full-game-2026-12-05`  
**Base commit:** `db8bd17da79a0b49656e217a106afacdc7e8752f` (main at branch creation)  
**Production aliases:** `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` (READY; assigned and verified)  
**Recovery status:** no new owner-accepted recovery point has been declared.

## 1. What happened to production delivery

The previous assistant submitted a Vercel promotion request but did not explicitly move the three custom-domain aliases. Direct alias inspection showed the public domains were still resolving to the older `dpl_6eMo3AiXjk9KzpbMRhPdst841PR2` deployment. That is why the recovered integration work was not visible at the public domains.

The aliases were then explicitly reassigned to `dpl_Da4qQLsvwgWM3yZpFujsKpHD6VEC` and verified again:

- `www.lambocityrecords.com`
- `lambocityrecords.com`
- `lambo-city-records.vercel.app`

The deployment's `main.js` was fetched directly and confirmed to contain the integrated Convention Center/Arena District, fashion experience, and runway modules. The game entry route returns HTTP 200. This confirms the deployment source and routing, not full visual acceptance.

The current production deployment is a partial integration milestone. It is not the finished game and is not a newly accepted recovery point.

## 2. Clean integration strategy

The project capability ledger identified the prior integration branch as assistant-generated and unsuitable as the final release base. A new working branch was therefore created directly from current `main`. The integration is being ported by capability and file, not by mass-merging the old branch.

The new branch retains the current production runtime as its base and ports only selected compatible work. It deliberately excludes assistant-generated stage-stair/trim geometry, archived prototypes, autonomous release publishing, and the separate World System draft.

## 3. Integrated into the clean branch

### Core game and first-visit journey

- Guest-first ALIVE Companion identity and local save/backup import/export.
- Companion appearance profile and player-avatar appearance adapter.
- In-game phone inbox with persisted, deduplicated messages and read state.
- HERO-led progression: reach the stage, receive the Studio invitation when the performance begins, visit Records HQ, reach Floor 2, discover the Studio, and begin a Studio session.
- HUD objectives now reflect the actual progression state rather than placeholder objectives.
- Phone UI is scrollable on mobile and mounts the message inbox in the existing phone.
- Cross-device Companion sync is intentionally disabled until a verified player identity API exists; local guest use remains functional.

### Studio

- Ported the reconciled Studio shared-session changes from the integration source: MIDI cycle takes, input monitoring, Beat Lab pattern persistence/export, and related shared transport/session behavior.
- Preserved the existing Studio workspaces, Voice Notes, Talkback, vocal workflow, MPC, Beat Lab, City Synth, export, and session interfaces.
- Updated the Studio regression workflow and relevant tests.

### HERO asset pipeline

- Added the approved HERO reference specifications, GLB acceptance checks, local review page, and validation script.
- The current procedural HERO remains the runtime fallback. No production GLB/GLTF model asset is present in the repository, so the final high-fidelity rigged asset is still incomplete.

### Creative and city blueprint

- Added the three private creative pillars and Pharrell Williams cross-disciplinary/coastal runway direction to the canonical creative brief.
- Reconciled the master city blueprint to active runtime coordinates and preserved the Convention Center, Grand Stage, marina, boardwalk, Records HQ, camera, and movement invariants.

## 4. Deliberately not integrated

- `world.js` Grand Stage side-stair/trim experiments from the previous assistant integration. They alter protected stage geometry and are excluded.
- The disabled-by-default contract-checked release publisher.
- Archived creator-safe Studio-access and HERO artist-campaign prototypes.
- The separate World System/vehicle draft PR #19/#68. Its current patch changes protected stage dimensions and must be ported only after a separate geometry/collision review.
- Crypto, wallets, tokens, payments, paid AI services, autonomous merge, and autonomous production deployment.

## 5. Automated verification

- Development Engine Tests: **SUCCESS** on the clean branch after Companion, phone, progression, and HERO GLB acceptance files were ported. The earlier failed run was caused by a stale progression-state publication bug; that bug was fixed and the rerun passed.
- Floor 2 Studio Checks: **SUCCESS** on the clean branch after the reconciled Studio files and workflow were ported.
- The Studio workflow also verifies the existing Voice Notes/Talkback and shared transport paths.
- World System checks are not being used to justify activating the separate World System draft.
- Vercel deployment of the new clean branch is currently blocked by the account's `api-deployments-free-per-day` limit (over 100 deployments in 24 hours). This is an account rate limit, not a source-code build failure.
- Physical iPad/Safari visual and gameplay review has not yet been performed and is not claimed.

## 6. Remaining game completion work

- Complete the production-quality rigged HERO GLB using the approved reference; validate silhouette, clothing, accessories, 4-unit height, skeleton, animation, and mobile performance.
- Upgrade the playable character and NPC visual quality without replacing the current runtime fallback or changing approved movement/camera behavior.
- Finish villa interiors, furniture/material editing, resident access, and property gameplay.
- Reconcile and implement drivable vehicles, access-controlled roads, and Grand Prix without opening the VIP boardwalk to public driving.
- Build and connect remaining signature experiences: sports court, skate park, golf range, arcade/cinema, expanded fashion/event interactions, and social discovery.
- Complete end-to-end Studio acceptance on iPad: touch controls, microphone permission, recording, monitoring, cycle takes, save/restore, mix, and export.
- Verify all in-world phone, Companion, invitation, Records HQ, elevator, and Studio progression interactions on desktop and iPad.
- Preserve the single-player Phase 1 experience; multiplayer, crypto, wallet, token, payments, and account sync remain separate future decisions.

## 7. Release gate

The owner has authorized the full-game build and production deployment once the candidate is complete and verified. Do not ask the owner to choose between historical branches. Continue the file-level reconciliation and testing on the clean branch, preserve the current production deployment as a temporary live state, and deploy the completed candidate when automated checks pass and Vercel permits a new deployment.

Do not call the game complete until the core features are runtime-connected, the candidate builds, regression checks pass, and real desktop plus iPad/Safari gameplay acceptance has been completed. Do not mark a new recovery point without the owner's acceptance.
