/**
 * ALIVE — Versioned Living Project Blueprint.
 *
 * The canonical blueprint is a reviewed, version-controlled source of truth.
 * Discovery may read and summarize it; generated analysis cannot write it.
 * Runtime consumers receive a frozen copy and have no blueprint mutation API.
 */
import fs from "node:fs/promises";
import path from "node:path";

export const LIVING_PROJECT_BLUEPRINT_SCHEMA = "alive-living-project-blueprint";
export const LIVING_PROJECT_BLUEPRINT_SCHEMA_VERSION = 1;
export const DEFAULT_LIVING_PROJECT_BLUEPRINT_PATH =
  "development/blueprints/livingProjectBlueprint.json";

function isRecord(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function isInside(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative === "" || (
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

function deepFreeze(value) {
  if (!isRecord(value) && !Array.isArray(value)) return value;
  for (const child of Object.values(value)) deepFreeze(child);
  return Object.freeze(value);
}

function requireString(value, label, errors) {
  if (typeof value !== "string" || !value.trim()) errors.push(label + " is required.");
}

function requireStringList(value, label, errors) {
  if (!Array.isArray(value) || value.length === 0 ||
      value.some(item => typeof item !== "string" || !item.trim())) {
    errors.push(label + " must be a non-empty list of strings.");
  }
}

export function validateLivingProjectBlueprint(blueprint) {
  const errors = [];
  if (!isRecord(blueprint)) return ["A living project blueprint object is required."];

  if (blueprint.schema !== LIVING_PROJECT_BLUEPRINT_SCHEMA) {
    errors.push("Living project blueprint schema is invalid.");
  }
  if (blueprint.schemaVersion !== LIVING_PROJECT_BLUEPRINT_SCHEMA_VERSION) {
    errors.push("Living project blueprint schema version is unsupported.");
  }

  requireString(blueprint.blueprintId, "Blueprint ID", errors);
  requireString(blueprint.blueprintVersion, "Blueprint version", errors);
  requireString(blueprint.status, "Blueprint status", errors);

  const identity = blueprint.identity;
  if (!isRecord(identity)) {
    errors.push("Project identity is required.");
  } else {
    requireString(identity.name, "Project name", errors);
    requireString(identity.kind, "Project kind", errors);
    requireString(identity.roleInAlive, "Project role in ALIVE", errors);
    requireString(identity.northStar, "Project North Star", errors);
  }

  const mission = blueprint.mission;
  if (!isRecord(mission)) {
    errors.push("Project mission is required.");
  } else {
    requireString(mission.statement, "Mission statement", errors);
    requireStringList(mission.successOutcomes, "Mission success outcomes", errors);
    requireStringList(mission.decisionPriority, "Mission decision priority", errors);
  }

  const boundary = blueprint.platformBoundary;
  if (!isRecord(boundary)) {
    errors.push("The ALIVE/project boundary is required.");
  } else {
    if (boundary.technologyBrand !== "ALIVE") errors.push("The technology brand must remain ALIVE.");
    if (boundary.firstProject !== blueprint.blueprintId) errors.push("The first-project reference must match the blueprint ID.");
    requireString(boundary.technologyBrandRole, "ALIVE technology role", errors);
    requireString(boundary.firstProjectRelationship, "First-project relationship", errors);
    requireStringList(boundary.ownershipPrinciples, "Ownership principles", errors);
    requireStringList(boundary.separationRequirements, "Separation requirements", errors);
  }

  const architecture = blueprint.architecture;
  if (!isRecord(architecture)) {
    errors.push("Project architecture is required.");
  } else {
    for (const key of ["worldRuntime", "aliveControlPlane", "livingBlueprint", "characterIntegration", "blockchain"]) {
      if (!isRecord(architecture[key])) errors.push("Architecture section is missing: " + key + ".");
    }
    if (architecture.livingBlueprint?.sourceOfTruth !== DEFAULT_LIVING_PROJECT_BLUEPRINT_PATH) {
      errors.push("The Living Blueprint source-of-truth path is invalid.");
    }
    requireString(architecture.characterIntegration?.principle, "Character integration principle", errors);
    requireString(architecture.characterIntegration?.preservationRule, "Character integration preservation rule", errors);
    requireStringList(architecture.characterIntegration?.targetBehavior, "Character integration target behavior", errors);
    requireString(architecture.blockchain?.status, "Blockchain policy status", errors);
    requireString(architecture.blockchain?.principle, "Blockchain policy principle", errors);
    requireStringList(architecture.blockchain?.notAuthorizedByThisBlueprint, "Blockchain actions not authorized by this blueprint", errors);
    if (!architecture.blockchain?.notAuthorizedByThisBlueprint?.includes("Creating or issuing a token.")) {
      errors.push("Token issuance must remain outside this blueprint's authority.");
    }
    if (!architecture.blockchain?.notAuthorizedByThisBlueprint?.includes("Launching a public sale or liquidity pool.")) {
      errors.push("Public token sales and liquidity pools must remain outside this blueprint's authority.");
    }
  }

  requireStringList(blueprint.operatingPrinciples, "Operating principles", errors);
  requireStringList(blueprint.protectedInvariants, "Protected invariants", errors);

  const autonomy = blueprint.autonomyPolicy;
  if (!isRecord(autonomy)) {
    errors.push("An autonomy policy is required.");
  } else {
    if (autonomy.defaultMode !== "observer") errors.push("ALIVE must default to observer mode.");
    requireStringList(autonomy.currentlyEnforcedLevels, "Currently enforced autonomy levels", errors);
    requireStringList(autonomy.allowedWithoutAdditionalApproval, "Default allowed operations", errors);
    requireStringList(autonomy.requiresExplicitOwnerApproval, "Owner-approval operations", errors);
    requireStringList(autonomy.forbidden, "Forbidden operations", errors);
    if (!autonomy.forbidden?.includes("Self-authorizing new permissions.")) {
      errors.push("Self-authorization must remain forbidden.");
    }
    if (!autonomy.forbidden?.includes("Disabling or bypassing safety controls.")) {
      errors.push("Disabling safety controls must remain forbidden.");
    }
  }

  requireStringList(blueprint.changeLifecycle, "Change lifecycle", errors);
  requireStringList(blueprint.auditRequirements, "Audit requirements", errors);

  const progression = blueprint.progression;
  if (!isRecord(progression)) {
    errors.push("Project progression is required.");
  } else {
    requireString(progression.currentFoundation, "Current foundation", errors);
    if (!Array.isArray(progression.milestones) || progression.milestones.length === 0 ||
        progression.milestones.some(item => !isRecord(item) ||
          typeof item.id !== "string" || !item.id.trim() ||
          typeof item.name !== "string" || !item.name.trim() ||
          typeof item.outcome !== "string" || !item.outcome.trim() ||
          typeof item.status !== "string" || !item.status.trim())) {
      errors.push("Progression milestones must have an ID, name, outcome, and status.");
    }
  }

  return errors;
}

export async function loadLivingProjectBlueprint(options = {}) {
  const rootDir = path.resolve(options.rootDir || process.cwd());
  const relativePath = options.blueprintPath || DEFAULT_LIVING_PROJECT_BLUEPRINT_PATH;
  if (typeof relativePath !== "string" || !relativePath.trim() || path.isAbsolute(relativePath)) {
    throw new Error("A safe relative Living Blueprint path is required.");
  }

  const candidatePath = path.resolve(rootDir, relativePath);
  if (!isInside(rootDir, candidatePath)) {
    throw new Error("Living Blueprint path must remain inside the project root.");
  }

  let content;
  try {
    const [realRoot, realFile] = await Promise.all([
      fs.realpath(rootDir),
      fs.realpath(candidatePath)
    ]);
    if (!isInside(realRoot, realFile)) {
      throw new Error("Living Blueprint file must resolve inside the project root.");
    }
    content = await fs.readFile(realFile, "utf8");
  } catch (error) {
    if (/inside the project root/.test(error.message)) throw error;
    throw new Error("Unable to read the canonical Living Blueprint: " + error.message);
  }

  let blueprint;
  try {
    blueprint = JSON.parse(content);
  } catch {
    throw new Error("The canonical Living Blueprint is not valid JSON.");
  }

  const errors = validateLivingProjectBlueprint(blueprint);
  if (errors.length) {
    throw new Error("The canonical Living Blueprint is invalid: " + errors.join(" "));
  }

  return deepFreeze(blueprint);
}

export function createLivingProjectBlueprintSummary(blueprint) {
  const errors = validateLivingProjectBlueprint(blueprint);
  if (errors.length) {
    throw new Error("Cannot summarize an invalid Living Blueprint: " + errors.join(" "));
  }

  return deepFreeze({
    schema: blueprint.schema,
    schemaVersion: blueprint.schemaVersion,
    blueprintId: blueprint.blueprintId,
    blueprintVersion: blueprint.blueprintVersion,
    status: blueprint.status,
    identity: { ...blueprint.identity },
    mission: {
      statement: blueprint.mission.statement,
      successOutcomes: [...blueprint.mission.successOutcomes],
      decisionPriority: [...blueprint.mission.decisionPriority]
    },
    platformBoundary: {
      technologyBrand: blueprint.platformBoundary.technologyBrand,
      technologyBrandRole: blueprint.platformBoundary.technologyBrandRole,
      firstProject: blueprint.platformBoundary.firstProject,
      firstProjectRelationship: blueprint.platformBoundary.firstProjectRelationship,
      ownershipPrinciples: [...blueprint.platformBoundary.ownershipPrinciples],
      separationRequirements: [...blueprint.platformBoundary.separationRequirements]
    },
    architecture: {
      worldRuntime: { ...blueprint.architecture.worldRuntime },
      aliveControlPlane: { ...blueprint.architecture.aliveControlPlane },
      livingBlueprint: { ...blueprint.architecture.livingBlueprint },
      characterIntegration: { ...blueprint.architecture.characterIntegration },
      blockchain: { ...blueprint.architecture.blockchain }
    },
    operatingPrinciples: [...blueprint.operatingPrinciples],
    protectedInvariants: [...blueprint.protectedInvariants],
    autonomyPolicy: {
      defaultMode: blueprint.autonomyPolicy.defaultMode,
      currentlyEnforcedLevels: [...blueprint.autonomyPolicy.currentlyEnforcedLevels],
      allowedWithoutAdditionalApproval: [...blueprint.autonomyPolicy.allowedWithoutAdditionalApproval],
      requiresExplicitOwnerApproval: [...blueprint.autonomyPolicy.requiresExplicitOwnerApproval],
      forbidden: [...blueprint.autonomyPolicy.forbidden],
      uncertaintyRule: blueprint.autonomyPolicy.uncertaintyRule
    },
    changeLifecycle: [...blueprint.changeLifecycle],
    progression: {
      currentFoundation: blueprint.progression.currentFoundation,
      milestones: blueprint.progression.milestones.map(item => ({ ...item }))
    },
    auditRequirements: [...blueprint.auditRequirements]
  });
}
