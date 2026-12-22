export default {
  init() {
    const accountButton = document.querySelector('[aria-label="Open LAMBO CITY player account"]');
    if (!accountButton || document.getElementById("lc-alive-companion-launcher")) return;
    const button = document.createElement("button");
    button.id = "lc-alive-companion-launcher";
    button.type = "button";
    button.textContent = "MY COMPANION  ·  CREATE / EDIT";
    button.setAttribute("aria-label", "Create or edit your ALIVE Companion");
    button.style.cssText = "width:100%;min-height:38px;margin-top:6px;padding:9px 12px;border-radius:8px;border:1px solid rgba(218,190,130,.62);background:rgba(18,14,10,.9);color:#f2d99d;font:700 9px Arial,sans-serif;letter-spacing:1.1px;cursor:pointer;pointer-events:all;touch-action:manipulation;white-space:normal;";
    button.addEventListener("click", async () => {
      button.disabled = true;
      try {
        const module = await import("./aliveWorldCompanion.js");
        if (!module.default || typeof module.default.open !== "function") throw new Error("The Companion experience is not available yet.");
        module.default.open();
      } catch (error) {
        console.error("LAMBO CITY Companion could not open:", error?.message || "unknown error");
        button.textContent = "COMPANION UNAVAILABLE  ·  TRY AGAIN";
      } finally { button.disabled = false; }
    });
    accountButton.insertAdjacentElement("afterend", button);
  }
};
