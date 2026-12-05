# ALIVE Companion Memory Contract

Version: 1.1.0

## Purpose

Define a reusable, provider-independent policy boundary for memories owned by one ALIVE personal identity. The contract mirrors the existing \`alive_memory_entry\` table and remains separate from any world, avatar renderer, database client, or AI provider.

## Ownership and consent

- Every memory is bound to one stable \`identityId\` and one authenticated \`ownerId\`; the database also enforces the \`(identity_id, owner_id)\` identity relationship.
- Owner-stated memories require explicit owner approval at creation.
- Companion-suggested memories begin in \`proposed\` state and cannot be treated as approved until the owner performs the explicit approval action.
- Every edit requires fresh owner approval. Approval records the owner and timestamp.
- Only the personal owner may read, update, approve, archive, delete, or export a memory. Delegated character viewers/editors do not automatically receive memory access.
- Sharing is not supported by this v1 contract. A future sharing feature must use a separate explicit permission contract; it must not infer memory access from character access.

## Privacy and retention

- Memory visibility is \`owner-only\`, model-training use is always false, and \`shareWithDevelopment\` remains false.
- Memory retention belongs to the identity's owner-controlled \`memory_policy\`; the memory record does not invent a second retention setting.
- Memory content is limited to 2,000 characters and tags are bounded to reduce accidental over-collection.
- Supported categories, sources, and states match the existing database constraints: \`fact\`, \`preference\`, \`goal\`, \`relationship\`, \`project\`, \`experience\`; \`owner-stated\`, \`companion-suggested\`; and \`proposed\`, \`approved\`, \`archived\`.
- The module is a pure domain contract. It does not persist data, authenticate sessions, infer memories, call an AI provider, or perform deletion itself.

## Storage adapter requirements

A future repository must authenticate the actor from the server-side session, load the canonical identity and memory record from trusted storage, verify that the identity owner matches the memory owner, and only then call this contract. Never trust an \`ownerId\`, \`ownerApproved\`, \`approvedBy\`, or approval timestamp supplied by a browser request. The server must derive the owner from the verified session and record approval only after an authenticated, same-origin owner confirmation.

The existing Neon development database already has the \`alive_memory_entry\`, \`alive_companion_preferences\`, and \`alive_personal_identity\` tables. This PR adds no migration and does not read or change stored memory rows. A later API/repository slice should map this contract to those existing columns and retain the database constraints as a second enforcement layer.

## Verification scope

The focused tests cover schema vocabulary, proposed-to-approved flow, owner-only access, update approval, archive history, immutable ownership/privacy fields, export authorization, and tamper detection. This is a foundation contract, not a claim that persistent Companion memory is already connected to the hosted visitor UI.
