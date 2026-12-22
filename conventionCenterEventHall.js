import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import InteractionManager from "./interactionManager.js";
import { getEventHallSeats, getEventHallSeatView } from "./conventionCenterEventHallConfig.js";

const ROOT_NAME = "lamboCityConventionCenterEventHall";
const CENTER = new THREE.Vector3(0, 0, 97);
const FLOOR_Y = 2.19;
const RUNWAY_CENTER_Z = 96.5;

function makeSeatLayout(mode, seats) {
  const group = new THREE.Group();
  group.name = "eventHallLayout_" + mode;
  const seatMaterial = new THREE.MeshStandardMaterial({
    color: 0x252a30, roughness: 0.42, metalness: 0.28
  });
  const backMaterial = new THREE.MeshStandardMaterial({
    color: 0x3b4148, roughness: 0.38, metalness: 0.32
  });
  const legMaterial = new THREE.MeshStandardMaterial({
    color: 0xb99a60, roughness: 0.26, metalness: 0.82
  });

  const cushions = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.92, 0.18, 0.82), seatMaterial, seats.length
  );
  cushions.name = "eventHall_" + mode + "_seatCushions";
  cushions.castShadow = true;
  cushions.receiveShadow = true;
  cushions.userData.seatLayout = mode;

  const backs = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.92, 0.98, 0.16), backMaterial, seats.length
  );
  backs.name = "eventHall_" + mode + "_seatBacks";
  backs.castShadow = true;
  backs.receiveShadow = true;

  const legs = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(0.035, 0.045, 0.42, 8), legMaterial, seats.length * 4
  );
  legs.name = "eventHall_" + mode + "_seatLegs";
  legs.castShadow = false;
  legs.receiveShadow = true;

  const up = new THREE.Vector3(0, 1, 0);
  const local = new THREE.Vector3();
  const world = new THREE.Vector3();
  const quaternion = new THREE.Quaternion();
  const scale = new THREE.Vector3(1, 1, 1);
  const matrix = new THREE.Matrix4();
  const legOffsets = [
    [-0.31, -0.25], [0.31, -0.25], [-0.31, 0.25], [0.31, 0.25]
  ];

  seats.forEach((seat, index) => {
    quaternion.setFromAxisAngle(up, seat.yaw || 0);
    world.set(seat.x, seat.y, seat.z);
    matrix.compose(world, quaternion, scale);
    cushions.setMatrixAt(index, matrix);

    local.set(0, 0.53, -0.35).applyQuaternion(quaternion);
    world.set(seat.x, seat.y + local.y, seat.z + local.z);
    matrix.compose(world, quaternion, scale);
    backs.setMatrixAt(index, matrix);

    legOffsets.forEach(([offsetX, offsetZ], legIndex) => {
      local.set(offsetX, -0.03, offsetZ).applyQuaternion(quaternion);
      world.set(seat.x + local.x, seat.y <= 3 ? FLOOR_Y + 0.21 : seat.y - 0.21, seat.z + local.z);
      matrix.compose(world, quaternion, scale);
      legs.setMatrixAt(index * 4 + legIndex, matrix);
    });
  });

  cushions.instanceMatrix.needsUpdate = true;
  backs.instanceMatrix.needsUpdate = true;
  legs.instanceMatrix.needsUpdate = true;
  cushions.computeBoundingSphere();
  backs.computeBoundingSphere();
  legs.computeBoundingSphere();

  group.add(cushions, backs, legs);
  return { group, seats, pickMesh: cushions, cushions, backs, legs, baseSeatColor: new THREE.Color(0x252a30) };
}

function addFashionRunway(parent) {
  const runway = new THREE.Group();
  runway.name = "eventHallFashionRunway";
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(4.6, 0.18, 17.4),
    new THREE.MeshStandardMaterial({
      color: 0xd9d2c4, roughness: 0.34, metalness: 0.16,
      emissive: 0x4a3820, emissiveIntensity: 0.12
    })
  );
  deck.name = "eventHallRunwayDeck";
  deck.position.set(0, FLOOR_Y + 0.12, RUNWAY_CENTER_Z);
  deck.receiveShadow = true;
  runway.add(deck);

  const edgeMaterial = new THREE.MeshStandardMaterial({
    color: 0xf1d59b, emissive: 0xe6b96c, emissiveIntensity: 0.9,
    roughness: 0.28, metalness: 0.35
  });
  for (const side of [-1, 1]) {
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 17.1), edgeMaterial);
    strip.name = "eventHallRunwayEdge_" + side;
    strip.position.set(side * 2.22, FLOOR_Y + 0.24, RUNWAY_CENTER_Z);
    runway.add(strip);
  }
  parent.add(runway);
  return runway;
}

function addInnovationShowcase(parent) {
  const showcase = new THREE.Group();
  showcase.name = "eventHallTechnologyCreatorShowcase";
  const floorMaterial = new THREE.MeshStandardMaterial({
    color: 0x252a30, roughness: 0.58, metalness: 0.42
  });
  const podiumMaterial = new THREE.MeshStandardMaterial({
    color: 0x3a4149, roughness: 0.42, metalness: 0.48
  });
  const screenColors = [0x4b91d8, 0x8c6bd1, 0x53a68b, 0xd2a75d, 0x5e9eb8, 0xb87868];
  let index = 0;
  for (const side of [-1, 1]) {
    for (let row = 0; row < 3; row += 1) {
      const x = side * 20.2;
      const z = 89.5 + row * 8;
      const booth = new THREE.Group();
      booth.name = "eventHallInnovationBooth_" + (++index);
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 3.0), floorMaterial);
      plinth.position.set(x, FLOOR_Y + 0.07, z);
      plinth.receiveShadow = true;
      booth.add(plinth);
      const podium = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.0, 1.35), podiumMaterial);
      podium.position.set(x, FLOOR_Y + 0.64, z);
      podium.castShadow = true;
      podium.receiveShadow = true;
      booth.add(podium);
      const screenMaterial = new THREE.MeshStandardMaterial({
        color: screenColors[index - 1],
        emissive: screenColors[index - 1],
        emissiveIntensity: 0.38,
        roughness: 0.3,
        metalness: 0.22
      });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.45, 1.42), screenMaterial);
      screen.position.set(x, FLOOR_Y + 2.05, z + (side < 0 ? 0.72 : -0.72));
      screen.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
      booth.add(screen);
      const header = new THREE.Mesh(
        new THREE.BoxGeometry(2.7, 0.12, 0.12),
        new THREE.MeshStandardMaterial({ color: 0xd8bd83, metalness: 0.72, roughness: 0.28 })
      );
      header.position.set(x, FLOOR_Y + 2.88, z);
      booth.add(header);
      showcase.add(booth);
    }
  }
  parent.add(showcase);
  return showcase;
}

function disposeTree(root) {
  root.traverse(object => {
    object.geometry?.dispose?.();
    const materials = Array.isArray(object.material)
      ? object.material
      : object.material ? [object.material] : [];
    materials.forEach(material => material.dispose?.());
  });
}

function makeButton(label, action, style = "secondary") {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.style.cssText = [
    "border:1px solid rgba(218,190,135,.62)",
    "border-radius:8px",
    "padding:9px 12px",
    "background:" + (style === "primary" ? "linear-gradient(135deg,#d7bd84,#9b7840)" : "rgba(17,22,29,.92)"),
    "color:" + (style === "primary" ? "#11151a" : "#f5efe3"),
    "font:600 12px/1.2 system-ui,-apple-system,sans-serif",
    "letter-spacing:.02em",
    "cursor:pointer",
    "min-height:38px"
  ].join(";");
  button.addEventListener("click", action);
  return button;
}

function createPanel(onMode, onOverview, onClear, onConfirm, onExit) {
  const panel = document.createElement("section");
  panel.id = "lambo-city-event-hall-panel";
  panel.setAttribute("aria-label", "Convention Center event hall seat preview");
  panel.style.cssText = [
    "position:fixed", "top:14px", "right:14px", "z-index:10020",
    "width:min(340px,calc(100vw - 28px))",
    "padding:16px", "box-sizing:border-box",
    "border:1px solid rgba(218,190,135,.72)",
    "border-radius:14px",
    "background:rgba(8,12,18,.94)",
    "box-shadow:0 18px 55px rgba(0,0,0,.38)",
    "color:#f4efe5",
    "font:13px/1.45 system-ui,-apple-system,sans-serif",
    "backdrop-filter:blur(14px)"
  ].join(";");
  const title = document.createElement("div");
  title.textContent = "LAMBO CITY · EVENT HALL";
  title.style.cssText = "font:700 11px/1.2 system-ui,sans-serif;letter-spacing:.14em;color:#d8bd83";
  const heading = document.createElement("div");
  heading.textContent = "Choose your view";
  heading.style.cssText = "font:600 22px/1.2 Georgia,serif;margin-top:8px";
  const note = document.createElement("p");
  note.textContent = "Tap a chair in the 3D hall to preview its real viewpoint.";
  note.style.cssText = "margin:8px 0 12px;color:#c9c5bd;font-size:12px";
  const modes = document.createElement("div");
  modes.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px";
  modes.append(
    makeButton("Concert", () => onMode("concert"), "primary"),
    makeButton("Fashion show", () => onMode("fashion")),
    makeButton("Tech + Creator", () => onMode("innovation"))
  );
  const status = document.createElement("div");
  status.id = "lambo-city-event-hall-seat-status";
  status.textContent = "No seat selected";
  status.style.cssText = "margin:12px 0;padding:10px;border-radius:8px;background:rgba(255,255,255,.07);color:#eee6d7";
  const controls = document.createElement("div");
  controls.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px";
  const overview = makeButton("Overview", onOverview);
  const clear = makeButton("Clear seat", onClear);
  clear.disabled = true;
  clear.style.opacity = ".48";
  const confirm = makeButton("Confirm preview", onConfirm, "primary");
  confirm.disabled = true;
  confirm.style.opacity = ".48";
  confirm.style.cursor = "not-allowed";
  controls.append(overview, clear, confirm);
  const exit = makeButton("Return to city", onExit);
  exit.style.width = "100%";
  exit.style.marginTop = "8px";
  const foot = document.createElement("div");
  foot.textContent = "PREVIEW ONLY · Sample seating · No tickets or reservations are created. Premiere and convention formats are planned."
  foot.style.cssText = "margin-top:12px;color:#9d9a92;font-size:10px;letter-spacing:.04em";
  panel.append(title, heading, note, modes, status, controls, exit, foot);
  document.body.appendChild(panel);
  panel.hidden = true;
  return { panel, status, clear, confirm, modeButtons: [...modes.children] };
}

export default {
  init(scene, context) {
    if (!scene || scene.getObjectByName(ROOT_NAME)) return;
    const district = scene.getObjectByName("lamboCityConferenceCenterDistrict");
    if (!district) return;

    const root = new THREE.Group();
    root.name = ROOT_NAME;
    scene.add(root);

    const concert = makeSeatLayout("concert", getEventHallSeats("concert"));
    const fashion = makeSeatLayout("fashion", getEventHallSeats("fashion"));
    const innovation = makeSeatLayout("innovation", getEventHallSeats("innovation"));
    root.add(concert.group, fashion.group, innovation.group);
    fashion.group.visible = false;
    innovation.group.visible = false;
    const runway = addFashionRunway(root);
    runway.visible = false;
    const innovationShowcase = addInnovationShowcase(root);
    innovationShowcase.visible = false;

    const state = {
      active: false, mode: "concert", selected: null, confirmed: null,
      cameraPosition: new THREE.Vector3(),
      cameraTarget: new THREE.Vector3(),
      cameraGoalPosition: new THREE.Vector3(),
      cameraGoalTarget: new THREE.Vector3(),
      cameraInitialized: false
    };
    const rendererCanvas = context?.renderer?.domElement || null;
    const camera = context?.camera || null;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerStart = null;
    let unregisterInteraction = null;
    let hint = null;

    const setCameraGoal = (position, target) => {
      if (!camera) return;
      if (!state.cameraInitialized) {
        state.cameraPosition.copy(camera.position);
        state.cameraTarget.copy(camera.position).addScaledVector(
          camera.getWorldDirection(new THREE.Vector3()), 18
        );
        state.cameraInitialized = true;
      }
      state.cameraGoalPosition.set(...position);
      state.cameraGoalTarget.set(...target);
      window.__lamboCityVenueCameraOverride = {
        active: true,
        position: state.cameraPosition.toArray(),
        target: state.cameraTarget.toArray()
      };
    };

    const cameraOverview = () => setCameraGoal(
      [0, 18.5, 78],
      [0, 4.2, 101]
    );

    const updateStatus = message => {
      panel.status.textContent = message;
      panel.confirm.disabled = !state.selected;
      panel.confirm.style.opacity = state.selected ? "1" : ".48";
      panel.clear.disabled = !state.selected;
      panel.clear.style.opacity = state.selected ? "1" : ".48";
      panel.confirm.style.cursor = state.selected ? "pointer" : "not-allowed";
    };

    const resetSeatHighlights = layout => {
      if (!layout.cushions.instanceColor) return;
      for (let index = 0; index < layout.seats.length; index += 1) {
        layout.cushions.setColorAt(index, layout.baseSeatColor);
      }
      layout.cushions.instanceColor.needsUpdate = true;
    };

    const selectSeat = (layout, index) => {
      if (!state.active || !layout || !layout.seats[index]) return;
      resetSeatHighlights(layout);
      state.selected = { ...layout.seats[index], mode: state.mode };
      state.confirmed = null;
      layout.cushions.setColorAt(index, new THREE.Color(0xe0bf79));
      layout.cushions.instanceColor.needsUpdate = true;
      const view = getEventHallSeatView(state.selected, state.mode);
      setCameraGoal(
        [view.position.x, view.position.y, view.position.z],
        [view.target.x, view.target.y, view.target.z]
      );
      const modeLabel = state.mode === "concert" ? "Concert" : state.mode === "fashion" ? "Fashion show" : "Technology & creator summit";
      updateStatus("Seat " + state.selected.id + " · " + modeLabel + " viewpoint");
    };

    const setMode = mode => {
      if (!["concert", "fashion", "innovation"].includes(mode)) return;
      state.mode = mode;
      state.selected = null;
      state.confirmed = null;
      concert.group.visible = mode === "concert";
      fashion.group.visible = mode === "fashion";
      innovation.group.visible = mode === "innovation";
      runway.visible = mode === "fashion";
      innovationShowcase.visible = mode === "innovation";
      resetSeatHighlights(concert);
      resetSeatHighlights(fashion);
      resetSeatHighlights(innovation);
      cameraOverview();
      updateStatus(mode === "concert"
        ? "Concert layout · Tap a chair to preview"
        : mode === "fashion"
          ? "Fashion runway layout · Tap a chair to preview"
          : "Technology & creator summit · Demo booths and presentation seating");
      panel.modeButtons.forEach((button, index) => {
        const active = ["concert", "fashion", "innovation"][index] === mode;
        button.style.background = active
          ? "linear-gradient(135deg,#d7bd84,#9b7840)"
          : "rgba(17,22,29,.92)";
        button.style.color = active ? "#11151a" : "#f5efe3";
      });
    };

    const closePanel = () => {
      if (state.selected) resetSeatHighlights(state.selected.mode === "concert" ? concert : state.selected.mode === "fashion" ? fashion : innovation);
      state.active = false;
      state.selected = null;
      state.confirmed = null;
      panel.panel.hidden = true;
      if (hint) hint.hidden = true;
      window.__lamboCityVenueCameraOverride = { active: false };
      window.__lamboCityVenuePreviewActive = false;
      state.cameraInitialized = false;
    };

    const panel = createPanel(
      setMode,
      cameraOverview,
      () => {
        if (!state.selected) return;
        resetSeatHighlights(state.selected.mode === "concert" ? concert : state.selected.mode === "fashion" ? fashion : innovation);
        state.selected = null;
        state.confirmed = null;
        cameraOverview();
        updateStatus("Seat selection cleared");
      },
      () => {
        if (!state.selected) return;
        state.confirmed = { ...state.selected, confirmedAt: Date.now() };
        updateStatus("Preview confirmed · Seat " + state.confirmed.id + " (not reserved)");
      },
      closePanel
    );

    const openPanel = () => {
      if (state.active) return false;
      state.active = true;
      window.__lamboCityVenuePreviewActive = true;
      panel.panel.hidden = false;
      setMode(state.mode);
      cameraOverview();
      return true;
    };

    if (rendererCanvas && camera) {
      const onPointerDown = event => {
        if (!state.active || event.target !== rendererCanvas) return;
        pointerStart = { id: event.pointerId, x: event.clientX, y: event.clientY };
      };
      const onPointerUp = event => {
        if (!state.active || !pointerStart || pointerStart.id !== event.pointerId) return;
        const start = pointerStart;
        pointerStart = null;
        if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) return;
        const rect = rendererCanvas.getBoundingClientRect();
        pointer.set(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          -((event.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(pointer, camera);
        const layout = state.mode === "concert" ? concert : state.mode === "fashion" ? fashion : innovation;
        const hits = raycaster.intersectObject(layout.pickMesh, false);
        if (hits.length && Number.isInteger(hits[0].instanceId)) {
          selectSeat(layout, hits[0].instanceId);
        }
      };
      rendererCanvas.addEventListener("pointerdown", onPointerDown);
      rendererCanvas.addEventListener("pointerup", onPointerUp);
      this._removeCanvasListeners = () => {
        rendererCanvas.removeEventListener("pointerdown", onPointerDown);
        rendererCanvas.removeEventListener("pointerup", onPointerUp);
      };
    }

    unregisterInteraction = InteractionManager.register("convention-center-event-hall", {
      priority: 35,
      canActivate: () => {
        const player = context?.player;
        if (!player?.position || state.active) return false;
        const dx = player.position.x - CENTER.x;
        const dz = player.position.z - CENTER.z;
        return Math.hypot(dx, dz) <= 18 && player.position.y < 8;
      },
      activate: openPanel,
      isOpen: () => state.active
    });

    hint = document.createElement("div");
    hint.id = "lambo-city-event-hall-hint";
    hint.textContent = "Press E to explore event layouts";
    hint.style.cssText = [
      "position:fixed", "left:50%", "bottom:92px", "transform:translateX(-50%)",
      "z-index:10010", "padding:9px 14px", "border-radius:8px",
      "background:rgba(8,12,18,.86)", "border:1px solid rgba(218,190,135,.58)",
      "color:#f4efe5", "font:600 12px system-ui,sans-serif",
      "pointer-events:auto", "cursor:pointer", "white-space:nowrap"
    ].join(";");
    hint.setAttribute("role", "button");
    hint.setAttribute("tabindex", "0");
    hint.setAttribute("aria-label", "Open Convention Center event layouts");
    document.body.appendChild(hint);
    hint.hidden = true;
    const onHintClick = () => InteractionManager.activate("convention-center-event-hall");
    const onHintKeyDown = event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onHintClick();
      }
    };
    const onKeyDown = event => {
      if (state.active && event.key === "Escape") {
        event.preventDefault();
        closePanel();
      }
    };
    hint.addEventListener("click", onHintClick);
    hint.addEventListener("keydown", onHintKeyDown);
    window.addEventListener("keydown", onKeyDown);
    this._removeWindowListeners = () => {
      hint.removeEventListener("click", onHintClick);
      hint.removeEventListener("keydown", onHintKeyDown);
      window.removeEventListener("keydown", onKeyDown);
    };

    this._root = root;
    this._state = state;
    this._panel = panel.panel;
    this._hint = hint;
    this._unregisterInteraction = unregisterInteraction;
    this._closePanel = closePanel;
  },

  update(delta, context) {
    if (!this._state) return;
    const state = this._state;
    if (state.active && state.cameraInitialized) {
      const blend = 1 - Math.exp(-Math.max(0, delta) * 4.5);
      state.cameraPosition.lerp(state.cameraGoalPosition, blend);
      state.cameraTarget.lerp(state.cameraGoalTarget, blend);
      window.__lamboCityVenueCameraOverride = {
        active: true,
        position: state.cameraPosition.toArray(),
        target: state.cameraTarget.toArray()
      };
    }
    const player = context?.player;
    if (!player?.position) return;
    if (this._hint) {
      const dx = player.position.x;
      const dz = player.position.z - 97;
      this._hint.hidden = this._state.active || Math.hypot(dx, dz) > 18 || player.position.y >= 8;
    }
  },

  dispose() {
    this._closePanel?.();
    this._removeCanvasListeners?.();
    this._removeWindowListeners?.();
    this._unregisterInteraction?.();
    this._hint?.remove();
    this._panel?.remove();
    if (this._root?.parent) this._root.parent.remove(this._root);
    if (this._root) disposeTree(this._root);
    this._root = null;
    this._state = null;
    this._panel = null;
    this._hint = null;
    this._closePanel = null;
    this._removeCanvasListeners = null;
    this._removeWindowListeners = null;
    this._unregisterInteraction = null;
  }
};
