import * as T from 'three';
import { MeshBVH, acceleratedRaycast } from 'three-mesh-bvh';

const clamp=T.MathUtils.clamp, smooth=T.MathUtils.smoothstep;
const oval=(x,y,z,a,b,c)=>(Math.hypot(x/a,y/b,z/c)-1)*Math.min(a,b,c);
function join(a,b,k){const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25}
function ear(x,y,z){
  const h=y-.76, u=x-.50-h*.55, v=z-.60+h*.24+Math.max(0,h)*.38;
  const taper=clamp(1-h*1.65,.43,1.25);
  return oval(u,h,v,.231*taper,.346,.133*taper);
}
const curls=[];
for(let i=0;i<=28;i++){
  let t=i/28,a=t*Math.PI*2.25,r=.165*(1-.48*t);
  curls.push(new T.Vector3(.16+r*Math.sin(a),.035+.29*t+r*(1-Math.cos(a)),-1.12-.35*Math.sin(t*Math.PI*.58)));
}
export function field(x,y,z){
 const ax=Math.abs(x);
 let d=join(oval(x,y+.005,z+.17,.84,.765,1.025),oval(x,y-.105,z-.655,.747,.66,.672),.25);
 if(y<-.26){for(const zz of [-.66,.56]){
    const h=clamp((-y-.39)/.54,0,1);
    let foot=oval(ax-(.454+.025*h),y+.61,z-zz,.223-.010*h,.35,.236);foot=Math.max(foot,-.922-y);d=join(d,foot,.16);
 }}
 if(y>.39 && z>.14) d=join(d,ear(ax,y,z),.105);
 if(z>1.02){
    const muzzle=(Math.pow(Math.pow(Math.hypot(x/.359,(y-.007)/.225),2.65)+Math.pow(Math.abs((z-1.323)/.215),2.65),1/2.65)-1)*.213;d=join(d,muzzle,.048);
    d=-join(-d,oval(ax-.135,y-.048,z-1.537,.071,.085,.098),.029);
 }
 if(z<-.98 && x>-.15 && x<.53 && y>-.23 && y<.62){
    for(let i=1;i<curls.length;i++){
      let a=curls[i-1],b=curls[i],dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z;
      let t=clamp(((x-a.x)*dx+(y-a.y)*dy+(z-a.z)*dz)/(dx*dx+dy*dy+dz*dz),0,1);
      let r=.074-.041*(i-1+t)/28;
      d=join(d,Math.hypot(x-a.x-t*dx,y-a.y-t*dy,z-a.z-t*dz)-r,.014);
    }
 }
 return d;
}
function surface(){
 const step=.045, nx=45,ny=53,nz=73, ox=-.99,oy=-1.08,oz=-1.61;
 const values=new Float32Array(nx*ny*nz), plane=nx*ny;
 const pos=[],refined=[],normal=[],idx=[],edges=new Map(),xyz=i=>[ox+(i%nx)*step,oy+(Math.floor(i/nx)%ny)*step,oz+Math.floor(i/plane)*step];
 for(let i=0;i<values.length;i++)values[i]=field(...xyz(i));
 function cut(a,b){
   if(a>b)[a,b]=[b,a];const key=a*values.length+b;
   if(edges.has(key))return edges.get(key);
   const pa=xyz(a),pb=xyz(b),t=values[a]/(values[a]-values[b]);const [x,y,z]=pa.map((v,j)=>v+(pb[j]-v)*t);
   let lo=0,hi=1;
   for(let j=0;j<7;j++){const m=(lo+hi)*.5;let side=field(pa[0]+(pb[0]-pa[0])*m,pa[1]+(pb[1]-pa[1])*m,pa[2]+(pb[2]-pa[2])*m)<0;if(side===(values[a]<0))lo=m;else hi=m}
   const [rx,ry,rz]=pa.map((v,j)=>v+(pb[j]-v)*(lo+hi)*.5);refined.push(rx,ry,rz);
   const e=.001,n=new T.Vector3(field(rx+e,ry,rz)-field(rx-e,ry,rz),field(rx,ry+e,rz)-field(rx,ry-e,rz),field(rx,ry,rz+e)-field(rx,ry,rz-e)).normalize();
   let id=pos.length/3;pos.push(x,y,z);normal.push(n.x,n.y,n.z);edges.set(key,id);return id;
 }
 const grad=[0,0,0];
 function tri(a,b,c){
   const i=a*3,j=b*3,k=c*3,ax=pos[j]-pos[i],ay=pos[j+1]-pos[i+1],az=pos[j+2]-pos[i+2],bx=pos[k]-pos[i],by=pos[k+1]-pos[i+1],bz=pos[k+2]-pos[i+2];
   if((ay*bz-az*by)*grad[0]+(az*bx-ax*bz)*grad[1]+(ax*by-ay*bx)*grad[2]>0)idx.push(a,b,c);else idx.push(a,c,b);
 }
 const cells=[[0,1,3,7],[0,2,3,7],[0,2,6,7],[0,4,6,7],[0,4,5,7],[0,1,5,7]];
 for(let z=0;z<nz-1;z++)for(let y=0;y<ny-1;y++)for(let x=0;x<nx-1;x++){
   let i=x+y*nx+z*plane;
   const corners=[i,i+1,i+nx,i+nx+1,i+plane,i+plane+1,i+plane+nx,i+plane+nx+1];
   if(corners.every(j=>values[j]>=0)||corners.every(j=>values[j]<0))continue;
   for(const tet of cells){
     for(let j=0;j<3;j++){const axis=tet[j+1]-tet[j];grad[axis===1?0:axis===2?1:2]=values[corners[tet[j+1]]]-values[corners[tet[j]]]}
     let inside=[],out=[];for(const k of tet){const id=corners[k];(values[id]<0?inside:out).push(id)}
     if(inside.length===1||out.length===1){if(out.length===1)[inside,out]=[out,inside];tri(...out.map(j=>cut(inside[0],j)))}
     else if(inside.length===2){const a=cut(inside[0],out[0]),b=cut(inside[0],out[1]),c=cut(inside[1],out[0]),d=cut(inside[1],out[1]);tri(a,b,c);tri(b,d,c)}
   }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(refined,3));g.setAttribute('normal',new T.Float32BufferAttribute(normal,3));g.setIndex(idx);
 g.boundsTree=new MeshBVH(g);
 return g;
}
export function front(x,y){let z=1.64;while(z>.4 && field(x,y,z)>0)z-=.003;return z}
function stripe(x){return .5+.5*Math.sin(x)}
export function dirtAt(x,y,z,seed){
 const ax=Math.abs(x),t=seed;
 const wave=.40*Math.sin(x*5.6+z*4.2+t+1.6*Math.sin(y*4))+.32*Math.sin(y*8.8-z*3.5+x*1.9+t*.4)+.22*Math.cos(x*10.4-z*4.8+y*2.2)+.12*Math.sin(z*16+y*9-x*4.7);
 let d=.49+wave+.11*stripe(z*3+x*6);
 if(z>.84){
    const eyes=Math.exp(-((ax-.365)**2/.028+(y-.28)**2/.025));
    const muzzle=1-smooth(Math.hypot(x/.46,(y-.01)/.33),.7,1.6);
    d-=(eyes*1.16+muzzle*1.55)*smooth(z,.84,1.23);
 }
 if(y>.65&&z>.52)d-=.32; d+=.075*Math.sin(x*23+2.2*Math.sin(y*13+z*9))+.053*Math.cos(y*21-z*12+x*5);
 return clamp((d-.13)*1.48,0,1);
}
export function makePig(){
 const group=new T.Group(), g=surface(), p=g.attributes.position,n=g.attributes.normal,count=p.count;
 const shade=new Float32Array(count*3), dirt=new Float32Array(count),weights=new Float32Array(count);
 const colors=['#ffb7a9','#f39291','#ef8986','#803f41','#c58275'].map(c=>new T.Color(c)),c=new T.Color();
 for(let i=0;i<count;i++){
   const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ax=Math.abs(x);
   c.copy(colors[0]);const cheek=Math.exp(-((ax-.48)**2/.025+(y-.035)**2/.016+(z-1.105)**2/.10));
   c.lerp(colors[1],Math.min(1,cheek*1.3));
   if(z>1.24)c.lerp(colors[2],smooth(z,1.26,1.405));
   if(z>1.39 && Math.hypot((ax-.135)/.066,(y-.048)/.088)<1) c.lerp(colors[3],clamp((1.542-z)*21,0,.99));
   const h=y-.76,u=ax-.50-h*.55,v=z-.60+h*.24+Math.max(0,h)*.38;
   if(y>.63&&v>0)c.lerp(colors[1],clamp(1-(u/.167)**2-((h-.06)/.251)**2,0,1)*smooth(v,.035,.09));
   c.lerp(colors[4],(1-smooth(y,-.929,-.857))*.65);
   c.toArray(shade,i*3);
 }
 const va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3(),ii=g.index.array;
 for(let j=0;j<ii.length;j+=3){const a=ii[j],b=ii[j+1],d=ii[j+2];va.fromBufferAttribute(p,a);vb.fromBufferAttribute(p,b).sub(va);vc.fromBufferAttribute(p,d).sub(va);let area=vb.cross(vc).length()/6;weights[a]+=area;weights[b]+=area;weights[d]+=area}
 g.setAttribute('color',new T.BufferAttribute(shade,3));g.setAttribute('grime',new T.BufferAttribute(dirt,1).setUsage(T.DynamicDrawUsage));
 const hit={value:new T.Vector3(9,9,9)},force={value:0};
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.43,metalness:0});
 mat.onBeforeCompile=s=>{
   s.uniforms.impact=hit;s.uniforms.press=force;
   s.vertexShader='attribute float grime; varying float mud; varying vec3 base; uniform vec3 impact; uniform float press;\n'+s.vertexShader;
   s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   mud=grime; base=position;
   float dist2=dot(position-impact,position-impact);
   transformed+=normal*(.027*grime-press*.067*exp(-dist2*16.)+press*.013*exp(-pow(sqrt(dist2)-.31,2.)*100.));`);
   s.fragmentShader='varying float mud; varying vec3 base;\n'+s.fragmentShader;
   s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   float swirl=sin(base.x*18.+3.*sin(base.z*8.5)+base.y*9.)*.5+.5;
   float grain=sin(base.x*116.+base.z*61.)*sin(base.y*93.-base.z*53.);
   float edge=smoothstep(.035,.22,mud+.026*grain);
   vec3 clay=mix(vec3(.42,.214,.115),vec3(.162,.074,.041),clamp(mud*.82+.18*swirl,0.,1.))*(1.+.027*grain);
   diffuseColor.rgb=mix(diffuseColor.rgb,clay,edge);`);
   s.fragmentShader=s.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.36,.46,smoothstep(.05,.6,mud));');
 };
 const skin=new T.Mesh(g,mat);skin.raycast=acceleratedRaycast;skin.castShadow=true;skin.receiveShadow=true;group.add(skin);
 const dark=new T.MeshStandardMaterial({color:0x392422,roughness:.26}),milk=new T.MeshBasicMaterial({color:0xfff8ea}), rose=new T.MeshStandardMaterial({color:0xba7671,roughness:.65});
 const sphere=new T.SphereGeometry(1,24,18),eyes=[];
 function bead(parent,m,x,y,z,a,b,c){let ob=new T.Mesh(sphere,m);ob.position.set(x,y,z);ob.scale.set(a,b,c);parent.add(ob);return ob}
 function line(points,w,material){const path=new T.CatmullRomCurve3(points.map(([x,y])=>new T.Vector3(x,y,front(x,y)+.012)));group.add(new T.Mesh(new T.TubeGeometry(path,14,w,7,false),material))}
 for(let side of [-1,1]){
   const x=side*.367,y=.287,z=front(x,y);
   const eye=new T.Group();eye.position.set(x,y,z+.012);eye.rotation.y=side*.49;group.add(eye);eyes.push(eye);
   bead(eye,dark,0,0,0,.073,.094,.043);bead(eye,milk,-.017,.032,.037,.018,.020,.009);
   line([[side*.32,.45],[side*.37,.468],[side*.414,.452]],.016,rose);
   for(let [dx,dy] of [[.46,.079],[.517,.088],[.49,.045]])bead(group,rose,side*dx,dy,front(side*dx,dy)+.006,.012,.01,.01);
 }
 line([[-.138,-.179],[-.069,-.209],[.01,-.219],[.083,-.204],[.142,-.174]],.017,rose);
 return {group,g,p,n,skin,dirt,weights,hit,force,eyes};
}
