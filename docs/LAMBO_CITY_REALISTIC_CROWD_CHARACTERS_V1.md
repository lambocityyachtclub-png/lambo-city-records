# LAMBO CITY — Realistic Crowd Characters v1

**Status:** Building on an isolated preview branch. Not released.
**Base:** Exact live production commit `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`.
**Scope:** Upgrade the appearance and skeletal animation of the existing sixteen Grand Stage crowd characters.

## Creative objective

Bring the existing crowd closer to believable, well-dressed people at a luxury music and fashion destination. The target is natural human proportions, distinct faces and hair, realistic clothing, and skeletal idle/walk movement. The LAMBO CITY identity remains original: tailored resort clothing, refined evening looks, restrained jewelry, and varied contemporary street-luxury outfits.

## Implementation boundary

- Reuse the existing Ara 3D Gen runtime already used by the premium runway cast.
- Generate the sixteen current crowd identities asynchronously, one at a time, using the existing medium detail tier and only idle/walk clips.
- Load only when the player approaches the Grand Stage crowd; do not add work to the initial world boot.
- Attach each generated model beneath its existing NPC root.
- Preserve the current root transforms, names, personality profiles, movement logic, collision checks, audience barrier limits, and music behavior.
- Keep the current procedural face/wardrobe/body rigs as visible fallbacks until an individual generated model is fully built and validated.
- Preserve the phone-recording persona by moving its phone prop to a generated right-hand bone when one is available.
- If a generated character fails, keep that character's existing visual and continue with the remaining cast.
- No new lights, timers, world geometry, collision, camera, player input, HERO performance, HQ, or Studio changes. No world coordinates, collision boundaries, camera, player controls, HERO choreography, or Studio files are changed.

## Files in scope

- `premiumCrowdCharacters.js` — new asynchronous model and animation layer.
- `main.js` — register and stage the new module after the existing NPC and character systems.
- `.github/workflows/world-system-checks.yml` — add syntax and regression checks.
- `scripts/test-premium-crowd-characters.mjs` — protect the character count, fallback, lazy-load, animation, and integration contracts.
- This document.

## Acceptance gates

1. All sixteen existing crowd roots and their world positions remain unchanged.
2. Generated models normalize to the existing 2.88-unit character height and stand on the existing root origin.
3. Idle and walk clips follow the existing character-system behavior.
4. Original procedural characters remain visible if generation or animation setup fails.
5. No premium model generation occurs during initial startup or before the player approaches the crowd.
6. Automated world checks pass.
7. Preview review confirms the cast looks natural, clothing and faces render correctly, the crowd still behaves correctly, and the scene remains responsive.
8. The founder checks the preview on iPad Safari before any release decision.

**Important:** A successful source build or model-generation call is not proof of photorealism or iPad performance. Visual acceptance and real-device verification remain outstanding.
