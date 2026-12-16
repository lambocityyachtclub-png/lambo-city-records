import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Locally generated, shared luxury marine finishes. No remote assets or
// runtime dependencies: safe for the existing Three.js 0.160 / iPad stack.
function createWoodGrainTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const context = canvas.getContext("2d");
  context.fillStyle = "#a96a38";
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
      ? "rgba(62, 29, 10, 0.30)"
      : i % 3 === 0
        ? "rgba(76, 38, 15, 0.18)"
        : "rgba(255, 218, 158, 0.22)";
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
    context.strokeStyle = "rgba(72, 37, 15, 0.10)";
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
      context.strokeStyle = ring === 0 ? "rgba(72, 37, 15, 0.26)" : "rgba(255, 225, 174, 0.25)";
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

function createBespokeRunnerTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#c8102e";
  ctx.fillRect(0, 0, 256, 256);

  // Fine woven grain gives the burgundy runner a textile, not painted, finish.
  for (let y = 0; y < 256; y += 3) {
    ctx.fillStyle = y % 6 === 0 ? "rgba(255,245,220,.10)" : "rgba(80,0,8,.055)";
    ctx.fillRect(0, y, 256, 1);
  }

  // Original LAMBO CITY decorative language: four-point compass blooms,
  // orbit rings and diamonds. Deliberately not a copy of any fashion-house mark.
  ctx.strokeStyle = "rgba(255,218,112,.96)";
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
    ctx.fillStyle = "rgba(255,232,150,1)";
    ctx.fill();
  }
  ctx.strokeStyle = "rgba(255,218,112,.62)";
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

const woodGrainTexture = createWoodGrainTexture();
const runnerTexture = createBespokeRunnerTexture();

export const DOCK_MATERIALS = Object.freeze({
  structuralWood: new THREE.MeshStandardMaterial({
    color: 0xb77a43,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.045,
    roughness: 0.72
  }),
  plankWood: new THREE.MeshStandardMaterial({
    color: 0xc18a50,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.055,
    roughness: 0.58,
    metalness: 0.025
  }),
  supportPostWood: new THREE.MeshStandardMaterial({
    color: 0x85502c,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.04,
    roughness: 0.82
  }),
  railWood: new THREE.MeshStandardMaterial({
    color: 0x654020,
    map: woodGrainTexture,
    bumpMap: woodGrainTexture,
    bumpScale: 0.035,
    roughness: 0.66
  }),
  burgundyRunner: new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: runnerTexture,
    bumpMap: runnerTexture,
    bumpScale: 0.018,
    roughness: 0.92,
    metalness: 0
  }),
  champagneBrass: new THREE.MeshStandardMaterial({
    color: 0xffc928,
    emissive: 0x7a3d00,
    emissiveIntensity: 0.22,
    roughness: 0.24,
    metalness: 0.76
  })
});
