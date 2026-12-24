/**
 * LAMBO CITY — ALIVE Project Discovery Service
 *
 * Runs the repository's existing read-only blueprint scanner on demand,
 * loads the owner-approved Living Project Blueprint, and returns bounded
 * project context. It never writes files or creates tasks.
 */

import fs from "node:fs/promises";
import path from "node:path";
import { discoverBlueprints } from "./discoverBlueprints.mjs";
import {
  DEFAULT_LIVING_PROJECT_BLUEPRINT_PATH,
  createLivingProjectBlueprintSummary,
  loadLivingProjectBlueprint
} from "./livingProjectBlueprint.js";

export const PROJECT_DISCOVERY_VERSION = "1.1.0";

function isInside(parent, candidate) {
  const relative = path.relative(parent, candidate);
  return relative === "" || (
    relative !== ".." &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

function requireDirectory(value) {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error("A project root directory is required.");
  }
  return path.resolve(value);
}

function resolveSafeProjectPath(rootDir, relativePath, label) {
  if (typeof relativePath !== "string" || !relativePath.trim() || path.isAbsolute(relativePath)) {
    throw new Error("A safe relative " + label + " path is required.");
  }
  const resolved = path.resolve(rootDir, relativePath);
  if (!isInside(rootDir, resolved)) {
    throw new Error(label + " path must remain inside the project root.");
  }
  return resolved;
}

function createPublicReport(result, maxUnresolvedReferences, livingBlueprint) {
  return Object.freeze({
    schemaVersion: result.schemaVersion,
    generatedAt: result.generatedAt,
    status: "discovery-only",
    livingBlueprint: createLivingProjectBlueprintSummary(livingBlueprint),
    master: Object.freeze({
      id: result.master.id,
      title: result.master.title,
      status: result.master.status,
      discoveredSourceFiles: [...result.master.discoveredSourceFiles]
    }),
    summary: Object.freeze({ ...result.summary }),
    dependencyGraph: Object.freeze({
      summary: Object.freeze({ ...result.dependencyGraph.summary }),
      rootEntrypoints: [...result.dependencyGraph.rootEntrypoints],
      unresolvedLocalReferences: result.dependencyGraph.edges
        .filter(edge => edge.status === "unresolved-local")
        .slice(0, maxUnresolvedReferences)
        .map(edge => Object.freeze({
          from: edge.from,
          specifier: edge.specifier
        })),
      limitations: [...result.dependencyGraph.limitations]
    }),
    departments: result.departments.map(department => Object.freeze({
      id: department.id,
      title: department.title,
      status: department.status,
      specialistIds: [...department.specialistIds],
      sourceFiles: [...department.sourceFiles],
      testFiles: [...department.testFiles],
      documentationFiles: [...department.documentationFiles],
      configurationFiles: [...department.configurationFiles],
      runtimeConnectedSourceFiles: [...department.runtimeConnectedSourceFiles],
      notStaticallyReachableSourceFiles: [...department.notStaticallyReachableSourceFiles],
      keywordEvidenceFiles: [...department.keywordEvidenceFiles],
      notes: [...department.notes]
    })),
    safety: Object.freeze({
      readOnly: true,
      sourceFilesModified: false,
      blueprintModified: false,
      tasksCreated: false,
      rawFileContentsReturned: false,
      privateQueueAndEnvironmentPathsExcluded: true
    })
  });
}

export function createProjectDiscoveryService(options = {}) {
  const rootDir = requireDirectory(options.rootDir || process.cwd());
  const catalogRelativePath = options.catalogPath || "development/blueprints/departmentCatalog.json";
  const blueprintRelativePath = options.blueprintPath || DEFAULT_LIVING_PROJECT_BLUEPRINT_PATH;
  const catalogPath = resolveSafeProjectPath(rootDir, catalogRelativePath, "Department catalog");
  resolveSafeProjectPath(rootDir, blueprintRelativePath, "Living Blueprint");

  const maxUnresolvedReferences = options.maxUnresolvedReferences ?? 50;
  if (!Number.isInteger(maxUnresolvedReferences) || maxUnresolvedReferences < 0 || maxUnresolvedReferences > 200) {
    throw new Error("maxUnresolvedReferences must be between 0 and 200.");
  }

  let enabled = true;
  let running = false;
  let lastReport = null;
  let lastError = null;

  async function scan() {
    if (!enabled) throw new Error("ALIVE Project Discovery is disabled.");
    if (running) throw new Error("An ALIVE project discovery scan is already running.");

    running = true;
    lastError = null;
    try {
      const [catalogText, livingBlueprint] = await Promise.all([
        fs.readFile(catalogPath, "utf8"),
        loadLivingProjectBlueprint({ rootDir, blueprintPath: blueprintRelativePath })
      ]);
      const catalog = JSON.parse(catalogText);
      const result = await discoverBlueprints({ rootDir, catalog });
      lastReport = createPublicReport(result, maxUnresolvedReferences, livingBlueprint);
      return lastReport;
    } catch (error) {
      lastError = error.message;
      throw error;
    } finally {
      running = false;
    }
  }

  function setEnabled(value) {
    if (typeof value !== "boolean") throw new Error("Enabled state must be true or false.");
    enabled = value;
    return getSnapshot();
  }

  function getSnapshot() {
    return Object.freeze({
      version: PROJECT_DISCOVERY_VERSION,
      configured: true,
      enabled,
      running,
      rootConfigured: true,
      blueprintPathConfigured: true,
      blueprintLoaded: Boolean(lastReport?.livingBlueprint),
      blueprintPath: blueprintRelativePath,
      blueprintId: lastReport?.livingBlueprint?.blueprintId || null,
      blueprintVersion: lastReport?.livingBlueprint?.blueprintVersion || null,
      lastScanAt: lastReport?.generatedAt || null,
      lastScanStatus: lastReport?.status || null,
      lastError
    });
  }

  return Object.freeze({ scan, setEnabled, getSnapshot });
}
