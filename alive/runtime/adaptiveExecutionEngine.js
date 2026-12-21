/**
 * ALIVE — Adaptive Execution Engine (spatial awareness milestone).
 *
 * Observes the active world area and produces a deterministic priority plan.
 * This first milestone is intentionally observe-only: it does not pause,
 * unload, throttle, or otherwise change existing world systems.
 *
 * The area bounds below describe existing protected locations. They are
 * runtime decision zones, not geometry or collision definitions.
 */

const ZONES = Object.freeze([
  Object.freeze({
    id: "dock",
    label: "LAMBO CITY Dock",
    priority: 100,
    bounds: Object.freeze({ minX: -9, maxX: 9, minZ: -44, maxZ: 38 }),
    approach: Object.freeze({ minX: -22, maxX: 22, minZ: -58, maxZ: 52 }),
    systems: Object.freeze([
      "dock", "dockPath", "water", "marina", "yacht",
      "dockLife", "npc", "characterSystem", "stageAudioZone"
    ])
  }),
  Object.freeze({
    id: "records-hq",
    label: "LAMBO CITY Records HQ",
    priority: 90,
    bounds: Object.freeze({ minX: 12, maxX: 44, minZ: 4, maxZ: 40 }),
    approach: Object.freeze({ minX: 4, maxX: 52, minZ: -4, maxZ: 48 }),
    systems: Object.freeze([
      "recordsHQ", "recordsHQFoundation", "recordsHQFloor1",
      "elevator", "recordsHQElevator", "heroCareerCenter"
    ])
  }),
  Object.freeze({
    id: "grand-stage",
    label: "Grand Stage",
    priority: 85,
    center: Object.freeze({ x: 0, z: -74 }),
    radius: 30,
    approachRadius: 48,
    systems: Object.freeze([
      "heroPerformance", "stageVideo", "stageScreenMedia",
      "stageMusic", "stageAudioZone", "stageSpotlights",
      "stageLasers", "stageSmoke", "stageCrowdPulse",
      "stageLiveDrummer", "stageFireworks", "characterSystem"
    ])
  })
]);

const BACKGROUND_SYSTEMS = Object.freeze([
  "world", "sky", "lighting", "palms"
]);

function insideBounds(position, bounds) {
  return position.x >= bounds.minX && position.x <= bounds.maxX &&
    position.z >= bounds.minZ && position.z <= bounds.maxZ;
}

function distanceToZone(position, zone) {
  if (zone.center) {
    return Math.hypot(position.x - zone.center.x, position.z - zone.center.z);
  }
  const dx = Math.max(zone.bounds.minX - position.x, 0, position.x - zone.bounds.maxX);
  const dz = Math.max(zone.bounds.minZ - position.z, 0, position.z - zone.bounds.maxZ);
  return Math.hypot(dx, dz);
}

function activeZoneAt(position) {
  return ZONES.find(zone =>
    zone.center
      ? distanceToZone(position, zone) <= zone.radius
      : insideBounds(position, zone.bounds)
  ) || null;
}

function approachZoneAt(position, excludeId = null) {
  const matches = ZONES
    .filter(zone => zone.id !== excludeId)
    .map(zone => ({
      zone,
      // Rank eligible approach areas by distance to the actual destination,
      // not distance to the broad approach rectangle.
      distance: distanceToZone(position, zone)
    }))
    .filter(item => item.zone.center
      ? item.distance <= item.zone.approachRadius
      : insideBounds(position, item.zone.approach))
    .sort((a, b) => a.distance - b.distance || b.zone.priority - a.zone.priority);
  return matches[0]?.zone || null;
}

function readDeviceBudget() {
  const memory = typeof navigator !== "undefined" ? Number(navigator.deviceMemory) : 0;
  const threads = typeof navigator !== "undefined" ? Number(navigator.hardwareConcurrency) : 0;
  const graphicsTier = typeof window !== "undefined"
    ? String(window.__lamboCityGraphics?.tier || "unknown").toLowerCase()
    : "unknown";

  const constrained = (memory > 0 && memory <= 4) ||
    (threads > 0 && threads <= 4) ||
    /low|mobile|conserve/.test(graphicsTier);
  const highCapacity = memory >= 8 && threads >= 8 &&
    !/low|mobile|conserve/.test(graphicsTier);

  const tier = constrained ? "constrained" : highCapacity ? "high-capacity" : "balanced";
  return Object.freeze({
    tier,
    deviceMemoryGB: memory || null,
    hardwareThreads: threads || null,
    graphicsTier,
    maxConcurrentPreparations: constrained ? 1 : highCapacity ? 3 : 2,
    preparationBudgetMs: constrained ? 0.5 : highCapacity ? 1.25 : 0.8
  });
}

function freezePlan(plan) {
  plan.activeSystems = Object.freeze([...plan.activeSystems]);
  plan.preparationSystems = Object.freeze([...plan.preparationSystems]);
  plan.nearbyAreas = Object.freeze([...plan.nearbyAreas]);
  plan.priorities = Object.freeze({ ...plan.priorities });
  plan.resourceBudget = Object.freeze({ ...plan.resourceBudget });
  return Object.freeze(plan);
}

export function createAdaptiveExecutionEngine(options = {}) {
  const now = typeof options.now === "function"
    ? options.now
    : () => (typeof performance !== "undefined" ? performance.now() : 0);
  const evaluationIntervalMs = Math.max(50, Number(options.evaluationIntervalMs) || 150);
  let lastEvaluationAt = -Infinity;
  let previousPosition = null;
  let debugOverlay = null;
  let debugOverlayChecked = false;
  let snapshot = freezePlan({
    version: "0.1.0",
    mode: "observe-only",
    activeArea: "unknown",
    activeAreaLabel: "Waiting for player position",
    predictedArea: null,
    activeSystems: [],
    preparationSystems: [],
    nearbyAreas: [],
    priorities: {},
    resourceBudget: readDeviceBudget(),
    playerPosition: null,
    evaluatedAt: null,
    dockReadiness: null
  });

  function update(_delta, context = {}) {
    const position = context.player?.position;
    if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.z)) {
      return snapshot;
    }

    const timestamp = now();
    if (timestamp - lastEvaluationAt < evaluationIntervalMs) return snapshot;
    lastEvaluationAt = timestamp;

    const current = { x: position.x, z: position.z };
    const activeZone = activeZoneAt(current);
    const elapsedSeconds = previousPosition && timestamp > previousPosition.timestamp
      ? Math.min((timestamp - previousPosition.timestamp) / 1000, 0.5)
      : 0;
    let predictedZone = null;

    if (previousPosition && elapsedSeconds >= 0.025) {
      const vx = (current.x - previousPosition.x) / elapsedSeconds;
      const vz = (current.z - previousPosition.z) / elapsedSeconds;
      const speed = Math.hypot(vx, vz);
      if (speed >= 2.5) {
        const lookAhead = Math.min(0.8, 18 / speed);
        const projected = {
          x: current.x + vx * lookAhead,
          z: current.z + vz * lookAhead
        };
        const candidate = activeZoneAt(projected);
        if (candidate && candidate.id !== activeZone?.id) predictedZone = candidate;
      }
    }

    previousPosition = { ...current, timestamp };

    const approachZone = predictedZone || approachZoneAt(current, activeZone?.id);
    const activeSystems = activeZone ? [...activeZone.systems] : [...BACKGROUND_SYSTEMS];
    const preparationSystems = approachZone && approachZone.id !== activeZone?.id
      ? [...approachZone.systems]
      : [];
    const priorities = {};
    for (const name of BACKGROUND_SYSTEMS) priorities[name] = 10;
    for (const zone of ZONES) {
      const isActive = zone.id === activeZone?.id;
      const isPreparing = zone.id === approachZone?.id && !isActive;
      for (const name of zone.systems) {
        priorities[name] = isActive ? 100 : isPreparing ? 55 : Math.max(priorities[name] || 0, 15);
      }
    }

    const nearbyAreas = ZONES
      .map(zone => ({ id: zone.id, distance: Math.round(distanceToZone(current, zone) * 10) / 10 }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2)
      .map(item => item.id);

    snapshot = freezePlan({
      version: "0.1.0",
      mode: "observe-only",
      activeArea: activeZone?.id || "city",
      activeAreaLabel: activeZone?.label || "LAMBO CITY",
      predictedArea: predictedZone?.id || null,
      activeSystems,
      preparationSystems,
      nearbyAreas,
      priorities,
      resourceBudget: readDeviceBudget(),
      playerPosition: Object.freeze({
        x: Math.round(current.x * 100) / 100,
        z: Math.round(current.z * 100) / 100
      }),
      evaluatedAt: timestamp,
      dockReadiness: context.aliveDockReadiness || null
    });

    context.aliveExecutionPlan = snapshot;
    if (typeof window !== "undefined") {
      window.__lamboCityAdaptiveExecution = snapshot;
      if (!debugOverlayChecked) {
        debugOverlayChecked = true;
        if (new URLSearchParams(window.location.search).get("alive") === "1" && document.body) {
          debugOverlay = document.createElement("div");
          debugOverlay.id = "lambo-city-alive-execution";
          debugOverlay.style.cssText = [
            "position:fixed", "top:10px", "right:10px", "z-index:9998",
            "max-width:260px", "padding:10px 12px",
            "border:1px solid rgba(216,180,117,.6)", "border-radius:8px",
            "background:rgba(5,8,13,.88)", "color:#f4e8d2",
            "font:11px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace",
            "white-space:pre-wrap", "pointer-events:none",
            "backdrop-filter:blur(8px)"
          ].join(";");
          document.body.appendChild(debugOverlay);
        }
      }
      if (debugOverlay) {
        debugOverlay.textContent = [
          "ALIVE / ADAPTIVE EXECUTION",
          "AREA       " + snapshot.activeAreaLabel,
          "NEXT       " + (snapshot.predictedArea || "not predicted"),
          "MODE       " + snapshot.mode.toUpperCase(),
          "ACTIVE     " + snapshot.activeSystems.length + " systems",
          "PREPARE    " + snapshot.preparationSystems.length + " systems",
          "DEVICE     " + snapshot.resourceBudget.tier,
          "DOCK CORE  " + (snapshot.dockReadiness?.status || "waiting"),
          "POSITION   " + snapshot.playerPosition.x + ", " + snapshot.playerPosition.z
        ].join("\n");
      }
    }
    return snapshot;
  }

  return Object.freeze({
    update,
    getSnapshot: () => snapshot,
    getZones: () => ZONES
  });
}

export default { createAdaptiveExecutionEngine };
