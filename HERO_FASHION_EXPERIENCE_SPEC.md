# HERO Fashion Experience — Implementation Specification

**Project:** LAMBO CITY — THE HOUSE OF CULTURE  
**Status:** Owner-approved creative direction; implementation preview scope  
**Branch:** `feature/hero-fashion-experience`

## Goal

Add the first HERO fashion-show environment inside the existing LAMBO CITY Convention Center. This is an additive event installation, not a venue rebuild, district expansion, or map change.

## Creative pillars (internal reference only)

The three owner-defined pillars are:

1. **Automotive identity** — Lamborghini as a private creative reference: precision, performance, sculptural form, and confident proportions.
2. **Luxury experience** — Louis Vuitton as a private creative reference: craftsmanship, material quality, fashion presentation, and a complete event atmosphere.
3. **Art and imagination** — Takashi Murakami as a private creative reference: expressive color, playful surprise, and imaginative art direction.

These names are private design references only. Do not render their names, logos, monograms, signature artwork, product designs, or any suggestion of affiliation in the public world. All in-world designs must be original LAMBO CITY work. Luxury should feel playful, surprising, and alive—not sterile.

## Venue facts verified in current source

- The existing Convention Center is initialized by `conferenceCenterDistrict.js` from `main.js`.
- `cityMap.js` currently places the center at X=0, Z=97 with a 66 × 52 unit footprint.
- The existing interior floor is 64 × 50 units, centered at Y=2.05.
- The existing exhibition feature stage is 22 × 8 units at X=0, Z=105, with its top at approximately Y=2.94.
- The existing hall includes a south entrance, reception island, twin stair flights, upper gallery, presentation screen, rear display wall, glass curtain walls, and existing arrival plaza.
- The runway must use the existing feature stage as its end platform; do not create a second stage.

## Proposed installation

1. **Central runway:** a 5.2 × 10 unit raised obsidian runway, centered at X=0, Z=96. Its north edge meets the existing feature stage at Z=101 and its deck aligns to the existing stage top at Y≈2.94.
2. **Audience seating:** mirrored seating banks on both sides of the runway, using lightweight instanced geometry and shared materials. Keep the existing central entrance, reception, stair flights, and circulation clear.
3. **Runway finish:** dark reflective material, fine champagne-metal edge reveals, and restrained emissive accents. Do not add real-time lights.
4. **Collection presentation:** use the existing feature stage and existing display surfaces. Add only a restrained three-part original sculptural collection treatment that expresses the private pillars through abstract automotive geometry, crafted luxury materials, and playful original color/art forms. No copied trade dress or recognizable branded motifs.
5. **Event atmosphere:** the Convention Center should read as a fashion destination while remaining usable as a general exhibition/event venue. No new account, multiplayer, commerce, or backend requirements.

## Protected elements

Do not change:
- Any existing city coordinates, land, roads, sidewalks, waterfront, boardwalk, marina, yacht, stage, Jumbotron, or Records HQ.
- The Convention Center shell, glass, entrance, reception, stairs, gallery, existing stage, screens, plaza, or collision.
- HERO's existing character model, performance, animations, camera, controls, player movement, or input behavior.
- Existing startup ordering except for registering this new module immediately after the Convention Center module.
- Existing labels or sponsor content.

The new layer must have its own stable scene root and be idempotent. It must not register new collisions or block navigation.

## Allowed files

- `HERO_FASHION_EXPERIENCE_SPEC.md` — this specification.
- `heroFashionExperience.js` — new additive scene layer.
- `main.js` — register and load the new layer immediately after `conferenceCenterDistrict.js`.
- `scripts/test-hero-fashion-experience.mjs` — focused static integration and preservation checks.
- `.github/workflows/world-system-checks.yml` — register syntax and regression checks for the new module.

No other files are in scope.

## Validation

- Run the focused Node test.
- Run syntax validation on the new module and edited startup file.
- Confirm the existing Convention Center module remains byte-for-byte unchanged.
- Confirm the new module adds no real-time lights, collision registrations, input listeners, player/camera changes, external dependencies, or changes to protected geometry.
- Obtain a successful Vercel preview deployment before any production release.
- Test the preview on the actual game page. Desktop/iPad visual and movement verification must be distinguished from automated checks.

## Release

The owner has approved the described creative experience. Production release still follows the repository's preview-first and verified-change safeguards. Do not claim iPad/gameplay verification unless it has actually been performed.


## Validation maintenance
Legacy CI assertions have been aligned with the repository's current staged dynamic-import startup. The change-scope list is kept as exact file paths for the repository guard.

The live-stage-drummer regression test is also updated to recognize the staged loader; no runtime drummer code is changed.

The finale-fireworks test now also verifies the staged startup registration without altering the fireworks runtime.

Additional world regression assertions for storefront and character modules now match staged startup; gameplay and character runtime code remain untouched.
