# ALIVE Guest-First Mini-me Preview 1.0

**Status:** Clean current-main Preview candidate; automated checks and owner device acceptance required before merge or release.  
**Date:** 2026-12-31  
**Branch:** `alive/guest-mini-me-current-main-2026-12-31`  
**Verified current-main base:** `6134353c9d0e45ca3820db031a094abda682c310`  
**Owner:** Hero is the owner and final approver.

**Task authorization:** Hero explicitly approved this exact five-file current-main Preview implementation on 2026-12-31. Approval is recorded in the pull request's `Founder authorization` section.

## 1. What this milestone delivers

A visitor can open the existing Citizen Phone, enter **My ALIVE**, create a personal mini-me profile, customize a basic appearance representation, describe who they aspire to become, save that profile in the current browser, and export/import a personal backup.

This is the first guest-first identity experience. It is deliberately local-only: no account is created, no server session is opened, and no personal data is transmitted by this feature.

## 2. Exact changed files

- `input.js` — one additive **MY ALIVE** entry in the existing Citizen Phone, a lazy import on click, and a modal-open guard so keyboard input is not also sent to world movement. Existing phone actions and interaction-manager behavior are retained.
- `aliveWorldCompanion.js` — new profile/mini-me preview panel, editable identity presentation, live portrait preview, local save, and backup controls.
- `alive/identity/guestIdentity.js` — new validated local guest identity storage and portable backup helpers.
- `development/tests/guestIdentity.test.js` — tests for guest creation, normalization, local persistence, backup/restore, invalid data, and storage failures.
- `docs/ALIVE_GUEST_MINI_ME_PREVIEW_1_0.md` — this delivery record.

No other file is authorized in this milestone.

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

### What is functional in this candidate

- Guest identity record generation and validation.
- Local save and restore in the same browser profile.
- Editable appearance and personality choices.
- Live two-dimensional portrait preview.
- Explicit JSON export and validated import.
- No account prompt, network call, database write, or paid AI.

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
- The feature does not send this profile to an account provider, AI provider, or LAMBO CITY API.

## 5. Preservation requirements

The clean integration branch starts directly from current `main` at `6134353c9d0e45ca3820db031a094abda682c310`. Only the five authorized paths are carried forward; no prior branch ancestry or unrelated changes are imported.

Must remain unchanged:
- World geometry, districts, buildings, stores, stage, Jumbotron, marina, and Convention Center.
- HERO and all existing character models.
- Player movement, camera, joystick, keyboard controls, collision, and interaction manager.
- Existing Citizen Phone behavior other than the additive My ALIVE entry.
- Studio, MPC, Beat Lab, recording, mixing, and export workflows.
- Radio, voice, music, and stage audio behavior.
- Production deployment, aliases, database, and environment settings.

## 6. Validation required before acceptance

Automated:
- Node test suite must pass, including the new guest identity tests.
- Change Scope Guard must pass with only the five declared paths.
- World System and interaction-manager checks must pass where available.
- No dependency or production configuration changes.

Manual Preview:
- Open the world on desktop and iPad Safari.
- Open and close the existing Citizen Phone; verify Studio and Meeting actions still work.
- Open My ALIVE; create a mini-me, change every appearance field, and confirm the portrait updates.
- Save, close, reopen, and confirm the profile restores.
- Export a backup; clear the test profile; import the backup and confirm restoration.
- Confirm the app remains local-only and makes no account/API/network request.
- Confirm player model, HERO/NPCs, camera, movement, collision, audio, world layout, and Studio are unchanged.

A passing unit test or READY Preview does not replace the manual checks. Do not claim the full milestone is runtime-accepted until these checks are actually completed.

## Current-main reconciliation (2026-12-31)

This branch is a file-level port of the earlier isolated Preview work in PR #320. PR #320's automated results are historical evidence only and do not count as checks on this current-main branch. This branch intentionally contains only the five declared paths.

## 7. Release boundary

This is a Preview-only application change. It is not merged and is not deployed to production. No account system, database, Vercel settings, secrets, paid AI, autonomous actions, crypto, payments, or Studio workflows are activated or modified.

Any 3D character binding, cloud sync, memory storage, My Data/permissions center, or likeness-generation capability is a separate milestone with its own scope and approval.
