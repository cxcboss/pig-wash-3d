import * as T from 'three';
import {makePig} from '../src/pig.js';
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(224,224);renderer.setClearColor(0,0);renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
window.guestPortrait=type=>{
 const scene=new T.Scene(),a=makePig(type),camera=new T.OrthographicCamera(-1.25,1.25,1.33,-1.17,.1,12);
 a.group.rotation.y=.43;scene.add(a.group,new T.HemisphereLight('#fff4d9','#c5a698',1.9));
 const key=new T.DirectionalLight('#fff2dd',2.8);key.position.set(-3,5,4);scene.add(key);
 const rim=new T.DirectionalLight('#dcf8fc',1.05);rim.position.set(3,2,-2);scene.add(rim);
 camera.position.set(0,1.25,5);camera.lookAt(0,type==='rabbit'?.34:.20,.12);camera.zoom=type==='rabbit'?.90:1.07;camera.updateProjectionMatrix();
 renderer.render(scene,camera);return renderer.domElement.toDataURL('image/png');
};