// LAMBO CITY — HERO character visual
// Three.js r160 compatible. The parent NPC group owns world position/rotation.
// This module creates visuals only; it does not create lights, controls, or world logic.

export function createHeroModel(THREE) {
  if (!THREE) throw new Error("Three.js is required to build HERO.");

  const hero = new THREE.Group();
  hero.name = "HERO_visual";

  const mat = (color, roughness = 0.8, metalness = 0) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });

  const skin = mat("#7A4B2F", 0.72);
  const hair = mat("#1A1210", 0.88);
  const bandanaMat = mat("#111114", 0.82);
  const bandanaWhite = mat("#E8E2D8", 0.72);
  const blonde = mat("#C99A45", 0.72);
  const jacket = mat("#101114", 0.42, 0.08);
  const leatherHighlight = mat("#292A2E", 0.34, 0.12);
  const red = mat("#D71920", 0.34, 0.08);
  const lime = mat("#B8E52D", 0.42, 0.04);
  const shirt = mat("#F2F2F2", 0.82);
  const denim = mat("#1B3A6B", 0.88);
  const white = mat("#F4F4F4", 0.48);
  const frameWhite = mat("#FFFFFF", 0.22);
  const black = mat("#0A0A0A", 0.28);
  const gold = new THREE.MeshStandardMaterial({
    color: "#D4A82A", metalness: 0.9, roughness: 0.25
  });
  const seam = mat("#B99A6B", 0.9);
  const darkStrap = mat("#171717", 0.65);

  const addMesh = (parent, geometry, material, position, name) => {
    const mesh = new THREE.Mesh(geometry, material);
    if (position) mesh.position.set(position[0], position[1], position[2]);
    if (name) mesh.name = name;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const sphere = (parent, material, position, scale, name, segments = 12) => {
    const mesh = addMesh(parent,
      new THREE.SphereGeometry(1, segments, Math.max(8, segments - 2)),
      material, position, name);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    return mesh;
  };
  const box = (parent, material, position, size, name, bevel = false) => {
    const geometry = bevel && THREE.BoxGeometry
      ? new THREE.BoxGeometry(size[0], size[1], size[2], 1, 1, 1)
      : new THREE.BoxGeometry(size[0], size[1], size[2]);
    return addMesh(parent, geometry, material, position, name);
  };
  const rodBetween = (parent, material, a, b, radius, name, radial = 7) => {
    const start = new THREE.Vector3(...a);
    const end = new THREE.Vector3(...b);
    const delta = new THREE.Vector3().subVectors(end, start);
    const mesh = addMesh(parent,
      new THREE.CylinderGeometry(radius * 0.82, radius, delta.length(), radial),
      material, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], name);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), delta.normalize());
    return mesh;
  };
  const makeTextTexture = (lines, options = {}) => {
    const canvas = document.createElement("canvas");
    canvas.width = options.width || 512;
    canvas.height = options.height || 256;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = options.color || "#FFFFFF";
    ctx.font = options.font || "900 90px Arial";
    const lineGap = options.lineGap || 86;
    const startY = canvas.height / 2 - ((lines.length - 1) * lineGap) / 2;
    lines.forEach((line, i) => ctx.fillText(line, canvas.width / 2, startY + i * lineGap));
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 2;
    return texture;
  };

  // Lower body: named pivots are retained for future animation.
  const pelvis = new THREE.Group();
  pelvis.name = "pelvis";
  pelvis.position.set(0, 1.9, 0);
  hero.add(pelvis);
  sphere(pelvis, denim, [0, 0.02, 0], [0.39, 0.31, 0.25], "jean_hips");

  const makeLeg = (side, label) => {
    const x = side * 0.22;
    const thigh = new THREE.Group();
    thigh.name = label === "L" ? "thighL" : "thighR";
    thigh.position.set(x, 0, 0);
    pelvis.add(thigh);
    const thighMesh = addMesh(thigh, new THREE.CylinderGeometry(0.17, 0.145, 0.91, 9),
      denim, [0, -0.46, 0], "denim_thigh");
    thighMesh.rotation.z = side * -0.025;
    sphere(thigh, denim, [0, -0.88, 0], [0.15, 0.16, 0.15], "knee_fold");

    const shin = new THREE.Group();
    shin.name = label === "L" ? "shinL" : "shinR";
    shin.position.set(0, -0.9, 0);
    thigh.add(shin);
    addMesh(shin, new THREE.CylinderGeometry(0.13, 0.115, 0.78, 9),
      denim, [0, -0.39, 0], "denim_shin");
    sphere(shin, denim, [0, -0.76, 0.01], [0.13, 0.11, 0.14], "ankle_fold");

    const foot = new THREE.Group();
    foot.name = label === "L" ? "footL" : "footR";
    foot.position.set(0, -0.78, 0.035);
    shin.add(foot);
    // Sole at local y=-0.20; top of shoe at roughly ankle height.
    box(foot, white, [0, -0.145, 0.12], [0.27, 0.11, 0.62], "white_rubber_sole");
    sphere(foot, white, [0, -0.075, 0.18], [0.135, 0.105, 0.25], "sneaker_toe", 12);
    box(foot, white, [0, -0.055, -0.035], [0.235, 0.17, 0.30], "sneaker_upper");
    // Laces and tongue.
    for (let i = 0; i < 4; i++) {
      rodBetween(foot, seam, [-0.07, 0.015, 0.04 + i * 0.055],
        [0.07, 0.015, 0.04 + i * 0.055], 0.008, "lace");
    }
    rodBetween(foot, white, [side * 0.118, -0.015, -0.04],
      [side * 0.125, 0.005, 0.17], 0.012, "side_detail");
    foot.rotation.y = side * -0.09;
  };
  makeLeg(-1, "R");
  makeLeg(1, "L");

  // Torso and open hoodie.
  const torso = new THREE.Group();
  torso.name = "torso";
  torso.position.set(0, 2.2, 0);
  hero.add(torso);
  sphere(torso, shirt, [0, 0.48, 0], [0.49, 0.64, 0.245], "white_tee");
  sphere(torso, skin, [0, 0.99, 0], [0.18, 0.18, 0.17], "neck");
  // Open jacket sides, shoulders and back panel.
  sphere(torso, jacket, [0, 0.51, -0.13], [0.57, 0.62, 0.27], "hoodie_back");
  for (const side of [-1, 1]) {
    const panel = sphere(torso, jacket, [side * 0.34, 0.48, 0.11],
      [0.19, 0.58, 0.18], "open_hoodie_front");
    panel.rotation.z = side * -0.08;
    box(torso, gold, [side * 0.29, 0.48, 0.275], [0.018, 0.91, 0.018], "zipper_edge");
    // Drawstring and gold tip.
    rodBetween(torso, jacket, [side * 0.09, 0.91, 0.24],
      [side * 0.12, 0.55, 0.25], 0.012, "hoodie_drawstring");
    sphere(torso, gold, [side * 0.12, 0.54, 0.25], [0.018, 0.035, 0.018], "drawstring_tip", 8);
    // Angled kangaroo pocket detail on each open front panel.
    const pocket = box(torso, jacket, [side * 0.31, 0.16, 0.27],
      [0.22, 0.14, 0.035], "hoodie_pocket");
    pocket.rotation.z = side * 0.12;
    // Sleeve pivot, upper arm and forearm.
    const armName = side > 0 ? "armL" : "armR";
    const foreName = side > 0 ? "forearmL" : "forearmR";
    const handName = side > 0 ? "handL" : "handR";
    const arm = new THREE.Group();
    arm.name = armName;
    arm.position.set(side * 0.52, 0.88, 0);
    torso.add(arm);
    const upper = addMesh(arm, new THREE.CylinderGeometry(0.125, 0.14, 0.64, 9),
      jacket, [side * 0.035, -0.32, 0], "hoodie_upper_sleeve");
    upper.rotation.z = side * -0.16;
    sphere(arm, jacket, [side * 0.08, -0.62, 0], [0.13, 0.14, 0.13], "elbow_fold");
    const fore = new THREE.Group();
    fore.name = foreName;
    fore.position.set(side * 0.08, -0.62, 0);
    arm.add(fore);
    const lower = addMesh(fore, new THREE.CylinderGeometry(0.105, 0.12, 0.57, 9),
      jacket, [side * 0.025, -0.285, 0], "hoodie_forearm");
    lower.rotation.z = side * -0.08;
    // Ribbed cuff.
    const cuff = addMesh(fore, new THREE.CylinderGeometry(0.11, 0.11, 0.12, 9),
      jacket, [side * 0.035, -0.59, 0], "ribbed_cuff");
    cuff.rotation.z = side * -0.08;
    for (let rib = 0; rib < 3; rib++) {
      rodBetween(fore, seam, [side * -0.065, -0.55 - rib * 0.025, 0.055],
        [side * 0.13, -0.55 - rib * 0.025, 0.055], 0.004, "cuff_rib", 5);
    }
    const hand = new THREE.Group();
    hand.name = handName;
    hand.position.set(side * 0.035, -0.66, 0);
    fore.add(hand);
    sphere(hand, skin, [0, -0.075, 0.015], [0.095, 0.13, 0.07], "hand_palm");
    // Four relaxed fingers and a separate thumb, all visible.
    for (let finger = 0; finger < 4; finger++) {
      const fx = (finger - 1.5) * 0.042;
      rodBetween(hand, skin, [fx, -0.13, 0.025],
        [fx + side * 0.008, -0.28 + Math.abs(finger - 1.5) * 0.018, 0.045],
        0.018, "finger", 6);
    }
    rodBetween(hand, skin, [side * -0.075, -0.06, 0.015],
      [side * -0.13, -0.18, 0.055], 0.022, "thumb", 6);

    // Gold ring on HERO's own left hand (+X).
    if (side > 0) {
      const ring = addMesh(hand, new THREE.TorusGeometry(0.022, 0.006, 5, 9),
        gold, [0.052, -0.13, 0.065], "gold_signet_ring");
      ring.rotation.x = Math.PI / 2;
      // Watch on HERO's own left wrist (+X).
      const watch = addMesh(fore, new THREE.CylinderGeometry(0.074, 0.074, 0.045, 12),
        darkStrap, [side * 0.035, -0.53, 0], "watch_strap");
      watch.rotation.z = Math.PI / 2;
      const bezel = addMesh(fore, new THREE.CylinderGeometry(0.052, 0.052, 0.025, 12),
        gold, [side * 0.035, -0.53, 0.045], "gold_watch_bezel");
      bezel.rotation.z = Math.PI / 2;
    }
  }

  // Tailored leather lapels replace the superseded hoodie hood.
  for (const side of [-1, 1]) {
    const lapel = box(torso, leatherHighlight, [side * 0.17, 0.82, 0.255], [0.16, 0.34, 0.055], "leather_lapel");
    lapel.rotation.z = side * -0.28;
  }

  // HERO's non-performance business look: a formal black-and-white bowtie.
  // It is attached to the torso so it follows his existing movement rig.
  const businessBowtie = new THREE.Group();
  businessBowtie.name = "heroBusinessBowtie";
  businessBowtie.visible = false;
  torso.add(businessBowtie);

  // Tailored leather hem and zipper detail.
  box(torso, jacket, [0, -0.19, 0], [0.98, 0.13, 0.49], "leather_jacket_hem");
  sphere(torso, gold, [0, -0.22, 0.29], [0.025, 0.045, 0.012], "jacket_zipper_pull", 8);

  // Head pivot at the requested head height.
  const head = new THREE.Group();
  head.name = "head";
  head.position.set(0, 3.45, 0);
  hero.add(head);
  sphere(head, skin, [0, 0.22, 0], [0.205, 0.26, 0.205], "face", 16);
  // Jaw and chin.
  sphere(head, skin, [0, 0.075, 0.025], [0.17, 0.12, 0.17], "strong_jaw", 12);
  // Nose, mustache and neat goatee.
  sphere(head, skin, [0, 0.205, 0.19], [0.045, 0.07, 0.045], "nose", 8);
  rodBetween(head, hair, [-0.075, 0.12, 0.19], [0.075, 0.12, 0.19], 0.018, "mustache", 7);
  sphere(head, hair, [0, 0.045, 0.17], [0.055, 0.065, 0.035], "goatee", 10);

  // Ears partly hidden by the locs.
  sphere(head, skin, [-0.205, 0.22, 0], [0.045, 0.075, 0.055], "ear", 8);
  sphere(head, skin, [0.205, 0.22, 0], [0.045, 0.075, 0.055], "ear", 8);

  // 20 slim dreadlocks arranged around the skull; front locs frame the cheeks.
  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;
    const x = Math.sin(angle) * 0.205;
    const z = Math.cos(angle) * 0.17;
    const length = 0.47 + (i % 4) * 0.035;
    const outward = Math.sin(angle) * 0.045;
    const loc = rodBetween(head, hair,
      [x, 0.43, z],
      [x + outward, 0.43 - length, z + (z > 0 ? 0.035 : -0.025)],
      0.026, "dreadlock", 6);
    sphere(head, blonde,
      [x + outward, 0.43 - length, z + (z > 0 ? 0.035 : -0.025)],
      [0.027, 0.034, 0.027], "blonde_loc_tip", 7);
    loc.rotation.z += outward * 0.2;
  }

  // Black paisley bandana across the forehead, from the locked cover.
  const band = sphere(head, bandanaMat, [0, 0.405, 0.035], [0.238, 0.105, 0.214], "black_bandana", 16);
  band.scale.y = 0.48;
  box(head, bandanaMat, [0, 0.365, 0.205], [0.43, 0.105, 0.035], "bandana_forehead_wrap");
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * 0.055;
    rodBetween(head, bandanaWhite, [x, 0.39, 0.226], [x + 0.018, 0.34, 0.226], 0.0045, "bandana_paisley_mark", 5);
  }
  sphere(head, bandanaMat, [0.19, 0.34, -0.03], [0.075, 0.065, 0.07], "bandana_knot", 9);
  rodBetween(head, bandanaMat, [0.20, 0.34, -0.04], [0.29, 0.18, -0.08], 0.025, "bandana_tail", 7);

  // Facial landmarks and the open, tooth-showing smile from the reference.
  const eyeWhite = mat("#F4EEE5", 0.42);
  const eyeDark = mat("#241B18", 0.36);
  const teeth = mat("#FFF9E9", 0.3);
  for (const side of [-1, 1]) {
    sphere(head, eyeWhite, [side * 0.082, 0.245, 0.176], [0.043, 0.027, 0.022], "eye_white", 10);
    sphere(head, eyeDark, [side * 0.082, 0.245, 0.196], [0.018, 0.021, 0.012], "eye_pupil", 8);
    rodBetween(head, hair, [side * 0.13, 0.30, 0.178], [side * 0.045, 0.315, 0.19], 0.012, "eyebrow", 6);
  }
  sphere(head, hair, [0, 0.115, 0.188], [0.095, 0.038, 0.022], "smile_shadow", 12);
  sphere(head, teeth, [0, 0.124, 0.207], [0.071, 0.018, 0.009], "visible_smile_teeth", 12);

  // Cuban-link chain: curved gold strand around the neck and down in a V.
  const chainPoints = [
    new THREE.Vector3(-0.23, 3.13, 0.12),
    new THREE.Vector3(-0.18, 3.02, 0.22),
    new THREE.Vector3(-0.10, 2.91, 0.29),
    new THREE.Vector3(0, 2.86, 0.31),
    new THREE.Vector3(0.10, 2.91, 0.29),
    new THREE.Vector3(0.18, 3.02, 0.22),
    new THREE.Vector3(0.23, 3.13, 0.12)
  ];
  const chainCurve = new THREE.CatmullRomCurve3(chainPoints);
  addMesh(hero, new THREE.TubeGeometry(chainCurve, 32, 0.035, 7, false),
    gold, [0, 0, 0], "gold_cuban_chain");
  // Link accents placed along the chain curve.
  for (let i = 0; i < 17; i++) {
    const p = chainCurve.getPoint(i / 16);
    const link = addMesh(hero, new THREE.TorusGeometry(0.035, 0.009, 5, 8),
      gold, [p.x, p.y, p.z], "chain_link");
    link.rotation.x = Math.PI / 2;
    link.rotation.z = (i % 2) * 0.45;
  }

  // Large round gold medallion from the locked cover.
  const pendant = addMesh(hero, new THREE.CylinderGeometry(0.145, 0.145, 0.045, 40), gold,
    [0, 2.78, 0.36], "LAMBO_CITY_round_pendant");
  pendant.rotation.x = Math.PI / 2;
  addMesh(hero, new THREE.CircleGeometry(0.119, 40), mat("#E2B943", 0.3, 0.55),
    [0, 2.78, 0.386], "round_pendant_face");
  addMesh(hero, new THREE.TorusGeometry(0.145, 0.012, 8, 40), gold,
    [0, 2.78, 0.39], "round_pendant_bezel");
  const bail = addMesh(hero, new THREE.TorusGeometry(0.045, 0.012, 6, 12),
    gold, [0, 2.96, 0.36], "pendant_bail");
  bail.rotation.x = Math.PI / 2;

  // Props are separate named scene groups; they are not part of the body mesh.
  const microphoneProp = new THREE.Group();
  microphoneProp.name = "HERO_prop_microphone";
  const micBody = addMesh(microphoneProp, new THREE.CylinderGeometry(0.035, 0.045, 0.28, 12),
    black, [0, 0, 0], "microphone_body");
  micBody.rotation.z = Math.PI / 2;
  addMesh(microphoneProp, new THREE.SphereGeometry(0.052, 12, 10),
    mat("#777A80", 0.28, 0.72), [0.15, 0, 0], "microphone_grille");
  microphoneProp.position.set(-0.54, 3.03, 0.34);
  hero.add(microphoneProp);

  const guitarProp = new THREE.Group();
  guitarProp.name = "HERO_prop_red_guitar";
  const guitarBody = addMesh(guitarProp, new THREE.SphereGeometry(1, 20, 16), red,
    [0, 0, 0], "red_guitar_body");
  guitarBody.scale.set(0.29, 0.39, 0.085);
  addMesh(guitarProp, new THREE.BoxGeometry(0.09, 0.72, 0.07),
    mat("#7A4B2F", 0.48), [0, 0.52, 0], "guitar_neck");
  addMesh(guitarProp, new THREE.BoxGeometry(0.07, 0.72, 0.018),
    black, [0, 0.52, 0.047], "guitar_fretboard");
  for (let i = 0; i < 8; i++) box(guitarProp, gold, [0, 0.22 + i * 0.085, 0.06], [0.08, 0.009, 0.008], "guitar_fret");
  guitarProp.position.set(0.48, 2.53, 0.31);
  guitarProp.rotation.z = -0.32;
  hero.add(guitarProp);

  const skateboardProp = new THREE.Group();
  skateboardProp.name = "HERO_prop_red_skateboard";
  addMesh(skateboardProp, new THREE.BoxGeometry(0.42, 0.07, 1.05),
    red, [0, 0, 0], "red_skateboard_deck");
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      const wheel = addMesh(skateboardProp, new THREE.CylinderGeometry(0.075, 0.075, 0.055, 12),
        lime, [side * 0.235, -0.075, end * 0.34], "lime_skateboard_wheel");
      wheel.rotation.z = Math.PI / 2;
    }
  }
  skateboardProp.position.set(0.38, 0.22, 0.1);
  skateboardProp.rotation.x = 0.08;
  hero.add(skateboardProp);

  // Left wrist watch and signet ring are attached above to HERO's own left (+X).
  // A few subtle tan denim seams reinforce the tailored jeans.
  for (const side of [-1, 1]) {
    rodBetween(hero, seam, [side * 0.17, 1.27, 0.13],
      [side * 0.17, 0.93, 0.13], 0.004, "denim_stitch", 5);
  }

  // Normalize to exactly four units high and place the soles at y=0.
  hero.updateMatrixWorld(true);
  let bounds = new THREE.Box3().setFromObject(hero);
  const size = bounds.getSize(new THREE.Vector3());
  if (!Number.isFinite(size.y) || size.y <= 0) {
    throw new Error("HERO model has invalid bounds.");
  }
  const scaleFactor = 4.0 / size.y;
  hero.scale.setScalar(scaleFactor);
  hero.updateMatrixWorld(true);
  bounds = new THREE.Box3().setFromObject(hero);
  hero.position.y -= bounds.min.y;
  hero.position.x -= (bounds.min.x + bounds.max.x) / 2;
  hero.position.z -= (bounds.min.z + bounds.max.z) / 2;
  hero.updateMatrixWorld(true);
  const finalBounds = new THREE.Box3().setFromObject(hero);
  const finalSize = finalBounds.getSize(new THREE.Vector3());
  console.log("[LAMBO CITY] HERO model bounds:", {
    height: Number(finalSize.y.toFixed(3)),
    minY: Number(finalBounds.min.y.toFixed(3)),
    centerX: Number(((finalBounds.min.x + finalBounds.max.x) / 2).toFixed(3)),
    centerZ: Number(((finalBounds.min.z + finalBounds.max.z) / 2).toFixed(3))
  });
  return hero;
}
