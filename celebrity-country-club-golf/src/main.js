import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";
import {HOLES,buildCourse} from "./course.js";
import {CLUBS,createBall,launchBall,updateBall} from "./physics.js";

const mount=document.querySelector("#game-canvas");
const loading=document.querySelector("#loading");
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
camera.position.set(0,30,104);camera.lookAt(0,0,20);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;mount.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xeaf4ed,0x526247,2));
const sun=new THREE.DirectionalLight(0xffedc6,2.1);sun.position.set(-35,65,35);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const courseRoot=new THREE.Group();scene.add(courseRoot);
let courseGroup=null,ball=createBall(scene),holeIndex=0,strokes=0,total=0,wind=3,roundFinished=false;
let last=performance.now();
const setMessage=t=>ui.message.textContent=t;
function removeCourse(){if(courseGroup){scene.remove(courseGroup);courseGroup.traverse(o=>{o.geometry?.dispose?.();if(o.material){for(const m of(Array.isArray(o.material)?o.material:[o.material]))m.dispose?.();}});}}
function updateScore(){
 const par=HOLES[holeIndex].par;ui.strokes.textContent=strokes;
 const diff=strokes-par;ui.toPar.textContent=diff===0?"E":diff>0?"+"+diff:String(diff);
}
function positionBall(){
 const [x,z]=HOLES[holeIndex].tee;ball.mesh.position.set(x,.9,z);ball.velocity.set(0,0,0);ball.active=false;ball.airborne=false;ball.stopped=true;
}
function loadHole(index){
 holeIndex=(index+HOLES.length)%HOLES.length;removeCourse();courseGroup=buildCourse(scene,holeIndex);
 const h=HOLES[holeIndex];strokes=0;roundFinished=false;wind=2+(holeIndex*3)%9;positionBall();
 ui.hole.textContent="HOLE "+(holeIndex+1);ui.par.textContent="PAR "+h.par;ui.wind.textContent=wind+" mph";ui.distance.textContent=h.length+" yd";
 ui.hit.disabled=false;updateScore();camera.position.set(h.tee[0],30,h.tee[1]+32);camera.lookAt(h.green[0],0,h.green[1]+12);
 setMessage("Hole "+(holeIndex+1)+". Par "+h.par+". Choose a club, set your aim and take your shot.");
}
function refreshControls(){ui.aimValue.textContent=(Number(ui.aim.value)>0?"+":"")+ui.aim.value+"°";ui.powerValue.textContent=ui.power.value+"%";}
ui.aim.addEventListener("input",refreshControls);ui.power.addEventListener("input",refreshControls);
ui.hit.addEventListener("click",()=>{
 if(!ball.stopped||roundFinished)return;
 const key=ui.club.value,club=CLUBS[key],power=Number(ui.power.value),aim=Number(ui.aim.value);
 if(key==="putter"&&Math.abs(ball.mesh.position.z-HOLES[holeIndex].green[1])>18){setMessage("The putter is best used close to the green. Choose an iron or wedge.");return;}
 launchBall(ball,key,power,aim,wind);strokes++;total++;updateScore();ui.hit.disabled=true;
 setMessage("Shot "+strokes+" in progress. Watch the landing and roll.");
});
ui.reset.addEventListener("click",()=>{positionBall();ui.hit.disabled=false;setMessage("Ball reset to the tee. Your score has not changed.");});
ui.next.addEventListener("click",()=>{if(holeIndex===8){roundFinished=true;setMessage("Round complete. Total strokes: "+total+". Start a new round with Reset Round.");ui.next.textContent="NEW ROUND";ui.next.onclick=()=>{total=0;ui.next.textContent="NEXT HOLE";ui.next.onclick=null;loadHole(0);};}else loadHole(holeIndex+1);});
function updateCamera(dt){
 const target=new THREE.Vector3(ball.mesh.position.x+ui.aim.value*.08,ball.mesh.position.y+13,ball.mesh.position.z+25);
 camera.position.lerp(target,Math.min(1,dt*1.7));
 camera.lookAt(ball.mesh.position.x,1,ball.mesh.position.z-24);
}
function frame(now){
 requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.05);last=now;
 const state=updateBall(ball,dt);
 if(state.stopped&&ui.hit.disabled&&!roundFinished){
   ui.hit.disabled=false;
   const h=HOLES[holeIndex],dx=ball.mesh.position.x-h.green[0],dz=ball.mesh.position.z-h.green[1];
   const distance=Math.hypot(dx,dz);
   if(distance<1.25){roundFinished=true;setMessage("In the cup! Hole completed in "+strokes+" strokes. "+(strokes<=h.par?"Excellent play.":"Nice recovery.") );ui.hit.disabled=true;}
   else setMessage("Ball stopped "+Math.round(distance*1.094)+" yards from the cup. Prepare your next shot.");
 }
 updateCamera(dt);renderer.render(scene,camera);
}
window.addEventListener("resize",()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
loadHole(0);refreshControls();loading.classList.add("hidden");requestAnimationFrame(frame);
