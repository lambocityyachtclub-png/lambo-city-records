# Celebrity Country Club — Shared Identity, Avatar & Permissions Standard

**Status:** Architecture baseline for the standalone golf branch  
**Scope:** Define a reusable standard that can later be adopted by LAMBO CITY and other Celebrity Country Club experiences. This document does not authorize changes to the live LAMBO CITY world and does not introduce a dependency on ALIVE, a new identity provider, or a production database.

## 1. Product rule

There is one shared player identity and avatar foundation across experiences. A person should not need a different character creator for golf, LAMBO CITY, a live event, or a performance.

Keep three concerns separate:

1. **Identity — who the account represents.** A stable account ID, public display name, profile, and account status.
2. **Appearance — how that person is represented.** A reusable avatar configuration, equipped clothing, accessories, and cosmetic selections.
3. **Authority — what the account is permitted to do.** Explicit roles, entitlements, scoped permissions, and expiration/revocation.

A character's clothing, visual status, club membership badge, or equipment must never grant authority by itself.

## 2. Shared avatar foundation

The common avatar standard should support:
- A consistent base character rig, proportions, skeleton, animation vocabulary, and movement expectations.
- Face, hair, body presentation, clothing layers, footwear, headwear, eyewear, accessories, jewelry, and optional equipment attachments.
- Golf-specific equipment slots (bag, clubs, glove, ball presentation) as extensions of the same appearance/equipment system—not a second avatar.
- Profiles and presentation metadata that can appear consistently in golf, social spaces, and event contexts.
- Versioned appearance data so future model or clothing updates can migrate older characters safely.

An experience may hide irrelevant slots (for example, golf equipment in a stage performance) without creating a separate identity.

## 3. Account and character data boundaries

Use stable IDs and references rather than copying a person's identity into each experience. The following is a conceptual contract, not a committed database schema:

- `Account`: `accountId`, `displayName`, `accountStatus`, `createdAt`
- `Avatar`: `avatarId`, `ownerAccountId`, `schemaVersion`, `bodyConfig`, `faceConfig`, `hairConfig`, `appearanceSlots`
- `Loadout`: `loadoutId`, `ownerAccountId`, `experienceId`, `equippedCosmetics`, `equipmentReferences`
- `Membership`: `membershipId`, `accountId`, `clubId`, `tier`, `status`, `validFrom`, `validUntil`
- `RoleAssignment`: `assignmentId`, `accountId`, `role`, `scope`, `grantedBy`, `validFrom`, `expiresAt`, `revokedAt`
- `GolfProfile`: `accountId`, `handicap`, `bagSetup`, `carryProfile`, `statistics`

The golf prototype may continue to support a local guest profile and device-local bag settings while it remains standalone. Do not pretend those local settings are a secure account or cross-device identity. When a real account service is selected, map the local profile into the shared contract deliberately.

## 4. Roles and permissions

Roles are named bundles of capabilities; the server remains the authority for granting and checking them. Example role families:

- **Player:** play golf, customize permitted appearance slots, join public activities, manage personal profile.
- **Member / Yacht Club:** access specified member areas, member events, and membership benefits while membership is active.
- **Performer / DJ:** access an assigned stage or event's performer tools for the approved time window.
- **Event staff:** use only the event operations assigned to them.
- **Moderator:** use explicitly listed moderation tools, not unrestricted world controls.
- **Administrator / HERO:** manage approved high-trust operations, with sensitive actions logged and protected.

Do not infer that one role includes another. In particular:
- Membership is an entitlement, not an administrator role.
- A performer role does not grant general world administration.
- Being an event host does not automatically grant database or account-management access.
- Wearing a VIP item or performer outfit grants no permissions.
- Roles should be additive only when explicitly granted; avoid hidden privilege inheritance.

## 5. Scoped, temporary grants

High-impact permissions must be narrow and time-bound wherever possible. A DJ invitation flow should be:

1. The person creates or uses their own account.
2. They create their character using the same shared avatar creator as every player.
3. An authorized organizer verifies the invitation and assigns a performer role.
4. The grant is scoped to a named event and specific stage controls (for example, start/stop an approved set, select from approved media, or trigger permitted stage effects).
5. The grant has a start time and expiry; it can also be revoked immediately.
6. The system records who granted it, what was granted, the scope, and when it was used.

A temporary event assignment must not silently become permanent access. Use least privilege and default-deny behavior.

## 6. NPCs and authored special characters

NPCs are not player accounts. They can use compatible avatar assets, rigs, clothing, and animation systems so they belong visually in the same world, but their control model is different:
- NPCs are authored or system-managed entities with an entity ID and behavior/controller configuration.
- NPCs do not receive player login credentials, memberships, or player permissions.
- Staff, caddies, starters, marshals, guests, and ambient golfers can be NPC archetypes where appropriate.
- A human DJ, guest performer, or staff member is a player account with a role assignment—not an NPC—unless the experience intentionally uses a scripted stand-in.
- Bespoke hero or story characters may have unique appearance/behavior while reusing compatible avatar assets and animation conventions.

This preserves a consistent visual world without confusing simulated characters with real account holders.

## 7. Enforcement and security requirements

Client-side code may display the capabilities an account has been granted, but it must never be the source of truth for privileged actions.

Before launch:
- Authenticate the account on a trusted service.
- Check permissions server-side on every privileged operation, including stage control, event management, restricted-area entry where meaningful, and moderation actions.
- Validate role scope, event ID, start/end time, revocation state, and account status at the point of action.
- Log grants, revocations, and sensitive actions with actor, target, scope, timestamp, and outcome.
- Protect administrator and ownership actions with stronger authentication and recovery procedures.
- Never put signing secrets, owner passwords, or permission-granting credentials in browser code.

If no trusted backend exists yet, keep privileged actions disabled or simulated in a clearly labeled development mode. Do not ship client-only role flags as real access control.

## 8. Integration sequence

1. **Now — standard and boundaries:** use this document as the contract; keep golf standalone and playable without a login.
2. **Next — modular interfaces:** define small adapters for reading an optional player profile, avatar appearance, golf profile, and capability list. The game should still work when adapters are absent.
3. **Then — shared account service:** choose or connect the actual identity provider/backend only after auditing existing project auth and ALIVE architecture. Avoid creating duplicate account stores.
4. **Then — avatar creator and persistence:** implement the common creator, versioned appearance data, and cosmetic inventory; test the same character in golf and a separate LAMBO CITY integration branch.
5. **Then — memberships and role grants:** add server-authoritative, scoped, expiring permissions with audit history.
6. **Then — event operations:** let invited performers use only their assigned event/stage controls; test expiry and revocation.

## 9. Acceptance checks

- The same account ID and avatar appearance can be resolved in more than one experience.
- A player can enter and play golf without ALIVE or a cross-world account service being available.
- Changing clothes or wearing a club badge never changes permissions.
- A member can access only the member entitlements currently assigned to them.
- A DJ can use only the stage controls for the assigned event and time window.
- Expired or revoked performer permissions stop working on the next server-side authorization check.
- NPCs can share the visual asset system without being represented as human player accounts.
- No privileged action is trusted solely because a browser client says the user has a role.

## 10. Explicit non-goals for this milestone

This baseline does not implement sign-in, account creation, a production database, cross-world synchronization, avatar rendering/customization, a marketplace, real membership payments, or stage-control APIs. Those require an audit of the existing ALIVE/auth architecture and a deliberate backend decision. The immediate deliverable is a stable contract that prevents incompatible systems from being built independently.
