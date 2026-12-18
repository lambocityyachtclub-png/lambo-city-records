# ALIVE no-paid proposal handoff

## Purpose

The private ALIVE owner dashboard remains the iPad entry point. It continues to submit owner directions through the current-main Living Contract Engine and persist the resulting development tasks in Neon.

The first eligible contract task is also copied into the separate private ALIVE queue so an assistant-authored proposal can be tested by GitHub Actions. This path does not invoke a paid AI API, GitHub Copilot CLI, Vercel Sandbox, or a local computer on the owner's iPad. The private assistant handoff and the separately owner-enabled automatic AI worker are mutually exclusive for each submission; the same task is never sent down both execution paths.

## Data flow

1. The owner signs in to the current-main ALIVE Control dashboard with the existing owner passkey/session.
2. The dashboard submits a direction to \`POST /api/alive/tasks\`.
3. The Living Contract Engine rejects protected or unmatched directions and creates its normal dependency-ordered tasks in the existing Neon store.
4. The server maps only the first eligible task to an explicitly authorized specialist and writes its task record to the private \`lambo-city-alive-control\` repository.
5. The public worker branch receives a pointer containing only the task ID, private repository path, and non-sensitive proposal revision. The owner's direction, acceptance criteria, and private task body are not copied to the public repository.
6. The ALIVE assistant supplies a scoped unified-diff proposal in the private task's optional \`proposalPatch\` field, then increments only the public pointer's non-sensitive \`proposalRevision\` to trigger a new worker run. GitHub Actions does not generate code.
7. The existing OIDC-protected Vercel Preview endpoint returns the private task only to the specifically authorized GitHub Actions workflow.
8. GitHub Actions validates the proposal against the specialist path policy, applies it in an ephemeral runner, runs the Development Engine tests in a separate job without repository write credentials, and creates a draft PR for owner review.
9. No merge, production deployment, billing change, or permission change occurs automatically.

## Specialist mapping

Only the current Living Contract IDs below are eligible for this handoff:

| Living Contract | Specialist | Exact target files |
| --- | --- | --- |
| \`convention-center-materials\` | \`convention-center\` | \`conferenceCenterDistrict.js\` |
| \`dock-entrance-materials\` | \`environment-water\` | \`dockEntranceLuxury.js\` |
| \`waterfront-storefront-materials\` | \`world-architecture\` | \`waterfrontStorefrontDetails.js\` |
| \`yacht-luxury-materials\` | \`yachts-vehicles\` | \`yachtLuxuryDetails.js\` |
| \`cinematic-branding\` | \`world-architecture\` | \`cinematicWorldSkin.js\` |
| \`world-performance\` | \`performance-qa\` | \`deviceGraphics.js\`, \`performanceMonitor.js\` |

The server queues only the first task in the dependency-ordered plan. Later tasks remain in the existing Living Contract queue until their dependencies are ready. Studio, HERO performance, player identity, camera, geography, and other protected intents remain blocked by their current contracts.

## Security boundaries

- The queue adapter verifies the explicit `# ALIVE_ASSISTANT_PATCH_HANDOFF: v1` workflow marker and rejects the legacy Copilot package/permission. Until the no-paid worker workflow is installed on the integration branch, the owner console refuses to publish task pointers.

- \`ALIVE_PRIVATE_QUEUE_GITHUB_TOKEN\` is read only by server-side Preview code. It is never returned to the browser, written to source, or included in the public pointer.
- The private repository must remain private.
- Public pointer files contain no owner vision, code proposal, email, memory, or personal identity data.
- The worker's OIDC verifier remains pinned to the exact account, repository, branch, workflow, event, and workflow identity.
- Vercel Deployment Protection must remain enabled. The known Vercel-generated 401 occurs before the private-task handler and must be resolved with Vercel Trusted Sources, not by weakening authentication.
- The proposal patch is validated against the selected specialist's exact allowlist and file-type restrictions before tests or publication.
- Test execution has no repository write permission. The separate publishing job revalidates the diff and creates a draft PR only.
- The worker integration branch is a workflow host, not the release candidate. Do not merge its historical branch history into \`main\`. The release candidate and production remain separate owner decisions.

## Required owner-side Vercel authorization

After the no-paid worker workflow change is reviewed and merged into the worker integration branch, configure:

- Vercel: Deployment Protection / Trusted Sources / External Services / GitHub Actions
- Account: \`lambocityyachtclub-png\`
- Repository: \`lambo-city-records\`
- Branch: \`integration/lc-alive-agentic-worker-2026-11-10\`
- Workflow: \`Development Engine Tests\`
- Environment: Preview only

Do not authorize Production. A successful configuration is not assumed until a GitHub Actions run reaches the private-task handler and completes the proposal/test/draft-PR cycle.

## Release checkpoint

This handoff addresses the ALIVE worker gate in milestone issue #43. It does not claim the January 1, 2027 visitor experience is ready. The release candidate still needs reconciliation against current \`main\`, exact-candidate automated checks, a fresh Preview, visitor-flow verification, and a physical iPad Safari smoke test. Existing Studio save/load, MPC/Beat Lab switching, audio/session behavior, HERO, world layout, camera, and controls remain protected.

## Owner-authorized implementation scope

The live-baseline integration in draft PR #271 is limited to these six files:
- `api/alive/[action].js`
- `alive/owner.js`
- `alive/index.html`
- `alive/server/privateTaskQueue.js`
- `development/tests/privateTaskQueue.test.js`
- `docs/ALIVE_NO_PAID_PROPOSAL_HANDOFF.md`

The separate no-paid worker workflow remains in draft PR #215 on its isolated worker integration branch. These code changes do not authorize merging, deployment, production changes, or changes to billing, credentials, secrets, environment settings, or access controls.
