// LAMBO CITY — natural marina water
// Lightweight animated surface for the existing waterfront.
// Reflections are left to the scene lighting/environment rather than
// simulated with flat colored overlays that read as neon sheets.

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

let waterMesh;
let time = 0;
let frame = 0;
let waveBaseX = null;
let waveBaseZ = null;

export default {
  init(scene) {
    const geometry = new THREE.PlaneGeometry(800, 800, 48, 48);
    const positions = geometry.attributes.position;

    // Cache the fixed horizontal coordinates; only height changes at runtime.
    waveBaseX = new Float32Array(positions.count);
    waveBaseZ = new Float32Array(positions.count);

    for (let i = 0; i < positions.count; i++) {
      waveBaseX[i] = positions.getX(i);
      waveBaseZ[i] = positions.getZ(i);
    }

    const material = new THREE.MeshStandardMaterial({
      color: 0x0b5264,
      roughness: 0.34,
      metalness: 0.16,
      emissive: 0x031b22,
      emissiveIntensity: 0.12
    });

    waterMesh = new THREE.Mesh(geometry, material);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = 0.3;
    waterMesh.receiveShadow = true;
    waterMesh.name = "lamboCityNaturalWater";
    scene.add(waterMesh);
  },

  update(delta) {
    if (!waterMesh) return;

    frame++;
    // Keep the existing low-cost update cadence for iPad Safari.
    if (frame % 3 !== 0) return;

    time += delta;

    const position = waterMesh.geometry.attributes.position;
    const values = position.array;

    for (let i = 0; i < position.count; i++) {
      const x = waveBaseX[i];
      const z = waveBaseZ[i];

      // Broad, restrained swells with two crossing directions.
      const swell = Math.sin(x * 0.012 + time * 0.28) * 0.15;
      const crossWave = Math.cos(z * 0.019 + time * 0.34) * 0.085;
      const surfaceRipple = Math.sin((x + z * 0.72) * 0.055 + time * 0.62) * 0.025;

      values[i * 3 + 1] = swell + crossWave + surfaceRipple;
    }

    position.needsUpdate = true;
    waterMesh.geometry.computeVertexNormals();
  }
};
