import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [premium, main, workflow, index, docs] = await Promise.all([
  readFile(new URL("../premiumCrowdCharacters.js", import.meta.url), "utf8"),
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../.github/workflows/world-system-checks.yml", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../docs/LAMBO_CITY_REALISTIC_CROWD_CHARACTERS_V1.md", import.meta.url), "utf8")
]);

const names = [...premium.matchAll(/\n    name: "([A-Z]+)",\n    params:/g)].map(match => match[1]);
assert.equal(names.length, 16, "The premium crowd layer must define all 16 existing characters");
assert.equal(new Set(names).size, 16, "Every generated crowd character must have a distinct look identifier");

assert.match(premium, /ara3d@0\.20\.0\/dist\/index\.js/, "Use the same reviewed character runtime as the runway cast");
assert.match(premium, /detail: "medium"/, "Generated models must stay within the reviewed mobile detail tier");
assert.match(premium, /animations: \["idle", "walk"\]/, "Only the required crowd animations should load");
assert.match(premium, /createCharacter\(/, "The layer must generate real rigged humanoid models");
assert.match(premium, /new THREE\.AnimationMixer\(model\)/, "Generated crowd models must use skeletal animation");
assert.match(premium, /character\.clip\("walk"\)/, "Walking must use the generated walk animation");
assert.match(premium, /character\.clip\("idle"\)/, "Standing must use the generated idle animation");
assert.match(premium, /normalizeModel\(model, character\)/, "Generated characters must be normalized to the existing crowd height");
assert.match(premium, /const TARGET_HEIGHT = 2\.88/, "Character scale must match the established crowd footprint");
assert.match(premium, /rig\.mesh\.add\(model\)/, "Generated models must be children of existing NPC roots");
assert.match(premium, /setFallbackVisible\(rig, false\)/, "Original procedural character visuals must remain as hidden fallbacks");
assert.match(premium, /setFallbackVisible\(rig, true\)/, "A failed generated model must restore its original procedural visual");
assert.match(premium, /getObjectByName\?\.\("lamboCityWardrobe"\)/, "The original wardrobe overlay must hide with the fallback rig");
assert.match(premium, /getCharacters\?\.\(\)/, "The premium models must read behavior from the existing character system");
assert.match(premium, /behavior === "walking" \? "walk" : "idle"/, "Existing crowd behavior must drive generated animations");
assert.match(premium, /const LOAD_DISTANCE = 46/, "Character generation must be deferred until the player approaches the stage crowd");
assert.match(premium, /requestAnimationFrame\(\(\) => resolve\(\)\)/, "Generation must yield between characters for iPad Safari");
assert.match(premium, /getStatus\(\)/, "The layer must expose its loading and fallback status");
assert.doesNotMatch(premium, /new THREE\.(PointLight|SpotLight|DirectionalLight)|setInterval\(|setTimeout\(/, "The crowd layer must not add lights or timer-driven background work");
assert.doesNotMatch(premium, /rig\.mesh\.position\.(set|copy)/, "The crowd layer must not change existing NPC root positions");

assert.match(main, /premiumCrowdCharacters:\s*undefined/, "The engine registry must declare the premium crowd system");
assert.match(main, /\["premiumCrowdCharacters",\s*\(\) => import\("\.\/premiumCrowdCharacters\.js"\),\s*"sceneContext"\]/, "The crowd layer must use staged startup");
assert.ok(
  main.indexOf('["characterSystem", () => import("./characterSystem.js")') <
  main.indexOf('["premiumCrowdCharacters", () => import("./premiumCrowdCharacters.js")') &&
  main.indexOf('["premiumCrowdCharacters", () => import("./premiumCrowdCharacters.js")') <
  main.indexOf('["dockLife", () => import("./dockLife.js")'),
  "Premium visuals must initialize after the original character system and before later stage systems"
);

assert.match(index, /"three":"https:\/\/unpkg\.com\/three@0\.160\.0\/build\/three\.module\.js"/, "Ara3D must resolve the existing Three.js 0.160.0 peer dependency");
assert.match(workflow, /premiumCrowdCharacters\.js/, "World checks must syntax-check the premium crowd module");
assert.match(workflow, /test-premium-crowd-characters\.mjs/, "World checks must execute this regression test");
assert.match(workflow, /Test premium realistic crowd character integration/, "The premium crowd suite must be a named CI step");
assert.match(docs, /sixteen existing crowd roots/, "The design note must record the exact preserved character count");
assert.match(docs, /No world coordinates, collision boundaries, camera, player controls, HERO choreography, or Studio files are changed/, "The design note must state the protected boundaries");

console.log("LAMBO CITY premium realistic crowd character integration checks passed.");
