import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Additive architectural detailing for the three existing west-side storefronts.
// The original buildings, positions, street, sidewalks, Club Vista identity and
// marina geometry remain owned by marina.js and are not rebuilt here.
// These are presentation meshes only; store interaction and collision stay separate.

const STOREFRONTS = [
  {
    id: "club-vista",
    x: -20,
    title: "CLUB VISTA",
    subtitle: "PRIVATE WATERFRONT CLUB",
    accent: 0x557f79,
    accentCss: "#a9c1ad"
  },
  {
    id: "music-store",
    x: -32,
    title: "STORE",
    subtitle: "MUSIC • BEATS • RELEASES",
    accent: 0x8a5d50,
    accentCss: "#c69b7c"
  },
  {
    id: "producer-store",
    x: -44,
    title: "STORE",
    subtitle: "SOUND KITS • PRESETS",
    accent: 0x9a8057,
    accentCss: "#d5bd8d"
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
    addBox(root, "window-display-plinth-" + store.id + "-" + side, [0.72, 0.72, 0.52],
      [x, 1.55, FRONT_Z + 0.22], dark);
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
