import assert from "node:assert/strict";
import { chromium } from "/tmp/lc-browser/node_modules/playwright/index.mjs";

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
  await page.goto("http://127.0.0.1:4173/scripts/fixtures/interaction-manager.html", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => window.__interactionHarnessReady === true);

  const key = async () => {
    await page.evaluate(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "e", code: "KeyE", bubbles: true, cancelable: true }));
      window.dispatchEvent(new KeyboardEvent("keyup", { key: "e", code: "KeyE", bubbles: true, cancelable: true }));
    });
  };
  const escape = async () => page.evaluate(() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })));
  const state = () => page.evaluate(() => ({
    careerOpen: window.__lamboCityHeroCareerOpen === true,
    merchOpen: window.__lamboCityMerchOpen === true,
    videoSrc: document.querySelector("iframe")?.getAttribute("src") || "",
    careerVisible: document.querySelector("#lcr-hero-career-center")?.style.display === "flex"
  }));

  // Career Center overlaps the broad HQ video zone; it must be the only winner.
  await key();
  let current = await state();
  assert.equal(current.careerOpen, true, "Career Center should win the Career/Video overlap");
  assert.equal(current.videoSrc, "", "video must not open with Career Center");

  // While a modal is open, another E press must not stack another experience.
  await key();
  current = await state();
  assert.equal(current.careerOpen, true);
  assert.equal(current.videoSrc, "");

  // Outside Career Center but inside HQ video range, the video remains available.
  await escape();
  await page.evaluate(() => window.__testUpdate(28, 22));
  await key();
  current = await state();
  assert.ok(current.videoSrc.includes("youtube.com/embed/"), "HQ video should open when Career Center is out of range");
  assert.equal(current.careerOpen, false);

  // Merchandise is more specific than the broad HQ video zone and must win.
  await escape();
  await page.evaluate(() => window.__testUpdate(36.48, 22.4));
  await key();
  current = await state();
  assert.equal(current.merchOpen, true, "merchandise should open inside its own range");
  assert.equal(current.videoSrc, "", "merchandise and video must not open together");

  // Interrupted iPad touch must not activate; a completed tap activates once.
  await escape();
  const eButton = page.locator("#lambo-city-mobile-buttons button").first();
  await eButton.dispatchEvent("pointerdown", { pointerId: 41, pointerType: "touch", isPrimary: true, button: 0, buttons: 1 });
  await eButton.dispatchEvent("pointercancel", { pointerId: 41, pointerType: "touch", isPrimary: true, button: 0, buttons: 0 });
  current = await state();
  assert.equal(current.merchOpen, false, "cancelled touch must not activate");
  await eButton.dispatchEvent("pointerdown", { pointerId: 42, pointerType: "touch", isPrimary: true, button: 0, buttons: 1 });
  await eButton.dispatchEvent("pointerup", { pointerId: 42, pointerType: "touch", isPrimary: true, button: 0, buttons: 0 });
  current = await state();
  assert.equal(current.merchOpen, true, "completed iPad-style tap should activate merchandise");

  // Keyboard repeat must not create a second activation.
  await escape();
  await page.evaluate(() => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "e", code: "KeyE", repeat: false, bubbles: true, cancelable: true }));
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "e", code: "KeyE", repeat: true, bubbles: true, cancelable: true }));
  });
  current = await state();
  assert.equal(current.merchOpen, true, "one initial keyboard press should open one experience; repeat must not duplicate");

  console.log("PASS: real Career/Video overlap, single modal, HQ video availability, merchandise priority, interrupted touch, completed tap, and keyboard repeat.");
} finally {
  await browser.close();
}
