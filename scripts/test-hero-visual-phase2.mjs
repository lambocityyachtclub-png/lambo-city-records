import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const model = await readFile(new URL("../hero-model.js", import.meta.url), "utf8");
const performance = await readFile(new URL("../heroPerformance.js", import.meta.url), "utf8");

assert.match(model, /hero\.name = "HERO_visual"/, "Keep the existing HERO visual root");
for (const pivot of ["torso", "head", "armL", "armR", "forearmL", "forearmR", "thighL", "thighR"]) {
  assert.match(model, new RegExp('name = "' + pivot + '"'), "Preserve performance pivot " + pivot);
}
for (const prop of ["HERO_prop_microphone", "HERO_prop_red_guitar", "HERO_prop_red_skateboard"]) {
  assert.match(model, new RegExp('name = "' + prop + '"'), "Keep prop independent: " + prop);
}
for (const detail of ["black_bandana", "blonde_loc_tip", "leather_lapel", "visible_smile_teeth", "LAMBO_CITY_round_pendant", "lime_skateboard_wheel"]) {
  assert.ok(model.includes(detail), "Locked reference detail missing: " + detail);
}
for (const superseded of ["blue_cap_crown", "white_wayfarer_frame", "black_sunglass_lens", "LAMBO_CITY_shield_pendant", "bowtie_black_knot"]) {
  assert.ok(!model.includes(superseded), "Superseded HERO design remains: " + superseded);
}
assert.match(performance, /collectHeroRig\(hero\)/, "Existing performance controller must still collect the same actor rig");
assert.match(performance, /StageMusic\.playFromStart\(\)/, "Existing performance start remains intact");
console.log("HERO Phase 2 visual identity checks passed.");
