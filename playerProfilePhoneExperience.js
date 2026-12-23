const GOLD = "#d9bd7a";
const IVORY = "#f4eddf";
const GREEN = "#173b2c";
let overlay = null;
let currentProfile = null;

function node(tag, text, styles = {}) {
  const el = document.createElement(tag);
  if (text !== undefined && text !== null) el.textContent = text;
  Object.assign(el.style, styles);
  return el;
}
function button(label, action, primary = false) {
  const el = node("button", label, {
    minHeight:"42px",padding:"10px 13px",borderRadius:"9px",
    border:"1px solid "+(primary?"rgba(217,189,122,.8)":"rgba(255,255,255,.18)"),
    background:primary?"linear-gradient(135deg,#a27e3c,#e2c987)":"rgba(255,255,255,.06)",
    color:primary?"#15110a":IVORY,font:"700 10px Arial,sans-serif",
    letterSpacing:"1px",cursor:"pointer",touchAction:"manipulation"
  });
  el.type="button"; el.addEventListener("click",action); return el;
}
function close() { overlay?.remove(); overlay=null; }
function shell(title) {
  close();
  overlay=node("div",undefined,{position:"fixed",inset:"0",zIndex:"10030",background:"rgba(2,5,5,.82)",backdropFilter:"blur(9px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"14px",boxSizing:"border-box",fontFamily:"Arial,sans-serif"});
  const card=node("section",undefined,{width:"min(520px,100%)",maxHeight:"92vh",overflow:"auto",boxSizing:"border-box",padding:"19px",borderRadius:"20px",border:"1px solid rgba(217,189,122,.5)",background:"linear-gradient(155deg,#17251e,#090d0b 70%)",boxShadow:"0 24px 90px #000"});
  const head=node("header",undefined,{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px",marginBottom:"16px"});
  head.append(node("div",title,{color:GOLD,font:"700 11px Arial,sans-serif",letterSpacing:"2px"}),button("CLOSE",close));
  card.append(head); overlay.append(card); overlay.addEventListener("click",e=>{if(e.target===overlay)close();});
  document.body.append(overlay); return card;
}
function previewNote(text) {
  return node("p",text,{color:"#b8b5aa",font:"11px/1.6 Arial,sans-serif",margin:"14px 0 0",padding:"10px",border:"1px solid rgba(217,189,122,.2)",borderRadius:"8px"});
}
function profileCard(profile = {}) {
  const card=shell("LAMBO CITY  /  PLAYER PROFILE");
  const name=profile.username||profile.displayName||"LAMBO CITY PLAYER";
  const bio=profile.bio||"This player is building their story in LAMBO CITY.";
  const top=node("div",undefined,{display:"flex",gap:"14px",alignItems:"center",padding:"15px",borderRadius:"13px",background:"rgba(255,255,255,.045)",border:"1px solid rgba(217,189,122,.2)"});
  const avatar=node("div",profile.avatarImages?.[0]?"":"LC",{width:"70px",height:"70px",flex:"0 0 70px",borderRadius:"50%",display:"grid",placeItems:"center",background:GREEN,border:"2px solid "+GOLD,color:GOLD,font:"700 20px Georgia,serif",overflow:"hidden"});
  if(typeof profile.avatarImages?.[0] === "string" && /^https:\/\//i.test(profile.avatarImages[0])) { avatar.textContent=""; avatar.style.backgroundImage="url("+profile.avatarImages[0].replace(/[\\"()]/g,"")+ ")";avatar.style.backgroundSize="cover";avatar.style.backgroundPosition="center"; }
  const meta=node("div");
  meta.append(node("div",name,{color:IVORY,font:"700 20px Arial,sans-serif",overflowWrap:"anywhere"}),node("div","LAMBO CITY PLAYER",{color:GOLD,font:"9px Arial,sans-serif",letterSpacing:"1.5px",marginTop:"5px"}));
  top.append(avatar,meta);
  const bioBox=node("p",bio,{color:"#d4d0c6",font:"12px/1.65 Arial,sans-serif",margin:"15px 2px"});
  const passport=node("div",undefined,{padding:"13px",borderRadius:"12px",background:"repeating-linear-gradient(135deg,#153b2b,#153b2b 8px,#1b4734 8px,#1b4734 10px)",border:"1px solid rgba(217,189,122,.55)"});
  passport.append(node("div","LAMBO CITY",{color:GOLD,font:"700 9px Arial,sans-serif",letterSpacing:"2px"}),node("div","PLAYER PASSPORT",{color:IVORY,font:"600 19px Georgia,serif",marginTop:"7px"}),node("div","PLAYER PROFILE  •  PASSPORT IDENTITY",{color:"#e4d8bd",font:"9px Arial,sans-serif",letterSpacing:"1px",marginTop:"6px"}),node("div","Passport identity is displayed with this player profile. Membership and boarding-pass status are shown only when verified.",{color:"#d8d1c3",font:"10px/1.5 Arial,sans-serif",marginTop:"10px"}));
  const actions=node("div",undefined,{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"9px",marginTop:"14px"});
  let following=false, friend=false;
  const follow=button("FOLLOW",()=>{following=!following;follow.textContent=following?"FOLLOWING (PREVIEW)":"FOLLOW";note.textContent="Preview only — this action is not saved or sent to another player.";});
  const add=button("ADD FRIEND",()=>{friend=!friend;add.textContent=friend?"REQUESTED (PREVIEW)":"ADD FRIEND";},true);
  actions.append(follow,add);
  const note=previewNote("Follow and friend-request controls are visual interaction previews; connected social services are not active.");
  card.append(top,bioBox,passport);
  if(!profile.isSelf) card.append(actions);
  card.append(note);
  return card;
}
function phone(profile = {}) {
  const card=shell("LAMBO CITY PHONE");
  card.style.background="linear-gradient(160deg,#14241b,#080b09)";
  const device=node("div",undefined,{maxWidth:"360px",margin:"0 auto",padding:"13px",borderRadius:"25px",border:"2px solid #a98c50",background:"#101813",boxShadow:"inset 0 0 0 3px rgba(255,255,255,.04)"});
  const status=node("div","LAMBO CITY  •  CONNECTED",{color:GOLD,font:"700 9px Arial,sans-serif",letterSpacing:"1.5px",textAlign:"center",padding:"5px"});
  const screen=node("div",undefined,{minHeight:"360px",padding:"14px",borderRadius:"15px",background:"linear-gradient(160deg,#203a2b,#101b15)",border:"1px solid rgba(217,189,122,.35)"});
  const welcome=node("div","GOOD DAY, "+(profile.username||profile.displayName||"PLAYER"),{color:IVORY,font:"700 16px Arial,sans-serif",marginBottom:"8px"});
  const time=node("div","YOUR CITY IN YOUR POCKET",{color:GOLD,font:"9px Arial,sans-serif",letterSpacing:"1.5px",marginBottom:"18px"});
  const apps=node("div",undefined,{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"9px"});
  const info=[
    ["ALIVE","Your character · 360° view · wardrobe studio"],
    ["MY PROFILE","Player identity and bio"],
    ["MY PASSPORT","Your universal LAMBO CITY player identity"],
    ["CITY CONTACTS","Friends and followed players"],
    ["MESSAGES","Player-to-player conversations"],
    ["CITY MAP","Places and experiences"],
    ["H.E.R.O LEARN","Digital ownership education"]
  ];
  for(const [label,desc] of info){
    const tile=node("button",undefined,{textAlign:"left",minHeight:"83px",padding:"11px",borderRadius:"11px",border:"1px solid rgba(217,189,122,.3)",background:"rgba(0,0,0,.2)",color:IVORY,cursor:"pointer"});
    tile.type="button";tile.append(node("div",label,{font:"700 9px Arial,sans-serif",letterSpacing:"1px",color:GOLD}),node("div",desc,{font:"10px/1.4 Arial,sans-serif",marginTop:"8px",color:"#d1d5ca"}));
    tile.addEventListener("click",async()=>{if(label==="ALIVE"){close();try{const studio=await import("./aliveCharacterStudio.js");studio.openAliveCharacterStudio();}catch(error){const p=shell("ALIVE CHARACTER STUDIO");p.append(previewNote(error.message||"The ALIVE character studio could not be opened."));}}else if(label==="MY PROFILE")profileCard(profile);else if(label==="MY PASSPORT"){close();try{const module=await import("./yachtClubPassportExperience.js");module.openYachtClubPassport({displayName:profile.username||profile.displayName||"LAMBO CITY PLAYER",avatarImage:profile.avatarImages?.[0]||"",isSecured:profile.isSecured===true});}catch(error){const p=shell("PLAYER PASSPORT");p.append(previewNote(error.message||"Your player passport could not be opened."));}}else{const p=shell(label);p.append(node("div",desc,{color:IVORY,font:"14px Arial,sans-serif"}),previewNote("This phone app is a creative Preview foundation. Contacts, messages, map data, and learning content are not connected yet."));}});
    apps.append(tile);
  }
  screen.append(welcome,time,apps);
  device.append(status,screen,node("div","●",{textAlign:"center",color:GOLD,fontSize:"11px",paddingTop:"8px"}));
  card.append(device,previewNote("Phone concept preview. No messages, contacts, location, or player data are transmitted."));
}
export function openPlayerProfile(profile = {}) { currentProfile=profile; profileCard(currentProfile); }
export function openLamboPhone(profile = {}) {
  const identity = window.__lamboCityPlayerIdentity || {};
  currentProfile = {
    username: identity.username || profile.username || profile.displayName || "LAMBO CITY PLAYER",
    bio: profile.bio || identity.profile?.bio || "",
    avatarImages: profile.avatarImages || identity.profile?.avatarImages || [],
    isSecured: identity.isSecured === true,
    isSelf: true,
    ...profile
  };
  phone(currentProfile);
}
export default { init() {
  window.addEventListener("lc-open-character-profile",event=>openPlayerProfile(event.detail||{}));
  window.addEventListener("lc-open-lambo-phone",event=>openLamboPhone(event.detail||{}));
  window.addEventListener("keydown",event=>{if(event.key==="Escape")close();});
}};
