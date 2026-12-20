# HERO Cinematic Stage — Integration Plan

**Status:** Audit-backed proposal; no runtime implementation or geometry changes authorized by this document alone.  
**Related direction:** `docs/HERO_STORY_BEHIND_THE_HERO_DIRECTION.md`  
**Reference:** Founder-supplied concert-stage image showing a central performance screen, flanking portrait screens, coordinated lighting, and a large live audience.

## 1. Verified current implementation

Inspection of `main.js`, `engine.js`, `world.js`, `stageScreenMedia.js`, `stageVideo.js`, and `heroCareerCenter.js` on `main` found:

- `world.js` creates one central screen frame named `stageScreenOuter` and one inner display named `stageScreenInner`. The current stage source does not define the multiple vertical side screens shown in the reference.
- `stageScreenMedia.js` locates `stageScreenInner`, creates one muted inline HTML video element, and applies its `THREE.VideoTexture` to the inner screen material's emissive map. Its current playlist contains one self-hosted Cloudinary video URL.
- `engine.js` initializes `stageScreenMedia` and updates registered systems through the shared engine loop.
- `main.js` loads `stageScreenMedia` as a staged optional module. It separately loads the stage lighting, laser, smoke, crowd-pulse, live-drummer, and fireworks systems.
- `stageVideo.js` is a separate Records HQ YouTube viewer for the official HERO performance. It is not the Jumbotron documentary player and must remain separate.
- `heroCareerCenter.js` is an existing in-world interaction panel, loaded by `main.js`; it is a reasonable starting point for the HERO profile experience, subject to a separate review of its content and interaction behavior.

## 2. Design translation of the supplied reference

The reference's cinematic language should guide the experience:

- A strong central visual carries the primary story beat.
- Secondary visual areas carry complementary portraits, archival footage, performance moments, and contextual details.
- Stage lighting and screen transitions feel coordinated rather than like unrelated media widgets.
- The visual rhythm should make the stage feel like a live production environment.

The current stage has one display surface. The safest first implementation path is to create a multi-panel visual composition **inside the existing screen**, using carefully edited source footage and designed split-screen layouts. This can evoke the reference without changing stage geometry, camera, navigation, or world layout.

Physical side screens would require additive stage geometry and new named meshes. That is a separate design decision and must not be added silently under this plan.

## 3. Proposed playback architecture

1. Preserve the existing ambient Jumbotron video behavior and current HERO performance path.
2. Add a documentary playlist/sequence as a distinct content mode, not as an unconditional replacement for the current playlist.
3. Keep the documentary dormant until explicitly selected or scheduled; do not download or decode documentary media during ordinary world startup.
4. Use user-initiated playback for audible narration/audio, respecting browser and iOS autoplay restrictions. Muted visual playback may remain subject to current browser policy.
5. Keep media loading bounded: load only the selected chapter and its next required asset where feasible; release media resources when leaving the documentary mode.
6. Provide a clean return to the existing ambient Jumbotron content after the film or chapter sequence ends.
7. Keep official YouTube playback at Records HQ independent from the self-hosted Jumbotron documentary.

## 4. Documentary presentation modes

- **Feature presentation:** one edited 3–5 minute main film.
- **Chapter presentation:** six selectable short chapters, approximately 30–60 seconds each.
- **Teaser:** a 15–30 second loop suitable for the Jumbotron between events.
- **Industry introduction:** a 60–90 second version for booking, label, sponsor, television, and media visitors.

The exact durations are editorial targets, not technical constraints.

## 5. HERO profile integration

Extend the existing Career Center only after reviewing its full user flow and any shared HUD/input interactions. The profile should provide biography, mission, career milestones, community work, selected media, and links to the documentary chapters. Avoid creating a second competing HERO panel or adding a permanent HUD control without a dedicated interaction review.

## 6. Performance and compatibility requirements

- Do not fetch or decode the full media library on initial world load.
- Preserve Three.js 0.160.0 and the existing module lifecycle.
- Avoid adding real-time lights or heavy geometry to achieve the cinematic effect.
- Use compressed, appropriately sized media variants and test playback on iPad Safari.
- Respect reduced bandwidth, failed media requests, autoplay rejection, and returning to the prior Jumbotron state.
- Ensure stage audio, ambient music, HERO performance audio, and documentary narration cannot unintentionally overlap.

## 7. Protected boundaries

This proposal does not authorize changes to:
- Stage footprint, stage position, approved world geography, or screen placement.
- HERO's existing performance choreography or music playback.
- Records HQ YouTube performance behavior.
- Player camera, movement, input, collision, or HUD controls.
- Records HQ Floor 2 Studio or its production workflow.
- Production aliases, deployment promotion, or recovery refs.

No existing media, module, branch, or deployment should be deleted or overwritten.

## 8. Next implementation sequence

1. Complete a focused interaction and audio-conflict review of the existing stage systems.
2. Inventory the current media URL, format, duration, dimensions, file size, and rights status.
3. Define a small documentary-mode state machine with explicit enter, play, chapter change, exit, and fallback behavior.
4. Implement on a dedicated task branch, touching only the minimum required stage-media module(s) and tests.
5. Verify existing ambient media and HERO performance are unchanged; test no-media, slow-network, autoplay-denied, and iPad Safari cases.
6. Produce a preview for visual review. Do not deploy to production until the capability/recovery safeguards are satisfied and the owner approves the exact candidate.

## 9. Current disposition

This is an audit-backed integration plan only. No application source, runtime behavior, stage geometry, media assets, or production deployment was changed as part of this audit.
