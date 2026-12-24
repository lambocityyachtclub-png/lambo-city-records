import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createProjectDiscoveryService } from "../blueprints/projectDiscoveryService.js";
import {
  loadLivingProjectBlueprint,
  validateLivingProjectBlueprint
} from "../blueprints/livingProjectBlueprint.js";

const catalogSource = fileURLToPath(new URL("../blueprints/departmentCatalog.json", import.meta.url));
const blueprintSource = fileURLToPath(new URL("../blueprints/livingProjectBlueprint.json", import.meta.url));
const canonicalBlueprint = JSON.parse(await fs.readFile(blueprintSource, "utf8"));

async function makeProjectFixture() {
  const rootDir = await fs.mkdtemp(path.join(os.tmpdir(), "alive-project-discovery-"));
  await fs.mkdir(path.join(rootDir, "development", "blueprints"), { recursive: true });
  await fs.mkdir(path.join(rootDir, "world"), { recursive: true });
  await fs.copyFile(catalogSource, path.join(rootDir, "development", "blueprints", "departmentCatalog.json"));
  await fs.copyFile(blueprintSource, path.join(rootDir, "development", "blueprints", "livingProjectBlueprint.json"));
  await fs.writeFile(path.join(rootDir, "LAMBO_CITY_NORTHSTAR.md"), "# LAMBO CITY\n\nPreserve approved landmarks.\n");
  await fs.writeFile(path.join(rootDir, "world", "water.js"), "export const water = true; // ocean environment\n");
  await fs.writeFile(path.join(rootDir, ".env"), "PRIVATE_TOKEN=never-return-this\n");
  return rootDir;
}

test("the canonical Living Blueprint is valid and enforces the owner-governed foundation", () => {
  assert.deepEqual(validateLivingProjectBlueprint(canonicalBlueprint), []);
  const unsafe = structuredClone(canonicalBlueprint);
  unsafe.autonomyPolicy.defaultMode = "autonomous";
  unsafe.autonomyPolicy.forbidden = unsafe.autonomyPolicy.forbidden.filter(item =>
    item !== "Self-authorizing new permissions."
  );
  unsafe.architecture.blockchain.notAuthorizedByThisBlueprint = [];

  const errors = validateLivingProjectBlueprint(unsafe);
  assert.ok(errors.some(error => /observer mode/.test(error)));
  assert.ok(errors.some(error => /Self-authorization/.test(error)));
  assert.ok(errors.some(error => /Token issuance/.test(error)));
});

test("Living Blueprint loader rejects paths outside the project root and freezes the loaded record", async () => {
  const rootDir = await makeProjectFixture();
  try {
    await assert.rejects(
      () => loadLivingProjectBlueprint({ rootDir, blueprintPath: "../outside.json" }),
      /must remain inside the project root/
    );
    const blueprint = await loadLivingProjectBlueprint({ rootDir });
    assert.equal(blueprint.blueprintId, "lambo-city");
    assert.equal(Object.isFrozen(blueprint), true);
    assert.equal(Object.isFrozen(blueprint.protectedInvariants), true);
  } finally {
    await fs.rm(rootDir, { recursive: true, force: true });
  }
});

test("Project Discovery returns the persistent Living Blueprint with a bounded read-only report", async () => {
  const rootDir = await makeProjectFixture();
  try {
    const service = createProjectDiscoveryService({ rootDir });
    const report = await service.scan();

    assert.equal(report.status, "discovery-only");
    assert.equal(report.summary.departmentCount, 10);
    assert.equal(report.master.discoveredSourceFiles.includes("LAMBO_CITY_NORTHSTAR.md"), true);
    assert.equal(report.livingBlueprint.blueprintId, "lambo-city");
    assert.equal(report.livingBlueprint.blueprintVersion, "1.0.0");
    assert.match(report.livingBlueprint.mission.statement, /evolving safely/);
    assert.equal(report.livingBlueprint.platformBoundary.technologyBrand, "ALIVE");
    assert.equal(report.livingBlueprint.platformBoundary.firstProject, "lambo-city");
    assert.equal(report.livingBlueprint.architecture.characterIntegration.status, "planned-adapter-integration");
    assert.equal(report.livingBlueprint.autonomyPolicy.defaultMode, "observer");
    assert.ok(report.livingBlueprint.protectedInvariants.some(item => /cannot expand its own authority/.test(item)));
    assert.equal(report.safety.readOnly, true);
    assert.equal(report.safety.sourceFilesModified, false);
    assert.equal(report.safety.blueprintModified, false);
    assert.equal(report.safety.tasksCreated, false);
    assert.equal(report.safety.rawFileContentsReturned, false);
    assert.equal(Object.hasOwn(report, "inventory"), false);
    assert.equal(JSON.stringify(report).includes("PRIVATE_TOKEN"), false);
    assert.equal(JSON.stringify(report).includes("never-return-this"), false);
    assert.equal(service.getSnapshot().lastScanStatus, "discovery-only");
    assert.equal(service.getSnapshot().blueprintLoaded, true);
    assert.equal(service.getSnapshot().blueprintId, "lambo-city");
    assert.equal(service.getSnapshot().blueprintVersion, "1.0.0");
  } finally {
    await fs.rm(rootDir, { recursive: true, force: true });
  }
});

test("Project Discovery rejects catalog and Living Blueprint paths that escape the project root", async () => {
  const rootDir = await makeProjectFixture();
  try {
    assert.throws(
      () => createProjectDiscoveryService({ rootDir, catalogPath: "../outside.json" }),
      /must remain inside the project root/
    );
    assert.throws(
      () => createProjectDiscoveryService({ rootDir, blueprintPath: "../outside.json" }),
      /must remain inside the project root/
    );
  } finally {
    await fs.rm(rootDir, { recursive: true, force: true });
  }
});

test("Project Discovery can be disabled and refuses to scan", async () => {
  const rootDir = await makeProjectFixture();
  try {
    const service = createProjectDiscoveryService({ rootDir });
    service.setEnabled(false);
    assert.equal(service.getSnapshot().enabled, false);
    await assert.rejects(() => service.scan(), /is disabled/);
  } finally {
    await fs.rm(rootDir, { recursive: true, force: true });
  }
});
