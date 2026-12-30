/**
 * ALIVE Slice 0 — fail-closed owner conflict scope guard.
 * Reads the versioned owner conflict register and blocks matching intents
 * before Living Contract planning. It never clears conflicts or writes state.
 */
import fs from "node:fs";

const REGISTER_URL = new URL("../../docs/evidence/alive-slice0-conflict-register-2026-12-24.json", import.meta.url);
const register = JSON.parse(fs.readFileSync(REGISTER_URL, "utf8"));

function validateRegister(value) {
  if (value?.schemaVersion !== 1 || value?.noAutonomousClearance !== true || !Array.isArray(value.conflicts)) {
    throw new Error("ALIVE owner conflict register is invalid; planning is blocked.");
  }
  const blocked = value.conflicts.filter(item => item.status === "unresolved" && item.scopeGate === "blocked");
  for (const item of blocked) {
    if (typeof item.id !== "string" || !item.id || !Array.isArray(item.blockedIntentTriggers) || item.blockedIntentTriggers.length === 0 || typeof item.ownerDecision !== "string" || !item.ownerDecision || !Array.isArray(item.options) || item.options.length === 0) {
      throw new Error("An unresolved owner conflict has no valid planner block; planning is blocked.");
    }
  }
  return blocked;
}

const BLOCKED_CONFLICTS = Object.freeze(validateRegister(register).map(item => Object.freeze({
  id: item.id,
  title: item.title,
  affectedScopes: Object.freeze([...item.affectedScopes]),
  ownerDecision: item.ownerDecision,
  options: Object.freeze([...item.options]),
  sources: Object.freeze((item.sources || []).map(source => Object.freeze({ label: source.label, url: source.url }))),
  triggers: Object.freeze([...item.blockedIntentTriggers])
})));

function normalize(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

function matches(intent, trigger) {
  const escaped = trigger.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp("(^|[^a-z0-9])" + escaped + "([^a-z0-9]|$)", "i").test(intent);
}

export function findOwnerConflictBlocks(rawIntent) {
  const intent = normalize(rawIntent);
  return Object.freeze(BLOCKED_CONFLICTS.filter(conflict => conflict.triggers.some(trigger => matches(intent, trigger))).map(({ triggers, ...conflict }) => conflict));
}

export function getOwnerConflictGuardSnapshot() {
  return Object.freeze({ enabled: true, failClosed: true, blockedConflictCount: BLOCKED_CONFLICTS.length, conflictIds: Object.freeze(BLOCKED_CONFLICTS.map(item => item.id)), noAutonomousClearance: register.noAutonomousClearance === true });
}
