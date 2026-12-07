// LAMBO CITY — Realistic Crowd Character Layer
// Uses the same reviewed Ara 3D Gen runtime as the existing runway cast.
// Existing NPC roots, positions, personalities, movement, collision boundaries,
// stage choreography, and procedural appearance rigs remain authoritative.
// Generated models are additive visual children; original rigs remain fallbacks.
import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ARA3D_MODULE = "https://cdn.jsdelivr.net/npm/ara3d@0.20.0/dist/index.js";
const TARGET_HEIGHT = 2.88;
const LOAD_DISTANCE = 46;
const CROWD_CENTER_Z = -59;
const CHARACTER_OPTIONS = Object.freeze({
  detail: "medium",
  animations: ["idle", "walk"]
});

const COLLECTION = Object.freeze([
  {
    name: "MAYA",
    params: {
      name: "Maya", gender: 0, ageYears: 27, muscle: 0.34, weight: 0.43, height: 0.56, proportions: 0.84,
      african: 0.78, asian: 0.08, caucasian: 0.14, hair: "long01", hairColor: "#17120f",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["gold_chains", "watch_gold", "sunglasses"],
      garmentStyles: {
        silk_blouse: { pattern: "satin", color: "#eee6d7" },
        suit_jacket: { pattern: "suiting", color: "#24344a" },
        pencil_skirt_midi: { pattern: "pinstripe", color: "#20252d" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "JORDAN",
    params: {
      name: "Jordan", gender: 1, ageYears: 29, muscle: 0.55, weight: 0.45, height: 0.59, proportions: 0.82,
      african: 0.82, asian: 0.08, caucasian: 0.10, hair: "cornrows", hairColor: "#17120f", facialHair: "short_beard",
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
    name: "KAI",
    params: {
      name: "Kai", gender: 1, ageYears: 24, muscle: 0.62, weight: 0.46, height: 0.61, proportions: 0.81,
      african: 0.18, asian: 0.66, caucasian: 0.16, hair: "short03", hairColor: "#171616", facialHair: "stubble",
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
    name: "AMARA",
    params: {
      name: "Amara", gender: 0, ageYears: 26, muscle: 0.32, weight: 0.41, height: 0.55, proportions: 0.86,
      african: 0.88, asian: 0.04, caucasian: 0.08, hair: "afro01", hairColor: "#241812", earrings: "small_hoops",
      top: "cocktail_dress", shoes: "heels", accessories: ["gold_chains", "watch_gold"],
      garmentStyles: { cocktail_dress: { pattern: "satin", color: "#34233f" } },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "LEO",
    params: {
      name: "Leo", gender: 1, ageYears: 31, muscle: 0.48, weight: 0.47, height: 0.58, proportions: 0.83,
      african: 0.08, asian: 0.12, caucasian: 0.80, hair: "short03", hairColor: "#6b4226",
      top: "camp_shirt", jacket: "suit_jacket", bottom: "suit_trousers", shoes: "loafers",
      accessories: ["watch_silver", "sunglasses"],
      garmentStyles: {
        camp_shirt: { pattern: "resort_geo", color: "#e8dfcd", color2: "#42556b" },
        suit_jacket: { pattern: "suiting", color: "#28313d" },
        suit_trousers: { pattern: "pinstripe", color: "#252a32" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "NIA",
    params: {
      name: "Nia", gender: 0, ageYears: 23, muscle: 0.30, weight: 0.40, height: 0.54, proportions: 0.86,
      african: 0.64, asian: 0.22, caucasian: 0.14, hair: "long01", hairColor: "#211b18",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["pearl_necklace", "watch_gold"],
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
    name: "MILES",
    params: {
      name: "Miles", gender: 1, ageYears: 27, muscle: 0.58, weight: 0.46, height: 0.60, proportions: 0.82,
      african: 0.08, asian: 0.80, caucasian: 0.12, hair: "short03", hairColor: "#171616", facialHair: "stubble",
      top: "oversized_tee", jacket: "racing_jacket", bottom: "baggy_jeans", shoes: "sneakers",
      accessories: ["cuban_chain", "watch_silver"],
      garmentStyles: {
        oversized_tee: { pattern: "resort_geo", color: "#e7e0d2", color2: "#243b53" },
        racing_jacket: { pattern: "suiting", color: "#263c50" },
        baggy_jeans: { pattern: "denim", color: "#253b56" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "ZARA",
    params: {
      name: "Zara", gender: 0, ageYears: 28, muscle: 0.34, weight: 0.44, height: 0.57, proportions: 0.84,
      african: 0.36, asian: 0.18, caucasian: 0.46, hair: "afro01", hairColor: "#241812",
      top: "cocktail_dress", shoes: "heels", accessories: ["gold_chains", "watch_gold", "sunglasses"],
      garmentStyles: { cocktail_dress: { pattern: "satin", color: "#263d35" } },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "ELI",
    params: {
      name: "Eli", gender: 1, ageYears: 30, muscle: 0.44, weight: 0.48, height: 0.57, proportions: 0.83,
      african: 0.05, asian: 0.08, caucasian: 0.87, hair: "short03", hairColor: "#302018", facialHair: "stubble",
      top: "camp_shirt", jacket: "suit_jacket", bottom: "suit_trousers", shoes: "loafers",
      accessories: ["watch_silver", "sunglasses_sleek"],
      garmentStyles: {
        camp_shirt: { pattern: "resort_geo", color: "#eee8d9", color2: "#42556b" },
        suit_jacket: { pattern: "suiting", color: "#202b3a" },
        suit_trousers: { pattern: "pinstripe", color: "#252a32" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "SIENNA",
    params: {
      name: "Sienna", gender: 0, ageYears: 25, muscle: 0.31, weight: 0.42, height: 0.56, proportions: 0.85,
      african: 0.42, asian: 0.38, caucasian: 0.20, hair: "long01", hairColor: "#241b18",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["pearl_necklace", "watch_gold", "sunglasses"],
      garmentStyles: {
        silk_blouse: { pattern: "satin", color: "#f1e8d7" },
        suit_jacket: { pattern: "suiting", color: "#253c4b" },
        pencil_skirt_midi: { pattern: "pinstripe", color: "#20252d" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "NOAH",
    params: {
      name: "Noah", gender: 1, ageYears: 26, muscle: 0.56, weight: 0.45, height: 0.60, proportions: 0.82,
      african: 0.52, asian: 0.18, caucasian: 0.30, hair: "cornrows", hairColor: "#17120f", facialHair: "short_beard",
      top: "oversized_tee", jacket: "racing_jacket", bottom: "baggy_jeans", shoes: "sneakers",
      accessories: ["cuban_chain", "watch_gold", "aviators"],
      garmentStyles: {
        oversized_tee: { pattern: "resort_geo", color: "#17483e", color2: "#e9e1cf" },
        racing_jacket: { pattern: "suiting", color: "#172b43" },
        baggy_jeans: { pattern: "denim", color: "#202c36" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "IMANI",
    params: {
      name: "Imani", gender: 0, ageYears: 29, muscle: 0.33, weight: 0.44, height: 0.55, proportions: 0.85,
      african: 0.90, asian: 0.04, caucasian: 0.06, hair: "afro01", hairColor: "#1d1512", earrings: "small_hoops",
      top: "cocktail_dress", shoes: "heels", accessories: ["gold_chains", "watch_gold"],
      garmentStyles: { cocktail_dress: { pattern: "satin", color: "#34233f" } },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "LUCA",
    params: {
      name: "Luca", gender: 1, ageYears: 28, muscle: 0.50, weight: 0.46, height: 0.58, proportions: 0.83,
      african: 0.12, asian: 0.30, caucasian: 0.58, hair: "short03", hairColor: "#4a3025",
      top: "camp_shirt", jacket: "suit_jacket", bottom: "suit_trousers", shoes: "loafers",
      accessories: ["watch_silver", "sunglasses"],
      garmentStyles: {
        camp_shirt: { pattern: "resort_geo", color: "#eee8d9", color2: "#263b52" },
        suit_jacket: { pattern: "suiting", color: "#263b52" },
        suit_trousers: { pattern: "pinstripe", color: "#20252d" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "AVERY",
    params: {
      name: "Avery", gender: 0, ageYears: 27, muscle: 0.35, weight: 0.43, height: 0.57, proportions: 0.84,
      african: 0.28, asian: 0.28, caucasian: 0.44, hair: "long01", hairColor: "#302018",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["pearl_necklace", "watch_gold"],
      garmentStyles: {
        silk_blouse: { pattern: "satin", color: "#eee6d7" },
        suit_jacket: { pattern: "suiting", color: "#e8e0cf" },
        pencil_skirt_midi: { pattern: "pinstripe", color: "#26313b" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "JALEN",
    params: {
      name: "Jalen", gender: 1, ageYears: 25, muscle: 0.64, weight: 0.47, height: 0.62, proportions: 0.81,
      african: 0.86, asian: 0.06, caucasian: 0.08, hair: "cornrows", hairColor: "#17120f", facialHair: "short_beard",
      top: "oversized_tee", jacket: "racing_jacket", bottom: "baggy_jeans", shoes: "sneakers",
      accessories: ["cuban_chain", "watch_gold", "sunglasses_sleek"],
      garmentStyles: {
        oversized_tee: { pattern: "resort_geo", color: "#e8e0cf", color2: "#172b43" },
        racing_jacket: { pattern: "suiting", color: "#172b43" },
        baggy_jeans: { pattern: "denim", color: "#202c36" }
      },
      rig: "game", faceBones: true, faceShapes: true, speechShapes: true,
      restPose: "A", expression: "neutral", teeth: "teeth_base", tongue: true
    }
  },
  {
    name: "SKYE",
    params: {
      name: "Skye", gender: 0, ageYears: 24, muscle: 0.30, weight: 0.40, height: 0.55, proportions: 0.86,
      african: 0.22, asian: 0.42, caucasian: 0.36, hair: "long01", hairColor: "#241b18",
      top: "silk_blouse", jacket: "suit_jacket", bottom: "pencil_skirt_midi", shoes: "heels",
      accessories: ["pearl_necklace", "watch_gold", "sunglasses"],
      garmentStyles: {
        silk_blouse: { pattern: "satin", color: "#f2eadb" },
        suit_jacket: { pattern: "suiting", color: "#263d35" },
        pencil_skirt_midi: { pattern: "pinstripe", color: "#252b33" }
      },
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

function normalizeModel(model, character) {
  const initialBounds = new THREE.Box3().setFromObject(model);
  const initialSize = initialBounds.getSize(new THREE.Vector3());
  const reportedHeight = Number(character.height);
  const height = initialSize.y > 0 ? initialSize.y : reportedHeight;
  if (!Number.isFinite(height) || height <= 0) {
    throw new Error("Generated character has no measurable height.");
  }

  model.scale.setScalar(TARGET_HEIGHT / height);
  model.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  model.position.x -= center.x;
  model.position.z -= center.z;
  model.position.y -= bounds.min.y;
  model.updateMatrixWorld(true);
}

function findRightHand(model) {
  let hand = null;
  model.traverse(object => {
    if (hand || !object.isBone) return;
    const name = String(object.name || "").toLowerCase().replace(/[^a-z]/g, "");
    if (name.includes("righthand") || name.endsWith("handr") || name === "handr") hand = object;
  });
  return hand;
}

function attachPhoneToHand(rig, model) {
  if (!rig.phone) return;
  const hand = findRightHand(model);
  if (!hand) {
    rig.phone.visible = false;
    return;
  }
  rig.phone.parent?.remove(rig.phone);
  hand.add(rig.phone);
  rig.phone.position.set(0, -0.025, 0.075);
  rig.phone.rotation.set(0, 0, 0);
  rig.phone.scale.setScalar(0.55);
}

function setFallbackVisible(rig, visible) {
  for (const part of [rig.body, rig.headPivot, rig.leftArm, rig.rightArm, rig.leftLeg, rig.rightLeg]) {
    if (part) part.visible = visible;
  }
  const wardrobe = rig.mesh?.getObjectByName?.("lamboCityWardrobe");
  if (wardrobe) wardrobe.visible = visible;
}

async function buildPremiumCrowd(system) {
  const crowd = system._crowd;
  if (!Array.isArray(crowd) || crowd.length !== COLLECTION.length) {
    throw new Error("The existing sixteen-character crowd was not ready.");
  }

  const { createCharacter } = await import(ARA3D_MODULE);
  for (let index = 0; index < COLLECTION.length; index++) {
    const rig = crowd[index];
    const spec = COLLECTION[index];
    let model = null;
    try {
      const character = await createCharacter(
        { kind: "ara-character", version: 1, params: spec.params },
        {
          ...CHARACTER_OPTIONS,
          onProgress: (label, fraction) => {
            system._progress = {
              character: spec.name,
              label: String(label || "Building human character"),
              fraction: (index + (Number.isFinite(fraction) ? fraction : 0)) / COLLECTION.length
            };
          }
        }
      );

      model = character.scene;
      if (!model) throw new Error("Character generator returned no scene.");
      normalizeModel(model, character);

      const walkClip = character.clip("walk");
      const idleClip = character.clip("idle");
      if (!walkClip || !idleClip) {
        throw new Error("Generated character is missing its idle or walk animation.");
      }

      model.name = "lamboPremiumCrowdCharacter_" + String(index + 1).padStart(2, "0");
      model.userData.lamboCityPremiumCharacter = {
        id: rig.id,
        name: spec.name,
        generator: "Ara 3D Gen",
        collection: "LAMBO CITY YACHT CLUB — CROWD CAST 001",
        detail: CHARACTER_OPTIONS.detail,
        identityPersistent: true,
        wardrobeEditable: true
      };

      const mixer = new THREE.AnimationMixer(model);
      const walkAction = mixer.clipAction(walkClip);
      const idleAction = mixer.clipAction(idleClip);
      walkAction.setLoop(THREE.LoopRepeat, Infinity);
      idleAction.setLoop(THREE.LoopRepeat, Infinity);

      rig.mesh.add(model);
      attachPhoneToHand(rig, model);
      setFallbackVisible(rig, false);

      rig._premiumCharacter = character;
      rig._premiumModel = model;
      rig._premiumMixer = mixer;
      rig._walkAction = walkAction;
      rig._idleAction = idleAction;
      rig._currentAction = null;
      setCharacterAction(rig, "idle");

      system._loadedCount++;
      system._progress = {
        character: spec.name,
        label: "Realistic character ready",
        fraction: system._loadedCount / COLLECTION.length
      };
    } catch (error) {
      if (model?.parent) model.parent.remove(model);
      setFallbackVisible(rig, true);
      system._failures.push({ character: spec.name, message: String(error?.message || error) });
      console.warn("[LAMBO CITY] Premium crowd model unavailable; preserving the original character:", spec.name, error);
    }

    // Yield between models so iPad Safari can paint and process touch input.
    await new Promise(resolve => requestAnimationFrame(() => resolve()));
  }

  system._ready = system._loadedCount === COLLECTION.length;
  system._partial = system._loadedCount > 0 && !system._ready;
  if (system._ready) console.info("[LAMBO CITY] Premium crowd cast ready: sixteen animated human characters.");
}

export default {
  init(scene, context) {
    if (this._started) return;
    const npc = context?.systems?.npc;
    const crowd = npc?.getCrowdCharacters?.() || [];
    if (!crowd.length) {
      console.warn("[LAMBO CITY] Premium crowd layer skipped: the existing crowd was not initialized.");
      return;
    }

    this._started = true;
    this._scene = scene;
    this._crowd = crowd;
    this._characterSystem = context?.systems?.characterSystem || null;
    this._loadedCount = 0;
    this._ready = false;
    this._partial = false;
    this._failed = false;
    this._failures = [];
    this._loadStarted = false;
    this._stateRefresh = 0;
    this._behaviors = [];
    this._progress = {
      character: "LAMBO CITY CROWD CAST 001",
      label: "Waiting until the player approaches the Grand Stage",
      fraction: 0
    };
  },

  update(delta, context) {
    if (!this._started) return;
    const safeDelta = Math.min(Math.max(Number(delta) || 0, 0), 0.05);
    const player = context?.player;

    if (!this._loadStarted && player?.position) {
      const distance = Math.hypot(player.position.x, player.position.z - CROWD_CENTER_Z);
      if (distance <= LOAD_DISTANCE) {
        this._loadStarted = true;
        this._progress = {
          character: "LAMBO CITY CROWD CAST 001",
          label: "Loading nearby human characters",
          fraction: 0
        };
        this._loadPromise = buildPremiumCrowd(this).catch(error => {
          this._failed = true;
          this._error = String(error?.message || error);
          this._progress = {
            character: "Original crowd cast",
            label: "Premium models unavailable; original crowd preserved",
            fraction: 0
          };
          console.warn("[LAMBO CITY] Premium crowd generation unavailable; keeping the original cast.", error);
        });
      }
    }

    if (!this._loadedCount) return;
    this._stateRefresh += safeDelta;
    if (this._stateRefresh >= 0.15) {
      this._stateRefresh = 0;
      this._behaviors = this._characterSystem?.getCharacters?.() || [];
    }

    for (let index = 0; index < this._crowd.length; index++) {
      const rig = this._crowd[index];
      if (!rig?._premiumMixer || !rig._premiumModel?.visible) continue;
      const behavior = this._behaviors[index]?.behavior;
      setCharacterAction(rig, behavior === "walking" ? "walk" : "idle");
      rig._premiumMixer.update(safeDelta);
      rig._premiumCharacter?.update?.(safeDelta);
    }
  },

  getStatus() {
    return {
      started: !!this._started,
      loading: !!this._loadStarted && !this._ready && !this._failed,
      ready: !!this._ready,
      partial: !!this._partial,
      failed: !!this._failed,
      loaded: this._loadedCount || 0,
      total: COLLECTION.length,
      progress: this._progress,
      failures: [...(this._failures || [])],
      error: this._error || null
    };
  }
};
