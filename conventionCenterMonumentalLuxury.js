// conventionCenterMonumentalLuxury.js
// LAMBO CITY — monumental architectural exoskeleton for the existing Convention Center.
// Additive landmark layer: preserves the approved footprint, entrance, interior, stage and city layout.
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ROOT = "conventionCenterMonumentalLuxury";
const CENTER_X = 0;
const CENTER_Z = 97;
const FRONT_Z = 71;
const HALF_W = 33;
const HALF_D = 26;

function beam(parent, name, size, position, material, rotation = [0, 0, 0]) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name;
  mesh.position.set(...position);
  mesh.rotation.set(...rotation);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildBladeTower(root, x, z, index, materials, lean = 0) {
  const tower = new THREE.Group();
  tower.name = "conventionCenterBladeTower_" + index;
  tower.position.set(x, 0, z);
  tower.rotation.z = lean;
  root.add(tower);

  // Overscaled, taper-reading vertical blade with deep shadow reveals.
  beam(tower, "bladeTowerCore", [4.8, 43, 4.8], [0, 22, 0], materials.obsidian);
  beam(tower, "bladeTowerChampagneEdge", [0.34, 44, 5.05], [2.42, 22.2, 0], materials.champagne);
  beam(tower, "bladeTowerInnerReveal", [0.18, 40, 5.08], [-2.48, 22, 0], materials.light);
  beam(tower, "bladeTowerCrown", [6.4, 1.1, 6.2], [0, 43.7, 0], materials.champagne);
  beam(tower, "bladeTowerFoot", [7.2, 1.0, 7.2], [0, 1.2, 0], materials.stone);
}

function buildFrontPortal(root, materials) {
  // A three-layer portal creates a dramatic arrival threshold while leaving the
  // original south entrance and all approach circulation physically open.
  const layers = [
    { width: 47, height: 25, y: 15.5, z: 68.9, depth: 1.25, mat: materials.obsidian },
    { width: 43, height: 21, y: 15.5, z: 67.95, depth: 0.42, mat: materials.champagne },
    { width: 39, height: 17, y: 15.5, z: 67.5, depth: 0.28, mat: materials.light }
  ];
  layers.forEach((layer, i) => {
    const sideX = layer.width / 2;
    beam(root, "arrivalPortal_" + i + "_left", [1.05, layer.height, layer.depth],
      [-sideX, layer.y, layer.z], layer.mat);
    beam(root, "arrivalPortal_" + i + "_right", [1.05, layer.height, layer.depth],
      [sideX, layer.y, layer.z], layer.mat);
    beam(root, "arrivalPortal_" + i + "_header", [layer.width + 1.05, 1.05, layer.depth],
      [0, layer.y + layer.height / 2, layer.z], layer.mat);
  });
}

function buildCrown(root, materials) {
  // A floating, asymmetric roof crown makes the building read as a destination
  // from across the district rather than a conventional glass box.
  beam(root, "monumentalCrownLower", [78, 2.2, 64], [0, 34.2, 97], materials.obsidian);
  beam(root, "monumentalCrownGoldReveal", [79, 0.28, 65], [0, 33.0, 97], materials.champagne);
  beam(root, "monumentalCrownUpper", [70, 1.6, 57], [0, 36.0, 97], materials.stone);
  beam(root, "monumentalCrownFloatingCap", [58, 0.9, 45], [0, 37.25, 99], materials.obsidian);
  beam(root, "monumentalCrownFrontBlade", [72, 0.7, 2.0], [0, 37.0, 67], materials.champagne);

  // Dramatic cantilevered wings, deliberately asymmetric but balanced.
  beam(root, "crownWestCantilever", [31, 1.15, 13], [-24, 32.1, 78], materials.obsidian, [0, 0, -0.055]);
  beam(root, "crownEastCantilever", [31, 1.15, 13], [24, 32.1, 116], materials.obsidian, [0, 0, 0.055]);
  beam(root, "crownWestEdge", [31, 0.18, 0.28], [-24, 31.45, 71.5], materials.champagne);
  beam(root, "crownEastEdge", [31, 0.18, 0.28], [24, 31.45, 122.5], materials.champagne);
}

function buildFacadeFins(root, materials) {
  // Deep vertical fins give the existing glass curtain wall a crafted,
  // couture-like rhythm and readable scale from street level.
  for (let i = 0; i < 13; i++) {
    const x = -30 + i * 5;
    const offset = (i % 2 === 0) ? 0 : 0.8;
    beam(root, "frontFacadeFin_" + i, [0.62, 31, 1.0],
      [x, 16.2, FRONT_Z - 0.9 - offset], i % 3 === 0 ? materials.champagne : materials.obsidian,
      [0, 0, i % 2 === 0 ? -0.035 : 0.035]);
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 9; i++) {
      const z = 77 + i * 5;
      beam(root, "sideFacadeFin_" + side + "_" + i, [1.0, 31, 0.62],
        [side * (HALF_W + 0.55), 16.2, z],
        i % 3 === 0 ? materials.champagne : materials.obsidian);
    }
  }
}

function buildSculpturalRibs(root, materials) {
  // Two giant diagonal ribs frame the glass volume like a piece of engineered art.
  beam(root, "westDiagonalRib", [3.1, 40, 3.1], [-29.5, 20.8, 75], materials.champagne, [0, 0, -0.19]);
  beam(root, "eastDiagonalRib", [3.1, 40, 3.1], [29.5, 20.8, 75], materials.champagne, [0, 0, 0.19]);
  beam(root, "rearDiagonalRibWest", [2.5, 37, 2.5], [-29.5, 19.5, 119], materials.obsidian, [0, 0, 0.16]);
  beam(root, "rearDiagonalRibEast", [2.5, 37, 2.5], [29.5, 19.5, 119], materials.obsidian, [0, 0, -0.16]);
}

export default {
  init(scene) {
    if (!scene || scene.getObjectByName(ROOT)) return;
    if (!scene.getObjectByName("lamboCityConferenceCenterDistrict")) return;

    const root = new THREE.Group();
    root.name = ROOT;
    scene.add(root);

    const materials = {
      obsidian: new THREE.MeshStandardMaterial({ color: 0x10151b, metalness: 0.82, roughness: 0.24 }),
      champagne: new THREE.MeshStandardMaterial({
        color: 0xc6a45b, metalness: 0.9, roughness: 0.2,
        emissive: 0x39270b, emissiveIntensity: 0.32
      }),
      light: new THREE.MeshStandardMaterial({
        color: 0xe9dfca, metalness: 0.38, roughness: 0.28,
        emissive: 0x55452c, emissiveIntensity: 0.12
      }),
      stone: new THREE.MeshStandardMaterial({ color: 0x777b7d, metalness: 0.42, roughness: 0.34 })
    };

    buildBladeTower(root, -27.5, 75, "frontWest", materials, -0.035);
    buildBladeTower(root, 27.5, 75, "frontEast", materials, 0.035);
    buildBladeTower(root, -27.5, 119, "rearWest", materials, 0.025);
    buildBladeTower(root, 27.5, 119, "rearEast", materials, -0.025);
    buildFrontPortal(root, materials);
    buildCrown(root, materials);
    buildFacadeFins(root, materials);
    buildSculpturalRibs(root, materials);

    this._root = root;
  },
  update() {}
};
