# ALIVE Fashion Character System — V1

**Status:** Owner-approved implementation direction; V1 runway character pass in progress  
**Primary venue:** Existing LAMBO CITY Convention Center  
**Runtime:** Three.js 0.160.0, browser-native modules  
**Performance target:** iPad Safari and desktop; no paid AI service or new runtime dependency

## Creative contract

LAMBO CITY characters should combine the attractive, highly styled character presentation that the owner likes in Enjoy AI Town with an original LAMBO CITY identity. This is an inspiration for the quality and workflow, not a copy of Enjoy's proprietary implementation or another fashion house's protected designs.

The camera-visible character is the product. A character is not complete because a mesh exists; it must read well from the actual player camera, under the venue's real lighting, at the distance people will view the runway.

## Character identity rules

1. **Recognizable identity:** face proportions, skin tone, hair silhouette and body proportions remain stable when clothing changes.
2. **Editorial attractiveness:** intentional face shape, eyes, brows, nose, lips, hairline, hairstyle, silhouette and posture.
3. **Fashion detail:** layered tailoring, fabric pattern, seams, collars, buttons, accessories, jewelry, watches, eyewear and footwear.
4. **Original LAMBO CITY design:** original Yacht Club checker treatments, palettes, motifs and garment construction. No copied logos, monograms, signature artwork or implied affiliation.
5. **Real 3D characters:** runway characters must be three-dimensional, animated and legible from multiple camera angles; a flat portrait alone is not a finished avatar.
6. **Performance:** shared materials and geometry where practical, restrained mesh counts, no new real-time lights, and no paid runtime generation dependency.

## AI Town-inspired creation workflow

The documented workflow to adapt is: establish a character identity; create an appearance reference; define a wardrobe look in natural language; preserve identity while changing outfits; review the result for anatomy and visual quality; then publish the look to the world.

Enjoy's underlying generation model and complete prompt formula are proprietary and are not assumed to be available. LAMBO CITY will own its own prompts, visual references, character data and 3D asset pipeline.

## V1 shipped scope

- Upgrade the existing four runway models with distinct hair silhouettes and additional facial landmarks.
- Improve garment readability with layered collars, plackets, buttons, pockets, seams, belts and footwear details.
- Keep the existing four Yacht Club collection looks, runway path, show choreography, music behavior and Convention Center placement.
- Do not change HERO, the city map, venue shell, collision, player movement, camera, or startup order.

V1 is a procedural visual upgrade, not yet photorealistic AI avatar generation. It does not claim to reproduce Enjoy's proprietary model or to provide photo-to-avatar conversion.

## Next asset-quality stage

- Create original character reference boards for a diverse cast and multiple editorial styles.
- Establish an identity sheet for each character: front, three-quarter and profile views; hair; skin; facial proportions; body silhouette; expression.
- Produce or source properly licensed, optimized rigged GLB character assets and original garment assets.
- Keep identity and wardrobe as separate layers so outfit changes do not regenerate or replace the character's face.
- Add optional photo-guided creation only after privacy, consent, storage, moderation and cost boundaries are defined.
- Validate models in the real Convention Center camera views on iPad and desktop before treating them as finished.

## Protected boundaries

- Preserve approved city coordinates and all existing Convention Center geometry and circulation.
- Do not change HERO's model or performance.
- Do not add new account, multiplayer, commerce, image-generation API, paid AI, or external runtime dependencies in this V1 pass.
- Do not claim iPad visual verification without an actual device test.
- If a roof, balcony or overhead structure obstructs the show, diagnose the actual camera view first. Prefer camera-aware cutaway/fade or a carefully scoped camera framing adjustment; do not move approved venue geometry as a shortcut.

## Acceptance

- Existing fashion-show integration test passes.
- Updated runway module passes Node syntax validation.
- Existing runway path, collection labels, audio behavior and startup integration remain intact.
- Preview deployment is READY before production promotion.
- Actual in-game visual quality and iPad performance remain explicitly pending owner play-test until verified.
