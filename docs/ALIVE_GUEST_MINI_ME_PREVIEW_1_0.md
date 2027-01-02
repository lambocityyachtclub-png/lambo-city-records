# ALIVE Guest-First Mini-me Preview 1.0

**Status:** Production-based Preview candidate; automated checks completed, owner device acceptance still required before acceptance or release.  
**Date:** 2027-01-02  
**Branch:** `alive/companion-production-baseline-candidate-2027-01-02`  
**Verified production base:** `fc5f224bc0352568c501e1a4416ba1e8f96d17ab`  
**Pull request:** [PR #331](https://github.com/lambocityyachtclub-png/lambo-city-records/pull/331)  
**Shared reconciliation task:** [Issue #330](https://github.com/lambocityyachtclub-png/lambo-city-records/issues/330)  
**Owner:** Hero is the owner and final approver.

## 1. What this milestone delivers

A visitor can open the existing Citizen Phone, enter **MY ALIVE**, create a personal mini-me profile, customize a basic appearance representation, describe who they aspire to become, save that profile in the current browser, and export/import a personal backup.

This is a guest-first identity experience. It is deliberately local-only: this feature does not create an account, open a server session, or transmit the profile to a remote service.

## 2. Exact changed files

- `input.js` — additive **MY ALIVE** entry in the existing Citizen Phone, lazy import on click, and a modal-open keyboard guard. The production `InteractionManager` import, keyboard E-key activation, mobile E-button activation, and existing phone actions are retained.
- `aliveWorldCompanion.js` — Companion profile panel, editable identity presentation, live portrait preview, local save, and backup controls.
- `alive/identity/guestIdentity.js` — validated local guest identity storage and portable backup helpers.
- `development/tests/guestIdentity.test.js` — tests for guest creation, normalization, local persistence, backup/restore, invalid data, and storage failures.
- `docs/ALIVE_GUEST_MINI_ME_PREVIEW_1_0.md` — this delivery record.

PR #331 changes exactly these five paths relative to its verified production base. No other production files are included in this candidate.

## 3. How the experience works

1. The visitor enters the existing world as before.
2. They open the existing Citizen Phone using the current phone control.
3. They select **MY ALIVE**.
4. The profile panel lets them choose a display name, character style, appearance settings, personality traits, and a short personal vision statement.
5. The portrait preview updates locally as they make selections.
6. Selecting **CREATE MY MINI-ME** saves the profile to browser local storage.
7. The owner may export a JSON backup or import a previously exported backup.

The profile is not tied to a residence, property, Yacht Club membership, or paid account.

## 4. Important boundaries and limitations

### What is implemented in this candidate

- Guest identity record generation and validation.
- Local save and restore in the same browser profile.
- Editable appearance and personality choices.
- Live two-dimensional portrait preview.
- Explicit JSON export and validated import.
- No account prompt, remote profile API, database write, or paid AI integration in this feature.

### What is not yet connected

- The portrait is a **2D profile preview**, not a generated 3D digital human.
- This candidate does not alter the existing playable player model or any HERO/NPC model.
- No host-owned character resolver is wired into current production runtime. The separate PR #312 adapter is not merged and is not invoked here.
- No photo-based likeness capture, voice cloning, face recognition, biometric inference, or likeness licensing is implemented.
- No persistent cloud account, cross-device sync, My Data dashboard, memory archive, friends/following, or intelligent AI conversation is implemented.
- The personal vision text is a profile field in this Preview, not yet the full ALIVE memory-card system.

### Data handling

- The profile is saved in this browser's local storage only; it is not encrypted as a secure vault.
- Anyone with access to the same unlocked browser profile/device may be able to access the local profile. Keep the device and exported backup private.
- Browser data clearing, private browsing, device loss, or storage restrictions can make the local profile unavailable.
- Export a backup to preserve the profile before clearing browser data or changing devices.
- The export contains personal profile details; the owner is responsible for keeping the backup private.
- This feature does not send the profile to an account provider, AI provider, or LAMBO CITY API.

## 5. Production preservation baseline

This candidate was created directly from the verified production commit `fc5f224bc0352568c501e1a4416ba1e8f96d17ab` on `release/interaction-manager-candidate-2026-12-20`. Its candidate branch is five commits ahead and zero commits behind that production SHA.

The Companion implementation was selectively ported from the reviewed PR #321 implementation. The production `input.js` was retained as the integration base; the MY ALIVE entry and modal keyboard guard were added without dropping the existing interaction-manager behavior.

Must remain unchanged outside the five declared paths:
- World geometry, districts, buildings, stores, stage, Jumbotron, marina, and Convention Center.
- HERO and all existing character models.
- Player movement, camera, joystick, keyboard controls, collision, and interaction manager.
- Existing Citizen Phone behavior other than the additive MY ALIVE entry.
- Studio, MPC, Beat Lab, recording, mixing, and export workflows.
- Radio, voice, music, and stage audio behavior.
- Production deployment, aliases, database, and environment settings.

## 6. Validation status and remaining acceptance checks

### Automated checks completed on this candidate

- Development Engine Tests: passed. This workflow runs `node --test development/tests/*.test.js`, which includes `development/tests/guestIdentity.test.js`.
- World System Checks: passed, including world module syntax checks and the protected player-controller movement test.
- The World System workflow's special browser-based interaction-manager acceptance steps were **skipped** because their workflow condition only runs for branch names containing `single-owner-interaction-manager`. They are not counted as passed for PR #331.
- Vercel Preview deployment: Ready.

### Owner hands-on Preview checks still required

- Open the world on desktop and iPad Safari; confirm the full production-based city loads.
- Open and close the existing Citizen Phone; verify Studio and Meeting actions still work.
- Open MY ALIVE; create a mini-me, change every appearance field, and confirm the portrait updates.
- Save, close, reopen, and confirm the profile restores.
- Export a backup; clear the test profile; import the backup and confirm restoration.
- Confirm the app remains local-only and makes no account/API/network request for the profile.
- Confirm player model, HERO/NPCs, camera, movement, collision, audio, world layout, and Studio remain intact.
- Test keyboard E interaction and the mobile E button in the running Preview.

A passing unit test or READY Preview does not replace these manual checks. Do not claim the full milestone is runtime-accepted until they are completed.

## 7. Release boundary

PR #331 remains an open draft Preview candidate. It is not merged and is not deployed to production. No account system, database migration, Vercel settings, secrets, paid AI, autonomous actions, crypto, payments, or Studio workflows are activated or modified.

Any 3D character binding, cloud sync, memory storage, My Data/permissions center, or likeness-generation capability is a separate milestone with its own scope and approval.
