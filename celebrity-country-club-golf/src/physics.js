import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Units: yards, seconds, yards/second. Club carry values are calibrated targets
// for a full-power, calm-air shot on level ground; actual results vary with conditions.
export const CLUBS={
 driver:{loft:11,carry:245,roll:18},
 wood:{loft:15,carry:215,roll:14},
 iron7:{loft:30,carry:150,roll:7},
 wedge:{loft:48,carry:90,roll:3},
 putter:{loft:2,carry:0,roll:0}
};
const G=32.174/3, BALL_R=.0233, CUP_R=.059, SURFACE_Y=.012;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
export function createBall(scene){
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(BALL_R,18,14),new THREE.MeshStandardMaterial({color:0xf7f5ed,roughness:.28}));
 mesh.castShadow=true;mesh.position.set(0,SURFACE_Y+BALL_R,0);scene.add(mesh);
 return {mesh,velocity:new THREE.Vector3(),active:false,airborne:false,stopped:true,inCup:false,cup:{x:0,z:0},surface:"fairway",windX:0,bounces:0,firstLandingZ:null};
}
function capture(ball,fromX,fromZ){
 const p=ball.mesh.position,v=ball.velocity,speed=Math.hypot(v.x,v.z);
 if(ball.airborne||speed>2.8)return false;
 const dx=p.x-ball.cup.x,dz=p.z-ball.cup.z;
 const now=Math.hypot(dx,dz);
 const ax=fromX-ball.cup.x,az=fromZ-ball.cup.z,bx=p.x-ball.cup.x,bz=p.z-ball.cup.z;
 const vx=bx-ax,vz=bz-az,den=vx*vx+vz*vz;
 const t=den?clamp(-(ax*vx+az*vz)/den,0,1):0;
 const closest=Math.hypot(ax+t*vx,az+t*vz);
 if(now<=CUP_R-BALL_R*.45||closest<=CUP_R-BALL_R*.45){
  ball.inCup=true;ball.active=false;ball.stopped=true;v.set(0,0,0);
  p.set(ball.cup.x,BALL_R*.2,ball.cup.z);return true;
 }
 return false;
}
export function launchBall(ball,key,power,aimDegrees,windMph=0){
 const club=CLUBS[key];if(!club)throw new Error("Unknown club: "+key);
 const angle=THREE.MathUtils.degToRad(club.loft),aim=THREE.MathUtils.degToRad(aimDegrees);
 if(key==="putter"){
  const rollDistance=22*clamp(power/100,0,1);
  const friction=ball.surface==="green"?1.15:1.65;
  const speed=Math.sqrt(2*friction*rollDistance);
  ball.velocity.set(Math.sin(aim)*speed,0,-Math.cos(aim)*speed);ball.airborne=false;
 }else{
  const targetCarry=club.carry*clamp(power/100,0,1);
  const speed=Math.sqrt(Math.max(.01,targetCarry*G/Math.sin(2*angle)));
  ball.velocity.set(Math.sin(aim)*Math.cos(angle)*speed,Math.sin(angle)*speed,-Math.cos(aim)*Math.cos(angle)*speed);
  ball.airborne=true;
  ball.windX=windMph*.4889*.10;
 }
 ball.active=true;ball.stopped=false;ball.inCup=false;ball.bounces=0;ball.firstLandingZ=null;
 return ball;
}
export function updateBall(ball,dt){
 if(!ball.active)return {stopped:true,inCup:ball.inCup};
 const steps=Math.max(1,Math.ceil(dt/.008)),step=dt/steps;
 for(let i=0;i<steps;i++){
  const p=ball.mesh.position,v=ball.velocity,oldX=p.x,oldZ=p.z;
  if(ball.airborne){
   // Small aerodynamic damping plus a steady crosswind contribution.
   v.x+=(ball.windX-v.x)*.018*step;v.multiplyScalar(Math.exp(-.0015*step));
   v.y-=G*step;p.addScaledVector(v,step);
   if(p.y<=SURFACE_Y+BALL_R){
    p.y=SURFACE_Y+BALL_R;
    if(ball.firstLandingZ===null)ball.firstLandingZ=p.z;ball.bounces++;
    if(ball.bounces===1&&Math.abs(v.y)>2.0){v.y=Math.abs(v.y)*.24;v.x*=.78;v.z*=.78;}
    else{ball.airborne=false;v.y=0;v.x*=.76;v.z*=.76;}
   }
  }else{
   const friction=ball.surface==="green"?1.15:ball.surface==="sand"?6.5:ball.surface==="rough"?3.8:2.2;
   const speed=Math.hypot(v.x,v.z),next=Math.max(0,speed-friction*step),scale=speed>0?next/speed:0;
   v.x*=scale;v.z*=scale;p.addScaledVector(v,step);p.y=SURFACE_Y+BALL_R;
   if(capture(ball,oldX,oldZ))return {stopped:true,inCup:true};
   if(next<.035){v.set(0,0,0);ball.active=false;ball.stopped=true;return {stopped:true,inCup:false};}
  }
  if(!ball.airborne&&capture(ball,oldX,oldZ))return {stopped:true,inCup:true};
 }
 return {stopped:false,inCup:false};
}
