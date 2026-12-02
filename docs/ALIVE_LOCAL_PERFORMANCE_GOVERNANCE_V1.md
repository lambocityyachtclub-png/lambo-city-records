# ALIVE — Local Performance Governance V1

**Status:** Preview implementation. Production remains unchanged until release validation.
**Execution model:** Local deterministic analysis; read-only by default.

## What is now embedded

ALIVE registers a Local Performance Advisor inside the existing Development System. It uses the existing canonical `performance-quality` contract and reports its contract version, autonomy boundary, and disabled automatic optimization/deployment permissions.

The advisor has two bounded modes:

1. **Measured evidence analysis** — evaluates FPS, frame time, world-ready time, aggregate resource transfer, draw calls, triangles, textures, and long-task counts against initial thresholds.
2. **Static project audit** — reads only the known LAMBO CITY startup, runway, page entry, and performance-monitor files. It checks staged startup, deferred runway generation, fallback preservation, and runtime telemetry. It reports remote runtime origins and recommendations without returning source contents.

The private ALIVE owner console exposes the static audit through its authenticated, same-origin `performance` action.

## Trust and autonomy boundary

- No external AI provider is needed for the local advisor.
- No network requests are made by the static project audit.
- No source files are changed by an audit.
- No generated code is executed.
- No production deployment is authorized by the advisor.
- Existing owner approval, project contracts, allowlists, and rollback controls remain authoritative.
- ALIVE cannot expand its own permissions or modify its trust roots.

The deterministic advisor is not a substitute for actual device measurements. The browser performance monitor now records aggregate world-ready time, transfer bytes/count, frame pacing, renderer statistics, and long tasks. It does not record resource URLs or user content.

## Runway loading change

Premium runway model generation now waits until the player is within 70 world units of the runway. The existing procedural runway cast remains visible during initial world startup and remains the fallback if premium generation fails. The browser receives a render/input opportunity between generated characters.

This reduces competition with initial world loading; it does not yet remove every remote runtime dependency.

## Independence status

The application remains hosted on the current deployment platform, and the runway preview still references open-source runtime files through public CDN origins. The audit reports these origins explicitly. A later self-hosting milestone should vendor the reviewed open-source runtime, worker files, and required character assets into the LAMBO CITY repository or owned asset origin after license and integrity review.

ALIVE does not claim the project is fully self-hosted yet. The purpose of this first milestone is to make the remaining dependencies visible, measurable, and governable from inside the project.
