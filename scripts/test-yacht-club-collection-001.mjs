import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const fallback = await readFile(new URL("../heroFashionRunwayShow.js", import.meta.url), "utf8");
const premium = await readFile(new URL("../premiumFashionCharacters.js", import.meta.url), "utf8");

const looks = ["THE BREAKER", "THE SUNSET CLUB", "THE TIDELINE", "THE GOLDEN HOUR"];
for (const look of looks) {
  assert.ok(fallback.includes(look), "Fallback runway is missing " + look);
  assert.ok(premium.includes(look), "Premium runway is missing " + look);
}
for (const color of ["0x176bff", "0xff6b5a", "0x00b8c8", "0xf2b632", "0xff5e9b"]) {
  assert.ok(fallback.includes(color), "Fallback palette is missing " + color);
}
for (const color of ["#176bff", "#ff6b5a", "#00b8c8", "#f2b632", "#72d6c6"]) {
  assert.ok(premium.includes(color), "Premium palette is missing " + color);
}
assert.match(fallback, /makeCoastalWeaveTexture/);
assert.doesNotMatch(fallback, /makeCheckerTexture/);
assert.match(fallback, /Existing venue geometry, player controls, camera, collisions, and HERO are untouched/);
console.log("Yacht Club Coastal Collection 001 checks passed.");
