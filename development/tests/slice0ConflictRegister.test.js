import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { fileURLToPath } from "node:url";

const registerPath = fileURLToPath(new URL("../../docs/evidence/alive-slice0-conflict-register-2026-12-24.json", import.meta.url));
const register = JSON.parse(await fs.readFile(registerPath, "utf8"));

test("Slice 0 conflict register contains six sourced items and never silently clears owner blocks", () => {
  assert.equal(register.schemaVersion, 1);
  assert.equal(register.conflicts.length, 6);
  assert.equal(register.noAutonomousClearance, true);
  assert.ok(register.conflicts.every(item =>
    typeof item.id === "string" &&
    typeof item.title === "string" &&
    Array.isArray(item.affectedScopes) &&
    Array.isArray(item.sources) &&
    item.sources.length > 0 &&
    Array.isArray(item.options) &&
    item.options.length > 0
  ));
  assert.ok(register.conflicts
    .filter(item => item.status === "unresolved")
    .every(item => item.scopeGate === "blocked" && item.ownerDecision));
  assert.ok(register.enforcementLimitations.some(note => /planner enforces only the explicit blocked intent triggers/.test(note)));
});

test("the inventory-count discrepancy is resolved only for its dated snapshot", () => {
  const item = register.conflicts.find(conflict => conflict.id === "F03-C06");
  assert.ok(item);
  assert.equal(item.status, "resolved-metadata-only");
  assert.equal(item.scopeGate, "open-for-count-reporting-only");
  assert.match(item.evidence, /358 branch refs, 348 unique head SHAs, and 142 open PRs/);
  assert.match(item.evidence, /F01 remains partial/);
});

test("the owner blueprint endpoint is structurally behind the existing owner-session 401 gate", async () => {
  const routePath = fileURLToPath(new URL("../../api/alive/[action].js", import.meta.url));
  const route = await fs.readFile(routePath, "utf8");
  const authentication = route.indexOf("owner = await authenticateAliveOwner(req)");
  const unauthorized = route.indexOf("if (!owner) return send(res, 401");
  const blueprintAction = route.indexOf('if (action === "blueprint" && method === "GET")');
  assert.ok(authentication >= 0);
  assert.ok(unauthorized > authentication);
  assert.ok(blueprintAction > unauthorized);
  assert.match(route, /createProjectDiscoveryService/);
  assert.match(route, /sourceFilesModified|readOnly/);
});
