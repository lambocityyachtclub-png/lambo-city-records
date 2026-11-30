# ALIVE Companion Memory Contract

Version: 1.0.0

## Purpose

Define a reusable, provider-independent policy boundary for memories owned by one ALIVE personal identity. The contract is separate from any world, avatar renderer, database, or AI provider.

## Ownership and consent

- Every memory is bound to one stable `identityId` and one authenticated `ownerId`.
- Saving requires explicit owner approval and records who approved it and when.
- Updates require fresh owner approval; identity, owner, source, privacy, and retention fields cannot be changed through an update.
- The personal owner is the only actor allowed to read, update, delete, or export the memory. Delegated character viewers/editors do not automatically receive memory access.
- Sharing is not supported by this v1 contract. A future sharing feature must use a separate explicit permission contract; it must not infer memory access from character access.

## Privacy and retention

- Memories are private by default and cannot be used for model training.
- Retention is owner-controlled; the contract does not silently expire or delete memories.
- Memory content is limited to 2,000 characters and tags are bounded to reduce accidental over-collection.
- The module is a pure domain contract. It does not persist data, authenticate sessions, infer memories, call an AI provider, or perform deletion itself.

## Storage adapter requirements

A future repository must authenticate the actor from the server-side session, load the canonical identity and memory record from trusted storage, verify that the identity owner matches the memory owner, and only then call this contract. Never trust an `ownerId` supplied by a browser request.

Client-supplied fields such as `ownerApproved`, `approvedBy`, or `approvedAt` are not proof of consent. The API must derive the owner and approver from the verified server session and record approval only after an authenticated, same-origin owner confirmation. The server, not the browser, supplies the approval fields passed into this domain contract.

Database migrations and API endpoints are intentionally outside this slice.

## Verification scope

The focused tests cover explicit consent, owner-only access, update approval, immutable ownership/privacy fields, private retention, export authorization, and tamper detection. This is a foundation contract, not a claim that persistent Companion memory is already connected to the hosted database or visitor UI.
