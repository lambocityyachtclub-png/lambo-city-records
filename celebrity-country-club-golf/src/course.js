import * as THREE from "https://unpkg.com/three@0.160.0/build/three.module.js";

// Course geometry and gameplay share one unit: one world unit equals one yard.
export const HOLES = [
 {name:"The Welcome",par:4,length:382,tee:[0,382],green:[0,0],width:34,bend:0,hazards:[{type:"bunker",x:-19,z:65,r:9},{type:"bunker",x:17,z:28,r:8}]},
 {name:"Palm Reach",par:3,length:164,tee:[-8,164],green:[8,0],width:30,bend:8,hazards:[{type:"water",x:-18,z:34,w:28,d:36}]},
 {name:"Golden Bend",par:5,length:518,tee:[0,518],green:[35,0],width:39,bend:28,hazards:[{type:"bunker",x:18,z:285,r:11},{type:"water",x:53,z:120,w:34,d:48}]},
 {name:"The Orchard",par:4,length:405,tee:[0,405],green:[-25,0],width:34,bend:-20,hazards:[{type:"bunker",x:-42,z:80,r:9}]},
 {name:"Island Crown",par:4,length:344,tee:[0,344],green:[26,0],width:34,bend:17,hazards:[{type:"water",x:4,z:38,w:68,d:54}]},
 {name:"Windward",par:3,length:181,tee:[-18,181],green:[20,0],width:32,bend:12,hazards:[{type:"water",x:0,z:48,w:30,d:35}]},
 {name:"Clubhouse Run",par:5,length:535,tee:[0,535],green:[-20,0],width:40,bend:-18,hazards:[{type:"bunker",x:-39,z:115,r:10}]},
 {name:"The Long Table",par:4,length:397,tee:[0,397],green:[-30,0],width:36,bend:-20,hazards:[{type:"water",x:-4,z:70,w:30,d:42},{type:"bunker",x:-48,z:35,r:8}]},
 {name:"Celebrity Finish",par:4,length:366,tee:[0,366],green:[18,0],width:36,bend:12,hazards:[{type:"water",x:0,z:38,w:58,d:38},{type:"bunker",x:-25,z:16,r:8}]}
];
const material=(color,roughness=1,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function patch(parent,x,z,w,d,y,mat){
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m;
}
function circle(parent,x,z,r,y,mat,segments=40){
 const m=new THREE.Mesh(new THREE.CircleGeometry(r,segments),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;parent.add(m);return m;
}
function ribbon(points,width){
 const verts=[],indices=[];
 for(let i=0;i<points.length;i++){
  const prev=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)];
  const dx=next.x-prev.x,dz=next.z-prev.z,len=Math.hypot(dx,dz)||1;
  const nx=-dz/len*width/2,nz=dx/len*width/2;
  verts.push(points[i].x+nx,.012,points[i].z+nz,points[i].x-nx,.012,points[i].z-nz);
  if(i<points.length-1){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(verts,3));g.setIndex(indices);g.computeVertexNormals();return g;
}
function tree(parent,x,z,s=1){
 const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22*s,.3*s,2.4*s,7),material(0x705035));trunk.position.set(x,1.2*s,z);trunk.castShadow=true;parent.add(trunk);
 const crown=new THREE.Mesh(new THREE.SphereGeometry(2.1*s,9,7),material(0x31583b));crown.position.set(x,3.1*s,z);crown.castShadow=true;parent.add(crown);
}
export function greenTerrainAt(h,x,z){
 const dx=x-h.green[0],dz=z-h.green[1],r=Math.hypot(dx,dz);
 if(r>=15)return null;
 const sx=Math.sin(dx*.17),cx=Math.cos(dx*.17),sz=Math.sin(dz*.14),cz=Math.cos(dz*.14);
 const base=.11*sx*cz+.0008*dx-.0004*dz;
 const bx=.0187*cx*cz+.0008,bz=-.0154*sx*sz-.0004;
 const t=r/15,fade=1-t*t*(3-2*t),fadeSlope=r>0?-6*t*(1-t)/15:0;
 return {height:base*fade,slopeX:bx*fade+base*fadeSlope*(r?dx/r:0),slopeZ:bz*fade+base*fadeSlope*(r?dz/r:0)};
}
function contouredGreen(parent,h){
 const positions=[[h.green[0],.012,h.green[1]]],indices=[],rings=12,segments=64;
 for(let ring=1;ring<=rings;ring++)for(let i=0;i<segments;i++){
  const a=i/segments*Math.PI*2,r=15*ring/rings,x=h.green[0]+Math.cos(a)*r,z=h.green[1]+Math.sin(a)*r,t=greenTerrainAt(h,x,z);
  positions.push([x,.012+(t?.height||0),z]);
 }
 for(let i=0;i<segments;i++)indices.push(0,1+(i+1)%segments,1+i);
 for(let ring=1;ring<rings;ring++)for(let i=0;i<segments;i++){
  const a=1+(ring-1)*segments+i,b=1+(ring-1)*segments+(i+1)%segments,cx=1+ring*segments+i,d=1+ring*segments+(i+1)%segments;
  indices.push(a,b,cx,b,d,cx);
 }
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions.flat(),3));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new THREE.Mesh(geo,material(0x91b979));mesh.receiveShadow=true;parent.add(mesh);
}
function bunker(parent,x,z,r){
 circle(parent,x,z,r*1.18,.012,material(0x526d45));
 circle(parent,x,z,r,.018,material(0xd9c79e));
 const rakeMat=material(0xc4b184,.95);
 for(let i=-2;i<=2;i++){
  const line=new THREE.Mesh(new THREE.BoxGeometry(r*1.35,.012,.045),rakeMat);
  line.position.set(x,.034,z+i*r*.27);
  parent.add(line);
 }
}

function buildCoastalEdge(parent,h,index){
 // Original coastal scenery inspired by Southern California bluffs; it is not a copy of a real hole layout.
 const zStart=-170,zEnd=h.length+170,edgeOffsets=[0,12,-8,18,-14,8,24,-4,10],edgeX=128+edgeOffsets[index],steps=56,vertices=[],indices=[];
 for(let i=0;i<=steps;i++){
  const t=i/steps,z=zStart+(zEnd-zStart)*t;
  const x=edgeX+Math.sin(t*13.2)*2.1+Math.sin(t*31.7)*.9;
  const top=.15+Math.sin(t*17.4)*.35;
  vertices.push(x,top,z,x+2,-16.8,z);
  if(i<steps){const a=i*2;indices.push(a,a+1,a+2,a+1,a+3,a+2);}
 }
 const cliffGeo=new THREE.BufferGeometry();
 cliffGeo.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));
 cliffGeo.setIndex(indices);cliffGeo.computeVertexNormals();
 const cliff=new THREE.Mesh(cliffGeo,new THREE.MeshStandardMaterial({color:0x766b59,roughness:1,side:THREE.DoubleSide}));
 cliff.receiveShadow=true;parent.add(cliff);
 // A narrow native-grass bluff cap softens the transition from the course to the cliff edge.
 patch(parent,edgeX+5,(zStart+zEnd)/2,10,zEnd-zStart,.025,material(0x667b55,.98));
 // Pacific water sits below the bluff, with a distant uninterrupted horizon.
 const ocean=new THREE.Mesh(new THREE.PlaneGeometry(1250,zEnd-zStart+420),new THREE.MeshStandardMaterial({color:0x286f83,roughness:.24,metalness:.16}));
 ocean.rotation.x=-Math.PI/2;ocean.position.set(760,-16.82,(zStart+zEnd)/2);ocean.receiveShadow=true;parent.add(ocean);
 // Pale surf and subtle water glints add scale without creating distracting geometry.
 const foamMat=new THREE.LineBasicMaterial({color:0xc4d9d4,transparent:true,opacity:.22});
 parent.userData.surfLines=[];
 for(let i=0;i<15;i++){
  const z=zStart+24+i*(zEnd-zStart-48)/14,points=[];
  for(let j=0;j<=24;j++){
   const t=j/24,x=edgeX+18+t*175;
   points.push(new THREE.Vector3(x,-16.72,z+Math.sin(t*8+i*.7)*1.25));
  }
  const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),foamMat.clone());line.userData.phase=i*.71;parent.userData.surfLines.push(line);parent.add(line);
 }
 // Wind-shaped coastal pines and low scrub frame the vista without blocking play.
 for(let i=0;i<7;i++){
  const z=zStart+38+i*(zEnd-zStart-76)/6,x=edgeX-4+(i%2)*5;
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,5.2,7),material(0x70563c));
  trunk.position.set(x,2.55,z);trunk.rotation.z=.09;trunk.castShadow=true;parent.add(trunk);
  for(let layer=0;layer<3;layer++){
   const crown=new THREE.Mesh(new THREE.SphereGeometry(1,9,7),material(0x45664b));
   crown.scale.set(2.9-layer*.35,.48,1.05-layer*.12);
   crown.position.set(x+1.1+layer*.25,4.45-layer*.65,z);crown.castShadow=true;parent.add(crown);
  }
 }
 for(let i=0;i<24;i++){
  const t=i/23,z=zStart+18+t*(zEnd-zStart-36),x=edgeX-2+Math.sin(i*4.1)*3;
  const shrub=new THREE.Mesh(new THREE.SphereGeometry(.8+(i%3)*.25,7,6),material(i%2?0x667b52:0x7a8056));
  shrub.scale.set(1.5,.55,1.05);shrub.position.set(x,.48,z);parent.add(shrub);
 }
}

export function buildCourse(scene,index){
 const h=HOLES[index],g=new THREE.Group();g.name="CCC_GOLF_HOLE_"+(index+1);
 patch(g,0,h.length/2,Math.max(220,h.width*5),h.length+150,-.08,material(0x34553a));
 // Landing corridor bends gently while keeping the tee-to-green distance true to the scorecard.
 const pts=[];
 for(let i=0;i<=32;i++){const t=i/32;const bend=h.bend*Math.sin(Math.PI*t*.78);pts.push(new THREE.Vector3(h.tee[0]+(h.green[0]-h.tee[0])*t+bend,0,h.tee[1]+(h.green[1]-h.tee[1])*t));}
 const fairway=new THREE.Mesh(ribbon(pts,h.width),material(0x67945b));fairway.receiveShadow=true;g.add(fairway);
 const cartPts=pts.map((p,i)=>{const prev=pts[Math.max(0,i-1)],next=pts[Math.min(pts.length-1,i+1)];const dx=next.x-prev.x,dz=next.z-prev.z,len=Math.hypot(dx,dz)||1;return new THREE.Vector3(p.x+(dz/len)*(h.width*1.3+10),0,p.z-(dx/len)*(h.width*.92+5));});
 const cartPath=new THREE.Mesh(ribbon(cartPts,3.2),material(0xa6a18f,.96));cartPath.receiveShadow=true;g.add(cartPath);
 patch(g,h.tee[0],h.tee[1],25,19,.012,material(0x83a96b));
 contouredGreen(g,h);
 circle(g,h.green[0],h.green[1],.059,.016,material(0x111713),24);
 // Flagstick is 7 feet high; all dimensions are in yards.
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.018,.022,7/3,8),material(0xf1eee4));pole.position.set(h.green[0],7/6,h.green[1]);pole.castShadow=true;g.add(pole);
 const flagGeo=new THREE.BufferGeometry();flagGeo.setAttribute("position",new THREE.Float32BufferAttribute([0,2.2,0,1.25,1.85,0,0,1.5,0],3));flagGeo.computeVertexNormals();
 const flag=new THREE.Mesh(flagGeo,new THREE.MeshStandardMaterial({color:0xc7a24f,side:THREE.DoubleSide}));flag.name="course-flag";flag.position.set(h.green[0]+.025,1.9,h.green[1]);g.add(flag);g.userData.flag=flag;
 for(const hz of h.hazards||[]){
  if(hz.type==="bunker")bunker(g,hz.x,hz.z,hz.r);
  else{
   patch(g,hz.x,hz.z,hz.w+4,hz.d+4,.008,material(0x8b9970,.95));
   const pond=patch(g,hz.x,hz.z,hz.w,hz.d,.014,new THREE.MeshStandardMaterial({color:0x326b78,roughness:.16,metalness:.18}));pond.userData.hazard='water';
   const glint=new THREE.Mesh(new THREE.PlaneGeometry(hz.w*.34,.12),new THREE.MeshBasicMaterial({color:0x9bc5c0,transparent:true,opacity:.35}));glint.rotation.x=-Math.PI/2;glint.position.set(hz.x-hz.w*.12,.02,hz.z);g.add(glint);
  }
 }
 // Trees frame the hole outside the playable corridor and avoid the green/landing zones.
 for(const side of [-1,1])for(let i=0;i<9;i++){
  const t=.12+i*.095,z=h.tee[1]+(h.green[1]-h.tee[1])*t;
  const x=h.tee[0]+(h.green[0]-h.tee[0])*t+h.bend*Math.sin(Math.PI*t*.78)+side*(h.width*.85+8+(i%3)*3);
  tree(g,x,z,.85+(i%3)*.12);
 }
 // Tee markers.
 for(const dx of [-3,3]){const m=new THREE.Mesh(new THREE.SphereGeometry(.42,10,8),material(0xd3b16b,.35,.3));m.position.set(h.tee[0]+dx,.35,h.tee[1]);g.add(m);}
 // Clubhouse behind the tee; visible but outside the playing corridor.
 const hx=-h.width-35,hz=h.tee[1]+22;
 const house=new THREE.Mesh(new THREE.BoxGeometry(34,7,14),material(0xd8cfbb,.8));house.position.set(hx,3.5,hz);house.castShadow=true;house.receiveShadow=true;g.add(house);
 const plinth=new THREE.Mesh(new THREE.BoxGeometry(35,.65,15),material(0x9c927e));plinth.position.set(hx,.33,hz);g.add(plinth);
 const roof=new THREE.Mesh(new THREE.BoxGeometry(37,1.1,16),material(0x263b2e));roof.position.set(hx,7.55,hz);roof.castShadow=true;g.add(roof);
 const canopy=new THREE.Mesh(new THREE.BoxGeometry(15,.45,4.2),material(0x263b2e));canopy.position.set(hx,5.4,hz+9);g.add(canopy);
 const glass= new THREE.MeshStandardMaterial({color:0x35565a,roughness:.18,metalness:.12});
 for(const side of [-1,1])for(let i=0;i<3;i++){
  const win=new THREE.Mesh(new THREE.BoxGeometry(4.1,3.2,.16),glass);win.position.set(hx+side*(6+i*5),3.9,hz+7.08);g.add(win);
  const mullion=new THREE.Mesh(new THREE.BoxGeometry(.12,3.25,.2),material(0xb9a77c,.45,.25));mullion.position.set(hx+side*(6+i*5),3.9,hz+7.2);g.add(mullion);
 }
 const door=new THREE.Mesh(new THREE.BoxGeometry(2.2,4.3,.2),glass);door.position.set(hx,2.5,hz+7.1);g.add(door);
 for(const dx of [-6,6]){const column=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,5.3,10),material(0xe6ddca));column.position.set(hx+dx,2.7,hz+9.1);g.add(column);}
 const sign=new THREE.Mesh(new THREE.BoxGeometry(12,1.25,.35),material(0x17271d,.55,.25));sign.position.set(hx,6.15,hz+7.2);g.add(sign);
 const goldLetters=new THREE.Mesh(new THREE.BoxGeometry(8,.18,.12),material(0xd7b66b,.3,.55));goldLetters.position.set(hx,6.18,hz+7.42);g.add(goldLetters);
 // Paved cart path and low ornamental planting create a deliberate arrival edge.
 const path=patch(g,hx+21,hz+5,18,5,.018,material(0x9d9a87,.95));path.rotation.z=0;
 for(const dx of [-9,9]){const planter=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.8,.65,12),material(0x6c7055));planter.position.set(hx+dx,.34,hz+12);g.add(planter);const shrub=new THREE.Mesh(new THREE.SphereGeometry(1.15,10,8),material(0x426a43));shrub.position.set(hx+dx,1.2,hz+12);g.add(shrub);}
 buildCoastalEdge(g,h,index);
 scene.add(g);return g;
}
