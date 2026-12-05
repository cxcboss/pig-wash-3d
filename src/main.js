import * as T from 'three';
import { makePig,dirtAt } from './pig.js';
import { victoryTowel } from './garden.js';
import { bath } from './bath.js';
import { SoftwareBath } from './software.js';
import { soundscape,waterworks } from './effects.js';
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
const room=renderer.isWebGLRenderer?bath(scene):null,pig=makePig(),fx=waterworks(scene),sound=soundscape();scene.add(pig.group);const towel= victoryTowel(pig.group);
const {g,p,n,skin,weights,dirt,group}=pig;
if(!room)renderer.pig=pig;
let shadowYaw=Infinity,shadowPitch=Infinity,shadowLift=Infinity;
let yaw=.63,pitch=0,tyaw=.63,tpitch=0,zoom=1,goalZoom=1,travel=0,mode='wash',won=false,total=0,remaining=0,progress=0,seed=.72,gameNo=0;
let hintNumber=0;const visits=new Map();
let aiming=false,kind='mouse',x=0,y=0,hit=null,lastFrame=performance.now(),time=0,accum=0,lastHappy=0,tipUntil=0,celebration=-10,nextHint=null;
const lesson=$('lesson');let lessonTimer,lessonEnd;
function dismissLesson(){clearTimeout(lessonTimer);clearTimeout(lessonEnd);lesson.hidden=true}
function showLesson(){
 try{if(localStorage.getItem('spring-gestures-v1'))return;localStorage.setItem('spring-gestures-v1','seen')}catch{}
 lesson.hidden=false;
 lessonTimer=setTimeout(()=>{lesson.classList.add('swipe');lesson.querySelector('span').textContent=matchMedia('(pointer:coarse)').matches?'双指转身':'右键转身'},1900);
 lessonEnd=setTimeout(dismissLesson,3950);
}
const touches=new Map();let gesture=null,lock=false,startAt=0,quiet=true;
const ray=new T.Raycaster();ray.firstHitOnly=true;const ndc=new T.Vector2(),local=v(),toCam=v(),normal=v(),delta=v(),dirWorld=v(),basisInv=new T.Quaternion(),q=new T.Quaternion(),source=v(),end=v(),worldNormal=v(),pointTemp=v(),testRay=new T.Ray();
const plane=new T.Plane(v(0,0,1),0),forward=v(0,0,-1).applyQuaternion(cam.quaternion),up=v(0,1,0).applyQuaternion(cam.quaternion),right=v(1,0,0);
let rect,frameHeight=4;
function size(){rect=canvas.getBoundingClientRect();let aspect=rect.width/rect.height;room?.layout(aspect);frameHeight=Math.max(3.66,3.22/aspect);cam.left=-frameHeight*aspect/2;cam.right=-cam.left;cam.top=frameHeight/2;cam.bottom=-cam.top;cam.zoom=zoom;cam.updateProjectionMatrix();renderer.setSize(rect.width,rect.height,false)}
new ResizeObserver(size).observe(stage);window.addEventListener('resize',size);size();
const supports=[];for(let i=0;i<p.count;i+=43)supports.push(v().fromBufferAttribute(p,i));
function pose(dt){
 let k=1-Math.exp(-dt*13);yaw+=(tyaw-yaw)*k;pitch+=(tpitch-pitch)*k;zoom+=(goalZoom-zoom)*k;
 if(Math.abs(yaw-tyaw)<.00001)yaw=tyaw;
 if(Math.abs(pitch-tpitch)<.00001)pitch=tpitch;
 cam.zoom=zoom;cam.updateProjectionMatrix();
 group.rotation.set(pitch,yaw,0,'XYZ');q.copy(group.quaternion);
 let floor=1;for(const pt of supports){pointTemp.copy(pt).applyQuaternion(q);floor=Math.min(floor,pointTemp.y)}
 towel.visible=won;
 if(won){const settle=clamp((time-celebration-.22)*3.8,0,1);towel.scale.setScalar(Math.max(.001,settle));towel.position.y=.71+(1-settle)*.26;towel.rotation.z=-.07+.18*(1-settle)}
 const bounce=won?Math.max(0,Math.sin((time-celebration)*10))*Math.max(0,1-(time-celebration)*.65)*.23:0;
 group.position.set(0,.17-floor+bounce,0);group.updateMatrixWorld(true);basisInv.copy(q).invert();
 const blink=Math.pow(Math.max(0,Math.cos(time*1.35+1.7)),110),squint=(hit&&aiming?.32:0)+(won?.23:0);
 for(let e of pig.eyes)e.scale.y=1-.88*blink-squint*(1-blink);
 if(room&&Math.abs(yaw-shadowYaw)+Math.abs(pitch-shadowPitch)+Math.abs(bounce-shadowLift)>.012){renderer.shadowMap.needsUpdate=true;shadowYaw=yaw;shadowPitch=pitch;shadowLift=bounce}
 if(room){room.tick(time);room.contact.material.opacity=1-bounce*.8;room.contact.rotation.z=-yaw;}
}
function reset(){
 gameNo++;if(gameNo>1)seed=(seed+1.94)%6.28;won=false;nextHint=null;hintNumber=0;visits.clear();remaining=total=0;progress=-1;travel=0;tyaw=yaw=.63;tpitch=pitch=0;goalZoom=zoom=1;
 for(let i=0;i<p.count;i++){let d=dirtAt(p.getX(i),p.getY(i),p.getZ(i),seed);dirt[i]=d;total+=weights[i]*d}remaining=total;g.attributes.grime.needsUpdate=true;
 $('win').hidden=true;$('seek').hidden=true;$('notice').textContent='';document.querySelector('.tools').hidden=false;setMode('wash');paintScore();pose(.1);stop();
}
function paintScore(){const pct=won?100:Math.min(99,Math.floor(100*(1-remaining/total)+1e-7));if(pct===progress)return;progress=pct;$('percent').innerHTML=pct+'<small>%</small>';$('fill').style.setProperty('--amount',pct);document.querySelector('.track').setAttribute('aria-valuenow',pct);$('seek').hidden=won||pct<86}
function finish(){won=true;remaining=0;dirt.fill(0);g.attributes.grime.needsUpdate=true;stop();nextHint=null;tyaw=yaw+Math.atan2(Math.sin(.44-yaw),Math.cos(.44-yaw));tpitch=0;goalZoom=1;celebration=time;fx.celebrate(group.position.clone().add(v(0,.58,0)));sound.win();$('notice').textContent='';$('win').hidden=false;document.querySelector('.tools').hidden=true;dismissLesson();paintScore()}
function setMode(m){mode=m;stop();$('wash').setAttribute('aria-pressed',m==='wash');$('rotate').setAttribute('aria-pressed',m==='rotate');canvas.style.cursor=m==='wash'?'crosshair':'grab';}
function stop(){aiming=false;hit=null;quiet=true;sound.water(false);$('cursor').hidden=true;accum=0}
function setAim(e){kind=e.pointerType;rect=canvas.getBoundingClientRect();x=e.clientX-rect.left;y=e.clientY-rect.top-(kind==='touch'?Math.min(39,rect.height*.065):0)}
function inputTarget(){ndc.set(x/rect.width*2-1,1-y/rect.height*2);ray.setFromCamera(ndc,cam);hit=ray.intersectObject(skin,false)[0]||null;
 if(hit){end.copy(hit.point);local.copy(hit.point);skin.worldToLocal(local);worldNormal.copy(hit.normal||hit.face.normal).applyQuaternion(q).normalize();end.addScaledVector(worldNormal,.014);pig.hit.value.copy(local)}
 else ray.ray.intersectPlane(plane,end);
 source.copy(end).addScaledVector(right,.62).addScaledVector(up,-.59).addScaledVector(forward,-.95);source.y=Math.max(.68,source.y);
}
// Per-view visibility is identical for repeated hits while the camera and pig are still.
const visibility=new Int8Array(p.count);
let testedYaw=NaN,testedPitch=NaN;
const washRadius=.405,surfaceCells=new Map();
const cellKey=(x,y,z)=>x+y*64+z*4096;
for(let i=0;i<p.count;i++){
 const cell=cellKey(Math.floor(p.getX(i)/washRadius),Math.floor(p.getY(i)/washRadius),Math.floor(p.getZ(i)/washRadius));
 let indices=surfaceCells.get(cell);if(!indices){indices=[];surfaceCells.set(cell,indices)}indices.push(i);
}
function nearbyVertices(point,visit){
 const bx=Math.floor(point.x/washRadius),by=Math.floor(point.y/washRadius),bz=Math.floor(point.z/washRadius);
 for(let z=bz-1;z<=bz+1;z++)for(let y=by-1;y<=by+1;y++)for(let x=bx-1;x<=bx+1;x++){
  const indices=surfaceCells.get(cellKey(x,y,z));if(indices)for(const i of indices)visit(i);
 }
}
function scrub(dt){
 if(!hit)return;toCam.copy(forward).negate().applyQuaternion(basisInv).normalize();testRay.direction.copy(toCam);
 if(yaw!==testedYaw||pitch!==testedPitch){visibility.fill(0);testedYaw=yaw;testedPitch=pitch}
 const rs=washRadius*washRadius,tree=g.boundsTree;let loss=0;
 nearbyVertices(local,i=>{if(dirt[i]<=0)return;let dx=p.getX(i)-local.x,dy=p.getY(i)-local.y,dz=p.getZ(i)-local.z,dd=dx*dx+dy*dy+dz*dz;if(dd>rs)return;
 if(!visibility[i]){
  normal.fromBufferAttribute(n,i);let exposed=normal.dot(toCam)>=.065;
  if(exposed){testRay.origin.fromBufferAttribute(p,i).addScaledVector(normal,.0025).addScaledVector(toCam,.001);exposed=!tree.raycastFirst(testRay,T.DoubleSide,.001,4)}
  visibility[i]=exposed?1:-1;
 }
 if(visibility[i]<0)return;
 let amount=Math.min(dirt[i],dt*2.95*(1-dd/rs));dirt[i]-=amount;loss+=amount*weights[i];
 });
 if(loss>0){remaining=Math.max(0,remaining-loss);g.attributes.grime.needsUpdate=true;paintScore();if(nextHint!==null&&dirt[nextHint]<.08){nextHint=null;$('cursor').hidden=true}if(remaining/total<.0075){finish();return}}
 fx.splash(end,worldNormal,loss>.0007);sound.pop();if(time-lastHappy>6.5&&loss>.002){lastHappy=time;sound.happy()}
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
canvas.addEventListener('pointerdown',e=>{
 if(won)return;dismissLesson();e.preventDefault();sound.init();canvas.setPointerCapture(e.pointerId);touches.set(e.pointerId,{x:e.clientX,y:e.clientY,turn:mode==='rotate'||e.button===2||e.button===1});
 if(touches.size>=2){lock=true;stop();gesture=pair();return}if(lock)return;
 setAim(e);startAt=performance.now();if(!touches.get(e.pointerId).turn){aiming=true;quiet=true;nextHint=null}
});
canvas.addEventListener('pointermove',e=>{
 let old=touches.get(e.pointerId);if(!old||won)return;e.preventDefault();let dx=e.clientX-old.x,dy=e.clientY-old.y;old.x=e.clientX;old.y=e.clientY;
 if(touches.size>=2){let now=pair();if(gesture){rotate(now.x-gesture.x,now.y-gesture.y);if(gesture.d>10)goalZoom=clamp(goalZoom*now.d/gesture.d,.84,1.28)}gesture=now;return}
 if(lock)return;if(old.turn)rotate(dx,dy);else setAim(e);
});
function release(e){if(!touches.has(e.pointerId))return;touches.delete(e.pointerId);stop();if(touches.size<2)gesture=null;if(!touches.size)lock=false}
for(let name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
function abandon(){touches.clear();gesture=null;lock=false;stop()}
window.addEventListener('blur',abandon);document.addEventListener('visibilitychange',()=>{if(document.hidden)abandon()});
canvas.addEventListener('wheel',e=>{e.preventDefault();goalZoom=clamp(goalZoom*Math.exp(-e.deltaY*.0011),.84,1.28)},{passive:false});
$('wash').onclick=()=>{if(!won){dismissLesson();setMode('wash')}};$('rotate').onclick=()=>{if(!won){dismissLesson();setMode('rotate')}};$('seek').onclick=hint;$('again').onclick=reset;
$('audio').onclick=()=>{let on=sound.toggle();$('audio').setAttribute('aria-pressed',on);$('audio').setAttribute('aria-label',on?'关闭声音':'开启声音')};
reset();showLesson();
function tick(now){
 requestAnimationFrame(tick);if(rect.width!==canvas.clientWidth||rect.height!==canvas.clientHeight)size();let dt=Math.min(.12,Math.max(.001,(now-lastFrame)/1000));lastFrame=now;time+=dt;pose(dt);
 let spraying=aiming&&!lock&&!won&&performance.now()-startAt>(kind==='touch'?110:0);
 if(spraying){if(quiet){sound.water(true);quiet=false}inputTarget();if(kind==='touch')mark(x,y);accum+=dt;if(accum>=.05){let step=accum;accum=0;scrub(step)}}
 if(nextHint!==null&&!aiming){pointTemp.fromBufferAttribute(p,nextHint);group.localToWorld(pointTemp);pointTemp.project(cam);mark((pointTemp.x+1)*rect.width/2,(1-pointTemp.y)*rect.height/2)}
 pig.force.value=T.MathUtils.damp(pig.force.value,spraying&&hit?1:0,spraying?14:9,dt);
 if(time>tipUntil && $('notice').textContent)$('notice').textContent='';
 fx.frame(dt,time,spraying&&!won,end,source);renderer.render(scene,cam);
}
requestAnimationFrame(tick);
