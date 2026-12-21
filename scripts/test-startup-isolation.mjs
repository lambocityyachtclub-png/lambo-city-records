import assert from "node:assert/strict";
import fs from "node:fs/promises";
import Engine from "../engine.js";

const originalWindow = globalThis.window;
const originalConsoleError = console.error;
globalThis.window = { location: { search: "" } };
console.error = () => {};

try {
  let healthyUpdates = 0;
  const engine = new Engine();
  engine.registerSystems({
    brokenFeature: {
      update() { throw new Error("intentional test failure"); }
    },
    healthyFeature: {
      update() { healthyUpdates += 1; }
    }
  });

  engine.update(0.016);
  engine.update(0.016);

  assert.equal(healthyUpdates, 2, "a failed feature must not block other systems or later frames");
  assert.ok(engine.failedSystems.has("brokenFeature"), "the failed feature must be isolated");
  assert.equal(engine.context.systemFailures.length, 1, "one failure record should be retained");

  const main = await fs.readFile(new URL("../main.js", import.meta.url), "utf8");
  assert.match(main, /recordStartupFailure\(name, "import", error\)/);
  assert.match(main, /recordStartupFailure\(name, "init", error\)/);
  assert.match(main, /finally\s*\{\s*if \(initMode !== null\) engine\.context\.startupPending\.delete\(name\);/);
  assert.match(main, /__lamboCityStartupStatus\s*=\s*window\.__lamboCityStartupFailures\.length > 0 \? "degraded" : "ready"/);
  assert.match(main, /new Promise\(resolve => setTimeout\(resolve, 0\)\)/, "startup must yield without depending on animation-frame delivery");
  assert.match(main, /__lamboCityStartupProgress/);

  const camera = await fs.readFile(new URL("../camera.js", import.meta.url), "utf8");
  assert.doesNotMatch(camera, /this\._removeOrbitControls/);
  assert.match(camera, /removeOrbitControls = \(\) =>/);
  assert.match(camera, /dispose\(\)/);

  const wardrobe = await fs.readFile(new URL("../characterWardrobeSystem.js", import.meta.url), "utf8");
  assert.match(wardrobe, /function mesh\(THREE, parent,/);
  assert.doesNotMatch(wardrobe, /function mesh\(parent,/);
  assert.match(wardrobe, /mesh\(THREE, identity,/);
  assert.match(wardrobe, /mesh\(THREE, wardrobe,/);
  assert.doesNotMatch(wardrobe, /\bmesh\((?!THREE,\s)/, "every mesh helper call must pass the Three.js namespace explicitly");

  console.log("LAMBO CITY startup isolation checks passed: runtime update errors are contained, staged initialization continues, and camera/wardrobe repairs are present.");
} finally {
  console.error = originalConsoleError;
  if (originalWindow === undefined) delete globalThis.window;
  else globalThis.window = originalWindow;
}
