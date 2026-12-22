// LAMBO CITY — immersive auditorium architecture, additive to the existing Convention Center.
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ROOT = "lamboCityConventionCenterAuditoriumArchitecture";
const CENTER_Z = 97;

function addBox(parent, name, size, position, material, options = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.name = name;
  mesh.position.set(...position);
  mesh.castShadow = options.castShadow ?? false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function addRail(parent, name, x, y, z, width, depth, glass, trim, rotation = 0) {
  const panel = addBox(parent, name + "_glass", [width, 1.05, depth], [x, y + 0.72, z], glass);
  const top = addBox(parent, name + "_top", [width + 0.12, 0.12, depth + 0.12], [x, y + 1.3, z], trim);
  const base = addBox(parent, name + "_base", [width + 0.12, 0.12, depth + 0.12], [x, y + 0.12, z], trim);
  panel.rotation.y = rotation;
  top.rotation.y = rotation;
  base.rotation.y = rotation;
}

function disposeTree(root) {
  root.traverse(object => {
    object.geometry?.dispose?.();
    const materials = Array.isArray(object.material) ? object.material : object.material ? [object.material] : [];
    materials.forEach(material => material.dispose?.());
  });
}

export default {
  init(scene) {
    if (!scene || scene.getObjectByName(ROOT)) return;
    if (!scene.getObjectByName("lamboCityConferenceCenterDistrict")) return;
    if (!scene.getObjectByName("lamboCityConventionCenterEventHall")) return;

    const root = new THREE.Group();
    root.name = ROOT;
    scene.add(root);

    const obsidian = new THREE.MeshStandardMaterial({ color: 0x111820, metalness: 0.82, roughness: 0.24 });
    const champagne = new THREE.MeshStandardMaterial({
      color: 0xc7a66a, metalness: 0.88, roughness: 0.22,
      emissive: 0x3a270d, emissiveIntensity: 0.36
    });
    const warmStone = new THREE.MeshStandardMaterial({ color: 0xaaa18f, metalness: 0.22, roughness: 0.42 });
    const velvet = new THREE.MeshStandardMaterial({ color: 0x252a32, metalness: 0.18, roughness: 0.68 });
    const glass = new THREE.MeshPhysicalMaterial({
      color: 0xb8d8e4, metalness: 0.18, roughness: 0.12,
      transparent: true, opacity: 0.28, transmission: 0.18,
      thickness: 0.12, depthWrite: false
    });
    const glow = new THREE.MeshStandardMaterial({
      color: 0xf5dba5, emissive: 0xe8b963, emissiveIntensity: 1.15,
      metalness: 0.45, roughness: 0.26
    });
    const screen = new THREE.MeshStandardMaterial({
      color: 0x263747, emissive: 0x31536a, emissiveIntensity: 0.62,
      metalness: 0.35, roughness: 0.28
    });

    // Two real elevated side galleries: each level has its own deck, glass edge and gold reveal.
    for (const side of [-1, 1]) {
      for (let level = 0; level < 2; level += 1) {
        const deckY = level === 0 ? 6.55 : 10.55;
        for (let segment = 0; segment < 8; segment += 1) {
          // Match the seat banks and keep the complete new gallery in front of the
          // existing interior gallery slab, whose front edge begins at z = 98.
          const z = 89 + segment * 1.1;
          const curve = 1.4 * Math.sin((segment / 7) * Math.PI);
          const x = side * (22.5 + curve);
          const rotation = side * (0.22 * Math.cos((segment / 7) * Math.PI));
          const deck = addBox(root, "auditoriumGalleryDeck_" + side + "_" + level + "_" + segment,
            [7.4, 0.48, 2.45], [x, deckY, z], obsidian, { castShadow: true });
          deck.rotation.y = rotation;
          const reveal = addBox(root, "auditoriumGalleryGoldReveal_" + side + "_" + level + "_" + segment,
            [7.5, 0.12, 2.5], [x, deckY - 0.28, z], champagne);
          reveal.rotation.y = rotation;
          addRail(root, "auditoriumGalleryRail_" + side + "_" + level + "_" + segment,
            side * (26.2 + curve), deckY - 0.54, z, 0.16, 2.3, glass, champagne, rotation);
          const fascia = addBox(root, "auditoriumGalleryFascia_" + side + "_" + level + "_" + segment,
            [7.5, 0.72, 2.5], [x, deckY - 0.54, z], velvet);
          fascia.rotation.y = rotation;
          const fasciaLine = addBox(root, "auditoriumGalleryFasciaLine_" + side + "_" + level + "_" + segment,
            [0.12, 0.12, 2.35], [side * (26.72 + curve), deckY - 0.78, z], glow);
          fasciaLine.rotation.y = rotation;
        }
      }

      // Private VIP viewing suites sit above the galleries without closing the sightlines.
      const suiteX = side * 23.6;
      addBox(root, "auditoriumVIPSuiteFloor_" + side, [7.2, 0.28, 6.8],
        [suiteX, 14.55, 99], warmStone);
      addBox(root, "auditoriumVIPSuiteBack_" + side, [0.18, 3.0, 6.8],
        [side * 27.1, 16.1, 99], glass);
      addBox(root, "auditoriumVIPSuiteCanopy_" + side, [7.8, 0.32, 7.4],
        [suiteX, 17.75, 99], obsidian);
      addBox(root, "auditoriumVIPSuiteCanopyReveal_" + side, [7.9, 0.1, 7.5],
        [suiteX, 17.55, 99], champagne);
      for (const edge of [-1, 1]) {
        addBox(root, "auditoriumVIPSuiteColumn_" + side + "_" + edge, [0.24, 3.0, 0.24],
          [suiteX + edge * 3.45, 16.1, 95.8], champagne);
        addBox(root, "auditoriumVIPSuiteColumnRear_" + side + "_" + edge, [0.24, 3.0, 0.24],
          [suiteX + edge * 3.45, 16.1, 102.2], champagne);
      }

      // Vertical media blades on both sides of the room, angled toward the audience.
      const media = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 6.8), screen);
      media.name = "auditoriumSideMediaBlade_" + side;
      media.position.set(side * 30.5, 13.1, 96.5);
      media.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      root.add(media);
      addBox(root, "auditoriumSideMediaFrameTop_" + side,
        [0.22, 0.18, 5.7], [side * 30.72, 16.75, 96.5], champagne);
      addBox(root, "auditoriumSideMediaFrameBottom_" + side,
        [0.22, 0.18, 5.7], [side * 30.72, 9.45, 96.5], champagne);
      for (const edge of [-1, 1]) {
        addBox(root, "auditoriumSideMediaFrameEdge_" + side + "_" + edge,
          [0.22, 7.3, 0.18], [side * 30.72, 13.1, 96.5 + edge * 2.85], champagne);
      }
    }

    // A monumental proscenium frames the existing presentation wall and stage; it does not replace them.
    addBox(root, "auditoriumProsceniumLeft", [0.9, 14.5, 1.1], [-14.2, 9.4, 117.6], champagne);
    addBox(root, "auditoriumProsceniumRight", [0.9, 14.5, 1.1], [14.2, 9.4, 117.6], champagne);
    addBox(root, "auditoriumProsceniumHeader", [29.3, 0.95, 1.2], [0, 16.7, 117.6], obsidian);
    addBox(root, "auditoriumProsceniumHeaderReveal", [28.8, 0.13, 1.25], [0, 16.18, 117.6], glow);

    // Layered overhead halo rings and ceiling coffers create a cinematic roof volume.
    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xc6a15d, emissive: 0xb98536, emissiveIntensity: 0.72,
      metalness: 0.82, roughness: 0.24
    });
    for (let index = 0; index < 3; index += 1) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(10.5 + index * 4.2, index === 1 ? 0.12 : 0.075, 6, 64),
        index === 1 ? glow : ringMaterial
      );
      ring.name = "auditoriumCeilingHalo_" + index;
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, 25.3 - index * 0.12, CENTER_Z + 1);
      root.add(ring);
    }
    for (let index = 0; index < 7; index += 1) {
      addBox(root, "auditoriumCeilingCoffer_" + index, [0.16, 0.16, 35],
        [-24 + index * 8, 24.3, CENTER_Z], obsidian);
    }

    // A warm, polished arrival threshold reinforces the lobby-to-auditorium transition.
    addBox(root, "auditoriumArrivalThreshold", [32, 0.16, 2.2],
      [0, 2.32, 74.8], champagne);
    addBox(root, "auditoriumArrivalRunner", [22, 0.08, 2.8],
      [0, 2.24, 76.2], warmStone);
    for (const side of [-1, 1]) {
      addBox(root, "auditoriumArrivalPortalPier_" + side, [0.7, 9.5, 0.8],
        [side * 16.2, 7.1, 75.2], obsidian);
      addBox(root, "auditoriumArrivalPortalReveal_" + side, [0.12, 9.4, 0.9],
        [side * 15.82, 7.1, 75.2], champagne);
    }

    this._root = root;
  },

  dispose() {
    if (this._root?.parent) this._root.parent.remove(this._root);
    if (this._root) disposeTree(this._root);
    this._root = null;
  },

  update() {}
};
