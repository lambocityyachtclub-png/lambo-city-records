import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Locally generated, shared luxury marine finishes. No remote assets or
// runtime dependencies: safe for the existing Three.js 0.160 / iPad stack.
function createWoodGrainTexture(baseColor = "#76553b") {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const context = canvas.getContext("2d");
  context.fillStyle = baseColor;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < 148; i++) {
    const y = (i / 148) * canvas.height;
    const phase = i * 1.37;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(
      170, y + Math.sin(phase) * 9,
      470, y + Math.cos(phase * 0.63) * 7,
      canvas.width, y + Math.sin(phase * 0.41) * 5
    );
    context.strokeStyle = i % 8 === 0
      ? "rgba(35, 22, 14, 0.32)"
      : i % 3 === 0
        ? "rgba(52, 34, 22, 0.22)"
        : "rgba(230, 207, 174, 0.16)";
    context.lineWidth = i % 9 === 0 ? 2.8 : 1.15;
    context.stroke();
  }

  for (let i = 0; i < 18; i++) {
    const x = (i / 18) * canvas.width;
    context.beginPath();
    context.moveTo(x, 0);
    context.bezierCurveTo(
      x + Math.sin(i * 1.7) * 26, 110,
      x + Math.cos(i * 0.9) * 32, 270,
      x + Math.sin(i * 0.6) * 18, canvas.height
    );
    context.strokeStyle = "rgba(39, 26, 17, 0.12)";
    context.lineWidth = 3.5;
    context.stroke();
  }

  for (const knot of [[116, 82, 24, 8], [382, 236, 30, 9], [646, 56, 17, 6]]) {
    context.save();
    context.translate(knot[0], knot[1]);
    context.scale(1, 0.42);
    for (let ring = 0; ring < 3; ring++) {
      context.beginPath();
      context.ellipse(0, 0, knot[2] * (1 - ring * 0.24), knot[3] * (1 - ring * 0.2), 0, 0, Math.PI * 2);
      context.strokeStyle = ring === 0 ? "rgba(39, 26, 17, 0.24)" : "rgba(230, 207, 174, 0.18)";
      context.lineWidth = 1.5;
      context.stroke();
    }
    context.restore();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

function createEspressoSignatureTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#40372f";
  ctx.fillRect(0, 0, 256, 256);

  // A quiet espresso woven finish keeps the signature inlay subtle and architectural.
  for (let y = 0; y < 256; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "rgba(226,210,184,.055)" : "rgba(18,13,9,.075)";
    ctx.fillRect(0, y, 256, 1);
  }

  // Original LAMBO CITY decorative language: four-point compass blooms,
  // orbit rings and diamonds. Deliberately not a copy of any fashion-house mark.
  ctx.strokeStyle = "rgba(194,169,128,.42)";
  ctx.lineWidth = 2;
  ctx.lineJoin = "round";
  for (const [cx, cy] of [[64,64],[192,64],[64,192],[192,192]]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - 17);
    ctx.lineTo(cx + 5, cy - 5);
    ctx.lineTo(cx + 17, cy);
    ctx.lineTo(cx + 5, cy + 5);
    ctx.lineTo(cx, cy + 17);
    ctx.lineTo(cx - 5, cy + 5);
    ctx.lineTo(cx - 17, cy);
    ctx.lineTo(cx - 5, cy - 5);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(194,169,128,.48)";
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(194,169,128,.24)";
  ctx.lineWidth = 1;
  ctx.strokeRect(8, 8, 240, 240);
  ctx.strokeRect(13, 13, 230, 230);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 1);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}


function createLimestoneTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  context.fillStyle = "#d8cbb7";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Fine pores and gentle horizontal sediment lines suggest honed travertine
  // without creating a high-contrast tiled or painted appearance.
  for (let i = 0; i < 520; i++) {
    const x = (i * 73) % 256;
    const y = (i * 131) % 256;
    const radius = 0.35 + ((i * 17) % 12) / 10;
    context.beginPath();
    context.arc(x, y, radius, 0, Math.PI * 2);
    context.fillStyle = i % 3 === 0
      ? "rgba(111, 91, 68, 0.10)"
      : "rgba(255, 249, 235, 0.18)";
    context.fill();
  }

  for (let i = 0; i < 34; i++) {
    const y = i * 7.5;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(70, y + Math.sin(i) * 2, 180, y + Math.cos(i * 0.7) * 2, 256, y);
    context.strokeStyle = i % 4 === 0
      ? "rgba(122, 101, 77, 0.09)"
      : "rgba(255, 250, 239, 0.12)";
    context.lineWidth = 1.2;
    context.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.generateMipmaps = true;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return texture;
}

const woodGrainTexture = createWoodGrainTexture();
const marinaWoodGrainTexture = createWoodGrainTexture("#c69a66");
const limestoneTexture = createLimestoneTexture();
const signatureTexture = createEspressoSignatureTexture();

export const DOCK_MATERIALS = Object.freeze({
  // Dock-only honey teak materials. These are deliberately separate from the
  // shared cabin timber above so the approved dock brightening cannot recolor villas.
  marinaStructureWood: new THREE.MeshStandardMaterial({
    color: 0xffe2b8,
    map: marinaWoodGrainTexture,
    bumpMap: marinaWoodGrainTexture,
    bumpScale: 0.018,
    roughness: 0.78
  }),
  marinaDeckWood: new THREE.MeshStandardMaterial({
    color: 0xffe8c8,
    map: marinaWoodGrainTexture,
    bumpMap: marinaWoodGrainTexture,
    bumpScale: 0.022,
    roughness: 0.58,
    metalness: 0.0
  }),
  marinaPileWood: new THREE.MeshStandardMaterial({
    color: 0xb98b59,
    map: marinaWoodGrainTexture,
    bumpMap: marinaWoodGrainTexture,
    bumpScale: 0.018,
    roughness: 0.86
  }),
  marinaRailWood: new THREE.MeshStandardMaterial({
    color: 0xd1a775,
    map: marinaWoodGrainTexture,
    bumpMap: marinaWoodGrainTexture,
    bumpScale: 0.014,
    roughness: 0.68
  }),
  structuralWood: new THREE.MeshStandardMaterial({
    color: 0x8b5e3c,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.035,
    roughness: 0.82
  }),
  plankWood: new THREE.MeshStandardMaterial({
    color: 0x80502f,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.045,
    roughness: 0.66,
    metalness: 0.025
  }),
  supportPostWood: new THREE.MeshStandardMaterial({
    color: 0x5c3d1e,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.035,
    roughness: 0.88
  }),
  railWood: new THREE.MeshStandardMaterial({
    color: 0x3a2510,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.025,
    roughness: 0.76
  }),
  limestone: new THREE.MeshStandardMaterial({
    color: 0xd8cbb7,
    map: limestoneTexture,
    bumpMap: limestoneTexture,
    bumpScale: 0.012,
    roughness: 0.88,
    metalness: 0
  }),
  limestoneLight: new THREE.MeshStandardMaterial({
    color: 0xe5dac8,
    map: limestoneTexture,
    bumpMap: limestoneTexture,
    bumpScale: 0.009,
    roughness: 0.9,
    metalness: 0
  }),
  espressoSignature: new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: signatureTexture,
    bumpMap: signatureTexture,
    bumpScale: 0.008,
    roughness: 0.92,
    metalness: 0
  }),
  champagneBrass: new THREE.MeshStandardMaterial({
    color: 0xb69b72,
    roughness: 0.38,
    metalness: 0.62
  })
});
