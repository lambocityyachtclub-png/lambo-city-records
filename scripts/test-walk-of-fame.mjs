import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL("../" + path, import.meta.url), "utf8");
const [main, walk, marina, hq, collision] = await Promise.all([
  read("main.js"),
  read("walkOfFame.js"),
  read("marina.js"),
  read("recordsHQ.js"),
  read("collision.js")
]);

// The visual module initializes after the existing marina sidewalk is built.
assert.match(main, /\["marina", \(\) => import\("\.\/marina\.js"\)\],\s*\["walkOfFame", \(\) => import\("\.\/walkOfFame\.js"\)\]/);
assert.match(walk, /surfaceY: 0\.702/);
assert.match(marina, /depth: 5/);
assert.match(marina, /position: \[innerSquareSide \? 0 : STREET_X_MID, 0\.55/);

// Two star rows frame a central pedestrian lane; all overlays remain
// inside the existing sidewalk's Z=37..42 and HQ frontage X=19..37.
assert.match(walk, /plaqueRowsZ: \[38\.18, 40\.82\]/);
assert.match(walk, /borderRowsZ: \[37\.28, 41\.35\]/);
assert.match(walk, /xStart: 19\.5/);
assert.match(walk, /xPitch: 2\.4/);
assert.match(walk, /starCount: 8/);
assert.match(walk, /walkOfFameVioletIvoryCheckerInlays/);
assert.match(walk, /0x49305f : 0xe9e2d5/);
assert.match(walk, /walkOfFameBrassStars/);

// The active HQ front facade and floor remain untouched and the visual
// module does not modify player collision, movement, camera, or geometry.
assert.match(hq, /group\.position\.set\(\s*HQ_POSITION\.x,\s*0,\s*HQ_POSITION\.z\s*\)/);
assert.match(collision, /const onStreetWalkway/);
assert.doesNotMatch(walk, /Collision|Player|camera|setPosition|\.position\.set\(\s*28,\s*1\.3/);
console.log("Walk of Fame footprint, curb clearance, startup order, and preservation checks passed.");
