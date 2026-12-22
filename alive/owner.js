const API = "/api/alive/";
let authClientPromise;
let enrollmentAuthClientPromise;
let enrollmentToken = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("enroll") || "";
if (enrollmentToken) history.replaceState(null, "", window.location.pathname + window.location.search);

const $ = id => document.getElementById(id);
const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
let toastTimer;

function notify(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 3500);
}

function createAuthClient(includeEnrollmentToken = false) {
  return Promise.all([
    import("https://esm.sh/better-auth@1.7.23/client"),
    import("https://esm.sh/@better-auth/passkey@1.7.23/client")
  ]).then(([core, passkeys]) => core.createAuthClient({
    baseURL: window.location.origin + "/api/alive/auth",
    plugins: [passkeys.passkeyClient()],
    fetchOptions: {
      headers: includeEnrollmentToken && enrollmentToken
        ? { "x-alive-owner-enrollment-token": enrollmentToken }
        : {}
    }
  }));
}

function getAuthClient() {
  if (!authClientPromise) authClientPromise = createAuthClient();
  return authClientPromise;
}

function getEnrollmentAuthClient() {
  if (!enrollmentToken) throw new Error("A private founder invitation is required.");
  if (!enrollmentAuthClientPromise) enrollmentAuthClientPromise = createAuthClient(true);
  return enrollmentAuthClientPromise;
}

async function request(action, options = {}) {
  const response = await fetch(API + action, {
    method: options.method || "GET",
    credentials: "same-origin",
    headers: options.body ? { "Content-Type": "application/json" } : {},
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store"
  });
  let payload = {};
  try { payload = await response.json(); } catch {}
  if (response.status === 401) {
    $("workspace").hidden = true;
    $("auth-panel").hidden = false;
    throw new Error("Your ALIVE owner session has expired. Sign in again.");
  }
  if (!response.ok) throw new Error(payload.error || "ALIVE request failed (" + response.status + ").");
  return payload;
}

function createFounderCredential() {
  const bytes = new Uint8Array(48);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

async function enterWorkspace() {
  $("auth-panel").hidden = true;
  $("workspace").hidden = false;
  await refreshAll();
}

async function activateFounder() {
  const email = $("owner-email").value.trim().toLowerCase();
  if (!email) throw new Error("Enter your owner email.");
  const password = createFounderCredential();
  const auth = await getEnrollmentAuthClient();
  const result = await auth.signUp.email({ email, password, name: "ALIVE Owner" });
  if (result.error) throw new Error(result.error.message || "Owner activation failed.");
  enrollmentToken = "";
  enrollmentAuthClientPromise = null;
  const session = await (await getAuthClient()).getSession();
  if (!session.data?.user) throw new Error("The account was created but the secure session did not start. Keep this page open and contact support.");
  await enterWorkspace();
  try {
    await registerPasskey();
  } catch {
    notify("Your owner account is active. Tap Secure this iPad to finish Face ID / Touch ID setup.");
  }
}

async function registerPasskey() {
  const button = $("register-passkey-button");
  button.disabled = true;
  try {
    const result = await (await getAuthClient()).passkey.addPasskey({
      name: "ALIVE founder iPad",
      authenticatorAttachment: "platform"
    });
    if (result.error) throw new Error(result.error.message || "Passkey registration failed.");
    button.textContent = "Passkey secured";
    button.disabled = true;
    notify("This iPad is secured. If iCloud Keychain is enabled, your passkey may sync to your other Apple devices.");
  } finally {
    if (!button.textContent.includes("secured")) button.disabled = false;
  }
}

async function signInWithPasskey() {
  const auth = await getAuthClient();
  const result = await auth.signIn.passkey();
  if (result.error) throw new Error(result.error.message || "Passkey sign-in failed.");
  const session = await auth.getSession();
  if (!session.data?.user) throw new Error("Passkey sign-in did not create a secure session.");
  await enterWorkspace();
  notify("Welcome back to ALIVE.");
}

function renderStatus(data) {
  $("system-title").textContent = "Owner-controlled ALIVE";
  $("system-description").textContent = "ALIVE includes a local, deterministic performance advisor. It can analyze measurements without an external AI provider; all code changes and production releases remain behind their existing approval gates.";
  const cells = [
    ["LOCAL PERFORMANCE ENGINE", data.developmentSystem?.performanceAdvisor?.status === "ready" ? "READY · NO AI SERVICE" : "UNAVAILABLE"],
    ["DATABASE", data.databaseConfigured ? "CONNECTED" : "NOT CONFIGURED"],
    ["TASK STORAGE", data.persistentTaskStorage ? "PERSISTENT" : "NOT READY"],
    ["AI PROVIDER", data.aiProviderConfigured ? "KEY PRESENT" : "NOT CONNECTED"],
    ["AI EXECUTION", data.aiExecutionEnabled ? "ENABLED" : "NOT ENABLED"],
    ["SANDBOX", data.isolatedSandboxEnabled ? "ENABLED" : "NOT ENABLED"],
    ["AUTO RUN", data.autoRunEnabled ? "ON" : "OFF"],
    ["AUTO DEPLOY", data.autonomousProductionDeployment ? "ENABLED" : "NOT ENABLED"]
  ];
  $("status-grid").innerHTML = cells.map(([label, value]) =>
    '<div class="status-cell"><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
  ).join("");
  $("status-pill").textContent = data.persistentTaskStorage ? "CONNECTED" : "CHECK SETUP";
  $("run-alive-button").hidden = !data.aiExecutionEnabled || data.autoRunEnabled;
  $("intent-feedback").textContent = data.aiExecutionEnabled
    ? "ALIVE can prepare isolated proposals. Every release still follows its Living Contract and evidence gates."
    : "The local contract and performance engines are available. External AI and sandbox execution are optional future capabilities; no source code or production deployment is changed by this console yet.";
}

function renderTasks(tasks) {
  const root = $("tasks-list");
  $("task-count").textContent = (tasks?.length || 0) + " TASKS";
  if (!Array.isArray(tasks) || tasks.length === 0) {
    root.innerHTML = '<p class="muted">No tasks yet. Give ALIVE its first direction above.</p>';
    return;
  }
  root.innerHTML = tasks.map(task => {
    const files = Array.isArray(task.relatedFiles) ? task.relatedFiles : [];
    const deps = Array.isArray(task.dependencies) ? task.dependencies : [];
    return '<article class="item"><div class="item-head"><div><h3>' +
      escapeHTML(task.title || "Untitled task") +
      '</h3><div class="meta">' + escapeHTML(task.id) + ' · ' + escapeHTML(task.contractId || task.area || "ALIVE") +
      '</div></div><span class="pill">' + escapeHTML(task.status || "unknown") +
      '</span></div><p>' + escapeHTML(task.description || "") +
      '</p>' + (files.length ? '<div class="task-deps">TARGETS: ' + files.map(escapeHTML).join(" · ") + '</div>' : "") +
      (deps.length ? '<div class="task-deps">DEPENDENCIES: ' + deps.map(escapeHTML).join(" · ") + '</div>' : "") +
      '</article>';
  }).join("");
}

function renderPerformanceAudit(audit) {
  const root = $("performance-audit-results");
  const checks = Array.isArray(audit?.checks) ? audit.checks : [];
  const recommendations = Array.isArray(audit?.recommendations) ? audit.recommendations : [];
  root.innerHTML = '<div class="meta">STATUS: ' + escapeHTML(audit?.status || "unknown") +
    ' · MODE: LOCAL / READ-ONLY · FILES MODIFIED: NO</div>' +
    checks.map(check => '<article class="item"><div class="item-head"><strong>' +
      escapeHTML(check.id) + '</strong><span class="pill">' + (check.passed ? "PASS" : "REVIEW") +
      '</span></div><p>' + escapeHTML(check.detail) + '</p></article>').join("") +
    (audit?.remoteOrigins?.length ? '<p class="meta">REMOTE RUNTIME ORIGINS: ' +
      audit.remoteOrigins.map(escapeHTML).join(" · ") + '</p>' : '<p class="meta">No remote runtime origins found in inspected entry files.</p>') +
    (recommendations.length ? '<div class="stack">' + recommendations.map(item =>
      '<p class="muted">' + escapeHTML(item) + '</p>').join("") + '</div>' : "");
}

function renderReviews(reviews) {
  const root = $("reviews-list");
  if (!Array.isArray(reviews) || reviews.length === 0) {
    root.innerHTML = '<p class="muted">No proposals are awaiting owner review.</p>';
    return;
  }
  root.innerHTML = reviews.map(review => {
    const files = Array.isArray(review.changes?.files) ? review.changes.files : [];
    const filePreviews = files.map(file => {
      const preview = String(file.content || "").split("\\n").slice(0, 18).join("\\n").slice(0, 2400);
      return '<details class="code-preview"><summary>' + escapeHTML(file.path) +
        '</summary><pre>' + escapeHTML(preview) + '</pre></details>';
    }).join("");
    const metrics = review.resourceMetrics
      ? '<div class="meta">RESOURCE CHECK: ' + escapeHTML(JSON.stringify(review.resourceMetrics)) + '</div>'
      : "";
    const tests = review.testResults
      ? '<div class="meta">SANDBOX TESTS: ' + (review.testResults.passed ? "PASSED" : "FAILED") + '</div>'
      : "";
    return '<article class="item"><div class="item-head"><div><h3>' + escapeHTML(review.taskTitle || "Development proposal") +
      '</h3><div class="meta">' + escapeHTML(review.id) + '</div></div><span class="pill">' +
      escapeHTML(review.status) + '</span></div><p>' + escapeHTML(review.changes?.summary || "A tested proposal is ready for inspection.") +
      '</p>' + tests + metrics + (files.length ? '<div class="task-deps">CHANGED FILES: ' + files.map(file => escapeHTML(file.path)).join(" · ") + '</div>' + filePreviews : "") +
      '</article>';
  }).join("");
}


function renderProjectPortfolio(data) {
  const root = $("portfolio-list");
  const projects = Array.isArray(data?.workstreams) ? data.workstreams : [];
  $("portfolio-meta").textContent = "SNAPSHOT: " + (data.snapshotDate || "undated") +
    " · MODE: READ-ONLY · " + projects.length + " WORKSTREAMS";
  if (!projects.length) {
    root.innerHTML = '<p class="muted">No portfolio entries are available.</p>';
    return;
  }
  root.innerHTML = projects.map(project => {
    const links = Array.isArray(project.evidence) ? project.evidence : [];
    return '<article class="item portfolio-item"><div class="item-head"><div><h3>' +
      escapeHTML(project.name) + '</h3><div class="meta">' + escapeHTML(project.id) +
      '</div></div><span class="pill">' + escapeHTML(project.status) +
      '</span></div><p>' + escapeHTML(project.summary) +
      '</p><div class="task-deps"><strong>NEXT:</strong> ' + escapeHTML(project.next) +
      '</div>' + (links.length ? '<div class="portfolio-links">' + links.map(link =>
        '<a href="' + escapeHTML(link.url) + '" target="_blank" rel="noopener">' +
        escapeHTML(link.label) + '</a>').join(" · ") + '</div>' : "") +
      '</article>';
  }).join("");
}
async function loadProjectPortfolio() {
  const root = $("portfolio-list");
  try {
    const response = await fetch("/alive/project-control-center.json", {
      credentials: "same-origin", cache: "no-store"
    });
    if (!response.ok) throw new Error("Project map unavailable (" + response.status + ").");
    const data = await response.json();
    if (data.schemaVersion !== 1 || data.mode !== "read-only") {
      throw new Error("Project map version or access mode is not supported.");
    }
    renderProjectPortfolio(data);
  } catch (error) {
    $("portfolio-meta").textContent = "PORTFOLIO STATUS UNAVAILABLE";
    root.innerHTML = '<p class="muted">' + escapeHTML(error.message) +
      ' The existing ALIVE owner tools remain available.</p>';
  }
}

async function refreshAll() {
  const [status, tasks, reviews] = await Promise.all([
    request("status"),
    request("tasks"),
    request("reviews")
  ]);
  renderStatus(status);
  renderTasks(tasks.tasks);
  renderReviews(reviews.reviews);
  await loadProjectPortfolio();
}

$("owner-form").addEventListener("submit", async event => {
  event.preventDefault();
  if (!enrollmentToken) return;
  const button = $("activate-button");
  button.disabled = true;
  try {
    await activateFounder();
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

$("register-passkey-button").addEventListener("click", async () => {
  try { await registerPasskey(); }
  catch (error) { notify(error.message); }
});

$("passkey-button").addEventListener("click", async () => {
  const button = $("passkey-button");
  button.disabled = true;
  try {
    await signInWithPasskey();
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

$("run-alive-button").addEventListener("click", async () => {
  const button = $("run-alive-button");
  button.disabled = true;
  try {
    const response = await request("run", { method: "POST", body: {} });
    notify(response.execution?.status || "ALIVE completed one worker cycle.");
    await refreshAll();
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

$("performance-audit-button").addEventListener("click", async () => {
  const button = $("performance-audit-button");
  button.disabled = true;
  try {
    const response = await request("performance");
    renderPerformanceAudit(response.audit);
    notify("ALIVE completed its local read-only performance audit.");
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

$("portfolio-refresh-button").addEventListener("click", async () => {
  const button = $("portfolio-refresh-button");
  button.disabled = true;
  await loadProjectPortfolio();
  button.disabled = false;
});

$("refresh-button").addEventListener("click", async () => {
  const button = $("refresh-button");
  button.disabled = true;
  try {
    await refreshAll();
    notify("ALIVE status refreshed.");
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

$("signout-button").addEventListener("click", async () => {
  try { await (await getAuthClient()).signOut(); } catch {}
  $("workspace").hidden = true;
  $("auth-panel").hidden = false;
  $("passkey-button").hidden = !enrollmentToken;
  notify("Signed out of ALIVE.");
});

$("intent-form").addEventListener("submit", async event => {
  event.preventDefault();
  const input = $("intent");
  const button = $("submit-intent");
  const intent = input.value.trim();
  if (!intent) return;
  button.disabled = true;
  try {
    const response = await request("tasks", { method: "POST", body: { intent } });
    const result = response.result;
    if (result.status === "submitted") {
      notify(result.total + " contract-checked task(s) added to ALIVE.");
      input.value = "";
    } else {
      notify(result.reason || "ALIVE needs a clearer direction before creating tasks.");
    }
    await refreshAll();
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
});

async function initialize() {
  if (enrollmentToken) {
    $("auth-title").textContent = "Activate your ALIVE owner access";
    $("auth-description").textContent = "This private one-time invitation activates your founder account. ALIVE will secure this iPad with Face ID or Touch ID.";
    $("activate-button").hidden = false;
    $("passkey-button").hidden = true;
    $("auth-note").textContent = "Enter the owner email already assigned to this private invitation. The invitation is removed from the address bar immediately.";
    return;
  }
  $("auth-title").textContent = "Sign in to ALIVE";
  $("auth-description").textContent = "Use the passkey saved to your iPad or iCloud Keychain. Your ALIVE owner account is separate from player accounts.";
  $("activate-button").hidden = true;
  $("passkey-button").hidden = false;
  $("owner-email").hidden = true;
  $("owner-form").hidden = true;
  $("auth-note").textContent = "If this is your first visit, use the private founder invitation to activate your owner access.";
  try {
    const session = await (await getAuthClient()).getSession();
    if (session.data?.user) await enterWorkspace();
  } catch {}
}

initialize();
