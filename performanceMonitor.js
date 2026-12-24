// performanceMonitor.js
// LAMBO CITY — lightweight renderer and frame-time diagnostics.
// Enable the optional overlay with ?perf=1. No default HUD or storage.

let renderer = null;
let overlay = null;
let lastSampleAt = 0;
let frames = 0;
let lastFrameAt = 0;
let smoothedFrameMs = 0;
let snapshot = null;

function makeOverlay() {
  const element = document.createElement("div");
  element.id = "lambo-city-performance-monitor";
  element.style.cssText = [
    "position:fixed",
    "top:10px",
    "left:10px",
    "z-index:9999",
    "padding:9px 11px",
    "min-width:190px",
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

export default {
  init(renderer_) {
    renderer = renderer_;
    lastSampleAt = performance.now();
    lastFrameAt = lastSampleAt;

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
      worldReadyMs: null,
      resourceBytes: 0,
      resourceCount: 0,
      longTasks: 0,
      loadMetricsSampledAt: null
    };

    // Aggregate timings only; never retain URLs, query strings, or user content.
    const navigation = performance.getEntriesByType?.("navigation")?.[0];
    if (navigation) {
      snapshot.domContentLoadedMs = Math.round(navigation.domContentLoadedEventEnd || 0);
      snapshot.loadEventMs = Math.round(navigation.loadEventEnd || 0);
    }
    let worldReadyStartedAt = performance.now();
    const readLoadMetrics = () => {
      const resources = performance.getEntriesByType?.("resource") || [];
      snapshot.resourceCount = resources.length;
      snapshot.resourceBytes = resources.reduce((total, item) =>
        total + (Number(item.transferSize) || Number(item.encodedBodySize) || 0), 0);
      snapshot.loadMetricsSampledAt = Math.round(performance.now());
      if (window.__lamboCityWorldReady && snapshot.worldReadyMs === null) {
        snapshot.worldReadyMs = Math.round(performance.now() - worldReadyStartedAt);
      }
    };
    readLoadMetrics();
    this._readLoadMetrics = readLoadMetrics;
    if (typeof PerformanceObserver !== "undefined") {
      try {
        this._longTaskObserver = new PerformanceObserver(list => {
          snapshot.longTasks = (snapshot.longTasks || 0) + list.getEntries().length;
        });
        this._longTaskObserver.observe({ type: "longtask", buffered: true });
      } catch {}
    }

    window.__lamboCityPerformance = snapshot;
    return snapshot;
  },

  update() {
    if (!renderer || !snapshot) return;

    const now = performance.now();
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
    if (now - (snapshot.loadMetricsSampledAt || 0) >= 2000) this._readLoadMetrics?.();

    if (overlay) {
      const elapsedFromNavigation = timestamp =>
        timestamp == null ? "pending" : Math.round(timestamp) + " ms";
      const startup = window.__lamboCityStartupMetrics?.initBySystem || {};
      const slowStartup = Object.entries(startup)
        .sort((a, b) => b[1].ms - a[1].ms)
        .slice(0, 4)
        .map(([name, value]) => name + " " + value.ms + "ms")
        .join(", ") || "pending";
      const hotUpdates = window.__lamboCitySystemPerformance?.hottest || {};
      const hotUpdateText = Object.entries(hotUpdates)
        .slice(0, 4)
        .map(([name, value]) => name + " " + value.averageMs + "ms")
        .join(", ") || "pending";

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
        "CORE READY   " + elapsedFromNavigation(window.__lamboCityCoreReadyAt),
        "FIRST RENDER " + elapsedFromNavigation(window.__lamboCityFirstRenderAt),
        "FIRST MOVE   " + elapsedFromNavigation(window.__lamboCityFirstMovementAt),
        "BASE WORLD   " + elapsedFromNavigation(window.__lamboCityBaseWorldReadyAt),
        "WORLD READY  " + (snapshot.worldReadyMs === null ? "pending" : snapshot.worldReadyMs + " ms"),
        "SLOW STARTUP " + slowStartup,
        "HOT UPDATES  " + hotUpdateText,
        "TRANSFER     " + Math.round(snapshot.resourceBytes / 1024) + " KB / " + snapshot.resourceCount + " files",
        "LONG TASKS   " + snapshot.longTasks,
        "VIEWPORT     " + snapshot.viewport
      ].join("\n");
    }

    frames = 0;
    lastSampleAt = now;
  }
};
