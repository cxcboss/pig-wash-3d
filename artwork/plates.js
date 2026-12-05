import * as T from 'three';
import { bath } from '../src/bath.js';

// Overscan keeps the baked courtyard aligned to the same orthographic world units on resize.
const renderer = new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
const scene = new T.Scene();
scene.background = new T.Color('#a4d6ce');
scene.add(new T.HemisphereLight('#fff2d9','#c7ad9a',1.78));
const sun = new T.DirectionalLight('#fff1d7',2.55);
sun.position.set(-3.6,6.5,4.5);sun.target.position.y=.65;sun.castShadow=true;
Object.assign(sun.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:16});
sun.shadow.mapSize.set(768,768);sun.shadow.bias=-.00036;sun.shadow.normalBias=.017;
scene.add(sun,sun.target);
const rim = new T.DirectionalLight('#e9faff',1.28);rim.position.set(3,3,-2.2);scene.add(rim);
const room=bath(scene);
window.bakeCourtyard = ([aspect,w,h,width,height])=>{
 const camera=new T.OrthographicCamera(-w/2,w/2,h/2,-h/2,.1,55);
 camera.position.set(0,4.74,18);camera.lookAt(0,1.19,0);
 room.layout(aspect);room.tick(2);renderer.setSize(width,height);
 renderer.render(scene,camera);
 return renderer.domElement.toDataURL('image/webp',.92);
};