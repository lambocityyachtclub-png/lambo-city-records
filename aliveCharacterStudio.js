import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import { createCompanionAvatar } from "./alive/identity/companionAvatarVisual.js";
import { loadGuestIdentity, saveGuestCompanion } from "./alive/identity/guestIdentity.js";

const GOLD="#d9bd7a", IVORY="#f4eddf";
const OPTIONS={
  characterForm:[["digital-human","Digital human"],["stylized","Stylized"]],
  skinTone:[["porcelain","Porcelain"],["light","Light"],["medium","Medium"],["tan","Tan"],["deep","Deep"]],
  hairStyle:[["short","Short"],["curly","Curly"],["long","Long"],["braids","Braids"],["buzz","Buzz"],["none","None"]],
  hairColor:[["black","Black"],["brown","Brown"],["blonde","Blonde"],["auburn","Auburn"],["silver","Silver"]],
  eyeColor:[["brown","Brown"],["blue","Blue"],["green","Green"],["hazel","Hazel"],["gray","Gray"]],
  outfit:[["streetwear","Streetwear"],["classic","Classic"],["minimal","Minimal"],["creative","Creative"]],
  accentColor:[["gold","Gold"],["blue","Blue"],["violet","Violet"],["silver","Silver"]]
};
let overlay=null, renderer=null, frame=0, resizeObserver=null, avatar=null, scene=null, camera=null, root=null, draft=null, dragging=false, lastX=0, savedCompanion=null;

function el(tag,text,styles={}){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;Object.assign(n.style,styles);return n;}
function close(){
  if(frame)cancelAnimationFrame(frame);frame=0;
  resizeObserver?.disconnect();resizeObserver=null;
  if(renderer){renderer.dispose();renderer.domElement.remove();renderer=null;}
  avatar?.restoreOriginals?.();avatar=null;
  overlay?.remove();overlay=null;
  window.removeEventListener("keydown",onKey,true);
}
function onKey(event){if(event.key==="Escape"&&overlay)close();}
function makeSelect(parent,label,key,value){
  const wrap=el("label",undefined,{display:"block",minWidth:"0",color:"#d8d0c2",font:"700 9px Arial,sans-serif",letterSpacing:"1px"});
  wrap.append(el("span",label,{display:"block",marginBottom:"6px"}));
  const select=el("select",undefined,{width:"100%",minHeight:"42px",boxSizing:"border-box",padding:"9px",border:"1px solid rgba(217,189,122,.32)",borderRadius:"8px",background:"#101711",color:IVORY,font:"12px Arial,sans-serif"});
  for(const [v,t] of OPTIONS[key]){const option=el("option",t);option.value=v;option.selected=v===value;select.append(option);}
  wrap.append(select);parent.append(wrap);return select;
}
function renderAvatar(){
  if(!avatar||!draft)return;
  avatar.apply(draft);
}
function buildThree(canvas,stage){
  scene=new THREE.Scene();scene.background=new THREE.Color(0x101812);
  camera=new THREE.PerspectiveCamera(32,1,.1,100);camera.position.set(0,1.9,8.8);camera.lookAt(0,1.7,0);
  renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"low-power"});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));
  renderer.setSize(stage.clientWidth,stage.clientHeight,false);
  renderer.shadowMap.enabled=false;
  scene.add(new THREE.HemisphereLight(0xfff0d0,0x26352c,2.1));
  const key=new THREE.DirectionalLight(0xffe2ad,2.2);key.position.set(4,6,5);scene.add(key);
  const fill=new THREE.DirectionalLight(0x8ca9d1,.75);fill.position.set(-4,3,-3);scene.add(fill);
  const floor=new THREE.Mesh(new THREE.CircleGeometry(3.5,48),new THREE.MeshStandardMaterial({color:0x1d2b23,roughness:.82,metalness:.12}));
  floor.rotation.x=-Math.PI/2;floor.position.y=-.06;scene.add(floor);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.55,.012,6,80),new THREE.MeshStandardMaterial({color:0xd9bd7a,metalness:.7,roughness:.3}));
  ring.rotation.x=Math.PI/2;ring.position.y=.01;scene.add(ring);
  root=new THREE.Group();scene.add(root);
  avatar=createCompanionAvatar(THREE,root,{},draft);
  const resize=()=>{if(!renderer||!stage.clientWidth||!stage.clientHeight)return;const w=stage.clientWidth,h=stage.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false);};
  resizeObserver=new ResizeObserver(resize);resizeObserver.observe(stage);resize();
  const draw=()=>{if(!renderer)return;frame=requestAnimationFrame(draw);if(!dragging)root.rotation.y+=.0035;renderer.render(scene,camera);};
  draw();
  canvas.addEventListener("pointerdown",event=>{dragging=true;lastX=event.clientX;canvas.setPointerCapture?.(event.pointerId);});
  canvas.addEventListener("pointermove",event=>{if(!dragging)return;root.rotation.y+=(event.clientX-lastX)*.012;lastX=event.clientX;});
  const release=()=>{dragging=false;};canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);canvas.addEventListener("lostpointercapture",release);
}
async function save(){
  const status=document.getElementById("alive-studio-status");
  const saveButton=document.getElementById("alive-studio-save");
  saveButton.disabled=true;status.textContent="Saving your character...";
  try{
    const identity=saveGuestCompanion(draft);
    window.__lamboCityApplyCompanionAppearance?.(identity.companion);
    const response=await fetch("/api/alive/identity",{method:"PUT",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:JSON.stringify({identityId:identity.guestId,displayName:identity.companion.displayName,characterForm:identity.companion.characterForm,appearanceProfile:identity.companion.appearanceProfile,personality:identity.companion.personality})});
    if(response.ok){window.__aliveAccountConnected=true;window.__aliveCloudSyncStatus="Your ALIVE character is backed up to your LAMBO CITY account.";status.textContent="SAVED · Your character is updated in LAMBO CITY and backed up to your account.";}
    else if(response.status===401){window.__aliveAccountConnected=false;status.textContent="SAVED ON THIS DEVICE · Connect your Player Account later to sync across devices.";}
    else {const result=await response.json().catch(()=>({}));status.textContent="Saved on this device. Cloud backup needs another try: "+(result.error||"connection unavailable");}
    window.dispatchEvent(new CustomEvent("lc-alive-companion-saved",{detail:identity.companion}));
  }catch(error){status.textContent=error.message||"Your character could not be saved.";}
  finally{saveButton.disabled=false;}
}
export function openAliveCharacterStudio(){
  close();
  const existing=loadGuestIdentity()?.companion||{};
  const appearance=existing.appearanceProfile||{};
  draft={displayName:existing.displayName||window.__lamboCityPlayerIdentity?.username||"My Character",characterForm:existing.characterForm||"digital-human",appearanceProfile:{skinTone:appearance.skinTone||"medium",hairStyle:appearance.hairStyle||"short",hairColor:appearance.hairColor||"black",eyeColor:appearance.eyeColor||"brown",outfit:appearance.outfit||"streetwear",accentColor:appearance.accentColor||"gold"},personality:existing.personality||{summary:"",traits:[]}};
  overlay=el("div",undefined,{position:"fixed",inset:"0",zIndex:"14000",display:"flex",alignItems:"center",justifyContent:"center",padding:"12px",boxSizing:"border-box",background:"rgba(2,6,4,.92)",backdropFilter:"blur(10px)",fontFamily:"Arial,sans-serif"});
  overlay.setAttribute("role","dialog");overlay.setAttribute("aria-modal","true");overlay.setAttribute("aria-label","ALIVE 360 Character Studio");
  const panel=el("section",undefined,{width:"min(920px,100%)",maxHeight:"96vh",overflow:"auto",padding:"clamp(14px,3vw,24px)",boxSizing:"border-box",border:"1px solid rgba(217,189,122,.55)",borderRadius:"18px",background:"linear-gradient(145deg,#19251d,#080e0b 78%)",boxShadow:"0 24px 90px #000",color:IVORY});
  const header=el("header",undefined,{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"10px"});
  header.append(el("div","LAMBO CITY  /  ALIVE",{color:GOLD,font:"700 10px Arial,sans-serif",letterSpacing:"2.5px"}));
  const closeButton=el("button","CLOSE",{minHeight:"40px",padding:"8px 14px",border:"1px solid rgba(217,189,122,.4)",borderRadius:"8px",background:"#111813",color:IVORY,font:"700 10px Arial,sans-serif",cursor:"pointer"});closeButton.onclick=close;header.append(closeButton);
  const title=el("h2","YOUR CHARACTER · 360°",{margin:"17px 0 5px",font:"700 clamp(19px,4vw,27px) Arial,sans-serif",letterSpacing:"1px"});
  const subtitle=el("p","Drag to turn your character all the way around. Try a new look and watch it update live.",{margin:"0 0 15px",color:"#c6c0b4",font:"12px/1.55 Arial,sans-serif"});
  const layout=el("div",undefined,{display:"grid",gridTemplateColumns:"minmax(0,1.1fr) minmax(250px,.9fr)",gap:"15px",alignItems:"start"});
  const stage=el("div",undefined,{position:"relative",height:"min(54vh,470px)",minHeight:"280px",overflow:"hidden",border:"1px solid rgba(217,189,122,.32)",borderRadius:"14px",background:"radial-gradient(ellipse at 50% 32%,#344738,#101812 72%)",touchAction:"pan-y"});
  const canvas=el("canvas",undefined,{display:"block",width:"100%",height:"100%",touchAction:"none"});stage.append(canvas);
  const hint=el("div","DRAG TO ROTATE  ·  360°",{position:"absolute",left:"10px",bottom:"10px",padding:"7px 9px",borderRadius:"6px",background:"rgba(0,0,0,.55)",color:GOLD,font:"700 8px Arial,sans-serif",letterSpacing:"1px",pointerEvents:"none"});stage.append(hint);
  const controls=el("div",undefined,{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:"10px"});
  const nameWrap=el("label","CHARACTER NAME",{display:"block",gridColumn:"1 / -1",color:"#d8d0c2",font:"700 9px Arial,sans-serif",letterSpacing:"1px"});
  const name=el("input");name.value=draft.displayName;name.maxLength=40;name.style.cssText="display:block;width:100%;box-sizing:border-box;min-height:42px;margin-top:6px;padding:9px;border:1px solid rgba(217,189,122,.32);border-radius:8px;background:#101711;color:#f4eddf;font:13px Arial,sans-serif";name.addEventListener("input",()=>draft.displayName=name.value.slice(0,40));nameWrap.append(name);controls.append(nameWrap);
  const selectors=[
    ["FORM","characterForm"],["SKIN TONE","skinTone"],["HAIR STYLE","hairStyle"],["HAIR COLOR","hairColor"],["EYE COLOR","eyeColor"],["CLOTHING STYLE","outfit"],["ACCENT","accentColor"]
  ];
  for(const [label,key] of selectors){const select=makeSelect(controls,label,key,draft[key]||draft.appearanceProfile[key]||"");select.addEventListener("change",()=>{if(key==="characterForm")draft.characterForm=select.value;else draft.appearanceProfile[key]=select.value;renderAvatar();status.textContent="Preview updated · Save to keep this look.";});}
  const status=el("p","Preview ready · Your saved look is not changed until you press SAVE LOOK.",{gridColumn:"1 / -1",margin:"2px 0",color:"#d5c28e",font:"11px/1.5 Arial,sans-serif"});status.id="alive-studio-status";status.setAttribute("role","status");status.setAttribute("aria-live","polite");controls.append(status);
  const saveButton=el("button","SAVE LOOK",{gridColumn:"1 / -1",minHeight:"46px",border:"1px solid #e2c987",borderRadius:"999px",background:"linear-gradient(135deg,#ead39a,#c9a55e)",color:"#17130b",font:"700 10px Arial,sans-serif",letterSpacing:"1.3px",cursor:"pointer"});saveButton.id="alive-studio-save";saveButton.onclick=save;controls.append(saveButton);
  const reset=el("button","RESET TO SAVED LOOK",{gridColumn:"1 / -1",minHeight:"40px",border:"1px solid rgba(217,189,122,.35)",borderRadius:"999px",background:"rgba(255,255,255,.04)",color:IVORY,font:"700 9px Arial,sans-serif",letterSpacing:"1px",cursor:"pointer"});
  reset.onclick=()=>{const restored=loadGuestIdentity()?.companion;if(restored){draft={...restored,appearanceProfile:{...restored.appearanceProfile}};close();openAliveCharacterStudio();}};controls.append(reset);
  layout.append(stage,controls);panel.append(header,title,subtitle,layout);
  overlay.append(panel);overlay.addEventListener("click",event=>{if(event.target===overlay)close();});document.body.append(overlay);
  window.addEventListener("keydown",onKey,true);
  try{buildThree(canvas,stage);}catch(error){status.textContent="3D character preview could not start: "+(error.message||"graphics unavailable");}
  return {close};
}
export default {open:openAliveCharacterStudio,close};
