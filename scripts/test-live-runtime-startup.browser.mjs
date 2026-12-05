import assert from "node:assert/strict";
import { chromium } from "/tmp/lc-browser/node_modules/playwright/index.mjs";

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage"]
});

try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1
  });

  const pageErrors = [];
  const failedModuleRequests = [];

  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("requestfailed", request => {
    if (/\\.(?:js|mjs)(?:\\?|$)/i.test(request.url())) {
      failedModuleRequests.push({
        url: request.url(),
        error: request.failure()?.errorText || "request failed"
      });
    }
  });

  await page.goto("http://127.0.0.1:4173/index.html", {
    waitUntil: "domcontentloaded",
    timeout: 45000
  });

  let startup;
  try {
    startup = await page.waitForFunction(() => {
      if (window.__lamboCityStartupError) {
        return { status: "error", error: window.__lamboCityStartupError };
      }
      if (window.__lamboCityWorldReady === true) {
        return { status: "ready" };
      }
      return false;
    }, null, { timeout: 150000 });
  } catch {
    const state = await page.evaluate(() => ({
      startupError: window.__lamboCityStartupError || null,
      worldReady: window.__lamboCityWorldReady ?? null,
      canvas: !!document.querySelector("canvas")
    }));
    throw new Error("LAMBO CITY startup did not reach world-ready state: " + JSON.stringify(state));
  }

  const result = await startup.jsonValue();
  const state = await page.evaluate(() => ({
    title: document.title,
    canvas: !!document.querySelector("canvas"),
    canvasWidth: document.querySelector("canvas")?.width || 0,
    canvasHeight: document.querySelector("canvas")?.height || 0,
    startupError: window.__lamboCityStartupError || null,
    worldReady: window.__lamboCityWorldReady === true
  }));

  assert.equal(result.status, "ready", result.error || "startup failed");
  assert.equal(state.startupError, null, state.startupError || "startup error");
  assert.equal(state.worldReady, true, "world modules did not finish initializing");
  assert.equal(state.canvas, true, "Three.js canvas was not created");
  assert.ok(state.canvasWidth > 0 && state.canvasHeight > 0, "canvas has no drawing size");
  assert.deepEqual(failedModuleRequests, [], "one or more JavaScript modules failed to load");
  assert.deepEqual(pageErrors, [], "browser reported uncaught runtime errors");

  console.log(JSON.stringify({ status: "PASS", state, pageErrors, failedModuleRequests }, null, 2));
} finally {
  await browser.close();
}
