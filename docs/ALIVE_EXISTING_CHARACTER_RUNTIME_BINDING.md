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

A host injects resolveExistingModel(modelRef, context). That resolver must map a known model reference to an object already owned by the host runtime or its approved asset registry.

The adapter:
- Returns the exact host object by reference.
- Does not import Three.js, construct geometry, clone or replace a model, insert a scene object, or change appearance.
- Does not fetch arbitrary URLs or accept filesystem paths as model references.
- Supports both digital-human and stylized identity forms through the same interface.
- Does not execute Companion actions or start background work.

## LAMBO CITY preservation note

The shared identity contract reserves existing:hero-model as the founder's intended identity reference. This adapter deliberately does not wire that reference into the game yet.

The LAMBO CITY host must resolve the owner's existing playable HERO object, not silently substitute the separate HERO NPC/stage object. It must preserve the owner's Records HQ access. This slice does not select between those runtime objects or alter either one.

No game runtime, HERO model, NPC registration, world geography, camera, controls, stage/Jumbotron, Studio, audio, or session files are changed.

## Current-main reconciliation — 2026-12-02

- Fresh main at branch creation: 054dbdb441ba4a29ddfa67dfb735b478240c7d98.
- The prior draft PR #213 was based on 5db1c1dde5f61b9d0989a710fca1b127d2e73874 and had diverged from current main by 12 commits. This fresh branch reintroduces only the reusable adapter, its focused tests, and this document; it does not import the old branch history.
- The current main identity contract exports the required access, identity-validation, and Companion-policy functions. Duplicate delegated grant subjects are checked again inside the adapter so malformed persisted records fail closed even before a separate identity-contract hardening change is reviewed.
- The current no-paid worker PRs #215 and #216 remain separate, unmerged work. PR #215 is 14 commits ahead of its legacy worker integration base and passed PR validation, but task-resolution, proposal-test, and draft-publisher jobs were skipped on that pull-request event. PR #216 is 12 commits ahead and 11 behind current main; it must be reconciled separately before review. Neither result proves the iPad-to-draft-PR worker loop.
- The known Vercel Preview HTTP 401 still occurs before the private-task handler. Do not weaken deployment protection. The owner-controlled Preview-only Trusted Sources entry recorded in release issue #43 remains the required authorization step if the endpoint is still protected.
- Release issue #43 remains the governing January 1, 2027 acceptance checklist.

## Verification scope

The focused tests cover:
- Exact object-reference preservation for existing host models.
- Both supported character forms.
- Denial of uninvited actors before model resolution.
- Viewer access without owner controls.
- Owner-only Companion policy selection.
- Policy identity matching and policy validation.
- Fail-closed handling of duplicate grants, missing references, unresolved models, malformed identities, and invalid roles.

This is an Engine + Companion foundation slice, not a live world integration or a claim that HERO is already connected to an account. Physical iPad Safari acceptance and a host-specific HERO resolver remain separate work.

## Exact-head verification — 2026-12-02

- Branch head before this verification note: fd4c16c48fd8826ef968b465af94ab2952d70e0c.
- Development Engine Tests: passed — run 46831472498. The run included the complete development engine and blueprint discovery checks.
- The initial Change Scope Guard run 46831472427 failed because the PR body used a different heading for its exact file list. The PR description has been corrected to the required Authorized change scope and Founder authorization headings. A new commit updates this log to retrigger the guard against the corrected declaration; the guard must pass on the new exact head before this slice is considered fully verified.
- Vercel Preview status for the initial head: success. This is a build status only, not physical iPad Safari acceptance or a live HERO binding.
