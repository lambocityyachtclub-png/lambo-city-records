# ALIVE Existing Character Runtime Binding

## Purpose
A reusable boundary between an ALIVE personal identity and a character object already owned by a host runtime. ALIVE is independent of any one world or renderer; the host supplies its own registered-character resolver.

## Ownership and authorization
- The identity service is the primary access-control boundary. The adapter requires an authenticated actor ID and stable identity ID, then independently checks the returned record against the shared identity contract.
- The personal owner retains implicit owner access. Delegated viewers/editors receive only their granted role.
- Duplicate delegated subjects are rejected before a host object is resolved.
- Only the personal owner may select a non-default Companion policy.
- Default policy is owner-directed. External actions require owner approval; the Companion cannot change identity, permissions, or share private memories by itself.

## Host resolver contract
A host injects `resolveExistingModel(modelRef, context)`. It must map a known model reference to an object already owned by the host runtime or approved asset registry.

The adapter returns the exact host object by reference. It does not import Three.js, construct geometry, clone/replace a model, insert a scene object, change appearance, fetch arbitrary URLs, or execute Companion actions. Both digital-human and stylized forms use the same interface.

## LAMBO CITY preservation
The shared identity contract reserves `existing:hero-model` as the founder's intended identity reference. This adapter deliberately does not wire that reference into the game yet. The LAMBO CITY host must resolve the owner's existing playable HERO object, not the separate HERO NPC/stage object, and must preserve the owner's Records HQ access. This slice does not select between those runtime objects or alter either one.

No game runtime, HERO model, NPC registration, world geography, camera, controls, stage/Jumbotron, Studio, audio, or session files are changed.

## Reconciliation on current main — 2026-12-08
- Fresh base: `0cc25588ead123aa4e6a9f818ed91a5bed1ae006`.
- The earlier adapter branch was 4 commits ahead and 40 behind current main. Only the adapter, focused tests, and this document are ported to a fresh branch; no old branch history or unrelated runtime changes are included.
- Current main identity contract exports the required identity, access, and Companion-policy functions.
- No-paid worker PRs #215/#216 remain separate and unmerged. Their tests are not end-to-end worker evidence; the private endpoint still has the documented Preview Trusted Sources 401 blocker.
- Issue #43 remains the governing January 1, 2027 acceptance checklist.

## Focused verification
Tests cover exact host-object reference preservation, both character forms, denial of uninvited actors before model resolution, viewer access without owner controls, owner-only Companion policy selection, policy validation, duplicate-grant rejection, missing/unresolved model references, and malformed identities.

This is an Engine + Companion foundation slice, not a live world integration or a claim that HERO is connected to an account. A host-specific HERO resolver, Records HQ permission integration, and physical iPad Safari acceptance remain separate work.


## Current-main port verification — 2026-12-26

The original adapter proposal was reviewed against current `main` and ported without its historical branch ancestry.

- Fresh base: `6134353c9d0e45ca3820db031a094abda682c310`.
- Port branch: `alive/identity-runtime-adapter-current-main-2026-12-26`.
- Exact intended scope remains the adapter, its focused tests, and this document only.
- The current-main identity contract exports the required character-form, access, identity-validation, and Companion-policy functions.
- The host resolver remains an explicit injection point. HERO's playable model is not wired or modified by this adapter.
- The current-main port is not integrated. Exact-head automated tests and the owner-scope guard must pass before further review.
