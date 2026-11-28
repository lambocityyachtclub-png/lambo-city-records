import assert from "node:assert/strict";
import fs from "node:fs";
const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const drummer = read("stageLiveDrummer.js");
const main = read("main.js");
const engine = read("engine.js");

assert.match(drummer, /getPlaybackClock/);
assert.match(drummer, /const PROVISIONAL_BPM = 126/);
assert.match(drummer, /stageKickDrum/);
assert.match(drummer, /stageSnareDrum/);
assert.match(drummer, /stageHiHat/);
assert.match(drummer, /leftArm\\.rotation/);
assert.match(drummer, /rightArm\\.rotation/);

// The world uses staged dynamic imports so core controls can start immediately.
// Verify the drummer remains registered in its original update slot and is
// loaded/initialized in the later stage rather than requiring a static import.
assert.match(main, /stageLiveDrummer: undefined/);
assert.match(main, /\\["stageLiveDrummer", \\(\\) => import\\("\\.\\/stageLiveDrummer\\.js"\\), "sceneContext"\\]/);
assert.match(main, /engine\\.systems\\[name\\] = system/);
assert.match(main, /if \\(initMode === "sceneContext"\\) system\\.init\\(engine\\.scene, engine\\.context\\)/);
assert.match(engine, /this\\.context\\.startupPending/);
assert.match(engine, /if \\(this\\.context\\.startupPending\\?\\.has\\(name\\)\\) continue/);

console.log("Live stage drummer staged-loading integration checks passed.");
