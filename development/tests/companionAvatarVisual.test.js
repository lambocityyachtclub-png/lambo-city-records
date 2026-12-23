import test from "node:test";
import assert from "node:assert/strict";
import { resolveCompanionAvatarDesign, getCompanionIdentityKey } from "../../alive/identity/companionAvatarVisual.js";

test("avatar design resolves all saved visual choices", () => {
  const design = resolveCompanionAvatarDesign({
    characterForm: "stylized",
    appearanceProfile: {
      skinTone: "deep",
      hairStyle: "braids",
      hairColor: "auburn",
      eyeColor: "green",
      outfit: "creative",
      accentColor: "violet"
    }
  });
  assert.deepEqual(design, {
    form: "stylized",
    skin: 0x5a3528,
    hair: 0x783b27,
    eyes: 0x4f8766,
    hairStyle: "braids",
    outfit: 0x253b55,
    outfitStyle: "creative",
    accent: 0x9565c9
  });
});

test("wardrobe changes do not alter the stable face identity key", () => {
  const base = {
    characterForm: "digital-human",
    appearanceProfile: { skinTone: "medium", hairStyle: "curly", hairColor: "black", eyeColor: "brown", outfit: "streetwear", accentColor: "gold" }
  };
  const outfitChange = {
    ...base,
    appearanceProfile: { ...base.appearanceProfile, outfit: "classic", accentColor: "violet" }
  };
  const faceChange = {
    ...base,
    appearanceProfile: { ...base.appearanceProfile, hairStyle: "braids" }
  };
  assert.equal(getCompanionIdentityKey(base), getCompanionIdentityKey(outfitChange));
  assert.notEqual(getCompanionIdentityKey(base), getCompanionIdentityKey(faceChange));
});

test("unknown or missing visual choices resolve to stable defaults", () => {
  assert.deepEqual(resolveCompanionAvatarDesign(null), {
    form: "digital-human",
    skin: 0xb87952,
    hair: 0x171411,
    eyes: 0x59331f,
    hairStyle: "short",
    outfit: 0x1b1b1f,
    outfitStyle: "streetwear",
    accent: 0xffd700
  });
  assert.equal(resolveCompanionAvatarDesign({ appearanceProfile: { hairStyle: "invented" } }).hairStyle, "short");
});

test("avatar design resolution does not mutate saved identity data", () => {
  const companion = Object.freeze({
    characterForm: "digital-human",
    appearanceProfile: Object.freeze({
      skinTone: "light", hairStyle: "curly", hairColor: "silver",
      eyeColor: "gray", outfit: "minimal", accentColor: "silver"
    })
  });
  const before = JSON.stringify(companion);
  resolveCompanionAvatarDesign(companion);
  assert.equal(JSON.stringify(companion), before);
});

class FakeVector {
  constructor() { this.x = 0; this.y = 0; this.z = 0; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  copy(other) { this.x = other.x; this.y = other.y; this.z = other.z; return this; }
  setScalar(value) { this.x = this.y = this.z = value; return this; }
}
class FakeObject3D {
  constructor() {
    this.children = [];
    this.position = new FakeVector();
    this.rotation = new FakeVector();
    this.scale = new FakeVector();
    this.visible = true;
    this.parent = null;
  }
  add(...items) {
    for (const item of items) {
      item.parent?.remove?.(item);
      item.parent = this;
      this.children.push(item);
    }
  }
  remove(item) {
    this.children = this.children.filter(child => child !== item);
    item.parent = null;
  }
  clear() { for (const child of [...this.children]) this.remove(child); }
  traverse(callback) { callback(this); this.children.forEach(child => child.traverse(callback)); }
  removeFromParent() { this.parent?.remove(this); }
}
let disposedGeometryCount = 0;
class FakeGeometry { dispose() { disposedGeometryCount += 1; } }
class FakeMaterial {
  constructor(options = {}) {
    const color = options.color ?? 0;
    this.color = { value: color, setHex(value) { this.value = value; } };
    this.emissive = { value: options.emissive ?? 0, setHex(value) { this.value = value; } };
  }
  dispose() {}
}
class FakeMesh extends FakeObject3D {
  constructor(geometry, material) { super(); this.geometry = geometry; this.material = material; }
}
const fakeTHREE = {
  Group: FakeObject3D,
  Mesh: FakeMesh,
  MeshStandardMaterial: FakeMaterial,
  BoxGeometry: FakeGeometry,
  SphereGeometry: FakeGeometry,
  CylinderGeometry: FakeGeometry,
  TorusGeometry: FakeGeometry,
  CapsuleGeometry: FakeGeometry
};
const originalPart = (x = 0, y = 0, z = 0) => {
  const part = new FakeMesh(new FakeGeometry(), new FakeMaterial());
  part.position.set(x, y, z);
  return part;
};

test("avatar layer hides placeholders, follows player limb poses, and restores fallback parts", async () => {
  const { createCompanionAvatar } = await import("../../alive/identity/companionAvatarVisual.js");
  const root = new FakeObject3D();
  const original = {
    body: originalPart(0, 1.8, 0),
    head: originalPart(0, 3.15, 0),
    cap: originalPart(),
    brim: originalPart(),
    arms: [originalPart(-0.8, 1.8, 0), originalPart(0.8, 1.8, 0)],
    legs: [originalPart(-0.35, 0.6, 0), originalPart(0.35, 0.6, 0)],
    logo: originalPart(),
    chain: originalPart(),
    shoes: [originalPart(), originalPart()]
  };
  const avatar = createCompanionAvatar(fakeTHREE, root, original, null);
  assert.ok(Object.values(original).flat().every(part => part.visible === false));
  original.arms[0].position.set(-0.9, 1.5, 0.2);
  original.arms[0].rotation.set(0.5, 0, 0);
  avatar.sync();
  const armPivot = avatar.group.children.find(child => child.position.x === -0.9 && child.position.y === 1.5);
  assert.ok(armPivot, "avatar arm pivot follows the original arm position");
  assert.equal(armPivot.rotation.x, 0.5);
  original.body.position.set(0, 1.45, 0);
  original.head.position.set(0, 2.55, 0);
  avatar.sync();
  const neck = avatar.group.children.find(child => child.name === "companionNeck");
  assert.equal(neck.position.y, 1.98, "neck follows the adjusted seated head height");
  avatar.apply({
    characterForm: "stylized",
    appearanceProfile: { skinTone: "deep", hairStyle: "curly", hairColor: "auburn", eyeColor: "green", outfit: "creative", accentColor: "violet" }
  });
  const disposedBeforeRestore = disposedGeometryCount;
  avatar.restoreOriginals();
  assert.ok(Object.values(original).flat().every(part => part.visible === true));
  assert.equal(root.children.includes(avatar.group), false);
  assert.ok(disposedGeometryCount > disposedBeforeRestore, "removed avatar geometry is disposed");
  assert.doesNotThrow(() => avatar.sync(), "sync after disposal is harmless");
  assert.throws(() => avatar.apply(null), /already been disposed/);
});

test("changing only the outfit preserves the existing face node and facial geometry", async () => {
  const { createCompanionAvatar } = await import("../../alive/identity/companionAvatarVisual.js");
  const root = new FakeObject3D();
  const original = {
    body: originalPart(0, 1.8, 0), head: originalPart(0, 3.15, 0),
    arms: [originalPart(-0.8, 1.8, 0), originalPart(0.8, 1.8, 0)],
    legs: [originalPart(-0.35, 0.6, 0), originalPart(0.35, 0.6, 0)]
  };
  const initial = {
    characterForm: "digital-human",
    appearanceProfile: { skinTone: "medium", hairStyle: "curly", hairColor: "black", eyeColor: "brown", outfit: "streetwear", accentColor: "gold" }
  };
  const avatar = createCompanionAvatar(fakeTHREE, root, original, initial);
  const head = avatar.group.children.find(child => child.position.y === 3.15);
  const faceGeometry = [];
  head.traverse(item => { if (item.geometry) faceGeometry.push(item.geometry); });
  avatar.apply({ ...initial, appearanceProfile: { ...initial.appearanceProfile, outfit: "classic", accentColor: "violet" } });
  const headAfter = avatar.group.children.find(child => child.position.y === 3.15);
  const faceGeometryAfter = [];
  headAfter.traverse(item => { if (item.geometry) faceGeometryAfter.push(item.geometry); });
  assert.equal(headAfter, head, "the same face group remains in place");
  assert.deepEqual(faceGeometryAfter, faceGeometry, "face geometry is not disposed or rebuilt for an outfit change");
  avatar.restoreOriginals();
});

test("Companion wardrobe styles build distinct garment details", async () => {
  const { createCompanionAvatar } = await import("../../alive/identity/companionAvatarVisual.js");
  const root = new FakeObject3D();
  const original = {
    body: originalPart(0, 1.8, 0), head: originalPart(0, 3.15, 0),
    arms: [originalPart(-0.8, 1.8, 0), originalPart(0.8, 1.8, 0)],
    legs: [originalPart(-0.35, 0.6, 0), originalPart(0.35, 0.6, 0)]
  };
  const avatar = createCompanionAvatar(fakeTHREE, root, original, null);
  const torso = avatar.group.children[0];
  const wardrobe = torso.children.find(child => child.name === "companionWardrobe");
  const counts = [];
  for (const outfit of ["streetwear", "classic", "minimal", "creative"]) {
    avatar.apply({ displayName: "Nova", appearanceProfile: { outfit } });
    counts.push(wardrobe.children.length);
  }
  assert.equal(new Set(counts).size, 4, "each outfit has its own garment detail layout");
  avatar.restoreOriginals();
});
