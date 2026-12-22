# LAMBO CITY — Citywide Store & Property Collection Registry

**Status:** Initial architecture and evidence-backed seed inventory; not a runtime-connected catalog.  
**Registry version:** 1  
**Snapshot:** 2026-12-22  
**Base:** `main` at `6134353c9d0e45ca3820db031a094abda682c310`

## Purpose

Create one stable identity for each LAMBO CITY property, venue, landmark, shared location, and approved destination concept. This registry is the source-of-truth foundation for future ALIVE oversight, property navigation, access coordination, and—only after separate approval—catalog or commerce integrations.

It is not a second dashboard, property ownership database, ticketing system, marketplace, booking system, or payment service. The current milestone is documentation and structured data only.

## What this milestone establishes

- A versioned registry contract and JSON Schema.
- Stable, human-readable record IDs.
- Separate fields for lifecycle, evidence strength, location confidence, access, runtime status, and commerce readiness.
- A first seed inventory that distinguishes source-identified assets from Preview candidates, planned concepts, and unresolved property assignments.
- Explicit relationships between records without merging their identities.
- Preservation rules for protected properties and existing player/world systems.

## Files

- `data/property-collection/registry.v1.json` — versioned seed catalog.
- `schemas/property-collection-registry.schema.json` — JSON Schema contract.
- This document — operating rules and known inventory gaps.

## Status vocabulary

| Field | Meaning |
|---|---|
| `lifecycle=source-identified` | A source inventory identifies the asset; it is not proof of current production appearance. |
| `lifecycle=preview-candidate` | A branch/PR describes an isolated candidate; owner/device acceptance may remain open. |
| `lifecycle=planned` | Approved future direction, not implemented. |
| `lifecycle=unresolved` | The concept or property assignment is ambiguous and must not be implemented by assumption. |
| `verification=source-review-only` | Evidence is from source review, not live visual/device acceptance. |
| `verification=preview-reported` | A PR reports a Preview or automated checks; manual acceptance remains separately stated. |
| `verification=not-verified` | No implementation/visual acceptance claim is made. |

A source-identified building is not automatically interactive. A Preview candidate is not a production release. A blueprint is not a runtime feature. Keep those distinctions visible.

## Registry record requirements

Every record must have:

1. **Stable identity:** immutable `id`; display name may evolve without changing the ID.
2. **Record type:** property, venue, landmark, location, collection, experience, or destination concept.
3. **Lifecycle and verification:** separate status fields; never collapse them into one “complete” badge.
4. **Purpose:** the intended function of this asset, including explicit distinctions from nearby or similarly named spaces.
5. **Location:** exact coordinates/dimensions only when source evidence records them; otherwise state partial, provisional, or not recorded.
6. **Access:** public/private/restricted/unknown. Do not infer access permissions from visual appearance.
7. **Runtime:** source-present, Preview candidate, planned, or not verified. Do not imply visual acceptance from source presence.
8. **Commerce:** separate readiness field. A store facade does not imply inventory, checkout, payments, royalties, or payouts.
9. **Evidence:** links to the exact source inventory, PR, or blueprint and a short statement of what that evidence does—and does not—prove.
10. **Notes and relationships:** preserve dependencies and unresolved conflicts without combining records.

## Seed inventory boundaries

The seed catalog intentionally records only what the inspected evidence supports:

- The Convention Center and Main Stage/Jumbotron are separate landmarks.
- Club Vista, Music Store, and Producer Store are separate storefront properties with distinct identities.
- The west boardwalk overlook is a shared location, not a store.
- The eight arena-district villas and five waterfront cabins are separate property collections. Their individual asset IDs/coordinates are not yet reconciled.
- Records HQ and its Floor 2 Studio are separate parent/child records; the Studio is not a public storefront.
- Creator Estate Fashion Atelier is a Preview candidate, not a production-accepted property.
- The pier-side cinema and H.E.R.O Arcade are concepts, not active experiences.
- The rooftop skate park and its dedicated elevator remain a future milestone, separate from the HQ elevator.
- Yacht Club identity/membership is recorded as an experience, not assumed to be a verified tower/building location.

### Important source-age qualification

The existing Creative District property inventory was inspected against an earlier source baseline (`c35358f0788be4c22d70c4d518018d40ebda2ced`). This registry records that provenance rather than silently presenting those coordinates/counts as freshly verified against the current `main` head or public production. Revalidate every coordinate and source path before runtime use.

The five waterfront cabins described in PR #270 and the eight arena-district villas in the older source inventory must never be merged into one count. The “last cabin beside the Jumbotron” cinema concept also remains unassigned to a specific cabin until its exact asset is identified.

## First property-by-property reconciliation — 22 December 2026

This pass revalidated the current `main` source at `6134353c9d0e45ca3820db031a094abda682c310` and expanded the registry with individual records for the eight arena villas and five waterfront estate/cabin properties. These are source findings, not live visual or iPad acceptance.

### Eight Arena District Villas

The current `conferenceCenterDistrict.js` module defines eight villa specifications and instantiates each through `addVilla`. The main building volume is 12 x 10 world units. The entry faces the boulevard and the balcony faces outward:

| Record | X | Z | Balcony faces | Entry faces |
|---|---:|---:|---|---|
| Arena District Villa 01 | -68 | 78 | West | East |
| Arena District Villa 02 | -68 | 112 | West | East |
| Arena District Villa 03 | 68 | 78 | East | West |
| Arena District Villa 04 | 68 | 112 | East | West |
| Arena District Villa 05 | -36 | 164 | North | South |
| Arena District Villa 06 | -12 | 164 | North | South |
| Arena District Villa 07 | 12 | 164 | North | South |
| Arena District Villa 08 | 36 | 164 | North | South |

**Source conflict:** `cityMap.js` still marks `villaParcels.status` as `planned-not-built`, while `conferenceCenterDistrict.js` creates the eight buildings and `main.js`/ `engine.js` load and initialize the district. This registry records the actual module implementation and preserves the conflict for a separate map-contract correction. No map code or property position was changed.

### Five Waterfront Cabins / VIP Estates

The current `dockLuxuryOverhaul.js` module builds five named two-level VIP waterfront estates. Their main lower volume is 9 x 7 world units; each has a private timber approach extending toward the dock. The module's names are retained because they are the source's property identities:

| Property | X | Z | Source identity |
|---|---:|---:|---|
| Movie Estate | -16 | -50 | Movie |
| Gaming Estate | -16 | -35 | Gaming |
| Music Estate | -16 | -20 | Music |
| Creator Estate | -16 | -5 | Creator |
| Executive Estate | -16 | 10 | Executive |

The source calls these structures **VIP waterfront estates**; `dockPath.js` refers to their approaches as **private cabin walkways**, and PR #270 describes restoration of **five waterfront cabins**. The three references are treated as the same five-property group, not as separate sets.

### Jumbotron-adjacent cabin candidate

The main-stage inner LED/Jumbotron screen is source-positioned at `(X=0, Y=12, Z=-82.8)`. Of the five waterfront estates, **Movie Estate at (-16, -50)** is the closest, approximately 36.5 world units from the screen center. It is recorded as the strongest source-backed match for the previously described Jumbotron-side cinema cabin, but the registry does not rename it, repurpose it, or claim that a cinema is already installed.

### Preservation and verification limits

- The eight arena villas remain distinct from the five waterfront estate/cabin properties.
- No buildings, footprints, roads, entrances, collision, cameras, or property positions were changed.
- No access rules, ownership, bookings, commerce, payments, or tokens were activated.
- Coordinates and dimensions are source-derived. Visual confirmation against the live world and iPad Safari remains separate.
- The Convention Center/Jumbotron, Records HQ, Floor 2 Studio, boardwalk, and dock geometry were not edited.

## Second property-by-property reconciliation — Records HQ and Yacht Club

This pass reviewed the current source modules and preserved the distinction between a building, its interior destinations, a yacht vessel, and a membership institution.

### Owner-approved property rename: Club Vista → H.E.R.O Arcade

The existing `club-vista` property record is now named **H.E.R.O Arcade**. Its stable record ID, original parcel, waterfront location, and physical storefront identity are retained. The separate `hero-arcade` destination-concept record and its `distinct-from` relationship have been removed. This is one renamed property, not two properties.

The arcade programming remains a proposed experience. No operational arcade, chess/game runtime, interior conversion, facade change, or physical reconstruction is claimed.

### Records HQ

| Asset | Source-defined location | Reconciliation |
|---|---|---|
| Records HQ building | Origin (28, 22) | Existing protected three-floor HQ |
| HQ elevator | (23, 14.15) | Existing functional elevator; Floor 1, Floor 2, Floor 3, Rooftop |
| Floor 2 Studio | Y=12.28 | Existing professional Studio on existing slab |
| Floor 3 Executive | Y=20.28 | Existing executive meeting and office destination |
| Rooftop VIP Lounge | Y=26.30 | Existing rooftop lounge on existing slab |

The current source loads and initializes the HQ, elevator, Studio, executive floor, and rooftop modules. This is source/runtime wiring evidence, not current public visual or iPad acceptance.

### Yacht Club and yacht vessel

The existing yacht vessel is source-positioned at **(38, -2, -28)** and rotated **π/6 (30°)**. Its luxury detailing module uses the matching transform.

The vessel is recorded as its own world asset and associated with the LAMBO CITY Yacht Club. It is **not** treated as proof of a separate Yacht Club tower or clubhouse. The Yacht Club's passport and earned-membership identity rules are documented, but the physical tower/clubhouse parcel, account-connected passport persistence, and membership operations are not established by the source reviewed here.

The identity specification keeps the universal LAMBO CITY passport separate from earned LCYC membership. ALIVE owner identity, HERO artist identity, ordinary player accounts, and LCYC membership remain separate.

### Preservation and verification limits

- No HQ building, floor, elevator, Studio, rooftop, yacht, dock, or property position was changed.
- No new physical building or tower was created.
- The H.E.R.O Arcade rename changes only the registry identity; the existing Club Vista storefront asset is retained.
- No access permissions, membership decisions, account persistence, bookings, payments, or token systems were activated.
- Visual, interaction, and iPad Safari acceptance remain separate checks.

## Non-negotiable preservation rules

- No changes to runtime code, world geometry, property positions, roads, sidewalks, marina, dock, boardwalk, Convention Center, stage/Jumbotron, Records HQ, Floor 2 Studio, camera, player movement, collision, or account systems in this milestone.
- Do not move, rebuild, duplicate, or repurpose an existing property based only on a blueprint.
- H.E.R.O Arcade is a distinct proposed experience with no physical parcel assigned yet. Preserve Club Vista's source-identified private-club identity; it is not assigned to H.E.R.O Arcade.
- Keep Music Store and Producer Store separate.
- Keep Records HQ Floor 2 Studio distinct from public creator storefronts.
- Keep ALIVE owner identity, HERO artist identity, ordinary player accounts, and Yacht Club membership separate.
- Do not activate payments, tokens, booking, reservations, inventory, or property ownership claims.
- No production merge, deployment, alias change, or production modification.

## Next registry expansion sequence

1. Re-fetch the current `main` source files and confirm the actual current public production baseline before assigning implementation work.
2. Enumerate individual property IDs and coordinates from current source, beginning with the eight arena villas, five waterfront cabins, and the exact Jumbotron-adjacent cabin.
3. Reconcile HQ arrival, floors, elevator, Studio, and rooftop as separate nested records without modifying them.
4. Map all other approved parcels/stores and the Celebrity Country Club/Yacht Club destinations where physical assets are verified.
5. Add schema validation and duplicate-ID / unresolved-relationship checks before any runtime consumer is proposed.
6. Only after the inventory is accepted, design a read-only runtime/ALIVE consumer. Keep the public world rendering independent from private owner data.
7. Treat catalog, entitlements, transactions, licensing, checkout, refunds, and payouts as separate future systems requiring their own legal/security/operational approval.

## Acceptance for this architecture milestone

- The schema and catalog are valid JSON and conform to the declared contract.
- Every record has a stable ID and an explicit evidence/verification state.
- Unresolved identities, missing coordinates, and source-age limitations are visible.
- Storefronts, parent properties, shared locations, and planned concepts remain distinct.
- No runtime or production files are changed.

**This is a trustworthy foundation, not a claim that the entire city inventory or a live marketplace is finished.**
