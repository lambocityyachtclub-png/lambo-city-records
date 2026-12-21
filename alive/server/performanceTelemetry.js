/**
 * ALIVE — owner-only, privacy-minimized performance telemetry storage.
 * Server-side only. Never import this module from browser/world code.
 */

const NUMBER_FIELDS = Object.freeze({
  fps: [0, 1000], frameMs: [0, 10000], drawCalls: [0, 1000000],
  triangles: [0, 100000000], geometries: [0, 1000000], textures: [0, 1000000],
  programs: [0, 100000], pixelRatio: [0.1, 8], coreReadyMs: [0, 3600000],
  worldReadyMs: [0, 3600000], firstContentfulPaintMs: [0, 3600000],
  responseStartMs: [0, 3600000], domInteractiveMs: [0, 3600000],
  domContentLoadedMs: [0, 3600000], loadEventMs: [0, 3600000],
  resourceBytes: [0, 100000000000], encodedResourceBytes: [0, 100000000000],
  resourceCount: [0, 1000000], networkResourceCount: [0, 1000000],
  zeroTransferSizeResourceCount: [0, 1000000], longTasks: [0, 1000000]
});
const CENSUS_FIELDS = Object.freeze([
  "objects", "meshes", "visibleFlagMeshes", "drawCallCandidates", "lights",
  "ambientLights", "directionalLights", "pointLights", "spotLights",
  "hemisphereLights", "otherLights"
]);
const HEALTH_SIGNALS = new Set([
  "low_fps", "high_frame_time", "high_draw_calls", "high_shader_programs"
]);
function boundedInteger(value, maximum) {
  return Number.isInteger(value) && value >= 0 && value <= maximum ? value : null;
}

export function sanitizePerformanceTelemetry(input) {
  if (!input || typeof input !== "object" || Array.isArray(input) || input.schemaVersion !== 1) {
    throw new Error("Telemetry schema version 1 is required.");
  }
  const source = input.metrics;
  if (!source || typeof source !== "object" || Array.isArray(source)) {
    throw new Error("Performance metrics are required.");
  }
  const metrics = {};
  for (const [field, [minimum, maximum]] of Object.entries(NUMBER_FIELDS)) {
    const value = source[field];
    if (value === null || value === undefined) continue;
    if (typeof value !== "number" || !Number.isFinite(value) || value < minimum || value > maximum) {
      throw new Error("Invalid performance metric: " + field + ".");
    }
    metrics[field] = value;
  }
  if (source.graphicsTier !== undefined) {
    if (!["low", "medium", "high", "ultra", "unknown"].includes(source.graphicsTier)) {
      throw new Error("Invalid graphics tier.");
    }
    metrics.graphicsTier = source.graphicsTier;
  }
  if (source.longTaskStatus !== undefined) {
    if (!["available", "unsupported", "pending", "unavailable"].includes(source.longTaskStatus)) {
      throw new Error("Invalid long-task status.");
    }
    metrics.longTaskStatus = source.longTaskStatus;
  }
  if (source.sceneCensus !== undefined && source.sceneCensus !== null) {
    if (typeof source.sceneCensus !== "object" || Array.isArray(source.sceneCensus)) {
      throw new Error("Scene census must be an object.");
    }
    const census = {};
    for (const field of CENSUS_FIELDS) {
      const value = source.sceneCensus[field];
      if (value === undefined || value === null) continue;
      const bounded = boundedInteger(value, 10000000);
      if (bounded === null) throw new Error("Invalid scene census metric: " + field + ".");
      census[field] = bounded;
    }
    metrics.sceneCensus = census;
  }
  if (source.systems !== undefined && source.systems !== null) {
    if (!Array.isArray(source.systems) || source.systems.length > 5) {
      throw new Error("System timing data must contain at most five entries.");
    }
    metrics.systems = source.systems.map(item => {
      if (!item || typeof item !== "object" || Array.isArray(item) ||
          typeof item.system !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(item.system) ||
          !Number.isFinite(item.totalMs) || item.totalMs < 0 || item.totalMs > 60000) {
        throw new Error("Invalid system timing entry.");
      }
      return { system: item.system, totalMs: Number(item.totalMs.toFixed(2)) };
    });
  }
  const health = input.health;
  if (health !== undefined && health !== null) {
    if (typeof health !== "object" || Array.isArray(health) ||
        !["healthy", "degraded", "attention_required"].includes(health.status) ||
        !["healthy", "warning", "critical"].includes(health.severity) ||
        !Array.isArray(health.signals) || health.signals.length > HEALTH_SIGNALS.size ||
        !health.signals.every(signal => HEALTH_SIGNALS.has(signal))) {
      throw new Error("Invalid ALIVE health summary.");
    }
    metrics.health = { status: health.status, severity: health.severity, signals: [...new Set(health.signals)] };
  }
  // Excludes identity, cookies, IP/user-agent, URLs, viewport, exact position, audio, chat, and arbitrary fields.
  return Object.freeze(metrics);
}

export function createPerformanceTelemetryStore(options = {}) {
  const pool = options.pool;
  const clock = options.now || (() => Date.now());
  if (!pool || typeof pool.connect !== "function") {
    throw new Error("A PostgreSQL pool with connect() is required.");
  }
  return Object.freeze({
    async record(input) {
      const metrics = sanitizePerformanceTelemetry(input);
      const client = await pool.connect();
      let transactionOpen = false;
      try {
        await client.query("BEGIN");
        transactionOpen = true;
        await client.query("SELECT pg_advisory_xact_lock($1)", [72194021]);
        const latest = await client.query(
          "SELECT received_at FROM public.lambo_alive_performance_telemetry ORDER BY received_at DESC LIMIT 1"
        );
        const lastReceivedAt = latest.rows?.[0]?.received_at ? new Date(latest.rows[0].received_at).getTime() : 0;
        if (lastReceivedAt && clock() - lastReceivedAt < 30000) {
          await client.query("COMMIT");
          transactionOpen = false;
          return Object.freeze({ stored: false, reason: "rate_limited" });
        }
        const inserted = await client.query(
          "INSERT INTO public.lambo_alive_performance_telemetry (metrics) VALUES ($1::jsonb) RETURNING id, received_at",
          [JSON.stringify(metrics)]
        );
        await client.query(
          "DELETE FROM public.lambo_alive_performance_telemetry WHERE received_at < NOW() - INTERVAL '30 days'"
        );
        await client.query("COMMIT");
        transactionOpen = false;
        return Object.freeze({
          stored: true,
          id: inserted.rows?.[0]?.id ?? null,
          receivedAt: inserted.rows?.[0]?.received_at ?? null
        });
      } catch (error) {
        if (transactionOpen) await client.query("ROLLBACK").catch(() => {});
        throw error;
      } finally {
        client.release();
      }
    },
    async latest(limit = 12) {
      if (typeof pool.query !== "function") throw new Error("A PostgreSQL pool with query() is required for report reads.");
      const safeLimit = Math.min(12, Math.max(1, Number.isInteger(limit) ? limit : 12));
      const [countResult, rowsResult] = await Promise.all([
        pool.query("SELECT COUNT(*)::int AS count FROM public.lambo_alive_performance_telemetry"),
        pool.query(
          "SELECT received_at, metrics FROM public.lambo_alive_performance_telemetry ORDER BY received_at DESC LIMIT $1",
          [safeLimit]
        )
      ]);
      return Object.freeze({
        count: Number(countResult.rows?.[0]?.count || 0),
        reports: (rowsResult.rows || []).map(row => ({
          receivedAt: row.received_at,
          metrics: sanitizePerformanceTelemetry({
            schemaVersion: 1,
            metrics: row.metrics && typeof row.metrics === "object" ? row.metrics : {},
            health: row.metrics && typeof row.metrics === "object" ? row.metrics.health : undefined
          })
        }))
      });
    }
  });
}
