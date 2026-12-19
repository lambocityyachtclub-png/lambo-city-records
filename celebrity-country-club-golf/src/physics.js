import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Units: yards, seconds, yards/second. Club carry values are calibrated targets
// for a full-power, calm-air shot on level ground; actual results vary with conditions.
export const CLUBS={
 driver:{label:"DRIVER",loft:11,carry:245,roll:18},
 wood:{label:"3 WOOD",loft:15,carry:215,roll:14},
 wood5:{label:"5 WOOD",loft:18,carry:195,roll:12},
 iron4:{label:"4 IRON",loft:22,carry:180,roll:10},
 iron5:{label:"5 IRON",loft:25,carry:170,roll:9},
 iron6:{label:"6 IRON",loft:28,carry:160,roll:8},
 iron7:{label:"7 IRON",loft:30,carry:150,roll:7},
 iron8:{label:"8 IRON",loft:34,carry:138,roll:6},
 iron9:{label:"9 IRON",loft:39,carry:125,roll:5},
 wedge:{label:"PITCHING WEDGE",loft:48,carry:90,roll:3},
 gapWedge:{label:"GAP WEDGE",loft:52,carry:80,roll:2},
 sandWedge:{label:"SAND WEDGE",loft:56,carry:70,roll:2},
 lobWedge:{label:"LOB WEDGE",loft:60,carry:60,roll:1},
 putter:{label:"PUTTER",loft:2,carry:0,roll:0}
};
const G=32.174/3, BALL_R=.0233, CUP_R=.059, SURFACE_Y=.012;
export function shotProfile(key,mode="full"){
 const club=CLUBS[key];if(!club)throw new Error("Unknown club: "+key);
 if(key==="putter"||mode==="full")return {loft:club.loft,carryMultiplier:1};
 const profiles={punch:{loft:.62,carry:.9},pitch:{loft:1.28,carry:.68},chip:{loft:1.55,carry:.35},bunker:{loft:1.2,carry:.52}};
 const profile=profiles[mode]||profiles.full||{loft:1,carry:1};
 return {loft:club.loft*profile.loft,carryMultiplier:profile.carry};
}
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));

function makeDimpleTexture(){
 const canvas=document.createElement("canvas");canvas.width=512;canvas.height=256;
 const ctx=canvas.getContext("2d");ctx.fillStyle="#f7f6f0";ctx.fillRect(0,0,512,256);
 for(let y=7;y<256;y+=16)for(let x=8+(Math.floor(y/16)%2)*8;x<512;x+=16){
  ctx.beginPath();ctx.arc(x,y,3.1,0,Math.PI*2);ctx.fillStyle="rgba(105,111,105,.20)";ctx.fill();
  ctx.beginPath();ctx.arc(x-.8,y-.9,1.25,0,Math.PI*2);ctx.fillStyle="rgba(255,255,255,.8)";ctx.fill();
 }
 const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;
 texture.wrapS=THREE.RepeatWrapping;texture.wrapT=THREE.ClampToEdgeWrapping;
 return texture;
}
export function createBall(scene){
 // The physics radius remains regulation size. The rendered mesh is modestly
 // enlarged for legibility on phones/tablets, without changing shot calculations.
 const geometry=new THREE.SphereGeometry(BALL_R,32,24);
 const material=new THREE.MeshStandardMaterial({color:0xffffff,map:makeDimpleTexture(),roughness:.38,metalness:0});
 const sphere=new THREE.Mesh(geometry,material);sphere.scale.setScalar(2.35);
 // Keep the enlarged visual sphere resting on the turf while the parent group's
 // position remains the true regulation-ball center used by the physics solver.
 sphere.position.y=BALL_R*(2.35-1);sphere.castShadow=true;
 const mesh=new THREE.Group();mesh.add(sphere);
 mesh.position.set(0,SURFACE_Y+BALL_R,0);mesh.renderOrder=2;scene.add(mesh);
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(.13,24),new THREE.MeshBasicMaterial({color:0x101810,transparent:true,opacity:.24,depthWrite:false}));
 shadow.rotation.x=-Math.PI/2;shadow.position.set(0,SURFACE_Y+.003,0);shadow.renderOrder=1;scene.add(shadow);
 return {mesh,shadow,velocity:new THREE.Vector3(),active:false,airborne:false,stopped:true,inCup:false,cup:{x:0,z:0},surface:"fairway",windX:0,bounces:0,firstLandingZ:null,firstLandingX:null};
}
function updateBallVisual(ball){
 const p=ball.mesh.position;
 ball.shadow.position.x=p.x;ball.shadow.position.z=p.z;
 const height=Math.max(0,p.y-(SURFACE_Y+BALL_R));
 ball.shadow.material.opacity=clamp(.25-height*.018,.035,.25);
 const spread=1+Math.min(height*.035,.85);ball.shadow.scale.set(spread,spread,1);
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
  p.set(ball.cup.x,BALL_R*.2,ball.cup.z);updateBallVisual(ball);return true;
 }
 return false;
}
export function launchBall(ball,key,power,aimDegrees,windMph=0,carryOverride=null,shotMode="full"){
 const club=CLUBS[key];if(!club)throw new Error("Unknown club: "+key);
 const profile=shotProfile(key,shotMode),angle=THREE.MathUtils.degToRad(profile.loft),aim=THREE.MathUtils.degToRad(aimDegrees);
 if(key==="putter"){
  const rollDistance=22*clamp(power/100,0,1);
  const friction=ball.surface==="green"?1.15:1.65;
  const speed=Math.sqrt(2*friction*rollDistance);
  ball.velocity.set(Math.sin(aim)*speed,0,-Math.cos(aim)*speed);ball.airborne=false;
 }else{
  const targetCarry=(Number.isFinite(carryOverride)&&carryOverride>0?carryOverride:club.carry)*profile.carryMultiplier*clamp(power/100,0,1);
  const speed=Math.sqrt(Math.max(.01,targetCarry*G/Math.sin(2*angle)));
  ball.velocity.set(Math.sin(aim)*Math.cos(angle)*speed,Math.sin(angle)*speed,-Math.cos(aim)*Math.cos(angle)*speed);
  ball.airborne=true;
  const wx=typeof windMph==='number'?windMph:(windMph?.x||0)*(windMph?.speed||0);
  const wz=typeof windMph==='number'?0:(windMph?.z||0)*(windMph?.speed||0);
  ball.windX=wx*.4889*.10;ball.windZ=wz*.4889*.10;
 }
 ball.active=true;ball.stopped=false;ball.inCup=false;ball.bounces=0;ball.firstLandingZ=null;ball.firstLandingX=null;
 return ball;
}
export function updateBall(ball,dt,surfaceAt,terrainAt){
 if(!ball.active){updateBallVisual(ball);return {stopped:true,inCup:ball.inCup};}
 const steps=Math.max(1,Math.ceil(dt/.008)),step=dt/steps;
 for(let i=0;i<steps;i++){
  const p=ball.mesh.position,v=ball.velocity,oldX=p.x,oldZ=p.z;
  if(ball.airborne){
   // Small aerodynamic damping plus a steady crosswind contribution.
   v.x+=ball.windX*.18*step;v.z+=ball.windZ*.18*step;v.multiplyScalar(Math.exp(-.0015*step));
   v.y-=G*step;p.addScaledVector(v,step);
   if(p.y<=SURFACE_Y+BALL_R){
    p.y=SURFACE_Y+BALL_R;
    if(ball.firstLandingZ===null){ball.firstLandingZ=p.z;ball.firstLandingX=p.x;}
    const landingSurface=surfaceAt?surfaceAt(p.x,p.z):null;
    if(landingSurface==='water'||landingSurface==='out'){
     ball.surface=landingSurface;ball.airborne=false;ball.active=false;ball.stopped=true;v.set(0,0,0);
     updateBallVisual(ball);return {stopped:true,inCup:false};
    }
    if(landingSurface)ball.surface=landingSurface;
    ball.bounces++;
    if(ball.bounces===1&&Math.abs(v.y)>2.0){v.y=Math.abs(v.y)*.24;v.x*=.78;v.z*=.78;}
    else{ball.airborne=false;v.y=0;v.x*=.76;v.z*=.76;}
   }
  }else{
   const terrain=terrainAt?terrainAt(p.x,p.z):null;
   if(terrain){v.x-=terrain.slopeX*G*step;v.z-=terrain.slopeZ*G*step;p.y=SURFACE_Y+terrain.height+BALL_R;}else{p.y=SURFACE_Y+BALL_R;}
   const friction=ball.surface==="green"?1.15:ball.surface==="sand"?6.5:ball.surface==="rough"?3.8:2.2;
   const speed=Math.hypot(v.x,v.z),next=Math.max(0,speed-friction*step),scale=speed>0?next/speed:0;
   v.x*=scale;v.z*=scale;p.addScaledVector(v,step);
   const nextTerrain=terrainAt?terrainAt(p.x,p.z):null;p.y=nextTerrain?SURFACE_Y+nextTerrain.height+BALL_R:SURFACE_Y+BALL_R;
   if(capture(ball,oldX,oldZ))return {stopped:true,inCup:true};
   if(next<.035){v.set(0,0,0);ball.active=false;ball.stopped=true;updateBallVisual(ball);return {stopped:true,inCup:false};}
  }
  if(!ball.airborne&&capture(ball,oldX,oldZ))return {stopped:true,inCup:true};
 }
 updateBallVisual(ball);
 return {stopped:false,inCup:false};
}
