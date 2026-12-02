import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Shared timber finish for the main dock, circular stage pier, HQ dock spur,
// and private estate/cabin walkways. The grain is generated locally: no
// external texture request, paid asset, or additional dependency.
function createWoodGrainTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 384;
  const context = canvas.getContext("2d");

  context.fillStyle = "#f5eee3";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Richer, hand-finished walnut/cognac grain: broad flowing figure first,
  // fine pores second. This is shared by every approved timber surface.
  for (let i = 0; i < 132; i++) {
    const y = (i / 132) * canvas.height;
    const phase = i * 1.37;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(
      170, y + Math.sin(phase) * 9,
      470, y + Math.cos(phase * 0.63) * 7,
      canvas.width, y + Math.sin(phase * 0.41) * 5
    );
    context.strokeStyle = i % 8 === 0
      ? "rgba(64, 35, 18, 0.23)"
      : i % 3 === 0
        ? "rgba(87, 52, 28, 0.13)"
        : "rgba(112, 76, 48, 0.075)";
    context.lineWidth = i % 9 === 0 ? 2.8 : 1.15;
    context.stroke();
  }

  // Long cathedral-grain sweeps give the timber a crafted furniture finish.
  for (let i = 0; i < 18; i++) {
    const x = (i / 18) * canvas.width;
    context.beginPath();
    context.moveTo(x, 0);
    context.bezierCurveTo(
      x + Math.sin(i * 1.7) * 26, 110,
      x + Math.cos(i * 0.9) * 32, 270,
      x + Math.sin(i * 0.6) * 18, canvas.height
    );
    context.strokeStyle = "rgba(74, 43, 23, 0.055)";
    context.lineWidth = 3.5;
    context.stroke();
  }

  // Subtle knots and growth rings keep the surface from reading as printed paint.
  for (const knot of [[116, 82, 24, 8], [382, 236, 30, 9], [646, 56, 17, 6]]) {
    context.save();
    context.translate(knot[0], knot[1]);
    context.scale(1, 0.42);
    for (let ring = 0; ring < 3; ring++) {
      context.beginPath();
      context.ellipse(0, 0, knot[2] * (1 - ring * 0.24), knot[3] * (1 - ring * 0.2), 0, 0, Math.PI * 2);
      context.strokeStyle = ring === 0 ? "rgba(72, 42, 22, 0.2)" : "rgba(92, 57, 32, 0.12)";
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

const woodGrainTexture = createWoodGrainTexture();

// One shared material palette keeps every approved timber walking surface
// visually connected while preserving the separate structural/trim tones.
export const DOCK_MATERIALS = Object.freeze({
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
    metalness: 0.015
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
  })
});
