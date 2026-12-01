import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, map, venue, fashion] = await Promise.all([
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../cityMap.js", import.meta.url), "utf8"),
  readFile(new URL("../conferenceCenterDistrict.js", import.meta.url), "utf8"),
  readFile(new URL("../heroFashionExperience.js", import.meta.url), "utf8")
]);

assert.match(main, /heroFashionExperience:\s*undefined/);
assert.match(main, /\["conferenceCenterDistrict",[\s\S]*?\["heroFashionExperience",\s*\(\) => import\("\.\/heroFashionExperience\.js"\),\s*"sceneContext"\]/);
assert.match(map, /centerX:\s*0,[\s\S]*?centerZ:\s*97,[\s\S]*?footprintWidth:\s*66,[\s\S]*?footprintDepth:\s*52/);
assert.match(venue, /arenaExhibitionFeatureStage/);
assert.match(venue, /\[bx,\s*2\.58,\s*bz\s*\+\s*8\]/);
assert.match(fashion, /scene\.getObjectByName\("lamboCityConferenceCenterDistrict"\)/);
assert.match(fashion, /heroFashionExperience/);
assert.match(fashion, /new THREE\.BoxGeometry\(RUNWAY\.width,\s*0\.17,\s*RUNWAY\.length\)/);
assert.match(fashion, /centerZ:\s*96/);
assert.match(fashion, /width:\s*5\.2/);
assert.match(fashion, /length:\s*10/);
assert.match(fashion, /sideOffsets = \[8\.5,\s*12\.5,\s*16\.5\]/);
assert.match(fashion, /rowZ = \[92\.4,\s*94\.8,\s*97\.2,\s*99\.6\]/);
assert.match(fashion, /new THREE\.InstancedMesh/);
assert.match(fashion, /heroFashionAutomotiveSculpture/);
assert.match(fashion, /heroFashionCraftSculpture/);
assert.match(fashion, /heroFashionArtOrbit_/);
assert.doesNotMatch(fashion, /PointLight|SpotLight|DirectionalLight/);
assert.doesNotMatch(fashion, /registerBox|addCollider|addEventListener|player\.position|camera\.position/);
assert.doesNotMatch(fashion, /lamborghini|louis vuitton|takashi murakami/i);

console.log("HERO Fashion Experience integration, placement, preservation, and lightweight-scene checks passed.");
