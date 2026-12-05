import * as T from 'three';
import { makePig,dirtAt } from './pig.js';
import { victoryTowel } from './garden.js';
import { bath } from './bath.js';
import { SoftwareBath } from './software.js';
import { soundscape } from './effects.js';
import { createSpray } from './spray.js';
const $=id=>document.getElementById(id),canvas=$('view'),stage=$('stage'),clamp=T.MathUtils.clamp;
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let renderer;
if(new URLSearchParams(location.search).get('compat')==='1')renderer=new SoftwareBath(canvas);
else{
 try{renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})}
 catch{renderer=new SoftwareBath(canvas)}
}
if(renderer.isWebGLRenderer){
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
}
const scene=new T.Scene();scene.background=new T.Color('#a4d6ce');
const cam=new T.OrthographicCamera(-3,3,2,-2,.1,55);
cam.position.set(0,4.74,18);cam.lookAt(0,1.19,0);cam.updateMatrixWorld();
scene.add(new T.HemisphereLight('#fff2d9','#c7ad9a',1.78));
const sun=new T.DirectionalLight('#fff1d7',2.55);sun.position.set(-3.6,6.5,4.5);sun.target.position.y=.65;sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:16});sun.shadow.mapSize.set(768,768);sun.shadow.bias=-.00036;sun.shadow.normalBias=.017;scene.add(sun,sun.target);
const rim=new T.DirectionalLight('#e9faff',1.28);rim.position.set(3,3,-2.2);scene.add(rim);
const room=renderer.isWebGLRenderer?bath(scene):null;
const collisionRoom=room||bath(new T.Scene()),fx=createSpray(scene,collisionRoom,!!room),sound=soundscape();
const types=['pig','rabbit','bear'],names={pig:'小猪',rabbit:'垂露兔',bear:'栗子熊'},animals=new Map();
let species=types.includes(new URLSearchParams(location.search).get('animal'))?new URLSearchParams(location.search).get('animal'):'pig';
let pig=makePig(species),towel=victoryTowel(pig.group);animals.set(species,{pig,towel});scene.add(pig.group);
let {g,p,n,skin,weights,dirt,group}=pig;
if(!room)renderer.pig=pig;
let shadowYaw=Infinity,shadowPitch=Infinity,shadowLift=Infinity;
let yaw=.63,pitch=0,tyaw=.63,tpitch=0,zoom=1,goalZoom=1,travel=0,mode='wash',won=false,total=0,remaining=0,progress=0,seed=.72,gameNo=0;
let hintNumber=0;const visits=new Map();
let touchOwner=null,turnOwner=null,patAge=3,reactAge=3,reactKey='pat',reactSide=1,nextReact=0,reactPower=1,dirtyUntil=0,lastRegion='',reactVariant=0,pad=null,suppressPadClick=false;
const patch=v(),vertex=v(),nozzleLocal=v(),fromJet=v(),patchNormal=v(),candidateIndices=[];
let washStrength=new Float32Array(p.count),bestShot=new Uint8Array(p.count);
let aiming=false,kind='mouse',x=0,y=0,hit=null,lastFrame=performance.now(),time=0,accum=0,lastHappy=0,tipUntil=0,celebration=-10,nextHint=null;
const lesson=$('lesson');let lessonTimer,lessonEnd;
function dismissLesson(){clearTimeout(lessonTimer);clearTimeout(lessonEnd);lesson.hidden=true}
function showLesson(){
 try{if(localStorage.getItem('spring-gestures-v2'))return;localStorage.setItem('spring-gestures-v2','seen')}catch{}
 lesson.hidden=false;
 lessonTimer=setTimeout(()=>{lesson.classList.add('swipe');lesson.querySelector('span').textContent=matchMedia('(pointer:coarse)').matches?'按住冲水 · 另一指转身':'轻点拍拍 · 右键转身'},1900);
 lessonEnd=setTimeout(dismissLesson,3950);
}
const touches=new Map();let gesture=null,lock=false,startAt=0,quiet=true;
const ray=new T.Raycaster();ray.firstHitOnly=true;const ndc=new T.Vector2(),local=v(),toCam=v(),normal=v(),delta=v(),dirWorld=v(),basisInv=new T.Quaternion(),q=new T.Quaternion(),source=v(),end=v(),worldNormal=v(),pointTemp=v(),testRay=new T.Ray();
const plane=new T.Plane(v(0,0,1),0),forward=v(0,0,-1).applyQuaternion(cam.quaternion),up=v(0,1,0).applyQuaternion(cam.quaternion),right=v(1,0,0);
let rect,frameHeight=4;
function size(){rect=canvas.getBoundingClientRect();let aspect=rect.width/rect.height;collisionRoom.layout(aspect);collisionRoom.contact.parent.updateMatrixWorld(true);fx.prepare(aspect);frameHeight=Math.max(3.66,3.22/aspect);cam.left=-frameHeight*aspect/2;cam.right=-cam.left;cam.top=frameHeight/2;cam.bottom=-cam.top;cam.zoom=zoom;cam.updateProjectionMatrix();renderer.setSize(rect.width,rect.height,false)}
new ResizeObserver(size).observe(stage);window.addEventListener('resize',size);size();
const supports=[];
function pose(dt){
 let k=1-Math.exp(-dt*13);yaw+=(tyaw-yaw)*k;pitch+=(tpitch-pitch)*k;zoom+=(goalZoom-zoom)*k;
 if(Math.abs(yaw-tyaw)<.00001)yaw=tyaw;
 if(Math.abs(pitch-tpitch)<.00001)pitch=tpitch;
 cam.zoom=zoom;cam.updateProjectionMatrix();
 reactAge+=dt;patAge+=dt;
 const wave=reactPower*Math.exp(-reactAge*(species==='bear'?4.8:5.8))*Math.sin(reactAge*((species==='rabbit'?24:species==='bear'?13:19)+reactVariant*3));
 const face=reactKey==='face',ear=reactKey==='ear',sway=wave*reactSide;
 group.rotation.set(pitch+wave*(face?.13:.038),yaw+sway*(face?.13:reactKey==='tail'?.19:.033),sway*(ear?.12:.055),'XYZ');q.copy(group.quaternion);
 pig.earFlex.value=sway*(species==='rabbit'?.22:species==='bear'?.065:.10);
 let floor=1;for(const pt of supports){pointTemp.copy(pt).applyQuaternion(q);floor=Math.min(floor,pointTemp.y)}
 towel.visible=won;
 if(won){const settle=clamp((time-celebration-.22)*3.8,0,1);towel.scale.setScalar(Math.max(.001,settle));towel.position.y=.71+(1-settle)*.26;towel.rotation.z=-.07+.18*(1-settle)}
 const bounce=won?Math.max(0,Math.sin((time-celebration)*10))*Math.max(0,1-(time-celebration)*.65)*.23:0;
 const hop=species==='rabbit'?Math.max(0,wave)*.18:species==='pig'&&reactKey==='flank'?Math.max(0,wave)*.042:0;
 pig.sniff.value=wave*(face?(species==='rabbit'?.032:.052):.009);
 group.position.set(0,.17-floor+bounce+hop,0);group.updateMatrixWorld(true);basisInv.copy(q).invert();
 const blink=Math.pow(Math.max(0,Math.cos(time*1.35+1.7)),110),squint=Math.min(.92,(hit&&aiming?.26:0)+(won?.23:0)+(reactAge<.32?(face?.69:.39):0));
 for(let e of pig.eyes)e.scale.y=1-.88*blink-squint*(1-blink);
 if(room&&Math.abs(yaw-shadowYaw)+Math.abs(pitch-shadowPitch)+Math.abs(bounce-shadowLift)>.012){renderer.shadowMap.needsUpdate=true;shadowYaw=yaw;shadowPitch=pitch;shadowLift=bounce}
 collisionRoom.tick(time);collisionRoom.contact.parent.updateMatrixWorld(true);if(room){room.contact.material.opacity=1-bounce*.8;room.contact.rotation.z=-yaw;}
}
function react(part,tap){
 const r=Math.random();reactVariant=Math.floor(Math.random()*3);lastRegion=part;reactKey=part;reactSide=r<.5?-1:1;reactPower=(tap?1.35:1)*(.82+Math.random()*.38);reactAge=.018;
 if(tap)patAge=0;nextReact=time+1.5+Math.random()*1.35;sound.voice(species,part,tap);
 const words=part==='face'?(species==='bear'?'眯眼扭头':species==='rabbit'?'抖了抖鼻尖':'哼哼，晃了晃鼻子'):part==='ear'?'抖了抖耳朵':part==='tail'?'扭了扭屁股':species==='rabbit'?'轻轻弹跳了一下':species==='bear'?'慢悠悠地摇了摇':'开心地晃了晃';$('mood').textContent=names[species]+words;
}
function changeAnimal(type){
 if(!types.includes(type))return;
 $('choices').hidden=true;$('guests').setAttribute('aria-expanded','false');
 if(type===species)return;
 abandon();scene.remove(group);species=type;
 if(!animals.has(type)){const next=makePig(type);animals.set(type,{pig:next,towel:victoryTowel(next.group)})}
 ({pig,towel}=animals.get(type));({g,p,n,skin,weights,dirt,group}=pig);scene.add(group);if(!room)renderer.pig=pig;
 for(const b of $('choices').querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.animal===type));
 const url=new URL(location.href);url.searchParams.set('animal',type);history.replaceState(null,'',url);
 indexSurface();reset();notice(names[type]+'来洗澡了');
}
function reset(){
 reactAge=patAge=3;dirtyUntil=0;nextReact=0;gameNo++;if(gameNo>1)seed=(seed+1.94)%6.28;won=false;nextHint=null;hintNumber=0;visits.clear();remaining=total=0;progress=-1;travel=0;tyaw=yaw=.63;tpitch=pitch=0;goalZoom=zoom=1;
 g.attributes.wetness.array.fill(0);g.attributes.wetness.needsUpdate=true;
 for(let i=0;i<p.count;i++){let d=dirtAt(p.getX(i),p.getY(i),p.getZ(i),seed);dirt[i]=d;total+=weights[i]*d}remaining=total;g.attributes.grime.needsUpdate=true;
 $('win').hidden=true;$('seek').hidden=true;$('notice').textContent='';document.querySelector('.tools').hidden=false;setMode('wash');paintScore();pose(.1);stop();
}
function paintScore(){const pct=won?100:Math.min(99,Math.floor(100*(1-remaining/total)+1e-7));if(pct===progress)return;progress=pct;$('percent').innerHTML=pct+'<small>%</small>';$('fill').style.setProperty('--amount',pct);document.querySelector('.track').setAttribute('aria-valuenow',pct);$('seek').hidden=won||pct<86}
function finish(){won=true;remaining=0;dirt.fill(0);g.attributes.grime.needsUpdate=true;stop();nextHint=null;tyaw=yaw+Math.atan2(Math.sin(.44-yaw),Math.cos(.44-yaw));tpitch=0;goalZoom=1;celebration=time;fx.celebrate(group.position.clone().add(v(0,.58,0)));sound.win();$('notice').textContent='';$('win').hidden=false;document.querySelector('.tools').hidden=true;dismissLesson();paintScore()}
function setMode(m){mode=m;stop();$('wash').setAttribute('aria-pressed',m==='wash');$('rotate').setAttribute('aria-pressed',m==='rotate');canvas.style.cursor=m==='wash'?'crosshair':'grab';}
function stop(){aiming=false;hit=null;quiet=true;sound.water(false);$('cursor').hidden=true;accum=0}
function setAim(e){kind=e.pointerType;rect=canvas.getBoundingClientRect();x=e.clientX-rect.left;y=e.clientY-rect.top-(kind==='touch'?Math.min(39,rect.height*.065):0)}
function pickAt(px,py){
 ndc.set(px/rect.width*2-1,1-py/rect.height*2);ray.setFromCamera(ndc,cam);return ray.intersectObject(skin,false)[0];
}
function region(pt){return pt.y>.65&&pt.z>.16?'ear':pt.z>.86?'face':pt.z<-.78?'tail':'flank'}
function inputTarget(){ndc.set(x/rect.width*2-1,1-y/rect.height*2);ray.setFromCamera(ndc,cam);
 const shots=fx.aimAt(ray.ray,skin,right,up,forward,time);
 hit=shots.find(s=>s.kind==='body')||null;
 if(hit){local.copy(hit.end);skin.worldToLocal(local);pig.hit.value.copy(local);const part=region(local);if(time>nextReact||(part!==lastRegion&&(part==='face'||part==='ear')&&reactAge>.55))react(part,false)}
}
// Per-view visibility is identical for repeated hits while the camera and pig are still.
let visibility=new Int8Array(p.count);
let testedRotation=new T.Quaternion(0,0,0,0),neighbors,edgeOffsets,edgeLengths,flowRange;
const seepSeeds=[],seepQueue=[],seepTouched=[];
const washRadius=.42,surfaceCells=new Map();
const cellKey=(x,y,z)=>x+y*64+z*4096;
function indexSurface(){
 // Directed triangle edges occur in reciprocal pairs on the closed mesh.
 // This lets runoff follow the skin into a fold without jumping across an air gap.
 const triangle=g.index.array;edgeOffsets=new Uint32Array(p.count+1);
 for(const a of triangle)edgeOffsets[a+1]++;
 for(let i=1;i<=p.count;i++)edgeOffsets[i]+=edgeOffsets[i-1];
 const write=edgeOffsets.slice();neighbors=new Uint32Array(triangle.length);edgeLengths=new Float32Array(triangle.length);flowRange=new Float32Array(p.count);
 for(let t=0;t<triangle.length;t+=3)for(let j=0;j<3;j++){
  const a=triangle[t+j],b=triangle[t+(j+1)%3],slot=write[a]++;neighbors[slot]=b;
  edgeLengths[slot]=Math.hypot(p.getX(a)-p.getX(b),p.getY(a)-p.getY(b),p.getZ(a)-p.getZ(b));
 }
 surfaceCells.clear();supports.length=0;visibility=new Int8Array(p.count);washStrength=new Float32Array(p.count);bestShot=new Uint8Array(p.count);
 for(let i=0;i<p.count;i++){
  if(i%33===0)supports.push(v().fromBufferAttribute(p,i));
  const cell=cellKey(Math.floor(p.getX(i)/washRadius),Math.floor(p.getY(i)/washRadius),Math.floor(p.getZ(i)/washRadius));
  if(!surfaceCells.has(cell))surfaceCells.set(cell,[]);surfaceCells.get(cell).push(i);
 }
}
function nearbyVertices(point,visit){
 const bx=Math.floor(point.x/washRadius),by=Math.floor(point.y/washRadius),bz=Math.floor(point.z/washRadius);
 for(let z=bz-1;z<=bz+1;z++)for(let y=by-1;y<=by+1;y++)for(let x=bx-1;x<=bx+1;x++){
  const indices=surfaceCells.get(cellKey(x,y,z));if(indices)for(const i of indices)visit(i);
 }
}
function runoff(dt){
 let removed=0;seepQueue.length=seepTouched.length=0;
 const reach=.23;
 for(const i of seepSeeds){if(flowRange[i]===0)seepTouched.push(i);flowRange[i]=reach;seepQueue.push(i)}
 for(let cursor=0;cursor<seepQueue.length;cursor++){
  const a=seepQueue[cursor],distance=flowRange[a];
  for(let j=edgeOffsets[a];j<edgeOffsets[a+1];j++){
   const b=neighbors[j],left=distance-edgeLengths[j];if(left<=flowRange[b]+.012)continue;
   if(flowRange[b]===0)seepTouched.push(b);flowRange[b]=left;seepQueue.push(b);
  }
 }
 for(const i of seepTouched){
  const amount=Math.min(dirt[i],dt*8*flowRange[i]/reach);flowRange[i]=0;dirt[i]-=amount;removed+=weights[i]*amount;
  if(amount>0)g.attributes.wetness.array[i]=Math.min(1,g.attributes.wetness.array[i]+dt*4);
 }
 return removed;
}
function scrub(dt){
 const shots=fx.shots;sound.impact(shots[0].kind);
 if(!hit)return;
 toCam.copy(forward).negate().applyQuaternion(basisInv).normalize();
 if(testedRotation.angleTo(q)>.00005){visibility.fill(0);testedRotation.copy(q)}
 const tree=g.boundsTree;let loss=0;candidateIndices.length=0;seepSeeds.length=0;
 for(let j=0;j<shots.length;j++){
  const s=shots[j];if(s.kind!=='body')continue;
  if(!s.localSource)s.localSource=v();s.localSource.copy(s.start);skin.worldToLocal(s.localSource);
  patch.copy(s.end);skin.worldToLocal(patch);patchNormal.copy(s.n).applyQuaternion(basisInv);
  const radius=j===0?washRadius:.25,rs=radius*radius;
  nearbyVertices(patch,i=>{
   if(dirt[i]<=0&&g.attributes.wetness.array[i]>=.98&&(remaining/total>.26||i%37!==0))return;
   vertex.fromBufferAttribute(p,i);const dd=vertex.distanceToSquared(patch);if(dd>=rs)return;
   normal.fromBufferAttribute(n,i);if(normal.dot(patchNormal)<.16)return;
   const k=1-dd/rs;if(k<=washStrength[i])return;
   if(washStrength[i]===0)candidateIndices.push(i);washStrength[i]=k;bestShot[i]=j;
  });
 }
 for(const i of candidateIndices){
  const k=washStrength[i];washStrength[i]=0;
  normal.fromBufferAttribute(n,i);vertex.fromBufferAttribute(p,i);
  if(!visibility[i]){
   let visible=normal.dot(toCam)>.018;
   if(visible){testRay.origin.copy(vertex).addScaledVector(normal,.003);testRay.direction.copy(toCam);visible=!tree.raycastFirst(testRay,T.DoubleSide,.001,4)}
   visibility[i]=visible?1:-1;
  }
  if(visibility[i]<0)continue;
  nozzleLocal.copy(shots[bestShot[i]].localSource);fromJet.subVectors(nozzleLocal,vertex);const dist=fromJet.length();fromJet.divideScalar(dist);
  if(normal.dot(fromJet)<.035)continue;
  testRay.origin.copy(vertex).addScaledVector(normal,.003);testRay.direction.copy(fromJet);
  if(tree.raycastFirst(testRay,T.DoubleSide,.001,dist))continue;
  if(remaining/total<.26&&k>.3&&i%37===0)seepSeeds.push(i);
  g.attributes.wetness.array[i]=Math.min(1,g.attributes.wetness.array[i]+dt*(2+4*k));
  const amount=Math.min(dirt[i],dt*7.6*(.18+.82*k));dirt[i]-=amount;loss+=amount*weights[i];
 }
 if(seepSeeds.length)loss+=runoff(dt);
 if(candidateIndices.length)g.attributes.wetness.needsUpdate=true;
 if(loss<=0)return;
 dirtyUntil=time+.18;remaining=Math.max(0,remaining-loss);g.attributes.grime.needsUpdate=true;paintScore();
 if(nextHint!==null&&dirt[nextHint]<.08){nextHint=null;$('cursor').hidden=true}
 if(remaining/total<.026)finish();
}
function notice(s){$('notice').textContent=s;tipUntil=time+2.3}
function hint(){
 if(won)return;
 // Try several approach angles inside folds. Reconfirm the first visible intersection
 // using the attainable, pitch-clamped view, exactly as for a player aiming the shower.
 const bins=new Map();
 for(let i=0;i<p.count;i++){
   if(dirt[i]<.003)continue;const key=[p.getX(i),p.getY(i),p.getZ(i)].map(a=>Math.floor(a*3)).join('/');
   let bin=bins.get(key);if(!bin){bin={key,mass:0,ids:[]};bins.set(key,bin)}
   bin.mass+=weights[i]*dirt[i];bin.ids.push(i);
 }
 const ranked=[...bins.values()].sort((a,b)=>b.mass/(1+(visits.get(b.key)||0))-a.mass/(1+(visits.get(a.key)||0)));
 const eyeElevation=Math.asin(-forward.y),candidate=v(),outward=v(),view=v(),target=v();
 hintNumber++;
 for(const bin of ranked){
   const ids=bin.ids.sort((a,b)=>dirt[b]*weights[b]-dirt[a]*weights[a]);
   for(let s=0;s<Math.min(8,ids.length);s++){
     const i=ids[(s*Math.max(1,Math.floor(ids.length/8))+(visits.get(bin.key)||0))%ids.length];
     outward.fromBufferAttribute(n,i);target.fromBufferAttribute(p,i);
     for(let a=0;a<=48;a++){
       if(!a)candidate.copy(outward);else {const y=1-(a-.5)/24,rad=Math.sqrt(1-y*y),phi=a*2.39996+hintNumber*.51;candidate.set(rad*Math.cos(phi),y,rad*Math.sin(phi))}
       const az=Math.atan2(candidate.x,candidate.z),elevation=clamp(Math.asin(clamp(candidate.y,-1,1))-eyeElevation,-1.65,1.55)+eyeElevation;
       view.set(Math.sin(az)*Math.cos(elevation),Math.sin(elevation),Math.cos(az)*Math.cos(elevation));
       if(view.dot(outward)<.20)continue;
       testRay.origin.copy(target).addScaledVector(view,4);testRay.direction.copy(view).negate();
       const first=g.boundsTree.raycastFirst(testRay,T.FrontSide,0,5);
       if(!first||first.point.distanceToSquared(target)>.00012)continue;
       visits.set(bin.key,1+(visits.get(bin.key)||0));nextHint=i;tyaw=yaw+Math.atan2(Math.sin(-az-yaw),Math.cos(-az-yaw));tpitch=elevation-eyeElevation;goalZoom=.96;
       setMode('wash');notice('这儿还有一点泥');return;
     }
   }
 }
 notice('上下翻一翻，再看看腿间');
}
function mark(px,py){const cursor=$('cursor');cursor.hidden=false;cursor.style.left=px+'px';cursor.style.top=py+'px'}
function pair(){let a=[...touches.values()];return {x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[1].x-a[0].x,a[1].y-a[0].y)}}
function rotate(dx,dy){tyaw+=dx*4.7/Math.min(rect.width,rect.height);tpitch=clamp(tpitch+dy*4.7/Math.min(rect.width,rect.height),-1.65,1.55);nextHint=null;travel+=Math.abs(dx)+Math.abs(dy)}
canvas.addEventListener('contextmenu',e=>e.preventDefault());
function press(e){
 if(won)return;dismissLesson();$('choices').hidden=true;$('guests').setAttribute('aria-expanded','false');e.preventDefault();sound.init();canvas.setPointerCapture(e.pointerId);
 const wantsTurn=(mode==='rotate'&&!pad)||e.button===2||e.button===1;if(pad)pad.used=true;
 touches.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY,at:performance.now(),moved:false,multi:false});
 if(touches.size===2){
  for(const finger of touches.values())finger.multi=true;
  // Two fingers arriving together mean orbit/pinch. A second finger after the shower starts steers independently.
  if(!wantsTurn&&touchOwner!==null&&performance.now()-startAt>=145){turnOwner=e.pointerId;return}
  lock=true;touchOwner=turnOwner=null;stop();gesture=pair();return;
 }
 if(touches.size>2||lock)return;
 if(wantsTurn){turnOwner=e.pointerId;return}
 touchOwner=e.pointerId;setAim(e);startAt=performance.now();aiming=true;quiet=true;nextHint=null;
}
canvas.addEventListener('pointerdown',press);
canvas.addEventListener('pointermove',e=>{
 const f=touches.get(e.pointerId);if(!f||won)return;e.preventDefault();const dx=e.clientX-f.x,dy=e.clientY-f.y;f.x=e.clientX;f.y=e.clientY;
 if(Math.hypot(f.x-f.startX,f.y-f.startY)>6)f.moved=true;
 if(lock){if(touches.size!==2)return;const now=pair();if(gesture){rotate(now.x-gesture.x,now.y-gesture.y);if(gesture.d>10)goalZoom=clamp(goalZoom*now.d/gesture.d,.84,1.28)}gesture=now;return}
 if(turnOwner===e.pointerId)rotate(dx,dy);else if(touchOwner===e.pointerId)setAim(e);
});
function release(e){
 const f=touches.get(e.pointerId);if(!f)return;
 const owner=touchOwner===e.pointerId;
 if(owner&&e.type==='pointerup'&&!f.multi&&!f.moved&&performance.now()-f.at<190&&quiet&&!won){
  const r=canvas.getBoundingClientRect(),h=pickAt(e.clientX-r.left,e.clientY-r.top)||pickAt(x,y);
  if(h){local.copy(h.point);skin.worldToLocal(local);pig.hit.value.copy(local);react(region(local),true)}
 }
 touches.delete(e.pointerId);if(owner){touchOwner=null;stop()}if(turnOwner===e.pointerId)turnOwner=null;
 if(touches.size<2)gesture=null;if(!touches.size)lock=false;
}
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
function abandon(){pad=null;suppressPadClick=false;touches.clear();gesture=null;lock=false;touchOwner=turnOwner=null;stop()}
window.addEventListener('blur',abandon);document.addEventListener('visibilitychange',()=>{if(document.hidden)abandon()});
canvas.addEventListener('wheel',e=>{e.preventDefault();goalZoom=clamp(goalZoom*Math.exp(-e.deltaY*.0011),.84,1.28)},{passive:false});
$('wash').onclick=()=>{if(!won){dismissLesson();setMode('wash')}};const turnPad=$('rotate');
turnPad.addEventListener('pointerdown',e=>{if(won||pad)return;dismissLesson();pad={id:e.pointerId,x:e.clientX,y:e.clientY,distance:0,used:aiming};suppressPadClick=false;turnPad.setPointerCapture(e.pointerId)});
turnPad.addEventListener('pointermove',e=>{if(pad?.id!==e.pointerId)return;const dx=e.clientX-pad.x,dy=e.clientY-pad.y;pad.x=e.clientX;pad.y=e.clientY;pad.distance+=Math.hypot(dx,dy);if(pad.distance>3){pad.used=true;rotate(dx,dy)}});
for(const name of ['pointerup','pointercancel','lostpointercapture'])turnPad.addEventListener(name,e=>{if(pad?.id===e.pointerId){suppressPadClick=pad.used||name==='pointercancel';pad=null}});
turnPad.onclick=()=>{if(!won&&!suppressPadClick){dismissLesson();setMode('rotate')}suppressPadClick=false};$('seek').onclick=hint;$('again').onclick=reset;
$('audio').onclick=()=>{let on=sound.toggle();$('audio').setAttribute('aria-pressed',on);$('audio').setAttribute('aria-label',on?'关闭声音':'开启声音')};
$('guests').onclick=()=>{abandon();dismissLesson();$('choices').hidden=!$('choices').hidden;$('guests').setAttribute('aria-expanded',String(!$('choices').hidden))};
for(const b of $('choices').querySelectorAll('button')){b.setAttribute('aria-pressed',String(b.dataset.animal===species));b.onclick=()=>changeAnimal(b.dataset.animal)}
indexSurface();reset();showLesson();
function tick(now){
 requestAnimationFrame(tick);if(rect.width!==canvas.clientWidth||rect.height!==canvas.clientHeight)size();let dt=Math.min(.12,Math.max(.001,(now-lastFrame)/1000));lastFrame=now;time+=dt;pose(dt);
 let spraying=aiming&&!lock&&!won&&performance.now()-startAt>145;
 if(spraying){if(quiet){sound.water(true);quiet=false}inputTarget();if(kind==='touch')mark(x,y);accum+=dt;if(accum>=.05){let step=accum;accum=0;scrub(step)}}
 if(nextHint!==null&&!aiming){pointTemp.fromBufferAttribute(p,nextHint);group.localToWorld(pointTemp);pointTemp.project(cam);mark((pointTemp.x+1)*rect.width/2,(1-pointTemp.y)*rect.height/2)}
 pig.force.value=T.MathUtils.damp(pig.force.value,patAge<.12?1.18:spraying&&hit?.92:0,spraying?14:9,dt);
 if(time>tipUntil && $('notice').textContent)$('notice').textContent='';
 fx.frame(dt,time,spraying&&!won,time<dirtyUntil);renderer.render(scene,cam);
}
requestAnimationFrame(tick);
