import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

export const CLUBS={
  driver:{loft:11,maxCarry:245,roll:22,spin:.12},
  wood:{loft:15,maxCarry:215,roll:18,spin:.18},
  iron7:{loft:30,maxCarry:145,roll:8,spin:.42},
  wedge:{loft:48,maxCarry:92,roll:3,spin:.68},
  putter:{loft:2,maxCarry:28,roll:0,spin:.08}
};
export function createBall(scene){
  const mesh=new THREE.Mesh(new THREE.SphereGeometry(.22,20,16),new THREE.MeshStandardMaterial({color:0xf6f4e9,roughness:.3}));
  mesh.castShadow=true;mesh.position.set(0,.95,72);scene.add(mesh);
  return {mesh,velocity:new THREE.Vector3(),active:false,airborne:false,stopped:true,bounces:0,spin:0};
}
export function launchBall(ball,clubKey,power,aimDegrees,wind=0){
  const club=CLUBS[clubKey]||CLUBS.iron7;
  const radians=THREE.MathUtils.degToRad(aimDegrees);
  const speed=(club.maxCarry/9.8)*(power/100)*.78;
  const loft=THREE.MathUtils.degToRad(club.loft);
  ball.velocity.set(Math.sin(radians)*speed,Math.sin(loft)*speed, -Math.cos(radians)*speed);
  ball.velocity.x+=wind*.015;
  ball.active=true;ball.airborne=true;ball.stopped=false;ball.bounces=0;ball.spin=club.spin;
  return club;
}
export function updateBall(ball,dt){
  if(!ball.active)return {stopped:true};
  const steps=Math.max(1,Math.ceil(dt/.016));const step=dt/steps;
  for(let i=0;i<steps;i++){
    const p=ball.mesh.position,v=ball.velocity;
    if(ball.airborne){
      v.y-=9.81*step;
      v.x*=1-.025*step;v.z*=1-.025*step;
      p.addScaledVector(v,step);
      if(p.y<=.88){
        p.y=.88;ball.bounces++;
        if(Math.abs(v.y)>1.4&&ball.bounces<3){v.y=-v.y*.32;v.x*=.78;v.z*=.78;}
        else{ball.airborne=false;v.y=0;v.x*=.72;v.z*=.72;}
      }
    }else{
      const friction=ball.spin>.5?.89:.965;
      v.x*=Math.pow(friction,step*60);v.z*=Math.pow(friction,step*60);
      p.x+=v.x*step;p.z+=v.z*step;
      if(Math.hypot(v.x,v.z)<.12){v.set(0,0,0);ball.active=false;ball.stopped=true;return {stopped:true};}
    }
  }
  return {stopped:false};
}
