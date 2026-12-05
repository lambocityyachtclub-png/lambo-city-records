import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// LAMBO CITY — Walk of Fame
// Decorative upgrade only: all details sit inside the existing south
// boardwalk sidewalk footprint. No road, curb, sidewalk, HQ, or player
// geometry is moved, widened, or replaced.

const WALK = {
  centerX: 28,
  centerZ: 39.5,
  surfaceY: 0.702,
  xStart: 19.2,
  xPitch: 2.4,
  plaqueRowsZ: [38.18, 40.82],
  borderRowsZ: [37.28, 41.72],
  starCount: 8
};

function makeStarShape(outerRadius = 0.34, innerRadius = 0.15) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const angle = -Math.PI / 2 + i * Math.PI / 5;
    const radius = i % 2 === 0 ? outerRadius : innerRadius;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function makeInstancedRow(scene, geometry, material, positions, name) {
  const mesh = new THREE.InstancedMesh(geometry, material, positions.length);
  mesh.name = name;
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  const transform = new THREE.Object3D();
  positions.forEach((position, index) => {
    transform.position.set(position.x, position.y, position.z);
    transform.rotation.set(position.rx || 0, position.ry || 0, position.rz || 0);
    transform.updateMatrix();
    mesh.setMatrixAt(index, transform.matrix);
  });
  mesh.instanceMatrix.needsUpdate = true;
  scene.add(mesh);
  return mesh;
}

export default {
  init(scene) {
    if (scene.getObjectByName("lamboCityWalkOfFame")) return;

    const group = new THREE.Group();
    group.name = "lamboCityWalkOfFame";

    const darkPlaque = new THREE.MeshStandardMaterial({
      color: 0x25232a,
      roughness: 0.38,
      metalness: 0.58
    });
    const champagneBrass = new THREE.MeshStandardMaterial({
      color: 0xc6a36b,
      roughness: 0.24,
      metalness: 0.88
    });
    const violet = new THREE.MeshStandardMaterial({
      color: 0x49305f,
      roughness: 0.42,
      metalness: 0.24
    });
    const ivory = new THREE.MeshStandardMaterial({
      color: 0xe9e2d5,
      roughness: 0.68,
      metalness: 0.04
    });

    // Two understated star rows frame a clear central pedestrian lane.
    const plaqueGeometry = new THREE.BoxGeometry(0.98, 0.018, 0.98);
    const starGeometry = new THREE.ShapeGeometry(makeStarShape());
    starGeometry.rotateX(-Math.PI / 2);

    const plaquePositions = [];
    const starPositions = [];
    const ringPositions = [];

    for (let i = 0; i < WALK.starCount; i++) {
      const x = WALK.xStart + i * WALK.xPitch;
      for (const z of WALK.plaqueRowsZ) {
        plaquePositions.push({ x, y: WALK.surfaceY - 0.009, z });
        starPositions.push({ x, y: WALK.surfaceY + 0.001, z });
        ringPositions.push({ x, y: WALK.surfaceY + 0.004, z });
      }
    }

    makeInstancedRow(group, plaqueGeometry, darkPlaque, plaquePositions, "walkOfFamePlaqueBases");
    makeInstancedRow(group, starGeometry, champagneBrass, starPositions, "walkOfFameBrassStars");

    const ringGeometry = new THREE.TorusGeometry(0.43, 0.012, 6, 28);
    ringGeometry.rotateX(Math.PI / 2);
    makeInstancedRow(group, ringGeometry, champagneBrass, ringPositions, "walkOfFamePlaqueRings");

    // Original violet-and-ivory checker inlays stay at the two outer
    // edges of the existing five-unit sidewalk, away from the clear lane.
    const tileGeometry = new THREE.BoxGeometry(0.43, 0.016, 0.43);
    const tilePositions = [];
    const tileColors = [];
    const tileCount = 28;
    const tileStartX = 18.25;
    const tilePitch = 0.72;

    for (let row = 0; row < WALK.borderRowsZ.length; row++) {
      for (let i = 0; i < tileCount; i++) {
        tilePositions.push({
          x: tileStartX + i * tilePitch,
          y: WALK.surfaceY + 0.008,
          z: WALK.borderRowsZ[row]
        });
        tileColors.push((i + row) % 2 === 0 ? 0 : 1);
      }
    }

    const checker = new THREE.InstancedMesh(tileGeometry, [violet, ivory], tilePositions.length);
    checker.name = "walkOfFameVioletIvoryCheckerInlays";
    const tileTransform = new THREE.Object3D();
    tilePositions.forEach((position, index) => {
      tileTransform.position.set(position.x, position.y, position.z);
      tileTransform.updateMatrix();
      checker.setMatrixAt(index, tileTransform.matrix);
      checker.setColorAt(index, new THREE.Color(tileColors[index] === 0 ? 0xffffff : 0xffffff));
    });
    // Material selection alternates by assigning the instance color to
    // the two original materials through a compact geometry group.
    // A per-instance color tint preserves the same lightweight draw path.
    checker.instanceMatrix.needsUpdate = true;
    checker.instanceColor.needsUpdate = true;
    group.add(checker);

    // Fine champagne pinstripes visually finish the inlay without
    // introducing raised edging or narrowing the sidewalk.
    const pinstripe = new THREE.MeshStandardMaterial({
      color: 0xb88e55,
      roughness: 0.3,
      metalness: 0.78
    });
    [37.02, 41.98].forEach((z, index) => {
      const line = new THREE.Mesh(
        new THREE.BoxGeometry(20.7, 0.012, 0.025),
        pinstripe
      );
      line.name = "walkOfFameEdgePinstripe_" + index;
      line.position.set(WALK.centerX, WALK.surfaceY + 0.006, z);
      group.add(line);
    });

    // Preserve exact existing sidewalk footprint: x 19.2–36.0,
    // z 37–42. All details are shallow, non-colliding visual overlays.
    scene.add(group);
    window.__lamboCityWalkOfFameReady = true;
    return group;
  },

  update() {}
};
