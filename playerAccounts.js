const AUTH_CLIENT_URL = "https://esm.sh/better-auth@1.7.23/client";
const PASSKEY_CLIENT_URL = "https://esm.sh/@better-auth/passkey@1.7.23/client";
const EMAIL_OTP_CLIENT_URL = "https://esm.sh/better-auth@1.7.23/client/plugins";

let authClientPromise;
let modal;
let statusNode;
let activeUser = null;
let playerAccountModuleInitialized = false;
let playerSessionPromise = null;
let availableProviders = { google: false, apple: false, email: false };

export function resetPlayerSessionCache() { playerSessionPromise = null; }
export async function signInToExistingPlayer(client) {
  const result = await client.signIn.passkey();
  if (result?.error) throw new Error(result.error.message || "Passkey sign-in failed.");
  const session = await client.getSession();
  if (!session.data?.user) throw new Error("Your passkey was accepted, but the account session could not be loaded.");
  return session.data.user;
}
function guestIdentityId(guestId) {
  return "guest-" + String(guestId || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 100);
}
export async function syncGuestCompanionIdentity({ guest, putIdentity, persistGuest, createGuestId } = {}) {
  if (!guest?.companion || typeof putIdentity !== "function" || typeof persistGuest !== "function") throw new TypeError("A saved guest Companion and sync functions are required.");
  const write = identityId => putIdentity({
    identityId, displayName: guest.companion.displayName, characterForm: guest.companion.characterForm,
    appearanceProfile: guest.companion.appearanceProfile, personality: guest.companion.personality
  });
  try { return await write(guestIdentityId(guest.guestId)); }
  catch (error) {
    if (error?.code !== "IDENTITY_ID_OWNED_BY_ANOTHER_ACCOUNT") throw error;
    const nextGuestId = typeof createGuestId === "function" ? createGuestId()
      : (globalThis.crypto?.randomUUID?.() || ("recovered-" + Date.now().toString(36)));
    const updated = persistGuest({ ...guest, guestId: nextGuestId, updatedAt: new Date().toISOString() });
    return write(guestIdentityId(updated.guestId));
  }
}

async function getAuthClient() {
  if (!authClientPromise) {
    authClientPromise = Promise.all([
      import(AUTH_CLIENT_URL),
      import(PASSKEY_CLIENT_URL),
      import(EMAIL_OTP_CLIENT_URL)
    ]).then(([core, passkey, email]) => core.createAuthClient({
      baseURL: window.location.origin,
      plugins: [passkey.passkeyClient(), email.emailOTPClient(), email.anonymousClient()]
    }));
  }
  return authClientPromise;
}

function setStatus(message, isError = false) {
  if (!statusNode) return;
  statusNode.textContent = message;
  statusNode.style.color = isError ? "#ff9b9b" : "#d8c28e";
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    credentials: "same-origin",
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || "Something went wrong. Please try again.");
    error.status = response.status; error.code = payload.code || ""; throw error;
  }
  return payload;
}

function publishPlayerIdentity(user, profile, isSecured = false) {
  if (!user?.id) return null;
  const identity = {
    id: user.id,
    username: profile?.username || user.name || "LAMBO CITY PLAYER",
    isAnonymous: user.isAnonymous === true,
    isSecured: isSecured === true || user.isAnonymous !== true,
    email: user.isAnonymous === true ? null : (user.email || null),
    profile: profile || null
  };
  window.__lamboCityPlayerIdentity = identity;
  window.dispatchEvent(new CustomEvent("lc-player-identity-ready", { detail: identity }));
  return identity;
}

function ensurePlayerSession() {
  if (!playerSessionPromise) {
    playerSessionPromise = (async () => {
      const client = await getAuthClient();
      let session = await client.getSession();
      if (!session.data?.user) {
        const guest = await client.signIn.anonymous();
        if (guest?.error) throw new Error(guest.error.message || "Your player identity could not be started.");
        session = await client.getSession();
      }
      const user = session.data?.user;
      if (!user?.id) throw new Error("Your player identity could not be loaded.");
      const profileData = await api("/api/player/profile");
      publishPlayerIdentity(user, profileData.profile);
      return { user, profile: profileData.profile };
    })().catch(error => {
      playerSessionPromise = null;
      throw error;
    });
  }
  return playerSessionPromise;
}

function makeButton(label, action, primary = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.style.cssText = `
    width:100%;min-height:44px;border-radius:10px;padding:11px 14px;
    border:1px solid ${primary ? "rgba(224,190,112,.85)" : "rgba(255,255,255,.16)"};
    background:${primary ? "linear-gradient(135deg,#8b6a2e,#d9b66f)" : "rgba(255,255,255,.06)"};
    color:${primary ? "#09070b" : "#f6f0e4"};font:700 11px Arial,sans-serif;
    letter-spacing:1.1px;cursor:pointer;touch-action:manipulation;
  `;
  button.addEventListener("click", action);
  return button;
}

function makeInput(placeholder, type = "text", value = "") {
  const input = document.createElement("input");
  input.type = type;
  input.placeholder = placeholder;
  input.value = value;
  input.autocomplete = type === "email" ? "email" : "off";
  input.style.cssText = "width:100%;box-sizing:border-box;background:#100d18;border:1px solid rgba(218,190,130,.3);border-radius:9px;color:#fff;padding:13px 12px;font:14px Arial,sans-serif;outline:none;";
  return input;
}

function closeModal() {
  modal?.remove();
  modal = null;
  statusNode = null;
}

async function showSignedIn(user) {
  activeUser = user;
  window.__aliveAccountConnected = true;
  window.dispatchEvent(new Event("lc-player-account-connected"));
  const profileData = await api("/api/player/profile").catch(() => null);
  const profile = profileData?.profile;
  let companionIdentity = null;
  try {
    const { loadGuestIdentity, saveGuestIdentity } = await import("./alive/identity/guestIdentity.js");
    const guest = loadGuestIdentity();
    const saved = await api("/api/alive/identity");
    const guestIdentityId = guest?.companion
      ? "guest-" + String(guest.guestId).replace(/[^A-Za-z0-9_-]/g, "").slice(0, 100)
      : "";
    if (saved.identity && saved.identity.identityId !== guestIdentityId) {
      companionIdentity = saved.identity;
      if (guest?.companion) window.__aliveGuestIdentityConflict = true;
    } else if (guest?.companion) {
      const synced = await syncGuestCompanionIdentity({
        guest, persistGuest: saveGuestIdentity,
        putIdentity: identity => api("/api/alive/identity", { method: "PUT", body: JSON.stringify(identity) })
      });
      companionIdentity = synced.identity || null;
      window.__aliveGuestIdentityConflict = false;
    } else {
      companionIdentity = saved.identity || null;
    }
    window.__alivePersonalIdentity = companionIdentity;
    window.dispatchEvent(new CustomEvent("lc-alive-identity-ready", {
      detail: { ownerId: user.id, identity: companionIdentity }
    }));
  } catch (error) {
    window.dispatchEvent(new CustomEvent("lc-alive-identity-sync-error", {
      detail: { ownerId: user.id, message: error?.message || "Companion sync is not available yet." }
    }));
    console.warn("[ALIVE] Companion account sync is not ready:", error?.message || "unknown error");
  }
  const client = await getAuthClient();
  const [accountsResult, passkeysResult] = await Promise.all([
    client.listAccounts().catch(() => ({ data: [] })),
    client.passkey.listUserPasskeys().catch(() => ({ data: [] }))
  ]);
  const linked = new Set((accountsResult.data || []).map(account => account.providerId));
  const hasPasskey = Array.isArray(passkeysResult.data) && passkeysResult.data.length > 0;
  const hasSocialProvider = linked.has("google") || linked.has("apple");
  const isSecured = !user.isAnonymous || hasPasskey || hasSocialProvider;
  publishPlayerIdentity(user, profile, isSecured);
  const panel = modal?.querySelector("[data-account-content]");
  if (!panel) return;

  panel.replaceChildren();
  const heading = document.createElement("div");
  heading.textContent = "WELCOME TO YOUR CITY";
  heading.style.cssText = "color:#e4c47f;font-size:11px;letter-spacing:2px;margin-bottom:8px;";
  const identity = document.createElement("div");
  identity.textContent = profile?.username || user.name || user.email;
  identity.style.cssText = "font-size:22px;font-weight:700;color:#fff;margin-bottom:4px;overflow-wrap:anywhere;";
  const email = document.createElement("div");
  email.textContent = user.isAnonymous || !user.email || user.email.endsWith("@apple.placeholder.invalid") ? "" : user.email;
  email.style.cssText = "font-size:12px;color:#aaa;margin-bottom:16px;";
  const description = document.createElement("p");
  description.textContent = "Your LAMBO CITY identity is connected. Your account can carry your profile and messages across supported devices.";
  description.textContent = user.isAnonymous && !isSecured
    ? "Your player and Companion are saved in a temporary guest account. Add a passkey to secure this same identity and recover it on another device."
    : "Your LAMBO CITY identity has a secure sign-in method. Your universal player passport is separate from verified Yacht Club membership and its member-only Boarding Pass.";
  description.style.cssText = "font-size:12px;line-height:1.6;color:#c6c0b4;margin:0 0 16px;";
  const passportButton = makeButton("VIEW MY PLAYER PASSPORT", async () => {
    try {
      const { openYachtClubPassport } = await import("./yachtClubPassportExperience.js");
      openYachtClubPassport({ displayName: profile?.username || user.name || "LAMBO CITY PLAYER", avatarImage: (profile?.avatarImages || profile?.avatar_images || [])[0] || "", isSecured });
    } catch (error) {
      setStatus(error.message || "The passport preview could not be opened.", true);
    }
  }, true);
  passportButton.style.marginBottom = "10px";
  const profileButton = makeButton("VIEW MY CHARACTER PROFILE", async () => {
    try {
      const { openPlayerProfile } = await import("./playerProfilePhoneExperience.js");
      openPlayerProfile({
        username: profile?.username || user.name || "LAMBO CITY PLAYER",
        bio: profile?.bio || "",
        avatarImages: Array.isArray(profile?.avatarImages) ? profile.avatarImages : (Array.isArray(profile?.avatar_images) ? profile.avatar_images : []),
        isSelf: true
      });
    } catch (error) {
      setStatus(error.message || "Your profile could not be opened.", true);
    }
  });
  profileButton.style.marginBottom = "10px";
  const phoneButton = makeButton("OPEN MY LAMBO CITY PHONE", async () => {
    try {
      const { openLamboPhone } = await import("./playerProfilePhoneExperience.js");
      openLamboPhone({
        username: profile?.username || user.name || "LAMBO CITY PLAYER",
        bio: profile?.bio || "",
        avatarImages: Array.isArray(profile?.avatarImages) ? profile.avatarImages : (Array.isArray(profile?.avatar_images) ? profile.avatar_images : []),
        isSelf: true
      });
    } catch (error) {
      setStatus(error.message || "Your city phone could not be opened.", true);
    }
  });
  phoneButton.style.marginBottom = "10px";

  const editProfile = makeButton("EDIT MY PLAYER PROFILE", () => {
    panel.replaceChildren();
    const editTitle = document.createElement("div");
    editTitle.textContent = "YOUR PLAYER PROFILE";
    editTitle.style.cssText = "color:#e4c47f;font-size:11px;letter-spacing:2px;margin-bottom:12px;";
    const username = makeInput("Your city username", "text", profile?.username || "PLAYER");
    const bioInput = document.createElement("textarea");
    bioInput.value = profile?.bio || "";
    bioInput.maxLength = 280;
    bioInput.placeholder = "A little about you (optional)";
    bioInput.style.cssText = "width:100%;min-height:86px;box-sizing:border-box;background:#100d18;border:1px solid rgba(218,190,130,.3);border-radius:9px;color:#fff;padding:13px 12px;font:13px/1.5 Arial,sans-serif;resize:vertical;margin-top:10px;";
    const save = makeButton("SAVE MY PLAYER PROFILE", async () => {
      try {
        setStatus("SAVING YOUR PLAYER PROFILE...");
        const images = profile?.avatar_images || profile?.avatarImages || [];
        await api("/api/player/profile", {
          method: "PUT",
          body: JSON.stringify({ username: username.value.trim(), bio: bioInput.value, avatarImages: images })
        });
        const current = await client.getSession();
        await showSignedIn(current.data?.user || user);
      } catch (error) {
        setStatus(error.message || "Your profile could not be saved.", true);
      }
    }, true);
    const back = makeButton("BACK TO MY ACCOUNT", () => showSignedIn(user));
    panel.append(editTitle, username, bioInput, save, back);
    setStatus("YOUR PROFILE BELONGS TO THIS PLAYER CHARACTER.");
  });
  editProfile.style.marginBottom = "10px";
  const signOut = makeButton("SIGN OUT", async () => {
    try {
      const client = await getAuthClient();
      const result = await client.signOut();
      if (result?.error) throw new Error(result.error.message || "Sign-out could not be completed.");
      resetPlayerSessionCache();
      activeUser = null;
      window.__aliveAccountConnected = false;
      window.__alivePersonalIdentity = null;
      window.__aliveGuestIdentityConflict = false;
      window.__lamboCityPlayerIdentity = null;
      window.dispatchEvent(new Event("lc-player-account-disconnected"));
      renderSignIn();
    } catch (error) {
      setStatus(error.message, true);
    }
  });
  const switchAccount = makeButton("SIGN IN TO AN EXISTING ACCOUNT", async () => {
    const confirmed = window.confirm("You are about to sign in to a different player account. Your current guest session and locally saved Mini-Me remain available if you cancel or the passkey prompt fails. If sign-in succeeds, this browser switches to the recovered account. Continue?");
    if (!confirmed) { setStatus("Account switch cancelled. Your current guest session and Mini-Me are unchanged."); return; }
    try {
      setStatus("FOLLOW THE PASSKEY PROMPT TO SIGN IN TO YOUR EXISTING PLAYER...");
      const recoveredUser = await signInToExistingPlayer(client);
      resetPlayerSessionCache();
      await showSignedIn(recoveredUser);
      setStatus("WELCOME BACK. YOUR EXISTING PLAYER PROFILE HAS BEEN RESTORED.");
    } catch (error) {
      setStatus("Account switch did not finish. Your current guest session and locally saved Mini-Me remain available. " + (error.message || ""), true);
    }
  });
  switchAccount.style.marginTop = "10px";
  const linkButtons = [];
  const addPasskey = makeButton(hasPasskey ? "ADD ANOTHER PASSKEY" : "SAVE THIS DEVICE WITH A PASSKEY", async () => {
    try {
      setStatus("FOLLOW THE SECURE PASSKEY PROMPT ON YOUR DEVICE...");
      const result = await client.passkey.addPasskey({
        name: "LAMBO CITY player account",
        authenticatorAttachment: "platform"
      });
      if (result.error) throw new Error(result.error.message || "A passkey could not be saved.");
      const current = await client.getSession();
      await showSignedIn(current.data?.user || user);
      setStatus("PASSKEY SAVED. YOUR EXISTING PLAYER IS NOW PROTECTED BY THIS SIGN-IN METHOD.");
    } catch (error) {
      setStatus(error.message, true);
    }
  });
  for (const [provider, label] of [["google", "LINK GOOGLE TO THIS ACCOUNT"], ["apple", "LINK APPLE TO THIS ACCOUNT"]]) {
    if (availableProviders[provider] && !linked.has(provider)) {
      linkButtons.push(makeButton(label, async () => {
        try {
          setStatus("CONNECTING THIS SIGN-IN TO YOUR PLAYER ACCOUNT...");
          const result = await client.linkSocial({ provider, callbackURL: window.location.href });
          if (result?.error) throw new Error(result.error.message || "This sign-in could not be linked.");
          setStatus("CONFIRM THE LINK IN THE SECURE SIGN-IN WINDOW...");
        } catch (error) {
          setStatus(error.message, true);
        }
      }));
    }
  }
  if (user.isAnonymous && availableProviders.email) {
    const divider = document.createElement("div");
    divider.textContent = "SECURE THIS PLAYER WITH EMAIL";
    divider.style.cssText = "text-align:center;color:#d8c28e;font-size:9px;letter-spacing:1.5px;margin:18px 0 10px;";
    const claimEmail = makeInput("Your email address", "email");
    const claimCode = makeInput("6-digit email code");
    claimCode.inputMode = "numeric";
    claimCode.maxLength = 6;
    claimCode.style.display = "none";
    const sendClaimCode = makeButton("SEND SECURE CODE", async () => {
      const cleanEmail = claimEmail.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setStatus("Enter a valid email address.", true);
        return;
      }
      try {
        setStatus("SENDING YOUR SECURE CODE...");
        const result = await client.emailOtp.sendVerificationOtp({ email: cleanEmail, type: "sign-in" });
        if (result.error) throw new Error(result.error.message || "The email code could not be sent.");
        claimCode.style.display = "block";
        verifyClaim.style.display = "block";
        setStatus("Check your email. Your existing player will be linked after verification.");
      } catch (error) { setStatus(error.message, true); }
    });
    const verifyClaim = makeButton("VERIFY & SECURE MY PLAYER", async () => {
      const otp = claimCode.value.trim();
      if (!/^\d{6}$/.test(otp)) { setStatus("Enter the 6-digit code.", true); return; }
      try {
        setStatus("LINKING YOUR EXISTING PLAYER TO YOUR EMAIL...");
        const result = await client.signIn.emailOtp({ email: claimEmail.value.trim().toLowerCase(), otp, name: profile?.username || user.name });
        if (result.error) throw new Error(result.error.message || "Your player could not be secured.");
        resetPlayerSessionCache();
        const current = await client.getSession();
        await showSignedIn(current.data?.user || result.data?.user);
      } catch (error) { setStatus(error.message, true); }
    }, true);
    verifyClaim.style.display = "none";
    panel.append(divider, claimEmail, sendClaimCode, claimCode, verifyClaim);
  }

  if (user.isAnonymous) {
    const recoverDivider = document.createElement("div");
    recoverDivider.textContent = "ALREADY HAVE A PLAYER ACCOUNT?";
    recoverDivider.style.cssText = "text-align:center;color:#d8c28e;font-size:9px;letter-spacing:1.5px;margin:18px 0 10px;";
    const recoverPlayer = makeButton("RECOVER MY EXISTING PLAYER WITH A PASSKEY", async () => {
      const confirmed = window.confirm(
        "You are about to recover an existing player account. Your current guest session and locally saved Mini-Me remain available if you cancel or the passkey prompt fails. If recovery succeeds, this browser switches to the recovered account. Continue?"
      );
      if (!confirmed) {
        setStatus("Recovery cancelled. Your current guest session and Mini-Me are unchanged.");
        return;
      }
      try {
        setStatus("FOLLOW THE PASSKEY PROMPT TO RECOVER YOUR EXISTING PLAYER...");
        const recoveredUser = await signInToExistingPlayer(client);
        resetPlayerSessionCache();
        await showSignedIn(recoveredUser);
        setStatus("WELCOME BACK. YOUR EXISTING PLAYER PROFILE HAS BEEN RESTORED.");
      } catch (error) {
        setStatus("Passkey recovery did not finish. Your current guest session and locally saved Mini-Me are still available. You can try again whenever you're ready. " + (error.message || ""), true);
      }
    }, true);
    const claimNote = document.createElement("div");
    claimNote.textContent = "Your current guest session stays active if you cancel or a passkey prompt fails. A successful recovery switches this browser to your existing account; your local Mini-Me remains saved on this device.";
    claimNote.style.cssText = "padding:12px;border:1px solid rgba(218,190,130,.25);border-radius:10px;color:#d8c28e;font-size:11px;line-height:1.6;margin-top:12px;";
    panel.append(recoverDivider, recoverPlayer, claimNote);
  }
  if (!profile) {
    const setupLabel = document.createElement("div");
    setupLabel.textContent = "CHOOSE YOUR CITY USERNAME";
    setupLabel.style.cssText = "color:#e4c47f;font-size:10px;letter-spacing:1.5px;margin:8px 0;";
    const username = makeInput("3–20 letters, numbers, or underscores", "text", "HERO");
    const saveProfile = makeButton("SAVE MY PLAYER PROFILE", async () => {
      const cleanName = username.value.trim();
      if (!/^[a-zA-Z0-9_]{3,20}$/.test(cleanName)) {
        setStatus("Choose a username with 3–20 letters, numbers, or underscores.", true);
        return;
      }
      try {
        await api("/api/player/profile", {
          method: "PUT",
          body: JSON.stringify({ username: cleanName, avatarImages: [], bio: "" })
        });
        const session = await client.getSession();
        await showSignedIn(session.data?.user || user);
      } catch (error) {
        setStatus(error.message, true);
      }
    }, true);
    panel.append(heading, identity, email, description, setupLabel, username, saveProfile, addPasskey, ...(user.isAnonymous ? [switchAccount] : []), ...linkButtons, signOut);
  } else {
    panel.append(heading, identity, email, description, passportButton, profileButton, phoneButton, editProfile, addPasskey, ...(user.isAnonymous ? [switchAccount] : []), ...linkButtons);
    if (!user.isAnonymous) panel.append(signOut);
  }
  setStatus("ACCOUNT CONNECTED");
}

function renderSignIn() {
  const panel = modal?.querySelector("[data-account-content]");
  if (!panel) return;
  panel.replaceChildren();

  const intro = document.createElement("p");
  intro.textContent = "Choose how you want to enter LAMBO CITY. Your player identity stays separate from HERO and private ALIVE Owner access.";
  intro.style.cssText = "font-size:12px;line-height:1.6;color:#c6c0b4;margin:0 0 16px;";
  panel.append(intro);

  const guestEntry = makeButton("CONTINUE AS GUEST", async () => {
    try {
      setStatus("STARTING YOUR PLAYER IDENTITY...");
      const guest = await ensurePlayerSession();
      await showSignedIn(guest.user);
      setStatus("YOUR PLAYER IS READY. YOU CAN PLAY WITHOUT CREATING AN ACCOUNT.");
    } catch (error) {
      setStatus(error.message || "Guest entry could not start. Please try again.", true);
    }
  }, true);
  guestEntry.style.marginBottom = "12px";
  panel.append(guestEntry);

  const providerButton = (provider, label) => makeButton(label, async () => {
    try {
      setStatus("CONNECTING SECURELY...");
      const client = await getAuthClient();
      const result = await client.signIn.social({
        provider,
        callbackURL: window.location.href
      });
      if (result?.error) throw new Error(result.error.message || "Sign-in could not be started.");
      setStatus("CONTINUE IN THE SECURE SIGN-IN WINDOW...");
    } catch (error) {
      setStatus(error.message, true);
    }
  }, true);

  if (availableProviders.google) panel.append(providerButton("google", "CONTINUE WITH GOOGLE"));
  if (availableProviders.apple) panel.append(providerButton("apple", "CONTINUE WITH APPLE"));

  if (!availableProviders.google && !availableProviders.apple) {
    const waiting = document.createElement("div");
    waiting.textContent = "Email and social sign-in are not enabled in this Preview. Continue as a guest, then add a passkey to secure and recover the same player identity on supported devices.";
    waiting.style.cssText = "padding:14px;border:1px solid rgba(218,190,130,.25);border-radius:10px;color:#d8c28e;font-size:12px;line-height:1.6;";
    panel.append(waiting);
  }

  if (availableProviders.email) {
    const divider = document.createElement("div");
    divider.textContent = "OR USE EMAIL";
    divider.style.cssText = "text-align:center;color:#8e887e;font-size:9px;letter-spacing:1.5px;margin:18px 0 10px;";
    const email = makeInput("Your email address", "email");
    const code = makeInput("6-digit email code");
    code.inputMode = "numeric";
    code.maxLength = 6;
    code.style.display = "none";
    const sendCode = makeButton("SEND EMAIL CODE", async () => {
      const cleanEmail = email.value.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        setStatus("Enter a valid email address.", true);
        return;
      }
      try {
        setStatus("SENDING YOUR SECURE CODE...");
        const client = await getAuthClient();
        const result = await client.emailOtp.sendVerificationOtp({ email: cleanEmail, type: "sign-in" });
        if (result.error) throw new Error(result.error.message || "The email code could not be sent.");
        code.style.display = "block";
        verifyCode.style.display = "block";
        setStatus("Check your email. The code expires in five minutes.");
      } catch (error) {
        setStatus(error.message, true);
      }
    });
    const verifyCode = makeButton("VERIFY EMAIL & SIGN IN", async () => {
      const otp = code.value.trim();
      if (!/^\d{6}$/.test(otp)) {
        setStatus("Enter the 6-digit code from your email.", true);
        return;
      }
      try {
        setStatus("VERIFYING YOUR EMAIL...");
        const client = await getAuthClient();
        const result = await client.signIn.emailOtp({ email: email.value.trim().toLowerCase(), otp });
        if (result.error) throw new Error(result.error.message || "Email verification failed.");
        resetPlayerSessionCache();
        const session = await client.getSession();
        await showSignedIn(session.data?.user || result.data?.user);
      } catch (error) {
        setStatus(error.message, true);
      }
    }, true);
    verifyCode.style.display = "none";
    panel.append(divider, email, sendCode, code, verifyCode);
  }

  const divider = document.createElement("div");
  divider.textContent = "ALREADY HAVE AN ACCOUNT?";
  divider.style.cssText = "text-align:center;color:#8e887e;font-size:9px;letter-spacing:1.5px;margin:18px 0 10px;";
  const passkeySignIn = makeButton("SIGN IN WITH PASSKEY", async () => {
    try {
      setStatus("FOLLOW THE PASSKEY PROMPT ON YOUR DEVICE...");
      const client = await getAuthClient();
      const recoveredUser = await signInToExistingPlayer(client);
      resetPlayerSessionCache();
      await showSignedIn(recoveredUser);
    } catch (error) {
      setStatus(error.message, true);
    }
  });
  panel.append(divider, passkeySignIn);
}
function openModal() {
  if (modal) return;
  modal = document.createElement("div");
  modal.id = "lambo-player-account-modal";
  modal.style.cssText = "position:fixed;inset:0;z-index:10000;background:rgba(3,2,8,.82);display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box;font-family:Arial,sans-serif;backdrop-filter:blur(8px);";
  const card = document.createElement("div");
  card.style.cssText = "width:min(420px,100%);max-height:90vh;overflow:auto;background:linear-gradient(160deg,#171020,#08060d);border:1px solid rgba(218,190,130,.55);border-radius:20px;padding:22px;box-shadow:0 20px 80px rgba(0,0,0,.6);box-sizing:border-box;";
  const header = document.createElement("div");
  header.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;";
  const brand = document.createElement("div");
  brand.innerHTML = '<div style="color:#e4c47f;font-size:10px;letter-spacing:3px">LAMBO CITY RECORDS</div><div style="color:#fff;font-size:20px;font-weight:700;margin-top:5px">PLAYER ACCOUNT</div>';
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "✕";
  close.style.cssText = "border:0;background:transparent;color:#bfb7aa;font-size:22px;padding:6px;cursor:pointer;";
  close.addEventListener("click", closeModal);
  header.append(brand, close);
  const content = document.createElement("div");
  content.dataset.accountContent = "true";
  statusNode = document.createElement("div");
  statusNode.style.cssText = "min-height:18px;margin-top:16px;font-size:11px;line-height:1.5;color:#d8c28e;";
  card.append(header, content, statusNode);
  modal.appendChild(card);
  modal.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });
  document.body.appendChild(modal);

  fetch("/api/player/providers", { credentials: "same-origin", cache: "no-store" })
    .then(response => response.ok ? response.json() : {})
    .then(providers => { availableProviders = { google: !!providers.google, apple: !!providers.apple, email: !!providers.email }; return getAuthClient(); })
    .then(async client => {
      const result = await client.getSession();
      if (result.data?.user) return result.data.user;
      const guest = await ensurePlayerSession();
      return guest.user;
    })
    .then(user => showSignedIn(user))
    .catch(() => renderSignIn());
}

export default {
  init() {
    if (playerAccountModuleInitialized) return;
    playerAccountModuleInitialized = true;
    window.addEventListener("lc-open-player-account", openModal);
    window.addEventListener("keydown", event => {
      if (event.key === "Escape") closeModal();
    });
    ensurePlayerSession().catch(error => {
      console.warn("[LAMBO CITY] Guest player identity could not be initialized yet:", error?.message || "unknown error");
    });
  }
};
