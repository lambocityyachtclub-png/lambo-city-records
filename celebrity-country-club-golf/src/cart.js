import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

export function createGolfCart(scene){
 const root=new THREE.Group();root.name="CCC electric golf cart";
 const ivory=new THREE.MeshStandardMaterial({color:0xe9e2d0,roughness:.34,metalness:.18});
 const green=new THREE.MeshStandardMaterial({color:0x183d2c,roughness:.42,metalness:.12});
 const dark=new THREE.MeshStandardMaterial({color:0x18201b,roughness:.72});
 const glass=new THREE.MeshStandardMaterial({color:0x8eb5b5,roughness:.18,metalness:.15,transparent:true,opacity:.28});
 const gold=new THREE.MeshStandardMaterial({color:0xc7a45d,metalness:.72,roughness:.25});
 const rubber=new THREE.MeshStandardMaterial({color:0x111513,roughness:.9});
 function part(geometry,material,x,y,z){const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;root.add(mesh);return mesh;}
 part(new THREE.BoxGeometry(2.35,.28,4.05),green,0,.85,0);
 part(new THREE.BoxGeometry(2.22,.22,1.25),ivory,0,1.08,-1.15);
 part(new THREE.BoxGeometry(2.22,.22,1.25),ivory,0,1.08,.95);
 part(new THREE.BoxGeometry(2.1,.12,1.75),dark,0,1.22,.0);
 // Two seats and a visible passenger seat establish a two-person club cart.
 for(const z of [-.78,.78]){
  part(new THREE.BoxGeometry(.88,.2,.78),dark,-.52,1.28,z);
  part(new THREE.BoxGeometry(.88,.68,.18),green,-.52,1.64,z+.28);
 }
 part(new THREE.BoxGeometry(2.3,.12,1.35),ivory,0,2.55,-.35);
 for(const x of [-1,1]){
  part(new THREE.CylinderGeometry(.045,.045,1.38,10),gold,x*.96,1.91,-.9);
  part(new THREE.CylinderGeometry(.045,.045,1.38,10),gold,x*.96,1.91,.25);
  part(new THREE.BoxGeometry(.07,1.3,.07),gold,x*.96,1.91,-.9);
  part(new THREE.BoxGeometry(.07,1.3,.07),gold,x*.96,1.91,.25);
  part(new THREE.BoxGeometry(.94,.72,.035),glass,x*.49,2.03,-.31);
 }
 part(new THREE.BoxGeometry(2.1,.07,.08),gold,0,1.5,-1.7);
 part(new THREE.BoxGeometry(2.1,.07,.08),gold,0,1.5,1.45);
 const wheels=[];
 for(const x of [-1.19,1.19])for(const z of [-1.25,1.25]){
  const wheel=part(new THREE.CylinderGeometry(.43,.43,.22,18),rubber,x, .55,z);
  wheel.rotation.z=Math.PI/2;wheels.push(wheel);
  part(new THREE.CylinderGeometry(.22,.22,.235,12),gold,x,.55,z).rotation.z=Math.PI/2;
 }
 for(const x of [-.76,.76])part(new THREE.BoxGeometry(.22,.12,.09),gold,x,1.06,-2.06);
 part(new THREE.BoxGeometry(.6,.14,.06),gold,0,1.05,2.04);
 root.visible=false;scene.add(root);
 return {root,wheels,speed:0,heading:0,active:false,maxSpeed:12};
}
export function updateGolfCart(cart,dt,input,readLie){
 const throttle=(input.forward?1:0)-(input.reverse?1:0);
 const steering=(input.right?1:0)-(input.left?1:0);
 const accel=throttle>0?7:throttle<0?5:0;
 cart.speed+=throttle*accel*dt;
 if(!throttle)cart.speed*=Math.pow(.12,dt);
 cart.speed=THREE.MathUtils.clamp(cart.speed,-4,cart.maxSpeed);
 const grip=Math.min(1,Math.abs(cart.speed)/3);
 cart.heading+=steering*1.65*grip*dt*(cart.speed<0?-1:1);
 const nextX=cart.root.position.x+Math.sin(cart.heading)*cart.speed*dt;
 const nextZ=cart.root.position.z-Math.cos(cart.heading)*cart.speed*dt;
 const lie=readLie(nextX,nextZ);
 if(lie==="water"||lie==="out"){cart.speed=0;}
 else{
  cart.root.position.x=nextX;cart.root.position.z=nextZ;
  if(lie==="rough"||lie==="sand")cart.speed*=.985;
 }
 cart.root.rotation.y=cart.heading;
 for(const wheel of cart.wheels)wheel.rotation.x-=cart.speed*dt/.43;
 return cart.speed;
}
