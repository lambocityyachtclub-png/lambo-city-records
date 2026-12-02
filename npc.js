import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { createHeroModel } from "./hero-model.js";
import { applyCharacterLook, CHARACTER_IDENTITY_PROFILES, CHARACTER_WARDROBE_PROFILES } from "./characterWardrobeSystem.js";
let heroMesh, crowdNPCs = [], time = 0, giftGiven = false, heroPresenceRig = null;
let performanceMode = false;
let welcomeShown = false;
export default {
  init(scene) {
    heroMesh = new THREE.Group();
    const dm = new THREE.MeshStandardMaterial({color:0x0a0a0a});
    const sm = new THREE.MeshStandardMaterial({color:0x8d5524});
    const gm = new THREE.MeshStandardMaterial({color:0xffd700,emissive:0xffd700,emissiveIntensity:0.5});
    try {
      const heroVisual = createHeroModel(THREE);
      heroMesh.add(heroVisual);
      heroPresenceRig = {};
      heroVisual.traverse(object => {
        if (["head", "torso", "armL", "armR"].includes(object.name)) heroPresenceRig[object.name] = object;
      });
    } catch (error) {
      console.error("[LAMBO CITY] HERO model failed; using original HERO visual.", error);
      buildFallbackHero(THREE, heroMesh, dm, sm, gm);
    }
    heroMesh.position.set(2.5,1.3,6);
    heroMesh.rotation.y = 0;
    scene.add(heroMesh);
    // The opening welcome is intentionally not shown at game startup.
    // Progression can call showWelcome() when the player reaches the right moment.
    welcomeShown = false;

    crowdNPCs = [];
    const outfitColors = [0xe85d3f,0x2878a8,0x4f8a57,0xe5b84b,0x7652a8,0xd45d8b,0x39a89b,0xf0eee6,0x29445f,0xd18a50,0x6f7d42,0xb64d3f,0x4b6f91,0x9b7b54,0x8a5572,0x3c7771];
    const skinColors = [0x8d5524,0xc68642,0xe0ac69,0xf1c27d,0x6f4428,0x9b6543,0xd19a72,0x754c24];
    const hairColors = [0x17120f,0x302018,0x6b4226,0x9a7448,0x211b28,0x4a3025,0x161616,0xb08a58];
    const pantColors = [0x20252d,0xe9e5dc,0x25384a,0x34343a,0x7c766c,0x1e3032,0xd5c6ad,0x2a2a35];
    const shoeMaterial = new THREE.MeshStandardMaterial({color:0x090a0c,roughness:0.72});
    for (let i = 0; i < 16; i++) {
      const npc = new THREE.Group();
      npc.name = "lamboCityCrowdCharacter_" + String(i + 1).padStart(2, "0");
      const bodyMaterial = new THREE.MeshStandardMaterial({color:outfitColors[i%outfitColors.length],roughness:0.78});
      const skinMaterial = new THREE.MeshStandardMaterial({color:skinColors[i%skinColors.length],roughness:0.86});
      const hairMaterial = new THREE.MeshStandardMaterial({color:hairColors[i%hairColors.length],roughness:0.9});
      const legMaterial = new THREE.MeshStandardMaterial({color:pantColors[i%pantColors.length],roughness:0.84});
      // Soft capsule silhouette replaces the old rectangular torso while keeping
      // the same shoulder/hip rig anchors and overall character height.
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.38,0.72,4,9),bodyMaterial);
      body.position.y=1.55;
      npc.add(body);

      const headPivot = new THREE.Group();
      headPivot.position.y = 2.65;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.34,12,10),skinMaterial);
      head.scale.set(0.92,1.04,0.9);
      head.position.y = 0;
      headPivot.add(head);
      // A low-profile hair cap adds a distinct head silhouette without
      // changing camera framing or adding lights.
      const hair = new THREE.Mesh(
        new THREE.SphereGeometry(0.35,12,7,0,Math.PI*2,0,Math.PI*0.52),
        hairMaterial
      );
      hair.position.y = 0.075;
      headPivot.add(hair);
      npc.add(headPivot);

      // Simple shoulder pivots let the character system animate gestures
      // without changing the approved crowd positions or body proportions.
      const leftArm = createCrowdArm(-0.52, 2.02, skinMaterial);
      const rightArm = createCrowdArm(0.52, 2.02, skinMaterial);
      npc.add(leftArm);
      npc.add(rightArm);

      // Articulated hip pivots give every existing crowd rig a readable walk cycle.
      const leftLeg = createCrowdLeg(-0.23, 0.84, legMaterial, shoeMaterial);
      const rightLeg = createCrowdLeg(0.23, 0.84, legMaterial, shoeMaterial);
      npc.add(leftLeg);
      npc.add(rightLeg);

      // A small phone prop makes the phone-recording persona readable.
      const phone = new THREE.Mesh(
        new THREE.BoxGeometry(0.16,0.27,0.045),
        new THREE.MeshStandardMaterial({color:0x17191d,metalness:0.45,roughness:0.32})
      );
      phone.position.set(0,-0.72,0.13);
      phone.rotation.x = -0.12;
      rightArm.add(phone);

      // Preserve the existing arc and all established character positions.
      const angle = Math.PI * (i/15);
      const x = Math.cos(angle) * 10;
      const z = -55 - Math.sin(angle) * 8;
      npc.position.set(x,1.3,z);
      const baseRotationY = Math.PI + (Math.random()-0.5)*0.6;
      npc.rotation.y = baseRotationY;
      scene.add(npc);
      crowdNPCs.push({
        id: "crowd-" + String(i + 1).padStart(2, "0"),
        mesh: npc,
        offset: Math.random()*Math.PI*2,
        baseRotationY,
        body,
        headPivot,
        skinMaterial,
        hairMaterial,
        leftArm,
        rightArm,
        leftLeg,
        rightLeg,
        phone,
        homeX: x,
        homeZ: z
      });
      // Appearance is an additive layer; the existing crowd rig and home position stay fixed.
      applyCharacterLook(THREE, crowdNPCs[crowdNPCs.length - 1],
        CHARACTER_IDENTITY_PROFILES[i % CHARACTER_IDENTITY_PROFILES.length],
        CHARACTER_WARDROBE_PROFILES[i % CHARACTER_WARDROBE_PROFILES.length]);
    }
  },
getHero() {
  return heroMesh;
},
getCrowdCharacters() {
  return crowdNPCs;
},
showWelcome() {
  if (welcomeShown) return false;
  welcomeShown = true;
  showHeroDialogue();
  return true;
},
getCameraTargets() {
  return [heroMesh, ...crowdNPCs.map(character => character.mesh)].filter(Boolean);
},
 setPerformanceMode(active) {
  performanceMode = !!active;
},
  update(delta, context) {
    time += delta;
    if (heroMesh && !performanceMode) {
      const postPerformanceState = context.systems?.heroPostPerformance?.getState?.();
      // The route controller owns HERO's root transform while he walks to HQ.
      if (postPerformanceState !== "WALKING") {
        heroMesh.position.y = 1.3 + Math.sin(time * 1.2) * 0.035;
        if (postPerformanceState !== "ARRIVED") heroMesh.rotation.y = Math.sin(time * 0.4) * 0.15;
      }

      // Local offstage awareness: HERO notices a nearby player and offers a
      // restrained greeting without moving the player or altering stage choreography.
      const player = context.player;
      if (player?.position && heroPresenceRig) {
        const dx = player.position.x - heroMesh.position.x;
        const dz = player.position.z - heroMesh.position.z;
        const distance = Math.hypot(dx, dz);
        const engaged = distance < 10;
        const targetYaw = engaged ? Math.max(-0.72, Math.min(0.72, Math.atan2(dx, dz) - heroMesh.rotation.y)) : 0;
        const ease = Math.min(1, Math.max(0, delta) * 3.2);
        if (heroPresenceRig.head) {
          heroPresenceRig.head.rotation.y += (targetYaw * 0.72 - heroPresenceRig.head.rotation.y) * ease;
          heroPresenceRig.head.rotation.x += ((engaged ? -0.035 : 0) - heroPresenceRig.head.rotation.x) * ease;
        }
        if (heroPresenceRig.torso) heroPresenceRig.torso.rotation.y += (targetYaw * 0.2 - heroPresenceRig.torso.rotation.y) * ease;
        if (heroPresenceRig.armL) {
          const greeting = engaged && distance < 6 ? -0.28 - Math.max(0, Math.sin(time * 2.1)) * 0.13 : 0;
          heroPresenceRig.armL.rotation.z += (greeting - heroPresenceRig.armL.rotation.z) * ease;
        }
      }
    }
    // The dedicated characterSystem owns all crowd movement and animation.
    // Keeping a second per-frame crowd pose writer here would compete with
    // walking gait, facing direction, and root movement.
    if (!giftGiven && context.player) {
      const dx = context.player.position.x-2.5;
      const dz = context.player.position.z-6;
      if (Math.sqrt(dx*dx+dz*dz) < 4) { giftGiven=true; showGiftPopup(); }
    }
  }
};

function createCrowdLeg(x, y, legMaterial, shoeMaterial) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  const leg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.82, 0.30), legMaterial);
  leg.position.y = -0.39;
  pivot.add(leg);
  const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.17, 0.48), shoeMaterial);
  shoe.position.set(0, -0.79, 0.09);
  pivot.add(shoe);
  return pivot;
}

function createCrowdArm(x, y, material) {
  const pivot = new THREE.Group();
  pivot.position.set(x,y,0);
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22,0.88,0.22),material);
  arm.position.y = -0.42;
  pivot.add(arm);
  return pivot;
}

function showHeroDialogue() {
  const box = document.createElement('div');
  box.style.cssText = `position:fixed;bottom:130px;left:50%;transform:translateX(-50%);background:rgba(0,0,0,0.88);border:1px solid rgba(255,215,0,0.4);border-radius:12px;padding:18px 28px;color:white;font-family:Arial,sans-serif;max-width:460px;width:90%;z-index:200;box-shadow:0 0 30px rgba(153,0,255,0.3);text-align:center;pointer-events:all;`;
  box.innerHTML = `<div style="color:#ffd700;font-size:11px;letter-spacing:3px;margin-bottom:8px;">HERO</div><div style="font-size:14px;line-height:1.7;color:#eee;">"Welcome to <span style="color:#ffd700;font-weight:bold;">Lambo City</span>. Walk the dock, reach the Yacht Club, earn your <span style="color:#ff00aa;font-weight:bold;">Boarding Pass</span>."</div><button onclick="this.parentElement.remove()" style="margin-top:14px;background:linear-gradient(90deg,#9900ff,#ff00aa);border:none;border-radius:20px;color:white;padding:8px 24px;font-size:11px;letter-spacing:2px;cursor:pointer;">LET'S GO →</button>`;
  document.body.appendChild(box);
}
function showGiftPopup() {
  const gift = document.createElement('div');
  gift.style.cssText = `position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:linear-gradient(135deg,#0a0020,#1a0040);border:2px solid #ffd700;border-radius:16px;padding:28px 36px;color:white;text-align:center;z-index:500;pointer-events:all;box-shadow:0 0 60px rgba(255,215,0,0.4);`;
  gift.innerHTML = `<div style="font-size:32px;margin-bottom:10px;">🎁</div><div style="color:#ffd700;font-size:11px;letter-spacing:3px;margin-bottom:8px;">HERO GIFTED YOU</div><div style="font-size:18px;font-weight:bold;margin-bottom:16px;">LAMBO CITY HOODIE</div><button onclick="this.parentElement.remove()" style="background:linear-gradient(90deg,#9900ff,#ff00aa);border:none;border-radius:20px;color:white;padding:10px 28px;font-size:12px;cursor:pointer;">WEAR IT →</button>`;
  document.body.appendChild(gift);
}

function buildFallbackHero(THREE, heroMesh, dm, sm, gm) {
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.2,1.8,0.7),dm);
  body.position.y=1.8; heroMesh.add(body);
  const logo = new THREE.Mesh(new THREE.BoxGeometry(0.55,0.45,0.06),gm);
  logo.position.set(0,1.9,0.38); heroMesh.add(logo);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.9,0.9,0.9),sm);
  head.position.y=3.15; heroMesh.add(head);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.95,0.25,0.95),gm);
  cap.position.y=3.65; heroMesh.add(cap);
  [-0.8,0.8].forEach(x => {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.35,1.4,0.35),dm);
    arm.position.set(x,1.8,0); heroMesh.add(arm);
  });
  [-0.35,0.35].forEach(x => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45,1.6,0.45),
      new THREE.MeshStandardMaterial({color:0x111111}));
    leg.position.set(x,0.6,0); heroMesh.add(leg);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.5,0.25,0.7),
      new THREE.MeshStandardMaterial({color:0xffffff}));
    shoe.position.set(x,-0.22,0.1); heroMesh.add(shoe);
  });
  const chain = new THREE.Mesh(new THREE.TorusGeometry(0.25,0.04,6,12),
    new THREE.MeshStandardMaterial({color:0xffd700,emissive:0xffd700,
      emissiveIntensity:0.6,metalness:1,roughness:0.2}));
  chain.position.set(0,2.1,0.36); chain.rotation.x=Math.PI/2; heroMesh.add(chain);
}
