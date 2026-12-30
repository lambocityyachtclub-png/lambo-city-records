const API = "/api/alive/";
let authClientPromise;
let enrollmentAuthClientPromise;
const ENROLLMENT_TOKEN_KEY = "alive.owner.enrollmentToken";
const hashEnrollmentToken = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("enroll") || "";
let enrollmentToken = hashEnrollmentToken;
try {
  if (hashEnrollmentToken) sessionStorage.setItem(ENROLLMENT_TOKEN_KEY, hashEnrollmentToken);
  else enrollmentToken = sessionStorage.getItem(ENROLLMENT_TOKEN_KEY) || "";
} catch {}
let enrollmentReady = false;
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
  if (!enrollmentReady) throw new Error("ALIVE has not verified this invitation yet. Keep this page open and retry the check.");
  const email = $("owner-email").value.trim().toLowerCase();
  if (!email) throw new Error("The authorized owner email could not be loaded. Refresh the invitation page.");
  const password = createFounderCredential();
  const auth = await getEnrollmentAuthClient();
  const result = await auth.signUp.email({ email, password, name: "ALIVE Owner" });
  if (result.error) throw new Error(result.error.message || "Owner activation failed.");
  enrollmentToken = "";
  enrollmentReady = false;
  enrollmentAuthClientPromise = null;
  try { sessionStorage.removeItem(ENROLLMENT_TOKEN_KEY); } catch {}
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


function renderBlueprintDiscovery(payload) {
  const root = $("blueprint-discovery-results");
  const report = payload?.report || {};
  const summary = report.summary || {};
  const graph = report.dependencyGraph || {};
  const departments = Array.isArray(report.departments) ? report.departments : [];
  const unresolved = Array.isArray(graph.unresolvedLocalReferences) ? graph.unresolvedLocalReferences : [];
  const safety = report.safety || {};
  const totals = [
    ["DEPARTMENTS", summary.departmentCount ?? departments.length],
    ["SOURCE FILES", summary.sourceFiles ?? "—"],
    ["RUNTIME REACHABLE", departments.reduce((total, item) => total + (item.runtimeConnectedSourceFiles || []).length, 0)],
    ["UNRESOLVED REFERENCES", graph.summary?.unresolvedLocalEdges ?? unresolved.length]
  ];
  root.innerHTML =
    '<div class="meta">STATUS: ' + escapeHTML(report.status || "unknown") +
    ' · GENERATED: ' + escapeHTML(report.generatedAt || "unknown") +
    ' · OWNER AUTHENTICATED: ' + (payload?.ownerAuthenticated === true ? "YES" : "NO") +
    ' · READ ONLY: ' + (safety.readOnly === true && payload?.readOnly === true ? "YES" : "UNVERIFIED") +
    '</div><div class="status-grid">' + totals.map(([label, value]) =>
      '<div class="status-cell"><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
    ).join("") + '</div>' +
    '<article class="item"><h3>' + escapeHTML(report.master?.title || "Master blueprint") +
    '</h3><p>STATUS: ' + escapeHTML(report.master?.status || "unknown") +
    ' · SOURCE FILES: ' + escapeHTML((report.master?.discoveredSourceFiles || []).length) + '</p></article>' +
    departments.map(department =>
      '<article class="item"><div class="item-head"><h3>' + escapeHTML(department.title || department.id) +
      '</h3><span class="pill">' + escapeHTML(department.status || "unknown") +
      '</span></div><p>SOURCE: ' + escapeHTML((department.sourceFiles || []).length) +
      ' · TESTS: ' + escapeHTML((department.testFiles || []).length) +
      ' · RUNTIME CONNECTED: ' + escapeHTML((department.runtimeConnectedSourceFiles || []).length) +
      ' · NOT STATICALLY REACHABLE: ' + escapeHTML((department.notStaticallyReachableSourceFiles || []).length) +
      '</p><p>' + escapeHTML((department.notes || []).join(" ")) + '</p></article>'
    ).join("") +
    (unresolved.length ? '<article class="item"><h3>Unresolved local references</h3>' +
      unresolved.map(item => '<p>' + escapeHTML(item.from) + ' → ' + escapeHTML(item.specifier) + '</p>').join("") +
      '</article>' : '<p class="muted">No unresolved references were included in this bounded report.</p>') +
    '<p class="meta">SOURCE FILES MODIFIED: ' + (safety.sourceFilesModified === false ? "NO" : "UNVERIFIED") +
    ' · TASKS CREATED: ' + (safety.tasksCreated === false ? "NO" : "UNVERIFIED") +
    ' · PRIVATE QUEUE / ENVIRONMENT PATHS EXCLUDED: ' +
    (safety.privateQueueAndEnvironmentPathsExcluded === true ? "YES" : "UNVERIFIED") + '</p>';
}


function renderRepositoryInventory(summary, artifactUrl) {
  const root = $("repository-inventory-results");
  const counts = summary?.counts || {};
  const review = summary?.review || {};
  const cells = [
    ["BRANCH REFS", counts.branchRefs ?? "—"],
    ["UNIQUE HEAD SHAS", counts.uniqueBranchHeadShas ?? "—"],
    ["OPEN PULL REQUESTS", counts.openPullRequests ?? "—"],
    ["VERCEL DEPLOYMENTS", counts.vercelDeployments ?? "—"],
    ["PRODUCTION", counts.productionDeployments ?? "—"],
    ["PREVIEW", counts.previewDeployments ?? "—"],
    ["READY DEPLOYMENTS", counts.readyDeployments ?? "—"],
    ["CANCELED DEPLOYMENTS", counts.canceledDeployments ?? "—"]
  ];
  const alias = summary?.currentPublicAliasEvidence;
  const prDispositions = summary?.prDispositions || {};
  const branchDispositions = summary?.branchHeadDispositions || {};
  const capabilityDispositions = summary?.capabilityDispositions || {};
  root.innerHTML = '<div class="meta">INVENTORY CAPTURED: ' + escapeHTML(summary?.capturedAt || "unknown") +
    ' · MAIN SHA: ' + escapeHTML(summary?.mainSha || "unknown") + ' · F01: INVENTORY/DISPOSITION COMPLETE · SEMANTIC ACCEPTANCE PENDING</div>' +
    '<div class="status-grid">' + cells.map(([label, value]) =>
      '<div class="status-cell"><span>' + escapeHTML(label) + '</span><strong>' + escapeHTML(value) + '</strong></div>'
    ).join("") + '</div>' +
    '<article class="item"><h3>Current public alias provenance</h3><p>Verified public domains: ' +
    escapeHTML((alias?.customAliases || []).join(" · ") || "unverified") + '</p><p>Deployment: ' +
    escapeHTML(alias?.deploymentId || "unverified") + ' · Commit: ' + escapeHTML(alias?.commitSha || "unverified") +
    '</p><p>Source branch: ' + escapeHTML(alias?.branch || "unverified") +
    ' · This is provenance, not approval to roll back or change production.</p></article>' +
    '<article class="item"><h3>Remaining evidence review</h3><p>PR exact file lists captured: ' + escapeHTML(review.openPRDiffListsCompleted ?? "—") + '/' + escapeHTML((review.openPRDiffListsCompleted ?? 0) + (review.openPRDiffListsPending ?? 0)) + ' · PRs pending semantic review: ' +
    escapeHTML(review.openPRsPendingSemanticReview ?? "—") + ' · Unique branch heads pending review: ' +
    escapeHTML(review.uniqueBranchHeadsPendingReview ?? "—") + ' · Deployments pending lineage review: ' +
    escapeHTML(review.deploymentsPendingLineageReview ?? "—") + '</p>' +
    '<p>Unlinked branch heads compared to main: ' + escapeHTML(review.unlinkedHeadComparisonsCompleted ?? "—") + '/' + escapeHTML((review.unlinkedHeadComparisonsCompleted ?? 0) + (review.unlinkedHeadComparisonsPending ?? 0)) +
    ' · Deployment branch refs mapped: ' + escapeHTML(review.deploymentBranchRefsMapped ?? "—") + '/' + escapeHTML(counts.vercelDeployments ?? "—") +
    ' · Deployment commit-history branches verified: ' + escapeHTML(review.deploymentAncestryBranchesProcessed ?? "—") + '/' + escapeHTML((review.deploymentAncestryBranchesProcessed ?? 0) + (review.deploymentAncestryBranchesPending ?? 0)) + '</p>' +
    '<p>Deployment commit SHAs matched: ' + escapeHTML(review.matchedDeploymentCommitShas ?? "—") + ' · unmatched: ' + escapeHTML(review.unmatchedDeploymentCommitShas ?? "—") + ' · branches needing more history pages: ' + escapeHTML(review.deploymentAncestryBranchesNeedingMoreHistory ?? "—") + '</p>' +
    '<p>PR diff profile: ' + escapeHTML(summary?.diffAnalysis?.documentationOnlyPullRequests ?? "—") + ' documentation-only · ' + escapeHTML(summary?.diffAnalysis?.codeTouchPullRequests ?? "—") + ' code-touching · ' + escapeHTML(summary?.diffAnalysis?.codeTouchPullRequestsWithoutTestFiles ?? "—") + ' code-touching PRs have no test file in their changed-file list.</p>' +
    '<p>Highest file-overlap risks: ' + escapeHTML((summary?.diffAnalysis?.highestOverlapFiles || []).slice(0, 5).map(item => item.path + " (" + item.openPullRequests + ")").join(" · ")) + '</p>' +
    '<p>These counts are not approval or release readiness. Every item remains subject to exact source, CI, Preview, dependency, and owner-authority review.</p></article>' +
    (Array.isArray(summary?.limitations) ? summary.limitations.map(note =>
      '<p class="meta">' + escapeHTML(note) + '</p>').join("") : "") +
    '<article class="item"><h3>Disposition ledger</h3><p>Open PRs: ' +
    escapeHTML(prDispositions.total ?? "—") + ' · exact file scopes: ' + escapeHTML(prDispositions.exactChangedFileLists ?? "—") +
    ' · planned: ' + escapeHTML(prDispositions.counts?.planned ?? "—") + ' · code-only: ' + escapeHTML(prDispositions.counts?.["code-only"] ?? "—") +
    ' · experimental: ' + escapeHTML(prDispositions.counts?.experimental ?? "—") + ' · partial: ' + escapeHTML(prDispositions.counts?.partial ?? "—") +
    '</p><p>Unique branch heads: ' + escapeHTML(branchDispositions.uniqueHeads ?? "—") + ' · diff scopes captured: ' +
    escapeHTML(branchDispositions.diffScopesCaptured ?? "—") + ' · superseded: ' + escapeHTML(branchDispositions.counts?.superseded ?? "—") +
    ' · code-only: ' + escapeHTML(branchDispositions.counts?.["code-only"] ?? "—") + ' · experimental: ' +
    escapeHTML(branchDispositions.counts?.experimental ?? "—") + ' · planned: ' + escapeHTML(branchDispositions.counts?.planned ?? "—") +
    '</p><p>Functional capabilities: ' + escapeHTML(capabilityDispositions.withDisposition ?? "—") + '/' +
    escapeHTML(capabilityDispositions.total ?? "—") + ' have explicit dispositions.</p><p>' +
    (prDispositions.artifactUrl ? '<a href="' + escapeHTML(prDispositions.artifactUrl) + '" target="_blank" rel="noopener noreferrer">PR dispositions</a> · ' : "") +
    (branchDispositions.artifactUrl ? '<a href="' + escapeHTML(branchDispositions.artifactUrl) + '" target="_blank" rel="noopener noreferrer">Branch-head dispositions</a> · ' : "") +
    (capabilityDispositions.artifactUrl ? '<a href="' + escapeHTML(capabilityDispositions.artifactUrl) + '" target="_blank" rel="noopener noreferrer">33 capability dispositions</a>' : "") +
    (summary?.deploymentAncestryArtifactUrl ? '<p><a href="' + escapeHTML(summary.deploymentAncestryArtifactUrl) + '" target="_blank" rel="noopener noreferrer">Deployment commit ancestry evidence</a></p>' : "") +
    '</p></article>' +
    (artifactUrl ? '<p><a href="' + escapeHTML(artifactUrl) +
      '" target="_blank" rel="noopener noreferrer">Open complete repository inventory evidence</a></p>' : "");
}

function renderConflictRegister(register) {
  const root = $("conflict-register-results");
  const conflicts = Array.isArray(register?.conflicts) ? register.conflicts : [];
  root.innerHTML = '<div class="meta">CONFLICT REGISTER: ' + escapeHTML(register?.status || "unavailable") +
    ' · OWNER DECISIONS REQUIRED: ' + conflicts.filter(item => item.status === "unresolved").length +
    ' · NO AUTONOMOUS CLEARANCE: ' + (register?.noAutonomousClearance === true ? "YES" : "UNVERIFIED") + '</div>' +
    conflicts.map(item =>
      '<article class="item"><div class="item-head"><h3>' + escapeHTML(item.id + " · " + item.title) +
      '</h3><span class="pill">' + escapeHTML(item.scopeGate || item.status) +
      '</span></div><p>' + escapeHTML(item.evidence) + '</p><p><strong>AFFECTED SCOPE:</strong> ' +
      escapeHTML((item.affectedScopes || []).join(" · ")) + '</p><p><strong>OWNER DECISION:</strong> ' +
      escapeHTML(item.ownerDecision || "No decision requested.") + '</p><p><strong>OPTIONS:</strong> ' +
      escapeHTML((item.options || []).join(" | ")) + '</p><div class="portfolio-links">' +
      (item.sources || []).map(source => '<a href="' + escapeHTML(source.url) +
      '" target="_blank" rel="noopener noreferrer">' + escapeHTML(source.label) + '</a>').join("") +
      '</div></article>'
    ).join("") +
    (register?.enforcementLimitations || []).map(note => '<p class="meta">ENFORCEMENT LIMITATION: ' + escapeHTML(note) + '</p>').join("");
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


$("blueprint-discovery-button").addEventListener("click", async () => {
  const button = $("blueprint-discovery-button");
  button.disabled = true;
  try {
    const response = await request("blueprint");
    renderBlueprintDiscovery(response);
    renderRepositoryInventory(response.inventorySummary, response.inventoryArtifactUrl);
    renderConflictRegister(response.conflictRegister);
    notify("ALIVE completed its read-only blueprint scan and loaded the inventory and conflict register.");
  } catch (error) {
    notify(error.message);
  } finally {
    button.disabled = false;
  }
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
    $("auth-note").textContent = "Verifying the private invitation and isolated Preview database…";
    $("activate-button").disabled = true;
    try {
      const response = await fetch("/api/alive/enrollment-status", {
        method: "GET",
        credentials: "same-origin",
        headers: { "x-alive-owner-enrollment-token": enrollmentToken },
        cache: "no-store"
      });
      let payload = {};
      try { payload = await response.json(); } catch {}
      if (!response.ok) throw new Error(payload.error || "Invitation verification failed (" + response.status + ").");
      if (payload.ready !== true || !payload.ownerEmail) throw new Error("The invitation check did not confirm an available owner account.");
      $("owner-email").value = payload.ownerEmail;
      $("auth-description").textContent = "Your private invitation and separate ALIVE Preview database have been verified. Activate your owner account, then secure this iPad with Face ID or Touch ID.";
      $("auth-note").textContent = "The authorized owner email has been filled in automatically. Your invitation remains available if this page needs to be refreshed.";
      enrollmentReady = true;
    } catch (error) {
      $("auth-description").textContent = "ALIVE could not verify this invitation: " + error.message;
      $("auth-note").textContent = "No account was created. Keep this page open; the invitation has been retained for a safe retry.";
      notify(error.message);
    } finally {
      $("activate-button").disabled = !enrollmentReady;
    }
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