import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { DOCK_MATERIALS } from "./dockMaterialPalette.js";

export default {
  init(scene) {
    // GRAND STAGE CIRCULAR PIER — approved center, radius, dock connection,
    // and all existing architectural positions remain fixed.
    const PIER_X = 0;
    const PIER_Z = -74;
    const PIER_RADIUS = 44;

    const woodMat = DOCK_MATERIALS.structuralWood;
    const plankMat = DOCK_MATERIALS.plankWood;
    const postMat = DOCK_MATERIALS.supportPostWood;
    const railMat = DOCK_MATERIALS.railWood;

    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x191919,
      roughness: 0.35,
      metalness: 0.75
    });

    const neonMat = new THREE.MeshStandardMaterial({
      color: 0x9900ff,
      emissive: 0x9900ff,
      emissiveIntensity: 2.5
    });

    const pier = new THREE.Mesh(
      new THREE.CylinderGeometry(PIER_RADIUS, PIER_RADIUS, 0.55, 64),
      woodMat
    );
    pier.position.set(PIER_X, 0.72, PIER_Z);
    pier.receiveShadow = true;
    pier.name = "grandStageCircularPier";
    scene.add(pier);

    const promenade = new THREE.Mesh(
      new THREE.CylinderGeometry(PIER_RADIUS - 0.7, PIER_RADIUS - 0.7, 0.18, 64),
      plankMat
    );
    promenade.position.set(PIER_X, 1.08, PIER_Z);
    promenade.receiveShadow = true;
    promenade.name = "grandStageCircularPromenade";
    scene.add(promenade);

    // Original LAMBO CITY checker inlay: a two-row fashion-house signature
    // in deep violet and warm ivory, set into (not substituted for) the timber.
    // Instancing keeps 192 visible tiles to one draw call.
    const checkerCount = 96;
    const checkerRows = 2;
    const checkerGeometry = new THREE.BoxGeometry(2.42, 0.045, 0.76);
    const checkerMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.7,
      metalness: 0.025
    });
    const checkerBand = new THREE.InstancedMesh(
      checkerGeometry,
      checkerMaterial,
      checkerCount * checkerRows
    );
    const checkerDummy = new THREE.Object3D();
    const violet = new THREE.Color(0x6f35a5);
    const ivory = new THREE.Color(0xe9d9b7);
    let tileIndex = 0;

    for (let row = 0; row < checkerRows; row++) {
      const radius = 39.7 - row * 0.9;
      for (let i = 0; i < checkerCount; i++) {
        const angle = ((i + row * 0.5) / checkerCount) * Math.PI * 2;
        checkerDummy.position.set(
          PIER_X + Math.cos(angle) * radius,
          1.205,
          PIER_Z + Math.sin(angle) * radius
        );
        checkerDummy.rotation.set(0, angle + Math.PI / 2, 0);
        checkerDummy.scale.set(1, 1, 1);
        checkerDummy.updateMatrix();
        checkerBand.setMatrixAt(tileIndex, checkerDummy.matrix);
        checkerBand.setColorAt(tileIndex, (i + row) % 2 === 0 ? violet : ivory);
        tileIndex++;
      }
    }
    checkerBand.instanceMatrix.needsUpdate = true;
    if (checkerBand.instanceColor) checkerBand.instanceColor.needsUpdate = true;
    checkerBand.name = "lamboCitySignatureCheckerInlay";
    checkerBand.castShadow = false;
    checkerBand.receiveShadow = false;
    scene.add(checkerBand);

    // Concentric timber detailing remains subtle and shares the same grain finish.
    const bandRadii = [11, 20, 29, 38];
    bandRadii.forEach((radius, index) => {
      const band = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.055, 6, 96),
        woodMat
      );
      band.rotation.x = Math.PI / 2;
      band.position.set(PIER_X, 1.19, PIER_Z);
      band.name = `grandStagePierPlankBand_${index}`;
      scene.add(band);
    });

    const outerRim = new THREE.Mesh(
      new THREE.TorusGeometry(PIER_RADIUS - 0.35, 0.48, 8, 96),
      railMat
    );
    outerRim.rotation.x = Math.PI / 2;
    outerRim.position.set(PIER_X, 1.25, PIER_Z);
    outerRim.name = "grandStagePierOuterRim";
    scene.add(outerRim);

    const innerTrim = new THREE.Mesh(
      new THREE.TorusGeometry(PIER_RADIUS - 1.15, 0.10, 6, 96),
      metalMat
    );
    innerTrim.rotation.x = Math.PI / 2;
    innerTrim.position.set(PIER_X, 1.25, PIER_Z);
    innerTrim.name = "grandStagePierInnerTrim";
    scene.add(innerTrim);

    const neon = new THREE.Mesh(
      new THREE.TorusGeometry(PIER_RADIUS - 1.45, 0.09, 6, 96),
      neonMat
    );
    neon.rotation.x = Math.PI / 2;
    neon.position.set(PIER_X, 1.30, PIER_Z);
    neon.name = "grandStagePierNeon";
    scene.add(neon);

    const postGeometry = new THREE.CylinderGeometry(0.18, 0.22, 2.2, 8);
    const postCount = 32;
    for (let i = 0; i < postCount; i++) {
      const angle = (i / postCount) * Math.PI * 2;
      const post = new THREE.Mesh(postGeometry, postMat);
      post.position.set(
        PIER_X + Math.cos(angle) * (PIER_RADIUS - 1.0),
        1.85,
        PIER_Z + Math.sin(angle) * (PIER_RADIUS - 1.0)
      );
      post.name = `grandStagePierPost_${i}`;
      scene.add(post);
    }

    const rail = new THREE.Mesh(
      new THREE.TorusGeometry(PIER_RADIUS - 1.0, 0.08, 6, 96),
      railMat
    );
    rail.rotation.x = Math.PI / 2;
    rail.position.set(PIER_X, 2.72, PIER_Z);
    rail.name = "grandStagePierRail";
    scene.add(rail);

    const connection = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.18, 12),
      plankMat
    );
    connection.position.set(PIER_X, 1.12, PIER_Z + PIER_RADIUS - 5);
    connection.name = "grandStagePierDockConnection";
    scene.add(connection);

    [-6.4, 6.4].forEach((x, index) => {
      const trim = new THREE.Mesh(
        new THREE.BoxGeometry(0.18, 0.22, 12),
        railMat
      );
      trim.position.set(x, 1.28, PIER_Z + PIER_RADIUS - 5);
      trim.name = `grandStagePierConnectionTrim_${index}`;
      scene.add(trim);
    });

    this.pierCenter = new THREE.Vector3(PIER_X, 0, PIER_Z);
    this.pierRadius = PIER_RADIUS;
  },

  update() {}
};
