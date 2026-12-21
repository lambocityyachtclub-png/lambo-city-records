// performanceMonitor.js
// LAMBO CITY — lightweight renderer, startup, and transfer diagnostics.
// Enable the optional overlay with ?perf=1. No default HUD or storage.

let renderer = null;
let overlay = null;
let lastSampleAt = 0;
let frames = 0;
let lastFrameAt = 0;
let smoothedFrameMs = 0;
let snapshot = null;
let startupStartedAt = 0;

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
  // Core-ready means controls plus water, dock, and dock path are ready.
  if (window.__lamboCityDockReadiness?.ready === true && snapshot.coreReadyMs === null) {
    snapshot.coreReadyMs = Math.round(now - startupStartedAt);
  }
  // Full-world-ready is deliberately separate from the playable core.
  if (window.__lamboCityWorldReady === true && snapshot.worldReadyMs === null) {
    snapshot.worldReadyMs = Math.round(now - startupStartedAt);
  }
}

function readPaintMetrics() {
  const paints = performance.getEntriesByType?.("paint") || [];
  const firstContentfulPaint = paints.find(item => item.name === "first-contentful-paint");
  if (firstContentfulPaint && snapshot.firstContentfulPaintMs === null) {
    snapshot.firstContentfulPaintMs = Math.round(firstContentfulPaint.startTime);
  }
}

export default {
  init(renderer_) {
    renderer = renderer_;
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
      longTasks: 0,
      loadMetricsSampledAt: null
    };

    // Navigation timings are relative to the document navigation start.
    const navigation = performance.getEntriesByType?.("navigation")?.[0];
    if (navigation) {
      snapshot.responseStartMs = Math.round(navigation.responseStart || 0);
      snapshot.domInteractiveMs = Math.round(navigation.domInteractive || 0);
      snapshot.domContentLoadedMs = Math.round(navigation.domContentLoadedEventEnd || 0);
      snapshot.loadEventMs = Math.round(navigation.loadEventEnd || 0);
    }

    const readLoadMetrics = () => {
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
          // Zero may mean cache reuse or restricted cross-origin timing; do not
          // misreport it as a fresh network transfer.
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
      } catch {}
    }

    window.__lamboCityPerformance = snapshot;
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
    if (now - (snapshot.loadMetricsSampledAt || 0) >= 2000) this._readLoadMetrics?.();

    if (overlay) {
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
        "LONG TASKS   " + snapshot.longTasks,
        "VIEWPORT     " + snapshot.viewport
      ].join("\n");
    }

    frames = 0;
    lastSampleAt = now;
  }
};
