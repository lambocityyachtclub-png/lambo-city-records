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

    // A restrained espresso signature inlay sits within the outer timber planks.
    // Four columns form paired two-column borders while keeping the central
    // walking lane clear. The whole pattern is one lightweight draw call.
    const checkerColumns = [-5.15, -3.85, 3.85, 5.15];
    const checkerRows = Math.ceil((DOCK_END_Z - DOCK_START_Z) / 2);
    const dockCheckerGeometry = new THREE.BoxGeometry(1.12, 0.04, 0.9);
    const dockCheckerMaterial = DOCK_MATERIALS.espressoSignature;
    const dockChecker = new THREE.InstancedMesh(
      dockCheckerGeometry,
      dockCheckerMaterial,
      checkerColumns.length * checkerRows
    );
    const checkerDummy = new THREE.Object3D();
    const runnerTint = new THREE.Color(0xffffff);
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
          runnerTint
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
    // HAND-FINISHED MARINA DECK — detailed surface joinery
    // Surface-only additions; existing footprint and routes are unchanged.
    // ============================================================
    const brass = DOCK_MATERIALS.champagneBrass;
    const darkSeam = new THREE.MeshStandardMaterial({ color: 0x332419, roughness: 0.82, metalness: 0.02 });

    [-6.45, 6.45].forEach(x => {
      const outerBand = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.035, DOCK_LENGTH - 0.8), brass);
      outerBand.position.set(x, Y + 0.365, DOCK_CENTER_Z);
      outerBand.name = "lamboCityDockOuterBrassReveal";
      scene.add(outerBand);
      const innerBand = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.022, DOCK_LENGTH - 1.2), darkSeam);
      innerBand.position.set(x + (x < 0 ? 0.12 : -0.12), Y + 0.36, DOCK_CENTER_Z);
      scene.add(innerBand);
    });

    const jointGeometry = new THREE.BoxGeometry(13.35, 0.012, 0.022);
    const jointCount = Math.ceil(DOCK_LENGTH / 2);
    const joints = new THREE.InstancedMesh(jointGeometry, darkSeam, jointCount);
    const jointDummy = new THREE.Object3D();
    let jointIndex = 0;
    for (let z = DOCK_START_Z + 2; z < DOCK_END_Z; z += 2) {
      jointDummy.position.set(0, Y + 0.359, z);
      jointDummy.updateMatrix();
      joints.setMatrixAt(jointIndex++, jointDummy.matrix);
    }
    joints.count = jointIndex;
    joints.instanceMatrix.needsUpdate = true;
    joints.name = "lamboCityDockFineBoardJoints";
    joints.castShadow = false;
    scene.add(joints);

    const fastenerGeometry = new THREE.CylinderGeometry(0.048, 0.048, 0.018, 12);
    const fasteners = new THREE.InstancedMesh(fastenerGeometry, brass, jointCount * 4);
    const fastenerDummy = new THREE.Object3D();
    let fastenerIndex = 0;
    for (let z = DOCK_START_Z + 1; z < DOCK_END_Z; z += 2) {
      [-6.18, -5.78, 5.78, 6.18].forEach(x => {
        fastenerDummy.position.set(x, Y + 0.365, z);
        fastenerDummy.updateMatrix();
        fasteners.setMatrixAt(fastenerIndex++, fastenerDummy.matrix);
      });
    }
    fasteners.count = fastenerIndex;
    fasteners.instanceMatrix.needsUpdate = true;
    fasteners.name = "lamboCityDockBrassDeckFasteners";
    fasteners.castShadow = false;
    scene.add(fasteners);

    const strapGeometry = new THREE.BoxGeometry(0.34, 0.018, 0.07);
    const straps = new THREE.InstancedMesh(strapGeometry, brass, jointCount * 4);
    const strapDummy = new THREE.Object3D();
    let strapIndex = 0;
    for (let z = DOCK_START_Z + 2; z < DOCK_END_Z; z += 4) {
      [-6.0, -5.45, 5.45, 6.0].forEach(x => {
        strapDummy.position.set(x, Y + 0.37, z);
        strapDummy.updateMatrix();
        straps.setMatrixAt(strapIndex++, strapDummy.matrix);
      });
    }
    straps.count = strapIndex;
    straps.instanceMatrix.needsUpdate = true;
    straps.name = "lamboCityDockBrassPlankStraps";
    straps.castShadow = false;
    scene.add(straps);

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
    // COUTURE MARINA HARDWARE — surface detail only
    // Keep all existing dock boundaries, support locations and routes.
    // ============================================================

    const brass = DOCK_MATERIALS.champagneBrass;
    const darkFastener = new THREE.MeshStandardMaterial({
      color: 0x30251c,
      roughness: 0.48,
      metalness: 0.42
    });

    // Brass collars and caps finish every existing timber support pile.
    [-6, 6].forEach(x => {
      for (let z = DOCK_START_Z + 1; z < DOCK_END_Z; z += 8) {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.245, 0.245, 0.11, 16),
          brass
        );
        cap.position.set(x, Y + 0.52, z);
        cap.name = "lamboCityDockBronzePileCap";
        scene.add(cap);

        const collar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.235, 0.235, 0.055, 16),
          brass
        );
        collar.position.set(x, Y - 0.05, z);
        collar.name = "lamboCityDockBronzePileCollar";
        scene.add(collar);
      }
    });

    // Low-profile marine cleats are mounted on the existing deck edge.
    // They are decorative/visual hardware and do not alter collision.
    const cleatBaseGeometry = new THREE.BoxGeometry(0.42, 0.075, 0.20);
    const cleatHornGeometry = new THREE.CylinderGeometry(0.055, 0.055, 0.20, 10);
    [-5.65, 5.65].forEach(x => {
      for (let z = DOCK_START_Z + 6; z < DOCK_END_Z - 3; z += 14) {
        const basePlate = new THREE.Mesh(cleatBaseGeometry, brass);
        basePlate.position.set(x, Y + 0.405, z);
        scene.add(basePlate);
        [-0.13, 0.13].forEach(offset => {
          const horn = new THREE.Mesh(cleatHornGeometry, brass);
          horn.position.set(x + offset, Y + 0.52, z);
          scene.add(horn);
        });
        const fastener = new THREE.Mesh(
          new THREE.CylinderGeometry(0.025, 0.025, 0.018, 8),
          darkFastener
        );
        fastener.position.set(x, Y + 0.45, z);
        scene.add(fastener);
      }
    });

    // Hairline champagne-brass borders frame the existing patterned runners.
    // The center walking lane remains fully clear.
    const inlayEdgeMaterial = brass;
    [-5.78, -4.52, 4.52, 5.78].forEach(x => {
      const edge = new THREE.Mesh(
        new THREE.BoxGeometry(0.035, 0.025, DOCK_LENGTH - 1.4),
        inlayEdgeMaterial
      );
      edge.position.set(x, Y + 0.375, DOCK_CENTER_Z);
      edge.name = "lamboCityDockInlayBrassPinstripe";
      scene.add(edge);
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
