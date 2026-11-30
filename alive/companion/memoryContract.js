// ALIVE Companion memory contract.
// Domain-only policy: storage adapters must authenticate the actor and load the
// canonical identity before using these checks. This module never persists data.

export const MEMORY_CATEGORIES = Object.freeze([
  "preference",
  "experience",
  "goal",
  "relationship",
  "project",
  "other"
]);

export const MEMORY_SOURCES = Object.freeze([
  "owner-authored",
  "owner-approved-companion",
  "owner-approved-import"
]);

const MAX_CONTENT_LENGTH = 2000;
const MAX_TAGS = 12;
const MAX_TAG_LENGTH = 32;
const MAX_ID_LENGTH = 128;

function cleanText(value, maxLength) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

function requireText(value, label, maxLength) {
  const result = cleanText(value, maxLength);
  if (!result) throw new TypeError(label + " is required.");
  return result;
}

function normalizeTimestamp(value, label) {
  if (typeof value !== "string" || !value.trim()) {
    throw new TypeError(label + " must be a valid timestamp.");
  }
  const parsed = Date.parse(value);
  if (!Number.isFinite(parsed)) throw new TypeError(label + " must be a valid timestamp.");
  return new Date(parsed).toISOString();
}

function normalizeTags(value) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value
    .map(item => cleanText(item, MAX_TAG_LENGTH))
    .filter(Boolean))]
    .slice(0, MAX_TAGS);
}

function memoryError(message, code) {
  const error = new Error(message);
  error.code = code;
  return error;
}

function freezeMemory(memory) {
  return Object.freeze({
    ...memory,
    ownerApproval: Object.freeze({ ...memory.ownerApproval }),
    privacy: Object.freeze({ ...memory.privacy }),
    retention: Object.freeze({ ...memory.retention }),
    tags: Object.freeze([...memory.tags])
  });
}

function assertOwner(memory, actorId, action) {
  if (!memory || typeof memory !== "object" || Array.isArray(memory)) {
    throw new TypeError("A canonical Companion memory record is required.");
  }
  if (typeof actorId !== "string" || !actorId.trim() || actorId !== memory.ownerId) {
    throw memoryError("Only the personal identity owner can " + action + " this memory.", "ALIVE_MEMORY_OWNER_REQUIRED");
  }
}

export function createCompanionMemory(input = {}) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new TypeError("A Companion memory input object is required.");
  }
  if (input.ownerApproved !== true) {
    throw memoryError("The owner must explicitly approve saving this memory.", "ALIVE_MEMORY_APPROVAL_REQUIRED");
  }

  const ownerId = requireText(input.ownerId, "A personal memory owner ID", MAX_ID_LENGTH);
  const identityId = requireText(input.identityId, "A personal identity ID", MAX_ID_LENGTH);
  const memoryId = requireText(input.memoryId, "A stable memory ID", MAX_ID_LENGTH);
  const content = requireText(input.content, "Memory content", MAX_CONTENT_LENGTH);
  const category = input.category === undefined ? "other" : input.category;
  if (!MEMORY_CATEGORIES.includes(category)) throw new TypeError("Memory category is unsupported.");
  const source = input.source === undefined ? "owner-authored" : input.source;
  if (!MEMORY_SOURCES.includes(source)) throw new TypeError("Memory source is unsupported.");
  const approvedAt = normalizeTimestamp(input.approvedAt, "Owner approval time");
  const createdAt = input.createdAt === undefined
    ? approvedAt
    : normalizeTimestamp(input.createdAt, "Memory creation time");
  const updatedAt = input.updatedAt === undefined
    ? createdAt
    : normalizeTimestamp(input.updatedAt, "Memory update time");

  const memory = {
    schema: "alive-companion-memory",
    schemaVersion: 1,
    memoryId,
    identityId,
    ownerId,
    category,
    content,
    source,
    ownerApproval: {
      status: "approved",
      approvedBy: ownerId,
      approvedAt
    },
    privacy: {
      visibility: "private",
      trainingUse: false
    },
    retention: {
      mode: "owner-controlled",
      expiresAt: null
    },
    tags: normalizeTags(input.tags),
    createdAt,
    updatedAt
  };

  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  return freezeMemory(memory);
}

export function validateCompanionMemory(memory) {
  const errors = [];
  if (!memory || typeof memory !== "object" || Array.isArray(memory)) {
    return ["A Companion memory record is required."];
  }
  if (memory.schema !== "alive-companion-memory") errors.push("Memory schema is invalid.");
  if (memory.schemaVersion !== 1) errors.push("Memory schema version is unsupported.");
  if (!cleanText(memory.memoryId, MAX_ID_LENGTH)) errors.push("Memory ID is required.");
  if (!cleanText(memory.identityId, MAX_ID_LENGTH)) errors.push("Personal identity ID is required.");
  if (!cleanText(memory.ownerId, MAX_ID_LENGTH)) errors.push("Personal memory owner ID is required.");
  if (!MEMORY_CATEGORIES.includes(memory.category)) errors.push("Memory category is unsupported.");
  if (!cleanText(memory.content, MAX_CONTENT_LENGTH) || memory.content.length > MAX_CONTENT_LENGTH) {
    errors.push("Memory content must contain 1 to 2000 characters.");
  }
  if (!MEMORY_SOURCES.includes(memory.source)) errors.push("Memory source is unsupported.");
  if (memory.ownerApproval?.status !== "approved" || memory.ownerApproval?.approvedBy !== memory.ownerId) {
    errors.push("Memory requires explicit approval from its personal owner.");
  }
  if (!Number.isFinite(Date.parse(memory.ownerApproval?.approvedAt || ""))) {
    errors.push("Owner approval time is invalid.");
  }
  if (memory.privacy?.visibility !== "private") errors.push("Companion memories must remain private.");
  if (memory.privacy?.trainingUse !== false) errors.push("Companion memories cannot be used for model training.");
  if (memory.retention?.mode !== "owner-controlled" || memory.retention?.expiresAt !== null) {
    errors.push("Memory retention must remain under owner control.");
  }
  if (Object.prototype.hasOwnProperty.call(memory, "sharedWith")) {
    errors.push("Memory sharing requires a separate explicit permission contract.");
  }
  if (!Array.isArray(memory.tags) || memory.tags.length > MAX_TAGS) errors.push("Memory tags are invalid.");
  else {
    const seenTags = new Set();
    for (const tag of memory.tags) {
      if (typeof tag !== "string" || !tag.trim() || tag.length > MAX_TAG_LENGTH || seenTags.has(tag)) {
        errors.push("Memory tags must be unique, non-empty, and within the length limit.");
        break;
      }
      seenTags.add(tag);
    }
  }
  if (!Number.isFinite(Date.parse(memory.createdAt || ""))) errors.push("Memory creation time is invalid.");
  if (!Number.isFinite(Date.parse(memory.updatedAt || ""))) errors.push("Memory update time is invalid.");
  return errors;
}

export function canAccessCompanionMemory(memory, actorId, action = "read") {
  if (!memory || typeof actorId !== "string" || !actorId.trim() || actorId !== memory.ownerId) return false;
  return ["read", "update", "delete", "export"].includes(action);
}

export function updateCompanionMemory(memory, actorId, changes = {}) {
  assertOwner(memory, actorId, "update");
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
    throw new TypeError("Memory changes must be an object.");
  }
  if (changes.ownerApproved !== true) {
    throw memoryError("The owner must explicitly approve every memory update.", "ALIVE_MEMORY_APPROVAL_REQUIRED");
  }

  const allowed = new Set(["ownerApproved", "approvedAt", "content", "category", "tags", "updatedAt"]);
  for (const key of Object.keys(changes)) {
    if (!allowed.has(key)) throw new TypeError("Memory field cannot be changed: " + key + ".");
  }

  const approvedAt = normalizeTimestamp(changes.approvedAt, "Owner approval time");
  return createCompanionMemory({
    ...memory,
    ...changes,
    ownerApproved: true,
    approvedAt,
    createdAt: memory.createdAt,
    updatedAt: changes.updatedAt === undefined ? approvedAt : changes.updatedAt
  });
}

export function exportCompanionMemory(memory, actorId) {
  assertOwner(memory, actorId, "export");
  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  return JSON.parse(JSON.stringify(memory));
}
