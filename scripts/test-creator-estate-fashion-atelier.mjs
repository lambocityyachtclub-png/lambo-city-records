import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, estate, collision, atelier] = await Promise.all([
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../dockLuxuryOverhaul.js", import.meta.url), "utf8"),
  readFile(new URL("../collision.js", import.meta.url), "utf8"),
  readFile(new URL("../fashionAtelier.js", import.meta.url), "utf8")
]);

assert.match(main, /fashionAtelier:\s*undefined/);
assert.ok(main.includes('["fashionAtelier", () => import("./fashionAtelier.js"), "sceneContext"]'));
assert.ok(main.indexOf('["fashionAtelier"') > main.indexOf('["dockLuxuryOverhaul"'));

assert.match(estate, /function buildCreatorEstateShell/);
assert.match(estate, /theme\.name === "CREATOR ESTATE"/);
assert.match(estate, /new THREE\.BoxGeometry\(9, 0\.28, 7\)/);
assert.match(estate, /eastHeader\.position\.set\(4\.32, 4\.225, 0\)/);
assert.match(estate, /const zPositions = \[\s*-50,\s*-35,\s*-20,\s*-5,\s*10/s);

assert.match(collision, /creatorEstateEastWallNorth/);
assert.match(collision, /creatorEstateEastWallSouth/);
assert.match(collision, /creatorEstateEastHeader/);
assert.match(collision, /wall\.name === "creatorEstateEastHeader" \? 3\.95 : 0/);
assert.match(collision, /onCreatorEstateWalkway/);
assert.match(collision, /insideCreatorEstate/);
assert.match(collision, /onCreatorEstateWalkway \|\|\s*insideCreatorEstate/);

assert.match(atelier, /ESTATE = \{ x: -16, z: -5 \}/);
assert.match(atelier, /lamboCityCreatorEstateFashionAtelier/);
assert.match(atelier, /atelier active design mannequin/);
assert.match(atelier, /data-a="save"/);
assert.match(atelier, /dataset\.a="load"/);
assert.match(atelier, /data-a="copy"/);
assert.match(atelier, /localStorage\.setItem/);
assert.match(atelier, /touch-action:manipulation/);
assert.match(atelier, /account sync and sharing are not connected/i);
assert.doesNotMatch(atelier, /PointLight|SpotLight|DirectionalLight/);

console.log("Creator Estate Fashion Atelier registration, fixed footprint, doorway collision, pedestrian access, and local design workflow checks passed.");
