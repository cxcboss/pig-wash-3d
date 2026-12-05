// Bake the game's original sculpted HUD props with the same renderer as the bath.
import * as T from 'three';
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setSize(320,320);renderer.setClearColor(0x000000,0);renderer.outputColorSpace=T.SRGBColorSpace;
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1.34,1.34,1.34,-1.34,.1,24);
camera.position.set(2.5,2.2,7);camera.lookAt(0,0,0);
scene.add(new T.HemisphereLight('#fff4dd','#927866',1.85));
for(const [x,y,z,power,color] of [[-4,5,6,3.6,'#fff1c7'],[4,3,-2,2.0,'#cff9f3'],[1,-1,4,.46,'#ffd9c2']]){
 const lamp=new T.DirectionalLight(color,power);lamp.position.set(x,y,z);scene.add(lamp);
}
const mat=(color,metalness=0,roughness=.32)=>new T.MeshStandardMaterial({color,roughness,metalness});
const mint=mat('#21a29f'),sea=mat('#176469'),teal=mat('#14535b'),lite=mat('#97e5ce'),gold=mat('#e6a94b',.32),brass=mat('#b17436',.22),butter=mat('#ffdc79'),rose=mat('#ef937e'),wood=mat('#be7741'),dark=mat('#543c32'),cream=mat('#fff1c6');
const vec=a=>new T.Vector3(...a);
function mesh(root,g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);root.add(o);return o}
function egg(root,m,xyz,scale){const o=mesh(root,new T.SphereGeometry(1,36,24),m,...xyz);o.scale.set(...scale);return o}
function lathe(root,m,profile){return mesh(root,new T.LatheGeometry(profile.map(([r,y])=>new T.Vector2(r,y)),64),m)}
function rod(root,m,start,end,r1,r2=r1){
 const a=vec(start),b=vec(end),axis=b.clone().sub(a),p=a.clone().lerp(b,.5);
 const o=mesh(root,new T.CylinderGeometry(r2,r1,axis.length(),32),m,p.x,p.y,p.z);
 o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize());return o;
}
function pipe(root,m,points,r){return mesh(root,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(vec)),32,r,12,false),m)}
function ring(root,m,r,t,x,y,z,flat=false){const o=mesh(root,new T.TorusGeometry(r,t,12,72),m,x,y,z);if(flat)o.rotation.x=Math.PI/2;return o}
function arrow(root,points,width,m){
 pipe(root,m,points,width);const a=vec(points.at(-2)),b=vec(points.at(-1)),axis=b.clone().sub(a).normalize(),tip=b.clone().addScaledVector(axis,width*3);
 rod(root,m,b.clone().addScaledVector(axis,-width).toArray(),tip.toArray(),width*2.5,.008);
}
function shower(root){
 const h=new T.Group();root.add(h);h.position.set(-.32,.39,0);h.rotation.set(.09,-.42,-.23);
 egg(h,mint,[0,0,-.16],[.69,.66,.41]);
 const face=new T.Group();h.add(face);face.position.z=.10;face.rotation.x=Math.PI/2;
 lathe(face,gold,[[0,-.08],[.62,-.08],[.69,-.025],[.70,.025],[.66,.11],[.57,.13],[0,.13]]);
 egg(h,sea,[0,0,.226],[.59,.565,.082]);
 for(let k=0;k<18;k++){const count=k<12?12:6,i=k<12?k:k-12,r=k<12?.447:.236,a=i*2*Math.PI/count+(k<12?0:.25);
 const x=Math.cos(a)*r,y=Math.sin(a)*r;egg(h,lite,[x,y,.284+(1-r)*.016],[.048,.052,.032]);egg(h,teal,[x,y,.307+(1-r)*.016],[.024,.026,.012]);}
 egg(h,butter,[0,0,.309],[.077,.078,.025]);
 pipe(root,brass,[[-.07,.23,-.27],[.23,-.04,-.23],[.39,-.35,-.13]],.16);
 rod(root,mint,[.29,-.23,-.16],[.71,-.9,.02],.20,.145);rod(root,gold,[.67,-.84,0],[.74,-.95,.03],.168,.176);
 for(let j=0;j<3;j++){const u=j*.151;rod(root,sea,[.37+u*.62,-.38-u,-.11+u*.25],[.388+u*.62,-.411-u,-.103+u*.25],.188-u*.077,.189-u*.077)}
}
function carousel(root){
 const bucket=lathe(root,wood,[[0,-.82],[.66,-.82],[.81,-.72],[.86,-.58],[.85,-.39],[.79,-.33],[0,-.33]]);
 ring(root,gold,.82,.04,0,-.60,0,true);ring(root,butter,.8,.035,0,-.38,0,true);
 const toy=new T.Group();toy.position.set(-.035,.08,0);toy.rotation.y=-.30;root.add(toy);
 egg(toy,rose,[0,.01,-.05],[.51,.45,.56]);egg(toy,rose,[0,.03,.25],[.47,.39,.37]);
 for(const s of [-1,1]){const ear=egg(toy,rose,[s*.33,.37,.18],[.115,.213,.085]);ear.rotation.z=-s*.46;
 egg(toy,dark,[s*.22,.12,.55],[.042,.055,.035]);egg(toy,cream,[s*.22-.008,.14,.578],[.013,.013,.009])}
 egg(toy,mat('#eb806f'),[0,-.015,.602],[.211,.13,.095]);for(const s of [-1,1])egg(toy,dark,[s*.07,-.005,.686],[.021,.036,.012]);
 const arc=[];for(let i=0;i<24;i++){let a=3.68-i*3.40/23;arc.push([.94*Math.cos(a),-.28+.06*Math.cos(a),.83*Math.sin(a)])}
 arrow(root,arc,.098,sea);
}
function bell(root){
 const ob=new T.Group();root.add(ob);ob.rotation.z=-.21;
 lathe(ob,gold,[[0,-.53],[.68,-.53],[.71,-.46],[.63,-.33],[.52,-.15],[.45,.16],[.38,.36],[.24,.49],[.09,.54],[0,.54]]);
 egg(ob,brass,[0,-.52,0],[.64,.088,.64]);ring(ob,butter,.65,.056,0,-.48,0,true);egg(ob,wood,[0,-.61,0],[.14,.14,.14]);ring(ob,brass,.135,.064,0,.64,0);
 pipe(ob,mint,[[0,.67,0],[.18,.83,-.02],[.11,1.04,-.05],[-.1,.94,.01],[-.02,.72,.03]],.057);ring(ob,mint,.46,.036,0,.01,0,true);
}
function lens(root){const h=new T.Group();root.add(h);h.position.set(-.2,.24,0);h.rotation.y=-.28;ring(h,gold,.58,.112,0,0,0);egg(h,lite,[0,0,0],[.50,.50,.09]);pipe(h,cream,[[-.36,.09,.09],[-.26,.27,.11],[-.08,.37,.10]],.033);
 rod(root,wood,[.08,-.11,0],[.62,-.83,0],.16,.14);rod(root,gold,[.53,-.71,0],[.66,-.88,0],.16,.15)}
function replay(root){
 lathe(root,mint,[[0,-.74],[.53,-.74],[.67,-.60],[.74,.23],[.72,.37],[.64,.39],[.59,.27],[.54,-.48],[0,-.48]]);
 ring(root,gold,.72,.047,0,.32,0,true);ring(root,sea,.62,.036,0,-.48,0,true);
 pipe(root,brass,[[-.69,.23,0],[-.68,.66,-.03],[-.44,.92,-.06],[0,1.0,-.07],[.51,.81,-.03],[.69,.23,0]],.047);
 for(const [x,y,z,s] of [[-.33,.34,.03,.32],[.04,.37,.11,.35],[.32,.33,-.09,.26],[.12,.57,-.03,.23]])egg(root,cream,[x,y,z],[s,s*.85,s]);
 const arc=[];for(let i=0;i<=24;i++){const a=.7+i*1.52*Math.PI/24;arc.push([.28*Math.cos(a),-.12+.28*Math.sin(a),.68])}arrow(root,arc,.044,butter);
}
window.bakeTool=name=>{const prop=new T.Group();({shower,turn:carousel,bell,lens,replay}[name])(prop);scene.add(prop);renderer.render(scene,camera);const url=renderer.domElement.toDataURL();scene.remove(prop);return url};
