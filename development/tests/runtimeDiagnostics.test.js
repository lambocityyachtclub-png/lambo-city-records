import test from "node:test";
import assert from "node:assert/strict";
import Engine from "../../engine.js";
import { evaluatePerformanceHealth } from "../../performanceMonitor.js";
import { getAliveDatabaseUrl } from "../../alive/server/ownerAuth.js";
import {
  createPerformanceTelemetryStore,
  sanitizePerformanceTelemetry
} from "../../alive/server/performanceTelemetry.js";

test("per-system timing is published only when explicit performance diagnostics are enabled", () => {
  const originalWindow = globalThis.window;
  try {
    globalThis.window = { location: { search: "?perf=1" } };
    const engine = new Engine();
    engine.systems = {
      sampleSystem: {
        update() {}
      }
    };
    engine.lastSystemPerformancePublishAt = performance.now() - 1100;
    engine.update(1 / 60);
    const result = globalThis.window.__lamboCitySystemPerformance;
    assert.ok(result);
    assert.ok(result.systems.some(item => item.system === "sampleSystem"));
    assert.equal(typeof result.systems[0].totalMs, "number");
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});

test("normal runtime does not create per-system timing records", () => {
  const originalWindow = globalThis.window;
  try {
    globalThis.window = { location: { search: "" } };
    const engine = new Engine();
    engine.systems = { sampleSystem: { update() {} } };
    engine.update(1 / 60);
    assert.equal(engine.performanceDiagnosticsEnabled, false);
    assert.equal(engine.systemPerformance.size, 0);
    assert.equal(globalThis.window.__lamboCitySystemPerformance, undefined);
  } finally {
    if (originalWindow === undefined) delete globalThis.window;
    else globalThis.window = originalWindow;
  }
});

test("ALIVE health evaluator identifies sustained performance risk signals", () => {
  const result = evaluatePerformanceHealth({
    fps: 11, frameMs: 94.6, drawCalls: 5995, programs: 221
  });
  assert.equal(result.healthy, false);
  assert.equal(result.severity, "critical");
  assert.deepEqual([...result.signals], [
    "low_fps", "high_frame_time", "high_draw_calls", "high_shader_programs"
  ]);
});

test("ALIVE health evaluator does not alert on healthy metrics", () => {
  const result = evaluatePerformanceHealth({
    fps: 60, frameMs: 16.7, drawCalls: 1200, programs: 60
  });
  assert.equal(result.healthy, true);
  assert.equal(result.severity, "healthy");
  assert.deepEqual([...result.signals], []);
});

test("telemetry sanitizer keeps only approved performance fields", () => {
  const result = sanitizePerformanceTelemetry({
    schemaVersion: 1,
    metrics: {
      fps: 11,
      frameMs: 91.5,
      drawCalls: 5818,
      programs: 205,
      graphicsTier: "high",
      viewport: "1366x917",
      playerPosition: { x: 1, y: 2, z: 3 },
      ownerEmail: "private@example.com",
      sceneCensus: { meshes: 4200, pointLights: 22, playerName: "private" },
      systems: [{ system: "water", totalMs: 3.2 }]
    },
    health: {
      status: "attention_required",
      severity: "critical",
      signals: ["low_fps", "high_frame_time", "high_draw_calls"]
    },
    cookie: "must-not-be-stored"
  });
  assert.deepEqual(result, {
    fps: 11,
    frameMs: 91.5,
    drawCalls: 5818,
    programs: 205,
    graphicsTier: "high",
    sceneCensus: { meshes: 4200, pointLights: 22 },
    systems: [{ system: "water", totalMs: 3.2 }],
    health: {
      status: "attention_required",
      severity: "critical",
      signals: ["low_fps", "high_frame_time", "high_draw_calls"]
    }
  });
  assert.equal("viewport" in result, false);
  assert.equal("playerPosition" in result, false);
  assert.equal("ownerEmail" in result, false);
});

test("telemetry sanitizer rejects unsupported schema and invalid metrics", () => {
  assert.throws(() => sanitizePerformanceTelemetry({ schemaVersion: 2, metrics: { fps: 30 } }));
  assert.throws(() => sanitizePerformanceTelemetry({ schemaVersion: 1, metrics: { fps: -1 } }));
  assert.throws(() => sanitizePerformanceTelemetry({
    schemaVersion: 1,
    metrics: { systems: [{ system: "bad/name", totalMs: 4 }] }
  }));
});

test("telemetry store writes sanitized metrics and prunes data older than 30 days", async () => {
  const statements = [];
  const now = Date.now();
  const pool = {
    async connect() {
      return {
        async query(sql, values) {
          statements.push({ sql, values });
          if (sql.startsWith("SELECT received_at")) return { rows: [] };
          if (sql.startsWith("INSERT INTO")) {
            return { rows: [{ id: "17", received_at: new Date(now).toISOString() }] };
          }
          return { rows: [] };
        },
        release() {}
      };
    }
  };
  const store = createPerformanceTelemetryStore({ pool, now: () => now });
  const result = await store.record({
    schemaVersion: 1,
    metrics: { fps: 45, drawCalls: 1800, privateText: "discard" }
  });
  assert.equal(result.stored, true);
  assert.ok(statements.some(item => item.sql.startsWith("SELECT pg_advisory_xact_lock")));
  assert.ok(statements.some(item => item.sql.startsWith("INSERT INTO public.lambo_alive_performance_telemetry")));
  assert.ok(statements.some(item => item.sql.startsWith("DELETE FROM public.lambo_alive_performance_telemetry")));
  const insert = statements.find(item => item.sql.startsWith("INSERT INTO"));
  assert.deepEqual(JSON.parse(insert.values[0]), { fps: 45, drawCalls: 1800 });
});

test("telemetry store enforces a database-backed 30-second write interval", async () => {
  const now = Date.now();
  const statements = [];
  const pool = {
    async connect() {
      return {
        async query(sql) {
          statements.push(sql);
          if (sql.startsWith("SELECT received_at")) {
            return { rows: [{ received_at: new Date(now - 10000).toISOString() }] };
          }
          return { rows: [] };
        },
        release() {}
      };
    }
  };
  const store = createPerformanceTelemetryStore({ pool, now: () => now });
  const result = await store.record({ schemaVersion: 1, metrics: { fps: 60 } });
  assert.deepEqual(result, { stored: false, reason: "rate_limited" });
  assert.equal(statements.some(sql => sql.startsWith("INSERT INTO")), false);
});

test("ALIVE database selection prefers the dedicated ALIVE connection", () => {
  assert.equal(getAliveDatabaseUrl({
    ALIVE_DATABASE_URL: "postgres://alive-db",
    DATABASE_URL: "postgres://player-db"
  }), "postgres://alive-db");
});

test("ALIVE database selection keeps compatibility with legacy ALIVE-only previews", () => {
  assert.equal(getAliveDatabaseUrl({ DATABASE_URL: "postgres://legacy-alive-db" }), "postgres://legacy-alive-db");
  assert.throws(() => getAliveDatabaseUrl({}), /ALIVE_DATABASE_URL/);
});
