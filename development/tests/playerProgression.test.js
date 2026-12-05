import assert from "node:assert/strict";
import test from "node:test";
import PlayerProgression from "../../playerProgression.js";

function createWindow() {
  const storage = new Map();
  const events = [];
  return {
    localStorage: {
      getItem(key) { return storage.get(key) ?? null; },
      setItem(key, value) { storage.set(key, value); }
    },
    dispatchEvent(event) {
      events.push(event);
      return true;
    },
    __storage: storage,
    __events: events
  };
}

test("HERO's invitation unlocks when the performance begins and persists", () => {
  const previousWindow = globalThis.window;
  globalThis.window = createWindow();

  try {
    PlayerProgression.init();
    assert.equal(PlayerProgression.getSnapshot().stage, "reach-stage");

    PlayerProgression.update(0, {
      systems: { heroPerformance: { getState: () => "WAITING_FOR_AUDIO" } }
    });
    assert.equal(PlayerProgression.isStudioInvitationUnlocked(), false);

    PlayerProgression.update(0, {
      systems: { heroPerformance: { getState: () => "ENTERING" } }
    });

    assert.equal(PlayerProgression.isStudioInvitationUnlocked(), true);
    assert.equal(PlayerProgression.getSnapshot().stage, "visit-records-hq");
    assert.equal(globalThis.window.__lamboCityStudioInvitationUnlocked, true);
    assert.equal(globalThis.window.__lamboCityProgressionState.heroPerformanceComplete, false);
    assert.ok(globalThis.window.__events.some(event => event.type === "lc-progression-update"));
    assert.ok(globalThis.window.__storage.has("lambocity-player-progression-v1"));

    PlayerProgression.update(0, {
      systems: { heroPerformance: { getState: () => "COMPLETE" } }
    });
    assert.equal(globalThis.window.__lamboCityProgressionState.heroPerformanceComplete, true);

    PlayerProgression.init();
    assert.equal(PlayerProgression.isStudioInvitationUnlocked(), true);
    assert.equal(PlayerProgression.getSnapshot().stage, "visit-records-hq");
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});

test("the first-visit journey unlocks Records HQ, Floor 2, and the Studio in order", () => {
  const previousWindow = globalThis.window;
  globalThis.window = createWindow();

  try {
    PlayerProgression.init();
    const update = position => PlayerProgression.update(0, {
      player: { position },
      systems: { heroPerformance: { getState: () => "PERFORMING" } }
    });

    update({ x: 2.5, y: 1.3, z: 6 });
    assert.equal(PlayerProgression.getSnapshot().stage, "visit-records-hq");

    update({ x: 28, y: 1.3, z: 22 });
    assert.equal(PlayerProgression.getState().recordsHQVisited, true);
    assert.equal(PlayerProgression.getSnapshot().stage, "take-elevator");

    update({ x: 23, y: 12.2, z: 14.15 });
    assert.equal(PlayerProgression.getState().floor2Reached, true);
    assert.equal(PlayerProgression.getSnapshot().stage, "discover-studio");

    globalThis.window.__lamboCityFloor2Discovered = true;
    update({ x: 29.1, y: 12.2, z: 19.85 });
    assert.equal(PlayerProgression.getState().studioDiscovered, true);
    assert.equal(PlayerProgression.getSnapshot().stage, "start-studio-session");

    globalThis.window.__lamboCityFloor2SessionActive = true;
    update({ x: 29.1, y: 12.2, z: 19.85 });
    assert.equal(PlayerProgression.getState().studioSessionStarted, true);
    assert.equal(PlayerProgression.getSnapshot().stage, "create-first-track");
    assert.equal(PlayerProgression.getSnapshot().completed, true);

    const saved = JSON.parse(globalThis.window.__storage.get("lambocity-player-progression-v1"));
    assert.equal(saved.version, 2);
    assert.equal(saved.recordsHQVisited, true);
    assert.equal(saved.floor2Reached, true);
    assert.equal(saved.studioDiscovered, true);
    assert.equal(saved.studioSessionStarted, true);
  } finally {
    if (previousWindow === undefined) delete globalThis.window;
    else globalThis.window = previousWindow;
  }
});

// Regression: persisted state changes must publish even when the HUD milestone is unchanged.
