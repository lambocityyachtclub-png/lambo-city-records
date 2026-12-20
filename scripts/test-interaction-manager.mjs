import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { register, activate, resetForTests } from "../interactionManager.js";

resetForTests();
const opened = [];
const state = { elevator: false, merch: false, career: false, video: false };
let eligible = { elevator: false, merch: false, career: true, video: true };

for (const [id, priority] of [["video",100],["career",200],["merch",300],["elevator",400]]) {
  register(id, {
    priority,
    canActivate: () => eligible[id],
    activate: () => { state[id] = true; opened.push(id); return true; },
    isOpen: () => state[id]
  });
}

assert.equal(activate(), true, "one eligible interaction should activate");
assert.deepEqual(opened, ["career"], "Career Center must win its overlap with the broad video zone");
assert.equal(activate(), false, "a second press must not open another experience while one is open");
assert.deepEqual(opened, ["career"], "the second press must not dispatch");

state.career = false;
eligible.career = false;
assert.equal(activate(), true, "video should remain available after leaving Career Center range");
assert.deepEqual(opened, ["career", "video"]);

state.video = false;
eligible = { elevator: true, merch: true, career: true, video: true };
assert.equal(activate(), true);
assert.equal(opened.at(-1), "elevator", "elevator must keep highest interaction priority");
assert.equal(activate("video"), false, "a prompt cannot bypass a higher-priority eligible interaction");

state.elevator = false;
eligible = { elevator: false, merch: true, career: false, video: true };
assert.equal(activate(), true);
assert.equal(opened.at(-1), "merch", "merchandise must beat the broad video zone");

state.merch = false;
eligible = { elevator: false, merch: false, career: false, video: false };
assert.equal(activate(), false, "no interaction should fire outside all activation ranges");

resetForTests();
let allowed = true;
let calls = 0;
const unregister = register("tap", {
  priority: 1,
  canActivate: () => allowed,
  activate: () => { calls += 1; return true; },
  isOpen: () => false
});
assert.equal(activate(), true);
assert.equal(calls, 1, "a completed tap dispatches once");
allowed = false;
assert.equal(activate(), false, "stale or out-of-range activation must be rejected");
unregister();
allowed = true;
assert.equal(activate(), false, "unregistered interactions cannot fire");

const sourceFiles = ["input.js","recordsHQElevator.js","recordsHQMerchDetails.js","heroCareerCenter.js","stageVideo.js"];
const source = Object.fromEntries(await Promise.all(sourceFiles.map(async path => [path, await readFile(new URL("../" + path, import.meta.url), "utf8")])));
for (const path of sourceFiles.slice(1)) {
  assert.match(source[path], /InteractionManager\\.register/, path + " must register with the manager");
  assert.doesNotMatch(source[path], /keys\\.e|key\\s*===?\\s*["']e["']|lastEState|lastE\\b/, path + " must not independently consume E");
}
assert.match(source["input.js"], /InteractionManager\\.activate\\(\\)/, "keyboard E must use the manager");
assert.match(source["input.js"], /pointerup/, "iPad E must activate on completed pointerup");
assert.match(source["input.js"], /pointercancel/, "iPad E must cancel interrupted taps");
assert.doesNotMatch(source["input.js"], /_eTimer/, "the old timer-based E press must be removed");
console.log("PASS: priority, one-owner locking, overlap, elevator priority, merch priority, stale-range rejection, unregister, and source wiring.");
