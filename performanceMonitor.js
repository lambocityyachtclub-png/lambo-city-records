// performanceMonitor.js
// LAMBO CITY — lightweight renderer, startup, and transfer diagnostics.
// Enable the optional overlay with ?perf=1. Owner telemetry is separately
// enabled by the authenticated ALIVE server; no credentials enter this module.

let renderer = null;
let overlay = null;
let lastSampleAt = 0;
let frames = 0;
let lastFrameAt = 0;
let smoothedFrameMs = 0;
let snapshot = null;
let startupStartedAt = 0;
let scene = null;
let lastSceneCensusAt = 0;
let unhealthySampleStreak = 0;
let healthySampleStreak = 0;
let lastAlertAt = 0;
let activeHealthAlert = null;
let telemetryEnabled = false;
let telemetryInFlight = false;
let telemetrySessionCheckInFlight = false;
let telemetrySessionCheckTimer = null;
let telemetrySessionCheckFailures = 0;
let nextTelemetryAt = 0;
let telemetryFailures = 0;

function makeOverlay() {
  const element = document.createElement("div");
  element.id = "lambo-city-performance-monitor";
  element.style.cssText = [
    "position:fixed",
    "top:10px",
    "left:10px",
    "z-index:9999",
    "padding:9px 11px",
    "min-width:210px",
    "border:1px solid rgba(216,180,117,.55)",
    "border-radius:8px",
    "background:rgba(5,8,13,.86)",
    "color:#f4e8d2",
    "font:11px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace",
    "white-space:pre",
    "pointer-events:none",
    "backdrop-filter:blur(8px)"
  ].join(";");
  document.body.appendChild(element);
  return element;
}

function readRendererStats() {
  const info = renderer?.info;
  if (!info) return {};
  return {
    drawCalls: info.render?.calls ?? 0,
    triangles: info.render?.triangles ?? 0,
    geometries: info.memory?.geometries ?? 0,
    textures: info.memory?.textures ?? 0,
    programs: info.programs?.length ?? 0
  };
}

function captureReadiness(now) {
  if (!snapshot) return;
  if (window.__lamboCityDockReadiness?.ready === true && snapshot.coreReadyMs === null) {
    snapshot.coreReadyMs = Math.round(now - startupStartedAt);
  }
  if (window.__lamboCityWorldReady === true && snapshot.worldReadyMs === null) {
    snapshot.worldReadyMs = Math.round(now - startupStartedAt);
  }
}

function readSceneCensus() {
  if (!scene) return null;
  const census = {
    objects: 0,
    meshes: 0,
    visibleFlagMeshes: 0,
    drawCallCandidates: 0,
    lights: 0,
    ambientLights: 0,
    directionalLights: 0,
    pointLights: 0,
    spotLights: 0,
    hemisphereLights: 0,
    otherLights: 0
  };
  scene.traverse(object => {
    census.objects += 1;
    if (object.isMesh) {
      census.meshes += 1;
      if (object.visible) {
        census.visibleFlagMeshes += 1;
        census.drawCallCandidates += Math.max(1, object.geometry?.groups?.length || 0);
      }
    }
    if (object.isLight) {
      census.lights += 1;
      if (object.isAmbientLight) census.ambientLights += 1;
      else if (object.isDirectionalLight) census.directionalLights += 1;
      else if (object.isPointLight) census.pointLights += 1;
      else if (object.isSpotLight) census.spotLights += 1;
      else if (object.isHemisphereLight) census.hemisphereLights += 1;
      else census.otherLights += 1;
    }
  });
  return census;
}

export function evaluatePerformanceHealth(metrics) {
  const signals = [];
  if (Number.isFinite(metrics?.fps) && metrics.fps < 20) signals.push("low_fps");
  if (Number.isFinite(metrics?.frameMs) && metrics.frameMs > 50) signals.push("high_frame_time");
  if (Number.isFinite(metrics?.drawCalls) && metrics.drawCalls > 4000) signals.push("high_draw_calls");
  if (Number.isFinite(metrics?.programs) && metrics.programs > 150) signals.push("high_shader_programs");
  return Object.freeze({
    healthy: signals.length === 0,
    severity: signals.length >= 3 ? "critical" : signals.length ? "warning" : "healthy",
    signals: Object.freeze(signals)
  });
}

function readPaintMetrics() {
  const paints = performance.getEntriesByType?.("paint") || [];
  const firstContentfulPaint = paints.find(item => item.name === "first-contentful-paint");
  if (firstContentfulPaint && snapshot.firstContentfulPaintMs === null) {
    snapshot.firstContentfulPaintMs = Math.round(firstContentfulPaint.startTime);
  }
}

function scheduleOwnerTelemetryCheck(delayMs) {
  if (telemetryEnabled || telemetrySessionCheckTimer !== null) return;
  telemetrySessionCheckTimer = window.setTimeout(() => {
    telemetrySessionCheckTimer = null;
    enableOwnerTelemetry();
  }, delayMs);
}

function enableOwnerTelemetry() {
  if (telemetryEnabled || telemetrySessionCheckInFlight || typeof fetch !== "function") return;
  telemetrySessionCheckInFlight = true;
  fetch("/api/alive/telemetry-session", {
    method: "GET",
    credentials: "same-origin",
    cache: "no-store",
    headers: { Accept: "application/json" }
  }).then(async response => {
    if (!response.ok) {
      telemetrySessionCheckFailures += 1;
      const retryMs = Math.min(120000, 15000 * (2 ** Math.min(telemetrySessionCheckFailures - 1, 3)));
      scheduleOwnerTelemetryCheck(retryMs);
      return null;
    }
    return response.json();
  }).then(result => {
    if (result?.enabled === true) {
      telemetrySessionCheckFailures = 0;
      telemetryEnabled = true;
      // Send the first report on the next normal world update. Do not make a
      // newly verified owner wait another full reporting interval.
      nextTelemetryAt = 0;
      window.__lamboCityTelemetry = { status: "owner_session_verified", enabled: true };
    } else {
      // Configuration can be enabled after a world tab has already started.
      window.__lamboCityTelemetry = { status: "telemetry_not_enabled", enabled: false };
      scheduleOwnerTelemetryCheck(60000);
    }
  }).catch(() => {
    telemetrySessionCheckFailures += 1;
    const retryMs = Math.min(120000, 15000 * (2 ** Math.min(telemetrySessionCheckFailures - 1, 3)));
    scheduleOwnerTelemetryCheck(retryMs);
  }).finally(() => {
    telemetrySessionCheckInFlight = false;
  });
}

function sendOwnerTelemetry(now, health) {
  if (!telemetryEnabled || telemetryInFlight || now < nextTelemetryAt || typeof fetch !== "function") return;
  telemetryInFlight = true;
  nextTelemetryAt = now + 30000;

  // A low-frequency census is collected only after the server confirms an
  // authenticated owner session. It never runs in the render hot path.
  snapshot.sceneCensus = readSceneCensus();
  const systemRows = window.__lamboCitySystemPerformance?.systems || [];
  const metrics = {
    fps: snapshot.fps,
    frameMs: snapshot.frameMs,
    drawCalls: snapshot.drawCalls,
    triangles: snapshot.triangles,
    geometries: snapshot.geometries,
    textures: snapshot.textures,
    programs: snapshot.programs,
    pixelRatio: snapshot.pixelRatio,
    graphicsTier: ["low", "medium", "high", "ultra"].includes(snapshot.graphicsTier)
      ? snapshot.graphicsTier : "unknown",
    coreReadyMs: snapshot.coreReadyMs,
    worldReadyMs: snapshot.worldReadyMs,
    firstContentfulPaintMs: snapshot.firstContentfulPaintMs,
    responseStartMs: snapshot.responseStartMs,
    domInteractiveMs: snapshot.domInteractiveMs,
    domContentLoadedMs: snapshot.domContentLoadedMs,
    loadEventMs: snapshot.loadEventMs,
    resourceBytes: snapshot.resourceBytes,
    encodedResourceBytes: snapshot.encodedResourceBytes,
    resourceCount: snapshot.resourceCount,
    networkResourceCount: snapshot.networkResourceCount,
    zeroTransferSizeResourceCount: snapshot.zeroTransferSizeResourceCount,
    longTasks: snapshot.longTasks,
    longTaskStatus: snapshot.longTaskStatus,
    sceneCensus: snapshot.sceneCensus,
    systems: systemRows.slice(0, 5).map(item => ({
      system: item.system,
      totalMs: item.totalMs
    }))
  };

  fetch("/api/alive/telemetry", {
    method: "POST",
    credentials: "same-origin",
    cache: "no-store",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ schemaVersion: 1, metrics, health: {
      status: window.__lamboCityHealth?.status || "degraded",
      severity: health.severity,
      signals: [...health.signals]
    } })
  }).then(response => {
    if (response.status === 401 || response.status === 403) {
      telemetryEnabled = false;
      scheduleOwnerTelemetryCheck(15000);
      return;
    }
    if (response.status === 409) {
      telemetryEnabled = false;
      return;
    }
    if (!response.ok) {
      telemetryFailures += 1;
      nextTelemetryAt = performance.now() + Math.min(300000, 30000 * (2 ** Math.min(telemetryFailures, 3)));
      return;
    }
    telemetryFailures = 0;
  }).catch(() => {
    telemetryFailures += 1;
    nextTelemetryAt = performance.now() + Math.min(300000, 30000 * (2 ** Math.min(telemetryFailures, 3)));
  }).finally(() => {
    telemetryInFlight = false;
  });
}

export default {
  init(renderer_, context = {}) {
    renderer = renderer_;
    scene = context.scene || null;
    lastSampleAt = performance.now();
    lastFrameAt = lastSampleAt;
    startupStartedAt = lastSampleAt;

    const params = new URLSearchParams(window.location.search);
    if (params.get("perf") === "1") overlay = makeOverlay();

    const graphics = window.__lamboCityGraphics || {};
    snapshot = {
      fps: 0,
      frameMs: 0,
      drawCalls: 0,
      triangles: 0,
      geometries: 0,
      textures: 0,
      programs: 0,
      pixelRatio: renderer?.getPixelRatio?.() ?? 1,
      viewport: window.innerWidth + "x" + window.innerHeight,
      deviceMemoryGB: navigator.deviceMemory ?? null,
      hardwareThreads: navigator.hardwareConcurrency ?? null,
      graphicsTier: graphics.tier || "unknown",
      graphicsLabel: graphics.label || "Unspecified",
      coreReadyMs: null,
      worldReadyMs: null,
      firstContentfulPaintMs: null,
      responseStartMs: null,
      domInteractiveMs: null,
      domContentLoadedMs: null,
      loadEventMs: null,
      resourceBytes: 0,
      encodedResourceBytes: 0,
      resourceCount: 0,
      networkResourceCount: 0,
      zeroTransferSizeResourceCount: 0,
      longTasks: null,
      longTaskStatus: typeof PerformanceObserver === "undefined" ? "unsupported" : "pending",
      sceneCensus: null,
      loadMetricsSampledAt: null
    };

    const readLoadMetrics = () => {
      const navigation = performance.getEntriesByType?.("navigation")?.[0];
      if (navigation) {
        const timing = value => Number.isFinite(value) && value > 0 ? Math.round(value) : null;
        snapshot.responseStartMs = timing(navigation.responseStart);
        snapshot.domInteractiveMs = timing(navigation.domInteractive);
        snapshot.domContentLoadedMs = timing(navigation.domContentLoadedEventEnd);
        snapshot.loadEventMs = timing(navigation.loadEventEnd);
      }
      const resources = performance.getEntriesByType?.("resource") || [];
      let networkBytes = 0;
      let encodedBytes = 0;
      let networkCount = 0;
      let zeroTransferCount = 0;

      for (const item of resources) {
        const transferSize = Number(item.transferSize);
        const encodedBodySize = Number(item.encodedBodySize);
        if (Number.isFinite(transferSize) && transferSize > 0) {
          networkBytes += transferSize;
          networkCount += 1;
        } else if (transferSize === 0) {
          zeroTransferCount += 1;
        }
        if (Number.isFinite(encodedBodySize) && encodedBodySize > 0) {
          encodedBytes += encodedBodySize;
        }
      }

      snapshot.resourceCount = resources.length;
      snapshot.resourceBytes = networkBytes;
      snapshot.encodedResourceBytes = encodedBytes;
      snapshot.networkResourceCount = networkCount;
      snapshot.zeroTransferSizeResourceCount = zeroTransferCount;
      snapshot.loadMetricsSampledAt = Math.round(performance.now());
      readPaintMetrics();
      captureReadiness(performance.now());
    };

    readLoadMetrics();
    this._readLoadMetrics = readLoadMetrics;
    if (typeof PerformanceObserver !== "undefined") {
      try {
        this._longTaskObserver = new PerformanceObserver(list => {
          snapshot.longTasks = (snapshot.longTasks || 0) + list.getEntries().length;
        });
        this._longTaskObserver.observe({ type: "longtask", buffered: true });
        snapshot.longTaskStatus = "available";
        snapshot.longTasks = 0;
      } catch {
        snapshot.longTaskStatus = "unavailable";
      }
    }

    window.__lamboCityPerformance = snapshot;
    enableOwnerTelemetry();
    return snapshot;
  },

  update() {
    if (!renderer || !snapshot) return;

    const now = performance.now();
    captureReadiness(now);
    const frameMs = Math.max(0, now - lastFrameAt);
    lastFrameAt = now;
    if (frameMs > 0) {
      smoothedFrameMs = smoothedFrameMs
        ? smoothedFrameMs * 0.88 + frameMs * 0.12
        : frameMs;
    }
    frames++;

    if (now - lastSampleAt < 500) return;

    const elapsed = now - lastSampleAt;
    const stats = readRendererStats();
    snapshot.fps = Math.round((frames * 1000) / elapsed);
    snapshot.frameMs = Number(smoothedFrameMs.toFixed(1));
    snapshot.drawCalls = stats.drawCalls ?? 0;
    snapshot.triangles = stats.triangles ?? 0;
    snapshot.geometries = stats.geometries ?? 0;
    snapshot.textures = stats.textures ?? 0;
    snapshot.programs = stats.programs ?? 0;
    snapshot.pixelRatio = renderer.getPixelRatio();
    snapshot.viewport = window.innerWidth + "x" + window.innerHeight;
    const health = evaluatePerformanceHealth(snapshot);
    unhealthySampleStreak = health.healthy ? 0 : unhealthySampleStreak + 1;
    healthySampleStreak = health.healthy ? healthySampleStreak + 1 : 0;
    if (unhealthySampleStreak >= 3 && (!activeHealthAlert || now - lastAlertAt >= 60000)) {
      activeHealthAlert = {
        status: "attention_required",
        severity: health.severity,
        signals: [...health.signals],
        detectedAt: new Date().toISOString(),
        message: "ALIVE detected sustained performance degradation."
      };
      lastAlertAt = now;
      window.__lamboCityHealthAlert = activeHealthAlert;
      console.warn("[ALIVE HEALTH ALERT]", activeHealthAlert);
    } else if (activeHealthAlert && healthySampleStreak >= 5) {
      activeHealthAlert = null;
      window.__lamboCityHealthAlert = {
        status: "recovered",
        detectedAt: new Date().toISOString(),
        message: "LAMBO CITY performance returned to monitored thresholds."
      };
    }
    window.__lamboCityHealth = {
      status: activeHealthAlert ? "attention_required" : health.healthy ? "healthy" : "degraded",
      severity: health.severity,
      signals: [...health.signals],
      sampledAt: new Date().toISOString()
    };
    if (now - (snapshot.loadMetricsSampledAt || 0) >= 2000) this._readLoadMetrics?.();
    if (overlay && now - lastSceneCensusAt >= 5000) {
      snapshot.sceneCensus = readSceneCensus();
      lastSceneCensusAt = now;
    }

    sendOwnerTelemetry(now, health);

    if (overlay) {
      const topSystems = window.__lamboCitySystemPerformance?.systems || [];
      const systemLines = topSystems.slice(0, 3).map(item =>
        item.system + " " + item.totalMs + " ms"
      );
      const census = snapshot.sceneCensus;
      overlay.textContent = [
        "LAMBO CITY  /  PERF",
        "QUALITY      " + snapshot.graphicsTier.toUpperCase(),
        "FPS          " + snapshot.fps,
        "FRAME        " + snapshot.frameMs + " ms",
        "DRAW CALLS   " + snapshot.drawCalls,
        "TRIANGLES    " + snapshot.triangles.toLocaleString(),
        "GEOMETRIES   " + snapshot.geometries,
        "TEXTURES     " + snapshot.textures,
        "PROGRAMS     " + snapshot.programs,
        "PIXEL RATIO  " + snapshot.pixelRatio,
        "TTFB         " + (snapshot.responseStartMs === null ? "pending" : snapshot.responseStartMs + " ms"),
        "DOM READY    " + (snapshot.domContentLoadedMs === null ? "pending" : snapshot.domContentLoadedMs + " ms"),
        "CORE READY   " + (snapshot.coreReadyMs === null ? "pending" : snapshot.coreReadyMs + " ms"),
        "WORLD READY  " + (snapshot.worldReadyMs === null ? "pending" : snapshot.worldReadyMs + " ms"),
        "FCP          " + (snapshot.firstContentfulPaintMs === null ? "pending" : snapshot.firstContentfulPaintMs + " ms"),
        "NETWORK TX   " + Math.round(snapshot.resourceBytes / 1024) + " KB / " + snapshot.networkResourceCount + " files",
        "RESOURCE     " + Math.round(snapshot.encodedResourceBytes / 1024) + " KB encoded / " + snapshot.resourceCount + " files",
        "ZERO TX SIZE " + snapshot.zeroTransferSizeResourceCount + " (cache/restricted)",
        "LONG TASKS   " + (snapshot.longTaskStatus === "available" ? snapshot.longTasks : snapshot.longTaskStatus),
        "SCENE MESHES " + (census ? census.meshes + " total / " + census.visibleFlagMeshes + " visible flags" : "sampling"),
        "DRAW CAND.   " + (census ? census.drawCallCandidates + " (approx.)" : "sampling"),
        "LIGHTS       " + (census ? census.lights + " total" : "sampling"),
        "LIGHT TYPES  " + (census ? "A" + census.ambientLights + " D" + census.directionalLights + " P" + census.pointLights + " S" + census.spotLights : "sampling"),
        "SYSTEM CPU   " + (systemLines.length ? systemLines.join(" / ") : "sampling"),
        "ALIVE HEALTH " + (window.__lamboCityHealth?.status || "sampling") + (window.__lamboCityHealthAlert?.status === "attention_required" ? " — ALERT" : ""),
        "VIEWPORT     " + snapshot.viewport
      ].join("\n");
    }

    frames = 0;
    lastSampleAt = now;
  }
};
