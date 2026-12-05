<!-- Preserved from docs/five-step-master-roadmap at 4a181c07e06b68860688f8c3940429a7cfc62642. Imported for reconciliation; verify against current implementation before treating as runtime truth. -->

# LAMBO CITY — Five-Step Master Development Roadmap

**Project identity:** LAMBO CITY — THE HOUSE OF CULTURE  
**Status:** Owner-approved direction; roadmap documentation only  
**Purpose:** Preserve the agreed five-step development direction in the repository so future work stays aligned. This document supplements the existing North Star, Design Direction, Project Guardrails, and ALIVE Architecture. It does not replace them.

## The ambition

Build LAMBO CITY into an original, highly detailed, believable digital destination with the environmental ambition of a premium open-world game, expressive and recognizable characters, and the cohesive craftsmanship of a luxury fashion and culture house.

The creative references are sources of inspiration, not templates to copy. LAMBO CITY must develop its own architecture, patterns, characters, clothing, products, stories, visual signatures, and intellectual property. Do not reproduce another company's logos, monograms, signature patterns, exact products, characters, or trade dress.

## The five steps

### Step 1 — Protect, inspect, and inventory the existing world

**Objective:** Establish an accurate picture of the current project before making further changes.

Inventory and verify what is implemented, what works, what is partially complete, and what remains only planned. Include, where present:

- Convention Center and its approved architecture/interior experiences.
- Marina, docks, waterfront, boardwalk, Yacht Club, and yacht.
- Records HQ, floors, elevator, and approved interiors.
- Existing roads, sidewalks, district layout, paths, camera, movement, and collisions.
- Grand Stage, Jumbotron, HERO performance, music, crowd, and event systems.
- Stores, characters, wardrobe systems, accounts/ALIVE foundations, and other connected experiences.
- Runtime architecture, assets, dependencies, tests, deployment flow, and known-good production baseline.

**Required output:** A dated inventory and dependency map that distinguishes implemented, partially implemented, planned, and unverified capabilities. Record protected landmarks and experiences, current known-good commits/deployments, available tests, and risks.

**Rules:** Read before writing. Do not infer implementation from plans or documentation alone. Do not change application source, move geometry, remove features, replace systems, create a preview, or deploy as part of the audit. Report uncertainties honestly.

**Exit gate:** The owner can see what exists and what the safest next focused task is. No production behavior has changed.

### Step 2 — Raise character quality and social believability

**Objective:** Evolve the existing character foundation toward expressive, memorable, high-quality characters that feel at home in LAMBO CITY.

Quality areas:

- Distinct, stable character identities and recognizable silhouettes.
- Detailed faces, eyes, skin, hair, and believable proportions.
- High-quality, coherent clothing, materials, accessories, and fit.
- Expressions, idle behavior, gestures, locomotion, and context-aware animation.
- Convincing social behavior, crowd variety, and appropriate reactions to events.
- Clear quality tiers: principal/hero characters receive the highest detail; social characters remain recognizable and expressive; background crowds use efficient, scalable detail.

**Rules:** Inspect and extend the existing character and wardrobe systems before proposing replacements. Preserve HERO's approved identity and model. Do not copy AI Town characters or another game's proprietary designs. Maintain iPad, mobile Safari, and desktop performance.

**Exit gate:** A representative set of characters demonstrates consistent identity, improved visual quality, believable movement/behavior, and acceptable performance in the actual running world.

### Step 3 — Apply the LAMBO CITY visual identity across the existing world

**Objective:** Make the established world feel like one original, carefully art-directed luxury culture destination.

Creative language includes:

- Sculptural coastal forms and water-aware architecture.
- Curved and reflective glass used with purpose.
- Warm walnut and cognac wood, cream and sand stone, champagne-bronze metal, rich leather, and tailored fabrics.
- Original LAMBO CITY checker/geometric graphics, quilting, ocean-inspired forms, and playful artistic details.
- Thoughtful furniture, storefronts, signage, landscaping, lighting, and material transitions.
- Cinematic composition, believable scale, water/reflections, and crafted environmental detail.

Apply the language consistently but not mechanically. Each district and destination can have its own personality while remaining part of the same world.

**Rules:** Preserve approved geography, building footprints, landmarks, street layout, camera sightlines, walking paths, and interactions. Upgrade material quality, realism, detail, lighting, and presentation around the existing foundation. Prefer efficient materials, reusable assets, baked/emissive lighting where suitable, and restrained real-time lights. No unnecessary map expansion or visual clutter.

**Exit gate:** The approved existing areas read as a cohesive, original LAMBO CITY world and remain functional and performant on target devices.

### Step 4 — Finish and connect the signature experiences

**Objective:** Make the existing destinations feel complete, intentional, and worth visiting before expanding the map.

Prioritize existing systems and locations, including:

- Convention Center as a destination for culture, fashion presentations, music premieres, exhibitions, launches, and community events.
- Grand Stage and Jumbotron as a reusable event/performance platform.
- HERO performance and its established timing, music, character, and event presentation.
- Waterfront, marina, docks, boardwalk, Yacht Club, and VIP arrival/boarding experiences.
- Records HQ and its approved access rules and owner/team experiences.
- Existing stores and other implemented public destinations.
- ALIVE-connected experiences and future Villas only when their scope and implementation are verified and approved.

Improve the visitor journey, transitions, wayfinding, arrival, atmosphere, and relationships between destinations. Reuse existing venues and systems instead of creating duplicates.

**Rules:** Do not disturb working HERO performance behavior, approved Convention Center design, protected HQ access, or other completed experiences. Do not describe planned features as implemented. Any new feature must have a specific purpose, defined scope, dependencies, performance budget, and owner approval.

**Exit gate:** The core destinations connect into a coherent experience, and existing signature features still work after each focused, verified change.

### Step 5 — Mature ALIVE as the owner-governed development system

**Objective:** Make ALIVE a trustworthy system that understands the project and helps improve it within explicit owner-defined boundaries.

Progress in controlled stages:

1. **Understand:** Read-only project inventory, dependency mapping, and diagnostics.
2. **Plan:** Contract-aware recommendations with exact scope, protected invariants, risks, and evidence requirements.
3. **Prepare:** Isolated branch/workspace changes with tests and reviewable diffs.
4. **Verify:** Automated checks plus relevant visual, gameplay, performance, and device evidence.
5. **Operate selectively:** Only narrowly pre-authorized low-risk operations after contracts, budgets, audit records, and rollback paths are proven.
6. **Expand carefully:** Broader coordination only through explicit owner authorization and independently enforced permission boundaries.

**Rules:** ALIVE may never grant itself authority, weaken its contracts, alter ownership/security, expose production credentials, spend money, publish major releases, or deploy protected changes without the required owner authorization. Keep planning, execution, and verification separated. No paid model provider, background worker, deployment adapter, or autonomous capability should be assumed connected unless verified in the repository and environment.

**Exit gate:** ALIVE can demonstrate bounded project understanding, traceable proposals, isolated execution, reliable validation, owner review, and recoverability before any higher autonomy is enabled.

## Delivery and approval protocol

Every implementation task follows the repository's existing `PROJECT_GUARDRAILS.md`:

1. Inspect the current production baseline and relevant source.
2. Identify dependencies and protected behavior.
3. State the exact goal, allowed files, must-preserve behavior, validation, and authorization.
4. Use a task-specific branch and a small, reviewable change.
5. Test and inspect the complete diff; report exactly what was and was not verified.
6. Provide a preview when the change requires visual or gameplay review.
7. Obtain the owner's approval for the exact production change before merging/deploying.

Documentation updates do not authorize application-code changes. A roadmap item is not permission to begin every feature in that phase.

## Current starting point

**The active next task is Step 1: the read-only preservation and implementation audit.**

Do not skip ahead to character redesign, world redesign, feature expansion, or ALIVE autonomy until the inventory establishes the real current state and the owner approves the next focused task.

## Permanent preservation rules

- Preserve the current working production experience.
- Preserve approved geography, landmark positions, camera, movement, and navigation.
- Preserve existing Convention Center work, HERO performance, HQ experiences, and other completed features.
- Inspect before assuming something is missing.
- Prefer additive, modular, reversible improvements.
- Never replace the project or rewrite unrelated systems to solve a narrow task.
- No preview, merge, or production deployment without the applicable owner approval.
- When uncertain, stop, preserve, and ask.

**The direction:** Protect what has been built. Make the characters feel alive. Make the world feel crafted. Make the experiences feel complete. Make ALIVE trustworthy. Build LAMBO CITY into THE HOUSE OF CULTURE without losing the world that already exists.
