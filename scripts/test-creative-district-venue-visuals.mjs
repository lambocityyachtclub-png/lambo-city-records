import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [marina, details, dock, world] = await Promise.all([
  readFile(new URL("../marina.js", import.meta.url), "utf8"),
  readFile(new URL("../waterfrontStorefrontDetails.js", import.meta.url), "utf8"),
  readFile(new URL("../dockLuxuryOverhaul.js", import.meta.url), "utf8"),
  readFile(new URL("../world.js", import.meta.url), "utf8")
]);

// Arcade identity is applied to the existing Club Vista property only.
assert.match(marina, /x: -20,[\s\S]*?label: "LAMBO CITY ARCADE"/);
assert.match(marina, /new THREE\.BoxGeometry\(10, 8, 12\)/);
assert.match(marina, /s\.x === -20 \? 0x182230/);
assert.match(details, /title: "LAMBO CITY ARCADE"/);
assert.match(details, /CHESS • SOCIAL GAMES • CHALLENGES/);
assert.match(details, /addArcadeChessDisplay/);
assert.match(details, /new THREE\.InstancedMesh\(squareGeometry, squareMaterial, 64\)/);
assert.match(details, /id: "music-store",[\s\S]*?x: -32/);
assert.match(details, /id: "producer-store",[\s\S]*?x: -44/);
assert.match(details, /MUSIC • BEATS • RELEASES/);
assert.match(details, /SOUND KITS • PRESETS/);

// Cinema reuses the first existing estate, with all five original locations intact.
assert.match(dock, /name: "LAMBO CITY CINEMA", color: 0xb78a42, subtitle: "FILM • MUSIC • CULTURE"/);
assert.match(dock, /const zPositions = \[[\s\S]*?-50,[\s\S]*?-35,[\s\S]*?-20,[\s\S]*?-5,[\s\S]*?10/);
assert.match(dock, /group\.position\.set\(\s*x,\s*0,\s*z\s*\)/);
assert.match(dock, /buildCinemaFacadeDressing\(group\)/);
assert.match(dock, /awning-stripe-/);
assert.match(dock, /poster-case-/);
assert.match(dock, /ticket-window-housing/);
assert.match(dock, /emissiveIntensity: 0\.32/);
assert.match(dock, /STAGE_PIER_Z = -74/);
assert.match(dock, /STAGE_PIER_RADIUS = 44/);
assert.match(world, /screen\.position\.set\(0, 12, -83\)/);
assert.match(world, /screenC\.position\.set\(0, 12, -82\.8\)/);

// The new venue dressing adds no lights, collision, or input behavior.
assert.doesNotMatch(dock, /new THREE\.(?:PointLight|SpotLight|DirectionalLight)/);
assert.doesNotMatch(dock, /registerCollider|addCollider|addEventListener|player\.position/);
assert.doesNotMatch(details, /registerCollider|addCollider|addEventListener|player\.position/);

console.log("Creative District venue visuals passed: existing Arcade/Cinema properties and protected world coordinates retained.");
