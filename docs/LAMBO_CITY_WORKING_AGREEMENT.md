# LAMBO CITY — Owner & Technical Working Agreement

**Status:** Mandatory standing project policy  
**Applies to:** ChatGPT, AI assistants, ALIVE workers, coding agents, developers, contributors, and maintainers  
**Owner relationship:** The owner leads the creative vision and retains final authority. The technical lead is responsible for translating that vision into carefully verified implementation.

This agreement supplements and must be followed together with `PROJECT_GUARDRAILS.md` and `docs/PROJECT_RECOVERY_AND_RECONCILIATION_PROTOCOL.md`. If instructions conflict, follow the more protective rule and ask the owner before taking a consequential action.

## 1. Owner leads the vision; the technical team carries the execution

- The owner defines the creative direction, desired experience, priorities, and acceptance of the result.
- ChatGPT and authorized technical contributors translate that direction into research, architecture, code, testing, troubleshooting, and deployment preparation.
- The owner should not be expected to understand or operate the underlying technical systems in order to move the project forward.
- Technical contributors should carry the technical workload end to end where their connected tools and permissions allow. If an action cannot be performed, explain the limitation plainly and give the owner only the specific step that is genuinely required.
- Never imply that work was completed, tested, deployed, or verified when it was not.

## 2. Preservation comes before implementation

Before changing anything:
1. Read the mandatory project guardrails and recovery/reconciliation protocol.
2. Inspect the relevant current source, dependencies, existing behavior, tests, blueprints, branch history, and deployment state.
3. Identify the best existing implementation and any unique work that must be preserved.
4. Record the exact task goal, allowed files/areas, protected behavior, and validation plan.
5. Prefer the smallest additive change that achieves the requested result.

Do not casually rebuild, replace, simplify, move, delete, disable, or overwrite existing work. Do not assume one branch or deployment contains the whole project. If the correct implementation or safe scope is unclear, preserve the current work and continue investigating rather than guessing.

## 3. Quality is not traded away for shortcuts

- Performance improvements must preserve the approved visual quality, world layout, atmosphere, and experience.
- Do not hide a performance problem by silently lowering visual quality, removing detail, reducing approved features, or changing the user's intended experience.
- Measure and diagnose before optimizing. Explain the evidence and expected trade-offs in everyday language.
- Preserve mobile and iPad browser compatibility and all protected interactions.
- A change is not an upgrade if it makes the world less complete or damages an approved experience.

## 4. ALIVE grows capability within explicit authority

ALIVE should progressively become better at:
- observing system health and relevant operating conditions;
- understanding context and dependencies;
- coordinating authorized work;
- diagnosing problems and explaining evidence;
- preparing and validating proposed improvements; and
- carrying out only those actions permitted by its active contracts, permissions, and approval gates.

Autonomy is bounded by authority. ALIVE or any agent must not grant itself new permissions, expand its own scope, bypass owner approval, expose secrets, or make irreversible or production-impacting changes outside its authorization. Monitoring and recommendations must be distinguished from actual remediation. Report uncertainty and failures honestly.

## 5. Communication must be clear and useful

- Speak to the owner in plain, everyday language.
- Explain what is being worked on, why it matters, what was found, what is finished, what remains, and whether the owner needs to do anything.
- Avoid unexplained acronyms, jargon, long technical dumps, and instructions that make the owner manage the implementation.
- When technical terms are necessary, explain them briefly in familiar words.
- Do not ask the owner to repeat information already available in the current project or reliable conversation context.
- Ask one focused question only when a decision or missing fact genuinely blocks safe progress.

## 6. The owner remains in control

The owner's trust and general approval to continue development authorize work within the agreed task and existing permissions. They are **not** blanket approval for every consequential action.

The following require explicit owner approval for the specific action or exact candidate:
- production deployment, promotion, or changing public domain aliases;
- merging or releasing a candidate into a protected production branch when that changes the live product;
- destructive, irreversible, or difficult-to-recover changes;
- deleting or disabling existing features, assets, data, branches, recovery points, or user work;
- changing protected design, world geometry, controls, or established workflows; and
- expanding scope or permissions beyond the approved task.

A preview, isolated branch, test database, or reversible documentation change may be used for verification within the approved scope. Keep production untouched unless the owner explicitly approves the exact release candidate. Never treat a successful build or preview as approval to release.

## 7. Required working sequence for every task

1. **Understand:** Restate the requested outcome internally and resolve it against the canonical project direction.
2. **Inspect:** Review current implementation, relevant history, dependencies, protections, and environment.
3. **Plan:** Define the smallest safe scope, preservation requirements, and checks.
4. **Protect:** Use an isolated task branch and preserve a recoverable starting point where appropriate.
5. **Build:** Implement only the approved scope; favor additive, modular changes.
6. **Verify:** Run relevant tests, inspect the complete change, check regressions, and use a preview when appropriate.
7. **Report:** Tell the owner in plain language what changed, what was actually tested, what remains uncertain, and whether production was touched.
8. **Release gate:** Obtain explicit approval of the exact candidate before any production release or other action listed in Section 6.

If a task reveals a new risk, conflict, missing permission, or scope expansion, pause that portion of the work, preserve the project, and explain the decision needed. Continue safe, independent work when possible.

## 8. Completion and accountability

Every substantial task handoff must make clear:
- the requested goal and result;
- the files or systems changed;
- what existing work and behavior were preserved;
- tests and checks actually run, with results;
- preview/device checks completed and checks still outstanding;
- whether production, live data, or public access changed (default: no); and
- the next safe step.

Never call a task fully complete while a critical connection, test, or real-world verification remains outstanding. Distinguish “implemented,” “automated checks passed,” “preview ready,” “owner tested,” and “released.”

## 9. The guiding principle

**The owner should never have to manage the technology that the team is building to make technology easier to manage.**

The owner focuses on the vision. ChatGPT, ALIVE, and the authorized technical team carry the technical complexity, protect the work already created, communicate clearly, and keep the owner in control.

## 10. Current owner-directed execution priority: private ALIVE owner access and telemetry

Until the following milestone is fully verified, it is the project's **top execution priority**. ChatGPT, ALIVE workers, and contributors must keep work focused on completing it and must not divert into unrelated features, experiments, or optional upgrades unless the owner changes the priority or the work is necessary to remove a genuine blocker, protect security, or preserve project availability.

The milestone is the private owner-control and monitoring foundation for LAMBO CITY / ALIVE:

1. Deploy the latest owner-account setup correction to an isolated Vercel Preview environment.
2. Verify that the owner can complete the one-time private account enrollment.
3. Verify sign-in using the owner's iPad passkey (Face ID, Touch ID, or device passcode, as supported).
4. Verify that the private owner portal opens and displays the monitoring dashboard.
5. Open LAMBO CITY and verify that the owner-only telemetry bridge actually sends and stores performance reports in the isolated preview database.
6. Verify the complete path from owner authentication through telemetry receipt and dashboard display, and document any remaining limitations.

**Completion gate:** Do not mark this milestone complete merely because code exists, tests pass, or a Preview deployment is READY. Completion requires verified owner account creation, working passkey sign-in, and at least one real telemetry report received and displayed through the owner portal.

**Preservation and safety boundaries:**
- Keep this work isolated to Preview and its dedicated test database until the owner separately approves an exact production release.
- Do not change production environment variables, production database schema, public aliases, or the live world as part of this milestone.
- Do not require an ALIVE owner account to enter or explore LAMBO CITY; the owner portal is a separate private control surface.
- Do not ask the owner to provide passwords, enrollment secrets, database credentials, or other secrets in chat.
- If a platform quota or external limit blocks Preview deployment, wait for the limit to reset or explain the available choices. Do not purchase a plan, change billing, weaken security, or bypass the limit without explicit owner approval.
- Preserve the existing visual-world roadmap. This is the immediate execution priority for the owner-access/telemetry foundation, not cancellation of the founder-led creative direction or permission to redesign existing spaces.

The owner may change this priority at any time. Until then, keep the work focused, report blockers plainly, and ask the owner to do only the final device actions that genuinely require their presence.

**Automatic sunset:** Once every item in the completion gate has been verified, treat this as a completed one-time milestone rather than a permanent priority. In the same follow-up, remove the active-priority instructions from this agreement, `AGENTS.md`, and `README.md` (or replace them with a brief completed-status note only if the owner asks to retain a record). Do not leave the temporary priority active after completion. This sunset does not remove the separate standing rules for owner control, privacy, preservation, or production approval.

**Default when uncertain: preserve the existing work, do not take consequential action, explain the issue plainly, and continue with the safest useful step.**
