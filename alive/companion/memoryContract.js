// ALIVE Companion memory contract.
// This pure domain layer mirrors the existing alive_memory_entry schema.
// Storage adapters must authenticate the actor and load the canonical identity.

export const MEMORY_CATEGORIES = Object.freeze([
  "fact",
  "preference",
  "goal",
  "relationship",
  "project",
  "experience"
]);

export const MEMORY_SOURCES = Object.freeze(["owner-stated", "companion-suggested"]);
export const MEMORY_STATES = Object.freeze(["proposed", "approved", "archived"]);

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

  const ownerId = requireText(input.ownerId, "A personal memory owner ID", MAX_ID_LENGTH);
  const identityId = requireText(input.identityId, "A personal identity ID", MAX_ID_LENGTH);
  const memoryId = requireText(input.memoryId, "A stable memory ID", MAX_ID_LENGTH);
  const content = requireText(input.content, "Memory content", MAX_CONTENT_LENGTH);
  const category = input.category === undefined ? "fact" : input.category;
  if (!MEMORY_CATEGORIES.includes(category)) throw new TypeError("Memory category is unsupported.");
  const source = input.source === undefined ? "owner-stated" : input.source;
  if (!MEMORY_SOURCES.includes(source)) throw new TypeError("Memory source is unsupported.");
  const createdAt = normalizeTimestamp(input.createdAt || input.approvedAt, "Memory creation time");

  let state = "proposed";
  let approvedAt = null;
  let approvedBy = null;
  if (source === "owner-stated") {
    if (input.ownerApproved !== true) {
      throw memoryError("The owner must explicitly approve saving an owner-stated memory.", "ALIVE_MEMORY_APPROVAL_REQUIRED");
    }
    approvedAt = normalizeTimestamp(input.approvedAt, "Owner approval time");
    approvedBy = ownerId;
    state = "approved";
  } else if (input.ownerApproved === true) {
    throw memoryError("A Companion suggestion must be approved through the owner review action.", "ALIVE_MEMORY_APPROVAL_REQUIRED");
  }

  const memory = {
    schema: "alive-companion-memory",
    schemaVersion: 1,
    memoryId,
    identityId,
    ownerId,
    category,
    content,
    tags: normalizeTags(input.tags),
    state,
    visibility: "owner-only",
    trainingUse: false,
    source,
    createdAt,
    approvedAt,
    approvedBy,
    archivedAt: null,
    shareWithDevelopment: false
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
  if (!MEMORY_STATES.includes(memory.state)) errors.push("Memory state is unsupported.");
  if (memory.visibility !== "owner-only") errors.push("Companion memories must remain owner-only.");
  if (memory.trainingUse !== false) errors.push("Companion memories cannot be used for model training.");
  if (memory.shareWithDevelopment !== false) errors.push("Companion memories cannot be shared with development by default.");
  if (!Number.isFinite(Date.parse(memory.createdAt || ""))) errors.push("Memory creation time is invalid.");

  const approvedAtValid = memory.approvedAt === null || Number.isFinite(Date.parse(memory.approvedAt || ""));
  if (!approvedAtValid) errors.push("Owner approval time is invalid.");
  const archivedAtValid = memory.archivedAt === null || Number.isFinite(Date.parse(memory.archivedAt || ""));
  if (!archivedAtValid) errors.push("Memory archive time is invalid.");

  if (memory.state === "proposed" && (memory.approvedAt !== null || memory.approvedBy !== null || memory.archivedAt !== null)) {
    errors.push("Proposed memories cannot contain approval or archive timestamps.");
  }
  if (memory.state === "approved" && (!approvedAtValid || memory.approvedAt === null || memory.approvedBy !== memory.ownerId || memory.archivedAt !== null)) {
    errors.push("Approved memories require owner approval and cannot already be archived.");
  }
  if (memory.state === "archived") {
    const unapproved = memory.approvedAt === null && memory.approvedBy === null;
    const approved = approvedAtValid && memory.approvedAt !== null && memory.approvedBy === memory.ownerId;
    if (!archivedAtValid || memory.archivedAt === null || (!unapproved && !approved)) {
      errors.push("Archived memories require an archive timestamp and a valid approval history.");
    }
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
  if (Object.prototype.hasOwnProperty.call(memory, "sharedWith")) {
    errors.push("Memory sharing requires a separate explicit permission contract.");
  }
  return errors;
}

export function canAccessCompanionMemory(memory, actorId, action = "read") {
  if (!memory || typeof actorId !== "string" || !actorId.trim() || actorId !== memory.ownerId) return false;
  return ["read", "update", "approve", "archive", "delete", "export"].includes(action);
}

export function approveCompanionMemory(memory, actorId, approvedAt) {
  assertOwner(memory, actorId, "approve");
  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  if (memory.state !== "proposed") {
    throw memoryError("Only a proposed memory can be approved.", "ALIVE_MEMORY_NOT_PROPOSED");
  }
  return freezeMemory({
    ...memory,
    state: "approved",
    approvedAt: normalizeTimestamp(approvedAt, "Owner approval time"),
    approvedBy: memory.ownerId,
    archivedAt: null
  });
}

export function updateCompanionMemory(memory, actorId, changes = {}) {
  assertOwner(memory, actorId, "update");
  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  if (memory.state === "archived") {
    throw memoryError("Archived memories cannot be updated.", "ALIVE_MEMORY_ARCHIVED");
  }
  if (!changes || typeof changes !== "object" || Array.isArray(changes)) {
    throw new TypeError("Memory changes must be an object.");
  }
  if (changes.ownerApproved !== true) {
    throw memoryError("The owner must explicitly approve every memory update.", "ALIVE_MEMORY_APPROVAL_REQUIRED");
  }

  const allowed = new Set(["ownerApproved", "approvedAt", "content", "category", "tags"]);
  for (const key of Object.keys(changes)) {
    if (!allowed.has(key)) throw new TypeError("Memory field cannot be changed: " + key + ".");
  }

  const content = changes.content === undefined
    ? memory.content
    : requireText(changes.content, "Memory content", MAX_CONTENT_LENGTH);
  const category = changes.category === undefined ? memory.category : changes.category;
  if (!MEMORY_CATEGORIES.includes(category)) throw new TypeError("Memory category is unsupported.");

  const updated = {
    ...memory,
    content,
    category,
    tags: changes.tags === undefined ? memory.tags : normalizeTags(changes.tags),
    state: "approved",
    approvedAt: normalizeTimestamp(changes.approvedAt, "Owner approval time"),
    approvedBy: memory.ownerId,
    archivedAt: null
  };
  const updatedErrors = validateCompanionMemory(updated);
  if (updatedErrors.length) throw new TypeError(updatedErrors.join(" "));
  return freezeMemory(updated);
}

export function archiveCompanionMemory(memory, actorId, archivedAt) {
  assertOwner(memory, actorId, "archive");
  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  if (memory.state === "archived") {
    throw memoryError("This memory is already archived.", "ALIVE_MEMORY_ARCHIVED");
  }
  return freezeMemory({
    ...memory,
    state: "archived",
    archivedAt: normalizeTimestamp(archivedAt, "Memory archive time")
  });
}

export function exportCompanionMemory(memory, actorId) {
  assertOwner(memory, actorId, "export");
  const errors = validateCompanionMemory(memory);
  if (errors.length) throw new TypeError(errors.join(" "));
  return JSON.parse(JSON.stringify(memory));
}
