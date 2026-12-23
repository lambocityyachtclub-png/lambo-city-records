import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [premium, main, html, workflow, docs] = await Promise.all([
  readFile(new URL("../premiumFashionCharacters.js", import.meta.url), "utf8"),
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../.github/workflows/world-system-checks.yml", import.meta.url), "utf8"),
  readFile(new URL("../docs/LAMBO_CITY_PREMIUM_RUNWAY_CHARACTERS_V1.md", import.meta.url), "utf8")
]);

assert.match(premium, /ara3d@0\.20\.0\/dist\/index\.js/, "The character generator must be pinned to a reviewed version");
assert.match(premium, /detail: "medium"/, "Initial character detail must respect the mobile performance budget");
assert.match(premium, /animations: \["idle", "walk"\]/, "Only required runway animations should load");
assert.match(premium, /createCharacter\(/, "Premium rigged human models must be generated through the character runtime");
assert.match(premium, /new THREE\.AnimationMixer\(model\)/, "Premium characters must use real skeletal animation");
assert.match(premium, /character\.clip\("walk"\)/, "Runway walking must use the generated walk clip");
assert.match(premium, /character\.clip\("idle"\)/, "Runway pauses must use the generated idle clip");
assert.match(premium, /_premiumCharacter\?\.update\?\.\(safeDelta\)/, "Face animation and blinking must update with the character");
assert.match(premium, /existingModel\.visible = false/, "Procedural runway models must remain as hidden fallbacks");
assert.match(premium, /keeping the existing cast/, "A failed premium model load must preserve the original runway");
assert.match(premium, /TARGET_HEIGHT \/ height/, "Premium models must match the existing runway model scale");
assert.match(premium, /distance <= 70/, "Premium character generation must wait until the player approaches the runway");
assert.match(premium, /Waiting until the runway is nearby/, "The premium cast must remain deferred during initial world startup");
assert.match(premium, /requestAnimationFrame\(\(\) => resolve\(\)\)/, "Character generation must yield to browser rendering between models");
for (const look of ["THE BREAKER", "THE SUNSET CLUB", "THE TIDELINE", "THE GOLDEN HOUR"]) {
  assert.ok(premium.includes(look), "The premium runway is missing " + look);
}
assert.doesNotMatch(premium, /new THREE\.(PointLight|SpotLight|DirectionalLight)|setInterval\(|setTimeout\(/, "The character layer must not add lights or timer-driven work");

assert.match(main, /\["premiumFashionCharacters",\s*\(\) => import\("\.\/premiumFashionCharacters\.js"\),\s*"sceneContext"\]/, "Premium characters must load after the existing runway system");
assert.ok(main.indexOf('["heroFashionRunwayShow"') < main.indexOf('["premiumFashionCharacters"'), "Runway choreography must initialize before the premium character layer");
assert.match(main, /premiumFashionCharacters:\s*undefined/, "The engine system registry must declare the premium character slot");

assert.match(html, /<script type="importmap">/, "The page must provide the import map required by Ara's Three.js peer dependency");
assert.match(html, /"three":\s*"https:\/\/unpkg\.com\/three@0\.160\.0\/build\/three\.module\.js"/, "The import map must resolve to the exact Three.js version used by the game");

assert.match(workflow, /premiumFashionCharacters\.js/, "World checks must syntax-check the premium character module");
assert.match(workflow, /test-premium-fashion-characters\.mjs/, "World checks must run the premium character regression test");
assert.match(docs, /CC0 MakeHuman/, "The implementation notes must record the source character-data license");
assert.match(docs, /procedural model remains in the scene as a hidden fallback/, "The implementation notes must describe the fallback");
assert.match(docs, /not a claim of photorealistic AAA quality/, "The implementation notes must distinguish integration from verified visual quality");

console.log("LAMBO CITY premium runway character integration checks passed.");
