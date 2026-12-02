// LAMBO CITY — Premium Runway Character Layer
// Uses Ara 3D Gen's MIT-licensed runtime and CC0 MakeHuman character data.
// This is an additive replacement layer: the existing runway rigs remain as
// hidden fallbacks and retain all original choreography and approved positions.
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ARA3D_MODULE = "https://cdn.jsdelivr.net/npm/ara3d@0.20.0/dist/index.js";
const TARGET_HEIGHT = 2.88;
const CHARACTER_OPTIONS = Object.freeze({ detail: "medium", animations: ["idle", "walk"] });

const COLLECTION = Object.freeze([
  {
    name: "THE MARINA ICON",
    params: {
      name: "The Marina Icon", gender: 1, ageYears: 29, muscle: 0.58, weight: 0.44, height: 0.58, proportions: 0.82,
      african: 0.86, asian: 0.08, caucasian: 0.06, hair: "cornrows", hairColor: "#17120f", facialHair: "short_beard",
      top: "camp_shirt", jacket: "suit_jacket", bottom: "suit_trousers", shoes: "loafers",
      accessories: ["gold_chains", "watch_gold", "sunglasses_sleek"],
      garmentStyles: {
        camp_shirt: { pattern: "resort_geo", color: "#eee8d9", color2: "#172b43" },
        suit_jacket: { pattern: "suiting", color: "#172b43" },
        suit_trousers: { pattern: "pinstripe", color: "#171a20" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "THE PEARL CLUB",
    params: {
      name: "The Pearl Club", gender: 0, ageYears: 27, muscle: 0.36, weight: 0.43, height: 0.56, proportions: 0.84,
      african: 0.12, asian: 0.72, caucasian: 0.16, hair: "long01", hairColor: "#241b18", earrings: "pearl_drops",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["pearl_necklace", "watch_gold", "sunglasses"],
      garmentStyles: {
        silk_blouse: { pattern: "satin", color: "#f2eadb" },
        suit_jacket: { pattern: "suiting", color: "#e6dece" },
        pencil_skirt_midi: { pattern: "pinstripe", color: "#252b33" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "THE EMERALD DECK",
    params: {
      name: "The Emerald Deck", gender: 1, ageYears: 28, muscle: 0.62, weight: 0.48, height: 0.62, proportions: 0.80,
      african: 0.66, asian: 0.19, caucasian: 0.15, hair: "short03", hairColor: "#171616", facialHair: "stubble",
      top: "oversized_tee", jacket: "racing_jacket", bottom: "baggy_jeans", shoes: "sneakers",
      accessories: ["cuban_chain", "watch_silver", "aviators"],
      garmentStyles: {
        oversized_tee: { pattern: "resort_geo", color: "#17483e", color2: "#e9e1cf" },
        racing_jacket: { pattern: "suiting", color: "#152a25" },
        baggy_jeans: { pattern: "denim", color: "#202c36" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "THE AFTER HOURS",
    params: {
      name: "The After Hours", gender: 0, ageYears: 26, muscle: 0.34, weight: 0.42, height: 0.55, proportions: 0.86,
      african: 0.42, asian: 0.18, caucasian: 0.40, hair: "afro01", hairColor: "#241812", earrings: "small_hoops",
      top: "cocktail_dress", shoes: "heels", accessories: ["gold_chains", "watch_gold"],
      garmentStyles: { cocktail_dress: { pattern: "satin", color: "#34233f" } },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  }
]);

function setCharacterAction(rig, name) {
  const next = name === "walk" ? rig._walkAction : rig._idleAction;
  if (!next || rig._currentAction === next) return;
  if (rig._currentAction) rig._currentAction.fadeOut(0.18);
  next.reset().fadeIn(0.18).play();
  rig._currentAction = next;
}

async function buildPremiumCast(system) {
  const runway = system._runway;
  const models = runway?._models;
  if (!Array.isArray(models) || models.length !== COLLECTION.length) {
    throw new Error("The existing four-look runway cast was not ready.");
  }

  const { createCharacter } = await import(ARA3D_MODULE);
  for (let index = 0; index < COLLECTION.length; index++) {
    const rig = models[index];
    const existingModel = rig.model;
    const parent = existingModel?.parent;
    if (!existingModel || !parent) continue;

    const character = await createCharacter(
      { kind: "ara-character", version: 1, params: COLLECTION[index].params },
      {
        ...CHARACTER_OPTIONS,
        onProgress: (label, fraction) => {
          system._progress = {
            character: COLLECTION[index].name,
            label: String(label || "Building character"),
            fraction: Number.isFinite(fraction) ? fraction : 0
          };
        }
      }
    );

    const model = character.scene;
    const height = Number(character.height);
    const scale = height > 0 ? TARGET_HEIGHT / height : 1;
    model.scale.setScalar(scale);
    model.position.set(existingModel.position.x, existingModel.position.y, existingModel.position.z);
    model.rotation.copy(existingModel.rotation);
    model.visible = existingModel.visible;
    model.name = "lamboPremiumRunwayCharacter_" + (index + 1);
    model.userData.lamboCityPremiumCharacter = {
      collection: "LAMBO CITY YACHT CLUB — COLLECTION 001",
      look: COLLECTION[index].name,
      generator: "Ara 3D Gen",
      identityPersistent: true,
      wardrobeEditable: true
    };

    const mixer = new THREE.AnimationMixer(model);
    const walkClip = character.clip("walk");
    const idleClip = character.clip("idle");
    const walkAction = walkClip ? mixer.clipAction(walkClip) : null;
    const idleAction = idleClip ? mixer.clipAction(idleClip) : null;
    if (walkAction) walkAction.setLoop(THREE.LoopRepeat, Infinity);
    if (idleAction) idleAction.setLoop(THREE.LoopRepeat, Infinity);

    parent.add(model);
    existingModel.visible = false;
    rig._proceduralFallback = existingModel;
    rig.model = model;
    rig._premiumCharacter = character;
    rig._premiumMixer = mixer;
    rig._walkAction = walkAction;
    rig._idleAction = idleAction;
    rig._currentAction = null;
    setCharacterAction(rig, index === runway._activeIndex ? "walk" : "idle");
    system._loadedCount = index + 1;
    system._progress = { character: COLLECTION[index].name, label: "Ready", fraction: 1 };
    // Give Safari a paint/input opportunity between generated characters.
    await new Promise(resolve => requestAnimationFrame(() => resolve()));
  }

  system._ready = system._loadedCount === COLLECTION.length;
  if (system._ready) console.info("[LAMBO CITY] Premium runway cast ready: four rigged, animated human characters.");
}

export default {
  init(scene, context) {
    if (this._started) return;
    const runway = context?.systems?.heroFashionRunwayShow;
    if (!runway?._models?.length) {
      console.warn("[LAMBO CITY] Premium runway layer skipped: the runway show was not initialized.");
      return;
    }
    this._started = true;
    this._runway = runway;
    this._loadedCount = 0;
    this._ready = false;
    this._failed = false;
    this._progress = { character: "LAMBO CITY COLLECTION 001", label: "Waiting until the runway is nearby", fraction: 0 };
    this._loadStarted = false;
  },

  update(delta, context) {
    if (!this._runway?._models) return;
    const player = context?.player;
    if (!this._loadStarted && player?.position) {
      const distance = Math.hypot(player.position.x, player.position.z - 96);
      if (distance <= 70) {
        this._loadStarted = true;
        this._progress = { character: "LAMBO CITY COLLECTION 001", label: "Loading nearby runway cast", fraction: 0 };
        this._loadPromise = buildPremiumCast(this).catch(error => {
          this._failed = true;
          this._error = String(error?.message || error);
          this._progress = { character: "Existing runway cast", label: "Premium models unavailable; original show preserved", fraction: 0 };
          console.warn("[LAMBO CITY] Premium runway models unavailable; keeping the existing cast.", error);
        });
      }
    }
    if (!this._loadedCount) return;
    const safeDelta = Math.min(Math.max(delta || 0, 0), 0.05);
    const activeIndex = this._runway._activeIndex;
    const phase = this._runway._phase;
    for (let index = 0; index < this._loadedCount; index++) {
      const rig = this._runway._models[index];
      if (!rig?._premiumMixer || !rig.model?.visible) continue;
      const isWalking = index === activeIndex && (phase === "approach" || phase === "return");
      setCharacterAction(rig, isWalking ? "walk" : "idle");
      rig._premiumMixer.update(safeDelta);
      rig._premiumCharacter?.update?.(safeDelta);
    }
  },

  getStatus() {
    return {
      ready: !!this._ready, failed: !!this._failed, loaded: this._loadedCount || 0,
      total: COLLECTION.length, progress: this._progress, error: this._error || null
    };
  }
};
