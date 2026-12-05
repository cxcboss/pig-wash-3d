import * as T from 'three';
import { MeshBVH,acceleratedRaycast } from 'three-mesh-bvh';
const vec=()=>new T.Vector3();
const UP=new T.Vector3(0,1,0);
const GOLDEN=2.39996323;
const RANGE=7;
const JETS=25,SEGMENTS=3;
const rim=.49;
function poolHeight(p){return (p.x/1.64)**2+(p.z/1.47)**2<1?.17:-.055}
function colliderFilter(o){return o.isMesh&&!o.isInstancedMesh&&!o.material.transparent&&o.geometry.type!=='PlaneGeometry'}

// The emitted direction, end of each filament and impact all use the same first-hit ray.
export function createSpray(scene,bath,webgl){
 const room=bath.contact.parent;
 const rig=new T.Group();scene.add(rig);rig.visible=false;
 const enamel=new T.MeshStandardMaterial({color:'#457f79',roughness:.26,metalness:.16});
 const brass=new T.MeshStandardMaterial({color:'#d4a864',roughness:.25,metalness:.55});
 const holes=new T.MeshStandardMaterial({color:'#28575a',roughness:.34});
 function cylinder(top,bottom,height,y,mat){
  const o=new T.Mesh(new T.CylinderGeometry(top,bottom,height,24),mat);o.position.y=y;rig.add(o);return o;
 }
 cylinder(.145,.079,.16,-.084,enamel);cylinder(.148,.143,.042,-.011,brass);cylinder(.136,.137,.012,.012,holes);
 cylinder(.067,.062,.36,-.29,enamel);cylinder(.074,.069,.044,-.47,brass);
 // Mist stays around the contact point. Alpha falls off continuously into the scene.
 const mistCanvas=document.createElement('canvas');mistCanvas.width=mistCanvas.height=64;
 const mc=mistCanvas.getContext('2d'),gradient=mc.createRadialGradient(32,32,0,32,32,31);
 gradient.addColorStop(0,'rgba(240,255,254,.70)');gradient.addColorStop(.36,'rgba(217,247,247,.34)');gradient.addColorStop(1,'rgba(201,242,245,0)');mc.fillStyle=gradient;mc.fillRect(0,0,64,64);
 const mistMap=new T.CanvasTexture(mistCanvas),mist=[];
 if(webgl)for(let i=0;i<20;i++){const o=new T.Sprite(new T.SpriteMaterial({map:mistMap,transparent:true,depthWrite:false,opacity:.16}));o.visible=false;scene.add(o);mist.push({o,life:0,origin:vec(),drift:vec(),span:.3,scale:.1})}
 let mistIndex=0;
 const dots=[];for(let i=0;i<JETS;i++){
  const r=Math.sqrt(i/(JETS-1)),a=i*GOLDEN;const x=Math.cos(a)*r,y=Math.sin(a)*r;dots.push([x,y]);
  const o=new T.Mesh(new T.SphereGeometry(.009,7,5),brass);o.position.set(x*.112,.017,y*.112);o.scale.y=.38;rig.add(o);
 }
 const hose=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([vec(),new T.Vector3(.12,-.10,.18),new T.Vector3(.55,-.24,.57),new T.Vector3(3.7,-.42,2)]),23,.033,8,false),enamel);scene.add(hose);
 function instances(geometry,mat,count){const mesh=new T.InstancedMesh(geometry,mat,count);mesh.frustumCulled=false;mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);mesh.count=0;scene.add(mesh);return mesh}
 const filaments=instances(new T.CylinderGeometry(.86,1,1,6,1),new T.MeshBasicMaterial({color:'#aadce5',transparent:true,opacity:.48,depthWrite:false}),JETS*SEGMENTS);
 const glints=instances(new T.CylinderGeometry(.38,1,1,5,1),new T.MeshBasicMaterial({color:'#e0fbff',transparent:true,opacity:.80,depthWrite:false}),JETS*3);
 const beads=instances(new T.SphereGeometry(1,8,6),new T.MeshStandardMaterial({roughness:.19,metalness:.14,transparent:true,opacity:.81}),180);
 const circle=new T.RingGeometry(.90,1,42);circle.rotateX(-Math.PI/2);
 const waves=instances(circle,new T.MeshBasicMaterial({color:'#c6f6df',side:T.DoubleSide,transparent:true,opacity:.49,depthWrite:false}),44);
 const markGeo=new T.CircleGeometry(1,32);markGeo.rotateX(-Math.PI/2);
 const wet=instances(markGeo,new T.MeshStandardMaterial({color:'#80978a',side:T.DoubleSide,roughness:.14,metalness:.16,transparent:true,opacity:.24,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),64);
 const gauze=document.createElement('canvas');gauze.width=128;gauze.height=192;
 const gc=gauze.getContext('2d');let seed=7841;const noise=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<300;i++){let x=noise()*128,y=noise()*192;gc.strokeStyle='rgba(211,247,251,'+(.09+noise()*.24)+')';gc.lineWidth=.45+noise()*1.1;gc.beginPath();gc.moveTo(x,y);gc.quadraticCurveTo(x+.5,y+5,x+.74,y+8+noise()*24);gc.stroke()}
 const flowMap=new T.CanvasTexture(gauze);flowMap.wrapT=T.RepeatWrapping;
 const veil=new T.Mesh(new T.CylinderGeometry(1,.39,1,25,3,true),new T.MeshBasicMaterial({map:flowMap,transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide}));veil.visible=false;if(webgl)scene.add(veil);
 const solids=[],moving=[];
 let shell=null,previousAspect=-1;
 function prepare(aspect){
  if(Math.abs(aspect-previousAspect)<.001)return;previousAspect=aspect;
  if(shell){shell.geometry.dispose();shell.material.dispose()}
  solids.length=moving.length=0;let coordinates=[],indices=[];
  room.traverse(o=>{
   if(!colliderFilter(o))return;
   let parent=o;while(parent&&parent!==room&&!parent.userData.sprayMover)parent=parent.parent;
   if(parent?.userData.sprayMover){moving.push(o);return}
   const g=o.geometry,p=g.attributes.position,start=coordinates.length/3,tmp=vec();
   for(let i=0;i<p.count;i++){tmp.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);coordinates.push(tmp.x,tmp.y,tmp.z)}
   if(g.index){for(const i of g.index.array)indices.push(start+i)}else for(let i=0;i<p.count;i++)indices.push(start+i);
  });
  const geometry=new T.BufferGeometry();geometry.setAttribute('position',new T.Float32BufferAttribute(coordinates,3));geometry.setIndex(indices);
  geometry.boundsTree=new MeshBVH(geometry);shell=new T.Mesh(geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));
  shell.raycast=acceleratedRaycast;solids.push(shell,...moving);
 }
 const ray=new T.Raycaster();ray.firstHitOnly=true;
 const unit=vec(),aPos=vec(),bPos=vec(),right=vec(),up=vec(),dir=vec(),aim=vec(),normal=vec(),temp=vec(),center=vec(),source=vec();
 const matrix=new T.Object3D(),col=new T.Color(),normalMatrix=new T.Matrix3();
 const shots=Array.from({length:JETS},()=>({start:vec(),end:vec(),n:vec(),kind:'air',path:Array.from({length:SEGMENTS+1},vec),pieces:0}));
 const flight=vec(),nextPoint=vec();
 const castHits=[],planeNormal=new T.Vector3(0,1,0);
 const marks=[],rings=[],drops=[];
 let nextDrop=0,nextRing=0,nextMark=0,emit=0,lastMark=-1;
 function surfacePoint(origin,direction,max,skin,all){
  ray.set(origin,direction);ray.near=.00002;ray.far=max;castHits.length=0;
  ray.intersectObject(skin,false,castHits);
  if(all&&solids.length)ray.intersectObjects(solids,false,castHits);
  const h=castHits[0];let distance=h?h.distance:max,kind=h?(h.object===skin?'body':'solid'):'air';
  if(h){normalMatrix.getNormalMatrix(h.object.matrixWorld);normal.copy(h.face.normal).applyNormalMatrix(normalMatrix);if(normal.dot(direction)>0)normal.negate()}
  else normal.copy(planeNormal);
  if(direction.y<-.001){
   for(const level of [.171,-.055]){
    const t=(level-origin.y)/direction.y;if(t<=.006||t>=distance)continue;
    temp.copy(origin).addScaledVector(direction,t);
    const onDais=(temp.x/1.64)**2+(temp.z/1.47)**2<=1;
    if(level>0&&!onDais||level<0&&onDais)continue;
    distance=t;kind=level>0?'stone':'pool';normal.copy(planeNormal);
   }
  }
  temp.copy(origin).addScaledVector(direction,distance);
  return kind;
 }
 function aimAt(viewRay,skin,cameraRight,cameraUp,cameraForward,t){
  // Move into the courtyard before testing. The orthographic camera itself is far outside it.
  aPos.copy(viewRay.origin).addScaledVector(viewRay.direction,13);
  const type=surfacePoint(aPos,viewRay.direction,9,skin,true);aim.copy(temp);
  if(type==='air')aim.copy(aPos).addScaledVector(viewRay.direction,5);
  source.copy(aim).addScaledVector(cameraRight,.96).addScaledVector(cameraUp,-.63);
  source.addScaledVector(cameraForward,-Math.max(1.7,3.3-source.z));source.y=Math.max(.60,source.y);
  dir.copy(aim).sub(source).normalize();right.crossVectors(UP,dir).normalize();up.crossVectors(dir,right).normalize();
  for(let i=0;i<JETS;i++){
   const [x,y]=dots[i],s=shots[i];s.start.copy(source).addScaledVector(right,x*.110).addScaledVector(up,y*.110);
   const flutter=.009*Math.sin(t*19+i*8);
   bPos.copy(aim).addScaledVector(right,x*(rim+flutter)).addScaledVector(up,y*(rim*.83+flutter));
   flight.copy(bPos).sub(s.start);const length=flight.length(),range=Math.min(RANGE,length+1.05),drop=.027;
   flight.divideScalar(length);flight.y+=drop*length;
   s.path[0].copy(s.start);s.pieces=0;s.kind='air';
   for(let k=1;k<=SEGMENTS;k++){
    const travel=range*k/SEGMENTS;nextPoint.copy(s.start).addScaledVector(flight,travel);nextPoint.y-=drop*travel*travel;
    const previous=s.path[k-1];unit.copy(nextPoint).sub(previous);const interval=unit.length();unit.divideScalar(interval);
    s.kind=surfacePoint(previous,unit,interval,skin,true);s.path[k].copy(temp);s.pieces=k;
    if(s.kind!=='air'){s.n.copy(normal);s.path[k].addScaledVector(unit,-Math.min(previous.distanceTo(s.path[k])*.48,s.kind==='body'?.023:.004));break}
   }
   s.end.copy(s.path[s.pieces]);
  }
  return shots;
 }
 function stamp(list,index,limit,value){list[index%limit]=value}
 function ripple(p){if(Math.abs(p.x)>8||Math.abs(p.z)>8)return;stamp(rings,nextRing++,44,{p:p.clone(),life:0,span:.58+Math.random()*.28})}
 function dampMark(p,n,dirty){
  if(webgl&&n.y>.96&&Math.abs(p.y-.17)<.04&&(p.x/1.53)**2+(p.z/1.38)**2<1){bath.wetAt(p,dirty);return}
  if(n.y<-.25)return;
  const last=marks.find(m=>m.p.distanceToSquared(p)<.022&&m.n.dot(n)>.85);
  if(last){last.age=0;last.size=Math.min(.27,last.size+.008);return}
  stamp(marks,nextMark++,64,{p:p.clone(),n:n.clone(),size:.10+.06*Math.random(),age:0,dirty});
 }
 function drop(p,v,color,size,life){stamp(drops,nextDrop++,180,{p:p.clone(),v:v.clone(),color,size,life})}
 function sprayDrop(s,dirty){
  if(mist.length&&Math.random()<.42){const m=mist[mistIndex++%mist.length];m.life=m.span=.22+Math.random()*.19;m.origin.copy(s.end);m.drift.copy(s.n).multiplyScalar(.26+Math.random()*.28);m.drift.x+=(Math.random()-.5)*.52;m.drift.y+=.32;m.scale=.07+Math.random()*.09;m.o.visible=true}
  const incoming=vec().subVectors(s.end,s.path[s.pieces-1]).normalize();
  const v=incoming.addScaledVector(s.n,-incoming.dot(s.n)).multiplyScalar(1.05+Math.random()*.8);
  v.x+=(Math.random()-.5)*1.45;v.z+=(Math.random()-.5)*1.45;v.y+=.25+Math.random()*.92;
  v.addScaledVector(s.n,.72+Math.random()*1.0);if(v.dot(s.n)<0)v.reflect(s.n);
  drop(s.end,v,dirty&&Math.random()<.32?'#a67b52':Math.random()>.47?'#d7f4ee':'#89cad1',.010+Math.random()*.022,.35+Math.random()*.42);
 }
 function segment(mesh,i,a,b,r){
  unit.copy(b).sub(a);const length=unit.length();matrix.position.copy(a).lerp(b,.5);
  matrix.quaternion.setFromUnitVectors(UP,unit.multiplyScalar(1/Math.max(.0001,length)));
  matrix.scale.set(r,length,r);matrix.updateMatrix();mesh.setMatrixAt(i,matrix.matrix);
 }
 function frame(dt,t,on,dirty){
  rig.visible=hose.visible=on;veil.visible=on;
  for(const m of mist){m.life-=dt;if(m.life<=0){m.o.visible=false;continue}const age=m.span-m.life,u=age/m.span;m.o.position.copy(m.origin).addScaledVector(m.drift,age);m.o.scale.setScalar(m.scale*(.8+1.6*u));m.o.material.opacity=.33*Math.sin(Math.PI*u)}
  filaments.count=0;glints.count=on?JETS*3:0;
  if(on){
   rig.position.copy(source);rig.quaternion.setFromUnitVectors(UP,dir);hose.position.copy(source).addScaledVector(dir,-.49);
   if(webgl){
    const core=Math.min(1.02,...shots.map(s=>s.start.distanceTo(s.end)*.64)),width=.116+core*.12;
    veil.position.copy(source).addScaledVector(dir,core*.5);veil.quaternion.copy(rig.quaternion);veil.scale.set(width,core,width);flowMap.offset.y=-t*3.9;
   }
   emit+=dt*105;let spawn=Math.min(12,Math.floor(emit));emit-=Math.floor(emit);
   for(let i=0;i<JETS;i++){
    const s=shots[i],width=(i===0?.011:.0065)*(1+.18*Math.sin(i+t*26));
    for(let j=0;j<s.pieces;j++)segment(filaments,filaments.count++,s.path[j],s.path[j+1],width*(1-j*.14));
    for(let k=0;k<3;k++){
     const phase=(t*(2.7+(i%4)*.17)+i*.618+k/3)%1;
     const u=phase*s.pieces,j=Math.min(s.pieces-1,Math.floor(u)),along=u-j;
     aPos.copy(s.path[j]).lerp(s.path[j+1],along);bPos.copy(s.path[j]).lerp(s.path[j+1],Math.min(1,along+.20+.085*Math.sin(i*7)));
     segment(glints,i*3+k,aPos,bPos,width*(1.4+.25*Math.sin(t*27+i)));
    }
   }
   for(let j=0;j<spawn;j++){const s=shots[Math.floor(Math.random()*JETS)];if(s.kind!=='air'){sprayDrop(s,dirty&&s.kind==='body');
    if(t-lastMark>.072){if(s.kind==='pool')ripple(s.end);else if(s.kind!=='body')dampMark(s.end,s.n,false);lastMark=t}
   }}
   filaments.instanceMatrix.needsUpdate=glints.instanceMatrix.needsUpdate=true;
  }
  let count=0;
  for(const d of drops){if(d.life<=0)continue;d.life-=dt;d.v.y-=dt*5.7;d.p.addScaledVector(d.v,dt);
   const floor=poolHeight(d.p);if(d.p.y<=floor&&d.v.y<0){d.life=0;d.p.y=floor+.004;if(floor<0){if(Math.random()<.22)ripple(d.p)}else if(Math.random()<.16)dampMark(d.p,UP,d.color==='#a67b52');continue}
   matrix.position.copy(d.p);matrix.quaternion.setFromUnitVectors(UP,unit.copy(d.v).normalize());const f=d.size*Math.min(1,Math.max(0,d.life)*9);
   matrix.scale.set(f,f*(1.3+Math.min(1,d.v.length()*.26)),f);matrix.updateMatrix();beads.setMatrixAt(count,matrix.matrix);beads.setColorAt(count++,col.set(d.color));
  }
  beads.count=count;if(count){beads.instanceMatrix.needsUpdate=true;beads.instanceColor.needsUpdate=true}
  count=0;for(const r of rings){r.life+=dt;if(r.life>=r.span)continue;matrix.position.copy(r.p);matrix.position.y=-.049;
   matrix.quaternion.identity();const u=r.life/r.span,k=.055+u*.42;matrix.scale.set(k,1,k*.88);matrix.updateMatrix();waves.setMatrixAt(count,matrix.matrix);waves.setColorAt(count++,col.set('#defff1').multiplyScalar(1-u*.67))}
  waves.count=count;if(count){waves.instanceColor.needsUpdate=waves.instanceMatrix.needsUpdate=true}
  count=0;for(const m of marks){m.age+=dt;if(m.age>7)continue;matrix.position.copy(m.p).addScaledVector(m.n,.005);matrix.quaternion.setFromUnitVectors(UP,m.n);
   const k=m.size*Math.min(1,7-m.age);matrix.scale.set(k,1,k*.79);matrix.updateMatrix();wet.setMatrixAt(count,matrix.matrix);wet.setColorAt(count++,col.set(m.dirty?'#a68b70':'#b4c4bc'))}
  wet.count=count;if(count){wet.instanceColor.needsUpdate=wet.instanceMatrix.needsUpdate=true}
 }
 function celebrate(p){for(let i=0;i<42;i++){const a=i*GOLDEN;drop(p,new T.Vector3(Math.cos(a)*1.5,1.4+Math.random()*1.6,Math.sin(a)*1.5),['#fad487','#f0aa9a','#c3ebe0'][i%3],.022+Math.random()*.025,1.1)}}
 return {aimAt,frame,celebrate,shots,prepare};
}
