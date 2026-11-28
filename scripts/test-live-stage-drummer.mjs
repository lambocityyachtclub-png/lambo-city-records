import assert from "node:assert/strict";
import fs from "node:fs";
const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const drummer = read("stageLiveDrummer.js");
const main = read("main.js");
const engine = read("engine.js");

for (const token of [
  "getPlaybackClock",
  "const PROVISIONAL_BPM = 126",
  "stageKickDrum",
  "stageSnareDrum",
  "stageHiHat",
  "leftArm.rotation",
  "rightArm.rotation"
]) assert.ok(drummer.includes(token), "Drummer module must include " + token);

// The world uses staged dynamic imports so core controls can start immediately.
// Verify the drummer remains registered in its original update slot and is
// loaded/initialized in the later stage rather than requiring a static import.
for (const token of [
  "stageLiveDrummer: undefined",
  '["stageLiveDrummer", () => import("./stageLiveDrummer.js"), "sceneContext"]',
  "engine.systems[name] = system",
  'if (initMode === "sceneContext") system.init(engine.scene, engine.context)'
]) assert.ok(main.includes(token), "Staged world startup must include " + token);

assert.ok(engine.includes("this.context.startupPending"));
assert.ok(engine.includes("if (this.context.startupPending?.has(name)) continue"));

console.log("Live stage drummer staged-loading integration checks passed.");
