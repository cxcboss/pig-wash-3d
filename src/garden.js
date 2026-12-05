import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Keep independently moving props separate, but draw each prop's stationary pieces together.
function batchProp(group){
 group.updateWorldMatrix(true,true);
 const inverse=group.matrixWorld.clone().invert(),batches=new Map();
 group.traverse(part=>{
  if(!part.isMesh)return;
  const key=part.material;
  if(!batches.has(key))batches.set(key,[]);
  batches.get(key).push(part);
 });
 for(const [material,parts] of batches){
  if(parts.length<2)continue;
  const pieces=parts.map(part=>part.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,part.matrixWorld)));
  const merged=mergeGeometries(pieces);
  for(const g of pieces)g.dispose();
  if(!merged)continue;
  const mesh=new T.Mesh(merged,material);
  for(const part of parts)part.removeFromParent();
  group.add(mesh);
 }
}

// Garden beyond the low tiled bath wall, painted in world space on a single distant plane.
export function landscape(){
 const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=768;
 const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
 const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#6fc8cf');sky.addColorStop(.48,'#c8e6cc');sky.addColorStop(.79,'#ffe9bd');sky.addColorStop(1,'#f1cd9c');c.fillStyle=sky;c.fillRect(0,0,w,h);
 let seed=781;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function disk(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 const glow=c.createRadialGradient(1118,365,19,1118,365,99);glow.addColorStop(0,'#ffe5a7');glow.addColorStop(1,'#ffe6ad00');disk(1118,365,99,glow);const sunlight=c.createLinearGradient(1118,324,1118,407);sunlight.addColorStop(0,'#ffefbd');sunlight.addColorStop(1,'#ffd18e');disk(1118,365,38,sunlight);
 function cloud(x,y,s){
   c.save();c.translate(x,y);c.scale(s,s);const grad=c.createLinearGradient(0,-35,0,12);grad.addColorStop(0,'#fffcdf');grad.addColorStop(1,'#eee6c7');c.fillStyle=grad;
   c.beginPath();c.moveTo(-89,8);c.bezierCurveTo(-90,-4,-68,-11,-60,-8);c.bezierCurveTo(-56,-28,-36,-34,-23,-28);c.bezierCurveTo(-14,-56,31,-50,39,-24);c.bezierCurveTo(55,-28,75,-19,78,-5);c.bezierCurveTo(96,-7,113,0,111,7);c.bezierCurveTo(85,13,-66,16,-89,8);c.fill();c.restore()
 }
 for(const [x,y,s] of [[280,318,.75],[570,213,.59],[923,343,.36],[1233,209,.62],[1440,351,.85],[1732,255,.56],[981,158,.38]])cloud(x,y,s);
 const ridge=(x,level)=>level+17*Math.sin(x*.0074)+11*Math.sin(x*.023+1.7)+5*Math.cos(x*.051);
 function hills(base,color,fx){c.beginPath();c.moveTo(0,h);for(let x=0;x<=w;x+=3)c.lineTo(x,base+fx(x));c.lineTo(w,h);c.fillStyle=color;c.fill()}
 hills(482,'#a9c5a8',x=>ridge(x,0)-66*Math.exp(-((x-890)**2)/12500)-20*Math.sin(x*.013));
 hills(520,'#91b7a0',x=>ridge(x+350,0)-62*Math.exp(-((x-1300)**2)/14000));
 hills(566,'#6d9f86',x=>ridge(x*.8+80,0)-27*Math.cos(x*.013));
 function cedar(x,y,s,col){c.fillStyle=col;c.beginPath();c.moveTo(x,y-s);for(const k of [.43,.66,.87,1]){c.lineTo(x+s*k*.25,y-s+s*k);c.lineTo(x+s*k*.12,y-s+s*k*.96)}c.lineTo(x,y);for(const k of [1,.87,.66,.43]){c.lineTo(x-s*k*.24,y-s+s*k);c.lineTo(x-s*k*.11,y-s+s*k*.72)}c.closePath();c.fill()}
 for(let i=0;i<238;i++){let x=rand()*w;cedar(x,565+ridge(x*.8+80,0)-27*Math.cos(x*.013)+6,8+rand()*20,'#6d9f86')}
 hills(659,'#82bba1',x=>8*Math.sin(x*.008)+3*Math.sin(x*.041));
 c.strokeStyle='#638881';c.lineCap='round';c.lineWidth=2;for(const [x,y,s] of [[1030,364,1],[1046,352,.75],[790,368,.76]]){c.beginPath();c.moveTo(x-5*s,y-2*s);c.quadraticCurveTo(x-2*s,y-3*s,x,y+s);c.quadraticCurveTo(x+3*s,y-3*s,x+7*s,y-2*s);c.stroke()}
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex;
}
export function spring(world){
 const mat=(color,roughness=.56)=>new T.MeshStandardMaterial({color,roughness});
 const v=(x,y,z)=>new T.Vector3(x,y,z);
 const sphere=new T.SphereGeometry(1,20,16);
 function oval(parent,material,xyz,scale){const o=new T.Mesh(sphere,material);o.position.set(...xyz);o.scale.set(...scale);parent.add(o);return o}
 function curve(parent,points,width,material){const path=new T.CatmullRomCurve3(points.map(a=>v(...a)));const o=new T.Mesh(new T.TubeGeometry(path,24,width,8,false),material);parent.add(o);return o}
 let clock={value:0};
 const water=new T.MeshStandardMaterial({color:0xffffff,roughness:.32,metalness:.015});
 water.onBeforeCompile=s=>{
   s.uniforms.bathTime=clock;
   s.vertexShader='varying vec2 poolPoint;\n'+s.vertexShader;
   s.vertexShader=s.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\npoolPoint=(modelMatrix*vec4(transformed,1.)).xz;');
   s.fragmentShader='varying vec2 poolPoint; uniform float bathTime;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=poolPoint;float t=bathTime*.31;
   vec2 bend=vec2(sin(p.y*1.24+t),cos(p.x*1.52-t*.7))*.33;
   vec2 k=(p+bend)*vec2(2.6,3.45);
   float channels=sin(k.x+sin(k.y)*.75)+cos(k.y+cos(k.x)*.46);
   float light=1.-smoothstep(.018,.18,abs(channels-.08));
   float shard=smoothstep(-.32,.91,sin(k.y*.64+k.x*.45-t*.22));
   float whorl=sin(p.x*1.3+p.y*.48+sin(p.y*.87)+t*.09)*.5+.5;
   vec3 base=mix(vec3(.030,.273,.278),vec3(.095,.488,.385),whorl*.86);base*=.91+.09*sin(p.y*.8+cos(p.x*.96));
   diffuseColor.rgb=base+vec3(.18,.22,.16)*light*shard*.44;
   `);
 };
 const surface=new T.Mesh(new T.PlaneGeometry(100,65),water);surface.rotation.x=-Math.PI/2;surface.position.set(0,-.06,4);surface.receiveShadow=true;world.add(surface);
 const bird=new T.Group(),yellow=mat('#fbd565',.35),orange=mat('#e79149',.38),umber=mat('#473429'),eye=mat('#fff6c9');
 oval(bird,yellow,[0,.1,0],[.24,.14,.34]);oval(bird,yellow,[0,.30,.17],[.184,.17,.174]);
 oval(bird,orange,[0,.263,.317],[.101,.048,.102]);
 for(let j of [-1,1]){oval(bird,umber,[j*.103,.318,.304],[.022,.027,.018]);oval(bird,eye,[j*.103-.005,.327,.319],[.006,.007,.005]);const wing=oval(bird,yellow,[j*.194,.14,-.038],[.064,.091,.178]);wing.rotation.x=-.28}
 const tail=oval(bird,yellow,[0,.172,-.23],[.11,.101,.184]);tail.rotation.x=.42;world.add(bird);
 const waveMat=new T.MeshBasicMaterial({color:'#c8efcf',transparent:true,opacity:.56,depthWrite:false});
 const rings=[];for(let i=0;i<2;i++){const r=new T.Mesh(new T.TorusGeometry(.39+i*.11,.007,5,70),waveMat);r.rotation.x=Math.PI/2;r.scale.y=.76;world.add(r);rings.push(r)}
 const leaves=[mat('#5c9670'),mat('#72ac79'),mat('#8dbb80'),mat('#477e61')],bark=mat('#966d49');
 const canopy=new T.Group();world.add(canopy);
 curve(canopy,[[-.9,.1,-.1],[-.48,.27,-.05],[-.07,.43,0],[.51,.64,-.12],[.96,.70,-.2]],.045,bark);
 for(let j=0;j<10;j++){let x=-.74+j*.185,y=.20+(j*.05),direction=j%2?1:-1;
   curve(canopy,[[x,y,0],[x+.10,y+.08,-.02],[x+.18,y+.12+.10*direction,-.05]],.014,bark);
   for(let l=0;l<3;l++){let o=oval(canopy,leaves[(j+l)%4],[x+.06+l*.075,y+.04+l*.032+.09*direction,-.03-l*.01],[.120,.055,.115]);o.rotation.z=.36*direction+l*.11}
 }
 const petals=[],pink=mat('#f0a29b'),pale=mat('#fff0d9'),pollen=mat('#f6c45c'),branchFlower=mat('#f2b4aa');
 function blossom(parent,x,y,z,s,petal){const flower=new T.Group();parent.add(flower);flower.position.set(x,y,z);flower.scale.setScalar(s);
  for(let n=0;n<5;n++){const a=n*Math.PI*2/5;let o=oval(flower,petal,[.081*Math.sin(a),.018,.081*Math.cos(a)],[.058,.028,.074]);o.rotation.y=a;o.rotation.x=.14*Math.cos(a);o.rotation.z=-.14*Math.sin(a)}
  oval(flower,pollen,[0,.041,0],[.046,.028,.046]);return flower
 }
 for(let i of [2,5,7,9]){let x=-.67+i*.185;const f=blossom(canopy,x,.33+i*.046,-.015,.83,branchFlower);f.rotation.x=.88;f.rotation.z=i*.6}
 for(let i=0;i<4;i++){const x=[-1.86,1.33,2.29,-.87][i],z=[1.73,2.64,1.92,3.98][i];const f=blossom(world,x,-.048,z,.78+i*.059,i%2?pink:pale);petals.push([f,x,z])}
 const foam=new T.Group();world.add(foam);for(let i=0;i<8;i++){let a=i*2.4;const o=oval(foam,mat(i%3?'#d8e9d1':'#bce0d3',.23),[.18*Math.sin(a),.018+.034*(i%3),.09*Math.cos(a)],[.045+i%3*.025,.047+i%3*.023,.049+i%3*.024]);o.castShadow=false}
 foam.position.set(1.31,-.045,-.75);
 const steamCanvas=document.createElement('canvas');steamCanvas.width=steamCanvas.height=96;const context=steamCanvas.getContext('2d');
 const cloud=context.createRadialGradient(48,48,0,48,48,47);cloud.addColorStop(0,'rgba(255,250,223,.64)');cloud.addColorStop(.46,'rgba(255,251,235,.32)');cloud.addColorStop(1,'rgba(255,255,242,0)');context.fillStyle=cloud;context.fillRect(0,0,96,96);
 const mistMap=new T.CanvasTexture(steamCanvas);mistMap.colorSpace=T.SRGBColorSpace;
 const mist=[];for(let i=0;i<7;i++){let m=new T.SpriteMaterial({map:mistMap,transparent:true,depthWrite:false,opacity:.14});let o=new T.Sprite(m);world.add(o);mist.push(o)}

 for(let i=0;i<10;i++){const a=i*2.39996,z=.4+(i%7)*.94,x=Math.sin(a)*(1.55+(i%4)*.67);if(Math.hypot(x,z)<1.7)continue;
   const o=oval(world,i%3?pink:pale,[x,-.048,z],[.046,.009,.078]);o.rotation.y=a;petals.push([o,x,z])}
 const rocks=new T.Group();world.add(rocks);const gray=mat('#97a091'),grass=mat('#83a775');
 for(let i=0;i<6;i++){let x=(i<3?-1:1)*(2.69+(i%3)*.32);oval(rocks,gray,[x,.076,-1.36+(i%3)*.19],[.35+i%2*.16,.17+i%3*.07,.29]);oval(rocks,grass,[x-.02,.163+i%3*.056,-1.40+(i%3)*.19],[.27,.10,.21])}
 for(const prop of [bird,canopy,rocks,foam,...petals.map(entry=>entry[0]).filter(o=>o.isGroup)])batchProp(prop);
 for(const mover of [bird,...petals.map(entry=>entry[0])])mover.userData.sprayMover=true;
 let tight=0;
 return {layout(a){tight=T.MathUtils.smoothstep(1.4-a,0,.8);canopy.position.set(-2.65+tight*.94,2.54+tight*.36,-1.72);canopy.scale.setScalar(1.15);},tick(t){
 clock.value=t;mist.forEach((o,i)=>{const u=(t*.105+i*.19)%1;const side=i%2?1:-1;o.position.set(side*(1.18+(i%3)*.37)+.13*Math.sin(t*.46+i),u*.82+.03,-.74+(i%3)*.22);o.scale.set(.34+.45*u,.14+.6*u,1);o.material.opacity=.19*Math.sin(u*Math.PI)});const bx=-1.98+tight*.82+.035*Math.sin(t*.49),bz=2.48+tight*.29;
 bird.position.set(bx,-.065+.012*Math.sin(t*1.5),bz);bird.rotation.set(.036*Math.sin(t*.86),.56+.15*Math.sin(t*.36),.026*Math.sin(t*.94));
 rings.forEach((r,i)=>{r.position.set(bx,-.049,bz);const k=1+.055*Math.sin(t*1.5-i*.8);r.scale.set(k,k*.78,1)});
 for(const [o,x,z] of petals){o.position.x=x+Math.sin(t*.29+z)*.075;o.position.z=z+Math.sin(t*.21+x)*.05}
 }};
}
export function victoryTowel(pig){
 const towel=new T.Group();pig.add(towel);const cotton=new T.MeshStandardMaterial({color:'#fff0c7',roughness:.88}),stripe=new T.MeshStandardMaterial({color:'#54a8a2',roughness:.8});
 const axis=new T.Vector3(1,0,0);
 function roll(r,len,x,y,z,material){let m=new T.Mesh(new T.CapsuleGeometry(r,len,8,24),material);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis);m.position.set(x,y,z);towel.add(m)}
 roll(.105,.43,0,.027,0,cotton);roll(.11,.40,0,.084,-.12,cotton);
 for(let dx of [-.19,-.132]){for(let j=0;j<2;j++){let m=new T.Mesh(new T.TorusGeometry(j?.11:.105,.009,8,40),stripe);m.rotation.y=Math.PI/2;m.position.set(dx,j?.084:.027,j?-.12:0);towel.add(m)}}
 const fruit=new T.Mesh(new T.SphereGeometry(.117,28,20),new T.MeshStandardMaterial({color:'#f6a03d',roughness:.47}));fruit.position.set(.105,.264,-.08);fruit.scale.y=.88;towel.add(fruit);
 const leaf=new T.Mesh(new T.SphereGeometry(1,18,12),new T.MeshStandardMaterial({color:'#588c58'}));leaf.scale.set(.072,.019,.040);leaf.position.set(.147,.367,-.066);leaf.rotation.z=.32;towel.add(leaf);
 towel.position.set(0,.71,.65);towel.rotation.z=-.07;towel.visible=false;return towel;
}
