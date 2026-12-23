import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [model, lighting, beams, performance] = await Promise.all([
  readFile(new URL("../hero-model.js", import.meta.url), "utf8"),
  readFile(new URL("../lighting.js", import.meta.url), "utf8"),
  readFile(new URL("../stageSpotlights.js", import.meta.url), "utf8"),
  readFile(new URL("../heroPerformance.js", import.meta.url), "utf8")
]);

assert.match(model, /mat\("#1C2026", 0\.30, 0\.14\)/, "HERO's black leather should retain its identity while showing material highlights");
assert.match(model, /mat\("#3D424A", 0\.26, 0\.18\)/, "Leather lapels need a readable highlight material");
assert.match(lighting, /new THREE\.PointLight\(0xffead2, 9, 105\)/, "Existing central stage key should illuminate HERO");
assert.match(lighting, /new THREE\.PointLight\(0x00d9d1, 5\.5, 82\)/, "Existing left fill should add a cool coastal edge");
assert.match(lighting, /new THREE\.PointLight\(0xff6b5a, 5\.5, 82\)/, "Existing right fill should add a warm coastal edge");
assert.equal((lighting.match(/new THREE\.PointLight\(/g) || []).length, 4, "Do not increase the existing point-light count");
for (const color of ["0x176bff", "0xff6b5a", "0x00d9d1", "0xffd84d"]) {
  assert.ok(beams.includes(color), "Stage beam palette is missing " + color);
}
assert.match(beams, /new THREE\.MeshBasicMaterial/);
assert.match(performance, /collectHeroRig\(hero\)/, "Stage appearance work must preserve HERO's existing performance rig");
assert.match(performance, /animateHeroToSong\(songTime\)/, "Song-synchronized choreography must remain intact");
console.log("HERO coastal stage visibility checks passed.");
