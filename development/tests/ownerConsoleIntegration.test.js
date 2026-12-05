import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const ownerHtml = new URL("../../alive/index.html", import.meta.url);
const ownerScript = new URL("../../alive/owner.js", import.meta.url);
const ownerApi = new URL("../../api/alive/[action].js", import.meta.url);

test("ALIVE owner console exposes bounded owner review decisions", async () => {
  const [html, script, api] = await Promise.all([
    readFile(ownerHtml, "utf8"),
    readFile(ownerScript, "utf8"),
    readFile(ownerApi, "utf8")
  ]);

  assert.match(html, /id="reviews-list"/);
  assert.match(script, /data-review-decision="approved"/);
  assert.match(script, /data-review-decision="rejected"/);
  assert.match(script, /request\("reviews", \{ method: "POST"/);
  assert.match(api, /action === "reviews" && method === "POST"/);
  assert.match(script, /does not deploy code/i);
});

test("ALIVE owner console connects its department scan to read-only project discovery", async () => {
  const [html, script, api] = await Promise.all([
    readFile(ownerHtml, "utf8"),
    readFile(ownerScript, "utf8"),
    readFile(ownerApi, "utf8")
  ]);

  assert.match(html, /id="scan-blueprint-button"/);
  assert.match(html, /id="departments-list"/);
  assert.match(script, /request\("blueprint"\)/);
  assert.match(script, /renderBlueprint\(response\.report\)/);
  assert.match(api, /action === "blueprint" && method === "GET"/);
  assert.match(api, /system\.discoverProject\(\)/);
});
