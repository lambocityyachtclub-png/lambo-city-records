import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import {HOLES,buildCourse} from "./course.js";
import {CLUBS,createBall,launchBall,updateBall} from "./physics.js";

const mount=document.querySelector("#game-canvas"),loading=document.querySelector("#loading");
const ui={
 hole:document.querySelector("#hole-label"),par:document.querySelector("#par-label"),
 strokes:document.querySelector("#strokes"),toPar:document.querySelector("#to-par"),
 distance:document.querySelector("#distance"),wind:document.querySelector("#wind"),
 club:document.querySelector("#club"),aim:document.querySelector("#aim"),aimValue:document.querySelector("#aim-value"),
 power:document.querySelector("#power"),powerValue:document.querySelector("#power-value"),
 hit:document.querySelector("#hit"),reset:document.querySelector("#reset"),next:document.querySelector("#next-hole"),
 message:document.querySelector("#message")
};
const scene=new THREE.Scene();scene.background=new THREE.Color(0x9bb5a4);scene.fog=new THREE.Fog(0x9bb5a4,130,260);
const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,500);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf4ed,0x526247,1.7));
const sun=new THREE.DirectionalLight(0xffedc6,1.8);sun.position.set(-35,65,35);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
let courseGroup=null,ball=createBall(scene),holeIndex=0,strokes=0,total=0,wind=3,roundFinished=false,holeFinished=false;
let last=performance.now(),previousBall=new THREE.Vector3();
const setMessage=t=>ui.message.textContent=t;
function removeCourse(){if(!courseGroup)return;scene.remove(courseGroup);courseGroup.traverse(o=>{o.geometry?.dispose?.();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose?.();}});courseGroup=null;}
function updateScore(){const par=HOLES[holeIndex].par,diff=strokes-par;ui.strokes.textContent=strokes;ui.toPar.textContent=diff===0?"E":diff>0?"+"+diff:String(diff);}
function positionBall(){const [x,z]=HOLES[holeIndex].tee;ball.mesh.position.set(x,.9,z);ball.velocity.set(0,0,0);ball.active=false;ball.airborne=false;ball.stopped=true;ball.bounces=0;previousBall.copy(ball.mesh.position);}
function loadHole(index){
 holeIndex=index;removeCourse();courseGroup=buildCourse(scene,holeIndex);
 const h=HOLES[holeIndex];strokes=0;holeFinished=false;roundFinished=false;wind=2+(holeIndex*3)%9;positionBall();
 ui.hole.textContent="HOLE "+(holeIndex+1)+" / 9";ui.par.textContent="PAR "+h.par;ui.wind.textContent=wind+" mph";ui.distance.textContent=h.length+" yd";
 ui.hit.disabled=false;ui.next.disabled=true;ui.next.textContent=holeIndex===8?"FINISH ROUND":"NEXT HOLE";updateScore();
 camera.position.set(h.tee[0],27,h.tee[1]+34);camera.lookAt(h.green[0],0,h.green[1]+12);
 setMessage("Hole "+(holeIndex+1)+". Par "+h.par+". Select a club, set aim and power, then take your shot.");
}
function refreshControls(){ui.aimValue.textContent=(Number(ui.aim.value)>0?"+":"")+ui.aim.value+"°";ui.powerValue.textContent=ui.power.value+"%";}
ui.aim.addEventListener("input",refreshControls);ui.power.addEventListener("input",refreshControls);
ui.hit.addEventListener("click",()=>{
 if(!ball.stopped||holeFinished||roundFinished)return;
 const key=ui.club.value,power=Number(ui.power.value),aim=Number(ui.aim.value);
 const cup=HOLES[holeIndex].green;
 const fromCup=Math.hypot(ball.mesh.position.x-cup[0],ball.mesh.position.z-cup[1]);
 if(key==="putter"&&fromCup>22){setMessage("Move closer to the green before using the putter.");return;}
 if(key!=="putter"&&fromCup<7){setMessage("You're on the putting surface. Select the putter for your next stroke.");return;}
 previousBall.copy(ball.mesh.position);launchBall(ball,key,power,aim,wind);strokes++;total++;updateScore();ui.hit.disabled=true;
 setMessage("Stroke "+strokes+" in progress.");
});
ui.reset.addEventListener("click",()=>{
 if(strokes>0){setMessage("A played ball cannot be reset without a penalty. Play the next shot or finish the hole.");return;}
 positionBall();ui.hit.disabled=false;setMessage("Ball reset to the tee.");
});
ui.next.addEventListener("click",()=>{
 if(!holeFinished)return;
 if(holeIndex<8)loadHole(holeIndex+1);
 else{roundFinished=true;ui.next.disabled=true;ui.next.textContent="ROUND COMPLETE";ui.hit.disabled=true;setMessage("Your nine-hole round is complete: "+total+" strokes. Refresh to start a new round.");}
});
function finishHole(inCup){
 holeFinished=true;ui.hit.disabled=true;ui.next.disabled=false;
 const h=HOLES[holeIndex],delta=strokes-h.par;
 const label=delta===-2?"Eagle":delta===-1?"Birdie":delta===0?"Par":delta===1?"Bogey":delta===2?"Double bogey":delta<0?"Under par":"Over par";
 setMessage((inCup?"Holed! ":"Ball in cup. ")+label+" — "+strokes+" strokes. Select Next Hole when ready.");
}
function updateCamera(dt){
 const target=new THREE.Vector3(ball.mesh.position.x+Number(ui.aim.value)*.08,ball.mesh.position.y+14,ball.mesh.position.z+25);
 camera.position.lerp(target,Math.min(1,dt*1.45));camera.lookAt(ball.mesh.position.x,1,ball.mesh.position.z-23);
}
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 const state=updateBall(ball,dt);
 if(ball.active){
  const cup=HOLES[holeIndex].green;
  const d=Math.hypot(ball.mesh.position.x-cup[0],ball.mesh.position.z-cup[1]);
  const speed=Math.hypot(ball.velocity.x,ball.velocity.z);
  // Capture a slowly rolling ball at the cup, including a short pass across the cup.
  const crossed=previousBall.distanceTo(ball.mesh.position)>0&&
   new THREE.Vector2(previousBall.x-cup[0],previousBall.z-cup[1]).length()<1.15;
  if((d<.72&&speed<3.2)||(crossed&&speed<2.4)){
   ball.mesh.position.set(cup[0],.78,cup[1]);ball.velocity.set(0,0,0);ball.active=false;ball.airborne=false;ball.stopped=true;finishHole(true);
  }
  previousBall.copy(ball.mesh.position);
 }
 if(state.stopped&&ui.hit.disabled&&!holeFinished&&!roundFinished){
  const h=HOLES[holeIndex],d=Math.hypot(ball.mesh.position.x-h.green[0],ball.mesh.position.z-h.green[1]);
  if(d<.85)finishHole(true);
  else{ui.hit.disabled=false;setMessage("Ball at rest — "+Math.round(d*1.094)+" yards from the cup. Choose your next club.");}
 }
 updateCamera(dt);renderer.render(scene,camera);
}
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
loadHole(0);refreshControls();loading.classList.add("hidden");requestAnimationFrame(frame);
