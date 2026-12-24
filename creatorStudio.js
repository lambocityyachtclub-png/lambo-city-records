import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import StudioDAWApp from "./studioDAWApp.js";

// LAMBO CITY CREATOR STUDIO — Music Estate Preview candidate.
// The cabin is an in-world doorway and presentation layer only.
// All production tools open through the existing shared Studio/DAW core.

function material(color, roughness = 0.6, metalness = 0.05, emissive = 0x000000) {
  return new THREE.MeshStandardMaterial({
    color, roughness, metalness, emissive,
    emissiveIntensity: emissive ? 0.45 : 0
  });
}

export default {
  init(scene, context) {
    const estate = scene?.getObjectByName("lamboCityMusicEstate");
    const camera = context?.camera;
    const canvas = context?.renderer?.domElement;
    if (!estate || !camera || !canvas) {
      console.warn("LAMBO CITY Creator Studio: Music Estate, camera, or renderer unavailable.");
      return;
    }
    if (estate.getObjectByName("lamboCityCreatorStudioInterior")) return;

    const room = new THREE.Group();
    room.name = "lamboCityCreatorStudioInterior";

    const darkFloor = material(0x171a20, 0.82);
    const brass = material(0xb78a42, 0.28, 0.8);
    const pearl = material(0xe6dfd2, 0.52, 0.08);
    const panel = material(0x202632, 0.88);
    const screenGlow = material(0x8bd8d0, 0.28, 0.1, 0x2c8d85);

    // A clear central aisle runs from the east-side doorway to the desk.
    const rug = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.035, 2.8), darkFloor);
    rug.position.set(-0.15, 0.24, 0);
    room.add(rug);

    // Rear acoustic treatment and side absorbers.
    for (let i = 0; i < 5; i++) {
      const absorber = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 2.1, 0.72),
        panel
      );
      absorber.position.set(-3.9, 2.05, -2.35 + i * 1.15);
      room.add(absorber);
    }
    for (const z of [-2.35, 2.35]) {
      const absorber = new THREE.Mesh(
        new THREE.BoxGeometry(2.8, 1.8, 0.12),
        panel
      );
      absorber.position.set(-0.9, 2.0, z);
      room.add(absorber);
    }

    // Shared production desk. The aisle and doorway remain unobstructed.
    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.22, 1.15),
      pearl
    );
    desk.position.set(-0.15, 0.92, -0.65);
    room.add(desk);

    const deskBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.66, 0.72),
      panel
    );
    deskBase.position.set(-0.15, 0.48, -0.65);
    room.add(deskBase);

    const console = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.12, 0.62),
      brass
    );
    console.position.set(-0.15, 1.09, -0.65);
    room.add(console);

    // Clickable workstation display; it opens the one existing DAW app.
    const monitor = new THREE.Group();
    monitor.name = "lamboCityCreatorStudioWorkstation";
    monitor.position.set(1.15, 1.55, -0.65);
    monitor.rotation.y = Math.PI / 2;

    const display = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.92, 0.12),
      panel
    );
    monitor.add(display);

    const displayFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.34, 0.72),
      screenGlow
    );
    displayFace.position.z = 0.066;
    monitor.add(displayFace);

    const displayStand = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.34, 0.12),
      brass
    );
    displayStand.position.y = -0.62;
    monitor.add(displayStand);
    monitor.userData.creatorStudioStation = true;
    room.add(monitor);

    // A small guest seating area sits to the rear-left, away from the entry.
    const sofa = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.55, 0.82),
      panel
    );
    sofa.position.set(-2.35, 0.55, 1.75);
    room.add(sofa);

    const sofaBack = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.78, 0.22),
      panel
    );
    sofaBack.position.set(-2.35, 1.0, 2.08);
    room.add(sofaBack);

    // Warm low-glare room accents; no additional real-time point lights.
    const ceilingAccent = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 0.06, 0.08),
      brass
    );
    ceilingAccent.position.set(-0.4, 4.12, -2.95);
    room.add(ceilingAccent);

    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(2.8, 0.48, 0.08),
      panel
    );
    sign.position.set(-0.8, 3.35, -3.12);
    room.add(sign);

    const signLine = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.035, 0.035),
      screenGlow
    );
    signLine.position.set(-0.8, 3.33, -3.06);
    room.add(signLine);

    estate.add(room);

    this.scene = scene;
    this.camera = camera;
    this.canvas = canvas;
    this.context = context;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.workstation = monitor;

    this.handleClick = event => {
      if (document.getElementById("lambo-city-daw-app")) return;
      if (document.getElementById("lambo-city-beat-lab")) return;

      const player = this.context?.systems?.player;
      const position = player?.getPosition?.();
      if (!position) return;

      // Require the player to have entered the Music Estate, not merely
      // clicked the screen from across the dock or through the window.
      const insideRoom =
        position.x >= -20.5 && position.x <= -10.5 &&
        position.z >= -24.0 && position.z <= -16.0 &&
        position.y < 5.0;
      if (!insideRoom) return;

      const dx = position.x - (-14.85);
      const dz = position.z - (-20.65);
      if (Math.hypot(dx, dz) > 6.0) return;

      const rect = this.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      const hits = this.raycaster.intersectObject(this.workstation, true);
      if (!hits.length) return;

      try {
        // Reuse the existing Floor 2 / standalone DAW application.
        StudioDAWApp.open("edit");
      } catch (error) {
        console.error("LAMBO CITY Creator Studio could not open the shared DAW:", error);
      }
    };

    canvas.addEventListener("click", this.handleClick);
    window.__lamboCityCreatorStudioReady = true;
    window.__lamboCityCreatorStudio = {
      location: "Music Estate Preview candidate",
      open: () => StudioDAWApp.open("edit")
    };
  },

  destroy() {
    if (this.handleClick && this.canvas) {
      this.canvas.removeEventListener("click", this.handleClick);
    }
    this.handleClick = null;
  },

  update() {}
};
