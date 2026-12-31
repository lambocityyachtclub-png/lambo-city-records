export const GUEST_IDENTITY_STORAGE_KEY = "alive.guest.identity.v1";

const TRAITS = new Set([
  "curious", "creative", "thoughtful", "playful", "calm",
  "confident", "supportive", "adventurous", "witty", "focused"
]);

const APPEARANCE_OPTIONS = Object.freeze({
  skinTone: ["porcelain", "light", "medium", "tan", "deep"],
  hairStyle: ["short", "curly", "long", "braids", "buzz", "none"],
  hairColor: ["black", "brown", "blonde", "auburn", "silver"],
  eyeColor: ["brown", "blue", "green", "hazel", "gray"],
  outfit: ["streetwear", "classic", "minimal", "creative"],
  accentColor: ["gold", "blue", "violet", "silver"]
});

const safeText = (value, maxLength) =>
  typeof value === "string" ? value.trim().slice(0, maxLength) : "";

function getBrowserStorage() {
  try {
    return globalThis.localStorage || null;
  } catch {
    return null;
  }
}

function requireStorage(storage) {
  if (!storage || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") {
    throw new TypeError("Local browser storage is unavailable. Your Companion has not been saved.");
  }
  return storage;
}

function timestamp(value) {
  const normalized = safeText(value, 64);
  return normalized && Number.isFinite(Date.parse(normalized)) ? normalized : "";
}

export function normalizeGuestCompanion(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new TypeError("Companion details are required.");
  }

  const displayName = safeText(value.displayName, 40);
  if (displayName.length < 2) {
    throw new TypeError("Give your mini-me a name of at least two characters.");
  }

  const characterForm = ["digital-human", "stylized"].includes(value.characterForm)
    ? value.characterForm
    : "digital-human";
  const source = value.appearanceProfile && typeof value.appearanceProfile === "object"
    && !Array.isArray(value.appearanceProfile) ? value.appearanceProfile : {};
  const appearanceProfile = {};

  for (const [key, allowed] of Object.entries(APPEARANCE_OPTIONS)) {
    appearanceProfile[key] = allowed.includes(source[key]) ? source[key] : allowed[0];
  }

  const personality = value.personality && typeof value.personality === "object"
    && !Array.isArray(value.personality) ? value.personality : {};
  const traits = Array.isArray(personality.traits)
    ? [...new Set(personality.traits.filter(item => typeof item === "string" && TRAITS.has(item)))]
      .slice(0, 5)
    : [];

  return Object.freeze({
    displayName,
    characterForm,
    appearanceProfile: Object.freeze(appearanceProfile),
    personality: Object.freeze({
      summary: safeText(personality.summary, 240),
      traits: Object.freeze(traits)
    })
  });
}

export function createGuestIdentity({ id, now = () => new Date().toISOString() } = {}) {
  const cryptoApi = globalThis.crypto;
  const generatedId = typeof cryptoApi?.randomUUID === "function"
    ? cryptoApi.randomUUID()
    : "guest-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 12);
  const guestId = safeText(id, 128) || generatedId;
  const createdAt = timestamp(now());

  if (!createdAt) throw new TypeError("A valid creation time is required.");

  return Object.freeze({
    schema: "alive-guest-identity",
    schemaVersion: 1,
    guestId,
    createdAt,
    updatedAt: createdAt,
    companion: null
  });
}

function normalizeGuestIdentity(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)
    || record.schema !== "alive-guest-identity" || record.schemaVersion !== 1) {
    return null;
  }

  const guestId = safeText(record.guestId, 128);
  const createdAt = timestamp(record.createdAt);
  const updatedAt = timestamp(record.updatedAt);
  if (!guestId || !createdAt || !updatedAt) return null;

  let companion = null;
  if (record.companion !== null && record.companion !== undefined) {
    try {
      companion = normalizeGuestCompanion(record.companion);
    } catch {
      return null;
    }
  }

  return {
    schema: "alive-guest-identity",
    schemaVersion: 1,
    guestId,
    createdAt,
    updatedAt,
    companion
  };
}

export function loadGuestIdentity(storage = getBrowserStorage()) {
  try {
    const source = requireStorage(storage);
    const raw = source.getItem(GUEST_IDENTITY_STORAGE_KEY);
    if (!raw) return null;
    return normalizeGuestIdentity(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveGuestIdentity(identity, storage = getBrowserStorage()) {
  const source = requireStorage(storage);
  const normalized = normalizeGuestIdentity(identity);
  if (!normalized) throw new TypeError("A valid guest identity is required.");

  const serialized = JSON.stringify(normalized);
  if (serialized.length > 16000) throw new TypeError("Your Companion profile is too large to save on this device.");

  source.setItem(GUEST_IDENTITY_STORAGE_KEY, serialized);
  return normalized;
}

export function saveGuestCompanion(companion, {
  storage = getBrowserStorage(),
  now = () => new Date().toISOString()
} = {}) {
  const current = loadGuestIdentity(storage) || createGuestIdentity({ now });
  const normalized = normalizeGuestCompanion(companion);
  const updatedAt = timestamp(now());
  if (!updatedAt) throw new TypeError("A valid update time is required.");

  const next = {
    ...current,
    companion: normalized,
    updatedAt
  };
  return saveGuestIdentity(next, storage);
}

export function clearGuestIdentity(storage = getBrowserStorage()) {
  const source = requireStorage(storage);
  if (typeof source.removeItem !== "function") {
    throw new TypeError("This browser does not support removing the saved guest identity.");
  }
  source.removeItem(GUEST_IDENTITY_STORAGE_KEY);
}

export function exportGuestIdentity(storage = getBrowserStorage(), {
  now = () => new Date().toISOString()
} = {}) {
  const identity = loadGuestIdentity(storage);
  if (!identity?.companion) {
    throw new TypeError("Create and save your mini-me before exporting a backup.");
  }

  return JSON.stringify({
    format: "alive-guest-export",
    formatVersion: 1,
    exportedAt: timestamp(now()) || new Date().toISOString(),
    identity
  }, null, 2);
}

export function importGuestIdentity(payload, storage = getBrowserStorage()) {
  if (typeof payload !== "string" || payload.length > 24000) {
    throw new TypeError("The backup file is invalid or too large.");
  }

  let parsed;
  try {
    parsed = JSON.parse(payload);
  } catch {
    throw new TypeError("The backup file is not valid JSON.");
  }

  if (!parsed || parsed.format !== "alive-guest-export" || parsed.formatVersion !== 1) {
    throw new TypeError("This is not a supported ALIVE mini-me backup.");
  }

  const identity = normalizeGuestIdentity(parsed.identity);
  if (!identity?.companion) {
    throw new TypeError("The backup does not contain a valid mini-me profile.");
  }

  return saveGuestIdentity(identity, storage);
}
