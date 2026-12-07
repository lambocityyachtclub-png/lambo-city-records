import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Additive architectural detailing for the three existing west-side storefronts.
// The original buildings, positions, street, sidewalks, and marina geometry
// remain owned by marina.js and are not rebuilt here. The Club Vista facade
// is visually converted to the LAMBO CITY Arcade; other storefronts stay intact.
// These are presentation meshes only; store interaction and collision stay separate.

const STOREFRONTS = [
  {
    id: "club-vista",
    x: -20,
    title: "LAMBO CITY ARCADE",
    subtitle: "CHESS • SOCIAL GAMES • CHALLENGES",
    accent: 0x315b85,
    accentCss: "#d6e0ec",
    leather: 0x253343,
    leatherBase: "#202b38",
    motif: "#b58b52",
    strap: 0x151d27,
    stitch: "#e2d1b1"
  },
  {
    id: "music-store",
    x: -32,
    title: "STORE",
    subtitle: "MUSIC • BEATS • RELEASES",
    accent: 0x8a5d50,
    accentCss: "#c69b7c",
    leather: 0x663b2e,
    leatherBase: "#4e2b23",
    motif: "#c59a72",
    strap: 0x2b1915,
    stitch: "#d7b08a"
  },
  {
    id: "producer-store",
    x: -44,
    title: "STORE",
    subtitle: "SOUND KITS • PRESETS",
    accent: 0x9a8057,
    accentCss: "#d5bd8d",
    leather: 0x775a36,
    leatherBase: "#5b4329",
    motif: "#d0b98a",
    strap: 0x342719,
    stitch: "#e0c99b"
  }
];

const FRONT_Z = 37.085;

function makeSignTexture(title, subtitle, accentCss) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 1024, 256);
  gradient.addColorStop(0, "#0b0b0a");
  gradient.addColorStop(0.55, "#29231a");
  gradient.addColorStop(1, "#090909");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 256);

  ctx.save();
  ctx.globalAlpha = 0.09;
  ctx.strokeStyle = "#e4d2ad";
  ctx.lineWidth = 1;
  for (let x = 18; x < 1024; x += 18) {
    ctx.beginPath(); ctx.moveTo(x, 16); ctx.lineTo(x, 240); ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = accentCss;
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, 1000, 232);
  ctx.globalAlpha = 1;

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = accentCss;
  ctx.shadowBlur = 3;
  ctx.fillStyle = "#f4ead6";
  ctx.font = title.length > 12 ? "500 66px Georgia, serif" : "500 82px Georgia, serif";
  ctx.fillText(title, 512, 104, 940);
  ctx.shadowBlur = 0;
  ctx.fillStyle = accentCss;
  ctx.font = "600 25px Arial, sans-serif";
  ctx.letterSpacing = "5px";
  ctx.fillText(subtitle, 512, 190, 940);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function addBox(parent, name, size, position, material) {
  const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(size[0], size[1], size[2]),
    material
  );
  mesh.name = name;
  mesh.position.set(position[0], position[1], position[2]);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeLeatherPatternTexture(baseColor, motifColor) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);

  // Original LAMBO CITY atelier checker: bold alternating leather panels,
  // tuned to each storefront's own color family rather than a copied monogram.
  const checkerSize = 64;
  ctx.save();
  ctx.globalAlpha = 0.78;
  ctx.fillStyle = motifColor;
  for (let row = 0; row < 8; row++) {
    for (let column = 0; column < 8; column++) {
      if ((row + column) % 2 === 0) {
        ctx.fillRect(column * checkerSize, row * checkerSize, checkerSize, checkerSize);
      }
    }
  }
  ctx.restore();

  // Fine leather grain sits over the color blocks so the checker reads as
  // crafted, tactile leather rather than a flat printed graphic.
  ctx.save();
  ctx.strokeStyle = "rgba(245, 226, 194, 0.12)";
  ctx.lineWidth = 1;
  for (let y = 2; y < 512; y += 5) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + 1);
    ctx.stroke();
  }
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeRoundedCaseGeometry(width, height, depth) {
  const radius = Math.min(0.11, width * 0.09, height * 0.12);
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2 + radius, -height / 2);
  shape.lineTo(width / 2 - radius, -height / 2);
  shape.quadraticCurveTo(width / 2, -height / 2, width / 2, -height / 2 + radius);
  shape.lineTo(width / 2, height / 2 - radius);
  shape.quadraticCurveTo(width / 2, height / 2, width / 2 - radius, height / 2);
  shape.lineTo(-width / 2 + radius, height / 2);
  shape.quadraticCurveTo(-width / 2, height / 2, -width / 2, height / 2 - radius);
  shape.lineTo(-width / 2, -height / 2 + radius);
  shape.quadraticCurveTo(-width / 2, -height / 2, -width / 2 + radius, -height / 2);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    steps: 1,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.025,
    bevelThickness: 0.025,
    curveSegments: 6
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function addCaseStitching(parent, name, width, height, frontZ, color) {
  const positions = [];
  const inset = 0.105;
  const addDash = (x1, y1, x2, y2) => {
    positions.push(x1, y1, frontZ, x2, y2, frontZ);
  };
  const countX = Math.max(5, Math.floor(width * 15));
  const countY = Math.max(4, Math.floor(height * 12));
  for (let i = 0; i < countX; i++) {
    const x = -width / 2 + inset + (width - inset * 2) * (i / (countX - 1));
    addDash(x, height / 2 - inset, x + 0.018, height / 2 - inset);
    addDash(x, -height / 2 + inset, x + 0.018, -height / 2 + inset);
  }
  for (let i = 0; i < countY; i++) {
    const y = -height / 2 + inset + (height - inset * 2) * (i / (countY - 1));
    addDash(-width / 2 + inset, y, -width / 2 + inset, y + 0.018);
    addDash(width / 2 - inset, y, width / 2 - inset, y + 0.018);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  const stitches = new THREE.LineSegments(
    geometry,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.9 })
  );
  stitches.name = name + "-hand-stitching";
  parent.add(stitches);
}

function addTravelCase(parent, name, options) {
  const { width, height, depth, position, leather, strap, brass, stitch, scale = 1 } = options;
  const group = new THREE.Group();
  group.name = name;
  group.position.set(position[0], position[1], position[2]);
  parent.add(group);

  const body = new THREE.Mesh(makeRoundedCaseGeometry(width, height, depth), leather);
  body.name = name + "-rounded-leather-shell";
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const front = depth / 2 + 0.045;
  const strapWidth = 0.085 * scale;
  for (const side of [-1, 1]) {
    addBox(group, name + "-wraparound-strap-" + side,
      [strapWidth, height * 0.9, 0.055 * scale],
      [side * width * 0.27, 0, front], strap);
    addBox(group, name + "-strap-anchor-" + side,
      [strapWidth * 1.55, 0.11 * scale, 0.065 * scale],
      [side * width * 0.27, -height * 0.2, front + 0.02], brass);
  }

  addBox(group, name + "-front-clasp",
    [0.22 * scale, 0.17 * scale, 0.07 * scale],
    [0, -0.015 * scale, front + 0.035], brass);
  addBox(group, name + "-clasp-inset",
    [0.105 * scale, 0.065 * scale, 0.012 * scale],
    [0, -0.015 * scale, front + 0.075], strap);

  for (const xSide of [-1, 1]) {
    for (const ySide of [-1, 1]) {
      addBox(group, name + "-corner-guard-" + xSide + "-" + ySide,
        [0.15 * scale, 0.15 * scale, 0.065 * scale],
        [xSide * (width / 2 - 0.075 * scale), ySide * (height / 2 - 0.075 * scale), front + 0.03], brass);
      const rivet = new THREE.Mesh(
        new THREE.SphereGeometry(0.025 * scale, 8, 6),
        brass
      );
      rivet.name = name + "-corner-rivet-" + xSide + "-" + ySide;
      rivet.position.set(
        xSide * (width / 2 - 0.075 * scale),
        ySide * (height / 2 - 0.075 * scale),
        front + 0.072 * scale
      );
      group.add(rivet);
    }
  }

  const handleMount = brass;
  for (const side of [-1, 1]) {
    addBox(group, name + "-handle-mount-" + side,
      [0.11 * scale, 0.07 * scale, 0.075 * scale],
      [side * 0.15 * scale, height / 2 + 0.025 * scale, 0], handleMount);
  }
  const handle = new THREE.Mesh(
    new THREE.TorusGeometry(0.16 * scale, 0.027 * scale, 6, 14, Math.PI),
    brass
  );
  handle.name = name + "-arched-carry-handle";
  handle.position.set(0, height / 2 + 0.09 * scale, 0);
  group.add(handle);

  addCaseStitching(group, name, width, height, front + 0.055, stitch);
  return group;
}

function addTrunkShowcase(parent, store, x, side, materials) {
  const showcase = new THREE.Group();
  showcase.name = "lcTrunkShowcase-" + store.id + "-" + side;
  showcase.position.x = x;
  parent.add(showcase);

  addTravelCase(showcase, "lcHeritageTrunk-" + store.id + "-" + side, {
    width: 1.34,
    height: 0.78,
    depth: 0.62,
    position: [-0.2, 2.39, FRONT_Z + 0.54],
    leather: materials.leather,
    strap: materials.strap,
    brass: materials.brass,
    stitch: materials.stitch
  });

  addTravelCase(showcase, "lcVanityCase-" + store.id + "-" + side, {
    width: 0.62,
    height: 0.48,
    depth: 0.43,
    position: [0.49, 2.89, FRONT_Z + 0.56],
    leather: materials.leather,
    strap: materials.strap,
    brass: materials.brass,
    stitch: materials.stitch,
    scale: 0.68
  });
}


function addArcadeChessDisplay(parent, name, x) {
  // Static presentation only: a crafted chess display, not a playable game.
  const boardBase = addBox(
    parent,
    name + "-chess-table",
    [0.98, 0.07, 0.98],
    [x, 2.075, FRONT_Z + 0.29],
    new THREE.MeshStandardMaterial({ color: 0x242a32, roughness: 0.58, metalness: 0.18 })
  );

  const squareGeometry = new THREE.BoxGeometry(0.105, 0.035, 0.105);
  const squareMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.76 });
  const squares = new THREE.InstancedMesh(squareGeometry, squareMaterial, 64);
  const dummy = new THREE.Object3D();
  const ivory = new THREE.Color(0xe8ddc8);
  const graphite = new THREE.Color(0x283342);
  let index = 0;
  for (let row = 0; row < 8; row++) {
    for (let column = 0; column < 8; column++) {
      dummy.position.set(
        x + (column - 3.5) * 0.105,
        2.13,
        FRONT_Z + 0.29 + (row - 3.5) * 0.105
      );
      dummy.updateMatrix();
      squares.setMatrixAt(index, dummy.matrix);
      squares.setColorAt(index, (row + column) % 2 === 0 ? ivory : graphite);
      index++;
    }
  }
  squares.name = name + "-checkerboard";
  squares.instanceMatrix.needsUpdate = true;
  if (squares.instanceColor) squares.instanceColor.needsUpdate = true;
  parent.add(squares);

  const pieceGeometry = new THREE.CylinderGeometry(0.035, 0.055, 0.12, 6);
  const pieceMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.48,
    metalness: 0.12
  });
  const pieces = new THREE.InstancedMesh(pieceGeometry, pieceMaterial, 16);
  let pieceIndex = 0;
  for (const row of [1, 6]) {
    for (let column = 0; column < 8; column++) {
      dummy.position.set(
        x + (column - 3.5) * 0.105,
        2.22,
        FRONT_Z + 0.29 + (row - 3.5) * 0.105
      );
      dummy.updateMatrix();
      pieces.setMatrixAt(pieceIndex, dummy.matrix);
      pieces.setColorAt(pieceIndex, row === 1 ? ivory : graphite);
      pieceIndex++;
    }
  }
  pieces.name = name + "-static-chess-pieces";
  pieces.instanceMatrix.needsUpdate = true;
  if (pieces.instanceColor) pieces.instanceColor.needsUpdate = true;
  parent.add(pieces);
  return boardBase;
}

function addStorefront(scene, store) {
  const root = new THREE.Group();
  root.name = "lcStorefrontDetails-" + store.id;
  root.position.set(store.x, 0, 0);
  scene.add(root);

  const dark = new THREE.MeshStandardMaterial({
    color: 0x211b14,
    roughness: 0.62,
    metalness: 0.12
  });
  const blackGlass = new THREE.MeshPhysicalMaterial({
    color: 0x182128,
    roughness: 0.17,
    metalness: 0.16,
    clearcoat: 0.96,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.78
  });
  const brass = new THREE.MeshStandardMaterial({
    color: 0xb58b52,
    roughness: 0.31,
    metalness: 0.74
  });
  const accent = new THREE.MeshStandardMaterial({
    color: store.accent,
    emissive: store.accent,
    emissiveIntensity: 0.22,
    roughness: 0.34,
    metalness: 0.34
  });
  const warmDisplay = new THREE.MeshStandardMaterial({
    color: 0x9d7540,
    emissive: 0x392817,
    emissiveIntensity: 0.2,
    roughness: 0.34,
    metalness: 0.42
  });
  const leatherTexture = makeLeatherPatternTexture(store.leatherBase, store.motif);
  const leather = new THREE.MeshPhysicalMaterial({
    color: store.leather,
    map: leatherTexture,
    roughness: 0.48,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.42
  });
  const caseStrap = new THREE.MeshStandardMaterial({
    color: store.strap,
    roughness: 0.72,
    metalness: 0.02
  });

  // Dark architectural field sits over the original solid storefront wall.
  addBox(root, "facade-" + store.id, [9.55, 4.95, 0.12], [0, 3.65, FRONT_Z], dark);

  // Framed display windows with shallow shelves and restrained emissive edges.
  for (const side of [-1, 1]) {
    const x = side * 2.85;
    addBox(root, "display-back-" + store.id + "-" + side, [2.65, 3.45, 0.07], [x, 3.0, FRONT_Z + 0.075], dark);
    addBox(root, "display-glass-" + store.id + "-" + side, [2.48, 3.28, 0.035], [x, 3.0, FRONT_Z + 0.13], blackGlass);

    for (const edge of [-1, 1]) {
      addBox(root, "window-frame-" + store.id + "-" + side + "-" + edge,
        [0.075, 3.62, 0.12], [x + edge * 1.36, 3.0, FRONT_Z + 0.16], brass);
    }
    addBox(root, "window-top-" + store.id + "-" + side, [2.8, 0.075, 0.12],
      [x, 4.82, FRONT_Z + 0.16], brass);
    addBox(root, "window-shelf-" + store.id + "-" + side, [2.2, 0.1, 0.42],
      [x, 2.0, FRONT_Z + 0.23], warmDisplay);
    // A furniture-scale atelier console replaces the tiny generic plinth.
    addBox(root, "window-display-plinth-" + store.id + "-" + side, [1.82, 0.46, 0.82],
      [x, 1.68, FRONT_Z + 0.26], dark);
    addBox(root, "atelier-console-front-" + store.id + "-" + side, [1.58, 0.25, 0.045],
      [x, 1.67, FRONT_Z + 0.705], warmDisplay);
    addBox(root, "atelier-console-drawer-line-" + store.id + "-" + side, [1.48, 0.025, 0.025],
      [x, 1.75, FRONT_Z + 0.735], brass);
    addBox(root, "atelier-console-handle-" + store.id + "-" + side, [0.24, 0.045, 0.055],
      [x, 1.65, FRONT_Z + 0.75], brass);
    for (const footSide of [-1, 1]) {
      for (const depthSide of [-1, 1]) {
        addBox(root, "atelier-console-foot-" + store.id + "-" + side + "-" + footSide + "-" + depthSide,
          [0.11, 0.25, 0.11],
          [x + footSide * 0.72, 1.32, FRONT_Z + 0.26 + depthSide * 0.29], brass);
      }
    }
    if (store.id === "club-vista") {
      addArcadeChessDisplay(root, "arcade-chess-" + side, x);
    } else {
      addTrunkShowcase(root, store, x, side, {
        leather, strap: caseStrap, brass, stitch: store.stitch
      });
    }
    addBox(root, "window-accent-" + store.id + "-" + side, [0.045, 2.9, 0.045],
      [x + side * 1.18, 3.0, FRONT_Z + 0.19], accent);
  }

  // Central entry portal: visual door and hardware, without changing collision.
  addBox(root, "door-surround-left-" + store.id, [0.14, 4.45, 0.2],
    [-1.12, 2.82, FRONT_Z + 0.18], brass);
  addBox(root, "door-surround-right-" + store.id, [0.14, 4.45, 0.2],
    [1.12, 2.82, FRONT_Z + 0.18], brass);
  addBox(root, "door-surround-top-" + store.id, [2.38, 0.14, 0.2],
    [0, 5.04, FRONT_Z + 0.18], brass);
  addBox(root, "entry-glass-" + store.id, [1.98, 4.16, 0.045],
    [0, 2.8, FRONT_Z + 0.21], blackGlass);
  addBox(root, "door-center-seam-" + store.id, [0.035, 4.0, 0.05],
    [0, 2.8, FRONT_Z + 0.25], brass);

  for (const side of [-1, 1]) {
    addBox(root, "door-handle-" + store.id + "-" + side, [0.055, 0.72, 0.075],
      [side * 0.42, 2.75, FRONT_Z + 0.29], brass);
  }

  // A shallow crafted canopy and warm soffit line create a more deliberate arrival.
  addBox(root, "canopy-soffit-" + store.id, [9.65, 0.16, 1.05],
    [0, 5.18, 36.58], dark);
  addBox(root, "canopy-front-band-" + store.id, [9.82, 0.12, 0.12],
    [0, 5.12, 37.08], brass);
  addBox(root, "canopy-underlight-" + store.id, [8.9, 0.025, 0.045],
    [0, 5.075, 36.9], accent);

  // Storefront pilasters and base trim make the three existing boxes read as
  // intentional retail architecture without adding lights or heavy geometry.
  for (const side of [-1, 1]) {
    addBox(root, "facade-pilaster-" + store.id + "-" + side, [0.2, 7.15, 0.22],
      [side * 4.72, 4.35, FRONT_Z + 0.12], brass);
  }
  addBox(root, "store-base-trim-" + store.id, [9.55, 0.22, 0.28],
    [0, 0.78, FRONT_Z + 0.13], brass);
  addBox(root, "store-canopy-edge-" + store.id, [9.8, 0.11, 0.22],
    [0, 5.12, 37.02], accent);
  addBox(root, "entry-threshold-" + store.id, [2.65, 0.12, 1.05],
    [0, 0.76, 38.05], dark);
  addBox(root, "threshold-accent-" + store.id, [2.45, 0.035, 0.08],
    [0, 0.84, 38.48], accent);

  const signTexture = makeSignTexture(store.title, store.subtitle, store.accentCss);
  addBox(root, "sign-housing-" + store.id, [8.2, 1.48, 0.12],
    [0, 6.8, 37.13], brass);
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 1.3),
    new THREE.MeshBasicMaterial({ map: signTexture, toneMapped: false })
  );
  sign.name = "store-sign-" + store.id;
  sign.position.set(0, 6.8, 37.205);
  root.add(sign);

  const signGlow = new THREE.Mesh(
    new THREE.BoxGeometry(7.7, 0.035, 0.045),
    accent
  );
  signGlow.name = "store-sign-accent-" + store.id;
  signGlow.position.set(0, 6.08, 37.17);
  root.add(signGlow);

  return root;
}

export default {
  init(scene) {
    if (!scene || scene.getObjectByName("lcWaterfrontStorefrontDetails")) return null;

    const root = new THREE.Group();
    root.name = "lcWaterfrontStorefrontDetails";
    scene.add(root);

    for (const store of STOREFRONTS) {
      const detail = addStorefront(root, store);
      detail.position.set(store.x, 0, 0);
    }

    return root;
  },

  update() {}
};
