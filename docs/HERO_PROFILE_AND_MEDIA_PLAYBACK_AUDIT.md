# HERO Profile and Media Playback — Integration Audit

**Status:** Read-only source audit; no runtime source changes made.  
**Related:** `docs/HERO_STORY_BEHIND_THE_HERO_DIRECTION.md`, `docs/HERO_CINEMATIC_STAGE_INTEGRATION_PLAN.md`

## Scope reviewed

Current `main` source files reviewed: `heroCareerCenter.js`, `stageScreenMedia.js`, `stageVideo.js`, `stageAudioZone.js`, `stageMusic.js`, `ambientMusic.js`, `main.js`, `engine.js`, and `input.js`.

## 1. Existing HERO Career Center

- The Career Center is initialized as an existing world system and creates a DOM prompt plus a modal-style overlay.
- Its interaction point is approximately `(22.3, 21.0)`, with a 5.5-unit activation radius.
- It supports both a click prompt and an E-key edge-trigger using the shared input state.
- It currently contains a featured music release and placeholder cards for milestones, achievements, and opportunities. It explicitly avoids inventing milestone figures or royalty amounts.
- It sets `window.__lamboCityHeroCareerInRange` and `window.__lamboCityHeroCareerOpen`; these flags are part of its current interaction behavior and should be preserved or deliberately migrated with compatibility.
- The current panel is a prototype, not a complete press-ready artist profile. The next profile work should extend this existing panel rather than create a second competing Career Center.

## 2. Important interaction overlap to resolve before implementation

The existing Records HQ video station uses an activation radius of 16 units around approximately `(28, 22)`. The Career Center is located inside that broad radius. Both systems listen for E-key interaction through separate code paths.

The Career Center has a much smaller and more specific activation radius, but the current source review does not establish a single shared interaction-arbitration layer that guarantees only one action receives the E press. Therefore, the profile expansion must first resolve priority between:
- Records HQ official YouTube performance station,
- Career Center / HERO profile,
- elevator and merch interactions.

Do not move either interaction point as a shortcut. Prefer an explicit priority/ownership rule that preserves the elevator's documented priority and gives the more specific active interaction ownership over broad proximity prompts. Validate keyboard and iPad E-button behavior.

## 3. Existing media and audio ownership

- `stageScreenMedia.js` creates one muted inline video element and one Three.js VideoTexture for `stageScreenInner`. It currently autoplays one self-hosted Cloudinary video and loops through a playlist when the video ends.
- `stageAudioZone.js` deliberately forces Jumbotron video volume to zero. Keep the Jumbotron visual-only; documentary narration should be a separately controlled audio path with an explicit owner.
- `stageMusic.js` owns the HERO approach/performance track and its playback clock. Do not replace, seek, or repurpose this audio element for documentary narration.
- `ambientMusic.js` owns LAMBO CITY Radio. Documentary entry/exit must pause and restore Radio state without changing the user's chosen track or accidentally starting playback if the user had paused it.
- `stageVideo.js` owns the separate Records HQ YouTube modal. It pauses ambient music and stage audio-zone behavior while open. Do not fold its iframe into the Jumbotron player or alter its official-performance purpose.
- `main.js` loads these as distinct systems; preserve the current module lifecycle and avoid new startup media downloads.

## 4. Required playback state model

Before coding, define explicit states and transitions for:
- `AMBIENT`: current Jumbotron visual loop, no documentary narration.
- `DOCUMENTARY_READY`: selected feature/chapter is known; media has not yet been fetched or decoded.
- `DOCUMENTARY_LOADING`: only the selected media asset is being prepared.
- `DOCUMENTARY_PLAYING`: visual and narration are synchronized; Radio/performance audio cannot overlap.
- `DOCUMENTARY_PAUSED`: playback can resume without restarting the chapter.
- `DOCUMENTARY_EXITING`: stop narration, release media resources, and restore the prior ambient state.
- `FALLBACK`: media failed or autoplay was denied; show a clear retry/close path and keep the world usable.

All audible playback must be user-initiated where required by browser/iOS policy. Preserve whether Radio was already playing or paused before entering documentary mode. Avoid competing ownership of `Audio` elements.

## 5. Profile content structure

Use one authoritative content dataset to feed the in-world profile and the external HERO Media Room. Candidate sections:
- HERO introduction and approved biography.
- Long Beach / LBC roots.
- Television and early career.
- Music and performances.
- I AM H.E.R.O. / community work.
- Entrepreneurship and creative projects.
- LAMBO CITY Records and ALIVE.
- Documentary chapters and approved official links.
- Booking, press, partnerships, and media contact details only when the owner supplies verified destinations.

Do not publish unverified claims as verified achievements. Keep evidence review and contact details separate from visual design.

## 6. Implementation guardrails

- Keep the existing Career Center interaction point and current content working while the new profile is introduced.
- Resolve E-key interaction ownership before adding more profile actions.
- Preserve official Records HQ YouTube playback, Jumbotron ambient visuals, Radio, and HERO's existing stage performance.
- Keep documentary assets lazy-loaded and selected on demand.
- Do not add permanent HUD buttons, new physical stage geometry, new lighting rigs, or changes to camera/movement without a separate review.
- Do not touch Records HQ Floor 2 Studio.
- Do not alter production aliases or deploy from this audit branch.

## 7. Recommended next code task

The smallest safe runtime task is **interaction arbitration only**: establish deterministic ownership for the existing Career Center, Records HQ video station, elevator, and merch interactions without changing their positions or visual presentation. This should be implemented on its own task branch after the project recovery/capability safeguards are satisfied, with regression checks for keyboard E, iPad action button E, overlay close, and all existing HQ interactions.

The subsequent task can expand the Career Center into the HERO profile using the same interaction owner. Documentary playback should follow as a separate task after the stage/audio state model is agreed.

## Disposition

This document records source-level findings and a recommended sequence only. No application source, runtime behavior, media, stage geometry, profile UI, or deployment was changed.
