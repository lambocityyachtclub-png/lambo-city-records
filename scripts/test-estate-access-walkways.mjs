import assert from "node:assert/strict";
import Collision from "../collision.js";
import { readFile } from "node:fs/promises";

Collision.init();

// These are the five estate centers in dockLuxuryOverhaul.js.
// Each existing timber approach is centered at x=-8.5 and runs from
// the central dock toward the east side of the estate at x=-16.
const estateZCenters = [-50, -35, -20, -5, 10];

for (const z of estateZCenters) {
  assert.equal(
    Collision.isBlocked(-8.5, z, 0.4, 1.3),
    false,
    `The character must be able to walk along the visible estate approach at z=${z}.`
  );

  assert.equal(
    Collision.isBlocked(-16, z, 0.4, 1.3),
    z === -20 ? false : true,
    z === -20
      ? "The Creator Studio interior must be walkable."
      : "Other estate interiors must remain closed until their own access is approved."
  );
}

// Nearby water remains blocked; the access allowance must stay narrow.
assert.equal(
  Collision.isBlocked(-11.6, -20, 0.4, 1.3),
  false,
  "The timber approach must meet the Creator Studio doorway without a collision gap."
);

assert.equal(
  Collision.isBlocked(-11.6, -22.5, 0.4, 1.3),
  true,
  "The closed wall beside the Creator Studio doorway must block entry."
);

assert.equal(
  Collision.isBlocked(-30, -20, 0.4, 1.3),
  true,
  "The estate access change must not open a shortcut across the water."
);

assert.equal(
  Collision.isBlocked(-8.5, -25, 0.4, 1.3),
  true,
  "The character must not walk between estate approaches over open water."
);

const [creatorStudio, main, dock] = await Promise.all([
  readFile(new URL("../creatorStudio.js", import.meta.url), "utf8"),
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../dockLuxuryOverhaul.js", import.meta.url), "utf8")
]);

assert.ok(creatorStudio.includes('import StudioDAWApp from "./studioDAWApp.js"'),
  "Creator Studio must reuse the existing DAW application.");
assert.ok(creatorStudio.includes('StudioDAWApp.open("edit")'),
  "The Creator Studio workstation must open the shared DAW.");
assert.ok(main.includes('["creatorStudio", () => import("./creatorStudio.js"), "sceneContext"]'),
  "The Creator Studio module must be registered in staged world startup.");
assert.ok(dock.includes('group.name = "lamboCityMusicEstate"'),
  "The Creator Studio candidate must attach to the existing Music Estate.");
assert.ok(dock.includes('createPlaqueTexture("CREATOR STUDIO"'),
  "The exterior doorway must be clearly labeled Creator Studio.");

console.log("Estate paths, Creator Studio doorway, and shared-DAW wiring checks passed.");
