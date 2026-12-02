import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [npc, characters, main, engine, looks] = await Promise.all([
  readFile(new URL("../npc.js", import.meta.url), "utf8"),
  readFile(new URL("../characterSystem.js", import.meta.url), "utf8"),
  readFile(new URL("../main.js", import.meta.url), "utf8"),
  readFile(new URL("../engine.js", import.meta.url), "utf8"),
  readFile(new URL("../characterWardrobeSystem.js", import.meta.url), "utf8")
]);

const personaIds = [...characters.matchAll(/\{ id: "(crowd-\d{2})"/g)].map(match => match[1]);
const personaNames = [...characters.matchAll(/name: "([A-Za-z]+)", role:/g)].map(match => match[1]);
const roles = [...characters.matchAll(/role: "(dancer|phone|cheerer|spectator)"/g)].map(match => match[1]);

assert.equal(personaIds.length, 16, "The first crowd roster must define all 16 existing stage characters");
assert.equal(new Set(personaIds).size, 16, "Every crowd character must have a stable unique ID");
assert.equal(personaNames.length, 16, "Every crowd character must have a display name");
assert.equal(new Set(personaNames).size, 16, "Every crowd character must have a distinct name");
assert.equal(roles.length, 16, "Every crowd character must have a defined behavior role");
const expectedRoleCounts = { dancer: 5, phone: 4, cheerer: 4, spectator: 3 };
for (const [role, expected] of Object.entries(expectedRoleCounts)) {
  assert.equal(roles.filter(value => value === role).length, expected, "Expected " + expected + " " + role + " personas");
}

assert.match(npc, /getCrowdCharacters\(\)/, "NPC module must expose existing crowd rigs to the reusable character system");
assert.match(npc, /createCrowdArm\(-0\.52, 2\.02/, "Crowd characters must have a left gesture pivot");
assert.match(npc, /createCrowdArm\(0\.52, 2\.02/, "Crowd characters must have a right gesture pivot");
assert.match(npc, /createCrowdLeg\(-0\.23, 0\.84/, "Crowd characters must have an articulated left leg");
assert.match(npc, /createCrowdLeg\(0\.23, 0\.84/, "Crowd characters must have an articulated right leg");

assert.ok(npc.includes("new THREE.CapsuleGeometry(0.38,0.72,4,9)"), "Crowd torsos must use a softer human silhouette");
assert.ok(npc.includes("new THREE.SphereGeometry(0.34,12,10)"), "Crowd heads must use rounded human proportions");
assert.ok(npc.includes("const skinColors = ["), "Crowd characters must use varied skin tones");
assert.ok(npc.includes("const outfitColors = ["), "Crowd characters must use varied summer outfit colors");
assert.ok(npc.includes("const hairColors = ["), "Crowd characters must use varied hair colors");
assert.ok(npc.includes("createCrowdArm(-0.52, 2.02, skinMaterial)"), "Left arms must use the character skin tone");
assert.ok(npc.includes("createCrowdArm(0.52, 2.02, skinMaterial)"), "Right arms must use the character skin tone");

assert.match(npc, /homeX: x/, "Every character must retain its approved home position");
assert.match(npc, /const x = Math\.cos\(angle\) \* 10/, "Approved crowd x positions must remain unchanged");
assert.match(npc, /const z = -55 - Math\.sin\(angle\) \* 8/, "Approved crowd z positions must remain unchanged");
assert.match(npc, /showWelcome\(\)/, "HERO's deferred welcome progression hook must remain available");
assert.match(npc, /setPerformanceMode\(active\)/, "HERO performance control must remain available");

assert.match(characters, /character\.mesh\.userData\.lamboCityCharacter/, "Character identity must be attached to each existing scene character");
assert.match(characters, /getCharacters\(\)/, "Character system must expose identity data for future world systems");
assert.match(characters, /profile\.role === "phone"/, "Only phone-recording personas should display phone props");
assert.match(characters, /musicPlaying = !!context\?\.systems\?\.stageMusic\?\.isPlaying\?\.\(\)/, "Crowd energy must follow the existing stage music playback state");
assert.match(characters, /mesh\.position\.y = 1\.3/, "Movement must use bounded vertical animation rather than accumulating drift");
assert.match(characters, /chooseWanderTarget/, "Personality profiles must drive local walking destinations");
assert.match(characters, /mesh\.position\.x = nextX/, "Characters must actually move through the world, not only animate in place");
assert.match(characters, /leftLeg\.rotation\.x = stride/, "Walking must animate articulated legs");
assert.match(characters, /isWalkBlocked\(nextX, nextZ, context\)/, "Every walking step must respect existing world collision");
assert.match(characters, /sideOfBarrier === "audience"/, "Wander areas must remain on the character's original side of the audience barrier");
assert.match(characters, /neighbors = characters\.filter/, "Characters must have nearby-person awareness for natural social glances");
assert.doesNotMatch(characters, /new THREE\.PointLight|setInterval\(|setTimeout\(/, "Character behavior must not add lights or timer-driven background work");

assert.match(main, /\["characterSystem",\s*\(\) => import\("\.\/characterSystem\.js"\),\s*"sceneContext"\]/, "Main must register the modular character system in staged startup");
assert.match(main, /characterSystem:\s*undefined/, "Main must provide the modular character system startup slot");
assert.ok(engine.indexOf("this.systems.npc?.init") < engine.indexOf("this.systems.characterSystem?.init"),
  "Character system must initialize after the NPC rigs it controls");
assert.match(engine, /characterSystem\?\.init\?\.\(this\.scene, this\.context\)/, "Engine must pass initialized systems context to the character system");


assert.match(npc, /applyCharacterLook\(THREE, crowdNPCs\[crowdNPCs\.length - 1\]/,
  "The existing crowd rigs must receive the new appearance layer");
assert.match(npc, /CHARACTER_IDENTITY_PROFILES/,
  "Crowd identity profiles must be separate from wardrobe profiles");
assert.match(looks, /export function applyCharacterIdentity/,
  "Stable face and hair identity must have its own update API");
assert.match(looks, /export function applyCharacterWardrobe/,
  "Outfits must be exchangeable without rebuilding identity");
assert.match(looks, /root\.getObjectByName\("lamboCityWardrobe"\)/,
  "Wardrobe replacement must target only the wardrobe group");
assert.match(looks, /head\.getObjectByName\("lamboCityIdentityDetails"\)/,
  "Identity replacement must target only the identity group");
assert.match(looks, /character\.mesh\.userData\.lamboCityIdentity/,
  "Stable identity metadata must be attached to the character");
assert.match(looks, /character\.mesh\.userData\.lamboCityWardrobe/,
  "Wardrobe metadata must be independently inspectable");
assert.doesNotMatch(looks, /PointLight|SpotLight|DirectionalLight|setInterval\(|setTimeout\(/,
  "The appearance layer must not add lights or timer-driven background work");
const appearanceModule = await import("../characterWardrobeSystem.js");
assert.equal(appearanceModule.CHARACTER_IDENTITY_PROFILES.length, 16,
  "Every existing crowd persona must have a stable identity profile");
assert.equal(appearanceModule.CHARACTER_WARDROBE_PROFILES.length, 16,
  "Every existing crowd persona must have an initial wardrobe profile");
assert.equal(new Set(appearanceModule.CHARACTER_IDENTITY_PROFILES.map(item => item.id)).size, 16,
  "Character identity IDs must be unique");
assert.equal(new Set(appearanceModule.CHARACTER_WARDROBE_PROFILES.map(item => item.id)).size, 16,
  "Initial wardrobe IDs must be unique");
assert.deepEqual(
  new Set(appearanceModule.CHARACTER_IDENTITY_PROFILES.map(item => item.hair)),
  new Set(["locs", "bun", "crop", "curl"]),
  "The initial cast must include four distinct hair silhouettes"
);

console.log("LAMBO CITY Character System checks passed: 16 stable personas, 16 identity profiles, 16 separate wardrobe looks, preserved crowd positions, bounded animation, and ordered integration.");


// Runtime movement regression: exercise the actual module with lightweight
// character rigs and a permissive collision surface, not source-text checks alone.
const characterModule = await import("../characterSystem.js");
const fakeCrowd = Array.from({ length: 16 }, (_, index) => {
  const angle = Math.PI * (index / 15);
  const x = Math.cos(angle) * 10;
  const z = -55 - Math.sin(angle) * 8;
  return {
    mesh: {
      position: { x, y: 1.3, z },
      rotation: { y: Math.PI },
      userData: {}
    },
    leftLeg: { rotation: { x: 0 } },
    rightLeg: { rotation: { x: 0 } },
    leftArm: { rotation: { x: 0, z: 0 } },
    rightArm: { rotation: { x: 0, z: 0 } },
    body: { rotation: { x: 0, z: 0 } },
    headPivot: { rotation: { x: 0, y: 0 } },
    phone: { visible: false },
    homeX: x,
    homeZ: z
  };
});
const runtimeContext = {
  systems: {
    npc: { getCrowdCharacters: () => fakeCrowd },
    collision: { isBlocked: () => false },
    stageMusic: { isPlaying: () => false }
  }
};
characterModule.default.init({}, runtimeContext);
const startingPositions = fakeCrowd.map(character => ({ x: character.mesh.position.x, z: character.mesh.position.z }));
for (let frame = 0; frame < 1200; frame++) {
  characterModule.default.update(1 / 60, runtimeContext);
}
const traveled = fakeCrowd.map((character, index) =>
  Math.hypot(character.mesh.position.x - startingPositions[index].x, character.mesh.position.z - startingPositions[index].z)
);
assert.ok(traveled.some(distance => distance > 1.0), "Runtime crowd simulation must produce clearly visible root movement");
assert.ok(traveled.filter(distance => distance > 0.75).length >= 8, "Most of the crowd must visibly travel, not remain cheering in place");
assert.ok(fakeCrowd.some(character => Math.abs(character.leftLeg.rotation.x) > 0.2), "Runtime walking must produce a readable leg stride");
console.log("LAMBO CITY runtime crowd movement simulation passed.");
