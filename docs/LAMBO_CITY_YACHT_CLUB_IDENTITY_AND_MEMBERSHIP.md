# LAMBO CITY Yacht Club — Passport, Identity & Membership Direction

**Status:** Designed / owner-approved direction; implementation not yet connected to account runtime  
**Date:** 2026-12-06  
**Scope:** Product identity, onboarding, digital inventory, membership progression, brand architecture, and phased ownership roadmap  
**Change policy:** Additive only. This document does not authorize changes to the existing world runtime, accounts, production data, live deployment, or protected experiences.

## 1. Product architecture and naming

Keep the existing company and product boundaries clear:

- **ALIVE:** the separate technology and account/inventory layer that may power multiple worlds and projects.
- **LAMBO CITY:** the world and entertainment destination running on ALIVE.
- **LAMBO CITY Records:** the music, fashion, and creative-culture identity.
- **LAMBO CITY Yacht Club (LCYC):** the exclusive social institution within LAMBO CITY, responsible for its own membership standards, recognition, and members-only experiences.
- **Yacht Club Membership:** an earned status and stamp of approval, not a purchasable account tier.

Preferred short form: **LCYC**. Preferred member designation: **LCYC MEMBER**. Use an original LCYC crest/seal and distinctive visual system. The phrase “Yacht Club Membership” describes the status/category; the distinctive LAMBO CITY + LCYC brand lockup, original insignia, and consistent presentation should carry the source identity.

Do not imply that merely creating an account, receiving a welcome gift, purchasing merchandise, or paying money grants LCYC membership.

## 2. Passport for every account

Every successfully created LAMBO CITY account should receive a personal, passport-inspired profile called the **LAMBO CITY Yacht Club Passport**.

The passport is an identity and progression interface, not proof of Yacht Club membership. It should feel like a premium travel document: editorial typography, restrained nautical details, high-quality paper/leather cues, clear information hierarchy, and an original checker pattern used as a secondary motif.

Initial passport fields:
- Player display name and avatar portrait.
- Unique player/account identifier (use the platform's existing safe public identifier; never expose internal database IDs or secrets).
- Arrival / account creation date.
- Passport issue number or serial, if the platform can assign it safely and consistently.
- Welcome gifts and inventory history.
- First-Day VIP Pass and its actual privileges/expiry rules.
- Reputation milestones, achievements, event history, and earned stamps.
- LCYC application/status area, visible only as appropriate to the player's status.
- Membership seal only after a formal approval decision.

Privacy: show only public profile information and player-approved details. Keep email, authentication data, private account metadata, and owner/admin controls out of public passport views.

## 3. New-player welcome sequence

After account creation, the player receives a welcome presentation from HERO and an initial digital inventory package:

1. **LAMBO CITY Passport** — created for every account.
2. **First-Day VIP Pass** — a clearly defined, introductory welcome privilege. It is not Yacht Club membership and must not imply permanent elite access.
3. **FIRST EDITION HERO Welcome Hoodie** — an original LAMBO CITY cosmetic item, inspired by the high-fashion checkerboard language and runway presentation associated with Pharrell's recent Louis Vuitton creative direction, without copying Louis Vuitton monograms, logos, protected patterns, or exact designs.
4. **First skin / wardrobe item** — the hoodie is the player's first wearable skin and should be available in their ALIVE-backed inventory without payment, wallet setup, or blockchain knowledge.

HERO's welcome should communicate belonging and possibility, not sell access:
“I used to dream about living this life. Now I live it, and every day I wake up with something left to build. It's not perfect. It never was supposed to be. But it's my dream. And now you're here. Welcome to LAMBO CITY.”

The First-Day VIP Pass must have explicit product rules before implementation: what it unlocks, how long it lasts, what remains restricted, and what happens when it expires. It must not accidentally grant LCYC member-only privileges.

## 4. Original visual identity system

### LAMBO CITY Records
Primary palette:
- Deep green — prestige, growth, creative identity.
- Black — luxury, authority, contrast.
- Pink — fashion, expression, contemporary creative energy.

Use red / white / blue for HERO's distinct personal identity, not as the primary Records brand palette.

### LAMBO CITY Yacht Club
Proposed palette:
- Black, warm ivory, and restrained gold.
- An original LCYC crest / membership seal.
- Passport stamps, serial details, and formal member insignia.
- Distinctive typography and nautical references used with restraint.

### FIRST EDITION hoodie
- Original checkerboard / checker-print construction.
- Green and black as the foundation, with controlled pink accents.
- Gold or ivory LAMBO CITY / LCYC detailing.
- A small original Yacht Club-inspired insignia, but no claim of membership.
- “FIRST EDITION” interior label or digital item metadata.
- Unique item ID and edition metadata in the ALIVE inventory.
- A silhouette and pattern designed specifically for LAMBO CITY.

The welcome hoodie is a gift from HERO and a first skin, not a purchasable membership credential.

## 5. Membership philosophy and progression

**Reputation before purchase.** LCYC membership is selective, capacity-limited, and earned through conduct and contribution. Money, merchandise purchases, account age alone, or owning a rare skin must never automatically grant membership.

Potential evidence for a future application / review process:
- Positive community conduct and trust.
- Meaningful participation in city experiences and events.
- Contributions to LAMBO CITY culture and community.
- Reliability, collaboration, and respect for other players.
- Demonstrated alignment with the Club's published standards.

Before any implementation, the owner must approve:
- The membership cap and whether it can change.
- Eligibility and reputation criteria.
- How reputation is earned, reviewed, corrected, and appealed.
- Who can nominate, approve, suspend, or revoke membership.
- Member benefits and boundaries.
- Anti-abuse safeguards and moderation process.
- Whether membership is permanent, renewable, or conditional.

Do not invent a numerical membership cap or promise benefits until these rules are defined. The passport is universal; the LCYC seal is reserved for approved members.

Suggested passport distinctions:
- **Passport Holder:** any account holder.
- **First-Day VIP:** temporary welcome privileges, if activated.
- **LCYC Applicant:** has applied or been nominated; not a member.
- **LCYC Member:** formally admitted and awarded the seal.
- **LCYC Founding / Special distinctions:** future owner-approved designations only; do not create automatically.

## 6. LCYC seal — the verified-player signal

The LCYC membership seal is LAMBO CITY's own earned-recognition signal: conceptually as instantly recognizable as a verification check, but expressed through the original Yacht Club crest/seal rather than copying another platform's blue-check graphic.

### Where it appears
- Beside the player's display name in supported in-world player labels / interaction prompts.
- At the top of the player's public profile card when another player selects or taps their character.
- On the member's own passport and membership record.
- In approved community directories or event listings, if those surfaces are later introduced.

### What it means
- The seal means the player has been formally admitted as an LCYC Member under the published membership rules.
- It is not a generic identity verification badge, a popularity score, a paid tier, or proof of wealth.
- Passport Holder, First-Day VIP, Applicant, and other achievements never display the LCYC member seal.
- The seal must be issued, suspended, or revoked only through an authorized server-side membership decision with an auditable reason and timestamp.
- Client-side profile edits, avatar cosmetics, purchased items, and local storage must never be able to create or imitate an authoritative membership status.

### Player-to-player profile interaction
The intended social flow is: approach another player's character → select/tap the character → open a compact public profile card → see the player's avatar, display name, approved bio, public achievements, and LCYC seal if earned → open the full passport/profile only where the player has chosen to share those details.

This interaction depends on verified multiplayer presence / networked player-character support. Do not simulate other real players with existing NPCs, do not modify the current single-player world runtime to fake the feature, and do not introduce multiplayer infrastructure as part of the passport documentation task. First audit the actual multiplayer/presence roadmap and interaction systems. The existing character and NPC systems are not proof that real player presence already exists.

Public profile privacy:
- Only expose fields explicitly designated public by the player and approved by the product.
- Never expose email, authentication state, internal account IDs, private inventory, recovery data, private messages, or private reputation/moderation records.
- Provide a way to hide optional bio / achievements and block or report abusive interactions when social features are implemented.
- Public status should be read from a trusted server response, not from client-supplied profile JSON.

### Future recognition, separate from LCYC membership
Additional recognition may be introduced later (for example, creator, event host, founder-approved special distinction, or community contribution recognition). These must be separate, clearly explained designations with their own criteria. They must not resemble or dilute the LCYC seal, imply Yacht Club membership, or be purchasable by default. The LCYC seal remains the single mark of admitted Yacht Club membership.

## 7. Digital ownership roadmap — no crypto required at launch

### Phase 1 — ALIVE account inventory (launch foundation)
- Store cosmetic ownership and item metadata against the player's existing authenticated ALIVE account.
- Hoodie and welcome pass are ordinary digital entitlements, not NFTs.
- No crypto wallet, token, gas fee, exchange, blockchain dependency, or crypto knowledge required.
- Provide account recovery and clear inventory support.
- Keep the ownership record server-authoritative; never trust client-side item claims.

### Phase 2 — Collectibles and provenance
- Add limited editions, item serials, drop history, event stamps, and carefully governed transfer rules if/when the product is ready.
- Clearly distinguish “limited edition in LAMBO CITY” from external legal ownership or unrestricted transfer rights.
- Establish anti-duplication, recovery, moderation, and customer-support rules.

### Phase 3 — Optional external ownership exploration
- Evaluate blockchain / NFT support only if it creates a concrete player benefit such as portable verification or user-requested external transfer.
- Participation must remain optional; core accounts, passport, hoodie, and gameplay must work without a wallet.
- Complete security, legal, tax, privacy, consumer-protection, and operational review before any launch.
- No token, coin, wallet, marketplace, or NFT is authorized by this roadmap alone.

This approach keeps LAMBO CITY's launch independent of crypto-market volatility and keeps ALIVE's account and inventory layer useful even if blockchain is never adopted.

## 8. Trademark, naming, and domain diligence

“LAMBO CITY YACHT CLUB” and “LCYC” are promising brand candidates, but **availability and ownership are not yet verified**.

Before public merchandise, paid membership, or a formal brand launch:
- Search exact and similar word marks, acronyms, logos, and related goods/services in the USPTO database.
- Search common-law use, state business records, relevant international databases, and marketplace/social handles.
- Have a trademark attorney assess clearance, classes, distinctiveness, and filing strategy.
- Check domain registration status through a registrar / ICANN RDAP lookup at the time of acquisition.
- Confirm registrant identity and renewal control after any purchase.

Important distinction: “yacht club membership” is ordinary descriptive wording used by many organizations and may be difficult to monopolize by itself. Build protectable distinctiveness around the full LAMBO CITY name, LCYC word/logo combination, original crest, and distinctive merchandise / service presentation. A preliminary web search is not legal clearance.

Candidate domains to investigate (not represented as available):
- lambocityyachtclub.com
- lcyc.com
- lambocityyc.com
- lambocityclub.com

Do not purchase, register, transfer, or spend money on any domain or trademark service without explicit owner approval. Do not announce that a domain or mark is owned until registration and control are verified.

## 9. Implementation boundaries and acceptance criteria

This document is a design contract, not a claim that the feature already exists.

Implementation should be split into separately reviewed tasks:
1. Account/profile and privacy audit; identify existing ALIVE identity and inventory foundations.
2. Passport profile UI using existing account data, with no new auth architecture.
3. Welcome entitlement issuance and server-authoritative inventory records.
4. Hoodie item definition and wardrobe integration.
5. First-Day VIP pass rules and access gates.
6. LCYC reputation, application, and membership governance only after owner approval of the rules.
7. Visual identity assets and iPad/mobile Safari review.

Preserve the current Three.js / browser-native architecture and existing world, camera, controls, geography, Convention Center, waterfront, Records HQ, stage, and approved experiences. Do not rebuild the game or alter production account data during design work.

Acceptance criteria:
- Every new account receives one passport and the approved welcome entitlements exactly once.
- A welcome gift never silently confers LCYC membership.
- The passport clearly distinguishes account holder, temporary VIP, applicant, and admitted member.
- Only authorized server-side membership decisions can issue or revoke the LCYC seal.
- Private account data is not exposed.
- Inventory survives supported account sessions and recovery.
- The flow works on iPad and mobile Safari.
- No crypto wallet or NFT is needed for launch.
- Existing world and account functionality remains intact.

## 10. Release state

Current state: **Owner-approved blueprint saved in the project documentation; runtime implementation pending separate account/presence reconciliation.** No account runtime, inventory, passport UI, hoodie asset, VIP entitlement, membership engine, domain, or trademark has been changed or released by this document.

Move to **Building** only after the account/profile audit identifies the existing implementation and exact files. Move to **Ready** only after automated checks and relevant device review. Move to **Released** only after the owner approves the exact candidate and production change.


## Owner-approved update — green passport and NFT boarding pass (22 December 2026)

This section supersedes any earlier wording in this document that describes the Yacht Club Boarding Pass as an ordinary non-NFT entitlement or rules out an NFT boarding-pass direction.

- The universal **LAMBO CITY Yacht Club Passport** remains the identity/progression document for every player. It is not proof of LCYC membership.
- The **LAMBO CITY Yacht Club Boarding Pass is intended to be an NFT credential**. It is the credential presented at the Yacht Club entrance, together with authoritative LCYC access authorization.
- Owner-approved issuance policy: every new player receives a universal first LAMBO CITY digital collectible/NFT onboarding experience. The Yacht Club Boarding Pass NFT is separate and is issued only after approved LCYC membership. The welcome collectible, passport, and wallet connection never grant Yacht Club access. No on-chain mint is claimed until a chain transaction and ownership verification exist.
- The passport and boarding pass should share an original deep-green repeating LAMBO CITY pattern, warm ivory, and restrained gold detailing, inspired by the luxury feel of green patterned leather goods without copying Goyard's protected pattern, marks, or trade dress.
- Players should be introduced to wallet creation and NFT storage in plain language. A pre-existing external wallet, crypto purchase, or gas payment must not be a prerequisite for ordinary city play. Any embedded/account-managed wallet, minting, custody, recovery, export, or transfer flow requires separate security and legal approval.
- The NFT must not be represented as minted or externally owned until a real blockchain transaction and ownership verification exist.

The physical destination is now owner-designated: reuse the existing black-and-white building to the user's right of the Main Stage, around the stage toward the roundabout, as the gold luxury LAMBO CITY Yacht Club Tower. Its red-carpet controlled entrance should connect architecturally to the existing roundabout. A dedicated bridge is planned from the tower waterfront approach to the existing BIG LAMBO Yacht at (38, -2, -28), rotated 30 degrees. Do not move or duplicate the existing building or yacht; exact geometry and coordinates require source survey.

The separate existing building to the left of the Main Stage is assigned to the Celebrity Country Club, with a STRAT-inspired vertical landmark and proposed rooftop roller coaster and bungee-jumping attractions. Its admission rules remain undecided and must not inherit LCYC rules by assumption.

The detailed current implementation contract is maintained in [LAMBO CITY Yacht Club — Passport, NFT Boarding Pass & Tower Experience](LAMBO_CITY_YACHT_CLUB_PASSPORT_NFT_AND_TOWER_EXPERIENCE.md). This remains a Preview-only architecture direction: no production deployment, NFT mint, wallet, token, payment, membership issuance, or runtime geometry change is activated.
