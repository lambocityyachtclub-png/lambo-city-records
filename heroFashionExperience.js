// heroFashionExperience.js
// LAMBO CITY — THE HOUSE OF CULTURE
// Additive fashion-show installation inside the existing Convention Center.
// The approved venue, floor, stairs, gallery, feature stage, and circulation remain untouched.

import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ROOT_NAME = "heroFashionExperience";
const FLOOR_TOP = 2.19;
const STAGE_TOP = 2.94;
const RUNWAY = Object.freeze({
  centerX: 0,
  centerZ: 96,
  width: 5.2,
  length: 10,
  deckY: STAGE_TOP
});

function addBox(parent, name, geometry, material, position) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = name;
  mesh.position.set(position[0], position[1], position[2]);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addInstanced(parent, name, geometry, material, positions) {
  if (!positions.length) return null;
  const mesh = new THREE.InstancedMesh(geometry, material, positions.length);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  const helper = new THREE.Object3D();
  positions.forEach((position, index) => {
    helper.position.set(position[0], position[1], position[2]);
    helper.rotation.set(position[3] || 0, position[4] || 0, position[5] || 0);
    helper.updateMatrix();
    mesh.setMatrixAt(index, helper.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  parent.add(mesh);
  return mesh;
}

function buildRunwayCraftDetails(root, materials) {
  // The original runway footprint stays fixed; all details sit on its existing deck.
  addBox(root, "heroFashionRunwaySatinInset",
    new THREE.BoxGeometry(4.72, 0.018, 9.58), materials.satin, [0, 2.95, RUNWAY.centerZ]);
  [-1, 1].forEach(side => {
    addBox(root, "heroFashionRunwayCoutureInlay_" + side,
      new THREE.BoxGeometry(0.026, 0.018, 9.46), materials.gold,
      [side * 2.31, 2.966, RUNWAY.centerZ]);
    addBox(root, "heroFashionRunwayPearlPinstripe_" + side,
      new THREE.BoxGeometry(0.012, 0.014, 9.34), materials.pearl,
      [side * 2.25, 2.978, RUNWAY.centerZ]);
  });

  // Small checker-woven brass-and-pearl tiles frame the runway without cluttering the walking lane.
  const checkerPositions = [];
  for (let row = 0; row < 22; row++) {
    const z = 91.55 + row * 0.42;
    for (const side of [-1, 1]) {
      checkerPositions.push([side * 2.48, 2.977, z]);
    }
  }
  addInstanced(root, "heroFashionRunwayCheckerCraft",
    new THREE.BoxGeometry(0.075, 0.012, 0.075), materials.checkerGold, checkerPositions);

  // Low, tailored velvet audience runners define the VIP seating zone; no new walls or overhead structures.
  for (const side of [-1, 1]) {
    addBox(root, "heroFashionVIPVelvetRunner_" + side,
      new THREE.BoxGeometry(1.45, 0.025, 9.9), materials.velvet,
      [side * 7.05, 2.215, RUNWAY.centerZ]);
    addBox(root, "heroFashionVIPRunnerGoldEdge_" + side,
      new THREE.BoxGeometry(0.025, 0.018, 9.65), materials.gold,
      [side * 7.78, 2.235, RUNWAY.centerZ]);
  }

  // A discreet collection plaque gives the display plinths a finished gallery presentation.
  [-7, 0, 7].forEach((x, index) => {
    addBox(root, "heroFashionCollectionPlaque_" + index,
      new THREE.BoxGeometry(0.78, 0.018, 0.28), materials.plaque,
      [x, 3.285, 106.1]);
    addBox(root, "heroFashionCollectionPlaqueGold_" + index,
      new THREE.BoxGeometry(0.82, 0.012, 0.32), materials.gold,
      [x, 3.27, 106.1]);
  });
}

function buildAudienceSeating(root, materials) {
  const seatPositions = [];
  const backPositions = [];
  const legPositions = [];

  // Three compact seating rows on each side, facing inward toward the runway.
  const sideOffsets = [8.5, 12.5, 16.5];
  const rowZ = [92.4, 94.8, 97.2, 99.6];

  for (const side of [-1, 1]) {
    for (const offset of sideOffsets) {
      for (const z of rowZ) {
        const x = side * offset;
        seatPositions.push([x, 2.68, z]);
        backPositions.push([x + side * 0.35, 3.02, z]);
        for (const dx of [-0.29, 0.29]) {
          for (const dz of [-0.26, 0.26]) {
            legPositions.push([x + dx, 2.40, z + dz]);
          }
        }
      }
    }
  }

  addInstanced(
    root,
    "heroFashionAudienceSeats",
    new THREE.BoxGeometry(0.82, 0.14, 0.72),
    materials.seat,
    seatPositions
  );
  addInstanced(
    root,
    "heroFashionAudienceBackrests",
    new THREE.BoxGeometry(0.14, 0.72, 0.72),
    materials.backrest,
    backPositions
  );
  addInstanced(
    root,
    "heroFashionAudienceSeatLegs",
    new THREE.BoxGeometry(0.09, 0.42, 0.09),
    materials.metal,
    legPositions
  );
}

function buildCollectionPedestals(root, materials) {
  const positions = [-7, 0, 7];
  positions.forEach((x, index) => {
    const z = 105.4;
    addBox(
      root,
      "heroFashionCollectionPlinth_" + index,
      new THREE.BoxGeometry(2.35, 0.32, 2.0),
      materials.plinth,
      [x, 3.10, z]
    );
    addBox(
      root,
      "heroFashionCollectionPlinthReveal_" + index,
      new THREE.BoxGeometry(2.38, 0.045, 2.03),
      materials.gold,
      [x, 3.27, z]
    );
  });

  // Original automotive-inspired kinetic ring: sculptural and aerodynamic,
  // without copying a vehicle, badge, or recognizable product silhouette.
  const motionRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.12, 8, 32),
    materials.sculptureMetal
  );
  motionRing.name = "heroFashionAutomotiveSculpture";
  motionRing.position.set(-7, 4.12, 105.4);
  motionRing.rotation.set(0.18, 0, -0.2);
  motionRing.castShadow = false;
  root.add(motionRing);

  // Crafted glass-and-metal object expressing the luxury/craft pillar.
  const glassObject = new THREE.Mesh(
    new THREE.BoxGeometry(1.12, 1.12, 1.12),
    materials.glass
  );
  glassObject.name = "heroFashionCraftSculpture";
  glassObject.position.set(0, 3.98, 105.4);
  root.add(glassObject);
  addBox(
    root,
    "heroFashionCraftSculptureGoldReveal",
    new THREE.BoxGeometry(1.2, 0.055, 1.2),
    materials.gold,
    [0, 3.42, 105.4]
  );

  // Playful original color-orbit sculpture: abstract, asymmetrical, and
  // intentionally distinct from any existing artist's signature artwork.
  const sphereGeometry = new THREE.SphereGeometry(0.34, 12, 10);
  [
    [-0.34, 3.92, 105.4, materials.lime],
    [0.34, 4.12, 105.4, materials.violet],
    [0, 4.38, 105.4, materials.coral],
    [0.06, 3.76, 105.4, materials.pearl]
  ].forEach((item, index) => {
    const sphere = new THREE.Mesh(sphereGeometry, item[3]);
    sphere.name = "heroFashionArtOrbit_" + index;
    sphere.position.set(item[0] + 7, item[1], item[2]);
    sphere.castShadow = false;
    root.add(sphere);
  });
}

export default {
  init(scene) {
    if (!scene || scene.getObjectByName(ROOT_NAME)) return;
    // This module is loaded immediately after conferenceCenterDistrict.js.
    if (!scene.getObjectByName("lamboCityConferenceCenterDistrict")) return;

    const root = new THREE.Group();
    root.name = ROOT_NAME;
    scene.add(root);

    const materials = {
      base: new THREE.MeshStandardMaterial({
        color: 0x101216,
        metalness: 0.78,
        roughness: 0.34
      }),
      runway: new THREE.MeshPhysicalMaterial({
        color: 0x17191e,
        metalness: 0.42,
        roughness: 0.19,
        clearcoat: 0.92,
        clearcoatRoughness: 0.12,
        sheen: 0.24
      }),
      satin: new THREE.MeshPhysicalMaterial({
        color: 0x252832, metalness: 0.22, roughness: 0.28,
        clearcoat: 0.86, clearcoatRoughness: 0.16, sheen: 0.46
      }),
      checkerGold: new THREE.MeshStandardMaterial({
        color: 0xb99a5d, metalness: 0.78, roughness: 0.28,
        emissive: 0x241907, emissiveIntensity: 0.16
      }),
      velvet: new THREE.MeshStandardMaterial({
        color: 0x171c27, metalness: 0.08, roughness: 0.94
      }),
      plaque: new THREE.MeshStandardMaterial({
        color: 0x15191f, metalness: 0.58, roughness: 0.3
      }),
      pearl: new THREE.MeshStandardMaterial({
        color: 0xe9dfca, metalness: 0.24, roughness: 0.3
      }),
      gold: new THREE.MeshStandardMaterial({
        color: 0xc6a45b,
        metalness: 0.86,
        roughness: 0.24,
        emissive: 0x4a3510,
        emissiveIntensity: 0.28
      }),
      glow: new THREE.MeshStandardMaterial({
        color: 0xe7d3a0,
        emissive: 0xc6a45b,
        emissiveIntensity: 0.72,
        roughness: 0.32
      }),
      seat: new THREE.MeshStandardMaterial({
        color: 0x202329,
        metalness: 0.12,
        roughness: 0.62
      }),
      backrest: new THREE.MeshStandardMaterial({
        color: 0x111419,
        metalness: 0.16,
        roughness: 0.68
      }),
      metal: new THREE.MeshStandardMaterial({
        color: 0x8c7650,
        metalness: 0.84,
        roughness: 0.32
      }),
      plinth: new THREE.MeshStandardMaterial({
        color: 0x262a30,
        metalness: 0.52,
        roughness: 0.38
      }),
      sculptureMetal: new THREE.MeshStandardMaterial({
        color: 0x9da4aa,
        metalness: 0.88,
        roughness: 0.22
      }),
      glass: new THREE.MeshPhysicalMaterial({
        color: 0x9fcbd2,
        metalness: 0.18,
        roughness: 0.12,
        transmission: 0.24,
        transparent: true,
        opacity: 0.78,
        thickness: 0.18,
        depthWrite: false
      }),
      lime: new THREE.MeshStandardMaterial({
        color: 0xb8e52d,
        roughness: 0.36,
        metalness: 0.12,
        emissive: 0x35470b,
        emissiveIntensity: 0.22
      }),
      violet: new THREE.MeshStandardMaterial({
        color: 0x7b43cf,
        roughness: 0.34,
        metalness: 0.18,
        emissive: 0x241044,
        emissiveIntensity: 0.24
      }),
      coral: new THREE.MeshStandardMaterial({
        color: 0xe87969,
        roughness: 0.42,
        metalness: 0.08
      }),
      pearl: new THREE.MeshStandardMaterial({
        color: 0xf0e7d4,
        roughness: 0.28,
        metalness: 0.28
      })
    };

    // The existing exhibition feature stage occupies Z=101..109 and its
    // deck top is Y=2.94. This runway meets it edge-to-edge; it does not
    // create a replacement stage or move any existing venue geometry.
    addBox(
      root,
      "heroFashionRunwaySubstructure",
      new THREE.BoxGeometry(5.55, 0.58, 10.15),
      materials.base,
      [RUNWAY.centerX, 2.48, RUNWAY.centerZ]
    );
    addBox(
      root,
      "heroFashionRunwayDeck",
      new THREE.BoxGeometry(RUNWAY.width, 0.17, RUNWAY.length),
      materials.runway,
      [RUNWAY.centerX, 2.855, RUNWAY.centerZ]
    );

    [-1, 1].forEach(side => {
      addBox(
        root,
        "heroFashionRunwayMetalEdge_" + side,
        new THREE.BoxGeometry(0.075, 0.045, 9.72),
        materials.gold,
        [side * 2.56, 2.965, RUNWAY.centerZ]
      );
      addBox(
        root,
        "heroFashionRunwayLightReveal_" + side,
        new THREE.BoxGeometry(0.035, 0.035, 9.55),
        materials.glow,
        [side * 2.56, 2.99, RUNWAY.centerZ]
      );
    });

    // A restrained front fascia makes the raised platform read as a
    // fabricated runway while keeping its south approach unobstructed.
    addBox(
      root,
      "heroFashionRunwayFrontFascia",
      new THREE.BoxGeometry(5.48, 0.42, 0.12),
      materials.base,
      [0, 2.48, 90.93]
    );

    buildRunwayCraftDetails(root, materials);
    buildAudienceSeating(root, materials);
    buildCollectionPedestals(root, materials);

    this._root = root;
  },

  update() {}
};
