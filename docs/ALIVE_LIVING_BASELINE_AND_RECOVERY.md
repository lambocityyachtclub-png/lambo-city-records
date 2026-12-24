# ALIVE — Living Baseline & Recovery System

**Status:** First implementation in review. It is not yet active in production.

## Core behavior

Every owner-approved LAMBO CITY production deployment becomes a candidate for a new versioned baseline. ALIVE records the exact deployment and commit, verifies the tracked source tree, preserves prior baseline tags, and makes the selected baseline available to every later preview.

A successful deployment alone is not proof of a complete recovery point.

## Three separate layers

1. Stable baseline: latest owner-approved, verified reference for new work.
2. ALIVE development branch: isolated work descended from that exact baseline.
3. Recovery history: prior baseline tags and release records; never retarget or overwrite them.

## Bootstrap reference

The activeBaseline.json file records the current production reference:

- Deployment: dpl_6eMo3AiXjk9KzpbMRhPdst841PR2
- Source commit: 08c463335de6ea4d12cbffb625714c2b47bc8f23
- Git-tracked files: 276
- Git tree inventory: complete and not truncated

This is explicitly reference-only, not an owner-approved rollback point. The repository guardrails say so. The initial manifest grants no recovery or rollback authority.

## Every preview must carry its baseline

The Preview Baseline Guard:
- Fetches full Git history.
- Selects the newest owner-approved alive-baseline tag, or the bootstrap reference until one exists.
- Proves the preview commit descends from the selected baseline.
- Checks every Git-tracked file in the baseline still exists in the preview.
- Fails when ancestry is broken or baseline files are missing.
- Attaches a JSON report with baseline deployment, source commit, preview commit, retained-file coverage, and changed paths.

The preview report distinguishes a baseline-anchored preview from a full recovery-verified baseline. File-presence checks do not prove changed code still behaves correctly; existing world, Studio, interaction, asset, and device checks remain necessary.

## Automatic production capture

The capture workflow listens for successful GitHub production deployment statuses. The capture script fails closed unless the event identifies the configured repository owner as deployment creator, includes an exact commit SHA, and points to a retrievable commit.

It inventories the complete Git tree, checks likely secret/private-key paths and common credential patterns, rejects Git LFS pointers until their external objects are captured, and creates a unique annotated tag plus GitHub release record pointing to the exact deployed commit.

Captured tags are source-verified, not automatically full-project recovery-ready. External media/assets, safe deployment configuration references, runtime settings, and external data dependencies still need a separate inventory.

## Required GitHub protections

Before calling history immutable, configure an active tag ruleset for alive-baseline-* that prevents updates and deletion. Require the ALIVE Preview Baseline Guard status check for merges to main, alongside existing checks. Restrict production deployment creation to the owner and require owner approval for production releases.

A workflow and annotated tag alone do not make history immutable. These repository settings must be checked in GitHub.

## Secrets and data

Never copy secret values, tokens, private keys, or .env files into manifests, tags, releases, artifacts, or preview context. Record only safe configuration names/references. If secret-bearing files or LFS pointers are detected, stop capture. Runtime databases, user-generated content, and external storage need separately designed backups; Git tags do not back them up.

## Owner authority

ALIVE may inspect, capture, compare, and prepare isolated development branches within granted permissions. It may not merge, promote, deploy, alter production, overwrite a baseline, or roll back without the owner's explicit approval of that exact action.

## Validation still required

- Confirm the Vercel/GitHub integration emits the expected production deployment event fields and owner identity.
- Confirm the tag ruleset and required status check are active.
- Run automated tests and the preview guard in CI.
- Inspect the first preview in the actual LAMBO CITY experience on desktop and iPad.
- Complete external asset, configuration-reference, and runtime-data inventory before marking a baseline recovery-ready.


## Owner-approved release archive: LAMBO CITY Approved Collection

The separate `development/approved-collection/` catalog is the permanent index of milestones the owner explicitly approved for production and that successfully went live. It is not a dump of every preview or experiment. A successful production deployment event alone is not enough to establish owner approval; uncertain approval identity must fail closed.

Each entry points to the exact deployment, commit, tree, approved summary, changed files, and recovery evidence. Git's content-addressed object model naturally reuses identical file blobs across commits, so the archive should preserve immutable version references and compact manifests rather than making a full duplicate folder for every release. External media/assets that are not in Git require a separate checksummed archive and inventory.

The collection starts empty. The current production reference is not retroactively approved. Future entries remain source-only until external assets, safe configuration references, and required runtime data have been inventoried and an isolated restore test succeeds. Never store secret values. Production rollback remains a separate action requiring explicit owner approval.
