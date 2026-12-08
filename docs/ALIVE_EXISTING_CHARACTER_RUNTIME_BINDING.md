# ALIVE Existing Character Runtime Binding

## Purpose

This module is the reusable boundary between an ALIVE personal identity and a character object already owned by a host runtime. ALIVE remains independent of any one world or rendering engine; the host provides a resolver for its own registered character objects.

## Ownership and authorization

- The identity service is the primary access-control boundary. The runtime adapter requires an authenticated actor ID and a stable identity ID, then independently checks the returned identity against the shared personal-identity contract.
- The personal owner retains implicit owner access. Delegated viewers and editors receive only their granted role.
- Duplicate delegated subjects are rejected before a host object is resolved. Ambiguous grants never confer access.
- Only the personal owner can select a non-default Companion policy.
- The default Companion policy is owner-directed. External actions still require owner approval; the Companion cannot change identity, permissions, or share private memories by itself.

## Host resolver contract

A host injects `resolveExistingModel(modelRef, context)`. That resolver must map a known model reference to an object already owned by the host runtime or its approved asset registry.

The adapter:
- Returns the exact host object by reference.
- Does not import Three.js, construct geometry, clone or replace a model, insert a scene object, or change appearance.
- Does not fetch arbitrary URLs or accept filesystem paths as model references.
- Supports both `digital-human` and `stylized` identity forms through the same interface.
- Does not execute Companion actions or start background work.

## LAMBO CITY preservation note

The shared contract already reserves `existing:hero-model` as the founder's intended identity reference. This adapter deliberately does not wire that reference into the game yet.

The current mainline exposes a playable object through the player controller (`context.player`) and a separate HERO character through the NPC system (`npc.getHero()`). Those are distinct runtime objects. The host integration must bind the founder's identity to the owner's existing playable HERO object—not silently substitute the offstage/stage NPC instance—and must preserve the current Records HQ owner access. No game runtime, camera, controls, geography, stage/Jumbotron, Studio, audio, or session files are changed in this slice.

A later host-specific change must identify the already-approved playable object and connect it by reference only. It must not recreate or visually redesign HERO.

## Verification scope

The focused tests cover:
- Exact object-reference preservation for existing host models.
- Both supported character forms.
- Denial of uninvited actors before model resolution.
- Viewer access without owner controls.
- Owner-only Companion policy selection.
- Policy identity matching and policy validation.
- Fail-closed handling of duplicate grants, missing references, unresolved models, malformed identities, and invalid roles.

This is an Engine + Companion foundation slice, not a live world integration or a claim that HERO is already connected to an account.
