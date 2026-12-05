<!-- Preserved from creative/lambo-city-luxury-visual-direction-2026-12-01 at e22724d2ee1d54d79e6987199eecca621c5449cf. Imported for reconciliation; verify against current implementation before treating as runtime truth. -->

# LAMBO CITY — Creative Direction & Hard-Rollout Brief

**Status:** Founder-approved creative direction for development planning  
**Date:** 1 December 2026  
**Release rule:** Documentation only. This brief does not authorize a production deployment or mark any unfinished feature as released.

## 1. North star

LAMBO CITY should feel like a complete luxury culture and entertainment world with its own recognizable identity—not a collection of unrelated expensive-looking game assets.

The visual world is the immediate priority. The founder wants to continue designing and shaping the visible game now; backend systems, automation, ALIVE, and other advanced capabilities must continue on a parallel track and must never hold up visual-world progress.

The website/game should continue to enter directly into the existing world. Do not introduce a separate pre-entry welcome page or force account creation before exploration.

## 2. Creative references and how to use them

### Pharrell Williams x Louis Vuitton
Use the collaboration as inspiration for cultural scale and creative convergence: fashion, music, architecture, spectacle, storytelling, celebrity/cultural energy, and memorable public experiences working together.

### Louis Vuitton as a luxury house
Study the discipline of product and brand execution: material selection, proportion, construction, stitching, hardware, finish, consistency, presentation, packaging, and quality control. Apply that attention to detail across LAMBO CITY environments and products.

### Originality and intellectual property
These are references for quality, ambition, and strategic thinking—not templates to copy. Do not reproduce Louis Vuitton trademarks, monograms, signature patterns, protected product designs, or Pharrell/LV campaign artwork. Build original LAMBO CITY marks, motifs, silhouettes, materials, and visual codes.

## 3. LAMBO CITY visual quality standard

Every visible asset should feel intentional and belong to one coherent design language.

- **Materials:** believable stone, glass, metal, wood, leather, fabric, concrete, water, and landscaping; avoid generic shiny/plastic finishes.
- **Craft:** considered seams, edges, joinery, trim, hardware, surface transitions, signage mounts, and product construction.
- **Lighting:** deliberate day/evening/night moods; warm architectural lighting where appropriate; readable spaces without excessive bloom or visual noise.
- **Typography and identity:** consistent original LAMBO CITY typography, logos, wayfinding, storefront signs, and hierarchy.
- **Composition:** coherent streets, sidewalks, boardwalks, waterfront connections, building scale, and sightlines. Preserve navigability and the established map logic.
- **Atmosphere:** premium, cinematic, culturally alive, welcoming, and distinctive—not merely gold accents everywhere.
- **Performance:** visual improvements must respect the existing Three.js/browser performance budget, especially on mobile devices.

## 4. Immediate creative priority: elevate the existing world

Do not expand the map as a substitute for finishing the current experience. Improve existing spaces in focused, reviewable increments.

### First visual release candidate: luxury waterfront / marina
1. Finish and verify the natural marina water refinement already tracked in PR #218 before promoting it.
2. Review water color, restrained wave movement, reflections, shoreline transitions, and performance in the actual running world.
3. Refine the existing waterfront's architecture, storefront presentation, materials, lighting, signage, and public-realm details.
4. Preserve the current footprint, roads, sidewalks, boardwalk connections, dock/stage positions, camera, controls, and gameplay unless a separately scoped change is approved.
5. Capture before/after evidence and verify on a real mobile browser before release.

### Subsequent visual priorities
- Make LAMBO CITY Records HQ / convention center a recognizable landmark.
- Establish consistent storefront, hospitality, Yacht Club, and fashion-retail design standards.
- Develop fashion/culture experiences in-world: runway events, collection launches, waterfront gatherings, music performances, and other memorable cultural moments.
- Extend the same visual standards to clothing, luggage, accessories, jewelry, packaging, and merchandise concepts.

These are roadmap priorities, not claims that the features currently exist or are complete.

## 5. Alignment with the existing company and product architecture

Use the repository's existing documents as the source of truth. Do not invent or rename a competing pillar taxonomy.

The current canonical documents describe several related but distinct layers:

- **North Star:** the immersive luxury coastal destination and its connected places, experiences, and protected existing world.
- **Product ecosystem:** the LAMBO CITY World, Studio, Commerce, and Digital Real Estate. The ecosystem plan describes these as four connected product surfaces with explicit interfaces, not a newly named three-pillar model.
- **Company divisions:** LAMBO CITY Records, Touring, Fashion, Digital, Gaming, and Entertainment. These are strategic business capabilities, not interchangeable with the product surfaces.
- **Development system:** ALIVE / the Autonomous Development Engine supports planning, implementation, verification, and safe evolution of the ecosystem; it is not a replacement name for one of the product surfaces.

If the founder maintains a separate three-pillar model outside these checked documents, add or identify that canonical source before using its exact names in implementation plans. Until then, preserve the existing terms above and do not claim the repository defines a three-pillar taxonomy.

## 6. Parallel development: world design and ALIVE

### Track A — visible world (founder-led creative priority)
The founder continues shaping the look and feel of LAMBO CITY now. Visual progress must not wait for ALIVE to be finished.

### Track B — ALIVE (parallel development roadmap)
ALIVE is intended to become an intelligent development ecosystem that uses the project's blueprint, pillars, inspirations, architecture, and change history to understand:
1. the intended vision;
2. what is actually implemented and working;
3. what is unfinished, failing, or missing;
4. which improvements best advance the vision without damaging existing systems.

Its staged capabilities should progress from project understanding and system mapping, to opportunity identification and scoped proposals, to isolated code changes and automated verification, and only then to carefully bounded autonomy.

ALIVE should build and test in a protected environment. It must not overwrite active founder work, bypass safeguards, or deploy unverified changes. It should earn greater autonomy through demonstrated reliability. No claim of background or autonomous execution should be made unless the implementation and its actual operation are verified.

## 7. Hard-rollout release policy

A feature may exist in source code without being a released feature.

Use these lifecycle states consistently:
1. **Designed** — intent, acceptance criteria, and dependencies are defined.
2. **Building** — implementation is in progress.
3. **Testing** — automated and relevant integration checks are running.
4. **Ready** — required checks pass, integration is verified, and any required device/browser review is complete.
5. **Released** — explicitly approved and promoted to the live experience.

Unfinished or unverified systems remain roadmap items or are kept disabled/hidden from the public experience. Do not advertise roadmap features as available. Do not deploy a release candidate with unexplained failing required checks. Production deployment requires the appropriate explicit owner authorization and existing project safeguards.

## 8. Working method and founder experience

- Keep work in small, coherent, reviewable increments.
- Protect working systems and preserve existing behavior unless a change is explicitly scoped.
- Prefer complete, verified improvements over broad speculative rewrites.
- Explain technical status plainly: what changed, what was tested, what remains blocked, and whether it is actually live.
- Do not ask the founder to perform unnecessary GitHub, terminal, or deployment chores when connected tools can handle the work.
- The founder is the creative authority. Art direction is iterative: review the result, change what does not feel right, and keep refining.
- Do not claim that code was changed, deployed, or independently developed between conversations unless that action is confirmed by repository/deployment evidence.

## 9. First execution sequence

1. Reconcile this brief with the canonical North Star, product ecosystem, company divisions, and development-engine documents.
2. Verify the exact current state of the marina water release candidate (PR #218), including the failing world-system test; investigate and fix the underlying mismatch rather than bypassing the check.
3. Verify a preview built from the exact candidate commit, then review the actual world experience and mobile performance.
4. Release only when the project's required checks pass and the change is approved under its existing safeguards.
5. Begin the next small waterfront quality pass while ALIVE development proceeds separately.

**Founder direction in one sentence:** Build the visible LAMBO CITY world now; develop ALIVE and unfinished backend capabilities in parallel; promote only completed, tested, approved work in a deliberate hard rollout.
