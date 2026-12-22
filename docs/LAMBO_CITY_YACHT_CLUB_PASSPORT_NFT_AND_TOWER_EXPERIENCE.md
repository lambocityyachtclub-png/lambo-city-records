# LAMBO CITY Yacht Club — Passport, NFT Boarding Pass & Tower Experience

**Status:** Owner-approved project architecture and visual direction; runtime implementation pending source-location survey and credential-policy completion.  
**Date:** 2026-12-22  
**Branch:** `preview/yacht-club-passport-nft-tower-architecture-2026-12-22`  
**Release boundary:** Isolated Preview work only. No production deployment, wallet connection, NFT minting, token launch, payments, or membership issuance is activated by this specification.

## 1. Product intent

LAMBO CITY is a digital universe first. Its identity, entertainment, social experiences, learning, and city architecture must remain valuable without depending on crypto-market performance or any single AI provider. Digital ownership can complement the world; it must not become a prerequisite for ordinary play.

HERO introduces players to opportunity, creative ownership, NFTs, and digital assets through experiences and education. The city lets players explore those ideas in context. ALIVE remains the separate account, identity, inventory, and governance layer.

## 2. Two connected identity objects

### LAMBO CITY Yacht Club Passport

The passport is the player's personal LAMBO CITY identity document and progression record. It is not, by itself, proof of Yacht Club membership.

- Universal player identity: display name, avatar, safe public player identifier, issue date, and unique serial where safely supported.
- Publicly shareable achievements, city experiences, and earned stamps.
- Clear status labels: Passport Holder, temporary welcome privilege (if separately approved), LCYC Applicant, or formally admitted LCYC Member.
- Private account details, email, authentication data, recovery information, internal database IDs, private inventory, and moderation records never appear in public views.
- The LCYC membership crest appears only after an authorized membership decision.

### LAMBO CITY Yacht Club Boarding Pass NFT

The boarding pass is a distinct collectible digital credential and is intended to be an NFT, not merely a decorative image or ordinary account badge.

- Original LAMBO CITY design, unique credential identifier, issue metadata, provenance, and status.
- It is the credential presented at the Yacht Club entrance.
- Entry requires a valid boarding pass **and** the applicable Yacht Club access authorization. Receiving a general first NFT must never silently grant exclusive LCYC membership.
- Every new player is intended to receive a **universal first LAMBO CITY digital collectible/NFT** as part of onboarding. This welcome collectible is separate from Yacht Club membership and carries no LCYC entry rights.
- The **Yacht Club Boarding Pass NFT is member-only** and is issued only after a separate, approved LCYC membership decision. Owning the universal first NFT, holding a passport, or connecting a wallet never grants Yacht Club entry.
- The universal first collectible may be represented in the project as an NFT-ready digital collectible before chain issuance. It must not be described as an on-chain NFT or externally owned until a real mint and ownership verification occur.
- Players should be introduced to wallets and storage in plain language. Ordinary city play must not require a pre-existing external wallet, crypto purchase, or gas payment.
- A future embedded/account-managed wallet or claim flow may provide a first ownership experience, with clear disclosure, account recovery, export/transfer options, and user control. Custody, chain, key recovery, fees, and transfer rules require separate security and legal approval.
- No NFT is represented as minted or externally owned until a real chain transaction and ownership verification exist.

**Owner decision (approved):** Option A. Every new player receives a universal first LAMBO CITY collectible/NFT onboarding experience; the distinct Yacht Club Boarding Pass NFT is issued only after approved Yacht Club membership. The two credentials and their authorization states must never be conflated.

## 3. Visual identity — green passport and boarding pass

Create an original LAMBO CITY pattern informed by the luxury feel, green color, and repeating geometric rhythm of Goyardine. Do not reproduce Goyard's protected pattern, marks, typography, or trade dress.

Palette:
- Deep heritage green as the primary surface.
- Warm ivory for document fields and contrast.
- Restrained metallic gold for borders, foil-like titles, seals, and serial details.
- Deep black for secondary text and premium contrast.

Passport:
- Premium travel-document proportions and construction.
- Green original repeating LAMBO CITY monogram/chevron pattern.
- Gold LAMBO CITY Yacht Club title and original LCYC crest.
- Warm ivory interior identity page with portrait, player name, serial, issue date, and passport stamps.
- Membership seal shown only for approved members.

Boarding pass:
- Matching green original pattern and gold foil-style lettering.
- Ticket/pass layout with unique serial, credential class, issue date, status, and scannable/cryptographic verification marker when supported.
- A clear distinction between collectible artwork and the authoritative credential state.
- No copied Goyard monogram, Louis Vuitton checker, or third-party luxury logo.

## 4. Yacht Club Tower — existing building assignment

The owner has identified the **existing black-and-white building to the user's right of the Main Stage**, reached by going around the stage toward the building that nearly meets the roundabout, as the LAMBO CITY Yacht Club Tower.

- Reuse that existing building and parcel. Do not create a duplicate tower or move the building.
- Transform its future visual language toward a gold luxury high-rise inspired by the warm gold appearance of Trump International Hotel Las Vegas; use original LAMBO CITY architecture and signage, not copied branding.
- Connect the architecture and arrival sequence to the existing roundabout so the tower feels like the entrance to a private destination.
- Provide a red-carpet approach, premium lighting, controlled gate/checkpoint, and a boarding-pass verification point.
- Ordinary players may approach and see the landmark, but the protected interior and member experiences require valid authorization.
- Exact source object, coordinates, footprint, entrance face, and collision bounds still require visual/source survey. The user-relative description is authoritative for intent; do not invent world coordinates.

## 5. Water bridge to the BIG LAMBO Yacht

Create a dedicated architectural bridge from the Yacht Club Tower waterfront approach to the existing BIG LAMBO Yacht.

- Existing yacht source position remains (38, -2, -28), rotated 30 degrees.
- The bridge must physically and visually connect the tower-side arrival to the existing vessel.
- Survey shoreline, water depth/surface, yacht hull/deck boarding height, route clearance, collision, camera sightlines, and pedestrian approach before selecting bridge coordinates.
- Preserve the existing yacht, water, dock, and marina geometry. Do not turn the dock into an unintended launch point or block water circulation.
- The bridge is a planned connection; no boarding, collision, or route functionality is claimed until built and tested.

## 6. Celebrity Country Club Tower — separate existing building

The owner has identified the separate existing building to the **left of the Main Stage** as the Celebrity Country Club landmark.

- Reuse that building and parcel; do not create a duplicate tower or move it.
- Give it a distinct vertical entertainment-tower identity inspired by The STRAT in Las Vegas, using original LAMBO CITY design.
- The approved concept includes a rooftop roller coaster and bungee-jumping attraction.
- Ride layout, safety envelope, support structures, access, interaction, and collision remain a later implementation/survey task.
- Celebrity Country Club admission rules are deliberately undecided. Do not inherit Yacht Club boarding-pass rules or invent public/private membership policy.

## 7. Access, privacy, and governance

- Keep ALIVE owner identity, HERO artist identity, ordinary player accounts, universal passports, LCYC applicants, and LCYC members separate.
- Yacht Club entry requires a valid boarding-pass credential plus authoritative access authorization.
- Do not rely on a client-side image, local storage flag, avatar accessory, or editable profile field to authorize entry.
- Credential verification and membership status must be server-authoritative and auditable before live access control is enabled.
- Guest access, suspensions, revocations, lost-wallet recovery, duplicate credentials, account recovery, and appeals need defined policy before production.
- Celebrity Country Club rules remain unknown by owner choice.

## 8. Implementation phases

1. **Source survey and visual shell:** identify the exact two existing building objects, their transforms, the roundabout connection, the yacht approach, and the water route. Preserve all positions and protected systems.
2. **Preview architecture:** add isolated visual transformations and bridge prototype only after source geometry and collision are surveyed.
3. **Passport interface:** connect a private/public-safe passport view to existing authenticated player profile data; do not build a second authentication system.
4. **Credential model:** implement the universal first-collectible state separately from LCYC membership and the member-only Boarding Pass; define metadata, issuance state, access class, and authoritative verification.
5. **Wallet and chain decision:** evaluate embedded/account-managed ownership and external wallet export only after security, custody, legal, privacy, and consumer-protection review.
6. **Entry verification:** connect the boarding-pass check to a server-authoritative gate only after credential and membership rules are approved.
7. **Device acceptance:** test desktop and iPad/mobile Safari, including touch, camera, collision, bridge traversal, accessibility, and recovery flows.

## 9. Explicitly not activated

This architecture does not authorize or claim:
- A blockchain selection, smart contract, token, wallet provider, NFT mint, crypto payment, marketplace, sale, or transfer.
- Automatic LCYC membership for all new accounts.
- A final membership cap, eligibility rubric, guest policy, or revocation policy.
- Celebrity Country Club access rules.
- Tower coordinates or bridge geometry not established by source survey.
- Production account-data changes, production deployment, or protected-branch merge.

## 10. Acceptance criteria

- The passport and boarding pass are visually distinct but coordinated.
- The passport is the player's city identity and does not imply LCYC membership.
- Every new player is eligible for the universal first collectible; it does not grant Yacht Club access.
- The separate Yacht Club Boarding Pass is issued only after approved membership.
- The boarding pass is designed as an NFT credential; no on-chain ownership is claimed before minting and verification.
- First-NFT onboarding cannot bypass Yacht Club admission.
- The Yacht Club uses the existing right-of-stage building and connects to the roundabout.
- A dedicated bridge connects the Yacht Club approach to the existing BIG LAMBO Yacht without moving or replacing the vessel.
- The Celebrity Country Club uses the existing left-of-stage building and has a separate STRAT-inspired rooftop ride concept.
- Celebrity Country Club access remains undecided.
- Existing world geometry, stage, Convention Center, HQ, cabins, boardwalk, camera, controls, and production remain protected.
- The complete experience is reviewed in isolated Preview and on iPad before any release decision.
