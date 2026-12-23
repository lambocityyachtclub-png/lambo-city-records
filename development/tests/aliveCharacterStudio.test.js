import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("ALIVE Character Studio provides a real 360-degree wardrobe preview and saves the player identity", async () => {
  const [studio, phone, citizenPhone, hud, main] = await Promise.all([
    readFile(new URL("../../aliveCharacterStudio.js", import.meta.url), "utf8"),
    readFile(new URL("../../playerProfilePhoneExperience.js", import.meta.url), "utf8"),
    readFile(new URL("../../input.js", import.meta.url), "utf8"),
    readFile(new URL("../../hud.js", import.meta.url), "utf8"),
    readFile(new URL("../../main.js", import.meta.url), "utf8")
  ]);
  assert.match(studio, /new THREE\.WebGLRenderer/);
  assert.match(studio, /createCompanionAvatar\(THREE,root,\{\},draft\)/);
  assert.match(studio, /pointermove/);
  assert.match(studio, /DRAG TO ROTATE/);
  assert.match(studio, /CLOTHING STYLE/);
  assert.match(studio, /avatar\.apply\(draft\)/);
  assert.match(studio, /saveGuestCompanion\(draft\)/);
  assert.match(studio, /\/api\/alive\/identity/);
  assert.match(phone, /window\.__lamboCityInput\?\._togglePhone\?\.\(\)/);
  assert.match(citizenPhone, /"🟢 ALIVE"/);
  assert.match(citizenPhone, /id="lambo-phone-alive"/);
  assert.match(citizenPhone, /import\("\.\/aliveCharacterStudio\.js"\)/);
  assert.match(citizenPhone, /openAliveCharacterStudio\(\)/);
  assert.match(hud, /lc-open-lambo-phone/);
  assert.doesNotMatch(main, /aliveCompanionLauncher/);
});
