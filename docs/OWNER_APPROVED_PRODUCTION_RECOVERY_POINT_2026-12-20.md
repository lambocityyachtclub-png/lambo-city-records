# Owner-approved production recovery point

**Recorded:** 20 December 2026  
**Owner decision:** The owner confirmed that the version currently published on the public LAMBO CITY website is the version to preserve, and confirmed no intervening owner changes were made.  
**Scope:** Recovery provenance only. This record does not authorize a production deployment, alias change, merge, or runtime modification.

## Verified production deployment

- Vercel project: `lambo-city-records`
- Project ID: `prj_W4OBy3U1AUhbdjYf506pbD7M5yFg`
- Production deployment ID: `dpl_4PSFdLjrhaRpx4zPfCydHjALAXYS`
- Deployment status: `READY`
- Deployment target: `production`
- Deployment URL: `lambo-city-records-ks5ehgnkz-lambocityyachtclub-2911s-projects.vercel.app`
- Public aliases attached to this deployment:
  - `lambocityrecords.com`
  - `www.lambocityrecords.com`
  - `lambo-city-records.vercel.app`
- Git repository: `lambocityyachtclub-png/lambo-city-records`
- Production branch: `integration/runtime-repair-candidate-2026-12-05`
- Exact deployed commit: `6ff83d52a3881f83f2c40a4837ce4569eb3f9608`
- Commit message: `Record WebGL world, landmark, and mobile-input verification`

## Recovery refs

The following Git refs were verified to point to the exact deployed commit:

- `backup/live-production-baseline-2026-12-16`
- `recovery/owner-approved-production-baseline-2026-12-20`

The comparison between the deployed commit and the December 16 backup branch returned `identical`, with zero commits ahead and zero behind. The new dated recovery ref was created directly from the exact deployed commit.

## Verification notes

- Vercel reported the production deployment as `READY` and attached the three aliases listed above.
- GitHub reported a successful Vercel status for the deployed commit.
- This verifies deployment provenance and recovery-ref identity. It is not a fresh visual, gameplay, or physical iPad Safari acceptance test.
- The repository's existing `docs/PROJECT_CAPABILITY_LEDGER.md` contains older deployment and recovery statements that conflict with the current Vercel records. Treat those historical statements as stale until reconciled in a separately reviewed documentation change.

## Branch reconciliation warning

A comparison from the deployed commit to current `main` reported a divergent history: `main` is one commit ahead and nineteen commits behind the deployed commit. Do not merge, reset, force-push, or deploy from `main` as a shortcut. Reconcile the source history and relevant unique work file-by-file from the exact recovery point.

The HERO storytelling documents currently live on `docs/hero-story-behind-the-hero-direction-2026-12-20`. That branch is also divergent from the deployed commit and includes an additional LAMBO CITY Yacht Club identity document. Do not merge that branch wholesale; port the approved documents through a clean, reviewed documentation change.

## Protected release rules

- Keep the public production aliases unchanged unless the owner explicitly approves a specific release.
- Preserve the exact deployed commit and both recovery refs.
- Do not overwrite or delete existing branches or commits.
- Do not merge a divergent branch wholesale.
- Do not change Floor 2 Studio, the approved world layout, or existing HERO performance behavior as part of this recovery task.
- Any runtime change must be isolated, reviewed, tested on its exact candidate, and verified on desktop and iPad Safari before a separate production decision.
