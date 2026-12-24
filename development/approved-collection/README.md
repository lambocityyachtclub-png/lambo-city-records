# ALIVE — Approved Collection

This is the catalog for owner-approved LAMBO CITY production milestones. It is deliberately separate from experimental work, previews, and the active development baseline.

## What belongs here

Only a specific release that the owner explicitly approved for production and that was successfully deployed to the production site may be added. A successful deployment event by itself is not sufficient proof of owner approval. If approval identity or release provenance is uncertain, capture must stop and the item stays out of this collection.

Each entry should preserve:
- A stable collection ID and approval/deployment date.
- The exact production deployment ID and public URL.
- The exact Git commit and tree SHA.
- The approved release summary and changed-file list.
- Verification status for source, external assets, configuration references, and runtime data.
- A direct route to the immutable source version and its recovery instructions.

## Storage model: one history, not repeated full copies

Git already stores file contents as content-addressed objects. When two approved releases contain identical files, Git can reuse the same underlying blob rather than storing another copy. The collection should therefore store compact manifests and references to immutable commits/trees, not duplicate project folders for every release.

Large external media and other non-Git assets should use a separately inventoried, content-addressed archive with checksums and retention controls. Do not copy secret values, tokens, private keys, or .env files. Record safe configuration variable names and dependency references only.

A source commit is not a full recovery copy. An entry must remain marked source-only until its external assets, safe runtime configuration references, and required data dependencies are captured and a restore test succeeds.

## Navigation and restoration

The index is the single catalog for approved milestones. Each release manifest is immutable and points to the exact source version. To revisit a milestone, ALIVE should open its commit/preview or prepare an isolated recovery preview from that exact version. Never move production backwards automatically. Any production restore or rollback requires the owner's explicit approval of that exact target.

## Status vocabulary

- `captured-source-only`: exact deployed source is recorded; complete restoration is not proven.
- `recovery-inventory-in-progress`: external dependencies are being inventoried.
- `recovery-verified`: source and required external dependencies have checksums and a successful isolated restore test.
- `approval-unverified`: deployment exists but owner approval cannot be reliably established; it is not an Approved Collection entry.

## Current state

The collection is initialized but empty. The existing production reference in `development/blueprints/activeBaseline.json` is explicitly reference-only and is not retroactively promoted into this collection. The capture workflow must be hardened to require explicit owner approval evidence before adding future entries.
