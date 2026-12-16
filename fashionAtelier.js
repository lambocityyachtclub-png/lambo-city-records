import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

const ROOT = "lamboCityCreatorEstateFashionAtelier";
const ESTATE = { x: -16, z: -5 };
const STORE = "lambo-city-fashion-atelier-designs-v1";
const COLORS = [0x173c39,0x172b43,0xeee6d7,0x6d3d35,0x35283f,0x202326,0xc28b4b];
const TRIMS = [0xc6a45b,0xd8d1c3,0x22272b,0x5a8a7c];

function mat(color, roughness=0.58, metalness=0.04, extra={}) {
  return new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
}
function addBox(parent,name,size,a,b,rotation) {
  const position = Array.isArray(a) ? a : b;
  const material = Array.isArray(a) ? b : a;
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size),material);
  mesh.name=name; mesh.position.set(...position);
  if(rotation) mesh.rotation.set(...rotation);
  mesh.castShadow=false; mesh.receiveShadow=true; parent.add(mesh); return mesh;
}
function addCylinder(parent,name,rt,rb,height,position,material,segments=12) {
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,height,segments),material);
  mesh.name=name; mesh.position.set(...position); mesh.castShadow=false; parent.add(mesh); return mesh;
}
function weave(kind) {
  const canvas=document.createElement("canvas"); canvas.width=canvas.height=128;
  const c=canvas.getContext("2d"); c.fillStyle="#ffffff"; c.fillRect(0,0,128,128);
  if(kind==="tweed") {
    for(let i=0;i<800;i++){c.fillStyle=i%2?"rgba(35,31,25,.11)":"rgba(255,255,255,.24)";c.fillRect((i*37)%128,(i*61)%128,2,1);}
  } else if(kind==="denim") {
    c.strokeStyle="rgba(30,45,60,.14)"; c.lineWidth=2;
    for(let i=-128;i<256;i+=7){c.beginPath();c.moveTo(i,0);c.lineTo(i+128,128);c.stroke();}
  } else if(kind==="canvas") {
    c.strokeStyle="rgba(60,55,45,.10)"; c.lineWidth=1;
    for(let i=0;i<=128;i+=6){c.beginPath();c.moveTo(i,0);c.lineTo(i,128);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(128,i);c.stroke();}
  } else {
    const g=c.createLinearGradient(0,0,128,128);g.addColorStop(0,"rgba(255,255,255,.3)");g.addColorStop(.5,"rgba(255,255,255,.02)");g.addColorStop(1,"rgba(80,70,60,.12)");c.fillStyle=g;c.fillRect(0,0,128,128);
  }
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1.4,1.4);t.anisotropy=4;return t;
}
function mannequin(parent,name,x,z,garment,trim,featured=false) {
  const g=new THREE.Group();g.name=name;g.position.set(x,.34,z);parent.add(g);
  const body=mat(0xb9aa96,.72),dark=mat(0x17191b,.3,.65);
  addCylinder(g,name+" plinth",.58,.62,.12,[0,.06,0],dark,24);
  addCylinder(g,name+" stem",.045,.045,.82,[0,.52,0],trim,10);
  addCylinder(g,name+" waist",.23,.29,.46,[0,1.36,0],garment,12);
  addBox(g,name+" jacket",[.78,.92,.34],[0,2.08,0],garment);
  addBox(g,name+" lapel left",[.16,.52,.035],[-.13,2.17,.19],trim,[0,0,-.22]);
  addBox(g,name+" lapel right",[.16,.52,.035],[.13,2.17,.19],trim,[0,0,.22]);
  addBox(g,name+" sleeve left",[.2,.76,.22],[-.49,2.02,0],garment);
  addBox(g,name+" sleeve right",[.2,.76,.22],[.49,2.02,0],garment);
  addBox(g,name+" trouser left",[.25,.84,.25],[-.17,.75,0],body);
  addBox(g,name+" trouser right",[.25,.84,.25],[.17,.75,0],body);
  addCylinder(g,name+" neck",.11,.12,.2,[0,2.67,0],body,10);
  const head=new THREE.Mesh(new THREE.SphereGeometry(.24,12,10),body);head.name=name+" head";head.position.set(0,2.98,0);g.add(head);
  if(featured){const halo=new THREE.Mesh(new THREE.TorusGeometry(.68,.025,6,32),mat(0xc6a45b,.25,.7,{emissive:0x8a642d,emissiveIntensity:.35}));halo.rotation.x=Math.PI/2;halo.position.y=3.38;g.add(halo);}
  return g;
}
function buildRoom(root,state) {
  const walnut=mat(0x34251d,.72),dark=mat(0x171a1c,.36,.48),brass=mat(0xc6a45b,.28,.78);
  const pearl=mat(0xe5ddcf,.42),stone=mat(0xaaa49a,.28,.08);
  const glass=mat(0xc9d9d7,.16,.12,{transparent:true,opacity:.34});
  const glow=mat(0xc6a45b,.32,.18,{emissive:0x9c6f2c,emissiveIntensity:.7});

  addBox(root,"atelier marble floor",[8.45,.12,6.45],[0,.31,0],stone);
  addBox(root,"atelier pearl floor runner",[1.55,.025,5.9],[0,.385,0],pearl);
  for(let i=-3;i<=3;i++)addBox(root,"floor brass seam "+i,[.018,.012,5.95],[i*1.12,.402,0],brass);
  for(const side of [-1,1]){
    addBox(root,"walnut wall panel "+side,[.12,3.55,6.35],[side*4.12,2.24,0],walnut);
    for(let z=-2.45;z<=2.46;z+=1.22)addBox(root,"wall brass reveal "+side+" "+z,[.035,3.2,.025],[side*4.045,2.25,z],brass);
  }
  addBox(root,"atelier rear wall",[8.25,3.55,.12],[0,2.24,-3.12],walnut);
  addBox(root,"rear wall brass reveal",[7.7,.035,.025],[0,3.8,-3.045],brass);
  addBox(root,"ceiling floating panel",[7.7,.12,5.8],[0,4.28,0],dark);
  addBox(root,"ceiling warm reveal",[6.8,.035,.035],[0,4.19,0],glow);
  addBox(root,"ceiling pearl inset",[5.7,.025,.025],[0,4.16,0],pearl);

  // Entry opens onto the existing east-side estate walkway; no footprint or route moves.
  addBox(root,"atelier entrance north jamb",[.12,3.55,.12],[4.37,2.22,-1.04],brass);
  addBox(root,"atelier entrance south jamb",[.12,3.55,.12],[4.37,2.22,1.04],brass);
  addBox(root,"atelier entrance header",[.12,.18,2.2],[4.37,4.02,0],brass);
  addBox(root,"atelier entry glass north",[.06,3.2,.54],[4.34,1.94,-1.36],glass);
  addBox(root,"atelier entry glass south",[.06,3.2,.54],[4.34,1.94,1.36],glass);
  addBox(root,"atelier threshold",[.28,.08,2.0],[4.48,.42,0],brass);

  // Tailoring and cutting station.
  addBox(root,"cutting table walnut top",[2.8,.16,1.15],[-2.25,1.25,-.72],walnut);
  addBox(root,"cutting table pearl inset",[2.68,.035,1.04],[-2.25,1.35,-.72],pearl);
  for(const x of [-3.35,-1.15])addBox(root,"cutting table leg "+x,[.12,1,.12],[x,.82,-.72],dark);
  addBox(root,"sewing machine base",[.9,.16,.48],[-3.25,1.5,-2.15],dark);
  addBox(root,"sewing machine arm",[.68,.22,.18],[-3.12,1.68,-2.15],pearl);
  addCylinder(root,"sewing machine wheel",.18,.18,.08,[-2.7,1.67,-2.15],brass,16);
  addBox(root,"fabric library cabinet",[.72,2.1,4.2],[-3.88,1.55,.15],dark);
  for(let row=0;row<4;row++)addBox(root,"fabric shelf "+row,[.76,.08,3.85],[-3.42,.72+row*.48,.15],walnut);
  const swatches=[0x173c39,0xeee6d7,0x172b43,0x6d3d35,0x35283f,0x9a825e];
  swatches.forEach((color,i)=>{const roll=addCylinder(root,"fabric roll "+i,.13,.13,.72,[-3.45,.94+Math.floor(i/3)*.48,-1.25+(i%3)*1.12],mat(color,.82),10);roll.rotation.z=Math.PI/2;});

  addBox(root,"atelier review table",[2.25,.12,1.45],[1.6,1.08,-.1],pearl);
  addBox(root,"review table brass edge",[2.3,.035,1.5],[1.6,1.15,-.1],brass);
  for(const x of [.72,2.48])addBox(root,"review table pedestal "+x,[.14,.86,.14],[x,.62,-.1],dark);

  const garment=mat(state.color,.42,.08,{map:weave(state.fabric)});
  const trim=mat(state.trim,.28,.72);
  const active=mannequin(root,"atelier active design mannequin",1.55,1.75,garment,trim,true);
  mannequin(root,"atelier reference mannequin pearl",-.8,1.75,mat(0xeee6d7,.58),mat(0xc6a45b,.3,.65));
  mannequin(root,"atelier reference mannequin emerald",3,1.75,mat(0x173c39,.58),mat(0xd8d1c3,.3,.65));
  addBox(root,"collection rail",[.08,.08,3.1],[-4.02,3.35,.25],brass);
  for(let i=0;i<5;i++)addBox(root,"collection hanger "+i,[.045,.28,.045],[-3.93,3.12,-1+i*.62],pearl);
  const sculpture=new THREE.Mesh(new THREE.TorusGeometry(.62,.08,8,32),brass);sculpture.name="atelier original geometric sculpture";sculpture.position.set(0,3.2,-3.02);root.add(sculpture);
  return {garment,trim,active};
}
function readSaved(){try{const v=JSON.parse(localStorage.getItem(STORE)||"[]");return Array.isArray(v)?v.slice(0,12):[];}catch(_){return[];}}
function makePanel(state,apply) {
  if(typeof document==="undefined"||document.getElementById("lambo-city-fashion-atelier-ui"))return null;
  const panel=document.createElement("section");panel.id="lambo-city-fashion-atelier-ui";
  panel.setAttribute("aria-label","LAMBO CITY Fashion Atelier design controls");
  panel.innerHTML='<style>#lambo-city-fashion-atelier-ui{position:fixed;z-index:30;right:16px;top:16px;width:min(360px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;display:none;padding:16px;border:1px solid rgba(198,164,91,.72);border-radius:16px;background:rgba(16,19,21,.96);color:#f1eadc;font:14px/1.4 Arial,sans-serif;box-shadow:0 18px 48px rgba(0,0,0,.42);backdrop-filter:blur(12px)}#lambo-city-fashion-atelier-ui h2{font-size:17px;letter-spacing:1.5px;margin:0 0 4px;color:#e7d4a6}#lambo-city-fashion-atelier-ui p{margin:4px 0 12px;color:#c6c0b4;font-size:12px}#lambo-city-fashion-atelier-ui .g{border-top:1px solid rgba(255,255,255,.12);padding-top:10px;margin-top:10px}#lambo-city-fashion-atelier-ui .l{display:block;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#c6a45b;margin-bottom:7px}#lambo-city-fashion-atelier-ui button{min-height:38px;border:1px solid rgba(220,210,190,.28);border-radius:9px;background:#292b2c;color:#f4efe5;padding:8px 10px;margin:3px;font-size:12px;touch-action:manipulation}#lambo-city-fashion-atelier-ui button[aria-pressed=true]{border-color:#c6a45b;background:#4a3b25}#lambo-city-fashion-atelier-ui .sw{width:38px;height:38px;padding:0;border-radius:50%;border:2px solid rgba(255,255,255,.5)}#lambo-city-fashion-atelier-ui input{box-sizing:border-box;width:100%;min-height:40px;border-radius:8px;border:1px solid #76694f;background:#202326;color:white;padding:9px}#lambo-city-fashion-atelier-ui .primary{background:#b18a4d;color:#171717;border-color:#e1c58e;font-weight:bold}#lambo-city-fashion-atelier-ui .note{font-size:11px;color:#a9a396;margin-top:9px}@media(max-width:600px){#lambo-city-fashion-atelier-ui{right:8px;top:8px;width:min(340px,calc(100vw - 16px));max-height:56vh}}</style><button style="float:right" data-a="close">Close</button><h2>LAMBO CITY / FASHION ATELIER</h2><p>Create an original collection concept.</p><div class="g"><span class="l">Collection name</span><input id="atelier-name" maxlength="48" value="First Collection" aria-label="Collection name"></div><div class="g"><span class="l">Color direction</span><div id="atelier-colors"></div></div><div class="g"><span class="l">Fabric</span><div id="atelier-fabrics"><button data-a="fabric" data-v="satin" aria-pressed="true">Satin</button><button data-a="fabric" data-v="tweed" aria-pressed="false">Tweed</button><button data-a="fabric" data-v="denim" aria-pressed="false">Denim</button><button data-a="fabric" data-v="canvas" aria-pressed="false">Canvas</button></div></div><div class="g"><span class="l">Hardware / trim</span><div id="atelier-trims"></div></div><div class="g"><button class="primary" data-a="save">Save design</button><button data-a="copy">Copy design brief</button></div><div class="g"><span class="l">Saved designs</span><div id="atelier-saved"></div></div><div class="note" id="atelier-status" aria-live="polite">Drafts save only on this device. Account sync and sharing are not connected.</div>';
  document.body.appendChild(panel);
  function addSwatches(target,values,action){values.forEach((color,i)=>{const b=document.createElement("button");b.className="sw";b.style.background="#"+color.toString(16).padStart(6,"0");b.dataset.a=action;b.dataset.v=String(color);b.setAttribute("aria-label","Select "+action+" "+(i+1));b.setAttribute("aria-pressed",String(i===0));target.appendChild(b);});}
  addSwatches(panel.querySelector("#atelier-colors"),COLORS,"color");addSwatches(panel.querySelector("#atelier-trims"),TRIMS,"trim");
  const status=message=>{panel.querySelector("#atelier-status").textContent=message;};
  const renderSaved=()=>{const target=panel.querySelector("#atelier-saved");target.innerHTML="";const list=readSaved();if(!list.length){target.textContent="No saved designs yet.";return;}list.forEach((d,i)=>{const b=document.createElement("button");b.dataset.a="load";b.dataset.i=String(i);b.textContent=d.name||"Untitled collection";target.appendChild(b);});};
  panel.addEventListener("click",async event=>{
    const b=event.target.closest("button[data-a]");if(!b)return;const action=b.dataset.a;
    if(action==="close"){panel.style.display="none";return;}
    if(["color","trim","fabric"].includes(action)){
      state[action]=action==="fabric"?b.dataset.v:Number(b.dataset.v);
      panel.querySelectorAll('button[data-a="'+action+'"]').forEach(item=>item.setAttribute("aria-pressed",String(item===b)));
      apply(state);status("Preview updated on the atelier mannequin.");return;
    }
    if(action==="save"){
      state.name=panel.querySelector("#atelier-name").value.trim()||"Untitled collection";
      try{const list=readSaved();list.unshift({...state,savedAt:new Date().toISOString()});localStorage.setItem(STORE,JSON.stringify(list.slice(0,12)));renderSaved();status("Saved on this device. It is not synced to an account or cloud.");}
      catch(_){status("This browser blocked local saving. Copy the design brief to keep a record.");}return;
    }
    if(action==="load"){
      const d=readSaved()[Number(b.dataset.i)];if(!d)return;Object.assign(state,d);panel.querySelector("#atelier-name").value=d.name||"Untitled collection";
      panel.querySelectorAll('button[data-a="color"],button[data-a="trim"],button[data-a="fabric"]').forEach(item=>{const match=item.dataset.a==="color"?Number(item.dataset.v)===state.color:item.dataset.a==="trim"?Number(item.dataset.v)===state.trim:item.dataset.v===state.fabric;item.setAttribute("aria-pressed",String(match));});
      apply(state);status("Saved design reopened on this device.");return;
    }
    if(action==="copy"){
      const brief="LAMBO CITY Fashion Atelier — "+(panel.querySelector("#atelier-name").value||"Untitled")+"\nColor: #"+state.color.toString(16).padStart(6,"0")+"\nFabric: "+state.fabric+"\nTrim: #"+state.trim.toString(16).padStart(6,"0")+"\nOriginal concept; not a production-ready garment.";
      try{await navigator.clipboard.writeText(brief);status("Design brief copied.");}catch(_){status(brief);}
    }
  });
  renderSaved();return panel;
}
export default {
  init(scene) {
    if(!scene||scene.getObjectByName(ROOT))return;
    const root=new THREE.Group();root.name=ROOT;root.position.set(ESTATE.x,0,ESTATE.z);scene.add(root);
    const state={name:"First Collection",color:COLORS[0],fabric:"satin",trim:TRIMS[0]};
    const design=buildRoom(root,state);
    const panel=makePanel(state,next=>{
      design.garment.color.setHex(next.color);
      if (design.garment.map) design.garment.map.dispose();
      design.garment.map=weave(next.fabric);
      design.garment.needsUpdate=true;
      design.garment.roughness=next.fabric==="satin" ? 0.3 : next.fabric==="denim" ? 0.82 : 0.66;
      design.trim.color.setHex(next.trim);
      if(design.trim.emissive)design.trim.emissive.setHex(next.trim);
    });
    this.root=root;this.panel=panel;this.state=state;this.design=design;this.visible=false;
  },
  update(_delta,context) {
    if(!this.root||!this.panel)return;
    const player=context?.player;if(!player?.position)return;
    const dx=player.position.x-ESTATE.x,dz=player.position.z-ESTATE.z;
    const near=dx*dx+dz*dz<=12.5*12.5;
    if(near!==this.visible){this.visible=near;this.panel.style.display=near?"block":"none";}
  }
};
