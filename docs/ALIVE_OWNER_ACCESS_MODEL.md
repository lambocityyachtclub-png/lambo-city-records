# ALIVE Owner Access Model

## Purpose

Owner access exists to protect administrative controls. It must not be a prerequisite for ordinary project development, testing, documentation, or isolated Preview work performed through already-authorized development access.

## Owner experience

- One designated owner identity, restricted to the configured owner email.
- One-time private enrollment to create the account and choose a password.
- Routine sign-in uses email and password.
- Passkeys / Face ID are optional convenience and additional device protection, not a required setup step.
- No daily owner-dashboard visit is required for project work.
- Monitoring should run in the background and surface actionable issues without requiring routine manual checks.

## Security boundaries

- Enrollment is available only on an isolated Vercel Preview deployment, requires a short-lived secret invitation, and closes permanently once an owner record exists in that database.
- Public sign-up is not available. The configured owner email is the only identity permitted to create an owner record.
- Owner-only ALIVE endpoints require a verified owner session.
- Mutating owner requests require same-origin checks.
- Production deployment, public release, spending, secrets changes, and irreversible operations remain separately approval-gated.
- Do not copy Preview credentials into Production or weaken production access controls to simplify Preview testing.

## Delivery sequence

1. Keep the existing auth routing repair and test it on Preview.
2. Simplify the owner portal to password-based email sign-in; make passkeys optional.
3. Verify the account creation, session, sign-in, sign-out, and owner-only API paths against the isolated Preview database.
4. Verify telemetry ingestion and readback.
5. Review recovery behavior (password reset delivery) before asking the owner to enroll.
6. Do not promote or merge to the production branch without explicit approval.

## Non-goals

- Owner enrollment must not gate ordinary development.
- ALIVE must not grant itself new permissions.
- The owner portal is not a daily work console or a prerequisite to use ChatGPT-assisted development.
