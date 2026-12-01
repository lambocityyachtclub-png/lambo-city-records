# LAMBO CITY — Living Code & Smart Code Direction

**Status:** Founder-approved creative and technical direction  
**Version:** 1.0  
**Date:** 2026-12-01  
**Applies to:** LAMBO CITY, ALIVE, browser rendering, world systems, and future connected experiences

## The central idea

**LAMBO CITY is the proving ground for a new way to build and experience browser-native worlds. ALIVE is the intelligence and development system that helps the world evolve safely.**

The ambition is not to make a browser game look like a lesser console game. It is to create an original, premium digital world that uses the browser as its native platform and makes intelligent use of the hardware available to each player.

Working identity: **LAMBO CITY — THE HOUSE OF CULTURE.**

The guiding principle is:

> One world. Different levels of power. No compromise in the identity.

The world should retain the same identity, geography, character, and experience across devices. Higher-capability devices may reveal richer fidelity, denser detail, more sophisticated effects, and additional presentation quality. Lower-capability devices should preserve the same world and core experience with carefully adapted rendering—not a different, stripped-down identity.

## The shared vocabulary

### Living Code

Systems that continue to evolve as the world runs. They can respond to changing conditions, player activity, world state, and approved creative direction while remaining inside their contracts.

Living Code does not mean uncontrolled self-modification. Every change remains bounded by explicit permissions, invariants, budgets, verification, and rollback.

### Smart Code

Code that understands its operating environment: its purpose, dependencies, constraints, available resources, and the experience it is responsible for protecting.

Smart Code should make context-aware decisions rather than applying blind optimizations. It must know what it is allowed to change and what must remain untouched.

### Adaptive Reality

A consistent world whose rendering quality responds intelligently to measured device capability and runtime conditions.

- Establish a premium quality target on capable hardware, including modern high-end iPads.
- Do not assume a device is weak based only on its category or user-agent string.
- Measure real frame time, GPU/CPU pressure where available, memory, loading, and sustained performance.
- Adapt expensive effects, render scale, detail density, and update rates only when evidence shows they are needed.
- Preserve the same art direction, proportions, geography, lighting intent, and world identity at every quality level.

### Creative Intelligence

ALIVE's ability to help develop, refine, diagnose, and maintain LAMBO CITY as a creative environment—not merely as a collection of code files.

ALIVE should evaluate technical performance and creative quality together. A faster result is not an improvement if it damages atmosphere, realism, scale, usability, or the intended experience.

## The creative standard

LAMBO CITY should feel like an original luxury culture universe: fashion, music, architecture, entertainment, vehicles, yachts, residences, retail, and social experiences designed as one coherent world.

The quality should be expressed through craftsmanship and detail:
- Distinctive original architecture, sculptural forms, and cinematic composition.
- Convincing glass, stone, marble, granite, metal, wood, leather, fabric, stitching, and surface finishes.
- Detailed clothing, shoes, watches, jewelry, handbags, furniture, vehicles, yachts, and interiors.
- Rich material depth, controlled reflections, nuanced lighting, and intentional color.
- Memorable arrivals, runway presentations, performances, exhibitions, social spaces, and discoveries.

Private creative references may inform the level of craft and ambition, but LAMBO CITY must create its own original shapes, patterns, products, visual signatures, and experiences. Do not copy protected logos, monograms, exact products, signature patterns, or branded trade dress.

## The camera is part of the experience

The camera is a storytelling and broadcast system, not just a way to look around.

Design experiences with intentional camera language:
- Arrival and entrance sequences.
- Runway, performance, and event camera paths.
- Close-up presentation of clothing, accessories, materials, vehicles, and crafted details.
- Smooth returns to free camera so players can explore and socialize.
- Future character-led broadcasts that let other players watch and participate in what a player is doing.

Camera work must respect the existing player controls, navigation, collision, and approved world layout. Do not introduce cinematic automation that traps or disorients the player.

## Technical strategy

Build on the existing browser-native architecture and introduce complexity only when it creates a measurable experience improvement.

Preferred principles:
1. Preserve the current Three.js 0.160.0 and modular ES-module architecture unless a separately approved technical decision changes it.
2. Use procedural materials and shaders, instancing, level of detail, batching, selective reflections, and efficient geometry where they produce visible value.
3. Spend GPU and CPU resources where players notice them most.
4. Prefer shared materials, reusable systems, lazy loading, and GPU-friendly updates.
5. Keep expensive analysis and ALIVE planning outside the real-time frame loop.
6. Treat WebGPU as a future capability to evaluate with a dependable fallback path; do not make production depend on an unproven browser/device combination.
7. Test on actual target devices and measure before lowering visual quality.
8. Avoid new paid AI services, unnecessary dependencies, heavyweight frameworks, and avoidable external assets.

A shader highlight is not a true scene reflection. A material parameter is not proof of luxury. A successful build is not proof of visual quality. Describe effects accurately and validate the experience in the running world.

## Protected world invariants

The following are protected unless the founder explicitly approves a specific change:
- Approved geography, district layout, building positions, footprints, roads, sidewalks, docks, marina, boardwalk, stage, Jumbotron, and Records HQ.
- Camera behavior, walking paths, joystick, WASD, collision, and player movement.
- HERO's approved identity, model, visual direction, and locked performance behavior.
- Existing working systems, account/security boundaries, ownership, and production access.
- The established LAMBO CITY identity and approved creative decisions.

The standing rule is **Preserve Position, Upgrade Scale & Realism.** Improve detail, materials, lighting, depth, proportions, and cinematic quality without moving or rebuilding approved world elements.

## ALIVE authority and safety

ALIVE must follow the contracts and autonomy model in [ALIVE_ARCHITECTURE.md](./ALIVE_ARCHITECTURE.md).

- ALIVE may exercise only authority explicitly granted by the owner.
- It may not expand its own permissions, rewrite trust roots, or weaken safety controls.
- Planning, building, evaluation, execution, and verification remain distinct responsibilities.
- Work should happen in isolated branches or workspaces before production.
- Protected geometry, navigation, camera, identity, security, and production behavior require the appropriate explicit authorization.
- Failed checks, ambiguous scope, or missing evidence mean stop—not bypass.
- Every consequential change should be reviewable and reversible, with a known-good recovery path.
- Production deployment must be verified, not merely assumed.

## Development sequence

1. **Establish the rendering foundation:** inspect the current engine, renderer, camera, scene lighting/environment, module lifecycle, and performance measurements.
2. **Prove premium adaptive rendering:** build a measured quality profile that gives capable iPads a genuinely high-quality experience by default and adapts only when needed.
3. **Develop signature materials and environments:** water, glass, stone, metals, fabric, vehicle finishes, and interior materials, with real visual validation.
4. **Make the camera cinematic:** create opt-in, interruptible camera language for arrivals, runway, performances, and product/detail shots.
5. **Turn the Convention Center into a destination:** fashion shows, front-row social experiences, exhibitions, music premieres, and special events using the existing approved footprint.
6. **Extend the system through ALIVE:** introduce contract-aware creative intelligence and quality monitoring, with strict authority boundaries and rollback.

Each milestone should be small enough to inspect and validate, but large enough to create a meaningful improvement. Avoid cosmetic changes that do not materially improve the experience.

## Decision test

Before accepting a feature or optimization, ask:

1. Does it strengthen the original LAMBO CITY identity?
2. Does it create a noticeable improvement for the player?
3. Does it preserve protected world positions and working systems?
4. Does it use device capability intelligently rather than assuming limitations?
5. Can it be measured, tested, reviewed, and rolled back?
6. Does it move the browser-native world toward a distinctive experience rather than imitate a conventional game?

**North star:** Don't follow the browser's assumed limitations. Design an original world that makes intelligent use of the browser and the hardware running it.
