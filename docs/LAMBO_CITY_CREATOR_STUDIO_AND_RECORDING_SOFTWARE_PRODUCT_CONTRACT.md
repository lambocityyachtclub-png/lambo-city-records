# LAMBO CITY Creator Studio & Recording Software Product Contract

**Status:** Founder-approved product direction; planning/specification milestone only.  
**Date:** 23 December 2026.  
**Scope:** Product boundaries, creator journey, access rules, account entitlements, and future implementation gates.  
**Release state:** Designed. No runtime feature, checkout, App Store listing, payment, or entitlement enforcement is activated by this document.

## 1. Product decision

LAMBO CITY will have one official LAMBO CITY Records production studio: the existing Records HQ Floor 2 studio. It remains the label's protected production facility and must not be duplicated by creating another Records studio elsewhere in the world.

A dock cabin may be developed as a separate **LAMBO CITY Creator Studio**. Its purpose is to introduce the wider community to music creation, demonstrate the recording product, support learning and collaboration, and provide a social destination. It is not a second Records HQ and must not contain a forked DAW, recording engine, transport, session model, or project store.

The recording software is a separate product with its own license. A person may purchase and use that software without becoming a LAMBO CITY Records artist or receiving private Records HQ access.

## 2. Three separate entitlements

Keep these concepts separate in product language, account data, user interfaces, and authorization checks.

### A. Recording software license

A software license grants the purchaser the right to use the recording software under its published license terms on supported surfaces.

- It is a product entitlement, not a record deal, label membership, artist credential, or property privilege.
- It does not grant access to private Records HQ rooms, private sessions, unreleased label material, or official Records operations.
- It does not automatically make the license holder a LAMBO CITY Creator or Records artist.
- A license is permission to use the software; it is not ownership of the software source code, trademarks, or underlying intellectual property.
- The license terms must explain supported devices/platforms, updates, account recovery, transfer/refund rules, and any usage limits before sale.

### B. LAMBO CITY Creator participation

Creator participation is a separate community/access status. It may provide access to designated Creator Studio experiences, collaboration features, learning resources, or creator profile capabilities as those features are actually implemented.

- Participation must not be automatically granted solely because someone purchased software.
- A software license may be used by a guest or account holder only as the final product's authentication and licensing design safely permits.
- Guest-first world entry remains intact. No account wall may be added to basic world exploration.
- If a purchase requires an account, the user may continue exploring as a guest and claim/connect their player identity when they choose to purchase.
- Creator participation must not imply guaranteed discovery, employment, distribution, streams, audience growth, or income.

### C. LAMBO CITY Records artist / private studio privileges

Records artist status and private label privileges remain invitation- or agreement-based decisions controlled by LAMBO CITY Records.

- Only separately authorized people receive the relevant artist, team, or private-session permissions.
- Buying the software or visiting the Creator Studio does not grant these permissions.
- Preserve the existing owner/creator access path and the existing HERO invitation progression to the Floor 2 Studio. Do not replace it with a product purchase gate.
- Do not expose private Records sessions or assets through the public Creator Studio.

## 3. Location and experience boundaries

### Records HQ — Floor 2

- Remains the single official LAMBO CITY Records studio.
- Retains its existing physical room, station navigation, shared production workflow, session state, audio engine, recording, editing, mixing, mastering, save/load, and export behavior.
- No duplicate Records studio is to be built in a dock cabin.
- Any future Floor 2 changes require their own narrowly scoped approval and regression checks.

### Dock cabin — LAMBO CITY Creator Studio

- Proposed as a public-facing creative discovery and community destination.
- Can introduce recording concepts, show a safe product demonstration, provide learning/onboarding, and host approved social or collaboration experiences.
- May provide an entry point to the existing recording software when the visitor has the required license and supported account/device state.
- Must reuse the existing shared Studio product and audio/session core where applicable; do not fork the DAW or create a parallel recording engine.
- Exact cabin selection, exterior/interior design, and world interaction scope remain subject to a location audit. Do not assume a particular cabin is unused or move existing cabins, stores, dock geometry, or routes.
- The Creator Studio is not an automatic doorway into Records HQ or a private Records session.

### Standalone software

The repository already contains a standalone Studio entry at /studio.html that is designed to reuse the same Studio workflow. Treat this as existing product architecture to inspect and verify, not as permission to build a second DAW.

A future native iPad/iOS App Store app is a separate distribution target and is not claimed to exist or be approved for submission yet. Its feasibility, packaging, device support, and App Store requirements need a dedicated review.

## 4. Account and license entitlement model

The intended account relationship is:

1. A visitor can enter and explore LAMBO CITY as a guest.
2. The visitor can discover the Creator Studio and recording software without being forced to register just to explore.
3. When a person chooses to purchase or restore a license, the product flow can ask them to connect or claim their player identity as needed.
4. The verified account receives a server-validated software entitlement.
5. The same account can check its license on each supported platform, subject to the rules of the purchase channel.
6. A returning user can restore eligible access without buying the same entitlement again.

Security and data rules:

- Entitlements must be validated by a trusted server or platform receipt-verification path; never unlock paid features based only on a browser/local-storage flag or client-supplied account ID.
- Keep player identity/account data separate from ALIVE owner identity and private Records authorization.
- Do not put payment credentials, App Store secrets, or provider secrets in browser code, game assets, or the repository.
- Keep purchase records, license state, refunds/revocations, and account-linking auditable.
- A failed sign-in or unavailable purchase provider must not block guest entry or destroy locally saved creative work.
- Do not create a new account system if an approved, secure player-account foundation is available; reconcile and reuse the canonical player identity/account implementation first.

## 5. Website and App Store distribution

Potential discovery and distribution paths:

- LAMBOCITYRECORDS.com can explain the software and, once approved, offer a compliant purchase path.
- A future App Store listing may provide a native app and/or in-app purchase path if the app is built and accepted.
- Website and App Store transactions may have different rules, fees, receipts, refund handling, and entitlement-restoration requirements. The implementation must follow the then-current Apple rules and all applicable storefront/payment-provider terms.
- Do not promise that a website purchase can unlock an iOS app feature if the applicable App Store rules do not permit that flow.
- Choose payment providers, pricing, subscription vs. one-time license, taxes, refunds, and fulfillment only in a later, separately approved commerce milestone.
- The existing LAMBO CITY Commerce plan explicitly keeps live checkout and real payments out of the current phase.

## 6. Creator rights and Records relationship

- A person using the software creates independently unless they separately enter an agreement covering a specific project.
- Do not imply that LAMBO CITY Records owns a user's songs, recordings, lyrics, beats, or other work merely because the work was created with the software or inside the Creator Studio.
- Third-party samples, loops, plugins, compositions, performances, and other incorporated material remain subject to their own rights and licenses.
- Any Records production, distribution, publishing, management, exclusivity, revenue share, or representation relationship requires a separate written agreement with clear scope and terms.
- The software license must distinguish software/IP ownership from the creator's rights in their own original work.

## 7. Recommended delivery sequence

### Milestone 1 — Product contract (this document)

Record the approved boundaries and acceptance criteria. No application runtime or commerce code changes.

### Milestone 2 — Source and capability audit

Inspect the current production baseline and relevant Preview/feature branches for:
- The shared Studio application, standalone /studio.html entry, session/audio core, and Floor 2 integration.
- Existing creator locations and the separate Fashion Atelier work already proposed in Creator Estate.
- The current player account/identity implementation and its branch/deployment status.
- Existing Records HQ access/invitation rules.
- Any existing commerce or purchase work.

Produce an exact file/dependency map and choose the appropriate Creator Studio cabin only after checking the actual world layout and all candidate branches.

### Milestone 3 — Preview-only Creator Studio experience

Build the cabin as a discovery, learning, and community location. Reuse existing Studio modules; do not create a second DAW. Use mock product/license states only. Preserve all existing cabins, stores, Records HQ, Floor 2 Studio, camera, controls, collisions, audio, and world geography.

### Milestone 4 — Secure license and account foundation

After the account/identity audit, define and test server-validated license entitlements, account linking, restore behavior, and access boundaries. No live checkout or paid provider activation in this milestone.

### Milestone 5 — Commerce and platform distribution

Only after separate approval: select pricing and license terms, payment channels, refunds/tax/customer support operations, and any native iOS/App Store distribution approach. Use sandbox transactions first. Real payments and public sales require explicit approval and readiness review.

## 8. Acceptance criteria

- Records HQ Floor 2 remains the one official LAMBO CITY Records studio.
- The dock Creator Studio is clearly a separate public-facing creative/community destination.
- There is one shared Studio/DAW/audio/session core, not competing copies.
- Software license, Creator participation, and Records artist/private access are three distinct permissions.
- Purchasing software does not grant Records artist status, private studio access, or property ownership.
- Guest-first world entry remains available.
- Account linking and license restoration do not rely on client-side flags.
- A creator's independent work is not assigned to LAMBO CITY Records without a separate agreement.
- No live payments, checkout, pricing, subscriptions, App Store listing, or public sales are activated without a later explicit approval.
- All implementation is isolated in Preview and reviewed against the current protected production world before any release.

## 9. Existing source and planning references

- STUDIO_WORKFLOW_BLUEPRINT.md — one Studio, one shared song/session/transport/recording workflow.
- FLOOR2_STUDIO_EXPERIENCE.md — protected Records HQ Floor 2 experience.
- studio.html and studioStandalone.js — existing standalone Studio entry.
- LAMBO_CITY_COMMERCE_PLAN.md and docs/LAMBO_CITY_COMMERCE_PLAN.md — commerce separation and no-live-payment boundary.
- docs/CREATOR_ADVANCEMENT_ECOSYSTEM.md — creator opportunity, profile, marketplace, and rights principles.
- docs/ALIVE_GUEST_FIRST_ACCOUNT_SYNC.md — guest-first identity and account-sync direction; verify branch provenance and deployment before treating it as live.
- PR #74 — existing HERO invitation / creator-safe Floor 2 access work; preserve its access model and verify its current branch status before integration.
- PR #268 — separate Creator Estate Fashion Atelier candidate; preserve and reconcile it rather than assuming it is the dock Creator Studio.

**This document is a product contract, not evidence that the Creator Studio, license system, payment flow, or App Store app is implemented.**
