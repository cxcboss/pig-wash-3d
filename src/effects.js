import * as T from 'three';
export function soundscape(){
 let ctx,master,jet,filter,active=false,enabled=true,last=0;
 function init(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC();master=ctx.createGain();master.gain.value=enabled?.32:0;master.connect(ctx.destination);
 const buffer=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),arr=buffer.getChannelData(0);let brown=0;
 for(let i=0;i<arr.length;i++){brown=.84*brown+.16*(Math.random()*2-1);arr[i]=brown*2.8}
 const src=ctx.createBufferSource();src.buffer=buffer;src.loop=true;filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=2300;jet=ctx.createGain();jet.gain.value=0;src.connect(filter);filter.connect(jet);jet.connect(master);src.start()}
 if(ctx.state==='suspended')ctx.resume().catch(()=>{});}
 function note(f,end,dur,delay=0,vol=.16,shape='sine'){if(!ctx||!enabled)return;const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();o.type=shape;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+dur);g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(master);o.start(t);o.stop(t+dur+.01)}
 return {init,water(on){if(active===on)return;active=on;if(jet)jet.gain.setTargetAtTime(on?.52:0,ctx.currentTime,on?.045:.015)},pop(){if(!ctx||ctx.currentTime-last<.35)return;last=ctx.currentTime;note(540+Math.random()*170,320,.075,0,.045)},happy(){note(310,486,.19,0,.17,'triangle');note(386,558,.18,.15,.14,'triangle')},win(){[523,659,784,1046].forEach((n,i)=>note(n,n*1.009,.45,i*.115,.18))},toggle(){init();enabled=!enabled;if(master)master.gain.setTargetAtTime(enabled?.32:0,ctx.currentTime,.02);return enabled}};
}
export function waterworks(scene){
 const rig=new T.Group();scene.add(rig);rig.visible=false;
 const mint=new T.MeshStandardMaterial({color:0x477f78,roughness:.36}), brass=new T.MeshStandardMaterial({color:0xca9e63,roughness:.28,metalness:.4});
 function cylinder(r1,r2,h,y,m){let o=new T.Mesh(new T.CylinderGeometry(r1,r2,h,24),m);o.position.y=y;rig.add(o)}
 cylinder(.117,.079,.21,-.109,mint);cylinder(.122,.121,.05,-.022,brass);cylinder(.068,.065,.33,-.32,mint);cylinder(.073,.07,.04,-.49,brass);
 const stream=new T.Group();scene.add(stream);
 const hosePath=new T.CatmullRomCurve3([new T.Vector3(),new T.Vector3(.12,-.18,.12),new T.Vector3(.73,-.31,.48),new T.Vector3(4.7,-.24,1.2)]);
 const hose=new T.Mesh(new T.TubeGeometry(hosePath,30,.035,9,false),mint);scene.add(hose);hose.visible=false;
 for(let i=0;i<3;i++)cylinder(.068,.068,.015,-.32-i*.037,brass);
 const jetMat=new T.MeshBasicMaterial({color:0xb6eced,transparent:true,opacity:.72,depthWrite:false}),fine=new T.MeshBasicMaterial({color:0xf1fffa,transparent:true,opacity:.72,depthWrite:false});
 // Each strand is a single continuous tapered tube; all buffers are reused.
 const strands=[];for(let j=0;j<5;j++){const pos=new Float32Array(13*6*3),idx=[];for(let i=0;i<12;i++)for(let k=0;k<6;k++){let a=i*6+k,b=i*6+(k+1)%6;idx.push(a,b,a+6,b,b+6,a+6)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3).setUsage(T.DynamicDrawUsage));g.setIndex(idx);const m=new T.Mesh(g,j?fine:jetMat);m.frustumCulled=false;stream.add(m);strands.push(g)}
 const N=86,inst=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.MeshStandardMaterial({roughness:.24,transparent:true,opacity:.76}),N);inst.frustumCulled=false;scene.add(inst);
 const drops=Array.from({length:N},()=>({p:new T.Vector3(),v:new T.Vector3(),life:0,s:.02}));let at=0;
 const up=new T.Vector3(0,1,0),direction=new T.Vector3(),axis=new T.Vector3(),axis2=new T.Vector3(),o=new T.Object3D(),col=new T.Color();
 function drop(p,v,c,s,life){const k=at++%N,d=drops[k];d.p.copy(p);d.v.copy(v);d.s=s;d.life=life;inst.setColorAt(k,col.set(c));inst.instanceColor.needsUpdate=true}
 for(let i=0;i<N;i++){o.scale.setScalar(0);o.updateMatrix();inst.setMatrixAt(i,o.matrix)}
 function splash(p,n,dirty){for(let i=0;i<4;i++){const v=new T.Vector3((Math.random()-.5)*1.6,.35+Math.random()*1.15,(Math.random()-.5)*1.4).addScaledVector(n,.55);drop(p,v,dirty&&i===0?'#996a4b':i%2?'#ecffff':'#a6dedd',.009+Math.random()*.026,.35+Math.random()*.32)}}
 function celebrate(p){for(let i=0;i<45;i++){const a=i*2.4;drop(p,new T.Vector3(Math.cos(a)*(1+Math.random()),1.5+Math.random()*1.4,Math.sin(a)*(1+Math.random())),['#fad487','#f0aa9a','#c3ebe0','#f8f3ce'][i%4],.02+Math.random()*.035,1.3)}}
 return {splash,celebrate,frame(dt,time,on,end,source){rig.visible=stream.visible=hose.visible=on;if(on){direction.copy(end).sub(source).normalize();axis.crossVectors(direction,up).normalize();axis2.crossVectors(direction,axis).normalize();rig.position.copy(source);rig.quaternion.setFromUnitVectors(up,direction);hose.position.copy(source).addScaledVector(direction,-.493);
 for(let j=0;j<5;j++){const g=strands[j],v=g.attributes.position;for(let i=0;i<=12;i++){const t=i/12,a=j*1.57+time*6+t*4,am=j?(.031+.019*t):0,offset=am*Math.cos(a),off2=am*Math.sin(a),p=new T.Vector3().lerpVectors(source,end,t).addScaledVector(axis,offset).addScaledVector(axis2,off2);p.y+=Math.sin(t*Math.PI)*.07;const r=j?.008:.032*(1-.4*t);for(let k=0;k<6;k++){let phi=k*Math.PI/3,v1=Math.cos(phi)*r,v2=Math.sin(phi)*r;v.setXYZ(i*6+k,p.x+axis.x*v1+axis2.x*v2,p.y+axis.y*v1+axis2.y*v2,p.z+axis.z*v1+axis2.z*v2)}}v.needsUpdate=true}}
 for(let k=0;k<N;k++){let d=drops[k];if(d.life>0){d.life-=dt;d.v.y-=dt*3.7;d.p.addScaledVector(d.v,dt);o.position.copy(d.p);let s=d.p.y<.17?0:d.s*clamp(d.life*8,0,1);o.scale.set(s,s*1.35,s)}else o.scale.setScalar(0);o.updateMatrix();inst.setMatrixAt(k,o.matrix)}inst.instanceMatrix.needsUpdate=true}};
}
const clamp=T.MathUtils.clamp;
