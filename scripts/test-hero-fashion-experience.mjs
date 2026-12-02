// Regression coverage for the contained Yacht Club fashion-show feature.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, map, venue, fashion, runwayShow] = await Promise.all([
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../cityMap.js", import.meta.url), "utf8"),
  readFile(new URL("../conferenceCenterDistrict.js", import.meta.url), "utf8"),
  readFile(new URL("../heroFashionExperience.js", import.meta.url), "utf8"),
  readFile(new URL("../heroFashionRunwayShow.js", import.meta.url), "utf8")
]);

assert.match(main, /heroFashionExperience:\s*undefined/);
assert.match(main, /heroFashionRunwayShow:\s*undefined/);
assert.ok(main.includes('["heroFashionExperience", () => import("./heroFashionExperience.js"), "sceneContext"]'));
assert.ok(main.includes('["heroFashionRunwayShow", () => import("./heroFashionRunwayShow.js"), "sceneContext"]'));
assert.ok(main.indexOf('["heroFashionRunwayShow"') > main.indexOf('["heroFashionExperience"'));
assert.match(map, /centerX:\s*0,[\s\S]*?centerZ:\s*97,[\s\S]*?footprintWidth:\s*66,[\s\S]*?footprintDepth:\s*52/);
assert.match(venue, /arenaExhibitionFeatureStage/);
assert.match(venue, /\[bx,\s*2\.58,\s*bz\s*\+\s*8\]/);
assert.match(fashion, /scene\.getObjectByName\("lamboCityConferenceCenterDistrict"\)/);
assert.match(fashion, /heroFashionExperience/);
assert.match(fashion, /new THREE\.BoxGeometry\(RUNWAY\.width,\s*0\.17,\s*RUNWAY\.length\)/);
assert.match(fashion, /centerZ:\s*96/);
assert.match(fashion, /width:\s*5\.2/);
assert.match(fashion, /length:\s*10/);
assert.match(fashion, /new THREE\.InstancedMesh/);
assert.doesNotMatch(fashion, /PointLight|SpotLight|DirectionalLight/);
assert.doesNotMatch(fashion, /registerBox|addCollider|addEventListener|player\.position|camera\.position/);

for (const look of ["THE MARINA POLO", "THE PEARL CLUB", "THE EMERALD DECK", "THE AFTER HOURS"]) {
  assert.ok(runwayShow.includes(look), "Missing collection look: " + look);
}
assert.match(runwayShow, /heroFashionModel_/);
assert.match(runwayShow, /RUNWAY_START_Z = 91\.65/);
assert.match(runwayShow, /RUNWAY_END_Z = 100\.25/);
assert.match(runwayShow, /new THREE\.CanvasTexture/);
assert.match(runwayShow, /addRunwayFaceDetails/);
assert.match(runwayShow, /addTailoredGarmentDetails/);
assert.match(runwayShow, /hairline/);
assert.match(runwayShow, /front placket, buttons, pocket and hem/);
assert.match(runwayShow, /Four original hair silhouettes/);
assert.match(runwayShow, /makeCoutureFabricTexture/);
assert.match(runwayShow, /coutureLeftLapel/);
assert.match(runwayShow, /coutureRightLapel/);
assert.match(runwayShow, /sheenRoughness/);
assert.match(runwayShow, /intentional editorial portraits/);
assert.match(fashion, /buildRunwayCraftDetails/);
assert.match(fashion, /heroFashionRunwaySatinInset/);
assert.match(fashion, /heroFashionRunwayCheckerCraft/);
assert.match(fashion, /heroFashionVIPVelvetRunner/);
assert.match(fashion, /heroFashionCollectionPlaque/);
assert.match(runwayShow, /pointerdown/);
assert.match(runwayShow, /touchend/);
assert.match(runwayShow, /Bounce_To_The_Oz/);
assert.match(runwayShow, /getShowState\(\)/);
assert.doesNotMatch(runwayShow, /PointLight|SpotLight|DirectionalLight|registerBox|addCollider|camera\.position|player\.position\.set/);

console.log("HERO Fashion Experience and looping Yacht Club runway show integration, preservation, and lightweight-scene checks passed.");
