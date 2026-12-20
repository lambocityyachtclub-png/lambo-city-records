// stageVideo.js
// LAMBO CITY Records HQ — official YouTube performance viewer.
//
// IMPORTANT:
// - This system is NO LONGER connected to the Grand Stage.
// - There is NO E prompt at the Grand Stage.
// - The official YouTube performance is available ONLY at Records HQ.
// - Playback is user-initiated.
// - Elevator interaction is completely separate.
//
// INTERACTION RULE:
// If the player is inside the Records HQ elevator zone,
// the elevator owns the E interaction.
// The Music + Video station does NOT respond to E there.

import InteractionManager from "./interactionManager.js";
import AmbientMusic from "./ambientMusic.js";
import StageAudioZone from "./stageAudioZone.js";

// --------------------------------------------------------------
// OFFICIAL PERFORMANCE
// --------------------------------------------------------------

const TRACK = {
  videoId: "9mNaRK-CnQk",
  title: "Let's Rage",
  artist: "HERO",
  label: "Lambo City Records",
};

// --------------------------------------------------------------
// RECORDS HQ
// --------------------------------------------------------------

const HQ_POSITION = {
  x: 28,
  z: 22
};

const ACTIVATION_DISTANCE = 16;

let scene;

let built = false;

let promptEl;
let modalEl;
let modalIframe;

let modalOpen = false;
let inRange = false;

// --------------------------------------------------------------
// ELEVATOR STATE
// --------------------------------------------------------------

function elevatorOwnsInteraction() {
  return (
    window.__lamboCityElevatorInRange === true ||
    window.__lamboCityElevatorOpen === true
  );
}

// Floor 1 is the only location where the HERO music video is available.
// Floors 2 and 3 are well above this height; the margin allows normal
// player bobbing and the small floor-height differences.
function isInsideFloor1(player) {
  return !!(
    player &&
    player.position &&
    Number.isFinite(player.position.y) &&
    Math.abs(player.position.y - 1.3) <= 4
  );
}

// --------------------------------------------------------------
// DOM
// --------------------------------------------------------------

function buildDOM() {

  // ------------------------------------------------------------
  // HQ INTERACTION PROMPT
  // ------------------------------------------------------------

  promptEl =
    document.createElement("div");

  promptEl.style.position = "fixed";
  promptEl.style.bottom = "160px";
  promptEl.style.left = "50%";
  promptEl.style.transform =
    "translateX(-50%)";

  promptEl.style.background =
    "rgba(0,0,0,0.85)";

  promptEl.style.border =
    "1px solid rgba(255,0,170,0.4)";

  promptEl.style.borderRadius =
    "12px";

  promptEl.style.padding =
    "10px 20px";

  promptEl.style.color =
    "white";

  promptEl.style.fontFamily =
    "sans-serif";

  promptEl.style.fontSize =
    "13px";

  promptEl.style.fontWeight =
    "600";

  promptEl.style.textAlign =
    "center";

  promptEl.style.zIndex =
    "250";

  promptEl.style.cursor =
    "pointer";

  promptEl.style.pointerEvents =
    "auto";

  promptEl.style.display =
    "none";

  promptEl.style.boxShadow =
    "0 0 20px rgba(255,0,170,0.25)";

  promptEl.innerHTML =
    `<span style="color:#ff00aa;">[E]</span> ` +
    `Watch ${TRACK.artist} — "${TRACK.title}"`;

  promptEl.addEventListener(
    "click",
    () => InteractionManager.activate("hq-video")
  );

  document.body.appendChild(
    promptEl
  );

  // ------------------------------------------------------------
  // VIDEO MODAL
  // ------------------------------------------------------------

  modalEl =
    document.createElement("div");

  modalEl.style.position = "fixed";
  modalEl.style.top = "0";
  modalEl.style.left = "0";
  modalEl.style.width = "100%";
  modalEl.style.height = "100%";

  modalEl.style.background =
    "rgba(0,0,0,0.88)";

  modalEl.style.zIndex =
    "400";

  modalEl.style.display =
    "none";

  modalEl.style.alignItems =
    "center";

  modalEl.style.justifyContent =
    "center";

  modalEl.style.flexDirection =
    "column";

  modalEl.style.pointerEvents =
    "auto";

  // ------------------------------------------------------------
  // MODAL PANEL
  // ------------------------------------------------------------

  const panel =
    document.createElement("div");

  panel.style.width =
    "min(90vw, 960px)";

  panel.style.maxWidth =
    "960px";

  // ------------------------------------------------------------
  // HEADER
  // ------------------------------------------------------------

  const header =
    document.createElement("div");

  header.style.display =
    "flex";

  header.style.justifyContent =
    "space-between";

  header.style.alignItems =
    "center";

  header.style.marginBottom =
    "10px";

  const titleEl =
    document.createElement("div");

  titleEl.style.color =
    "#fff";

  titleEl.style.fontFamily =
    "sans-serif";

  titleEl.style.fontSize =
    "14px";

  titleEl.style.fontWeight =
    "600";

  titleEl.textContent =
    `${TRACK.artist} — "${TRACK.title}" · ${TRACK.label}`;

  const closeBtn =
    document.createElement("button");

  closeBtn.textContent =
    "✕ CLOSE";

  closeBtn.style.background =
    "linear-gradient(90deg,#9900ff,#ff00aa)";

  closeBtn.style.border =
    "none";

  closeBtn.style.borderRadius =
    "20px";

  closeBtn.style.color =
    "white";

  closeBtn.style.padding =
    "8px 18px";

  closeBtn.style.fontSize =
    "12px";

  closeBtn.style.letterSpacing =
    "1px";

  closeBtn.style.cursor =
    "pointer";

  closeBtn.addEventListener(
    "click",
    closeModal
  );

  header.appendChild(titleEl);
  header.appendChild(closeBtn);

  // ------------------------------------------------------------
  // VIDEO CONTAINER
  // ------------------------------------------------------------

  const videoWrap =
    document.createElement("div");

  videoWrap.style.position =
    "relative";

  videoWrap.style.width =
    "100%";

  videoWrap.style.paddingBottom =
    "56.25%";

  videoWrap.style.background =
    "#000";

  videoWrap.style.borderRadius =
    "8px";

  videoWrap.style.overflow =
    "hidden";

  videoWrap.style.boxShadow =
    "0 0 40px rgba(153,0,255,0.3)";

  // ------------------------------------------------------------
  // YOUTUBE IFRAME
  // ------------------------------------------------------------

  modalIframe =
    document.createElement("iframe");

  modalIframe.style.position =
    "absolute";

  modalIframe.style.top =
    "0";

  modalIframe.style.left =
    "0";

  modalIframe.style.width =
    "100%";

  modalIframe.style.height =
    "100%";

  modalIframe.style.border =
    "0";

  modalIframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; " +
    "gyroscope; picture-in-picture; web-share";

  modalIframe.allowFullscreen =
    true;

  videoWrap.appendChild(
    modalIframe
  );

  panel.appendChild(header);
  panel.appendChild(videoWrap);

  modalEl.appendChild(panel);

  // ------------------------------------------------------------
  // OUTSIDE CLICK
  // ------------------------------------------------------------

  modalEl.addEventListener(
    "click",
    e => {
      if (e.target === modalEl) {
        closeModal();
      }
    }
  );

  document.body.appendChild(
    modalEl
  );

  // ------------------------------------------------------------
  // KEYBOARD CONTROLS
  // ------------------------------------------------------------

  window.addEventListener(
    "keydown",
    e => {

      if (!e.key) return;

      const key =
        e.key.toLowerCase();

      // --------------------------------------------------------
      // E
      // --------------------------------------------------------
      //
      // Elevator gets priority.
      //
      // If the player is standing at the elevator, this system
      // completely ignores E.

      // --------------------------------------------------------
      // ESCAPE
      // --------------------------------------------------------

      if (
        e.key === "Escape" &&
        modalOpen
      ) {
        closeModal();
      }
    }
  );

  built = true;
}

// --------------------------------------------------------------
// OPEN VIDEO
// --------------------------------------------------------------

function openModal() {

  // Never open the video from the elevator interaction zone.
  if (!inRange || elevatorOwnsInteraction() || window.__lamboCityMerchInRange === true || window.__lamboCityHeroCareerInRange === true) {
    return;
  }

  if (!modalEl) return;

  modalOpen = true;

  modalEl.style.display =
    "flex";

  if (promptEl) {
    promptEl.style.display =
      "none";
  }

  modalIframe.src =
    `https://www.youtube.com/embed/${TRACK.videoId}` +
    `?autoplay=1` +
    `&controls=1` +
    `&rel=0` +
    `&modestbranding=1` +
    `&playsinline=1`;

  AmbientMusic.pause();

  StageAudioZone.pause();
}

// --------------------------------------------------------------
// CLOSE VIDEO
// --------------------------------------------------------------

function closeModal() {

  if (!modalEl) return;

  modalOpen = false;

  modalEl.style.display =
    "none";

  modalIframe.src =
    "";

  AmbientMusic.resume();

  StageAudioZone.resume();
}

// --------------------------------------------------------------
// EXPORT
// --------------------------------------------------------------

export default {

  init(scene_) {
    scene = scene_;
    InteractionManager.register("hq-video", {
      priority: 100,
      canActivate: () => inRange && !modalOpen &&
        !elevatorOwnsInteraction() &&
        window.__lamboCityMerchInRange !== true &&
        window.__lamboCityHeroCareerInRange !== true,
      activate: () => { openModal(); return modalOpen; },
      isOpen: () => modalOpen
    });
  },

  update(delta, context) {

    if (!scene) return;

    if (!built) {
      buildDOM();
    }

    // ----------------------------------------------------------
    // PLAYER
    // ----------------------------------------------------------

    const player =
      context.player;

    if (!player) {
      return;
    }

    // ----------------------------------------------------------
    // VIDEO MAY ONLY REMAIN OPEN WHILE THE PLAYER IS ON FLOOR 1.
    // If the player leaves Floor 1, close playback immediately.
    const onFloor1 = isInsideFloor1(player);

    if (modalOpen) {
      if (!onFloor1) closeModal();
      return;
    }

    // ----------------------------------------------------------
    // HQ DISTANCE — FLOOR 1 ONLY
    // ----------------------------------------------------------

    const dx =
      player.position.x -
      HQ_POSITION.x;

    const dz =
      player.position.z -
      HQ_POSITION.z;

    const dist =
      Math.sqrt(
        dx * dx +
        dz * dz
      );

    inRange =
      onFloor1 &&
      dist <= ACTIVATION_DISTANCE;

    // ----------------------------------------------------------
    // ELEVATOR PRIORITY
    // ----------------------------------------------------------
    //
    // The elevator occupies a smaller, more specific interaction
    // zone inside the larger HQ video zone.
    //
    // Therefore the video prompt disappears whenever the
    // elevator owns the interaction.

    const elevatorActive =
      elevatorOwnsInteraction();

    if (promptEl) {
      promptEl.style.display =
        inRange && !elevatorActive && window.__lamboCityMerchInRange !== true && window.__lamboCityHeroCareerInRange !== true
          ? "block"
          : "none";
    }
  },

  setTrack(
    videoId,
    title,
    artist,
    label
  ) {

    TRACK.videoId =
      videoId;

    if (title) {
      TRACK.title =
        title;
    }

    if (artist) {
      TRACK.artist =
        artist;
    }

    if (label) {
      TRACK.label =
        label;
    }

    if (promptEl) {
      promptEl.innerHTML =
        `<span style="color:#ff00aa;">[E]</span> ` +
        `Watch ${TRACK.artist} — "${TRACK.title}"`;
    }
  }
};
