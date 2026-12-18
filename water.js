// LAMBO CITY — luxury marina water surface
// Preserves the approved water footprint, height, mesh density and update cadence.
// Adds a restrained clear-coated surface response and view-angle highlights without
// render-to-texture reflections, extra lights, external assets or post-processing.

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

let waterMesh;
let time = 0;
let frame = 0;
let waveBaseX = null;
let waveBaseZ = null;
let surfaceUniforms = null;

export default {
  init(scene) {
    const geometry = new THREE.PlaneGeometry(800, 800, 48, 48);
    const positions = geometry.attributes.position;

    // Cache fixed horizontal coordinates; only height changes at runtime.
    waveBaseX = new Float32Array(positions.count);
    waveBaseZ = new Float32Array(positions.count);

    for (let i = 0; i < positions.count; i++) {
      waveBaseX[i] = positions.getX(i);
      waveBaseZ[i] = positions.getZ(i);
    }

    surfaceUniforms = {
      uLcWaterTime: { value: 0 }
    };

    const material = new THREE.MeshPhysicalMaterial({
      color: 0x24758a,
      roughness: 0.24,
      metalness: 0.055,
      clearcoat: 0.92,
      clearcoatRoughness: 0.14,
      reflectivity: 0.72,
      emissive: 0x071d28,
      emissiveIntensity: 0.055
    });

    // Add a low-cost view-dependent sheen to the existing lit material.
    // This is deliberately not screen-space or planar reflection rendering:
    // it avoids a second scene render and stays practical on iPad GPUs.
    material.onBeforeCompile = shader => {
      shader.uniforms.uLcWaterTime = surfaceUniforms.uLcWaterTime;

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          "#include <common>\nvarying vec3 vLcWaterWorldPosition;"
        )
        .replace(
          "#include <worldpos_vertex>",
          "#include <worldpos_vertex>\nvLcWaterWorldPosition = (modelMatrix * vec4(transformed, 1.0)).xyz;"
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          "#include <common>\nuniform float uLcWaterTime;\nvarying vec3 vLcWaterWorldPosition;"
        )
        .replace(
          "#include <opaque_fragment>",
          `
          // Broad, slow-moving reflected-sky tint at grazing angles.
          float lcViewFresnel = pow(
            1.0 - max(dot(normalize(normal), normalize(vViewPosition)), 0.0),
            3.2
          );
          float lcWaterDrift = uLcWaterTime * 0.16;
          float lcWaterBandA = sin(vLcWaterWorldPosition.x * 0.021 + vLcWaterWorldPosition.z * 0.009 + lcWaterDrift);
          float lcWaterBandB = cos(vLcWaterWorldPosition.z * 0.028 - vLcWaterWorldPosition.x * 0.006 - lcWaterDrift * 0.72);
          float lcWaterGlint = pow(max(0.0, lcWaterBandA * lcWaterBandB), 9.0);
          outgoingLight += vec3(0.045, 0.105, 0.135) * lcViewFresnel;
          outgoingLight += vec3(0.105, 0.095, 0.068) * lcWaterGlint * (0.12 + lcViewFresnel * 0.32);
          #include <opaque_fragment>
          `
        );
    };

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
    // Keep the existing low-cost vertex update cadence for iPad Safari.
    if (frame % 3 !== 0) return;

    time += delta;
    if (surfaceUniforms) surfaceUniforms.uLcWaterTime.value = time;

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
