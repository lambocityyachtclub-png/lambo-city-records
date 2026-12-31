# ALIVE Personal Identity System 1.0

**Status:** Owner-authorized product and architecture blueprint; Preview/review only.  
**Date:** 2026-12-30  
**Repository:** `lambocityyachtclub-png/lambo-city-records`  
**Branch:** `alive/personal-identity-system-1-0-blueprint-2026-12-30`  
**Authority:** Hero is owner and final approver. This document does not authorize production deployment, merge, paid AI, autonomous external actions, database migrations, or changes to protected world/Studio systems.

## 1. Product definition

ALIVE Personal Identity is a person's persistent, owner-controlled identity and intelligent personal counterpart. In LAMBO CITY, it appears as a small embodied "mini-me" — a chosen, aspirational representation of the person — connected to an intelligence layer and to a personal memory archive.

It is more than a game avatar, social profile, login, or chatbot.

The person's ALIVE identity brings together:

1. **Likeness and personal brand** — the representation they choose, customize, present, and authorize others to use.
2. **Personal memory card** — an organized, owner-controlled record of ideas, goals, creations, projects, experiences, preferences, and milestones.
3. **ALIVE Companion** — an intelligent counterpart that can recall approved context, help develop ideas, organize work, surface opportunities, and use explicitly authorized capabilities.
4. **Personal data control** — understandable visibility into what information exists, where it came from, who or what can access it, how it is used, and how the owner can correct, export, restrict, or delete it.
5. **Portable identity** — the same person and identity can appear across LAMBO CITY and future supported environments without being owned by any one property, venue, world, or account provider.

**Product promise:** A person can build a recognizable identity, preserve the things that matter to them, understand and control their information, and develop an intelligent companion that grows with their direction.

## 2. Core concepts and boundaries

Keep these concepts distinct in both the data model and the user experience.

| Concept | Meaning | Must not be confused with |
|---|---|---|
| Person / owner | The human who controls the identity | A username, property, artist page, or organization |
| Player account | An optional authentication method for sign-in and cross-device sync | Ownership of the ALIVE identity itself |
| ALIVE identity | The durable personal identity, preferences, representation, permissions, and relationship with ALIVE | A login record or a single avatar file |
| Mini-me / Companion | The embodied and intelligent representation attached to the identity | The canonical owner or an independently authorized agent |
| Memory card | Owner-controlled records of ideas, creations, goals, experiences, and approved context | An unrestricted transcript dump or public social feed |
| LAMBO CITY profile | The identity's presentation and social presence inside this world | The owner’s entire ALIVE identity |
| Property / residence | A place the person may access, rent, own, or be invited into under separate rules | A prerequisite for identity, memory, or Companion access |
| Artist identity / business | A professional public-facing identity and its releases, fans, and reporting | The person's private ALIVE memory or personal account |

A person must be able to create and use an identity without owning or renting a property. Property access, Yacht Club membership, artist status, reputation, and event permissions are separate entitlements. They may enrich the experience but must not determine who owns the identity.

## 3. Mini-me experience

### 3.1 Purpose

The mini-me is the person's chosen, embodied personal counterpart: a smaller, approachable representation of who they are and who they aspire to become. It can be present in the world and accessible from the citizen phone.

It should feel personal, expressive, premium, and alive — not like a generic stock avatar or a replacement for the existing LAMBO CITY characters.

### 3.2 Representation and likeness controls

The owner controls:
- Display name, presentation, personal brand, and discoverability.
- The selected character form and appearance settings.
- Whether to use an existing approved character/model reference or a separately created representation.
- Which likeness assets may be displayed, transformed, generated from, or shared.
- The purpose, audience, destination, duration, and revocation of any permission to use likeness assets.
- Whether the Companion may speak or act in the owner's voice, and any separately required voice permission.

No photo-based likeness generation, voice cloning, biometric inference, or external likeness licensing is claimed as an existing capability. Those require separate product design, explicit informed consent, secure asset handling, abuse prevention, and owner approval before implementation.

A platform or world integration receives only the rights and access the owner explicitly grants. Account creation or avatar upload is not blanket permission for advertising, training, merchandising, public redistribution, or third-party reuse.

### 3.3 Embodiment in LAMBO CITY

- The citizen phone is the reliable primary access point for the identity and Companion.
- The mini-me may also appear as an in-world character through a host-owned character resolver.
- The world may render the representation but does not become the identity owner.
- Existing HERO and other protected characters must not be recreated, replaced, visually modified, or transferred as a side effect of identity integration.
- Character appearance changes do not reset the person's identity, relationships, memory, or history.
- The same identity should be portable to future supported ALIVE environments through explicit integration grants.

## 4. Personal memory card

The memory card is a structured, useful archive — the person's "memory card of great ideas" — not merely a conversation history.

### 4.1 Initial memory categories

- **Ideas:** sparks, concepts, notes, inventions, creative directions, and future possibilities.
- **Goals:** personal and professional intentions, milestones, and progress.
- **Creations:** songs, beats, recordings, designs, writing, videos, projects, and other work.
- **Projects:** plans, collaborators, tasks, decisions, versions, and supporting references.
- **Experiences:** owner-selected moments, events, learning, and achievements.
- **Preferences:** owner-stated working styles, interests, and choices.
- **Relationships:** only information the owner deliberately saves and has a legitimate basis to retain.

Each record should carry provenance: who created it, whether it was owner-stated or Companion-suggested, when it was created or changed, its approval state, and any source reference. A suggestion is never silently promoted into a fact.

### 4.2 Approval lifecycle

- Owner-created records can be saved as owner-stated.
- Companion-suggested records begin as proposals.
- The Companion may not treat a proposal as an approved personal fact or durable memory until the owner explicitly approves it.
- Edits to approved memories require owner confirmation and preserve an auditable version history.
- The owner can correct, archive, export, or delete their records, subject to clearly disclosed operational retention and backup windows.
- Sharing memory is off by default. Character viewing or editing grants do not grant memory access.

### 4.3 Useful experience

The owner should be able to search, filter, pin, organize, and revisit saved ideas; connect related ideas to projects and creations; and ask the Companion to retrieve approved records. The interface should make it easy to see why a memory is present and where it came from.

Do not store every conversation by default. The owner chooses what becomes durable memory and can review suggested items before saving.

## 5. Personal data transparency and control

The system must make data handling understandable to a nontechnical person.

### 5.1 Owner data center

Provide a clear "My Data" view with:
- **What ALIVE has:** identity fields, appearance/model references, memories, preferences, project records, and relevant activity records.
- **Where it came from:** owner entry, imported file, connected service, Companion suggestion, or world event.
- **Where it lives:** local guest storage, account-backed storage, or a named connected service; show sync status.
- **Who/what can access it:** owner, explicitly delegated people, named integrations, and service processing required to operate the feature.
- **What it is used for:** display, sync, Companion recall, a specific authorized task, or another clearly described purpose.
- **What is shared:** current grants, scope, destination, and revocation control.
- **What is not available:** clearly identify data not collected, not connected, not verified, or not yet supported.

### 5.2 Owner controls

The owner must have understandable controls to:
- View and correct personal information.
- Export identity data and owner-approved memories in a documented portable format.
- Review and revoke delegated access and connected-service grants.
- Change discoverability and public profile fields independently from private memory.
- Set memory retention and Companion memory behavior.
- Request deletion and understand any legal, security, or backup retention limits before confirming.
- Review a meaningful access/activity history for sensitive reads, writes, exports, and sharing actions.

Never describe an unavailable audit log, data export, deletion flow, or encryption control as implemented until it has been built and verified.

### 5.3 Privacy defaults

- Private identity and memory by default.
- Owner-only memory access by default.
- No model-training use of private memory by default; any future change would require a separate explicit, informed opt-in and cannot be inferred from account creation.
- No third-party connection access merely because a person signs in with that provider.
- No public sharing or marketing use of likeness by default.
- Server-side authorization derives the owner from a verified session; browser-supplied owner IDs and approval flags are never trusted.
- Delegated access is explicit, scoped, reviewable, and revocable. Delegated access never transfers ownership.

## 6. Companion intelligence and "superpowers"

The Companion's special abilities are capabilities governed by the owner's permissions, not unrestricted autonomy or fictional claims presented as working software.

### Initial capability families

1. **Memory:** recall, search, summarize, and connect owner-approved memories.
2. **Creator:** help develop ideas, organize creative work, and connect Studio projects to the owner's creative history.
3. **Opportunity:** help identify relevant opportunities from information the owner has chosen to provide or connect.
4. **Organization:** help structure goals, projects, milestones, and next steps.
5. **Social and brand:** help prepare profile content and manage owner-approved public-facing information.
6. **World guide:** help navigate LAMBO CITY, explain places and experiences, and surface relevant events.
7. **Reflection and growth:** help the owner compare current goals with their own saved intentions without punitive scoring or manipulative engagement.

### Permission levels

- **Owner-directed (default):** responds to direct owner requests; no external action without confirmation.
- **Assisted:** may prepare drafts, organize information, and recommend next steps within the owner's selected scope; consequential actions remain owner-approved.
- **Bounded automation (future opt-in):** only specific, revocable tasks with a clear action list, time/scope limits, activity history, and a stop control. No self-expanding authority.

No capability may change identity ownership, alter permissions, publish content, contact people, spend money, license likeness, share private memories, or make irreversible external changes without the required explicit authorization.

Paid AI, background execution, autonomous external actions, and autonomous deployment remain disabled unless separately approved.

## 7. LAMBO CITY experience and navigation

The citizen phone is the central access surface, but the identity is not confined to the phone.

Suggested phone destinations:
- My Identity — profile, presentation, and brand.
- My Mini-me — representation, Companion presence, and appearance controls.
- My Memory — ideas, creations, projects, experiences, and goals.
- My Data — transparency, access, connected services, export, and deletion.
- My Permissions — likeness, memory, integrations, delegated access, and Companion capabilities.
- My Connections — friends, follows, and social settings.
- My Pass — separately earned or granted memberships and access credentials.
- My Places — properties, keys, invitations, and residence access.
- ALIVE — the intelligence and assistance interface.

A new visitor should be able to enter the world, create a guest identity and Companion, and explore without being forced to register or acquire a property. Account connection is optional until the person wants cross-device persistence or account-backed services. The guest's local identity must not be silently discarded during account claim.

The profile and mini-me follow the person through the Yacht Club, Records HQ, H.E.R.O Arcade, Convention Center, properties, and other locations. A property's role is to provide a place to live or host; it is not the home of the person's identity.

## 8. Relationship to the artist experience and Studio

The personal identity is the person's foundation. Artist identity is a professional presentation built on top of it, with its own public brand, releases, audience, business records, and permissions.

With the owner's permission:
- A Studio project, beat, recording, mix, or export may be linked to a creation record in their memory card.
- A published release may be linked to the artist's professional profile and to the creator's personal history.
- Artist analytics and royalty records must remain clearly separated from personal memories and only show data supported by verified sources.
- Collaborator access to a Studio session does not automatically grant access to personal memories or the whole identity.

The existing Floor 2 Studio, MPC, Beat Lab, recording, and mixing experiences are protected. This identity milestone does not modify Studio screens, session behavior, audio, project files, or workflow. A later Studio milestone must inventory the current experience and present a workflow proposal to Hero before making any Studio change.

## 9. Existing implementation inventory and reconciliation decisions

The following is a source-level review of the known current-main and preserved proposals. It is not a claim of full branch/deployment reconciliation or end-to-end runtime acceptance.

| Capability | Evidence found | Current status | Decision |
|---|---|---|---|
| Identity ownership and Companion policy | `docs/ALIVE_PERSONAL_IDENTITY_CONTRACT.md`, `alive/identity/identityContract.js` | Domain contract; no complete visitor runtime by itself | Preserve as canonical domain boundary; extend only through reviewed, compatible changes |
| Guest-first identity/account connection | PR #313, `alive/companion-account-connection-current-main-2026-12-27` | Preserved proposal; 20-file scope, account/profile/API/migration work; no real owner-session or iPad end-to-end proof | Reconcile file-by-file; do not merge wholesale |
| Existing-character runtime adapter | PR #312, `alive/identity-runtime-adapter-current-main-2026-12-26` | Narrow adapter proposal; tests and scope guard reported passing; no host integration | Retain as a separate adapter candidate; do not recreate or alter existing models |
| Companion memory policy | `docs/ALIVE_COMPANION_MEMORY_CONTRACT.md` on `alive/companion-memory-contract-mainline-2026-11-29` | Preserved domain-contract proposal; not evidence of a connected memory UI/API | Reconcile its owner-approval, provenance, privacy, and export rules before persistence work |
| Personal identity account sync direction | `docs/ALIVE_GUEST_FIRST_ACCOUNT_SYNC.md` | Preserved product/integration document; explicitly calls for optional sign-in and guest-first entry | Retain guest-first behavior; verify all paths against current code before integration |
| LAMBO CITY profile and citizen phone | Current project and prior proposals | Partial / unverified as a complete connected experience | Make the phone the access hub; verify current UI and registrations before implementation |
| Photo-to-avatar, voice, full memory UI, friends/following, and capability execution | Prior blueprint records identify these as incomplete | Planned / not verified as complete | Do not advertise as available; separately scope and authorize |

### Reconciliation rules

- The current `main` base verified for this blueprint branch is `6134353c9d0e45ca3820db031a094abda682c310`.
- PR #312 is five commits ahead of that base with three changed files.
- PR #313 is 23 commits ahead of that base with 20 changed files.
- These proposals are independent and must not be mass-merged or treated as a completed integrated system.
- The existing identity contract, guest-first approach, memory contract, and character adapter should be reconciled by capability and exact file diff.
- Keep any unique work that is not ready to integrate preserved and documented.
- Do not use the historical branch status counts in older documents as current inventory counts.

## 10. Phased delivery plan

### Milestone A — Product and contract foundation (this document)

- Establish the mini-me, personal identity, memory card, data transparency, permission, and Companion capability model.
- Record existing proposals and their current limitations.
- Preserve the current world, Studio, accounts, databases, and production.
- Outcome: an owner-reviewable source of product and architecture truth.

### Milestone B — Identity foundation reconciliation

- Refresh relevant branch/PR inventory and exact-head comparisons.
- Reconcile the identity contract, guest identity/account connection, memory contract, and runtime adapter.
- Produce a narrow file-level integration plan with explicit keep/defer/conflict decisions.
- No migration or environment change until a separate Preview-only plan is reviewed.

### Milestone C — Guest-first mini-me Preview

- Connect the existing guest identity and Companion UI without adding a mandatory welcome page or interrupting world entry.
- Make the citizen phone entry point clear and accessible.
- Preserve the existing host character and bind by reference through the host-owned resolver.
- Demonstrate identity create/edit/save/restore locally.
- Test world entry and protected character behavior on desktop and iPad Safari.

### Milestone D — Owner-controlled memory card

- Implement owner-approved memory proposals, categories, provenance, search, version history, export, archive, and deletion semantics.
- Enforce owner-only access server-side.
- Verify privacy and data lifecycle behavior with focused tests and an isolated Preview.

### Milestone E — My Data and permissions center

- Show data inventory, source, storage/sync state, access grants, connected services, and meaningful activity records.
- Implement correction, export, revoke, and deletion flows with clear retention explanations.
- Verify that account authentication never silently authorizes unrelated service access.

### Milestone F — Companion capability layer

- Deliver initial memory, creator, organization, opportunity, and world-guide capabilities as individually permissioned tools.
- Keep external actions owner-confirmed.
- Do not activate paid AI or autonomous work without separate owner approval.

### Milestone G — Cross-product connections

- Connect personal creations to the artist experience and Studio only with explicit owner permission.
- Keep private identity data separate from public artist data and verified business/royalty reporting.
- Review the Studio workflow separately with Hero before any change.

## 11. Acceptance criteria

The Personal Identity System 1.0 is not runtime-complete until the following are demonstrated in an isolated Preview:

1. A visitor can enter LAMBO CITY without mandatory account creation or property ownership.
2. The visitor can create, edit, and save a guest identity and mini-me without replacing existing characters.
3. The citizen phone provides clear access to identity, Companion, memory, data, and permissions.
4. The owner can distinguish account login, ALIVE identity, LAMBO CITY profile, artist identity, and property access.
5. The owner can see which personal data exists, its source, storage/sync state, and who/what can access it.
6. Private memory remains owner-only; Companion suggestions require explicit approval before becoming durable memories.
7. Likeness and voice permissions are purpose-specific, visible, and revocable; no blanket reuse is implied.
8. The owner can export personal identity and approved memory data in a documented format.
9. The owner can revoke delegated access and understand deletion/retention behavior.
10. The same identity survives appearance changes and approved account sync without losing owner access or guest backup.
11. A host integration resolves an existing character by reference and does not construct, clone, replace, or visually modify the protected model.
12. Desktop and iPad Safari checks cover world entry, phone navigation, identity save/restore, permissions, and protected-world invariants.
13. Studio interfaces and behavior, city geography, camera, controls, stage/Jumbotron, audio, and production remain unchanged by this milestone.

A document, unit test, successful build, or READY Preview alone does not satisfy these runtime acceptance criteria.

## 12. Explicit non-goals and release boundaries

This milestone does not:
- Modify or redesign the Studio, MPC, Beat Lab, recording, mixing, or export experience.
- Rebuild HERO or other existing character models.
- Change the city map, buildings, properties, stage, Jumbotron, camera, movement, controls, or audio.
- Require a person to buy, rent, or own a property to have an identity.
- Turn on crypto, tokens, NFTs, wallets, or payments.
- Activate paid AI, voice cloning, photo-based avatar generation, background agents, or autonomous external actions.
- Apply database migrations, change Vercel environment variables, configure providers, or change account/security settings.
- Merge to `main`, deploy to production, or alter production aliases.

**Release boundary:** isolated documentation Preview/review only. Any application implementation, data migration, account-provider configuration, likeness-generation capability, Studio change, merge, or production release requires its own exact scope, validation, and owner approval.
