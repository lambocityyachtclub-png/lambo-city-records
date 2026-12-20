import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import {HOLES,buildCourse,greenTerrainAt} from "./course.js";
import {buildPracticeFacility} from "./practice.js";
import {CLUBS,createBall,launchBall,updateBall,shotProfile} from "./physics.js";
import {loadGolferProfile,saveGolferProfile} from "./player-profile.js";
import {loadGolfProgress,saveGolfShot,saveCompletedRound,summarizeGolfProgress} from "./progress.js";
import {createGolfCart,updateGolfCart} from "./cart.js";

const mount=document.querySelector("#game-canvas"),loading=document.querySelector("#loading");
const ui={hole:document.querySelector("#hole-label"),par:document.querySelector("#par-label"),strokes:document.querySelector("#strokes"),toPar:document.querySelector("#to-par"),distance:document.querySelector("#distance"),wind:document.querySelector("#wind"),club:document.querySelector("#club"),shotMode:document.querySelector("#shot-mode"),aim:document.querySelector("#aim"),aimValue:document.querySelector("#aim-value"),power:document.querySelector("#power"),powerValue:document.querySelector("#power-value"),hit:document.querySelector("#hit"),reset:document.querySelector("#reset"),next:document.querySelector("#next-hole"),restart:document.querySelector("#restart-round"),message:document.querySelector("#message"),scorecard:document.querySelector("#scorecard"),roundTotal:document.querySelector("#round-total"),caddieClub:document.querySelector("#caddie-club"),caddieAdvice:document.querySelector("#caddie-advice"),caddieUse:document.querySelector("#caddie-use"),caddieContext:document.querySelector("#caddie-context"),bagSave:document.querySelector("#bag-save"),bagInputs:Object.fromEntries(["driver","wood","wood5","iron4","iron5","iron6","iron7","iron8","iron9","wedge","gapWedge","sandWedge","lobWedge"].map(key=>[key,document.querySelector("#bag-"+key)])),greenFront:document.querySelector("#green-front"),greenCenter:document.querySelector("#green-center"),greenBack:document.querySelector("#green-back"),targetLie:document.querySelector("#target-lie"),lastShot:document.querySelector("#last-shot"),playerName:document.querySelector("#player-name"),playerHandicap:document.querySelector("#player-handicap"),playerHandedness:document.querySelector("#player-handedness"),playerProfileSave:document.querySelector("#player-profile-save"),playerProfileStatus:document.querySelector("#player-profile-status"),progressStats:document.querySelector("#progress-stats"),progressRecent:document.querySelector("#progress-recent")};
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9dbdca);scene.fog=new THREE.Fog(0xa9c4cc,260,1080);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,1400);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf5f8,0x59634e,1.55));
const sun=new THREE.DirectionalLight(0xffe6c5,1.65);sun.position.set(-35,65,35);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const aimGeometry=new THREE.BufferGeometry();aimGeometry.setAttribute("position",new THREE.Float32BufferAttribute(new Float32Array(25*3),3));const aimGuide=new THREE.Line(aimGeometry,new THREE.LineBasicMaterial({color:0xd7b66b,transparent:true,opacity:.48,depthWrite:false}));aimGuide.renderOrder=3;scene.add(aimGuide);
let courseGroup=null,practiceGroup=buildPracticeFacility(scene),practiceMode=false,practiceStation="range",practiceTarget={x:-190,z:232},practiceTee={x:-190,z:382},practiceAttempts=0,practiceReturn=null,ball=createBall(scene),holeIndex=0,strokes=0,total=0,holeFinished=false,roundFinished=false,shotPending=false;
let shotStart=null,last=performance.now(),lastSafe={x:0,z:0,surface:'fairway'},hazardResolved=false,holeScores=Array(9).fill(null),wind={x:0,z:-1,speed:3,heading:'N',angle:0},currentShotHeading=0;
let golfProgress=loadGolfProgress();
const golfCart=createGolfCart(scene);let cartDriving=false;const cartInput={forward:false,reverse:false,left:false,right:false};
let audioContext=null,caddieSignature="";
const BAG_DEFAULTS={driver:245,wood:215,wood5:195,iron4:180,iron5:170,iron6:160,iron7:150,iron8:138,iron9:125,wedge:90,gapWedge:80,sandWedge:70,lobWedge:60};
let playerBag={...BAG_DEFAULTS};
try{const saved=JSON.parse(localStorage.getItem("ccc-golf-bag-v1")||"null");if(saved)for(const key of Object.keys(BAG_DEFAULTS)){const value=Number(saved[key]);if(Number.isFinite(value)&&value>=10&&value<=350)playerBag[key]=value;}}catch{}
for(const key of Object.keys(playerBag))ui.bagInputs[key].value=playerBag[key];
ui.bagSave.addEventListener("click",()=>{for(const key of Object.keys(playerBag)){const value=Number(ui.bagInputs[key].value);if(!Number.isFinite(value)||value<10||value>350){setMessage("Enter a valid carry distance between 10 and 350 yards for every club in your bag.");return;}playerBag[key]=value;}try{localStorage.setItem("ccc-golf-bag-v1",JSON.stringify(playerBag));}catch{}caddieSignature="";refreshCaddie();setMessage("Your 13 club carry distances are saved on this device. The caddie and shot physics now use your personal yardages.");});
function playSound(kind){
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  audioContext??=new Audio();if(audioContext.state==='suspended')audioContext.resume();
  const now=audioContext.currentTime;
  const tones=kind==='cup'?[{f:880,d:0},{f:1320,d:.11}]:[{f:145,d:0},{f:92,d:.045}];
  for(const tone of tones){
   const osc=audioContext.createOscillator(),gain=audioContext.createGain();
   osc.type=kind==='cup'?'sine':'triangle';osc.frequency.setValueAtTime(tone.f,now+tone.d);
   gain.gain.setValueAtTime(.0001,now+tone.d);gain.gain.exponentialRampToValueAtTime(kind==='cup'?.045:.055,now+tone.d+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,now+tone.d+(kind==='cup'?.42:.16));
   osc.connect(gain);gain.connect(audioContext.destination);osc.start(now+tone.d);osc.stop(now+tone.d+(kind==='cup'?.45:.19));
  }
 }catch{}
}
const setMessage=t=>ui.message.textContent=t;
let golferProfile=loadGolferProfile();
ui.playerName.value=golferProfile.displayName;
ui.playerHandicap.value=golferProfile.handicapIndex??"";
ui.playerHandedness.value=golferProfile.handedness;
ui.playerProfileSave.addEventListener("click",()=>{
 const rawHandicap=ui.playerHandicap.value;
 if(rawHandicap!==""&&(!Number.isFinite(Number(rawHandicap))||Number(rawHandicap)<0||Number(rawHandicap)>54)){
  setMessage("Handicap index must be between 0 and 54, or left blank.");
  return;
 }
 const result=saveGolferProfile({displayName:ui.playerName.value,handicapIndex:rawHandicap===""?null:Number(rawHandicap),handedness:ui.playerHandedness.value});
 if(!result.ok){ui.playerProfileStatus.textContent="Browser storage unavailable · profile not saved";setMessage("Your browser could not save this profile on this device.");return;}
 golferProfile=result.profile;
 ui.playerName.value=golferProfile.displayName;
 ui.playerHandicap.value=golferProfile.handicapIndex??"";
 ui.playerProfileStatus.textContent="Saved on this device · "+golferProfile.displayName;
 setMessage("Player profile saved. Your handicap is a self-reported display detail; it does not change shot physics.");
});
function removeCourse(){if(!courseGroup)return;scene.remove(courseGroup);courseGroup.traverse(o=>{o.geometry?.dispose?.();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose?.();}});courseGroup=null;}
function updateScore(){const par=HOLES[holeIndex].par,diff=strokes-par;ui.strokes.textContent=strokes;ui.toPar.textContent=diff===0?"E":diff>0?"+"+diff:String(diff);ui.roundTotal.textContent=total+" strokes";renderScorecard();}
function renderScorecard(){ui.scorecard.innerHTML=holeScores.map((score,i)=>`<div class="score-hole ${i===holeIndex?"current":""}"><small>H${i+1} · P${HOLES[i].par}</small><strong>${score===null?"—":score}</strong></div>`).join("");}
function renderProgress(){
 const stats=summarizeGolfProgress(golfProgress);
 const value=n=>n===null?"—":n.toFixed(1);
 ui.progressStats.innerHTML=[
  ["SHOTS LOGGED",stats.totalShots],
  ["PRACTICE SHOTS",stats.practiceShots],
  ["ROUNDS COMPLETED",stats.rounds],
  ["AVG CARRY",stats.averageCarry===null?"—":value(stats.averageCarry)+" yd"],
  ["AVG LEAVE",stats.averageLeave===null?"—":value(stats.averageLeave)+" yd"],
  ["PUTTS RECORDED",stats.putts],
  ["WITHIN 10 YD",stats.withinTen===null?"—":stats.withinTen+"%"],
  ["AVG ROUND",stats.averageRound===null?"—":value(stats.averageRound)+" strokes"]
 ].map(([label,v])=>'<div class="progress-stat"><small>'+label+'</small><strong>'+v+'</strong></div>').join("");
 ui.progressRecent.innerHTML=stats.recent.length?stats.recent.map(s=>{
  const label=CLUBS[s.club]?.label||s.club;
  const context=s.practice?(s.station||"practice").toUpperCase():"HOLE "+(s.hole||"—");
  return '<div class="progress-shot"><span>'+context+' · '+label+'</span><b>'+(s.club==="putter"?Math.round(s.total)+" yd roll":Math.round(s.carry)+" yd carry")+'</b><small>'+Math.round(s.remaining)+' yd remaining'+(s.holed?" · HOLED":"")+'</small></div>';
 }).join(""):'<small class="progress-empty">Your shots will appear here as you play.</small>';
}
function persistShotRecord(record){
 const result=saveGolfShot(record);golfProgress=result.progress;renderProgress();
 if(!result.ok)ui.progressRecent.insertAdjacentHTML("afterbegin",'<small class="progress-empty">Storage is full or unavailable; this shot was not saved.</small>');
}
renderProgress();
function practiceLayout(station,distance){
 const layouts={
  range:{tee:{x:-190,z:382},target:{x:-190,z:382-distance}},
  putting:{target:{x:-80,z:300},tee:{x:-80,z:300+distance}},
  chipping:{target:{x:-80,z:360},tee:{x:-80,z:360+distance}},
  bunker:{target:{x:-80,z:430},tee:{x:-80,z:430+distance}}
 };
 return layouts[station]||layouts.range;
}
function setPracticeStation(station,distance){
 practiceStation=station;
 const layout=practiceLayout(station,distance);
 practiceTee={...layout.tee};practiceTarget={...layout.target};
 const club=station==="putting"?"putter":station==="bunker"?"sandWedge":station==="chipping"?"lobWedge":"iron7";
 ui.club.value=club;
 ui.shotMode.value=station==="bunker"?"bunker":station==="chipping"?"chip":"full";
 practiceAttempts=0;
 const names={range:"DRIVING RANGE",putting:"PUTTING GREEN",chipping:"CHIPPING GREEN",bunker:"BUNKER PRACTICE"};
 document.querySelector("#practice-status").textContent=names[station]+" · score-neutral · 0 shots";
}
function positionBall(){const h=HOLES[holeIndex],start=practiceMode?practiceTee:{x:h.tee[0],z:h.tee[1]};ball.mesh.position.set(start.x,.0353,start.z);lastSafe={x:start.x,z:start.z,surface:practiceMode&&practiceStation==="putting"?"green":practiceMode&&practiceStation==="bunker"?"sand":"fairway"};hazardResolved=false;ball.shadow.position.set(start.x,.015,start.z);ball.velocity.set(0,0,0);ball.active=false;ball.airborne=false;ball.stopped=true;ball.inCup=false;ball.cup={x:practiceMode?practiceTarget.x:h.green[0],z:practiceMode?practiceTarget.z:h.green[1]};ball.surface=lastSafe.surface;}
function loadHole(index){holeIndex=index;removeCourse();courseGroup=buildCourse(scene,holeIndex);const h=HOLES[holeIndex];strokes=0;holeFinished=false;roundFinished=false;shotPending=false;
 const headings=[35,125,205,300,80,160,245,15,335],angle=headings[holeIndex],rad=THREE.MathUtils.degToRad(angle),names=['N','NE','E','SE','S','SW','W','NW'];
 wind={x:Math.sin(rad),z:-Math.cos(rad),speed:3+(holeIndex*3)%8,heading:names[Math.round(angle/45)%8],angle};positionBall();ui.hole.textContent="HOLE "+(holeIndex+1)+" / 9";ui.par.textContent="PAR "+h.par;ui.wind.textContent=wind.heading+" "+wind.speed+" mph";ui.distance.textContent=h.length+" yd";ui.hit.disabled=false;ui.next.disabled=true;ui.restart.disabled=true;ui.next.textContent=holeIndex===8?"FINISH ROUND":"NEXT HOLE";updateScore();camera.position.set(h.tee[0],Math.max(28,h.length*.09),h.tee[1]+Math.max(36,h.length*.09));camera.lookAt(h.green[0],0,h.green[1]+Math.min(35,h.length*.08));setMessage("Hole "+(holeIndex+1)+". Par "+h.par+". Select a club, set aim and power, then take your shot.");}
function lieAt(x,z){
 if(practiceMode){
  if(practiceStation==="range")return (x < -245 || x > -135 || z < 80 || z > 405) ? "out" : "fairway";
  const targetDistance=Math.hypot(x-practiceTarget.x,z-practiceTarget.z);
  const teeDistance=Math.hypot(x-practiceTee.x,z-practiceTee.z);
  if(practiceStation==="putting")return targetDistance<=24?"green":"out";
  if(practiceStation==="chipping")return targetDistance<=8?"green":targetDistance<=42?"fairway":"out";
  if(practiceStation==="bunker")return teeDistance<=9?"sand":targetDistance<=10?"green":targetDistance<=42?"fairway":"out";
 }
 const h=HOLES[holeIndex];
 for(const hz of h.hazards||[]){
  if(hz.type==='water'&&Math.abs(x-hz.x)<=hz.w/2&&Math.abs(z-hz.z)<=hz.d/2)return 'water';
  if(hz.type==='bunker'&&Math.hypot(x-hz.x,z-hz.z)<=hz.r)return 'sand';
 }
 const dx=h.green[0]-h.tee[0],dz=h.green[1]-h.tee[1],den=dx*dx+dz*dz;
 const t=den?Math.max(0,Math.min(1,((x-h.tee[0])*dx+(z-h.tee[1])*dz)/den)):0;
 const centerX=h.tee[0]+dx*t+h.bend*Math.sin(Math.PI*t*.78);
 const corridor=Math.abs(x-centerX);
 if(corridor>h.width*2.5||z<-40||z>h.length+35)return 'out';
 return corridor>h.width*.72?'rough':(Math.hypot(x-h.green[0],z-h.green[1])<15?'green':'fairway');
}
function resolveLanding(){
 if(!ball.stopped||hazardResolved)return false;
 const p=ball.mesh.position,lie=lieAt(p.x,p.z);
 if(lie==='water'||lie==='out'){
  hazardResolved=true;strokes++;total++;const safeTerrain=greenTerrainAt(HOLES[holeIndex],lastSafe.x,lastSafe.z);p.set(lastSafe.x,.012+(safeTerrain?.height||0)+.0233,lastSafe.z);
  ball.shadow.position.set(lastSafe.x,.015,lastSafe.z);ball.velocity.set(0,0,0);
  ball.active=false;ball.airborne=false;ball.stopped=true;ball.inCup=false;ball.surface=lastSafe.surface;
  updateScore();ui.hit.disabled=false;
  setMessage((lie==='water'?'Water hazard':'Out of bounds')+' — one penalty stroke added. Ball dropped at the previous safe lie. Play your next shot.');
  return true;
 }
 ball.surface=lie;lastSafe={x:p.x,z:p.z,surface:lie};hazardResolved=false;return false;
}
function activeTarget(){return practiceMode?practiceTarget:{x:HOLES[holeIndex].green[0],z:HOLES[holeIndex].green[1]};}
function refreshGreenTarget(){
 const target=activeTarget(),p=ball.mesh.position,d=Math.hypot(target.x-p.x,target.z-p.z),lie=lieAt(p.x,p.z);
 ui.greenFront.textContent=Math.max(0,Math.round(d-15))+" yd";
 ui.greenCenter.textContent=Math.round(d)+" yd";
 ui.greenBack.textContent=Math.round(d+15)+" yd";
 ui.targetLie.textContent="CURRENT LIE · "+lie.toUpperCase();
}
function recordShot(holed=false){
 if(!shotStart)return;
 const p=ball.mesh.position,target=activeTarget(),landingX=ball.firstLandingX,landingZ=ball.firstLandingZ;
 const totalDistance=Math.hypot(p.x-shotStart.x,p.z-shotStart.z);
 const carry=landingX===null||landingZ===null?0:Math.hypot(landingX-shotStart.x,landingZ-shotStart.z);
 const roll=Math.max(0,totalDistance-carry),pinDistance=Math.hypot(target.x-p.x,target.z-p.z);
 const clubName=CLUBS[shotStart.club]?.label||shotStart.club;
 ui.lastShot.textContent=shotStart.club==="putter"?`LAST SHOT · ${clubName} rolled ${Math.round(totalDistance)} yd · ${Math.round(pinDistance)} yd remaining.`:`LAST SHOT · ${clubName} / ${shotStart.mode} · carry ${Math.round(carry)} yd + roll ${Math.round(roll)} yd · ${Math.round(pinDistance)} yd remaining.`;
 persistShotRecord({date:new Date().toISOString(),club:shotStart.club,mode:shotStart.mode,lie:shotStart.lie,carry,roll,total:totalDistance,remaining:pinDistance,holed,practice:practiceMode,station:practiceMode?practiceStation:null,hole:practiceMode?null:holeIndex+1});
 shotStart=null;
}
function caddieRecommendation(){
 const p=ball.mesh.position,target=activeTarget(),dx=target.x-p.x,dz=target.z-p.z,distance=Math.hypot(dx,dz),lie=lieAt(p.x,p.z);
 if(lie==="green"){
  const power=THREE.MathUtils.clamp(distance/22*100,10,100);
  return {key:"putter",power,reason:distance>22?"Long putt: use full pace and plan for a second putt.":"On the green: pace is more important than power.",distance,lie};
 }
 const heading=Math.atan2(dx,-dz),tailwind=(wind.x*Math.sin(heading)+wind.z*(-Math.cos(heading)))*wind.speed;
 const adjusted=THREE.MathUtils.clamp(distance-tailwind*.55,1,600);
 const choices=Object.keys(playerBag).sort((a,b)=>playerBag[a]-playerBag[b]);
 let key=choices.find(k=>adjusted/playerBag[k]*100<=100&&adjusted/playerBag[k]*100>=58);
 if(!key)key=adjusted<playerBag[choices[0]]*.58?choices[0]:choices[choices.length-1];
 let power=THREE.MathUtils.clamp(adjusted/playerBag[key]*100,58,100);
 let reason=lie==="sand"?"Bunker lie: favor a controlled wedge and prioritize getting safely out.":lie==="rough"?"Rough lie: expect less predictable contact; consider one extra club.":tailwind>2?"Helping wind: the caddie has reduced the effective yardage.":tailwind< -2?"Into the wind: the caddie has added effective yardage.":"Based on your current yardage, wind, and saved carry distances, this is the closest club match.";
 if(lie==="rough"&&key!=="driver"){const idx=choices.indexOf(key);key=choices[Math.min(choices.length-1,idx+1)];power=THREE.MathUtils.clamp(adjusted/playerBag[key]*100,58,100);}
 return {key,power,reason,distance,lie,tailwind};
}
function refreshCaddie(){
 const r=caddieRecommendation(),label=CLUBS[r.key]?.label||r.key.toUpperCase();
 const context=(r.lie==="green"?"GREEN":r.lie.toUpperCase())+" · "+Math.round(r.distance)+" YD TO PIN",disabled=!ball.stopped||holeFinished||roundFinished;
 const signature=[label,Math.round(r.power),r.reason,context,disabled].join("|");
 if(signature===caddieSignature)return;caddieSignature=signature;
 ui.caddieClub.textContent=label+" · "+Math.round(r.power)+"%";
 ui.caddieAdvice.textContent=r.reason;
 ui.caddieContext.textContent=context;
 ui.caddieUse.disabled=disabled;
 ui.caddieUse.dataset.club=r.key;ui.caddieUse.dataset.power=String(Math.round(r.power));
}
ui.caddieUse.addEventListener("click",()=>{if(ui.caddieUse.disabled)return;ui.club.value=ui.caddieUse.dataset.club;ui.power.value=ui.caddieUse.dataset.power;refreshControls();setMessage("Caddie pick applied. You remain in control—adjust the aim or power before your shot.");});
function shotHeading(){
 const p=ball.mesh.position,target=activeTarget();
 const bearing=Math.atan2(target.x-p.x,-(target.z-p.z));
 return bearing+THREE.MathUtils.degToRad(Number(ui.aim.value));
}
function refreshControls(){const a=Number(ui.aim.value);ui.aimValue.textContent=(a>0?"+":"")+a+"°";ui.powerValue.textContent=ui.power.value+"%";}
ui.aim.addEventListener("input",refreshControls);ui.power.addEventListener("input",refreshControls);
// Drag horizontally across the course to orbit the view and fine-tune shot direction.
// This complements the full-range slider and works with mouse, trackpad, or touch.
let dragPointer=null,lastDragX=0;
renderer.domElement.addEventListener("pointerdown",event=>{dragPointer=event.pointerId;lastDragX=event.clientX;renderer.domElement.setPointerCapture?.(event.pointerId);});
renderer.domElement.addEventListener("pointermove",event=>{if(dragPointer!==event.pointerId)return;const dx=event.clientX-lastDragX;lastDragX=event.clientX;ui.aim.value=String(Math.max(-180,Math.min(180,Number(ui.aim.value)-dx*.35)));refreshControls();});
const endOrbit=event=>{if(dragPointer===event.pointerId)dragPointer=null;};
renderer.domElement.addEventListener("pointerup",endOrbit);renderer.domElement.addEventListener("pointercancel",endOrbit);
ui.hit.addEventListener("click",()=>{
 if(!ball.stopped||holeFinished||roundFinished)return;
 const key=ui.club.value,power=Number(ui.power.value),aim=THREE.MathUtils.radToDeg(shotHeading()),h=HOLES[holeIndex];
 const lie=lieAt(ball.mesh.position.x,ball.mesh.position.z);
 if(key==="putter"&&lie!=="green"){setMessage("Move onto the putting green before using the putter.");return;}
 if(ui.shotMode.value==="bunker"&&lie!=="sand"){setMessage("The bunker shot profile is available only when your ball is in a sand lie.");return;}
 if(key!=="putter"&&lie==="green"){setMessage("On the green, select the putter for this stroke.");return;}
 ball.surface=lie;hazardResolved=false;shotStart={x:ball.mesh.position.x,z:ball.mesh.position.z,club:key,mode:ui.shotMode.value,power,lie};
 currentShotHeading=shotHeading();launchBall(ball,key,power,THREE.MathUtils.radToDeg(currentShotHeading),wind,playerBag[key]||CLUBS[key].carry,ui.shotMode.value);playSound("shot");if(!practiceMode){strokes++;total++;updateScore();}shotPending=true;document.querySelector("#practice-distance").disabled=practiceMode;document.querySelector("#practice-station").disabled=practiceMode;ui.hit.disabled=true;setMessage(practiceMode?"Practice shot in progress. Watch the flight and roll.":"Stroke "+strokes+" in progress. Watch the flight and roll.");
});
ui.reset.addEventListener("click",()=>{if(strokes>0&&!practiceMode){setMessage("A played ball cannot be reset without a penalty. Continue the hole.");return;}positionBall();ui.hit.disabled=false;setMessage(practiceMode?"Practice ball reset to the range tee.":"Ball reset to the tee.");});
ui.next.addEventListener("click",()=>{if(!holeFinished)return;if(holeIndex<8)loadHole(holeIndex+1);else{roundFinished=true;ui.next.disabled=true;ui.next.textContent="ROUND COMPLETE";ui.hit.disabled=true;ui.restart.disabled=false;const parTotal=HOLES.reduce((sum,h)=>sum+h.par,0),diff=total-parTotal;golfProgress=saveCompletedRound(total,parTotal).progress;renderProgress();setMessage("Nine-hole round complete: "+total+" strokes — "+(diff===0?"even par":diff>0?diff+" over par":Math.abs(diff)+" under par")+". Your round has been added to local improvement history.");}});
ui.restart.addEventListener("click",()=>{if(!roundFinished)return;total=0;holeScores.fill(null);loadHole(0);setMessage("New round started. Welcome back to Celebrity Country Club.");});
function finishHole(){playSound("cup");holeFinished=true;shotPending=false;ui.hit.disabled=true;ui.next.disabled=false;holeScores[holeIndex]=strokes;updateScore();const h=HOLES[holeIndex],delta=strokes-h.par;const label=delta===-2?"Eagle":delta===-1?"Birdie":delta===0?"Par":delta===1?"Bogey":delta===2?"Double bogey":delta<0?"Under par":"Over par";setMessage("Holed! "+label+" — "+strokes+" strokes. Select Next Hole when ready.");}
function updateCamera(dt){
 if(cartDriving){
  const p=golfCart.root.position,a=golfCart.heading;
  const target=new THREE.Vector3(p.x-Math.sin(a)*9,p.y+6.5,p.z+Math.cos(a)*9);
  const look=new THREE.Vector3(p.x+Math.sin(a)*5,1.1,p.z-Math.cos(a)*5);
  camera.position.lerp(target,Math.min(1,dt*3));camera.lookAt(look);return;
 }
 const p=ball.mesh.position,targetPin=activeTarget(),aim=ball.active?currentShotHeading:shotHeading();
 let target,look;
 if(ball.active){
  // Tight, over-the-shoulder chase framing keeps the ball readable on tablets.
  target=new THREE.Vector3(p.x-Math.sin(aim)*7.2,p.y+4.1,p.z+Math.cos(aim)*7.2);
  look=new THREE.Vector3(p.x+Math.sin(aim)*8,p.y,p.z-Math.cos(aim)*8);
 }else{
  // Wider playable lie view after the ball settles.
  target=new THREE.Vector3(p.x-Math.sin(aim)*13,p.y+10,p.z+Math.cos(aim)*17);
  look=new THREE.Vector3(p.x+Math.sin(aim)*8,.2,p.z-Math.cos(aim)*8);
 }
 camera.position.lerp(target,Math.min(1,dt*(ball.active?3.8:1.8)));
 camera.lookAt(look);
}
function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 if(cartDriving){const speed=updateGolfCart(golfCart,dt,cartInput,(x,z)=>lieAt(x,z));document.querySelector("#cart-speed").textContent=Math.round(Math.abs(speed)*2.04545)+" MPH";}
 const hNow=HOLES[holeIndex];const state=updateBall(ball,dt,(x,z)=>lieAt(x,z),(x,z)=>{
 if(lieAt(x,z)!=="green")return null;
 if(practiceMode&&practiceStation==="putting"){
  const dx=x-practiceTarget.x,dz=z-practiceTarget.z;
  return {height:.09*Math.sin(dx*.13)+.06*Math.sin(dz*.12),slopeX:.0117*Math.cos(dx*.13),slopeZ:.0072*Math.cos(dz*.12)};
 }
 return greenTerrainAt(hNow,x,z);
});
 if(shotPending&&state.inCup){recordShot(true);if(practiceMode){shotPending=false;practiceAttempts++;document.querySelector("#practice-distance").disabled=false;document.querySelector("#practice-station").disabled=false;ui.hit.disabled=false;document.querySelector("#practice-status").textContent="HOLED · "+practiceAttempts+" practice shot"+(practiceAttempts===1?"":"s");setMessage("Practice target holed. You completed it in "+practiceAttempts+" practice shot"+(practiceAttempts===1?"":"s")+". Choose another station or reset to try again.");}else finishHole();}
 else if(shotPending&&state.stopped){
  shotPending=false;
  recordShot(false);
  if(practiceMode){practiceAttempts++;document.querySelector("#practice-distance").disabled=false;document.querySelector("#practice-station").disabled=false;ui.hit.disabled=false;const d=Math.hypot(ball.mesh.position.x-practiceTarget.x,ball.mesh.position.z-practiceTarget.z);document.querySelector("#practice-status").textContent=practiceStation.toUpperCase()+" · "+practiceAttempts+" shot"+(practiceAttempts===1?"":"s")+" · "+d.toFixed(1)+" yd remaining";setMessage("Practice result · "+d.toFixed(1)+" yd from the target after "+practiceAttempts+" practice shot"+(practiceAttempts===1?"":"s")+". Reset the ball to try again.");}
  else if(!resolveLanding()){
   ui.hit.disabled=false;
   const h=HOLES[holeIndex],d=Math.hypot(ball.mesh.position.x-h.green[0],ball.mesh.position.z-h.green[1]);
   const lie=ball.surface==='sand'?'Bunker':ball.surface==='rough'?'Rough':ball.surface==='green'?'Green':'Fairway';
   setMessage('Ball at rest on '+lie+' — '+d.toFixed(1)+' yards from the cup. Choose your next club.');
  }
 }
 const flag=courseGroup?.userData.flag;if(flag){const gust=1+Math.sin(now*.0011+holeIndex*1.7)*.22;flag.rotation.z=Math.sin(now*.0014+holeIndex)*.025+wind.x*.045*gust;flag.rotation.x=wind.z*.035*gust;}
 for(const surf of courseGroup?.userData.surfLines||[]){const pulse=.5+.5*Math.sin(now*.0012+surf.userData.phase);surf.position.x=Math.sin(now*.00035+surf.userData.phase)*.32;surf.material.opacity=.12+pulse*.15;}
 const h=HOLES[holeIndex],p=ball.mesh.position,target=activeTarget(),remaining=Math.hypot(p.x-target.x,p.z-target.z);ui.distance.textContent=Math.round(remaining)+" yd";refreshGreenTarget();refreshCaddie();
 aimGuide.visible=ball.stopped&&!shotPending&&!holeFinished&&!roundFinished;
 if(aimGuide.visible){
  const a=shotHeading(),key=ui.club.value,pos=aimGuide.geometry.attributes.position;
  if(key==="putter"){
   for(let i=0;i<25;i++){const t=i/24*9;pos.setXYZ(i,p.x+Math.sin(a)*t,.055,p.z-Math.cos(a)*t);}
  }else{
   const profile=shotProfile(key,ui.shotMode.value),loft=THREE.MathUtils.degToRad(profile.loft),carry=(playerBag[key]||CLUBS[key].carry)*profile.carryMultiplier,power=Number(ui.power.value)/100,G=32.174/3;
   const targetCarry=carry*power,speed=Math.sqrt(Math.max(.01,targetCarry*G/Math.sin(2*loft))),vx=Math.sin(a)*Math.cos(loft)*speed,vy=Math.sin(loft)*speed,vz=-Math.cos(a)*Math.cos(loft)*speed,flight=2*vy/G;
   for(let i=0;i<25;i++){const t=flight*i/24,windDrift=.5*t*t*.018;pos.setXYZ(i,p.x+vx*t+wind.x*wind.speed*.4889*.1*windDrift,.055+vy*t-.5*G*t*t,p.z+vz*t+wind.z*wind.speed*.4889*.1*windDrift);}
  }
  pos.needsUpdate=true;aimGuide.geometry.computeBoundingSphere();
 }
 updateCamera(dt);renderer.render(scene,camera);
}
function configurePracticeDistances(station){
 const values={range:[100,150,200,250],putting:[3,6,9],chipping:[10,20,30],bunker:[8,12,16]}[station]||[100,150,200,250];
 const select=document.querySelector("#practice-distance");
 select.innerHTML=values.map(v=>'<option value="'+v+'">'+v+(station==="putting"?" yd putt":station==="chipping"?" yd chip":station==="bunker"?" yd bunker":" yards")+'</option>').join("");
 select.value=String(values[Math.min(1,values.length-1)]);
}
function activatePracticeStation(){
 const station=document.querySelector("#practice-station").value;
 configurePracticeDistances(station);
 setPracticeStation(station,Number(document.querySelector("#practice-distance").value));
 if(practiceMode){positionBall();ball.cup={...practiceTarget};camera.position.set(practiceTee.x,station==="putting"?13:25,practiceTee.z+24);camera.lookAt(practiceTarget.x,0,practiceTarget.z);ui.hit.disabled=false;refreshGreenTarget();}
}
document.querySelector("#practice-station").addEventListener("change",()=>{
 if(ball.active||shotPending)return;
 activatePracticeStation();
});
document.querySelector("#practice-enter").addEventListener("click",()=>{
 if(ball.active||shotPending)return;
 practiceReturn={x:ball.mesh.position.x,y:ball.mesh.position.y,z:ball.mesh.position.z,surface:ball.surface,strokes,total,holeFinished,roundFinished,holeScores:holeScores.slice(),cup:{...ball.cup},club:ui.club.value,shotMode:ui.shotMode.value,aim:ui.aim.value,power:ui.power.value};
 practiceMode=true;activatePracticeStation();
 camera.position.set(practiceTee.x,practiceStation==="putting"?13:30,practiceTee.z+24);camera.lookAt(practiceTarget.x,0,practiceTarget.z);
 document.querySelector("#practice-enter").disabled=true;document.querySelector("#practice-exit").disabled=false;document.querySelector("#practice-station").disabled=false;document.querySelector("#practice-distance").disabled=false;
 positionBall();ui.hit.disabled=false;refreshGreenTarget();setMessage("Welcome to the "+practiceStation+" practice station. Your nine-hole score is protected.");
});
document.querySelector("#practice-distance").addEventListener("change",()=>{
 if(practiceMode&&!ball.active&&!shotPending){setPracticeStation(practiceStation,Number(document.querySelector("#practice-distance").value));positionBall();ball.cup={...practiceTarget};ui.hit.disabled=false;refreshGreenTarget();}
});
const cartPanel=document.querySelector("#cart-panel"),cartEnter=document.querySelector("#cart-enter"),cartExit=document.querySelector("#cart-exit");
function setCartInput(key,pressed){cartInput[key]=pressed;}
function enterCart(){
 if(cartDriving||!ball.stopped||ball.active||shotPending||holeFinished||roundFinished)return;
 const p=ball.mesh.position;golfCart.root.position.set(p.x+4,.03,p.z+5);golfCart.heading=0;golfCart.speed=0;golfCart.root.visible=true;cartDriving=true;
 cartEnter.disabled=true;cartExit.disabled=false;ui.hit.disabled=true;cartPanel.classList.add("driving");setMessage("You are driving the club cart. Use the steering and throttle controls; water and out-of-bounds areas stop the cart.");
}
function exitCart(){
 if(!cartDriving)return;
 cartDriving=false;golfCart.speed=0;golfCart.root.visible=false;for(const key of Object.keys(cartInput))cartInput[key]=false;
 cartEnter.disabled=false;cartExit.disabled=true;cartPanel.classList.remove("driving");ui.hit.disabled=holeFinished||roundFinished;setMessage("You have parked the cart. Your golf ball and score are unchanged.");
}
cartEnter.addEventListener("click",enterCart);cartExit.addEventListener("click",exitCart);
for(const button of cartPanel.querySelectorAll("[data-drive]")){
 const key=button.dataset.drive;
 const down=e=>{e.preventDefault();if(cartDriving)setCartInput(key,true);};
 const up=e=>{e.preventDefault();setCartInput(key,false);};
 button.addEventListener("pointerdown",down);button.addEventListener("pointerup",up);button.addEventListener("pointercancel",up);button.addEventListener("lostpointercapture",up);
}
const driveKeys={w:"forward",arrowup:"forward",s:"reverse",arrowdown:"reverse",a:"left",arrowleft:"left",d:"right",arrowright:"right"};
window.addEventListener("keydown",e=>{const key=driveKeys[e.key.toLowerCase()];if(cartDriving&&key){e.preventDefault();setCartInput(key,true);}if(cartDriving&&e.key==="Escape")exitCart();});
window.addEventListener("keyup",e=>{const key=driveKeys[e.key.toLowerCase()];if(key)setCartInput(key,false);});
window.addEventListener("blur",()=>{for(const key of Object.keys(cartInput))cartInput[key]=false;});
document.querySelector("#practice-exit").addEventListener("click",()=>{
 if(ball.active||shotPending)return;
 practiceMode=false;document.querySelector("#practice-enter").disabled=false;document.querySelector("#practice-exit").disabled=true;document.querySelector("#practice-station").disabled=false;document.querySelector("#practice-distance").disabled=false;
 document.querySelector("#practice-status").textContent="Four stations · score-neutral practice";
 if(practiceReturn){ball.mesh.position.set(practiceReturn.x,practiceReturn.y,practiceReturn.z);ball.shadow.position.set(practiceReturn.x,.015,practiceReturn.z);ball.surface=practiceReturn.surface;ball.cup={...practiceReturn.cup};ui.club.value=practiceReturn.club;ui.shotMode.value=practiceReturn.shotMode;ui.aim.value=practiceReturn.aim;ui.power.value=practiceReturn.power;refreshControls();strokes=practiceReturn.strokes;total=practiceReturn.total;holeFinished=practiceReturn.holeFinished;roundFinished=practiceReturn.roundFinished;holeScores=practiceReturn.holeScores;ball.velocity.set(0,0,0);ball.active=false;ball.airborne=false;ball.stopped=true;ball.inCup=false;shotPending=false;lastSafe={x:practiceReturn.x,z:practiceReturn.z,surface:practiceReturn.surface};updateScore();ui.hit.disabled=holeFinished||roundFinished;practiceReturn=null;}
 setMessage("Returned to the course. Your ball, hole, and scorecard are preserved.");
});
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
loadHole(0);refreshControls();loading.classList.add("hidden");requestAnimationFrame(frame);
