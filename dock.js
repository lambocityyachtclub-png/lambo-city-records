import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { DOCK_MATERIALS } from "./dockMaterialPalette.js";

let lanternLights = [];
let time = 0;

export default {
  init(scene) {
    const woodMat = DOCK_MATERIALS.structuralWood;
    const plankMat = DOCK_MATERIALS.plankWood;
    const postMat = DOCK_MATERIALS.supportPostWood;
    const railMat = DOCK_MATERIALS.railWood;

    const Y = 1.0;

    // ============================================================
    // DOCK / GRAND STAGE HANDOFF
    //
    // The Grand Stage Pier is centered at z:-74 with radius 44.
    // Its dedicated connection occupies approximately z:-41 to -29.
    //
    // The structural dock now ends at z:-41 so it meets that
    // connection cleanly instead of physically running underneath
    // the circular Stage Roundabout.
    // ============================================================

    const DOCK_START_Z = -41;
    const DOCK_END_Z = 35;
    const DOCK_LENGTH = DOCK_END_Z - DOCK_START_Z;
    const DOCK_CENTER_Z = (DOCK_START_Z + DOCK_END_Z) / 2;

    // ============================================================
    // MAIN DOCK
    // ============================================================

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(
        14,
        0.4,
        DOCK_LENGTH
      ),
      woodMat
    );

    base.position.set(
      0,
      Y,
      DOCK_CENTER_Z
    );

    scene.add(base);

    // ============================================================
    // DOCK PLANKS
    // ============================================================

    for (
      let z = DOCK_START_Z + 1;
      z < DOCK_END_Z;
      z += 2
    ) {
      const p = new THREE.Mesh(
        new THREE.BoxGeometry(
          13.5,
          0.15,
          1.2
        ),
        plankMat
      );

      p.position.set(
        0,
        Y + 0.28,
        z
      );

      scene.add(p);
    }

    // A tailored checker runner is inlaid into the outer timber planks.
    // Four columns form paired two-column borders while keeping the central
    // walking lane clear. The whole pattern is one lightweight draw call.
    const checkerColumns = [-5.15, -3.85, 3.85, 5.15];
    const checkerRows = Math.ceil((DOCK_END_Z - DOCK_START_Z) / 2);
    const dockCheckerGeometry = new THREE.BoxGeometry(1.12, 0.04, 0.9);
    const dockCheckerMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.68,
      metalness: 0.035
    });
    const dockChecker = new THREE.InstancedMesh(
      dockCheckerGeometry,
      dockCheckerMaterial,
      checkerColumns.length * checkerRows
    );
    const checkerDummy = new THREE.Object3D();
    const runnerBurgundy = new THREE.Color(0x6b1028);
    const runnerOxblood = new THREE.Color(0x8a1834);
    let checkerIndex = 0;
    let plankRow = 0;

    for (let z = DOCK_START_Z + 1; z < DOCK_END_Z; z += 2) {
      checkerColumns.forEach((x, column) => {
        checkerDummy.position.set(x, Y + 0.377, z);
        checkerDummy.rotation.set(0, 0, 0);
        checkerDummy.updateMatrix();
        dockChecker.setMatrixAt(checkerIndex, checkerDummy.matrix);
        dockChecker.setColorAt(
          checkerIndex,
          (plankRow + column) % 2 === 0 ? runnerBurgundy : runnerOxblood
        );
        checkerIndex++;
      });
      plankRow++;
    }
    dockChecker.instanceMatrix.needsUpdate = true;
    if (dockChecker.instanceColor) dockChecker.instanceColor.needsUpdate = true;
    dockChecker.name = "lamboCityDockCheckerInlay";
    dockChecker.castShadow = false;
    dockChecker.receiveShadow = false;
    scene.add(dockChecker);

    // ============================================================
    // SUPPORT POSTS
    // ============================================================

    [-6, 6].forEach(x => {
      for (
        let z = DOCK_START_Z + 1;
        z < DOCK_END_Z;
        z += 8
      ) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(
            0.22,
            0.22,
            8,
            8
          ),
          postMat
        );

        post.position.set(
          x,
          Y - 3.5,
          z
        );

        scene.add(post);
      }
    });

    // ============================================================
    // DOCK RAILS
    //
    // Rails stop with the physical dock.
    // The Grand Stage connector owns its own edge treatment.
    // ============================================================

    [-6.2, 6.2].forEach(x => {
      const r = new THREE.Mesh(
        new THREE.BoxGeometry(
          0.12,
          0.6,
          DOCK_LENGTH
        ),
        railMat
      );

      r.position.set(
        x,
        Y + 0.6,
        DOCK_CENTER_Z
      );

      scene.add(r);
    });

    // ============================================================
    // DOCK LANTERNS
    //
    // Deliberately stop before the Grand Stage transition.
    // No dock lanterns are allowed inside the roundabout.
    // ============================================================

    let idx = 0;

    for (
      let z = DOCK_START_Z + 5;
      z < DOCK_END_Z - 5;
      z += 8
    ) {
      [-5.5, 5.5].forEach(x => {
        const pole = new THREE.Mesh(
          new THREE.CylinderGeometry(
            0.06,
            0.06,
            2.5,
            6
          ),
          new THREE.MeshStandardMaterial({
            color: 0x222222
          })
        );

        pole.position.set(
          x,
          Y + 1.5,
          z
        );

        scene.add(pole);

        const lantern = new THREE.Mesh(
          new THREE.BoxGeometry(
            0.4,
            0.5,
            0.4
          ),
          new THREE.MeshStandardMaterial({
            color: 0xffcc44,
            emissive: 0xffaa00,
            emissiveIntensity: 2.5
          })
        );

        lantern.position.set(
          x,
          Y + 2.9,
          z
        );

        scene.add(lantern);

        // Keep the lantern fixtures and emissive glow at every position,
        // but use real point lights at alternating fixture pairs.
        // This reduces dynamic dock lights from six to four.
        if (idx % 6 === 0) {
          const glow = new THREE.PointLight(
            0xffaa33,
            3.5,
            18
          );

          glow.position.set(
            x,
            Y + 2.9,
            z
          );

          scene.add(glow);
          lanternLights.push(glow);
        }
      });

      idx++;
    }
  },

  update(delta) {
    time += delta;

    lanternLights.forEach((l, i) => {
      l.intensity =
        3.5 +
        Math.sin(time * 1.8 + i * 0.4) * 0.7;
    });
  }
};
