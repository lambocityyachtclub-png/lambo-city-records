# LAMBO CITY — Signature Character System V1

**Status:** Runtime foundation implemented; premium rigged-asset stage remains gated on approved, licensed GLB source assets  
**Runtime:** Three.js 0.160.0, browser-native ES modules  
**Initial cast:** 16 existing Convention Center crowd characters  
**Targets:** iPad Safari and desktop  
**Scope:** Additive character appearance only

**Change authorization:** Founder-approved for this scoped implementation on 2026-12-02.

## What shipped in this stage

- Sixteen stable identity profiles are assigned to the existing sixteen crowd rigs.
- Identity is separate from clothing. Face landmarks, eye color and hair silhouette live in an identity group; garments and accessories live in a separate wardrobe group.
- Four initial hair silhouettes: locs, bun, close crop and curl volume.
- Four original Yacht Club palettes: Marina, Pearl, Emerald and After Hours.
- Tailored layered jacket panels, contrasting lapels, piping, shirt front, buttons, waistband, buckle, sleeves, eyewear and jewelry.
- A stable identity ID and current wardrobe ID are exposed through each character's `userData` for future ALIVE profile/avatar integration.
- Exported APIs support independent identity and wardrobe application. A future wardrobe change can replace only `lamboCityWardrobe`, leaving the identity group intact.
- Shared geometry is reused; no new real-time lights, external runtime services, paid AI, new package dependencies, or timer-driven work.
- The existing sixteen crowd positions, movement behavior, collision boundaries, animation pivots, HERO, runway choreography, music and venue layout remain unchanged.

## Architecture

- `characterWardrobeSystem.js`: identity and wardrobe profiles, shared appearance geometry, independent `applyCharacterIdentity` and `applyCharacterWardrobe` APIs.
- `npc.js`: applies the sixteen initial identity/wardrobe pairs while constructing the already-existing crowd rigs.
- `characterSystem.js`: continues to own the existing personality, bounded movement and animation behavior.
- `scripts/test-character-system.mjs`: checks stable IDs, the 16+16 profile contract, separation of identity and wardrobe, preserved positions, movement and integration.

## Important quality boundary

This stage is a stronger procedural 3D cast and a reusable identity/wardrobe foundation. It is **not** a photorealistic AI character generator and does not yet replace the runway models with production-quality scanned or sculpted human characters. The initial crowd bodies still use the existing lightweight procedural rigs. The runway models remain the already-deployed procedural runway models.

A major human-realism leap requires a separate set of properly licensed, optimized, rigged GLB character assets and original garment assets. No external model-generation service was invoked and no paid credits were consumed for this implementation.

## Production GLB acceptance contract

Before importing premium character assets, each asset must:
1. Have documented source, commercial-use license and redistribution rights.
2. Be delivered as GLB with PBR textures, consistent scale/orientation, and a documented polygon/texture budget suitable for mobile.
3. Use a consistent humanoid skeleton and named animation-ready joints; provide neutral bind pose plus idle and walk clips or a compatible retargeting profile.
4. Keep body identity separate from garments/accessories, with stable face, skin, hair and body proportions across wardrobe changes.
5. Use original LAMBO CITY garment designs; no copied fashion-house marks, monograms or protected trade dress.
6. Pass camera-distance review in the actual Convention Center and player viewpoints, plus iPad memory/frame-time testing, before replacing any current model.

## Preservation contract

Do not move the Convention Center, runway, crowd home positions, stage, docks, HQ, roads or any approved geography. Do not replace HERO. Do not change player controls, camera, collision, audio triggers, or existing crowd movement. Appearance is additive and removable by named groups.

## Verification boundary

Automated source/runtime regression checks can validate identity/wardrobe separation and preservation invariants. They cannot prove photorealism or actual iPad frame rate. Those remain unverified until the final GLB asset pack is imported and tested in the live game on a physical iPad.
