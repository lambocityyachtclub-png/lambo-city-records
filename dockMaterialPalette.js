import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Shared timber finish for the main dock, circular stage pier, HQ dock spur,
// and private estate/cabin walkways. The grain is generated locally: no
// external texture request, paid asset, or additional dependency.
function createWoodGrainTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext("2d");

  context.fillStyle = "#f5f0e8";
  context.fillRect(0, 0, canvas.width, canvas.height);

  // Long, irregular grain lines follow the length of the timber boards.
  for (let i = 0; i < 92; i++) {
    const y = (i / 92) * canvas.height;
    const phase = i * 1.73;
    context.beginPath();
    context.moveTo(0, y);
    context.bezierCurveTo(
      110, y + Math.sin(phase) * 5,
      330, y + Math.cos(phase * 0.7) * 4,
      canvas.width, y + Math.sin(phase * 0.4) * 3
    );
    context.strokeStyle = i % 7 === 0
      ? "rgba(92, 55, 29, 0.11)"
      : "rgba(112, 76, 48, 0.045)";
    context.lineWidth = i % 9 === 0 ? 2.2 : 0.8;
    context.stroke();
  }

  // A few subtle knots and grain eyes keep the surface from reading as flat paint.
  for (const knot of [[86, 70, 16, 5], [352, 188, 21, 6], [440, 42, 10, 4]]) {
    context.save();
    context.translate(knot[0], knot[1]);
    context.scale(1, 0.42);
    context.beginPath();
    context.ellipse(0, 0, knot[2], knot[3], 0, 0, Math.PI * 2);
    context.strokeStyle = "rgba(91, 56, 32, 0.12)";
    context.lineWidth = 1.4;
    context.stroke();
    context.beginPath();
    context.ellipse(0, 0, knot[2] * 0.48, knot[3] * 0.48, 0, 0, Math.PI * 2);
    context.strokeStyle = "rgba(91, 56, 32, 0.08)";
    context.stroke();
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
