-- ALIVE owner-only performance telemetry.
-- Apply explicitly after reviewing the isolated release; application requests never run migrations.

CREATE TABLE IF NOT EXISTS public.lambo_alive_performance_telemetry (
  id BIGSERIAL PRIMARY KEY,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  metrics JSONB NOT NULL,
  CONSTRAINT lambo_alive_performance_telemetry_metrics_object
    CHECK (jsonb_typeof(metrics) = 'object')
);

CREATE INDEX IF NOT EXISTS lambo_alive_performance_telemetry_received_at
  ON public.lambo_alive_performance_telemetry (received_at DESC);
