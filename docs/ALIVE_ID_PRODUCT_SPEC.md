# ALIVE ID — Product Direction and Build Contract

Status: Founder-approved for implementation, Preview/development only
Approved: 29 November 2026
Parent foundation: guest-first Companion and optional player account integration

## Product promise

**Enter first. Become someone second.**

A visitor must be able to enter and explore LAMBO CITY immediately. Registration is optional and must never block world entry, Companion creation, or local progress.

ALIVE ID is the permanent identity layer a visitor can claim when they choose. It should feel like claiming a place in the city, not completing a traditional registration form.

## Visitor experience

1. **Instant guest entry**
   - No welcome-page registration wall, email address, password, verification code, or provider account is required to enter the world.
   - Create/use a local guest identity and Companion.
   - Preserve local Companion edits and guest progress if account setup is skipped, cancelled, or unavailable.
   - Explain that guest data is currently tied to the supported browser/device and may not follow the visitor to another device.

2. **Optional identity claim**
   - The Companion panel remains the natural place to choose **Claim your ALIVE ID** / **Connect & sync**.
   - Explain the benefit in plain language: save identity and Companion to an account and restore them on supported devices.
   - Never interrupt exploration with an automatic account prompt.
   - Do not imply that a guest has a cloud-backed account before authentication succeeds.

3. **Passwordless account choices**
   - Preferred: Continue with Apple and Continue with Google, once each provider is configured and tested.
   - Also offer device passkeys / Face ID / Touch ID where supported.
   - When Apple/Google are not configured, make email OTP the immediately visible primary ALIVE ID claim/sign-in path; do not hide it behind an extra fallback button.
   - Email verification must not force passkey enrollment. Offer a device passkey as an optional convenience after the account is connected.
   - Do not introduce password creation.
   - Do not display provider buttons that are not actually configured and functional. A disabled/fake sign-in button is worse than a clear not-yet-available state.

4. **After identity claim**
   - Link the authenticated account to the existing guest Companion without overwriting newer local edits.
   - Restore the cloud identity on a later supported-device sign-in.
   - Keep sign-out safe: local guest data remains available.
   - Make sync status explicit: device-only, syncing, backed up, or needs attention.

## Implementation architecture

- Extend the existing `playerAccounts.js`, `aliveWorldCompanion.js`, Better Auth integration, and current player/identity APIs. Do not create a second account system.
- Keep the current player account database and ALIVE identity database separation.
- Keep owner authentication and player authentication isolated.
- Use Better Auth's supported social sign-in integrations for Apple/Google only after provider configuration and callback/origin checks are in place.
- Use existing passkey support as a passwordless option; do not pretend passkey registration is an unauthenticated account-creation mechanism if the current provider flow requires an existing verified identity.
- Guest identity stays local until a real authenticated session is established.
- No client-side secrets, provider secrets, database credentials, or enrollment tokens.

## Security and release boundaries

- Development bypasses, test identities, and provider stubs must be Preview-only and must not be accepted in production.
- Never weaken production auth, origin checks, same-origin write protections, rate limits, session isolation, ownership checks, or identity privacy rules to make testing easier.
- Keep the existing email OTP implementation available as a fallback until a replacement is verified end-to-end; do not delete the current account data model or auth foundation.
- No production database changes, production environment changes, merge to main, or production deployment without separate explicit approval.
- Do not change world geometry, HERO, stage performance, camera, navigation, music, or player movement as part of ALIVE ID.

## Delivery phases and acceptance criteria

### Phase 1 — Product contract and guest-first UX
- This document is the canonical product contract.
- Guest entry remains immediate and functional.
- Companion UI explains device-only guest saving and offers a clearly optional identity claim.
- Account UI is branded ALIVE ID and explains why a visitor would claim it.
- No inactive Apple/Google controls are presented as working.

### Phase 2 — Passwordless provider integration
- Configure Apple and Google credentials only in Preview first (setup guide: `docs/ALIVE_ID_PROVIDER_SETUP.md`).
- Configure exact callback URLs and allowed origins.
- Implement provider sign-in using the existing Better Auth server/client.
- Map provider identity to the existing player profile without duplicate accounts or accidental account takeover.
- Test new account, returning account, cancellation, provider errors, and account-linking behavior.
- Add automated tests for provider configuration and account/profile mapping.

### Phase 3 — Passkeys and recovery
- Offer passkey enrollment after a secure identity claim where supported.
- Test iPad Safari, desktop Safari/Chrome, and supported mobile devices.
- Keep a safe recovery route for lost devices; never promise that a passkey alone guarantees account recovery.
- Retain email OTP only if configured and end-to-end tested, or choose a separately approved recovery method.

### Phase 4 — End-to-end acceptance
- Verify guest entry with no account or email provider.
- Verify optional Apple/Google sign-in in Preview.
- Verify passkey sign-in and sign-out.
- Verify guest Companion claim, cloud sync, and restore on a second supported device.
- Verify provider cancellation/failure leaves local Companion intact.
- Verify production auth configuration remains unchanged.

## Current status and known constraints

- Existing guest-first Companion and optional email OTP/passkey account foundation are present in the integration branch.
- Conditional Google and Apple provider integration is now implemented in the existing Better Auth player account system. Providers remain hidden until their complete Preview credentials are configured.\n- Apple client-secret JWTs are generated server-side from the Apple private key; the key is never exposed to the browser.\n- Social sign-in now leads to ALIVE username selection and uses the existing player profile/Companion sync path.\n- Current account creation still retains email OTP as an optional fallback; provider credentials and end-to-end provider testing remain outstanding.
- Apple/Google provider credentials and callback configuration have not been verified as available; no credentials have been created or inserted by this change.
- Therefore this document records the approved target; it does not claim Apple/Google sign-in is already operational.
- No email API key reset or new Resend credential is required to continue building the world or guest experience.
