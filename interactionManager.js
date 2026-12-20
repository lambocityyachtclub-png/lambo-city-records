// LAMBO CITY — single-owner interaction arbitration.
// One physical key press or completed mobile tap may activate only one destination.
const registrations = new Map();
let sequence = 0;

function isOpen(entry) {
  try { return entry.isOpen() === true; }
  catch { return false; }
}

function eligibleEntries() {
  return [...registrations.values()].filter(entry => {
    try { return entry.canActivate() === true; }
    catch { return false; }
  }).sort((a, b) => b.priority - a.priority || a.sequence - b.sequence);
}

function register(id, options) {
  if (!id || !options || typeof options.canActivate !== "function" ||
      typeof options.activate !== "function" || typeof options.isOpen !== "function") {
    throw new TypeError("Interaction registration requires id, canActivate, activate, and isOpen.");
  }
  const entry = { id, priority: Number(options.priority) || 0,
    canActivate: options.canActivate, activate: options.activate,
    isOpen: options.isOpen, sequence: sequence++ };
  registrations.set(id, entry);
  return () => { if (registrations.get(id) === entry) registrations.delete(id); };
}

function activate(requestedId = null) {
  // A visible experience owns interaction until it closes.
  if ([...registrations.values()].some(isOpen)) return false;
  const [winner] = eligibleEntries();
  if (!winner || (requestedId && winner.id !== requestedId)) return false;
  try { return winner.activate() !== false; }
  catch (error) {
    console.error("[LAMBO CITY] Interaction activation failed:", winner.id, error);
    return false;
  }
}

function resetForTests() {
  registrations.clear();
  sequence = 0;
}

export { register, activate, resetForTests };
export default { register, activate };
