// LAMBO CITY — Signature Character Wardrobe & Identity Layer
// Visual-only, additive character detailing. Existing rigs, positions, animation,
// collision, player controls, HERO, and runway choreography remain authoritative.
// Identity details and wardrobe are separate groups so outfits can be exchanged
// without replacing a character's face or stable identity.

export const CHARACTER_WARDROBE_PROFILES = Object.freeze([
  { id: "look-marina-01", palette: "marina", hair: "locs", eyewear: true, jewelry: "chain" },
  { id: "look-pearl-01", palette: "pearl", hair: "bun", eyewear: false, jewelry: "studs" },
  { id: "look-emerald-01", palette: "emerald", hair: "crop", eyewear: true, jewelry: "chain" },
  { id: "look-afterhours-01", palette: "afterhours", hair: "curl", eyewear: false, jewelry: "studs" },
  { id: "look-marina-02", palette: "marina", hair: "bun", eyewear: false, jewelry: "studs" },
  { id: "look-pearl-02", palette: "pearl", hair: "locs", eyewear: true, jewelry: "chain" },
  { id: "look-emerald-02", palette: "emerald", hair: "curl", eyewear: false, jewelry: "chain" },
  { id: "look-afterhours-02", palette: "afterhours", hair: "crop", eyewear: true, jewelry: "studs" },
  { id: "look-marina-03", palette: "marina", hair: "curl", eyewear: true, jewelry: "studs" },
  { id: "look-pearl-03", palette: "pearl", hair: "crop", eyewear: false, jewelry: "chain" },
  { id: "look-emerald-03", palette: "emerald", hair: "locs", eyewear: true, jewelry: "studs" },
  { id: "look-afterhours-03", palette: "afterhours", hair: "bun", eyewear: false, jewelry: "chain" },
  { id: "look-marina-04", palette: "marina", hair: "crop", eyewear: false, jewelry: "chain" },
  { id: "look-pearl-04", palette: "pearl", hair: "curl", eyewear: true, jewelry: "studs" },
  { id: "look-emerald-04", palette: "emerald", hair: "bun", eyewear: false, jewelry: "chain" },
  { id: "look-afterhours-04", palette: "afterhours", hair: "locs", eyewear: true, jewelry: "studs" }
]);

const PALETTES = Object.freeze({
  marina: { jacket: 0x172b43, shirt: 0xe8e2d4, accent: 0xc6a45b, metal: 0xc6a45b },
  pearl: { jacket: 0xe8e0cf, shirt: 0x26313b, accent: 0x9a7b4b, metal: 0xc8b78f },
  emerald: { jacket: 0x17483e, shirt: 0xf0e9da, accent: 0xd3b36e, metal: 0xd3b36e },
  afterhours: { jacket: 0x34233f, shirt: 0x17191e, accent: 0xd8c18d, metal: 0xd8c18d }
});

let shared = null;

function material(THREE, color, roughness = 0.62, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function mesh(parent, geometry, mat, name, position, rotation) {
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
    chain: new THREE.TorusGeometry(0.19, 0.014, 5, 18),
    bun: new THREE.SphereGeometry(0.15, 9, 8),
    curl: new THREE.SphereGeometry(0.09, 8, 7)
  };
  return shared;
}

function addFace(THREE, character, profile, geometry) {
  const head = character.headPivot;
  if (!head) return;
  const previous = head.getObjectByName("lamboCityIdentityDetails");
  if (previous) head.remove(previous);
  const identity = new THREE.Group();
  identity.name = "lamboCityIdentityDetails";
  const skin = character.skinMaterial;
  const hair = character.hairMaterial;
  const eyeWhite = material(THREE, 0xf5f1e9, 0.32);
  const iris = material(THREE, 0x382a25, 0.3);
  const dark = material(THREE, 0x171719, 0.55);
  const lip = material(THREE, 0x875a55, 0.58);
  const metal = material(THREE, 0xc6a45b, 0.28, 0.76);

  for (const side of [-1, 1]) {
    mesh(identity, geometry.eye, eyeWhite, "eye-white", [side * 0.105, 0.025, 0.294]);
    mesh(identity, geometry.iris, iris, "eye-iris", [side * 0.105, 0.024, 0.329]);
    mesh(identity, geometry.brow, dark, "eyebrow", [side * 0.105, 0.105, 0.292], [0, 0, side * -0.08]);
    mesh(identity, geometry.earStud, metal, "ear-jewelry", [side * 0.31, -0.035, 0.035]);
  }
  mesh(identity, geometry.nose, skin, "nose-detail", [0, -0.045, 0.315]);
  mesh(identity, geometry.lip, lip, "lip-detail", [0, -0.145, 0.294]);

  if (profile.eyewear) {
    for (const side of [-1, 1]) {
      mesh(identity, geometry.glasses, dark, "editorial-eyewear", [side * 0.105, 0.035, 0.322]);
    }
    mesh(identity, new THREE.BoxGeometry(0.09, 0.022, 0.025), metal,
      "eyewear-bridge", [0, 0.035, 0.33]);
  }

  // Distinct hair silhouettes sit behind the stable face and never change its identity.
  if (profile.hair === "bun") {
    mesh(identity, geometry.bun, hair, "hair-bun", [0, 0.27, -0.16]);
  } else if (profile.hair === "curl") {
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      mesh(identity, geometry.curl, hair, "curl-volume",
        [Math.cos(angle) * 0.22, 0.16 + (i % 2) * 0.035, Math.sin(angle) * 0.17 - 0.015]);
    }
  } else if (profile.hair === "locs") {
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        mesh(identity, geometry.hairLoc, hair, "framing-loc",
          [side * (0.24 + i * 0.025), -0.10 - i * 0.055, 0.015],
          [0, 0, side * -0.12]);
      }
    }
  } else {
    const crop = mesh(identity, geometry.hairCap, hair, "close-crop",
      [0, 0.13, -0.025]);
    crop.scale.set(0.30, 0.19, 0.27);
  }
  head.add(identity);
}

function addWardrobe(THREE, character, profile, geometry) {
  const root = character.mesh;
  const previous = root.getObjectByName("lamboCityWardrobe");
  if (previous) root.remove(previous);
  const palette = PALETTES[profile.palette] || PALETTES.marina;
  const wardrobe = new THREE.Group();
  wardrobe.name = "lamboCityWardrobe";
  const jacket = material(THREE, palette.jacket, 0.48, 0.08);
  const shirt = material(THREE, palette.shirt, 0.58, 0.025);
  const accent = material(THREE, palette.accent, 0.34, 0.28);
  const metal = material(THREE, palette.metal, 0.26, 0.78);

  // Layered front panels read as a tailored overshirt over the existing torso.
  for (const side of [-1, 1]) {
    mesh(wardrobe, geometry.jacketPanel, jacket, "tailored-jacket-panel",
      [side * 0.145, 1.55, 0.345], [0, 0, side * -0.035]);
    mesh(wardrobe, geometry.lapel, shirt, "contrasting-lapel",
      [side * 0.075, 1.76, 0.378], [0, 0, side * -0.19]);
    mesh(wardrobe, geometry.seam, accent, "jacket-piping",
      [side * 0.245, 1.55, 0.371]);
    mesh(wardrobe, geometry.sleeve, jacket, "tailored-sleeve",
      [side * 0.52, 1.70, 0], [0, 0, side * -0.025]);
  }
  mesh(wardrobe, geometry.shirtPanel, shirt, "layered-shirt",
    [0, 1.55, 0.373]);
  for (let i = 0; i < 3; i++) {
    mesh(wardrobe, geometry.button, metal, "tailoring-button",
      [0, 1.76 - i * 0.17, 0.405]);
  }
  mesh(wardrobe, geometry.belt, jacket, "tailored-waistband",
    [0, 1.12, 0.015]);
  mesh(wardrobe, geometry.buckle, metal, "signature-buckle",
    [0, 1.12, 0.045]);

  if (profile.jewelry === "chain") {
    const chain = mesh(wardrobe, geometry.chain, metal, "signature-chain",
      [0, 2.19, 0.245], [Math.PI / 2, 0, 0]);
    chain.scale.set(1, 0.78, 1);
  } else {
    for (const side of [-1, 1]) {
      mesh(wardrobe, geometry.earStud, metal, "signature-earring",
        [side * 0.31, 2.62, 0.025]);
    }
  }
  root.add(wardrobe);
}

export function applyCharacterLook(THREE, character, profile) {
  if (!THREE || !character?.mesh || !profile) return false;
  const geometry = getShared(THREE);
  addFace(THREE, character, profile, geometry);
  addWardrobe(THREE, character, profile, geometry);
  character.mesh.userData.lamboCityLook = {
    id: profile.id,
    palette: profile.palette,
    hair: profile.hair,
    eyewear: !!profile.eyewear,
    jewelry: profile.jewelry
  };
  return true;
}

export function getCharacterLook(id) {
  return CHARACTER_WARDROBE_PROFILES.find(profile => profile.id === id) || null;
}
