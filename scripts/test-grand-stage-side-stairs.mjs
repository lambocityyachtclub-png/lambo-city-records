import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [world, performance] = await Promise.all([
  readFile(new URL("../world.js", import.meta.url), "utf8"),
  readFile(new URL("../heroPerformance.js", import.meta.url), "utf8")
]);

function constant(source, name) {
  const match = source.match(new RegExp(`const ${name}\\s*=\\s*(-?\\d+(?:\\.\\d+)?);`));
  assert.ok(match, `Missing numeric constant: ${name}`);
  return Number(match[1]);
}

test("world side stairs match the current HERO exit controller coordinates", () => {
  assert.equal(constant(world, "stairTopX"), constant(performance, "STAIR_TOP_X"));
  assert.equal(constant(world, "stairBottomX"), constant(performance, "STAIR_BOTTOM_X"));
  assert.equal(constant(world, "stairTopY"), constant(performance, "STAIR_TOP_Y"));
  assert.equal(constant(world, "stairBottomY"), constant(performance, "STAIR_BOTTOM_Y"));
  assert.equal(-74, constant(performance, "STAGE_Z"));
  assert.equal(world.includes('landing.name = `grandStageSideStair_'), true);
  assert.equal(world.includes('tread.name = `grandStageSideStair_'), true);
  assert.equal(world.includes('nosing.name = `grandStageSideStairNosing_'), true);
});

test("side stair geometry includes mirrored sides and reaches the existing stage ground", () => {
  assert.match(world, /\[-1, 1\]\.forEach\(side => \{/);
  assert.equal(constant(world, "stairStepCount"), 5);
  assert.equal(constant(world, "stairDepth"), 6.4);
  assert.match(world, /const stairGroundY = 0\.65;/);
  assert.match(world, /new THREE\.BoxGeometry\(44, 1\.4, 18\)/);
  assert.match(world, /stage\.position\.set\(0, 1\.1, -74\)/);
  assert.match(world, /new THREE\.BoxGeometry\(130, 0\.5, 55\)/);
  assert.match(world, /sg\.position\.set\(0, 0\.4, -72\)/);
});
