# ALIVE Account — Ownership, Memory & Control Roadmap

**Status:** Owner-approved product direction, recorded 2027-01-01  
**Implementation status:** Product direction documented; account-center features are future work and are not represented as already built.

## Product principle

A person's ALIVE identity, approved memories, creations, likeness permissions, and personal information must remain under that person's control. ALIVE should be a portable personal identity and memory system, not merely a character profile or a LAMBO CITY login.

The ALIVE Companion is the everyday, human-facing experience. The ALIVE Account is the place where a member understands and manages the information and rights behind that experience.

## Two connected experiences

### 1. My ALIVE — everyday Companion
- Personal Mini-Me / digital representation.
- Conversations and assistance.
- Owner-directed personal memory and milestones.
- Access to approved personal tools and experiences.

### 2. ALIVE Account — ownership and control center
- Identity details and account access.
- Memory and personal-data inventory.
- Data provenance and metadata: what is collected, created, inferred, imported, or shared.
- Intellectual-property and contribution records, with clear distinctions between verified ownership, user-reported claims, licenses, and unresolved status.
- Likeness, voice, character, and content permissions.
- Access grants, connected services, and revocation controls.
- Privacy, retention, correction, deletion, and consent settings.
- Data export, transfer, backup, restore, and account recovery.
- Plain-language explanations of what ALIVE stores and what a member can control.

## Required product safeguards

- Private by default; sharing must be clear, specific, and revocable where technically and legally possible.
- The member must be able to see what data exists and why it exists.
- Clearly label verified, user-provided, estimated, inferred, unavailable, and externally sourced information.
- Never imply that ALIVE owns a member's IP or likeness merely because the member stores or uses it on ALIVE.
- Do not promise unlimited storage. Explain actual storage limits, retention, and portability honestly.
- Export/import are supporting portability and recovery tools, not the primary Companion experience.
- Account recovery must not silently transfer ownership or expose private memories.
- No paid AI, crypto, tokens, wallets, or autonomous external actions are implied by this roadmap.
- Preserve the existing canonical identity/ownership contract. Extend it deliberately; do not create a competing identity model.

## Delivery order

1. **Current milestone — Companion foundation:** finish acceptance of the existing Mini-Me candidate, verify local save/restore and core regressions, and establish the boundary between local starter profile and authenticated ALIVE account.
2. **Identity connection:** design and test explicit, opt-in account linking without silently creating accounts or uploading local profile data.
3. **Memory foundation:** define owner-controlled memory records, provenance, permissions, correction, retention, and deletion before adding broad memory features.
4. **Account control center:** expose understandable data, privacy, IP, likeness, permissions, export, transfer, recovery, and connected-service controls.
5. **Portability and recovery:** test backup/export/import and account recovery as part of this larger account experience.

## Scope discipline

This roadmap does not expand the current Companion Foundation implementation into a full account platform. Finish and test the existing Companion candidate first. Build later phases as separate, reviewable milestones with isolated previews and explicit owner acceptance. No production deployment or merge is authorized by this roadmap.
