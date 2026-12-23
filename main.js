// LAMBO CITY startup: make input and HERO playable before optional world systems load.
// Optional systems are imported and initialized in small ordered stages to preserve frame time.
import Engine from "./engine.js";
import Scene from "./scene.js";
import Camera from "./camera.js";
import Renderer from "./renderer.js";
import Input from "./input.js";
import Collision from "./collision.js";
import Player from "./player.js";
import PerformanceMonitor from "./performanceMonitor.js";
import { createAdaptiveExecutionEngine } from "./alive/runtime/adaptiveExecutionEngine.js";
import { createExecutionScheduler } from "./alive/runtime/executionScheduler.js";
import { createDockFirstActivation } from "./alive/runtime/dockFirstActivation.js";

const engine = new Engine();
const adaptiveExecutionEngine = createAdaptiveExecutionEngine();
const executionScheduler = createExecutionScheduler();
engine.registerSystems({
  // Keep the original system key order so the per-frame update sequence
  // remains unchanged while optional systems are imported later.
  scene: Scene,
  camera: Camera,
  renderer: Renderer,
  world: undefined,
  festivalStageUpgrade: undefined,
  festivalStageArchitecture: undefined,
  festivalStageFinishing: undefined,
  festivalAudienceZone: undefined,
  water: undefined,
  dock: undefined,
  dockPath: undefined,
  sky: undefined,
  lighting: undefined,
  palms: undefined,
  yacht: undefined,
  npc: undefined,
  characterSystem: undefined,
  dockLife: undefined,
  heroPerformance: undefined,
  heroPostPerformance: undefined,
  heroMentorInteraction: undefined,
  heroSecurityExperience: undefined,
  cinematicFlow: undefined,
  worldSkin: undefined,
  dockCore: undefined,
  marina: undefined,
  waterfrontStorefrontDetails: undefined,
  conferenceCenterDistrict: undefined,
  conventionCenterMonumentalLuxury: undefined,
  heroFashionExperience: undefined,
  heroFashionRunwayShow: undefined,
  premiumFashionCharacters: undefined,
  stageVideo: undefined,
  stageScreenMedia: undefined,
  stageBanner: undefined,
  ambientMusic: undefined,
  stageMusic: undefined,
  stageAudioZone: undefined,
  collision: Collision,
  stageSpotlights: undefined,
  stageLasers: undefined,
  stageSmoke: undefined,
  stageCrowdPulse: undefined,
  stageLiveDrummer: undefined,
  stageFireworks: undefined,
  grandStagePier: undefined,
  yachtLuxuryDetails: undefined,
  dockEntranceLuxury: undefined,
  dockLuxuryOverhaul: undefined,
  recordsHQ: undefined,
  recordsHQFoundation: undefined,
  recordsHQFloor1: undefined,
  recordsHQFloor2Studio: undefined,
  floor2StudioApp: undefined,
  floor2InstrumentApp: undefined,
  floor2DrumStation: undefined,
  floor2StudioNavigation: undefined,
  floor2StudioSession: undefined,
  studioMixMasterConsole3D: undefined,
  floor2LiveDrummer: undefined,
  floor2VocalBooth3D: undefined,
  floor2CitySynth: undefined,
  recordsHQEntranceThreshold: undefined,
  recordsHQMediaDetails: undefined,
  recordsHQMerchDetails: undefined,
  heroCareerCenter: undefined,
  recordsHQElevator: undefined,
  elevator: undefined,
  boardwalkOverlooks: undefined,
  input: Input,
  player: Player,
  conventionCenterEventHall: undefined,
  conventionCenterAuditoriumArchitecture: undefined,
  // Runs after Player.update so ALIVE sees the current world position.
  aliveAdaptiveExecution: adaptiveExecutionEngine,
  // Runs immediately after spatial planning; only drains approved preparation jobs.
  aliveExecutionScheduler: executionScheduler,
  hud: undefined,
  performanceMonitor: PerformanceMonitor,
  playerProfilePhoneExperience: undefined
});

// Core startup completes synchronously: keyboard listeners, collision, HERO,
// camera, renderer, and the animation loop are ready before world add-ons load.
engine.init();

const dockFirstActivation = createDockFirstActivation({
  controlsReady: Boolean(engine.systems.input && engine.systems.player && engine.systems.collision)
});

const dockFirstStage = [
  ["water", () => import("./water.js")],
  ["dock", () => import("./dock.js")],
  ["dockPath", () => import("./dockPath.js")]
];

const startupStages = [
  [
    ["world", () => import("./world.js")],
    ["festivalStageUpgrade", () => import("./festivalStageUpgrade.js"), "sceneContext"],
    ["festivalStageArchitecture", () => import("./festivalStageArchitecture.js"), "sceneContext"],
    ["festivalStageFinishing", () => import("./festivalStageFinishing.js"), "sceneContext"]
  ],
  [
    ["festivalAudienceZone", () => import("./festivalAudienceZone.js"), "sceneContext"]
  ],
  [
    ["sky", () => import("./sky.js")],
    ["lighting", () => import("./lighting.js")],
    ["palms", () => import("./palms.js")],
    ["yacht", () => import("./yacht.js")]
  ],
  [
    ["npc", () => import("./npc.js")],
    ["characterSystem", () => import("./characterSystem.js"), "sceneContext"],
    ["dockLife", () => import("./dockLife.js"), "sceneContext"],
    ["heroPerformance", () => import("./heroPerformance.js")]
  ],
  [
    ["heroPostPerformance", () => import("./heroPostPerformance.js")],
    ["heroMentorInteraction", () => import("./heroMentorInteraction.js"), null],
    ["heroSecurityExperience", () => import("./heroSecurityExperience.js"), "sceneContext"],
    ["cinematicFlow", () => import("./cinematicFlowSystem.js")],
    ["worldSkin", () => import("./cinematicWorldSkin.js")]
  ],
  [
    ["dockCore", () => import("./cinematicDockCore.js")],
    ["marina", () => import("./marina.js")],
    ["waterfrontStorefrontDetails", () => import("./waterfrontStorefrontDetails.js"), "sceneContext"],
    ["conferenceCenterDistrict", () => import("./conferenceCenterDistrict.js"), "sceneContext"],
    ["conventionCenterMonumentalLuxury", () => import("./conventionCenterMonumentalLuxury.js"), "sceneContext"],
    ["conventionCenterEventHall", () => import("./conventionCenterEventHall.js"), "sceneContext"],
    ["conventionCenterAuditoriumArchitecture", () => import("./conventionCenterAuditoriumArchitecture.js"), "sceneContext"],
    ["heroFashionExperience", () => import("./heroFashionExperience.js"), "sceneContext"],
    ["heroFashionRunwayShow", () => import("./heroFashionRunwayShow.js"), "sceneContext"],
    ["premiumFashionCharacters", () => import("./premiumFashionCharacters.js"), "sceneContext"]
  ],
  [
    ["stageVideo", () => import("./stageVideo.js")],
    ["stageScreenMedia", () => import("./stageScreenMedia.js")],
    ["stageBanner", () => import("./stageBanner.js")],
    ["ambientMusic", () => import("./ambientMusic.js"), "none"]
  ],
  [
    ["stageMusic", () => import("./stageMusic.js"), "none"],
    ["stageAudioZone", () => import("./stageAudioZone.js")],
    ["stageSpotlights", () => import("./stageSpotlights.js")],
    ["stageLasers", () => import("./stageLasers.js")]
  ],
  [
    ["stageSmoke", () => import("./stageSmoke.js")],
    ["stageCrowdPulse", () => import("./stageCrowdPulse.js")],
    ["stageLiveDrummer", () => import("./stageLiveDrummer.js"), "sceneContext"],
    ["stageFireworks", () => import("./stageFireworks.js"), "sceneContext"]
  ],
  [
    ["grandStagePier", () => import("./grandStagePier.js")],
    ["yachtLuxuryDetails", () => import("./yachtLuxuryDetails.js")],
    ["dockEntranceLuxury", () => import("./dockEntranceLuxury.js")],
    ["dockLuxuryOverhaul", () => import("./dockLuxuryOverhaul.js")]
  ],
  [
    ["recordsHQ", () => import("./recordsHQ.js")],
    ["recordsHQFoundation", () => import("./recordsHQFoundation.js")],
    ["elevator", () => import("./elevator.js")],
    ["recordsHQFloor1", () => import("./recordsHQFloor1.js")]
  ],
  [
    ["recordsHQFloor2Studio", () => import("./recordsHQFloor2Studio.js")],
    ["floor2StudioApp", () => import("./floor2StudioApp.js"), "sceneContext"],
    ["floor2InstrumentApp", () => import("./floor2InstrumentApp.js"), "sceneContext"],
    ["floor2DrumStation", () => import("./floor2DrumStation.js"), "sceneContext"]
  ],
  [
    ["floor2StudioNavigation", () => import("./floor2StudioNavigation.js"), "sceneContext"],
    ["recordsHQEntranceThreshold", () => import("./recordsHQEntranceThreshold.js")],
    ["recordsHQMediaDetails", () => import("./recordsHQMediaDetails.js")],
    ["recordsHQMerchDetails", () => import("./recordsHQMerchDetails.js")]
  ],
  [
    ["heroCareerCenter", () => import("./heroCareerCenter.js"), "sceneContext"],
    ["recordsHQElevator", () => import("./recordsHQElevator.js")],
    ["floor2StudioSession", () => import("./floor2StudioSession.js"), "sceneContext"],
    ["studioMixMasterConsole3D", () => import("./studioMixMasterConsole3D.js"), "sceneContext"]
  ],
  [
    ["floor2LiveDrummer", () => import("./floor2LiveDrummer.js"), "sceneContext"],
    ["floor2VocalBooth3D", () => import("./floor2VocalBooth3D.js"), "sceneContext"],
    ["floor2CitySynth", () => import("./floor2CitySynth.js"), "sceneContext"],
    ["boardwalkOverlooks", () => import("./boardwalkOverlooks.js")]
  ],
  [
    ["playerProfilePhoneExperience", () => import("./playerProfilePhoneExperience.js"), "none"]
  ]
].filter(stage => stage.length > 0);

const yieldToRender = () =>
  new Promise(resolve => setTimeout(resolve, 0));

function recordStartupFailure(name, phase, error) {
  window.__lamboCityStartupFailures ||= [];
  const record = {
    system: name,
    phase,
    message: String(error?.message || error),
    timestamp: Date.now()
  };
  window.__lamboCityStartupFailures.push(record);
  window.__lamboCityStartupError ||= name + " " + phase + ": " + record.message;
  engine.disableSystem?.(name, phase, error);
  if (!engine.disableSystem) {
    console.error("[LAMBO CITY] " + name + "." + phase + " failed.", error);
  }
}

async function loadDockFirstCore() {
  dockFirstActivation.begin(engine.context);
  window.__lamboCityStartupProgress = {
    stage: 1,
    totalStages: startupStages.length + 1,
    phase: "dock-core-importing",
    modules: dockFirstStage.map(([name]) => name),
    currentModule: null,
    completedModules: 0
  };

  const loaded = await Promise.all(dockFirstStage.map(async ([name, load]) => {
    try {
      return { name, system: (await load()).default, failed: false };
    } catch (error) {
      recordStartupFailure(name, "import", error);
      return { name, system: null, failed: true, error };
    }
  }));

  for (const item of loaded) {
    const { name, system, failed, error } = item;
    window.__lamboCityStartupProgress.currentModule = name;
    window.__lamboCityStartupProgress.phase = "dock-core-initializing";

    if (failed) {
      dockFirstActivation.markFailed(name, error, engine.context);
      window.__lamboCityStartupProgress.completedModules += 1;
      continue;
    }
    if (!system || typeof system.init !== "function") {
      const validationError = new Error("Dock core module is invalid: " + name);
      recordStartupFailure(name, "validation", validationError);
      dockFirstActivation.markFailed(name, validationError, engine.context);
      window.__lamboCityStartupProgress.completedModules += 1;
      continue;
    }

    engine.context.startupPending.add(name);
    engine.systems[name] = system;
    try {
      system.init(engine.scene);
      dockFirstActivation.markReady(name, engine.context);
    } catch (initError) {
      recordStartupFailure(name, "init", initError);
      dockFirstActivation.markFailed(name, initError, engine.context);
    } finally {
      engine.context.startupPending.delete(name);
    }

    window.__lamboCityStartupProgress.completedModules += 1;
    await yieldToRender();
  }

  dockFirstActivation.publish(engine.context);
}

async function loadWorldInStages() {
  window.__lamboCityStartupFailures = [];
  window.__lamboCityStartupStatus = "loading";
  await loadDockFirstCore();

  // Bring the player-facing HUD online as soon as the essential dock is ready.
  // The account entry point must not wait for every optional district and studio module.
  const startupScreen = document.getElementById("lc-startup-screen");
  if (startupScreen) {
    startupScreen.style.opacity = "0";
    startupScreen.style.pointerEvents = "none";
    setTimeout(() => startupScreen.remove(), 450);
  }
  try {
    const hudModule = await import("./hud.js");
    if (!hudModule.default || typeof hudModule.default.init !== "function") {
      throw new Error("Player HUD module is invalid");
    }
    engine.systems.hud = hudModule.default;
    hudModule.default.init();
    try {
      const companionLauncher = await import("./aliveCompanionLauncher.js");
      companionLauncher.default.init();
    } catch (companionError) {
      recordStartupFailure("aliveCompanionLauncher", "init", companionError);
    }
  } catch (error) {
    recordStartupFailure("hud", "init", error);
  }
  await yieldToRender();

  for (let stageIndex = 0; stageIndex < startupStages.length; stageIndex++) {
    const stage = startupStages[stageIndex];
    window.__lamboCityStartupProgress = {
      stage: stageIndex + 2,
      totalStages: startupStages.length + 1,
      phase: "importing",
      modules: stage.map(([name]) => name),
      currentModule: null,
      completedModules: 0
    };
    const loaded = await Promise.all(
      stage.map(async ([name, load, initMode = "scene"]) => {
        try {
          return { name, system: (await load()).default, initMode, failed: false };
        } catch (error) {
          recordStartupFailure(name, "import", error);
          return { name, system: null, initMode, failed: true };
        }
      })
    );

    for (const item of loaded) {
      const { name, system, initMode, failed } = item;
      if (failed) continue;
      if (!system || (initMode !== null && typeof system.init !== "function")) {
        recordStartupFailure(name, "validation", new Error("Startup module is invalid"));
        item.failed = true;
        continue;
      }
      if (initMode !== null) engine.context.startupPending.add(name);
      engine.systems[name] = system;
    }

    // Preserve the original module initialization order. A failed optional
    // feature is isolated so later destinations still get their own attempt.
    for (const item of loaded) {
      const { name, system, initMode, failed } = item;
      window.__lamboCityStartupProgress.currentModule = name;
      window.__lamboCityStartupProgress.phase = "initializing";
      if (!failed && system && !engine.failedSystems.has(name)) {
        try {
          if (initMode === "sceneContext") system.init(engine.scene, engine.context);
          else if (initMode === "none") system.init();
          else if (initMode !== null) system.init(engine.scene);
        } catch (error) {
          recordStartupFailure(name, "init", error);
        } finally {
          if (initMode !== null) engine.context.startupPending.delete(name);
        }
      }
      window.__lamboCityStartupProgress.completedModules += 1;
      await yieldToRender();
    }
  }

  window.__lamboCityStartupProgress = { stage: startupStages.length + 1, totalStages: startupStages.length + 1, phase: "complete", completed: true };
  window.__lamboCityWorldReady = true;
  window.__lamboCityStartupStatus =
    window.__lamboCityStartupFailures.length > 0 ? "degraded" : "ready";
}

loadWorldInStages().catch(error => {
  window.__lamboCityStartupStatus = "failed";
  window.__lamboCityStartupError = String(error?.message || error);
  console.error("LAMBO CITY staged startup failed unexpectedly:", error);
});

const destinationLoads = new Map();
window.__lamboCityPrepareFloor = floor => {
  if (floor !== 3 && floor !== 4) return Promise.resolve();
  if (!destinationLoads.has(floor)) {
    const load = executionScheduler.schedule({
      id: "records-hq-floor-" + floor,
      area: "records-hq",
      run: async () => {
      if (floor === 3) {
        window.__lamboCityFloor3Ready = false;
        const [executive, details, experience] = await Promise.all([
          import("./recordsHQFloor3Executive.js"),
          import("./recordsHQFloor3Details.js"),
          import("./recordsHQFloor3Experience.js")
        ]);
        if (!engine.scene) throw new Error("The LAMBO CITY scene is not ready for Floor 3.");
        const systems = {
          recordsHQFloor3Executive: executive.default,
          recordsHQFloor3Details: details.default,
          recordsHQFloor3Experience: experience.default
        };
        for (const [name, system] of Object.entries(systems)) {
          if (!system || typeof system.init !== "function") throw new Error("Floor 3 module failed to initialize: " + name);
        }
        Object.assign(engine.systems, systems);
        engine.context.systems = engine.systems;
        if (!engine.scene.getObjectByName("recordsHQFloor3Executive")) systems.recordsHQFloor3Executive.init(engine.scene);
        if (!engine.scene.getObjectByName("floor3ExecutiveDetails")) systems.recordsHQFloor3Details.init(engine.scene);
        systems.recordsHQFloor3Experience.init(engine.scene, engine.context);
        if (!engine.scene.getObjectByName("recordsHQFloor3Executive") || !engine.scene.getObjectByName("floor3ExecutiveDetails")) {
          throw new Error("Floor 3 scene layers did not attach to the live scene.");
        }
        window.__lamboCityFloor3Ready = true;
      } else {
        const rooftop = await import("./recordsHQRooftopVIP.js");
        engine.systems.recordsHQRooftopVIP = rooftop.default;
        engine.context.systems = engine.systems;
        engine.systems.recordsHQRooftopVIP?.init?.(engine.scene);
      }
      }
    }).catch(error => {
      destinationLoads.delete(floor);
      throw error;
    });
    destinationLoads.set(floor, load);
  }
  return destinationLoads.get(floor);
};
