/**
 * ALIVE — existing character runtime binding
 *
 * Bridges an owner-authorized personal identity to a host-owned character
 * object. The host supplies the resolver; this module never constructs,
 * clones, replaces, inserts, or visually modifies a model.
 *
 * The adapter is read-only. Companion policy is returned as a validated
 * capability contract; this module does not execute Companion actions.
 */
import {
  CHARACTER_FORMS,
  canAccessIdentity,
  createCompanionPolicy,
  validateCompanionPolicy,
  validatePersonalIdentity
} from "../identity/identityContract.js";

const ACCESS_ROLES = new Set(["owner", "editor", "viewer"]);

function runtimeError(message, code, details) {
  const error = new Error(message);
  error.code = code;
  if (details) error.details = details;
  return error;
}

function cleanId(value, name) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 128) {
    throw runtimeError(name + " is required and must be at most 128 characters.", "ALIVE_RUNTIME_ID_REQUIRED");
  }
  return value.trim();
}

function requireIdentityService(service) {
  if (!service || typeof service.get !== "function") {
    throw new TypeError("An owner-scoped identity service with get() is required.");
  }
  return service;
}

function hasDuplicateGrantSubjects(identity) {
  if (!Array.isArray(identity?.grants)) return false;
  const seen = new Set();
  for (const grant of identity.grants) {
    const subjectId = typeof grant?.subjectId === "string" ? grant.subjectId.trim() : "";
    if (!subjectId) continue;
    if (seen.has(subjectId)) return true;
    seen.add(subjectId);
  }
  return false;
}

function freezePolicy(policy) {
  return Object.freeze({
    ...policy,
    capabilities: Object.freeze([...(policy.capabilities || [])]),
    wellbeing: Object.freeze({ ...(policy.wellbeing || {}) })
  });
}

export function createIdentityRuntimeAdapter(options = {}) {
  const identityService = requireIdentityService(options.identityService);
  const resolveExistingModel = options.resolveExistingModel;

  if (typeof resolveExistingModel !== "function") {
    throw new TypeError("An explicit resolveExistingModel() host adapter is required.");
  }

  async function resolve(input = {}) {
    const actorId = cleanId(input.actorId, "An authenticated actor ID");
    const identityId = cleanId(input.identityId, "A personal identity ID");
    const requiredRole = input.requiredRole === undefined ? "viewer" : input.requiredRole;

    if (!ACCESS_ROLES.has(requiredRole)) {
      throw runtimeError("The requested identity access role is invalid.", "ALIVE_RUNTIME_ROLE_INVALID");
    }

    // The service is the primary authorization boundary. The adapter repeats
    // the contract check so a permissive or misconfigured host cannot grant
    // access merely by returning an identity record.
    const identity = await identityService.get({ actorId, identityId, requiredRole });

    if (!identity || typeof identity !== "object" || identity.identityId !== identityId) {
      throw runtimeError("The authorized identity record did not match the request.", "ALIVE_RUNTIME_IDENTITY_MISMATCH");
    }

    const ownerId = cleanId(identity.ownerId, "The personal identity owner ID");
    if (identity.ownerId !== ownerId) {
      throw runtimeError("The stored identity owner ID is not normalized.", "ALIVE_RUNTIME_IDENTITY_INVALID");
    }

    // Duplicate grants are ambiguous even if the current contract validator
    // or a storage adapter has not yet rejected the malformed record.
    if (hasDuplicateGrantSubjects(identity)) {
      throw runtimeError("The personal identity contains ambiguous delegated access grants.", "ALIVE_RUNTIME_IDENTITY_INVALID");
    }

    if (!canAccessIdentity(identity, actorId, requiredRole)) {
      throw runtimeError("The actor does not have the required identity access.", "ALIVE_IDENTITY_ACCESS_DENIED");
    }

    const identityErrors = validatePersonalIdentity(identity);
    if (identityErrors.length) {
      throw runtimeError(
        "The personal identity failed contract validation.",
        "ALIVE_RUNTIME_IDENTITY_INVALID",
        identityErrors
      );
    }

    const characterForm = identity.character?.form;
    if (!CHARACTER_FORMS.includes(characterForm)) {
      throw runtimeError("The identity uses an unsupported character form.", "ALIVE_RUNTIME_CHARACTER_FORM_INVALID");
    }

    const modelRef = typeof identity.character?.modelRef === "string"
      ? identity.character.modelRef.trim()
      : "";
    if (!modelRef || modelRef.length > 160 || modelRef !== identity.character.modelRef) {
      throw runtimeError("The personal identity has no valid existing model reference.", "ALIVE_RUNTIME_MODEL_REFERENCE_REQUIRED");
    }

    // The host resolves only a model already owned by its own runtime or
    // approved asset registry. No Three.js dependency or arbitrary URL fetch
    // is permitted at this boundary.
    const visual = await resolveExistingModel(modelRef, Object.freeze({
      identityId,
      characterForm,
      ownerId
    }));

    if (!visual || typeof visual !== "object") {
      throw runtimeError("The referenced existing character model could not be resolved.", "ALIVE_RUNTIME_MODEL_NOT_FOUND");
    }

    let companionPolicy;
    if (input.companionPolicy !== undefined) {
      // Changing Companion operating mode is owner-only, even when a
      // delegated editor has permission to change character presentation.
      if (ownerId !== actorId) {
        throw runtimeError("Only the personal identity owner can select a Companion policy.", "ALIVE_RUNTIME_OWNER_REQUIRED");
      }
      companionPolicy = input.companionPolicy;
    } else {
      companionPolicy = createCompanionPolicy({
        identityId,
        mode: "owner-directed"
      });
    }

    if (companionPolicy?.identityId !== identityId) {
      throw runtimeError("The Companion policy must reference the same personal identity.", "ALIVE_RUNTIME_COMPANION_ID_MISMATCH");
    }

    const policyErrors = validateCompanionPolicy(companionPolicy);
    if (policyErrors.length) {
      throw runtimeError(
        "The Companion policy failed validation.",
        "ALIVE_RUNTIME_COMPANION_POLICY_INVALID",
        policyErrors
      );
    }

    const grant = identity.grants.find(item => item.subjectId === actorId);
    const role = ownerId === actorId ? "owner" : grant.role;

    return Object.freeze({
      identityId,
      ownerId,
      actorId,
      role,
      character: Object.freeze({
        form: characterForm,
        modelRef,
        visual
      }),
      companionPolicy: freezePolicy(companionPolicy),
      permissions: Object.freeze({
        canManageIdentity: ownerId === actorId,
        canManagePermissions: ownerId === actorId,
        canSelectCompanionPolicy: ownerId === actorId
      })
    });
  }

  return Object.freeze({ resolve });
}
