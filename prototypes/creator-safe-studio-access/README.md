# Creator-safe HERO Studio Access Prototype

Preserved from `feature/creator-safe-hero-studio-invite` at commit `1b7125a6d2c8e5f16c04fd34a45e25e0d58eb139`.

## Included

- Invitation token and invitation-state module.
- Studio access gate.
- ALIVE owner-session security helpers using HMAC, scrypt, and timing-safe comparison.
- A prototype `/api/alive/session` endpoint.
- The branch's modified input and post-performance integration variants.
- The original branch's syntax-check workflow preserved as a reference file.

## Why this is not active

The source branch is 11 commits ahead and 134 behind current main. Its `heroPostPerformance.js` is a large rewrite of the currently deployed post-performance flow (150 additions / 306 deletions), and its `input.js` is an older divergent copy. Copying these files into the live runtime would risk replacing newer working behavior.

The API file is stored under `prototypes/` intentionally. It is not deployed as a Vercel API route. No login, invitation, or Studio gate is activated by this archive.

The source branch's workflow passed JavaScript syntax checks, but that is not a full security or end-to-end test. Before activation, the design must be reconciled with the current ALIVE owner session, account boundaries, existing HQ floor access rules, and current player input/phone implementation. Add behavioral tests for invitation expiry, token replay, session ownership, same-origin enforcement, cookie flags, and authorization on every protected action.

**Preserve the current HERO performance, HQ access, Studio controls, and player input until a focused integration has passed those checks.**
