import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const wardrobe = await readFile(new URL("../characterWardrobeSystem.js", import.meta.url), "utf8");
const npc = await readFile(new URL("../npc.js", import.meta.url), "utf8");
const crowd = await readFile(new URL("../characterSystem.js", import.meta.url), "utf8");
const dockLife = await readFile(new URL("../dockLife.js", import.meta.url), "utf8");
const brief = await readFile(new URL("../docs/LAMBO_CITY_LIVING_FASHION_WORLD_001.md", import.meta.url), "utf8");

for (const style of ["resort", "skate", "street", "tailored"]) {
  assert.match(wardrobe, new RegExp('style: "' + style + '"'), "Missing everyday style: " + style);
}
for (const palette of ["tide", "boardwalk", "sunset", "seaGlass", "golden"]) {
  assert.ok(wardrobe.includes(palette + ":"), "Missing coastal palette: " + palette);
}
assert.match(wardrobe, /THE CITY IS THE RUNWAY/);
assert.match(wardrobe, /identity and clothing are intentionally independent/i);
assert.match(wardrobe, /open-resort-collar/);
assert.match(wardrobe, /original-skatewear-chest-stripe/);
assert.match(wardrobe, /relaxed-hood/);
assert.match(npc, /for \(let i = 0; i < 16; i\+\+\)/, "Existing resident count must remain unchanged");
assert.match(npc, /const x = Math\.cos\(angle\) \* 10/);
assert.match(npc, /const z = -55 - Math\.sin\(angle\) \* 8/);
assert.match(crowd, /collision\?\.isBlocked/);
for (const style of ["resort", "skate", "street", "tailored"]) {
  assert.ok(dockLife.includes('style: "' + style + '"'), "Villa dock visitors are missing the " + style + " style");
}
assert.match(dockLife, /lamboCityDockVisitor_/);
assert.match(dockLife, /THE CITY IS THE RUNWAY/);
assert.match(dockLife, /original-skatewear-stripe/);
assert.match(dockLife, /coastal-open-collar/);
assert.match(brief, /LAMBO CITY is a living fashion show, not a fashion-show venue/);
assert.match(brief, /The villa dock is the signature promenade/);
assert.match(brief, /No production deployment/);
console.log("LAMBO CITY Living Fashion World 001 checks passed.");
