import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

export const HOLES = [
  { par:4, length:382, tee:[0,72], green:[0,-8], bend:0, water:false, bunker:true },
  { par:3, length:164, tee:[-8,68], green:[30,8], bend:18, water:true, bunker:true },
  { par:5, length:518, tee:[0,74], green:[-34,-22], bend:-22, water:true, bunker:true },
  { par:4, length:405, tee:[0,72], green:[-25,-5], bend:-12, water:false, bunker:true },
  { par:4, length:344, tee:[0,72], green:[26,-4], bend:15, water:false, bunker:true },
  { par:3, length:181, tee:[-18,64], green:[20,-10], bend:12, water:true, bunker:false },
  { par:5, length:535, tee:[0,74], green:[-20,-30], bend:-15, water:false, bunker:true },
  { par:4, length:397, tee:[0,72], green:[-30,-6], bend:-18, water:true, bunker:true },
  { par:4, length:366, tee:[0,72], green:[18,-8], bend:10, water:false, bunker:true }
];

const mat=(color,roughness=1)=>new THREE.MeshStandardMaterial({color,roughness});
function ellipse(parent,x,z,rx,rz,y,material,segments=48){
  const mesh=new THREE.Mesh(new THREE.CircleGeometry(1,segments),material);
  mesh.rotation.x=-Math.PI/2;mesh.position.set(x,y,z);mesh.scale.set(rx,rz,1);parent.add(mesh);return mesh;
}
function tree(parent,x,z,s=1){
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.2*s,1.8*s,7),mat(0x705035));
  trunk.position.set(x,.9*s,z);parent.add(trunk);
  const crown=new THREE.Mesh(new THREE.ConeGeometry(1.05*s,2.8*s,8),mat(0x244b32));
  crown.position.set(x,2.8*s,z);parent.add(crown);
}
function bunker(parent,x,z,rx,rz){
  ellipse(parent,x,z,rx,rz,.685,mat(0xd9c69b));
  ellipse(parent,x,z,rx*.83,rz*.78,.692,mat(0xe6d5ad));
}
export function buildCourse(scene,holeIndex){
  const group=new THREE.Group();group.name="CCC_GOLF_COURSE";
  const hole=HOLES[holeIndex];
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(250,220),mat(0x31563b));
  ground.rotation.x=-Math.PI/2;ground.position.y=.55;group.add(ground);
  // Layered rough and fairway corridor. The fairway bends subtly toward the green.
  ellipse(group,0,28,42,83,.58,mat(0x3b6945),64);
  const midX=hole.bend;
  const fairway=new THREE.Mesh(new THREE.CatmullRomCurve3([
    new THREE.Vector3(hole.tee[0],.63,hole.tee[1]),
    new THREE.Vector3(midX*.45,.63,42),
    new THREE.Vector3(midX,.63,18),
    new THREE.Vector3(hole.green[0],.63,hole.green[1])
  ]).getPoints(60).length>1?new THREE.ShapeGeometry((()=>{const s=new THREE.Shape();s.moveTo(hole.tee[0]-13,hole.tee[1]);s.quadraticCurveTo(midX-19,25,hole.green[0]-15,hole.green[1]);s.lineTo(hole.green[0]+15,hole.green[1]);s.quadraticCurveTo(midX+19,25,hole.tee[0]+13,hole.tee[1]);s.closePath();return s;})()):new THREE.PlaneGeometry(1,1),mat(0x548451));
  fairway.rotation.x=-Math.PI/2;fairway.position.y=.64;group.add(fairway);
  ellipse(group,hole.green[0],hole.green[1],12,10,.67,mat(0x78a96a),56);
  ellipse(group,hole.green[0],hole.green[1],4.2,3.5,.685,mat(0x91bd79),48);
  // Tee box and tee marker pair.
  ellipse(group,hole.tee[0],hole.tee[1],9,6,.66,mat(0x6d9a59));
  for(const x of [-3,3]){
    const marker=new THREE.Mesh(new THREE.ConeGeometry(.35,.65,5),mat(0xd6b66c));
    marker.position.set(hole.tee[0]+x,.95,hole.tee[1]);group.add(marker);
  }
  // Cup, flag stick, and flag.
  const cup=ellipse(group,hole.green[0],hole.green[1],.38,.38,.70,mat(0x172016),24);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,5.4,8),mat(0xf1eee4));
  pole.position.set(hole.green[0],3.35,hole.green[1]);group.add(pole);
  const flag=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshStandardMaterial({color:0xc7a24f,side:THREE.DoubleSide}));
  const verts=new Float32Array([0,0,0,2.2,-.25,0,0,-1.1,.08]);flag.geometry.setAttribute("position",new THREE.BufferAttribute(verts,3));flag.geometry.computeVertexNormals();flag.position.set(hole.green[0]+.04,5.8,hole.green[1]);group.add(flag);
  if(hole.bunker){bunker(group,hole.green[0]-15,hole.green[1]+7,5.8,3.4);bunker(group,hole.green[0]+15,hole.green[1]-3,5.2,3);}
  if(hole.water){
    const pond=ellipse(group,hole.green[0]+(hole.bend>0?-22:22),hole.green[1]+18,17,12,.62,new THREE.MeshStandardMaterial({color:0x315f65,metalness:.15,roughness:.18}));
    pond.userData.hazard="water";
  }
  // Framing trees around play corridors, leaving the landing and sight lines open.
  for(let i=0;i<26;i++){
    const side=i%2?1:-1;const z=-5+(i*9)%88;const x=side*(35+(i%3)*5);
    tree(group,x,z,.8+(i%4)*.12);
  }
  // Clubhouse sits behind the tee, outside the shot corridor.
  const house=new THREE.Mesh(new THREE.BoxGeometry(30,7,12),mat(0xddd4bf,.75));
  house.position.set(-48,4.05,76);group.add(house);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(32,1,14),mat(0x253a2d));
  roof.position.set(-48,8,76);group.add(roof);
  const terrace=new THREE.Mesh(new THREE.BoxGeometry(22,.35,8),mat(0xc3ad83));
  terrace.position.set(-48,.85,65);group.add(terrace);
  // Water boundary and distant landscape.
  const horizon=new THREE.Mesh(new THREE.PlaneGeometry(250,70),mat(0x274b3d));
  horizon.rotation.x=-Math.PI/2;horizon.position.set(0,.54,-105);group.add(horizon);
  scene.add(group);
  return group;
}
