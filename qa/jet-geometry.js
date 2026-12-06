import * as T from 'three';
import {makePig} from '../src/pig.js';
import {bath} from '../src/bath.js';
import {createSpray} from '../src/spray.js';

// Re-cast the finished display segments independently against each posed animal.
window.checkJetGeometry=async()=>{
 const scene=new T.Scene(),room=bath(scene),effect=createSpray(scene,room,true);
 room.layout(.55);scene.updateMatrixWorld(true);effect.prepare(.55);
 const camera=new T.OrthographicCamera(-1.61,1.61,2.93,-2.93,.1,55);
 camera.position.set(0,4.74,18);camera.lookAt(0,1.19,0);camera.updateMatrixWorld();
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 const right=V(1,0,0),up=V(0,1,0).applyQuaternion(camera.quaternion),forward=V(0,0,-1).applyQuaternion(camera.quaternion);
 const aim=new T.Raycaster(),audit=new T.Raycaster();audit.firstHitOnly=true;
 const report={maximumPermittedInset:.035,profiles:[],penetrations:0};
 for(const species of ['pig','rabbit','bear','capybara','dumpling','ginger','panda','lamb']){
  const {group,skin,p}=await makePig(species);scene.add(group);
  for(const tool of ['shower','jet','foam']){
  const counts={species,tool,poses:0,paths:0,segments:0,body:0,stone:0,solid:0,pool:0,air:0};
  for(const [yaw,pitch] of [[.63,0],[3.05,0],[1.56,-.85],[4.6,1.36]]){
   group.rotation.set(pitch,yaw,0);const v=new T.Vector3();let low=Infinity;
   for(let i=0;i<p.count;i++)low=Math.min(low,v.fromBufferAttribute(p,i).applyQuaternion(group.quaternion).y);
   group.position.y=.17-low;group.updateMatrixWorld(true);counts.poses++;
   for(const x of [-.57,-.22,.08,.47,.84])for(const y of [-.69,-.13,.1,.26]){
    aim.setFromCamera(new T.Vector2(x,y),camera);
    for(const s of effect.aimAt(aim.ray,skin,right,up,forward,2.61,tool,0.1).shots){
     if(!s.pieces)continue;
     counts.paths++;counts[s.kind]++;
     for(let k=0;k<s.pieces;k++){
      const a=s.path[k],delta=s.path[k+1].clone().sub(a),length=delta.length();
      if(length<=.035)continue;counts.segments++;audit.set(a,delta.normalize());audit.near=.001;audit.far=length-.035;
      if(audit.intersectObject(skin,false).length)report.penetrations++;
     }
    }
   }
  }
  report.profiles.push(counts);
  }
  scene.remove(group);
 }
 return report;
};
