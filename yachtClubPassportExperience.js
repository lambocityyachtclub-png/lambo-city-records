// yachtClubPassportExperience.js
// Preview-only visual identity for the universal LAMBO CITY Passport and
// the future Yacht Club NFT Boarding Pass. No minting, wallet, or access
// authorization is performed here.
const GREEN = "#123d2d";
const DEEP_GREEN = "#09271f";
const GOLD = "#d7bd78";
const IVORY = "#f4efdf";

function makeElement(tag, text, styles = {}) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  Object.assign(node.style, styles);
  return node;
}

function makePatternSurface() {
  return [
    "repeating-linear-gradient(135deg, rgba(226,203,143,.12) 0 1px, transparent 1px 11px)",
    "repeating-linear-gradient(45deg, rgba(226,203,143,.08) 0 1px, transparent 1px 11px)",
    "linear-gradient(145deg, #174a37, #0b2a21 70%, #071d17)"
  ].join(",");
}

export function openYachtClubPassport({ displayName = "LAMBO CITY PLAYER", avatarImage = "", isSecured = false } = {}) {
  document.getElementById("lc-yacht-club-passport-preview")?.remove();

  const overlay = makeElement("div");
  overlay.id = "lc-yacht-club-passport-preview";
  Object.assign(overlay.style, {
    position: "fixed", inset: "0", zIndex: "10002",
    display: "flex", alignItems: "center", justifyContent: "center",
    padding: "14px", boxSizing: "border-box",
    background: "rgba(2,8,6,.88)", backdropFilter: "blur(9px)",
    fontFamily: "Georgia, 'Times New Roman', serif", color: IVORY
  });

  const shell = makeElement("section");
  Object.assign(shell.style, {
    width: "min(820px, 100%)", maxHeight: "94vh", overflowY: "auto",
    boxSizing: "border-box", padding: "clamp(16px,3vw,28px)",
    border: "1px solid rgba(215,189,120,.55)", borderRadius: "18px",
    background: "linear-gradient(155deg,#14231d,#080f0c 72%)",
    boxShadow: "0 24px 90px rgba(0,0,0,.65)"
  });

  const header = makeElement("div", undefined, {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    gap: "12px", marginBottom: "20px"
  });
  const heading = makeElement("div");
  heading.append(
    makeElement("div", "LAMBO CITY", { color: GOLD, font: "700 10px Arial,sans-serif", letterSpacing: "3px" }),
    makeElement("div", "PLAYER PASSPORT", { color: IVORY, font: "600 19px Arial,sans-serif", letterSpacing: "1.2px", marginTop: "5px" })
  );
  const close = makeElement("button", "CLOSE", {
    minHeight: "42px", padding: "0 14px", borderRadius: "8px",
    border: "1px solid rgba(215,189,120,.5)", background: "transparent",
    color: IVORY, font: "700 10px Arial,sans-serif", letterSpacing: "1px",
    cursor: "pointer", touchAction: "manipulation"
  });
  close.type = "button";
  close.addEventListener("click", () => overlay.remove());
  header.append(heading, close);

  const intro = makeElement("p",
    "Your LAMBO CITY Player Passport belongs to this player identity. Yacht Club membership and its Boarding Pass are separate and require approval.",
    { color: "#c9c2ae", font: "12px/1.6 Arial,sans-serif", margin: "0 0 18px" }
  );

  const cards = makeElement("div", undefined, {
    display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,300px),1fr))",
    gap: "16px", alignItems: "stretch"
  });

  const passport = makeElement("article", undefined, {
    minHeight: "350px", padding: "22px", boxSizing: "border-box",
    border: "1px solid rgba(215,189,120,.8)", borderRadius: "13px",
    background: makePatternSurface(), boxShadow: "inset 0 0 0 5px rgba(215,189,120,.08)",
    display: "flex", flexDirection: "column", justifyContent: "space-between"
  });
  const passportTop = makeElement("div");
  passportTop.append(
    makeElement("div", "LAMBO CITY", { color: GOLD, font: "700 11px Arial,sans-serif", letterSpacing: "3px", textAlign: "center" }),
    makeElement("div", "PLAYER PASSPORT", { color: IVORY, font: "600 25px Georgia,serif", letterSpacing: "2px", textAlign: "center", marginTop: "7px" }),
    makeElement("div", "LAMBO CITY IDENTITY", { color: GOLD, font: "700 10px Arial,sans-serif", letterSpacing: "3px", textAlign: "center", marginTop: "5px" })
  );
  const crest = makeElement("div", "LCYC", {
    width: "92px", height: "92px", margin: "28px auto",
    border: "1px solid rgba(215,189,120,.9)", borderRadius: "50%",
    display: "grid", placeItems: "center", color: GOLD,
    font: "600 20px Georgia,serif", letterSpacing: "2px",
    boxShadow: "0 0 0 5px rgba(215,189,120,.08), inset 0 0 24px rgba(215,189,120,.12)"
  });
  const passportBottom = makeElement("div");
  passportBottom.append(
    makeElement("div", displayName, { textAlign: "center", color: IVORY, font: "600 18px Georgia,serif", overflowWrap: "anywhere" }),
    makeElement("div", isSecured ? "PLAYER ACCOUNT • SECURED" : "PLAYER ACCOUNT • GUEST", { textAlign: "center", color: GOLD, font: "700 9px Arial,sans-serif", letterSpacing: "1.4px", marginTop: "8px" }),
    makeElement("div", "PERSONAL CITY IDENTITY", { textAlign: "center", color: "#e8dfc7", font: "9px Arial,sans-serif", marginTop: "8px" })
  );
  if (typeof avatarImage === "string" && /^https:\/\//i.test(avatarImage)) {
    const portrait = makeElement("div", undefined, { width: "64px", height: "64px", margin: "0 auto 14px", borderRadius: "50%", border: "1px solid rgba(215,189,120,.9)", backgroundImage: "url(" + avatarImage.replace(/[\\\"()]/g, "") + ")", backgroundSize: "cover", backgroundPosition: "center" });
    passportBottom.insertBefore(portrait, passportBottom.firstChild);
  }
  passport.append(passportTop, crest, passportBottom);

  const boarding = makeElement("article", undefined, {
    minHeight: "350px", padding: "20px", boxSizing: "border-box",
    border: "1px solid rgba(215,189,120,.8)", borderRadius: "13px",
    background: makePatternSurface(), display: "flex", flexDirection: "column",
    boxShadow: "inset 0 0 0 5px rgba(215,189,120,.08)"
  });
  boarding.append(
    makeElement("div", "LAMBO CITY", { color: GOLD, font: "700 10px Arial,sans-serif", letterSpacing: "2px" }),
    makeElement("div", "FIRST DIGITAL COLLECTIBLE", { color: IVORY, font: "600 20px Georgia,serif", marginTop: "12px", letterSpacing: "1px" }),
    makeElement("div", "LAMBO CITY  •  YOUR FIRST COLLECTIBLE", { color: "#e7dcbf", font: "10px Arial,sans-serif", letterSpacing: "1px", marginTop: "8px" })
  );
  const divider = makeElement("div", undefined, {
    borderTop: "1px dashed rgba(215,189,120,.8)", margin: "22px 0 16px"
  });
  const passName = makeElement("div", displayName, {
    color: IVORY, font: "600 18px Georgia,serif", overflowWrap: "anywhere"
  });
  const passMeta = makeElement("div", "UNIVERSAL PLAYER COLLECTIBLE  •  NFT-READY", {
    color: GOLD, font: "700 9px Arial,sans-serif", letterSpacing: "1.2px", marginTop: "8px"
  });
  const previewStamp = makeElement("div", "NFT PREVIEW — NOT MINTED", {
    marginTop: "auto", alignSelf: "flex-start", padding: "8px 10px",
    border: "1px solid rgba(215,189,120,.65)", borderRadius: "5px",
    color: GOLD, font: "700 9px Arial,sans-serif", letterSpacing: "1px"
  });
  boarding.append(divider, passName, passMeta, previewStamp);
  const membershipPass = makeElement("article", undefined, {
    minHeight: "350px", padding: "20px", boxSizing: "border-box",
    border: "1px solid rgba(215,189,120,.8)", borderRadius: "13px",
    background: "linear-gradient(155deg,#183b2d,#081b15)",
    display: "flex", flexDirection: "column",
    boxShadow: "inset 0 0 0 5px rgba(215,189,120,.08)"
  });
  membershipPass.append(
    makeElement("div", "LAMBO CITY YACHT CLUB", { color: GOLD, font: "700 10px Arial,sans-serif", letterSpacing: "2px" }),
    makeElement("div", "BOARDING PASS", { color: IVORY, font: "600 25px Georgia,serif", marginTop: "12px", letterSpacing: "1px" }),
    makeElement("div", "EXCLUSIVE PRIVATE MARINA ACCESS", { color: "#e7dcbf", font: "10px Arial,sans-serif", letterSpacing: "1px", marginTop: "8px" }),
    makeElement("div", "MEMBERS ONLY", { color: GOLD, font: "700 11px Arial,sans-serif", letterSpacing: "2px", marginTop: "auto", padding: "10px 0" }),
    makeElement("div", "ISSUED ONLY AFTER APPROVED YACHT CLUB ADMISSION", { color: "#d9d0bc", font: "9px/1.5 Arial,sans-serif", letterSpacing: ".8px" }),
    makeElement("div", "NFT DESIGN PREVIEW — NOT MINTED", { marginTop: "14px", alignSelf: "flex-start", padding: "8px 10px", border: "1px solid rgba(215,189,120,.65)", borderRadius: "5px", color: GOLD, font: "700 9px Arial,sans-serif", letterSpacing: "1px" })
  );
  cards.append(passport, boarding, membershipPass);

  const status = makeElement("div", undefined, {
    marginTop: "16px", padding: "14px 15px", borderRadius: "9px",
    background: "rgba(255,255,255,.045)", border: "1px solid rgba(255,255,255,.1)",
    color: "#c9c2ae", font: "11px/1.6 Arial,sans-serif"
  });
  status.append(
    makeElement("div", "PASSPORT HOLDER", { color: GOLD, fontWeight: "700", letterSpacing: "1.2px", marginBottom: "4px" }),
    makeElement("div", "Every player is intended to receive a first LAMBO CITY digital collectible. It does not grant Yacht Club membership. The separate NFT Boarding Pass is issued only after approved LCYC admission and requires authoritative access verification. This preview does not mint NFTs; wallet and blockchain features are not active.")
  );

  shell.append(header, intro, cards, status);
  overlay.append(shell);
  overlay.addEventListener("click", event => {
    if (event.target === overlay) overlay.remove();
  });
  document.body.append(overlay);
  return overlay;
}
