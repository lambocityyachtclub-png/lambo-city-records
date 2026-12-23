# LAMBO CITY — Premium Runway Characters V1

**Status:** Preview implementation; not approved for production until visual and device review  
**Scope:** Replace the four procedural runway figures with generated, rigged, animated human characters while retaining the existing runway choreography and procedural fallback.

## Selected character technology

Ara 3D Gen is an open-source, self-hostable character generator/runtime. The project uses the browser library pinned to ara3d@0.20.0, with Three.js 0.160.0. Its character body data is based on CC0 MakeHuman assets; its animation data is from the CMU Graphics Lab Motion Capture Database. The library is MIT-licensed. No paid AI API, subscription, or generation credit is required.

The library builds characters in a worker on the visitor's device, returns normal Three.js scene objects and animation clips, and supports facial expressions, blinking, and lip-sync. The runtime loads only the body/clothing/texture data required by the selected looks from its public CDN.

## Collection 001

Four original LAMBO CITY Yacht Club looks are configured:
- THE BREAKER — electric-cobalt resort tailoring with pearl contrast
- THE SUNSET CLUB — coral statement styling with sea-glass accents
- THE TIDELINE — turquoise coastal street-luxury with pearl contrast
- THE GOLDEN HOUR — golden statement styling with deep-cobalt contrast

The designs use original palettes and generic geometric/resort patterns. They do not use third-party fashion-house logos, monograms, protected artwork, or implied brand affiliation.

Each character is configured as an adult, with an individual body/face/hair profile, game rig, face blend shapes, speech shapes, and only idle/walk animations. Medium detail is the initial mobile-conscious setting (roughly 45–65k triangles per dressed character according to the generator documentation). The model is scaled to the existing runway figure height and inherits the existing runway model's position, rotation, and visibility.

## Integration and safety

- premiumFashionCharacters.js initializes after the existing heroFashionRunwayShow.
- The existing runway system continues to own the four-look sequence, timing, positions, turn, return, music, and proximity behavior.
- Each premium model replaces only the visual model reference for its corresponding runway rig.
- The original procedural model remains in the scene as a hidden fallback. If the CDN, worker, or model generation fails, the original runway show remains visible and functional.
- No changes to HERO, the Convention Center shell, player movement, camera, collision, input, city geography, music URL, or existing runway coordinates.
- No new runtime lights, timers, backend services, paid APIs, or package/build-system dependency.
- The page import map resolves Ara's three peer dependency to the exact Three.js 0.160.0 module already used by LAMBO CITY.
- Premium generation is deferred until the player approaches the runway (70 world units); the existing procedural show remains visible during initial startup, and the browser gets a render/input opportunity between character generations.

## Performance and verification boundary

This is the first real rigged-human integration, not a claim of photorealistic AAA quality. The initial cast uses medium detail and four models, with idle/walk clips only. It must be inspected on the actual Convention Center camera and on a physical iPad before raising detail or expanding the cast.

Automated checks can validate integration, fallback behavior, rig/animation setup, and preservation boundaries. They cannot prove the visual quality of the generated faces, clothing fit, or real-device frame rate.

## Next stage

After visual approval:
1. Tune camera-aware ceiling/overhead fade or cutaway so the runway remains visible from the player's actual camera.
2. Build original LAMBO CITY checker-print and garment-specific material treatments on top of the rigged body assets.
3. Reuse the same character identity and wardrobe definitions for ALIVE profile avatars.
4. Add more runway-specific animation clips and evaluate higher detail selectively for close-up models.
