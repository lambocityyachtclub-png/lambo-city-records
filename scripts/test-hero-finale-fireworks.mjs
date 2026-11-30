import assert from "node:assert/strict";
import fs from "node:fs";
const read = path => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const fireworks = read("stageFireworks.js");
const main = read("main.js");
const engine = read("engine.js");

for (const token of [
  "StageMusic.hasEnded()",
  "PARTICLES_PER_BURST = 48",
  "PointsMaterial",
  "burst.origin[0] + velocity[0] * t",
  "LIFETIME = 2.8",
  "material.dispose"
]) assert.ok(fireworks.includes(token), "Fireworks module must include " + token);

// Fireworks are loaded in the staged world-startup sequence, not statically.
for (const token of [
  "stageFireworks: undefined",
  '["stageFireworks", () => import("./stageFireworks.js"), "sceneContext"]',
  'if (initMode === "sceneContext") system.init(engine.scene, engine.context)'
]) assert.ok(main.includes(token), "Staged world startup must include " + token);

assert.ok(engine.includes("this.context.startupPending"));
console.log("HERO finale fireworks staged-loading checks passed.");
