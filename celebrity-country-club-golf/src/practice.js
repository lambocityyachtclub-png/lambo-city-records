import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Dedicated target range positioned beside the clubhouse, outside all nine playable holes.
const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
function ground(parent,x,z,w,d,y,color){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat(color));m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m;}
export function buildPracticeFacility(scene){
 const g=new THREE.Group();g.name="CCC_PRACTICE_FACILITY";
 ground(g,-190,245,116,310,-.06,0x426746);
 ground(g,-190,382,42,28,.012,0x9a927d);
 // Range lane stripes and distance plates create clear visual depth cues.
 for(let lane=-1;lane<=1;lane++){const stripe=ground(g,-190+lane*18,240,1.1,270,.006,0x78966a);stripe.material.transparent=true;stripe.material.opacity=.55;}
 for(const distance of [100,150,200,250]){
  const z=382-distance;
  const target=new THREE.Mesh(new THREE.CircleGeometry(7.8,48),mat(distance===150?0x8eb77c:0x668c67));target.rotation.x=-Math.PI/2;target.position.set(-190,.018,z);g.add(target);
  const ring=new THREE.Mesh(new THREE.RingGeometry(8,8.7,48),mat(0xd7b66b,.7));ring.rotation.x=-Math.PI/2;ring.position.set(-190,.025,z);g.add(ring);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,4,8),mat(0xe6ddca));post.position.set(-190,2,z);g.add(post);
  const flag=new THREE.Mesh(new THREE.BoxGeometry(2.4,1.1,.06),mat(0xd7b66b));flag.position.set(-188.8,3.4,z);g.add(flag);
 }
 // Three covered hitting bays with dividers and individual hitting mats.
 for(let bay=0;bay<3;bay++){
  const x=-218+bay*28,z=390;
  ground(g,x,z,22,17,.025,0x77776a);ground(g,x,z-3,8,5,.045,0x9b9b8b);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(22,.65,17),mat(0x263b2e));roof.position.set(x,9,z);g.add(roof);
  for(const dx of [-10,10])for(const dz of [-7,7]){const post=new THREE.Mesh(new THREE.BoxGeometry(.35,9,.35),mat(0xb9a77c));post.position.set(x+dx,4.5,z+dz);g.add(post);}
  const divider=new THREE.Mesh(new THREE.BoxGeometry(.35,3,15),mat(0x344b3a));divider.position.set(x+11.7,1.5,z);g.add(divider);
 }
 for(let i=0;i<8;i++){const x=-252+(i%2)*4,z=120+i*38;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,4,7),mat(0x70563c));trunk.position.set(x,2,z);g.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.4,9,7),mat(0x31583b));crown.position.set(x,4.6,z);g.add(crown);}
 scene.add(g);return g;
}
