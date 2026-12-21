export default class Engine {
  constructor() {
    this.systems = {};
    this.lastTime = 0;
    this.context = { startupPending: new Set(), systemFailures: [] };
    this.failedSystems = new Set();
    // Per-system timing is opt-in and only enabled for explicit ?perf=1 diagnostics.
    this.performanceDiagnosticsEnabled = typeof window !== "undefined" &&
      new URLSearchParams(window.location.search).get("perf") === "1";
    this.systemPerformance = new Map();
    this.lastSystemPerformancePublishAt = 0;
  }
  registerSystems(systems) {
    this.systems = systems;
  }
  init() {
    this.scene = this.systems.scene?.init?.();
    this.camera = this.systems.camera?.init?.();
    this.renderer = this.systems.renderer?.init?.();
    this.context.scene = this.scene;
    this.context.camera = this.camera;
    this.context.renderer = this.renderer;
    this.context.systems = this.systems;
    this.systems.input?.init?.();
    this.systems.performanceMonitor?.init?.(this.renderer, this.context);
    this.systems.world?.init?.(this.scene);
    this.systems.festivalStageUpgrade?.init?.(this.scene, this.context);
    this.systems.festivalStageArchitecture?.init?.(this.scene, this.context);
    this.systems.festivalStageFinishing?.init?.(this.scene, this.context);
    this.systems.festivalAudienceZone?.init?.(this.scene, this.context);
    this.systems.water?.init?.(this.scene);
    this.systems.dock?.init?.(this.scene);
    this.systems.dockPath?.init?.(this.scene);
    this.systems.sky?.init?.(this.scene);
    this.systems.lighting?.init?.(this.scene);
    this.systems.palms?.init?.(this.scene);
    this.systems.yacht?.init?.(this.scene);
    this.systems.cars?.init?.(this.scene);
    this.systems.npc?.init?.(this.scene);
    this.systems.characterSystem?.init?.(this.scene, this.context);
    this.systems.dockLife?.init?.(this.scene, this.context);
    this.systems.heroPerformance?.init?.(this.scene);
    this.systems.heroPostPerformance?.init?.(this.scene);
    this.systems.heroSecurityExperience?.init?.(this.scene, this.context);
    this.systems.cinematicFlow?.init?.(this.scene);
    this.systems.worldSkin?.init?.(this.scene);
    this.systems.dockCore?.init?.(this.scene);
    this.systems.marina?.init?.(this.scene);
    this.systems.waterfrontStorefrontDetails?.init?.(this.scene, this.context);
    this.systems.conferenceCenterDistrict?.init?.(this.scene, this.context);
    this.systems.stageVideo?.init?.(this.scene);
    this.systems.stageScreenMedia?.init?.(this.scene);
    this.systems.stageBanner?.init?.(this.scene);
    this.systems.ambientMusic?.init?.();
    this.systems.stageMusic?.init?.();
    this.systems.stageAudioZone?.init?.(this.scene);
    this.systems.collision?.init?.();
    this.systems.stageSpotlights?.init?.(this.scene);
    this.systems.stageLasers?.init?.(this.scene);
    this.systems.stageSmoke?.init?.(this.scene);
    this.systems.stageCrowdPulse?.init?.(this.scene);
    this.systems.stageLiveDrummer?.init?.(this.scene, this.context);
    this.systems.stageFireworks?.init?.(this.scene, this.context);
    this.systems.grandStagePier?.init?.(this.scene);
    this.systems.yachtLuxuryDetails?.init?.(this.scene);
    this.systems.villaLuxuryDetails?.init?.(this.scene);
    this.systems.dockEntranceLuxury?.init?.(this.scene);
    this.systems.dockLuxuryOverhaul?.init?.(this.scene);
    this.systems.recordsHQ?.init?.(this.scene);
    this.systems.recordsHQFoundation?.init?.(this.scene);
    this.systems.elevator?.init?.(this.scene);
    this.systems.recordsHQFloor1?.init?.(this.scene);
    this.systems.recordsHQFloor2Studio?.init?.(this.scene);
    this.systems.floor2StudioApp?.init?.(this.scene, this.context);
    this.systems.floor2InstrumentApp?.init?.(this.scene, this.context);
    this.systems.floor2DrumStation?.init?.(this.scene, this.context);
    this.systems.floor2StudioNavigation?.init?.(this.scene, this.context);
    this.systems.recordsHQFloor3Executive?.init?.(this.scene);
    this.systems.recordsHQFloor3Details?.init?.(this.scene);
    this.systems.recordsHQFloor3Experience?.init?.(this.scene, this.context);
    this.systems.recordsHQRooftopVIP?.init?.(this.scene);
    this.systems.recordsHQEntranceThreshold?.init?.(this.scene);
    this.systems.recordsHQMediaDetails?.init?.(this.scene);
    this.systems.recordsHQMerchDetails?.init?.(this.scene);
    this.systems.heroCareerCenter?.init?.(this.scene, this.context);
    this.systems.recordsHQElevator?.init?.(this.scene);
    this.systems.floor2StudioSession?.init?.(this.scene, this.context);
    this.systems.studioMixMasterConsole3D?.init?.(this.scene, this.context);
    this.systems.floor2LiveDrummer?.init?.(this.scene, this.context);
    this.systems.floor2VocalBooth3D?.init?.(this.scene, this.context);
    this.systems.floor2CitySynth?.init?.(this.scene, this.context);
    this.systems.boardwalkOverlooks?.init?.(this.scene);
    this.systems.player?.init?.(this.scene);
    this.systems.hud?.init?.();
    this.loop();
  }
  loop = (time = 0) => {
    requestAnimationFrame(this.loop);
    const delta = Math.min((time - this.lastTime) / 1000, 0.033);
    this.lastTime = time;
    this.update(delta);
    this.render();
  };
  disableSystem(name, phase, error) {
    if (this.failedSystems.has(name)) return;
    this.failedSystems.add(name);
    const record = {
      system: name,
      phase,
      message: String(error?.message || error),
      timestamp: Date.now()
    };
    this.context.systemFailures.push(record);
    if (typeof window !== "undefined") {
      window.__lamboCitySystemFailures ||= [];
      window.__lamboCitySystemFailures.push(record);
      window.__lamboCityStartupError ||= name + " " + phase + ": " + record.message;
    }
    console.error("[LAMBO CITY] " + name + "." + phase + " failed; isolating this feature.", error);
  }
  update(delta) {
    this.context.delta = delta;
    for (const name in this.systems) {
      if (!Object.prototype.hasOwnProperty.call(this.systems, name)) continue;
      if (this.context.startupPending?.has(name) || this.failedSystems.has(name)) continue;
      const startedAt = this.performanceDiagnosticsEnabled ? performance.now() : 0;
      try {
        this.systems[name]?.update?.(delta, this.context);
      } catch (error) {
        this.disableSystem(name, "update", error);
      } finally {
        if (this.performanceDiagnosticsEnabled) {
          const durationMs = Math.max(0, performance.now() - startedAt);
          const record = this.systemPerformance.get(name) || {
            system: name, totalMs: 0, calls: 0, maxMs: 0, lastMs: 0
          };
          record.totalMs += durationMs;
          record.calls += 1;
          record.maxMs = Math.max(record.maxMs, durationMs);
          record.lastMs = durationMs;
          this.systemPerformance.set(name, record);
        }
      }
    }

    if (this.performanceDiagnosticsEnabled) {
      const now = performance.now();
      if (now - this.lastSystemPerformancePublishAt >= 1000) {
        const systems = [...this.systemPerformance.values()]
          .sort((a, b) => b.totalMs - a.totalMs)
          .slice(0, 12)
          .map(item => ({
            system: item.system,
            totalMs: Number(item.totalMs.toFixed(2)),
            averageMs: Number((item.totalMs / Math.max(1, item.calls)).toFixed(3)),
            maxMs: Number(item.maxMs.toFixed(3)),
            calls: item.calls
          }));
        window.__lamboCitySystemPerformance = {
          sampledAt: Math.round(now),
          sampleWindowMs: Math.round(now - this.lastSystemPerformancePublishAt) || 1000,
          systems
        };
        this.systemPerformance.clear();
        this.lastSystemPerformancePublishAt = now;
      }
    }
  }
  render() {
    if (!this.scene || !this.camera || !this.renderer || this.failedSystems.has("renderer")) return;
    try {
      this.renderer.render(this.scene, this.camera);
    } catch (error) {
      this.disableSystem("renderer", "render", error);
    }
  }
}
