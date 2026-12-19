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
 // Dedicated short-game academy tucked beside the range, away from the nine-hole fairways.
 // Putting green: a broad, contoured-looking oval with practice cups and distance markers.
 ground(g,-80,300,66,48,.006,0x789c68);
 const puttingOval=new THREE.Mesh(new THREE.CircleGeometry(23,64),mat(0x91b979));puttingOval.rotation.x=-Math.PI/2;puttingOval.position.set(-80,.018,300);g.add(puttingOval);
 for(const r of [5,10,15,20]){const ring=new THREE.Mesh(new THREE.RingGeometry(r,r+.16,64),mat(0xd7c995,.9));ring.rotation.x=-Math.PI/2;ring.position.set(-80,.026,300);g.add(ring);}
 for(const [x,z] of [[-80,300],[-91,296],[-69,304]]){const cup=new THREE.Mesh(new THREE.CircleGeometry(.22,24),mat(0x17231a));cup.rotation.x=-Math.PI/2;cup.position.set(x,.032,z);g.add(cup);const pin=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.4,8),mat(0xe6ddca));pin.position.set(x,1.2,z);g.add(pin);const flag=new THREE.Mesh(new THREE.BoxGeometry(1.1,.55,.04),mat(0xd7b66b));flag.position.set(x+.55,2,z);g.add(flag);}
 // Short-game green and apron for controlled chip and pitch shots.
 ground(g,-80,360,62,42,.004,0x607f4e);
 const chipGreen=new THREE.Mesh(new THREE.CircleGeometry(10,48),mat(0x91b979));chipGreen.rotation.x=-Math.PI/2;chipGreen.position.set(-80,.02,360);g.add(chipGreen);
 const chipTarget=new THREE.Mesh(new THREE.RingGeometry(2.5,2.8,40),mat(0xd7b66b));chipTarget.rotation.x=-Math.PI/2;chipTarget.position.set(-80,.03,360);g.add(chipTarget);
 // Practice bunker with a shaped sand bowl, fringe, and visible rake lines.
 const bunkerRim=new THREE.Mesh(new THREE.CircleGeometry(10.5,48),mat(0x526d45));bunkerRim.rotation.x=-Math.PI/2;bunkerRim.position.set(-80,.022,430);g.add(bunkerRim);
 const bunkerSand=new THREE.Mesh(new THREE.CircleGeometry(8.5,48),mat(0xd9c79e));bunkerSand.rotation.x=-Math.PI/2;bunkerSand.position.set(-80,.03,430);g.add(bunkerSand);
 for(let i=-3;i<=3;i++){const rake=new THREE.Mesh(new THREE.BoxGeometry(10,.015,.045),mat(0xc4b184));rake.position.set(-80,.045,430+i*1.8);g.add(rake);}
 const academyPath=ground(g,-80,386,7,140,.012,0xaaa18a);academyPath.material.transparent=true;academyPath.material.opacity=.8;
 for(const [x,z] of [[-116,300],[-44,300],[-116,360],[-44,360],[-116,430],[-44,430]]){const shrub=new THREE.Mesh(new THREE.SphereGeometry(2.2,10,8),mat(0x31583b));shrub.position.set(x,1.3,z);g.add(shrub);}
 for(let i=0;i<8;i++){const x=-252+(i%2)*4,z=120+i*38;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.2,.3,4,7),mat(0x70563c));trunk.position.set(x,2,z);g.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.4,9,7),mat(0x31583b));crown.position.set(x,4.6,z);g.add(crown);}
 scene.add(g);return g;
}
