# ALIVE no-paid private proposal queue core

## Purpose
This isolated module maps an owner-approved Living Contract task to a narrowly allowlisted specialist and stores the complete task only in the separate private ALIVE control repository. The public worker repository receives a minimal pointer only. This is a reusable ALIVE service boundary; it is not coupled to the LAMBO CITY renderer or game runtime.

## Scope in this slice
- `alive/server/privateTaskQueue.js`: explicit contract-to-specialist/file mapping, owner approval check, private queue repository verification, no-paid workflow marker check, private task write, non-sensitive public pointer write, and rollback attempt if pointer publication fails.
- `development/tests/privateTaskQueue.test.js`: deterministic fetch-mocked tests for allowlists, owner approval, private/public data separation, missing configuration, legacy paid workflow rejection, and rollback.
- No API route or owner-console wiring is included. No private repository, token, Vercel setting, workflow, database, or production configuration is created or changed.

## Security boundaries
- Reads `ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN` only from server-side environment at runtime; never returns or logs it.
- Requires the private repository to report `private: true`.
- Requires exact private and worker branches and the explicit `# ALIVE_ASSISTANT_PATCH_HANDOFF: v1` marker.
- Rejects legacy Copilot generation markers.
- Publishes only task ID, proposal revision, and private repository path metadata to the public branch; owner direction and acceptance criteria remain private.
- Requires the submitted task status to be `queued` before any network request.
- Does not authorize merges, deployment, production changes, or access-control changes.

## Reconciliation
This slice is transplanted onto current `main` without importing the old PR #216 history. The queue service and its tests are additive; the owner-console and API wiring from PR #216 are intentionally excluded until their diffs are separately reconciled against current main.

## Verification and next step
GitHub Actions Development Engine Tests and Change Scope Guard must pass on the exact PR head. The next step is a separate current-main integration slice for the owner API and dashboard, after reviewing their current-main source and confirming the private queue repository/token provisioning. A real task is not considered operational until the Preview endpoint reaches its handler and one complete proposal → isolated test → draft PR round trip succeeds.
