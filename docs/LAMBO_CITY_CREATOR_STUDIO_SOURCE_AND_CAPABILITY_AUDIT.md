# LAMBO CITY Creator Studio — Source & Capability Audit

**Status:** Source audit complete; recommended location identified for founder review.  
**Date:** 23 December 2026.  
**Audited production source:** `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`.  
**Scope:** Waterfront cabin inventory, Creator Estate/Fashion Atelier overlap, shared Studio architecture, player identity/account foundations, Records access boundaries, and commerce readiness.  
**Release boundary:** Documentation-only Preview branch. No runtime, property, account, database, payment, or production changes.

## 1. Executive finding

The project already has a reusable recording application and a separate standalone entry point. It does not need a second DAW or recording engine to support a public Creator Studio.

The best first dock-cabin candidate is the existing **Music Estate** at **(-16, -20)**. It is a source-built two-level waterfront estate in the five-property cabin row, and its existing music identity makes it the clearest fit for a public-facing Creator Studio.

This is a recommendation, not a final property reassignment. The exact cabin must still be inspected in the current full-world Preview and accepted visually on desktop and iPad before any interior work begins.

The existing **Creator Estate** at **(-16, -5)** should not be repurposed for this project: open draft PR #268 already proposes a Fashion Atelier inside that exact building. Keep Fashion Atelier and Creator Studio as distinct campus experiences.

## 2. Verified waterfront cabin inventory

The audited production-baseline `dockLuxuryOverhaul.js` defines five estate themes and instantiates them at X=-16 using the following Z positions. The module is staged by `main.js`.

| Existing property identity | Source position (X, Z) | Audit recommendation |
|---|---:|---|
| Movie Estate | (-16, -50) | Preserve its movie identity; not the first Creator Studio choice. |
| Gaming Estate | (-16, -35) | Preserve its gaming identity. |
| **Music Estate** | **(-16, -20)** | **Recommended candidate for the LAMBO CITY Creator Studio.** |
| Creator Estate | (-16, -5) | Preserve for the separate Fashion Atelier candidate in PR #268. |
| Executive Estate | (-16, 10) | Preserve its executive identity. |

Source-defined lower building volumes are 9 x 7 world units and the estates are two-level structures. Their private timber approaches connect toward the dock. This audit does not claim that their interiors, social features, or public access are currently implemented or visually accepted.

Do not confuse these five waterfront cabins/estates with the separate eight Arena District villas around the Convention Center. They are different property collections.

## 3. Creator Estate and Fashion Atelier overlap

PR #268, **Build Creator Estate Fashion Atelier foundation**, is an open draft Preview candidate. It describes:
- A Fashion Atelier inside the existing Creator Estate at (-16, -5).
- A walk-in entrance from its east-side timber walkway.
- Tailored-material workstations, fabric library, review table, mannequins, and a touch-friendly design panel.
- Local browser saving/reopening of up to 12 design concepts.

The PR reports automated world checks passed and a Vercel Preview READY, while desktop and actual iPad/mobile Safari visual inspection remains outstanding. Its changes include `fashionAtelier.js`, `dockLuxuryOverhaul.js`, `collision.js`, and `main.js`.

**Required handling:** preserve this work as a separate candidate; do not overwrite its branch, reuse its building for the music product, or assume the PR has been merged into production. The Creator Studio should use a different cabin.

PR #267, the LAMBO CITY University and Creator Co-op blueprint, is documentation-only and recommends Fashion Atelier as a first University pilot. Its base is an older `main` commit, not the audited production commit. Treat it as strategic context, not proof of live implementation.

## 4. Shared Studio and recording software architecture

The production baseline already has one shared Studio application architecture:

- `studio.html` is the standalone web entry.
- `studioStandalone.js` initializes `Floor2StudioApp` without a 3D room, then opens `StudioDAWApp` in standalone mode.
- `studioDAWApp.js` coordinates the existing shared workspaces.
- The shared core includes the existing audio engine, recording engine, multitrack session, song-project, project-package, export, MPC, Beat Lab, vocal, and mix/master modules.
- `STUDIO_WORKFLOW_BLUEPRINT.md` explicitly requires one Studio, one song, one session clock, one timeline, one transport, and one recording system.
- `FLOOR2_STUDIO_EXPERIENCE.md` protects the physical Floor 2 experience and requires all stations to use the same song/project and shared audio/recording core.

This is the correct foundation for the Creator Studio. The dock cabin should be a new in-world doorway, presentation, learning, and community experience that can launch or demonstrate the same Studio product. It must not fork the DAW, create a second transport, add another audio engine, or create a parallel project store.

### Important current limitations

- The audited standalone Studio entry opens the DAW directly; no software-license or purchase-entitlement check was found in `studioDAWApp.js`.
- Current Studio V1 project/recording workflows include local browser/device storage. This is not yet a verified cross-device cloud project library.
- The current audit does not establish a native iPad App Store application. `studio.html` is a web entry point, not proof of an App Store-ready native app.
- Do not add a client-side/localStorage-only paid unlock. Future paid access must be checked by a trusted server or a verified platform purchase receipt.

## 5. Player account and identity readiness

The exact production baseline contains a browser-side `playerAccounts.js` file, but it does not contain the Preview-branch server routes `api/player/profile.js` or `server/auth.js` found in later account work. The production baseline therefore does not establish a complete production-ready player-account backend for software entitlements.

Relevant separate candidates:

- **PR #297 — Player profiles, Yacht Club ID and LAMBO CITY Phone Preview:** an open draft that describes Better Auth email one-time-code/passkey sign-in, a dedicated `PLAYER_DATABASE_URL`, and a player profile API. Its PR audit says the dedicated player database was separate from ALIVE owner data. It also says the latest account backend had not yet received a fresh Preview build at the time of that PR review.
- **PR #299 — Integrate player identity, City Phone, and ALIVE 360 Character Studio into full city Preview:** an open draft that describes guest-first anonymous player sessions, later email claiming, and the existing in-world character as the player's identity. Its PR body reports checks passed and a Preview READY, with manual iPad Safari acceptance still outstanding.
- These are Preview candidates, not proof that the same account implementation is merged into the production baseline. Reconcile the latest exact branch commits and their database/deployment configuration before building purchase entitlements.

### Required account model for the recording product

1. A guest can enter and explore LAMBO CITY without registering.
2. A guest can discover the Creator Studio and product demonstration.
3. A purchase or license restoration may require the player to connect/claim an account at that point; it must not add a registration wall to world entry.
4. A trusted server or valid platform receipt verifies the software license and attaches it to the correct player account.
5. The license remains distinct from creator participation and from Records artist/private-session permissions.
6. Player accounts remain separate from ALIVE owner authentication and private Records authorization.

Do not create a second player-account system. First reconcile and adopt the approved canonical player identity/account foundation.

## 6. Records HQ access boundary

PR #74, **Creator-safe Studio access and HERO's personal HQ invitation**, is an open draft and currently reports a non-mergeable state. It describes a two-path access model: private owner/creator access and a visitor invitation delivered personally by HERO after the performance.

That PR is not proof that the invitation/access flow is already active in the audited production baseline. Preserve the intended HERO discovery/invitation story, but reconcile the actual branch and access implementation before connecting any new Studio doorway.

A recording-software purchase must never grant:
- LAMBO CITY Records artist status.
- Private Records HQ session or unreleased project access.
- Owner/creator privileges.
- Property ownership or earned campus status.

The existing Floor 2 studio remains the single official LAMBO CITY Records production facility. The Creator Studio must not duplicate or replace it.

## 7. Commerce and platform distribution readiness

The existing `LAMBO_CITY_COMMERCE_PLAN.md` explicitly states that live selling and payment integration are not authorized in the current phase. It requires commerce to remain separate from the 3D game and Studio, with mock catalog work before sandbox transactions and explicit approval before real payments.

No production-ready recording-software license entitlement, checkout, order fulfillment, or App Store distribution path was identified in the audited production baseline.

Future work must separately decide:
- One-time license versus subscription and the actual license terms.
- Website checkout and its provider.
- Any iOS/iPad App Store distribution and applicable Apple purchase/restore rules.
- Receipt verification, refunds/revocations, account linking, taxes, and customer support.
- Whether a website purchase can unlock any iOS functionality under the applicable platform rules.

No prices, payment provider, live checkout, App Store listing, or public sale is authorized or activated by this audit.

## 8. Recommended product layout

### Records HQ — Floor 2
The single official LAMBO CITY Records studio. Preserve its physical environment, access rules, and working shared production workflow.

### Music Estate — recommended Creator Studio candidate
Use this existing dock cabin as the public-facing **LAMBO CITY Creator Studio**, subject to Preview visual inspection and founder acceptance. It can introduce music creation, demonstrate the recording software, offer learning/onboarding, and host approved community collaboration. It is not a second Records studio.

### Creator Estate — Fashion Atelier candidate
Keep the existing Fashion Atelier work in its own property. It serves fashion design and the wider University campus, not recording-software access.

### Standalone recording software
Continue from the existing `/studio.html` shared Studio entry. Add secure account/license checks only after the player account foundation is reconciled. Keep the product capable of existing beyond the game, with native App Store distribution treated as a separate future platform project.

## 9. Implementation sequence after this audit

1. **Founder location review:** confirm whether Music Estate is the cabin to use for the Creator Studio after seeing the current full-world Preview.
2. **Preview-only cabin experience:** build the Creator Studio interior/interaction as a separate module, preserving the five-cabin row, dock routes, Creator Estate/Fashion Atelier, Records HQ, and Floor 2 Studio.
3. **Shared Studio entry:** launch or demonstrate the existing Studio core; do not fork it. Use mock license states only while the product UI is being developed.
4. **Account reconciliation:** review and select the latest approved guest-first player account branch, verify its Preview deployment and isolated player database, then define the software entitlement service.
5. **Entitlement implementation:** add server-side license checks and restore behavior without activating real checkout.
6. **Separate commerce approval:** only later, with explicit approval, select purchase channels, license terms, and any App Store plan. Test sandbox transactions before real sales.

## 10. Preservation and validation rules

- Audited baseline: `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`.
- Preserve the existing backup branch created for the prior milestone: `backup/creator-studio-product-baseline-2026-12-23`.
- This audit branch starts from the exact same production baseline.
- No world geometry, property assignment, camera, controls, collision, audio, Studio, account, database, environment, or payment code was changed.
- No production deployment, merge, public alias change, or payment activation occurred.
- Source inspection is not visual acceptance. The recommended Music Estate cabin still needs a full-world Preview inspection on desktop and iPad before implementation.
- Existing candidate PRs remain separate; do not merge them blindly or overwrite their branches.

**This document records an evidence-based source audit and a recommended next step. It does not claim that the Creator Studio, software license, account entitlement, checkout, or App Store app is implemented.**
