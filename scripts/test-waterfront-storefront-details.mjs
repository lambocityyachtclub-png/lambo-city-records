import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, engine, marina, details] = await Promise.all([
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../engine.js", import.meta.url), "utf8"),
  readFile(new URL("../marina.js", import.meta.url), "utf8"),
  readFile(new URL("../waterfrontStorefrontDetails.js", import.meta.url), "utf8")
]);

assert.match(main, /\["waterfrontStorefrontDetails",\s*\(\) => import\("\.\/waterfrontStorefrontDetails\.js"\),\s*"sceneContext"\]/);
assert.match(main, /waterfrontStorefrontDetails:\s*undefined/);
assert.match(engine, /this\.systems\.marina\?\.init\?\.\(this\.scene\);[\s\S]*?this\.systems\.waterfrontStorefrontDetails\?\.init\?\.\(this\.scene, this\.context\);/);

for (const [x, label] of [[-20, "LAMBO CITY ARCADE"], [-32, "STORE"], [-44, "STORE"]]) {
  assert.ok(marina.includes("x: " + x));
  assert.ok(marina.includes('label: "' + label + '"'));
}
assert.match(marina, /const STREET_Z = 46/);
assert.match(marina, /this\._buildStores\(scene\)/);
assert.match(details, /const FRONT_Z = 37\.085/);
assert.match(details, /id: "club-vista",[\s\S]*?x: -20[\s\S]*?title: "LAMBO CITY ARCADE"[\s\S]*?CHESS • SOCIAL GAMES • CHALLENGES/);
assert.match(details, /id: "music-store",[\s\S]*?x: -32/);
assert.match(details, /id: "producer-store",[\s\S]*?x: -44/);
assert.match(details, /scene\.getObjectByName\("lcWaterfrontStorefrontDetails"\)/);
assert.match(details, /MUSIC • BEATS • RELEASES/);
assert.match(details, /addArcadeChessDisplay/);
assert.match(details, /static-chess-pieces/);
assert.match(details, /SOUND KITS • PRESETS/);
assert.match(details, /new THREE\.MeshPhysicalMaterial/);
assert.match(details, /clearcoat: 0\.96/);
assert.match(details, /color: 0xb58b52/);
assert.match(details, /canopy-soffit-/);
assert.match(details, /sign-housing-/);
assert.match(details, /Georgia, serif/);
assert.match(details, /makeLeatherPatternTexture/);
assert.match(details, /Original LAMBO CITY atelier checker/i);
assert.match(details, /const checkerSize = 64/);
assert.doesNotMatch(details, /tidal-lattice embossing/);
assert.match(details, /makeRoundedCaseGeometry/);
assert.match(details, /lcHeritageTrunk-/);
assert.match(details, /lcVanityCase-/);
assert.match(details, /wraparound-strap-/);
assert.match(details, /hand-stitching/);
assert.match(details, /corner-guard-/);
assert.match(details, /arched-carry-handle/);
assert.match(details, /atelier-console-front-/);
assert.match(details, /atelier-console-handle-/);
assert.match(details, /clearcoat: 0\.22/);
assert.doesNotMatch(details, /Louis Vuitton|LV monogram|LV pattern/);
assert.doesNotMatch(details, /emissiveIntensity:\s*(?:1\.[0-9]+|[2-9])/);
assert.doesNotMatch(details, /PointLight|SpotLight|DirectionalLight/);
assert.doesNotMatch(details, /player\.position|addEventListener|registerCollider|addCollider/);

await import("./test-creative-district-venue-visuals.mjs");

console.log("Waterfront storefront luxury finish checks passed: original positions, identity, and controls preserved.");
