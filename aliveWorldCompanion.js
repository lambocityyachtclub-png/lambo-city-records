import {
  loadGuestIdentity,
  saveGuestCompanion,
  exportGuestIdentity,
  importGuestIdentity
} from "./alive/identity/guestIdentity.js";

let panel = null;
let keyHandler = null;

const OPTIONS = Object.freeze({
  characterForm: [["digital-human", "Digital human"], ["stylized", "Stylized character"]],
  skinTone: [["porcelain", "Porcelain"], ["light", "Light"], ["medium", "Medium"], ["tan", "Tan"], ["deep", "Deep"]],
  hairStyle: [["short", "Short"], ["curly", "Curly"], ["long", "Long"], ["braids", "Braids"], ["buzz", "Buzz"], ["none", "None"]],
  hairColor: [["black", "Black"], ["brown", "Brown"], ["blonde", "Blonde"], ["auburn", "Auburn"], ["silver", "Silver"]],
  eyeColor: [["brown", "Brown"], ["blue", "Blue"], ["green", "Green"], ["hazel", "Hazel"], ["gray", "Gray"]],
  outfit: [["streetwear", "Streetwear"], ["classic", "Classic"], ["minimal", "Minimal"], ["creative", "Creative"]],
  accentColor: [["gold", "Gold"], ["blue", "Blue"], ["violet", "Violet"], ["silver", "Silver"]]
});

const TRAITS = ["curious", "creative", "thoughtful", "playful", "calm", "confident", "supportive", "adventurous", "witty", "focused"];
const SKIN = { porcelain: "#f2d8c5", light: "#e6bd9c", medium: "#bd805b", tan: "#996044", deep: "#633b2c" };
const HAIR = { black: "#17151a", brown: "#513326", blonde: "#d7b76b", auburn: "#8b422d", silver: "#aeb3bd" };
const ACCENT = { gold: "#d8b475", blue: "#4e91d8", violet: "#9568d9", silver: "#b8c0ca" };
const OUTFIT = { streetwear: "#252b3b", classic: "#34302a", minimal: "#3c4148", creative: "#39254d" };

function make(tag, text, parent) {
  const node = document.createElement(tag);
  if (text !== undefined && text !== null) node.textContent = text;
  if (parent) parent.appendChild(node);
  return node;
}

function style(node, css) {
  node.style.cssText = css;
  return node;
}

function makeButton(parent, label, css, action) {
  const button = make("button", label, parent);
  button.type = "button";
  button.style.cssText = css;
  button.addEventListener("click", action);
  return button;
}

function addSelect(parent, labelText, id, options, selected) {
  const label = make("label", labelText, parent);
  label.htmlFor = id;
  style(label, "display:block;margin:12px 0 6px;color:#d9d2c5;font-size:10px;font-weight:700;letter-spacing:1px;");
  const select = make("select", null, parent);
  select.id = id;
  select.style.cssText = "display:block;width:100%;min-height:42px;box-sizing:border-box;padding:10px 12px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:#101117;color:#fff;font:13px Arial,sans-serif;";
  for (const [value, title] of options) {
    const option = make("option", title);
    option.value = value;
    option.selected = value === selected;
    select.appendChild(option);
  }
  return select;
}

function makePortrait(parent) {
  const stage = make("div", null, parent);
  stage.setAttribute("aria-label", "Live mini-me portrait preview");
  style(stage, "position:relative;display:flex;align-items:center;justify-content:center;min-height:190px;overflow:hidden;border:1px solid rgba(216,180,117,.3);border-radius:16px;background:radial-gradient(circle at 50% 28%,rgba(216,180,117,.2),transparent 45%),linear-gradient(145deg,#171b27,#080a10);");

  const halo = make("div", null, stage);
  style(halo, "position:absolute;width:148px;height:148px;border:1px solid #d8b475;border-radius:50%;opacity:.35;box-shadow:0 0 35px rgba(216,180,117,.16);");

  const figure = make("div", null, stage);
  style(figure, "position:relative;width:104px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;");

  const head = make("div", null, figure);
  head.dataset.part = "face";
  style(head, "position:absolute;top:17px;width:62px;height:76px;border-radius:46% 46% 43% 43%;background:#bd805b;box-shadow:inset -7px -3px 0 rgba(0,0,0,.08);z-index:2;");

  const hair = make("div", null, head);
  hair.dataset.part = "hair";
  style(hair, "position:absolute;top:-4px;left:-3px;width:68px;height:27px;border-radius:48% 48% 22% 22%;background:#17151a;");

  const eyes = make("div", null, head);
  style(eyes, "position:absolute;top:37px;left:14px;display:flex;gap:17px;");
  const eyeNodes = [];
  for (let i = 0; i < 2; i++) {
    const eye = make("span", null, eyes);
    style(eye, "width:5px;height:5px;border-radius:50%;background:#29232a;");
    eyeNodes.push(eye);
  }

  const mouth = make("div", null, head);
  style(mouth, "position:absolute;left:27px;top:55px;width:9px;height:4px;border-bottom:2px solid rgba(105,44,43,.8);border-radius:0 0 9px 9px;");

  const body = make("div", null, figure);
  body.dataset.part = "outfit";
  style(body, "width:94px;height:58px;border-radius:38px 38px 13px 13px;background:#252b3b;border:2px solid #d8b475;z-index:1;");

  const name = make("div", "YOUR MINI-ME", stage);
  style(name, "position:absolute;bottom:10px;color:#e7d2a5;font-size:9px;font-weight:700;letter-spacing:2px;");

  return {
    update(values) {
      const appearance = values.appearanceProfile;
      head.style.background = SKIN[appearance.skinTone] || SKIN.medium;
      head.style.borderRadius = values.characterForm === "stylized" ? "50%" : "46% 46% 43% 43%";
      for (const eye of eyeNodes) eye.style.background = ({ brown: "#29232a", blue: "#4d83b8", green: "#527c59", hazel: "#8a7045", gray: "#737b83" })[appearance.eyeColor] || "#29232a";
      hair.style.background = HAIR[appearance.hairColor] || HAIR.black;
      hair.style.height = appearance.hairStyle === "long" || appearance.hairStyle === "braids" ? "48px" : appearance.hairStyle === "buzz" ? "15px" : appearance.hairStyle === "none" ? "0" : "27px";
      hair.style.borderRadius = appearance.hairStyle === "curly" ? "48% 48% 34% 34%" : "48% 48% 22% 22%";
      hair.style.boxShadow = appearance.hairStyle === "braids" ? "0 14px 0 -2px " + (HAIR[appearance.hairColor] || HAIR.black) : "none";
      body.style.background = OUTFIT[appearance.outfit] || OUTFIT.streetwear;
      body.style.borderColor = ACCENT[appearance.accentColor] || ACCENT.gold;
      halo.style.borderColor = ACCENT[appearance.accentColor] || ACCENT.gold;
    }
  };
}

function readForm(controls, selectedTraits) {
  return {
    displayName: controls.name.value,
    characterForm: controls.characterForm.value,
    appearanceProfile: {
      skinTone: controls.skinTone.value,
      hairStyle: controls.hairStyle.value,
      hairColor: controls.hairColor.value,
      eyeColor: controls.eyeColor.value,
      outfit: controls.outfit.value,
      accentColor: controls.accentColor.value
    },
    personality: {
      summary: controls.vision.value,
      traits: [...selectedTraits]
    }
  };
}

function close() {
  if (panel) panel.remove();
  panel = null;
  window.__aliveCompanionPanelOpen = false;
  if (keyHandler) window.removeEventListener("keydown", keyHandler, true);
  keyHandler = null;
}

function open() {
  if (panel) return;

  const localSaved = loadGuestIdentity()?.companion || null;
  const accountRecord = window.__aliveAccountConnected === true
    ? window.__alivePersonalIdentity?.record
    : null;
  const accountSaved = accountRecord ? {
    displayName: accountRecord.displayName || "",
    characterForm: accountRecord.character?.form || "digital-human",
    appearanceProfile: accountRecord.character?.appearanceProfile || {},
    personality: accountRecord.personality || { summary: "", traits: [] }
  } : null;
  const saved = accountSaved || localSaved;
  const baseline = saved || {
    displayName: "",
    characterForm: "digital-human",
    appearanceProfile: {
      skinTone: "medium", hairStyle: "short", hairColor: "black",
      eyeColor: "brown", outfit: "streetwear", accentColor: "gold"
    },
    personality: { summary: "", traits: [] }
  };

  panel = make("div", null, document.body);
  panel.id = "alive-companion-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "ALIVE personal mini-me");
  style(panel, "position:fixed;inset:0;z-index:12000;display:flex;align-items:center;justify-content:center;padding:14px;box-sizing:border-box;background:rgba(3,5,10,.76);backdrop-filter:blur(10px);font-family:Arial,sans-serif;");

  const card = make("section", null, panel);
  style(card, "width:min(760px,100%);max-height:92vh;overflow:auto;box-sizing:border-box;padding:20px;border:1px solid rgba(220,190,125,.48);border-radius:20px;background:linear-gradient(145deg,#201d19,#080b11);box-shadow:0 24px 90px rgba(0,0,0,.7);color:#f5f0e8;");

  const top = make("div", null, card);
  style(top, "display:flex;align-items:center;justify-content:space-between;gap:12px;");
  const brand = make("div", "LAMBO CITY  /  ALIVE", top);
  style(brand, "font-size:10px;font-weight:700;letter-spacing:2px;color:#d8b475;");
  makeButton(top, "CLOSE", "min-height:38px;padding:8px 14px;border:1px solid rgba(255,255,255,.2);border-radius:999px;background:#111318;color:#fff;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;", close);

  const heading = make("h2", "YOUR PERSONAL MINI-ME", card);
  style(heading, "margin:20px 0 7px;font-size:clamp(21px,4vw,28px);letter-spacing:.2px;color:#fff;");
  const intro = make("p", "Build a personal representation of who you are and who you aspire to become. Your identity belongs to you.", card);
  style(intro, "margin:0 0 16px;color:#c5c0c8;font-size:13px;line-height:1.6;");

  const layout = make("div", null, card);
  style(layout, "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:18px;align-items:start;");

  const previewColumn = make("div", null, layout);
  const previewTitle = make("div", "PERSONAL LIKENESS PREVIEW", previewColumn);
  style(previewTitle, "margin:0 0 8px;color:#d9d2c5;font-size:10px;font-weight:700;letter-spacing:1.3px;");
  const portrait = makePortrait(previewColumn);

  const previewNote = make("p", "This is your profile portrait preview. It saves your chosen identity settings but does not change or replace your existing 3D player character. The profile is stored locally, not in an encrypted vault; keep your device and backups private.", previewColumn);
  style(previewNote, "margin:10px 0 0;color:#a9a5a2;font-size:11px;line-height:1.55;");

  const form = make("form", null, layout);
  form.noValidate = false;
  const nameLabel = make("label", "YOUR DISPLAY NAME", form);
  nameLabel.htmlFor = "alive-mini-me-name";
  style(nameLabel, "display:block;margin:0 0 6px;color:#d9d2c5;font-size:10px;font-weight:700;letter-spacing:1px;");
  const name = make("input", null, form);
  name.id = "alive-mini-me-name";
  name.type = "text";
  name.maxLength = 40;
  name.minLength = 2;
  name.required = true;
  name.autocomplete = "nickname";
  name.placeholder = "What should people call you?";
  name.value = baseline.displayName;
  style(name, "width:100%;min-height:44px;box-sizing:border-box;padding:11px 12px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:#101117;color:#fff;font:14px Arial,sans-serif;");

  const grid = make("div", null, form);
  style(grid, "display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 12px;");
  const appearance = baseline.appearanceProfile;
  const controls = {
    name,
    characterForm: addSelect(grid, "CHARACTER FORM", "alive-mini-me-form", OPTIONS.characterForm, baseline.characterForm),
    skinTone: addSelect(grid, "SKIN TONE", "alive-mini-me-skin", OPTIONS.skinTone, appearance.skinTone),
    hairStyle: addSelect(grid, "HAIR STYLE", "alive-mini-me-hair-style", OPTIONS.hairStyle, appearance.hairStyle),
    hairColor: addSelect(grid, "HAIR COLOR", "alive-mini-me-hair-color", OPTIONS.hairColor, appearance.hairColor),
    eyeColor: addSelect(grid, "EYE COLOR", "alive-mini-me-eye-color", OPTIONS.eyeColor, appearance.eyeColor),
    outfit: addSelect(grid, "STYLE DIRECTION", "alive-mini-me-outfit", OPTIONS.outfit, appearance.outfit),
    accentColor: addSelect(grid, "ACCENT COLOR", "alive-mini-me-accent", OPTIONS.accentColor, appearance.accentColor)
  };

  const visionLabel = make("label", "WHO I'M BECOMING  ·  PERSONAL VISION", form);
  visionLabel.htmlFor = "alive-mini-me-vision";
  style(visionLabel, "display:block;margin:14px 0 6px;color:#d9d2c5;font-size:10px;font-weight:700;letter-spacing:1px;");
  controls.vision = make("textarea", null, form);
  controls.vision.id = "alive-mini-me-vision";
  controls.vision.maxLength = 240;
  controls.vision.rows = 3;
  controls.vision.value = baseline.personality.summary || "";
  controls.vision.placeholder = "Describe the person you're growing into, your ideas, or what matters to you.";
  style(controls.vision, "width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid rgba(255,255,255,.14);border-radius:9px;background:#101117;color:#fff;font:13px/1.5 Arial,sans-serif;resize:vertical;");

  const traitsLabel = make("p", "PERSONALITY TRAITS  ·  CHOOSE UP TO FIVE", form);
  style(traitsLabel, "margin:14px 0 8px;color:#d9d2c5;font-size:10px;font-weight:700;letter-spacing:1px;");
  const traitGrid = make("div", null, form);
  style(traitGrid, "display:flex;flex-wrap:wrap;gap:7px;");
  const selectedTraits = new Set(baseline.personality.traits || []);
  const traitButtons = new Map();
  const status = make("p", "Your profile has not been saved yet.", card);
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  style(status, "margin:14px 0;color:#d6c49d;font-size:11px;line-height:1.55;");
  if (window.__aliveGuestIdentityConflict === true) {
    status.textContent = "Your account's saved Mini-Me is shown here. A different guest profile remains safely on this device and has not been overwritten.";
  }

  const updateTraitButton = (trait, button) => {
    const active = selectedTraits.has(trait);
    button.setAttribute("aria-pressed", String(active));
    button.style.background = active ? "rgba(216,180,117,.2)" : "#101117";
    button.style.borderColor = active ? "#d8b475" : "rgba(255,255,255,.16)";
    button.style.color = active ? "#f0d6a2" : "#d6d2d0";
  };

  for (const trait of TRAITS) {
    const button = makeButton(traitGrid, trait, "min-height:34px;padding:7px 11px;border:1px solid rgba(255,255,255,.16);border-radius:999px;background:#101117;color:#d6d2d0;font-size:11px;cursor:pointer;", () => {
      if (selectedTraits.has(trait)) selectedTraits.delete(trait);
      else if (selectedTraits.size < 5) selectedTraits.add(trait);
      else {
        status.textContent = "Choose up to five personality traits.";
        return;
      }
      updateTraitButton(trait, button);
      status.textContent = "Your choices are ready to save on this device.";
    });
    traitButtons.set(trait, button);
    updateTraitButton(trait, button);
  }

  const refreshPortrait = () => portrait.update(readForm(controls, selectedTraits));
  for (const control of [controls.characterForm, controls.skinTone, controls.hairStyle, controls.hairColor, controls.eyeColor, controls.outfit, controls.accentColor]) {
    control.addEventListener("change", refreshPortrait);
  }
  controls.name.addEventListener("input", refreshPortrait);
  controls.vision.addEventListener("input", refreshPortrait);
  refreshPortrait();

  const actions = make("div", null, form);
  style(actions, "display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px;margin-top:8px;");
  const save = makeButton(actions, saved ? "SAVE MY CHANGES" : "CREATE MY MINI-ME", "min-height:44px;border:1px solid #d8b475;border-radius:999px;background:linear-gradient(135deg,#ead39a,#c9a55e);color:#17130b;font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;", async () => {
    const companion = readForm(controls, selectedTraits);
    const accountConnected = window.__aliveAccountConnected === true;
    const existingAccountIdentity = window.__alivePersonalIdentity?.identityId || "";
    const preserveGuestCopy = window.__aliveGuestIdentityConflict === true;
    let localIdentity = loadGuestIdentity();
    let localSaveError = null;

    if (!preserveGuestCopy && !(existingAccountIdentity && !localIdentity)) {
      try {
        localIdentity = saveGuestCompanion(companion);
        window.__aliveGuestIdentity = localIdentity;
      } catch (error) {
        localSaveError = error;
      }
    }

    if (accountConnected) {
      const guestId = localIdentity?.guestId || "";
      const identityId = existingAccountIdentity || (guestId
        ? "guest-" + String(guestId).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 100)
        : "");
      if (!identityId) {
        status.textContent = "Your device copy is safe, but the account identity could not be identified. Reopen MY ACCOUNT · ALIVE and try again.";
        status.style.color = "#ffaaaa";
        return;
      }
      try {
        status.textContent = "SAVING TO YOUR ALIVE ACCOUNT...";
        const response = await fetch("/api/alive/identity", {
          method: "PUT",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            identityId,
            displayName: companion.displayName,
            characterForm: companion.characterForm,
            appearanceProfile: companion.appearanceProfile,
            personality: companion.personality
          })
        });
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(payload.error || "Your account copy could not be saved.");
        window.__alivePersonalIdentity = payload.identity || null;
        window.dispatchEvent(new CustomEvent("lc-alive-identity-ready", {
          detail: { ownerId: window.__lamboCityPlayerIdentity?.id || null, identity: payload.identity || null }
        }));
        save.textContent = "SAVE MY CHANGES";
        status.textContent = window.__lamboCityPlayerIdentity?.isAnonymous === true
          ? "Saved to this device and your guest session. Add a passkey to protect and recover it on another device."
          : "Saved to your ALIVE account. Your Companion is ready to follow your account.";
        if (localSaveError) status.textContent += " Your local backup could not be updated.";
        status.style.color = "#c8d9ae";
      } catch (error) {
        status.textContent = localSaveError
          ? "Your existing local profile was preserved, but the account save failed: " + (error.message || "Please try again.")
          : "Saved on this device, but account sync failed: " + (error.message || "Please try again.");
        status.style.color = "#ffaaaa";
      }
      return;
    }

    if (localSaveError) {
      status.textContent = localSaveError.message || "Your mini-me could not be saved.";
      status.style.color = "#ffaaaa";
      return;
    }
    status.textContent = "Saved on this device. Open MY ACCOUNT · ALIVE to secure it to an account.";
    status.style.color = "#c8d9ae";
    save.textContent = "SAVE MY CHANGES";
  });

  const backup = makeButton(actions, "EXPORT MY BACKUP", "min-height:44px;border:1px solid rgba(220,190,125,.5);border-radius:999px;background:#111318;color:#e7d2a5;font-size:10px;font-weight:700;letter-spacing:.8px;cursor:pointer;", () => {
    try {
      const contents = exportGuestIdentity();
      const blob = new Blob([contents], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = make("a");
      link.href = url;
      link.download = "alive-mini-me-backup.json";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
      status.textContent = "Your mini-me backup has been exported. Keep it somewhere safe.";
      status.style.color = "#c8d9ae";
    } catch (error) {
      status.textContent = error.message || "Create and save your mini-me before exporting.";
      status.style.color = "#ffaaaa";
    }
  });

  const importFile = make("input", null, card);
  importFile.type = "file";
  importFile.accept = "application/json,.json";
  importFile.hidden = true;
  makeButton(actions, "IMPORT BACKUP", "min-height:44px;border:1px solid rgba(220,190,125,.5);border-radius:999px;background:#111318;color:#e7d2a5;font-size:10px;font-weight:700;letter-spacing:.8px;cursor:pointer;", () => importFile.click());
  importFile.addEventListener("change", async () => {
    const file = importFile.files?.[0];
    if (!file) return;
    if (file.size > 24000) {
      status.textContent = "That backup file is too large to import.";
      status.style.color = "#ffaaaa";
      importFile.value = "";
      return;
    }
    if (!window.confirm("Import this ALIVE backup and replace the mini-me saved on this device?")) {
      importFile.value = "";
      return;
    }
    try {
      importGuestIdentity(await file.text());
      close();
      open();
    } catch (error) {
      status.textContent = error.message || "That backup could not be imported.";
      status.style.color = "#ffaaaa";
    } finally {
      importFile.value = "";
    }
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    save.click();
  });

  const saveForm = make("button", saved ? "SAVE MY CHANGES" : "CREATE MY MINI-ME", form);
  saveForm.type = "submit";
  saveForm.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;";
  form.appendChild(saveForm);

  panel.addEventListener("click", event => {
    if (event.target === panel) close();
  });

  window.__aliveCompanionPanelOpen = true;
  const input = window.__lamboCityInput;
  if (input?.keys) {
    input.keys.w = input.keys.a = input.keys.s = input.keys.d = false;
    input.keys.shift = false;
  }

  keyHandler = event => {
    if (event.key === "Escape" && panel) close();
  };
  window.addEventListener("keydown", keyHandler, true);
  controls.name.focus();
}

export default { open, close };
