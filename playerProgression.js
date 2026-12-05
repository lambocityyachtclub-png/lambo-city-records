const STORAGE_KEY = "lambocity-player-progression-v1";
const ACTIVE_PERFORMANCE_STATES = new Set(["ENTERING", "PERFORMING", "EXITING"]);
const STARTING_PERFORMANCE_STATES = new Set(["WAITING_FOR_AUDIO"]);
const HQ = Object.freeze({ x: 28, z: 22, visitRadius: 18 });
const FLOOR_2_MIN_Y = 10;
const FLOOR_2_MAX_Y = 18;

let progress = {
  version: 2,
  heroPerformanceComplete: false,
  studioInvitationUnlocked: false,
  recordsHQVisited: false,
  floor2Reached: false,
  studioDiscovered: false,
  studioSessionStarted: false
};
let lastPerformanceState = "IDLE";
let lastPublishedSnapshot = "";

function normalizeProgress(value) {
  const complete = value?.heroPerformanceComplete === true;
  const invitation = complete || value?.studioInvitationUnlocked === true;
  const recordsHQVisited = invitation && value?.recordsHQVisited === true;
  const floor2Reached = recordsHQVisited && value?.floor2Reached === true;
  const studioDiscovered = floor2Reached && value?.studioDiscovered === true;
  const studioSessionStarted = studioDiscovered && value?.studioSessionStarted === true;
  return {
    version: 2,
    heroPerformanceComplete: complete,
    studioInvitationUnlocked: invitation,
    recordsHQVisited,
    floor2Reached,
    studioDiscovered,
    studioSessionStarted
  };
}

function loadProgress() {
  try {
    const raw = globalThis.window?.localStorage?.getItem(STORAGE_KEY);
    return raw ? normalizeProgress(JSON.parse(raw)) : normalizeProgress(null);
  } catch {
    return normalizeProgress(null);
  }
}

function saveProgress() {
  try {
    globalThis.window?.localStorage?.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Progress remains available for the current session if storage is blocked.
  }
}

function makeSnapshot() {
  if (!progress.studioInvitationUnlocked) {
    if (ACTIVE_PERFORMANCE_STATES.has(lastPerformanceState)) {
      return Object.freeze({
        version: 2,
        stage: "hero-performance",
        studioInvitationUnlocked: false,
        eyebrow: "LIVE EVENT IN PROGRESS",
        title: "EXPERIENCE HERO'S PERFORMANCE",
        detail: "Your invitation will arrive on your city phone once the performance begins.",
        completed: false
      });
    }

    if (STARTING_PERFORMANCE_STATES.has(lastPerformanceState)) {
      return Object.freeze({
        version: 2,
        stage: "hero-performance",
        studioInvitationUnlocked: false,
        eyebrow: "YOUR FIRST MILESTONE",
        title: "HERO'S PERFORMANCE IS STARTING",
        detail: "Stay near the waterfront stage while the live performance begins.",
        completed: false
      });
    }

    return Object.freeze({
      version: 2,
      stage: "reach-stage",
      studioInvitationUnlocked: false,
      eyebrow: "YOUR FIRST MILESTONE",
      title: "HEAD TO THE MAIN STAGE",
      detail: "Explore the waterfront and walk toward the main stage. HERO's live performance is your first major city milestone.",
      completed: false
    });
  }

  if (!progress.recordsHQVisited) {
    return Object.freeze({
      version: 2,
      stage: "visit-records-hq",
      studioInvitationUnlocked: true,
      eyebrow: "NEW MESSAGE FROM HERO",
      title: "VISIT RECORDS HQ",
      detail: "Follow the waterfront route to LAMBO CITY Records HQ. HERO is waiting to welcome you.",
      completed: false
    });
  }

  if (!progress.floor2Reached) {
    return Object.freeze({
      version: 2,
      stage: "take-elevator",
      studioInvitationUnlocked: true,
      eyebrow: "RECORDS HQ",
      title: "TAKE THE ELEVATOR TO FLOOR 2",
      detail: "Enter the HQ and take the elevator to Floor 2. Your Studio experience is waiting upstairs.",
      completed: false
    });
  }

  if (!progress.studioDiscovered) {
    return Object.freeze({
      version: 2,
      stage: "discover-studio",
      studioInvitationUnlocked: true,
      eyebrow: "FLOOR 2 UNLOCKED",
      title: "DISCOVER YOUR STUDIO",
      detail: "Explore the production room and move to the producer chair to begin your first Studio session.",
      completed: false
    });
  }

  if (!progress.studioSessionStarted) {
    return Object.freeze({
      version: 2,
      stage: "start-studio-session",
      studioInvitationUnlocked: true,
      eyebrow: "YOUR STUDIO",
      title: "TAKE YOUR PLACE AT THE CONSOLE",
      detail: "Settle into the producer cockpit. Your Beat Lab, MPC, instruments, recording, and mix tools share one session.",
      completed: false
    });
  }

  return Object.freeze({
    version: 2,
    stage: "create-first-track",
    studioInvitationUnlocked: true,
    eyebrow: "STUDIO SESSION OPEN",
    title: "CREATE YOUR FIRST TRACK",
    detail: "Start with Beat Lab or MPC, record into the shared session, then arrange, mix, and export your own work.",
    completed: true
  });
}

function dispatch(name, detail) {
  const target = globalThis.window;
  if (!target?.dispatchEvent) return;
  const event = typeof CustomEvent === "function"
    ? new CustomEvent(name, { detail })
    : { type: name, detail };
  target.dispatchEvent(event);
}

function publish(force = false) {
  const snapshot = makeSnapshot();
  const signature = JSON.stringify(snapshot);
  if (!force && signature === lastPublishedSnapshot) return snapshot;

  lastPublishedSnapshot = signature;
  if (globalThis.window) {
    globalThis.window.__lamboCityProgressionSnapshot = snapshot;
    globalThis.window.__lamboCityStudioInvitationUnlocked = progress.studioInvitationUnlocked;
    globalThis.window.__lamboCityProgressionState = Object.freeze({ ...progress });
  }
  dispatch("lc-progression-update", snapshot);
  return snapshot;
}

const PlayerProgression = {
  init() {
    progress = loadProgress();
    lastPerformanceState = "IDLE";
    lastPublishedSnapshot = "";
    publish(true);
  },

  update(_delta, context) {
    const state = context?.systems?.heroPerformance?.getState?.() || "IDLE";
    lastPerformanceState = String(state).toUpperCase();

    const before = JSON.stringify(progress);

    if (ACTIVE_PERFORMANCE_STATES.has(lastPerformanceState)) {
      progress.studioInvitationUnlocked = true;
    }
    if (lastPerformanceState === "COMPLETE") {
      progress.heroPerformanceComplete = true;
      progress.studioInvitationUnlocked = true;
    }

    const playerPosition = context?.player?.position;
    if (progress.studioInvitationUnlocked && playerPosition) {
      if (!progress.recordsHQVisited) {
        const distanceToHQ = Math.hypot(
          Number(playerPosition.x) - HQ.x,
          Number(playerPosition.z) - HQ.z
        );
        if (Number.isFinite(distanceToHQ) && distanceToHQ <= HQ.visitRadius) {
          progress.recordsHQVisited = true;
        }
      }

      if (
        progress.recordsHQVisited &&
        !progress.floor2Reached &&
        Number(playerPosition.y) >= FLOOR_2_MIN_Y &&
        Number(playerPosition.y) < FLOOR_2_MAX_Y
      ) {
        progress.floor2Reached = true;
      }
    }

    if (progress.floor2Reached && globalThis.window?.__lamboCityFloor2Discovered === true) {
      progress.studioDiscovered = true;
    }
    if (progress.studioDiscovered && globalThis.window?.__lamboCityFloor2SessionActive === true) {
      progress.studioSessionStarted = true;
    }

    const progressChanged = JSON.stringify(progress) !== before;
    if (progressChanged) {
      saveProgress();
    }

    // Publish state changes even when the visible HUD milestone is unchanged.
    publish(progressChanged);
  },

  getSnapshot() {
    return makeSnapshot();
  },

  getState() {
    return Object.freeze({ ...progress });
  },

  isStudioInvitationUnlocked() {
    return progress.studioInvitationUnlocked;
  }
};

export default PlayerProgression;
