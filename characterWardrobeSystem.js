// LAMBO CITY — Signature Character Identity & Wardrobe Layer
// Identity and clothing are intentionally independent: changing an outfit must
// never replace a character's face, skin, hair silhouette, or stable identity.
// Visual-only, additive detailing. Existing rigs, positions, animation,
// collision, player controls, HERO, and runway choreography remain authoritative.

export const CHARACTER_IDENTITY_PROFILES = Object.freeze([
  { id: "identity-maya", hair: "locs", eye: 0x49352a },
  { id: "identity-jordan", hair: "bun", eye: 0x292b31 },
  { id: "identity-kai", hair: "crop", eye: 0x49352a },
  { id: "identity-amara", hair: "curl", eye: 0x292b31 },
  { id: "identity-leo", hair: "bun", eye: 0x49352a },
  { id: "identity-nia", hair: "locs", eye: 0x292b31 },
  { id: "identity-miles", hair: "curl", eye: 0x49352a },
  { id: "identity-zara", hair: "crop", eye: 0x292b31 },
  { id: "identity-eli", hair: "curl", eye: 0x49352a },
  { id: "identity-sienna", hair: "crop", eye: 0x292b31 },
  { id: "identity-noah", hair: "locs", eye: 0x49352a },
  { id: "identity-imani", hair: "bun", eye: 0x292b31 },
  { id: "identity-luca", hair: "crop", eye: 0x49352a },
  { id: "identity-avery", hair: "curl", eye: 0x292b31 },
  { id: "identity-jalen", hair: "bun", eye: 0x49352a },
  { id: "identity-skye", hair: "locs", eye: 0x292b31 }
]);

export const CHARACTER_WARDROBE_PROFILES = Object.freeze([
  { id: "look-tide-resort-01", palette: "tide", style: "resort", eyewear: true, jewelry: "chain" },
  { id: "look-boardwalk-skate-01", palette: "boardwalk", style: "skate", eyewear: false, jewelry: "chain" },
  { id: "look-marina-street-01", palette: "marina", style: "street", eyewear: true, jewelry: "studs" },
  { id: "look-pearl-tailored-01", palette: "pearl", style: "tailored", eyewear: false, jewelry: "studs" },
  { id: "look-sunset-resort-02", palette: "sunset", style: "resort", eyewear: false, jewelry: "studs" },
  { id: "look-emerald-skate-02", palette: "emerald", style: "skate", eyewear: true, jewelry: "chain" },
  { id: "look-seaglass-street-02", palette: "seaGlass", style: "street", eyewear: false, jewelry: "chain" },
  { id: "look-afterhours-tailored-02", palette: "afterhours", style: "tailored", eyewear: true, jewelry: "studs" },
  { id: "look-marina-resort-03", palette: "marina", style: "resort", eyewear: true, jewelry: "studs" },
  { id: "look-tide-skate-03", palette: "tide", style: "skate", eyewear: false, jewelry: "chain" },
  { id: "look-boardwalk-street-03", palette: "boardwalk", style: "street", eyewear: true, jewelry: "studs" },
  { id: "look-pearl-tailored-03", palette: "pearl", style: "tailored", eyewear: false, jewelry: "chain" },
  { id: "look-seaglass-resort-04", palette: "seaGlass", style: "resort", eyewear: false, jewelry: "chain" },
  { id: "look-sunset-skate-04", palette: "sunset", style: "skate", eyewear: true, jewelry: "studs" },
  { id: "look-emerald-street-04", palette: "emerald", style: "street", eyewear: false, jewelry: "chain" },
  { id: "look-golden-tailored-04", palette: "golden", style: "tailored", eyewear: true, jewelry: "studs" }
]);

const PALETTES = Object.freeze({
  marina: { jacket: 0x172b43, shirt: 0xe8e2d4, accent: 0xc6a45b, metal: 0xc6a45b },
  pearl: { jacket: 0xe8e0cf, shirt: 0x26313b, accent: 0x9a7b4b, metal: 0xc8b78f },
  emerald: { jacket: 0x17483e, shirt: 0xf0e9da, accent: 0xd3b36e, metal: 0xd3b36e },
  afterhours: { jacket: 0x34233f, shirt: 0x17191e, accent: 0xd8c18d, metal: 0xd8c18d },
  tide: { jacket: 0x0d9eaa, shirt: 0xf2eadb, accent: 0xff7869, metal: 0xd8c18d },
  boardwalk: { jacket: 0xe3b84f, shirt: 0x20374b, accent: 0xf5ead8, metal: 0xc6a45b },
  sunset: { jacket: 0xe96f61, shirt: 0xf5ead8, accent: 0x72d6c6, metal: 0xd8c18d },
  seaGlass: { jacket: 0x6db9a9, shirt: 0xf4eee2, accent: 0x176bff, metal: 0xc8b78f },
  golden: { jacket: 0xf2b632, shirt: 0x1c3d8f, accent: 0xff5e9b, metal: 0xc6a45b }
});

let shared = null;

function material(THREE, color, roughness = 0.62, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh(THREE, parent, geometry, mat, name, position, rotation) {
  const item = new THREE.Mesh(geometry, mat);
  item.name = name;
  item.position.set(position[0], position[1], position[2]);
  if (rotation) item.rotation.set(rotation[0], rotation[1], rotation[2]);
  item.castShadow = false;
  item.receiveShadow = false;
  parent.add(item);
  return item;
}

function getShared(THREE) {
  if (shared) return shared;
  shared = {
    eye: new THREE.SphereGeometry(0.041, 10, 8),
    iris: new THREE.SphereGeometry(0.021, 8, 7),
    nose: new THREE.SphereGeometry(0.035, 8, 7),
    earStud: new THREE.SphereGeometry(0.025, 8, 7),
    hairCap: new THREE.SphereGeometry(1, 12, 9),
    hairLoc: new THREE.CapsuleGeometry(0.035, 0.25, 3, 6),
    jacketPanel: new THREE.BoxGeometry(0.22, 0.72, 0.045),
    shirtPanel: new THREE.BoxGeometry(0.20, 0.66, 0.035),
    lapel: new THREE.BoxGeometry(0.075, 0.55, 0.035),
    sleeve: new THREE.CylinderGeometry(0.125, 0.115, 0.62, 8),
    button: new THREE.SphereGeometry(0.024, 7, 6),
    seam: new THREE.BoxGeometry(0.012, 0.66, 0.018),
    belt: new THREE.BoxGeometry(0.72, 0.085, 0.045),
    buckle: new THREE.BoxGeometry(0.10, 0.075, 0.025),
    brow: new THREE.BoxGeometry(0.12, 0.026, 0.035),
    lip: new THREE.BoxGeometry(0.095, 0.025, 0.025),
    glasses: new THREE.BoxGeometry(0.17, 0.085, 0.035),
    glassesBridge: new THREE.BoxGeometry(0.09, 0.022, 0.025),
    chain: new THREE.TorusGeometry(0.19, 0.014, 5, 18),
    bun: new THREE.SphereGeometry(0.15, 9, 8),
    curl: new THREE.SphereGeometry(0.09, 8, 7)
  };
  return shared;
}

export function applyCharacterIdentity(THREE, character, profile) {
  if (!THREE || !character?.mesh || !character?.headPivot || !profile) return false;
  const geometry = getShared(THREE);
  const head = character.headPivot;
  const previous = head.getObjectByName("lamboCityIdentityDetails");
  if (previous) head.remove(previous);
  const identity = new THREE.Group();
  identity.name = "lamboCityIdentityDetails";
  const skin = character.skinMaterial;
  const hair = character.hairMaterial;
  const eyeWhite = material(THREE, 0xf5f1e9, 0.32);
  const iris = material(THREE, profile.eye || 0x49352a, 0.3);
  const dark = material(THREE, 0x171719, 0.55);
  const lip = material(THREE, 0x875a55, 0.58);

  for (const side of [-1, 1]) {
    mesh(THREE, identity, geometry.eye, eyeWhite, "eye-white", [side * 0.105, 0.025, 0.294]);
    mesh(THREE, identity, geometry.iris, iris, "eye-iris", [side * 0.105, 0.024, 0.329]);
    mesh(THREE, identity, geometry.brow, dark, "eyebrow", [side * 0.105, 0.105, 0.292], [0, 0, side * -0.08]);
  }
  mesh(THREE, identity, geometry.nose, skin, "nose-detail", [0, -0.045, 0.315]);
  mesh(THREE, identity, geometry.lip, lip, "lip-detail", [0, -0.145, 0.294]);

  if (profile.hair === "bun") {
    mesh(THREE, identity, geometry.bun, hair, "hair-bun", [0, 0.27, -0.16]);
  } else if (profile.hair === "curl") {
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      mesh(THREE, identity, geometry.curl, hair, "curl-volume",
        [Math.cos(angle) * 0.22, 0.16 + (i % 2) * 0.035, Math.sin(angle) * 0.17 - 0.015]);
    }
  } else if (profile.hair === "locs") {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        mesh(THREE, identity, geometry.hairLoc, hair, "framing-loc",
          [side * (0.24 + i * 0.025), -0.10 - i * 0.055, 0.015],
          [0, 0, side * -0.12]);
      }
    }
  } else {
    const crop = mesh(THREE, identity, geometry.hairCap, hair, "close-crop", [0, 0.13, -0.025]);
    crop.scale.set(0.30, 0.19, 0.27);
  }
  head.add(identity);
  character.mesh.userData.lamboCityIdentity = { id: profile.id, hair: profile.hair, eye: profile.eye };
  return true;
}

export function applyCharacterWardrobe(THREE, character, profile) {
  if (!THREE || !character?.mesh || !profile) return false;
  const geometry = getShared(THREE);
  const root = character.mesh;
  const previous = root.getObjectByName("lamboCityWardrobe");
  if (previous) root.remove(previous);
  const palette = PALETTES[profile.palette] || PALETTES.marina;
  const style = profile.style || "tailored";
  const wardrobe = new THREE.Group();
  wardrobe.name = "lamboCityWardrobe";
  const jacket = material(THREE, palette.jacket, 0.48, 0.08);
  const shirt = material(THREE, palette.shirt, 0.58, 0.025);
  const accent = material(THREE, palette.accent, 0.34, 0.28);
  const metal = material(THREE, palette.metal, 0.26, 0.78);

  // The city is the runway: residents wear distinct, believable everyday
  // expressions of the same coastal collection rather than matching uniforms.
  if (character.body?.material?.color) character.body.material.color.setHex(palette.jacket);

  const addSleeves = (length = 1) => {
    for (const side of [-1, 1]) {
      const sleeve = mesh(THREE, wardrobe, geometry.sleeve, jacket, "everyday-sleeve",
        [side * 0.50, 1.76, 0], [0, 0, side * -0.025]);
      sleeve.scale.y = length;
    }
  };
  const addShirtFront = () =>
    mesh(THREE, wardrobe, geometry.shirtPanel, shirt, "layered-shirt", [0, 1.55, 0.373]);

  if (style === "resort") {
    addShirtFront();
    addSleeves(0.66);
    for (const side of [-1, 1]) {
      mesh(THREE, wardrobe, geometry.lapel, shirt, "open-resort-collar",
        [side * 0.085, 1.79, 0.377], [0, 0, side * -0.20]);
    }
    mesh(THREE, wardrobe, geometry.seam, accent, "resort-pocket-detail", [0.235, 1.60, 0.38]);
    mesh(THREE, wardrobe, geometry.button, metal, "resort-shirt-button", [0, 1.73, 0.405]);
  } else if (style === "skate") {
    addShirtFront();
    addSleeves(0.64);
    mesh(THREE, wardrobe, geometry.seam, accent, "original-skatewear-chest-stripe",
      [0, 1.72, 0.397]);
    mesh(THREE, wardrobe, geometry.buckle, metal, "original-skatewear-patch",
      [0.22, 1.57, 0.382]);
    mesh(THREE, wardrobe, geometry.seam, shirt, "skatewear-hem-detail",
      [0, 1.18, 0.365]);
  } else if (style === "street") {
    addShirtFront();
    addSleeves(1);
    const hood = mesh(THREE, wardrobe, geometry.bun, jacket, "relaxed-hood",
      [0, 2.02, -0.20]);
    hood.scale.set(0.25, 0.24, 0.13);
    mesh(THREE, wardrobe, geometry.belt, jacket, "hoodie-front-pocket",
      [0, 1.34, 0.37]);
    for (const side of [-1, 1]) {
      mesh(THREE, wardrobe, geometry.seam, accent, "hood-drawstring",
        [side * 0.075, 1.80, 0.39]);
    }
  } else {
    for (const side of [-1, 1]) {
      mesh(THREE, wardrobe, geometry.jacketPanel, jacket, "tailored-jacket-panel",
        [side * 0.145, 1.55, 0.345], [0, 0, side * -0.035]);
      mesh(THREE, wardrobe, geometry.lapel, shirt, "contrasting-lapel",
        [side * 0.075, 1.76, 0.378], [0, 0, side * -0.19]);
      mesh(THREE, wardrobe, geometry.seam, accent, "jacket-piping", [side * 0.245, 1.55, 0.371]);
      mesh(THREE, wardrobe, geometry.sleeve, jacket, "tailored-sleeve",
        [side * 0.52, 1.70, 0], [0, 0, side * -0.025]);
    }
    addShirtFront();
    for (let i = 0; i < 3; i++) {
      mesh(THREE, wardrobe, geometry.button, metal, "tailoring-button", [0, 1.76 - i * 0.17, 0.405]);
    }
    mesh(THREE, wardrobe, geometry.belt, jacket, "tailored-waistband", [0, 1.12, 0.015]);
    mesh(THREE, wardrobe, geometry.buckle, metal, "signature-buckle", [0, 1.12, 0.045]);
  }

  if (profile.eyewear) {
    for (const side of [-1, 1]) {
      mesh(THREE, wardrobe, geometry.glasses, jacket, "editorial-eyewear",
        [side * 0.105, 2.685, 0.322]);
    }
    mesh(THREE, wardrobe, geometry.glassesBridge, metal, "eyewear-bridge", [0, 2.685, 0.33]);
  }
  if (profile.jewelry === "chain") {
    const chain = mesh(THREE, wardrobe, geometry.chain, metal, "signature-chain",
      [0, 2.19, 0.245], [Math.PI / 2, 0, 0]);
    chain.scale.set(1, 0.78, 1);
  } else {
    for (const side of [-1, 1]) {
      mesh(THREE, wardrobe, geometry.earStud, metal, "signature-earring",
        [side * 0.31, 2.62, 0.025]);
    }
  }
  root.add(wardrobe);
  character.mesh.userData.lamboCityWardrobe = {
    id: profile.id, palette: profile.palette, style, eyewear: !!profile.eyewear, jewelry: profile.jewelry,
    collection: "LAMBO CITY — THE CITY IS THE RUNWAY"
  };
  return true;
}

export function applyCharacterLook(THREE, character, identityProfile, wardrobeProfile) {
  const identityApplied = applyCharacterIdentity(THREE, character, identityProfile);
  const wardrobeApplied = applyCharacterWardrobe(THREE, character, wardrobeProfile);
  return identityApplied && wardrobeApplied;
}

export function getCharacterLook(id) {
  return CHARACTER_WARDROBE_PROFILES.find(profile => profile.id === id) || null;
}
