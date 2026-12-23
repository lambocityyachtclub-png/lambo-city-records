// heroFashionRunwayShow.js
// LAMBO CITY — YACHT CLUB / HOUSE OF CULTURE
// A lightweight, additive, continuously looping runway show.
// Existing venue geometry, player controls, camera, collisions, and HERO are untouched.

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ROOT_NAME = "heroFashionExperience";
const SHOW_NAME = "heroFashionRunwayShow";
const RUNWAY_START_Z = 91.65;
const RUNWAY_END_Z = 100.25;
const RUNWAY_Y = 2.94;
const SHOW_RADIUS = 25;
const WALK_SPEED = 1.12;
const MUSIC_URL = "https://res.cloudinary.com/z99sdnqv/video/upload/v1788849538/Bounce_To_The_Oz_3_dyjluf.mp3";

const COLLECTION = [
  { name: "THE BREAKER", color: 0x176bff, pants: 0xf4ebdd, skin: 0x9a6344, hair: 0x17120f, accent: 0xffd84d, check: true, glasses: true, cap: false },
  { name: "THE SUNSET CLUB", color: 0xff6b5a, pants: 0x72d6c6, skin: 0xc68655, hair: 0x2a1b16, accent: 0xffe36e, check: false, glasses: false, cap: true },
  { name: "THE TIDELINE", color: 0x00b8c8, pants: 0xf2e9d7, skin: 0x75472f, hair: 0x171616, accent: 0xff725e, check: true, glasses: true, cap: false },
  { name: "THE GOLDEN HOUR", color: 0xf2b632, pants: 0x1c3d8f, skin: 0xe0ac79, hair: 0x5a3425, accent: 0xff5e9b, check: false, glasses: false, cap: true }
];

function makeCoastalWeaveTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f4efe4";
  ctx.fillRect(0, 0, 128, 128);
  // Original tide-line weave: fine woven grain crossed by repeating coastal curves.
  for (let i = 0; i < 128; i += 4) {
    ctx.strokeStyle = i % 8 === 0 ? "rgba(25,68,84,0.12)" : "rgba(255,255,255,0.38)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }
  for (let row = -16; row < 160; row += 20) {
    ctx.beginPath();
    for (let x = 0; x <= 128; x += 2) {
      const y = row + Math.sin((x / 128) * Math.PI * 2) * 5;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(23,107,255,0.24)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    for (let x = 0; x <= 128; x += 2) {
      const y = row + 5 + Math.sin((x / 128) * Math.PI * 2 + 0.8) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = "rgba(255,107,90,0.16)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.4, 1.4);
  return texture;
}

function makeCoutureFabricTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f7f4ed";
  ctx.fillRect(0, 0, 128, 128);
  // Fine woven warp and weft: subtle enough to read as fabric, not noise.
  for (let i = 0; i < 128; i += 3) {
    ctx.fillStyle = i % 6 === 0 ? "rgba(70,64,54,0.055)" : "rgba(255,255,255,0.20)";
    ctx.fillRect(i, 0, 1, 128);
    ctx.fillRect(0, i, 128, 1);
  }
  ctx.strokeStyle = "rgba(112,91,58,0.08)";
  ctx.lineWidth = 1;
  for (let i = -128; i < 256; i += 12) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1.8, 1.8);
  return texture;
}

function makeTextTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 192;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#123f50";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ff725e";
  ctx.fillRect(0, 0, canvas.width, 5);
  ctx.fillRect(0, canvas.height - 5, canvas.width, 5);
  ctx.textAlign = "center";
  ctx.fillStyle = "#f2ead8";
  ctx.font = "700 58px Arial, sans-serif";
  ctx.letterSpacing = "8px";
  ctx.fillText("LAMBO CITY  /  YACHT CLUB", 512, 88);
  ctx.fillStyle = "#ffd84d";
  ctx.font = "500 23px Arial, sans-serif";
  ctx.letterSpacing = "5px";
  ctx.fillText("HOUSE OF CULTURE  •  COLLECTION 001", 512, 139);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeMaterial(color, options = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.62,
    metalness: options.metalness ?? 0.08,
    map: options.map ?? null
  });
}

function addAccessory(parent, geometry, material, position, rotation) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(position[0], position[1], position[2]);
  if (rotation) mesh.rotation.set(rotation[0], rotation[1], rotation[2]);
  mesh.castShadow = false;
  parent.add(mesh);
  return mesh;
}

function addRunwayFaceDetails(headPivot, skinMaterial, hairMaterial, shared, index) {
  const eyeWhite = makeMaterial(0xf5f0e8, { roughness: 0.34 });
  const iris = makeMaterial(index % 2 ? 0x49352a : 0x292b31, { roughness: 0.28 });
  const lip = makeMaterial(index % 2 ? 0x86534d : 0x754a43, { roughness: 0.62 });
  const hairline = new THREE.Mesh(
    new THREE.SphereGeometry(0.326, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
    hairMaterial
  );
  hairline.position.set(0, 0.085, -0.005);
  headPivot.add(hairline);

  // Sculpted facial landmarks make the runway silhouettes read clearly at player distance.
  [-1, 1].forEach(side => {
    // Ears, brows and a softly defined jawline help faces read as intentional editorial portraits.
    addAccessory(headPivot, new THREE.SphereGeometry(0.082, 10, 8), skinMaterial, [side * 0.315, -0.025, 0.005]);
    addAccessory(headPivot, new THREE.CapsuleGeometry(0.026, 0.105, 3, 7), hairMaterial,
      [side * 0.108, 0.105, 0.286], [0, 0, side * 0.08]);
    addAccessory(headPivot, new THREE.SphereGeometry(0.078, 10, 8), skinMaterial, [side * 0.292, -0.015, 0.015]);
    addAccessory(headPivot, new THREE.SphereGeometry(0.061, 10, 8), lip, [side * 0.292, -0.015, 0.068]);
    addAccessory(headPivot, new THREE.SphereGeometry(0.055, 10, 8), eyeWhite, [side * 0.108, 0.035, 0.282]);
    addAccessory(headPivot, new THREE.SphereGeometry(0.030, 9, 7), iris, [side * 0.108, 0.034, 0.331]);
    addAccessory(headPivot, new THREE.SphereGeometry(0.014, 7, 6), eyeWhite, [side * 0.108 - 0.008, 0.045, 0.351]);
    addAccessory(headPivot, new THREE.CapsuleGeometry(0.025, 0.105, 3, 6), hairMaterial,
      [side * 0.108, 0.135, 0.282], [0, 0, side * -0.10]);
    addAccessory(headPivot, new THREE.CapsuleGeometry(0.026, 0.11, 3, 6), hairMaterial,
      [side * 0.292, -0.16, 0.005], [0, 0, side * 0.08]);
  });

  addAccessory(headPivot, new THREE.ConeGeometry(0.052, 0.15, 8), skinMaterial,
    [0, -0.045, 0.318], [Math.PI / 2, 0, 0]);
  addAccessory(headPivot, new THREE.CapsuleGeometry(0.018, 0.075, 3, 6), lip,
    [0, -0.17, 0.291], [Math.PI / 2, 0, 0]);

  // Four original hair silhouettes: close crop, soft curls, swept wave, and longer editorial shape.
  if (index === 0) {
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      addAccessory(headPivot, new THREE.SphereGeometry(0.105, 8, 7), hairMaterial,
        [Math.cos(angle) * 0.22, 0.20 + Math.sin(i * 1.7) * 0.035, Math.sin(angle) * 0.19]);
    }
  } else if (index === 1) {
    addAccessory(headPivot, new THREE.SphereGeometry(0.26, 12, 8), hairMaterial, [0, 0.20, -0.015]);
  } else if (index === 2) {
    addAccessory(headPivot, new THREE.SphereGeometry(0.30, 12, 8), hairMaterial, [0.015, 0.19, -0.035], [0.08, 0, -0.14]);
    addAccessory(headPivot, new THREE.CapsuleGeometry(0.07, 0.22, 4, 7), hairMaterial, [-0.19, 0.08, 0.13], [0, 0, -0.28]);
  } else {
    [-1, 1].forEach(side => addAccessory(headPivot, new THREE.CapsuleGeometry(0.085, 0.32, 4, 7), hairMaterial,
      [side * 0.245, -0.12, -0.005], [0, 0, side * 0.08]));
    addAccessory(headPivot, new THREE.SphereGeometry(0.29, 12, 8), hairMaterial, [0, 0.17, -0.025]);
  }
}

function addTailoredGarmentDetails(model, outfit, accentMaterial, shared, index) {
  const seam = makeMaterial(outfit.accent, { roughness: 0.55, metalness: 0.18 });
  const dark = shared.dark;
  const jacketShadow = makeMaterial(outfit.color * 0.82, { roughness: 0.48, metalness: 0.04 });
  const lapel = makeMaterial(outfit.color, { roughness: 0.46, metalness: 0.03 });
  const lapelShape = (points, name, x) => {
    const shape = new THREE.Shape();
    shape.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) shape.lineTo(points[i][0], points[i][1]);
    shape.closePath();
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), lapel);
    mesh.name = name;
    mesh.position.set(x, 0, 0.405);
    model.add(mesh);
  };
  // Sculpted overlapping lapels and a fitted waistcoat give the jacket a couture silhouette.
  lapelShape([[0,0],[0.24,-0.08],[0.10,-0.42],[-0.015,-0.25]], "coutureLeftLapel", -0.16);
  lapelShape([[0,0],[-0.24,-0.08],[-0.10,-0.42],[0.015,-0.25]], "coutureRightLapel", 0.16);
  addAccessory(model, new THREE.CapsuleGeometry(0.205, 0.48, 4, 10), jacketShadow, [0, 1.54, 0.035]);
  addAccessory(model, new THREE.BoxGeometry(0.035, 0.58, 0.025), seam, [0, 1.66, 0.417]);
  [1.91,1.76,1.61,1.46].forEach((y, i) => addAccessory(model,
    new THREE.SphereGeometry(0.027, 8, 6), i === 0 ? accentMaterial : shared.pearl, [0.025, y, 0.432]));
  // Hand-finished cuffs, pocket square, lapel pin and tailored shoulder piping.
  [-1,1].forEach(side => {
    addAccessory(model, new THREE.TorusGeometry(0.12, 0.018, 5, 16), seam,
      [side * 0.49, 1.43, 0], [Math.PI/2,0,0]);
    addAccessory(model, new THREE.BoxGeometry(0.04, 0.54, 0.035), seam,
      [side * 0.40, 1.76, 0.22]);
    addAccessory(model, new THREE.SphereGeometry(0.042, 8, 7), accentMaterial,
      [side * 0.24, 2.04, 0.405]);
  });
  addAccessory(model, new THREE.BoxGeometry(0.15, 0.12, 0.035), shared.pearl, [0.235, 1.83, 0.36], [0,0,-0.16]);
  addAccessory(model, new THREE.SphereGeometry(0.038, 8, 6), accentMaterial, [-0.24, 1.96, 0.425]);
  // Refined trouser piping and a visible metal watch face.
  addAccessory(model, new THREE.BoxGeometry(0.024, 0.66, 0.022), seam, [-0.205, 0.49, 0.166]);
  addAccessory(model, new THREE.BoxGeometry(0.024, 0.66, 0.022), seam, [0.205, 0.49, 0.166]);
  // A layered collar, front placket, buttons, pocket and hem make each look read as clothing.
  addAccessory(model, new THREE.BoxGeometry(0.19, 0.13, 0.055), shared.pearl, [-0.105, 2.12, 0.285], [0, 0, 0.28]);
  addAccessory(model, new THREE.BoxGeometry(0.19, 0.13, 0.055), shared.pearl, [0.105, 2.12, 0.285], [0, 0, -0.28]);
  addAccessory(model, new THREE.BoxGeometry(0.045, 0.53, 0.025), seam, [0, 1.82, 0.382]);
  [1.98, 1.83, 1.68].forEach(y => addAccessory(model, new THREE.SphereGeometry(0.022, 7, 6), accentMaterial, [0, y, 0.407]));
  addAccessory(model, new THREE.BoxGeometry(0.24, 0.19, 0.035), seam, [0.235, 1.68, 0.345]);
  addAccessory(model, new THREE.BoxGeometry(0.17, 0.025, 0.025), dark, [0.235, 1.77, 0.37]);
  addAccessory(model, new THREE.TorusGeometry(0.405, 0.018, 5, 28), seam, [0, 1.15, 0], [Math.PI / 2, 0, 0]);

  // Fine trouser seams and a subtle belt are shared across the collection.
  addAccessory(model, new THREE.BoxGeometry(0.035, 0.62, 0.025), seam, [-0.205, 0.48, 0.158]);
  addAccessory(model, new THREE.BoxGeometry(0.035, 0.62, 0.025), seam, [0.205, 0.48, 0.158]);
  addAccessory(model, new THREE.BoxGeometry(0.47, 0.075, 0.035), dark, [0, 0.91, 0.13]);
  addAccessory(model, new THREE.BoxGeometry(0.105, 0.09, 0.045), accentMaterial, [0, 0.91, 0.16]);

  if (index === 2 || index === 3) {
    addAccessory(model, new THREE.BoxGeometry(0.82, 0.045, 0.025), seam, [0, 1.29, 0.27]);
  }
}

function createRunwayModel(index, outfit, checkerTexture, shared) {
  const model = new THREE.Group();
  model.name = "heroFashionModel_" + (index + 1);
  model.position.set(0, RUNWAY_Y, RUNWAY_START_Z);
  model.visible = index === 0;

  const fabricTexture = shared.fabric;
  const shirtMaterial = new THREE.MeshPhysicalMaterial({
    color: outfit.color,
    roughness: 0.56,
    metalness: 0.025,
    map: outfit.check ? checkerTexture : fabricTexture,
    sheen: 0.38,
    sheenRoughness: 0.72,
    clearcoat: 0.16,
    clearcoatRoughness: 0.42
  });
  const pantsMaterial = makeMaterial(outfit.pants, { roughness: 0.78 });
  const skinMaterial = makeMaterial(outfit.skin, { roughness: 0.86 });
  const hairMaterial = makeMaterial(outfit.hair, { roughness: 0.9 });
  const accentMaterial = makeMaterial(outfit.accent, { roughness: 0.28, metalness: 0.78 });
  const shoeMaterial = makeMaterial(0x090b0e, { roughness: 0.48, metalness: 0.12 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.39, 0.72, 4, 10), shirtMaterial);
  torso.name = "runwayShirt";
  torso.position.y = 1.55;
  model.add(torso);

  // Original Yacht Club tailoring details; no third-party logos or copied trade dress.
  addAccessory(model, new THREE.BoxGeometry(0.13, 0.11, 0.035), accentMaterial, [-0.23, 1.72, 0.37]);
  addAccessory(model, new THREE.BoxGeometry(0.055, 0.018, 0.02), shared.dark, [-0.23, 1.72, 0.392]);
  addTailoredGarmentDetails(model, outfit, accentMaterial, shared, index);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.22, 8), skinMaterial);
  neck.position.y = 2.13;
  model.add(neck);

  const headPivot = new THREE.Group();
  headPivot.name = "runwayHead";
  headPivot.position.y = 2.58;
  model.add(headPivot);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 16), skinMaterial);
  head.scale.set(0.94, 1.08, 0.92);
  headPivot.add(head);
  addRunwayFaceDetails(headPivot, skinMaterial, hairMaterial, shared, index);


  if (outfit.glasses) {
    [-0.105, 0.105].forEach(x => {
      addAccessory(headPivot, new THREE.BoxGeometry(0.17, 0.095, 0.035), shared.dark, [x, 0.045, 0.305]);
    });
    addAccessory(headPivot, new THREE.BoxGeometry(0.09, 0.025, 0.025), accentMaterial, [0, 0.045, 0.315]);
  }

  if (outfit.cap) {
    const cap = new THREE.Group();
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.52), shirtMaterial);
    crown.position.y = 0.13;
    cap.add(crown);
    addAccessory(cap, new THREE.BoxGeometry(0.48, 0.045, 0.24), shirtMaterial, [0, 0.07, 0.20]);
    headPivot.add(cap);
  }

  const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.018, 6, 24), accentMaterial);
  necklace.position.set(0, -0.23, 0.23);
  necklace.rotation.x = Math.PI / 2;
  headPivot.add(necklace);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.48, 1.98, 0);
  const rightArm = new THREE.Group();
  rightArm.position.set(0.48, 1.98, 0);
  model.add(leftArm, rightArm);
  [-1, 1].forEach((side, index) => {
    const pivot = index === 0 ? leftArm : rightArm;
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.14, 0.77, 9), shirtMaterial);
    sleeve.position.y = -0.36;
    pivot.add(sleeve);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.105, 8, 7), skinMaterial);
    hand.position.y = -0.79;
    pivot.add(hand);
  });
  // A watch is part of the outfit, not a floating UI or interaction control.
  addAccessory(leftArm, new THREE.BoxGeometry(0.17, 0.07, 0.13), accentMaterial, [0, -0.66, 0.01]);
  addAccessory(leftArm, new THREE.CylinderGeometry(0.052, 0.052, 0.018, 16), shared.pearl,
    [0, -0.66, 0.083], [Math.PI/2,0,0]);
  addAccessory(leftArm, new THREE.BoxGeometry(0.035, 0.018, 0.012), shared.dark, [0, -0.66, 0.096]);

  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.21, 0.91, 0);
  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.21, 0.91, 0);
  model.add(leftLeg, rightLeg);
  [leftLeg, rightLeg].forEach(leg => {
    const trouser = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.88, 9), pantsMaterial);
    trouser.position.y = -0.40;
    leg.add(trouser);
    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.055, 0.50), shared.pearl);
    sole.position.set(0, -0.91, 0.09);
    leg.add(sole);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.15, 0.46), shoeMaterial);
    shoe.position.set(0, -0.835, 0.09);
    leg.add(shoe);
    addAccessory(leg, new THREE.BoxGeometry(0.30, 0.025, 0.035), accentMaterial, [0, -0.77, 0.31]);
    addAccessory(leg, new THREE.BoxGeometry(0.11, 0.035, 0.19), shared.pearl, [0, -0.78, 0.13]);
  });

  model.traverse(object => {
    if (object.isMesh) {
      object.castShadow = false;
      object.receiveShadow = false;
    }
  });

  return { model, leftArm, rightArm, leftLeg, rightLeg, headPivot, phase: index * 1.7 };
}

function buildShowSign(root) {
  const texture = makeTextTexture();
  const panel = new THREE.Mesh(
    new THREE.PlaneGeometry(8.6, 1.62),
    new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide })
  );
  panel.name = "heroFashionYachtClubTitle";
  panel.position.set(0, 5.25, 101.15);
  panel.rotation.y = Math.PI;
  root.add(panel);

  const frameMaterial = new THREE.MeshStandardMaterial({
    color: 0xc6a45b,
    metalness: 0.84,
    roughness: 0.25,
    emissive: 0x30220b,
    emissiveIntensity: 0.2
  });
  const frame = [
    [8.82, 0.055, 0.07, 0, 6.09, 101.18],
    [8.82, 0.055, 0.07, 0, 4.41, 101.18],
    [0.055, 1.68, 0.07, -4.39, 5.25, 101.18],
    [0.055, 1.68, 0.07, 4.39, 5.25, 101.18]
  ];
  frame.forEach((item, index) => {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(item[0], item[1], item[2]), frameMaterial);
    bar.name = "heroFashionTitleFrame_" + index;
    bar.position.set(item[3], item[4], item[5]);
    root.add(bar);
  });
}

function playFashionMusic(system) {
  if (!system._audio || !system._inRange || system._context?.systems?.stageMusic?.isPlaying?.()) return;
  const ambient = system._context?.systems?.ambientMusic;
  if (ambient?.isPlaying?.()) ambient.pause();
  if (!system._audio.paused) return;
  const request = system._audio.play();
  if (request?.catch) request.catch(() => {
    // iOS Safari may require another real touch; the capture listener retries.
  });
}

function enterShowRange(system, context) {
  if (system._inRange) return;
  system._inRange = true;
  system._ambientWasPlaying = !!context?.systems?.ambientMusic?.isPlaying?.();
  if (system._ambientWasPlaying) context.systems.ambientMusic.pause();
}

function leaveShowRange(system, context) {
  if (!system._inRange) return;
  system._inRange = false;
  if (system._audio) {
    system._audio.pause();
    try { system._audio.currentTime = 0; } catch (error) {}
  }
  if (system._ambientWasPlaying && !context?.systems?.stageMusic?.isPlaying?.()) {
    context?.systems?.ambientMusic?.resume?.();
  }
  system._ambientWasPlaying = false;
}

export default {
  init(scene, context) {
    const root = scene?.getObjectByName(ROOT_NAME);
    if (!root || root.getObjectByName(SHOW_NAME)) return;

    const showRoot = new THREE.Group();
    showRoot.name = SHOW_NAME;
    root.add(showRoot);

    const checkerTexture = makeCoastalWeaveTexture();
    const shared = {
      dark: makeMaterial(0x111419, { roughness: 0.28, metalness: 0.22 }),
      pearl: makeMaterial(0xf1eadb, { roughness: 0.34, metalness: 0.18 }),
      fabric: makeCoutureFabricTexture()
    };
    const models = COLLECTION.map((outfit, index) => {
      const rig = createRunwayModel(index, outfit, checkerTexture, shared);
      showRoot.add(rig.model);
      return { ...rig, outfit };
    });

    buildShowSign(showRoot);

    this._models = models;
    this._activeIndex = 0;
    this._phase = "approach";
    this._phaseTime = 0;
    this._direction = 1;
    this._elapsed = 0;
    this._context = context;
    this._inRange = false;
    this._ambientWasPlaying = false;
    this._audioUnlocked = false;
    this._audio = new Audio(MUSIC_URL);
    this._audio.preload = "none";
    this._audio.loop = true;
    this._audio.volume = 0.42;

    this._onUserGesture = () => {
      if (!this._inRange) return;
      this._audioUnlocked = true;
      playFashionMusic(this);
    };
    window.addEventListener("pointerdown", this._onUserGesture, true);
    window.addEventListener("touchend", this._onUserGesture, true);
    window.addEventListener("keydown", this._onUserGesture, true);

    console.info("[LAMBO CITY] Yacht Club fashion show initialized: four original runway looks, looping walk cycle, and proximity soundtrack.");
  },

  update(delta, context) {
    if (!this._models?.length) return;
    const safeDelta = Math.min(Math.max(delta || 0, 0), 0.05);
    this._elapsed += safeDelta;
    const active = this._models[this._activeIndex];
    if (!active) return;

    if (this._phase === "approach") {
      active.model.position.z += WALK_SPEED * safeDelta;
      if (active.model.position.z >= RUNWAY_END_Z) {
        active.model.position.z = RUNWAY_END_Z;
        active.model.rotation.y = Math.PI;
        this._phase = "turn";
        this._phaseTime = 0;
      }
    } else if (this._phase === "turn") {
      this._phaseTime += safeDelta;
      if (this._phaseTime >= 0.75) {
        this._phase = "return";
        this._phaseTime = 0;
      }
    } else if (this._phase === "return") {
      active.model.position.z -= WALK_SPEED * safeDelta;
      if (active.model.position.z <= RUNWAY_START_Z) {
        active.model.position.z = RUNWAY_START_Z;
        this._phase = "change";
        this._phaseTime = 0;
      }
    } else if (this._phase === "change") {
      this._phaseTime += safeDelta;
      if (this._phaseTime >= 1.25) {
        active.model.visible = false;
        this._activeIndex = (this._activeIndex + 1) % this._models.length;
        const next = this._models[this._activeIndex];
        next.model.position.set(0, RUNWAY_Y, RUNWAY_START_Z);
        next.model.rotation.y = 0;
        next.model.visible = true;
        this._phase = "approach";
        this._phaseTime = 0;
      }
    }

    const gait = this._elapsed * 8.2 + active.phase;
    active.leftArm.rotation.x = Math.sin(gait) * 0.42;
    active.rightArm.rotation.x = -Math.sin(gait) * 0.42;
    active.leftLeg.rotation.x = -Math.sin(gait) * 0.58;
    active.rightLeg.rotation.x = Math.sin(gait) * 0.58;
    active.headPivot.rotation.y = Math.sin(this._elapsed * 0.8 + active.phase) * 0.045;
    active.model.position.y = RUNWAY_Y + Math.abs(Math.sin(gait * 2)) * 0.025;

    const player = context?.player;
    if (player?.position) {
      const distance = Math.hypot(player.position.x, player.position.z - 96);
      if (distance <= SHOW_RADIUS) {
        enterShowRange(this, context);
        if (context?.systems?.stageMusic?.isPlaying?.()) {
          this._audio.pause();
        } else if (this._audioUnlocked) {
          playFashionMusic(this);
        }
      } else {
        leaveShowRange(this, context);
      }
    }
  },

  getShowState() {
    return {
      collection: COLLECTION.map(item => item.name),
      activeLook: COLLECTION[this._activeIndex]?.name || null,
      phase: this._phase,
      musicPlaying: !!this._audio && !this._audio.paused
    };
  }
};
