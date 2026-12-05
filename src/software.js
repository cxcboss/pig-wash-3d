import * as T from 'three';

const plates = [
 {url:'art/courtyard-near.webp',w:5,h:9},{url:'art/courtyard-middle.webp',w:7,h:7},{url:'art/courtyard-wide.webp',w:15,h:6}
];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const display = new Uint8ClampedArray(4097);
for(let i=0;i<display.length;i++){
 const linear=i/2048;
 const tone=clamp((linear*(2.51*linear+.03))/(linear*(2.43*linear+.59)+.14),0,1);
 display[i]=255*(tone<=.0031308?12.92*tone:1.055*Math.pow(tone,1/2.4)-.055);
}
const colorByte=v=>display[clamp(Math.round(v*2048),0,4096)];

// Orthographic triangle rasterization for browsers without a usable WebGL context.
// Depth, mud, deformations and the player's ray casts use the live mesh in both renderers.
export class SoftwareBath {
 constructor(canvas){
  this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
  if(!this.ctx)throw new Error('2D canvas unavailable');
  this.buffers=new WeakMap();this.textures=new Map();this.combined=new T.Matrix4();
  this.viewProjection=new T.Matrix4();this.normalMatrix=new T.Matrix3();this.instance=new T.Matrix4();
  this.instanceWorld=new T.Matrix4();this.tint=new T.Color();this.last=0;
 }
 setSize(w,h){
  this.aspect=w/h;
  const scale=Math.min(devicePixelRatio,1.45,680/Math.max(w,h));
  this.width=this.canvas.width=Math.max(1,Math.round(w*scale));
  this.height=this.canvas.height=Math.max(1,Math.round(h*scale));
  this.frame=this.ctx.createImageData(this.width,this.height);
  this.depth=new Float32Array(this.width*this.height);this.plateKey='';
 }
 background(camera){
  const plate=plates[this.aspect<.8?0:this.aspect<1.36?1:2];
  let image=this.textures.get(plate);
  if(!image){
   image=new Image();image.src=plate.url;this.textures.set(plate,image);
  }
  const key=plate.url+'/'+camera.zoom.toFixed(2)+'/'+image.naturalWidth;
  if(key!==this.plateKey){
   const ctx=this.ctx,w=this.width,h=this.height,px=h*camera.zoom/(camera.top-camera.bottom);
   ctx.fillStyle='#a4d6ce';ctx.fillRect(0,0,w,h);
   if(image.naturalWidth)ctx.drawImage(image,(w-plate.w*px)/2,(h-plate.h*px)/2,plate.w*px,plate.h*px);
   this.base=ctx.getImageData(0,0,w,h).data;this.plateKey=key;
  }
  this.frame.data.set(this.base);this.depth.fill(Infinity);
 }
 render(scene,camera){
  const now=performance.now();if(now-this.last<31)return;this.last=now;
  this.background(camera);scene.updateMatrixWorld();camera.updateMatrixWorld();
  this.viewProjection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
  scene.traverseVisible(o=>{
   if(!o.isMesh)return;
   if(!o.isInstancedMesh){this.mesh(o,o.matrixWorld,o.material.color);return}
   for(let i=0;i<o.count;i++){
    o.getMatrixAt(i,this.instance);if(this.instance.elements[0]===0)continue;
    this.instanceWorld.multiplyMatrices(o.matrixWorld,this.instance);
    if(o.instanceColor)o.getColorAt(i,this.tint);else this.tint.copy(o.material.color);
    this.mesh(o,this.instanceWorld,this.tint);
   }
  });
  this.ctx.putImageData(this.frame,0,0);
 }
 mesh(o,world,tint){
  const g=o.geometry,p=g.attributes.position,n=g.attributes.normal,vc=g.attributes.color,dirt=g.attributes.grime;
  const proj=this.combined.multiplyMatrices(this.viewProjection,world).elements;
  const nm=this.normalMatrix.getNormalMatrix(world).elements,mat=o.material,w=this.width,h=this.height;
  let verts=this.buffers.get(g);if(!verts){verts=new Float32Array(p.count*6);this.buffers.set(g,verts)}
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i),nx=n?n.getX(i):0,ny=n?n.getY(i):1,nz=n?n.getZ(i):0;
   let r=vc?vc.getX(i):tint.r,green=vc?vc.getY(i):tint.g,b=vc?vc.getZ(i):tint.b;
   if(dirt){
    const d=dirt.getX(i),impact=this.pig.hit.value,force=this.pig.force.value;
    const ds=(x-impact.x)**2+(y-impact.y)**2+(z-impact.z)**2;
    let push=.027*d;
    if(force>.002&&ds<.9)push+=force*(-.067*Math.exp(-16*ds)+.013*Math.exp(-100*(Math.sqrt(ds)-.31)**2));
    const edge=clamp((d-.035)/.185,0,1),mix=edge*edge*(3-2*edge),tone=clamp(d*.82+.09+.09*Math.sin(x*18+3*Math.sin(z*8.5)+y*9),0,1);
    r+=(.42-.258*tone-r)*mix;green+=(.214-.14*tone-green)*mix;b+=(.115-.074*tone-b)*mix;
    x+=this.pig.earFlex.value*T.MathUtils.smoothstep(y,.61,1.55)*(.7+.3*Math.sign(x));
    y+=this.pig.sniff.value*T.MathUtils.smoothstep(z,1.04,1.48);x+=nx*push;y+=ny*push;z+=nz*push;
   }
   let light=1,spec=0;
   if(!mat.isMeshBasicMaterial){
    let ax=nm[0]*nx+nm[3]*ny+nm[6]*nz,ay=nm[1]*nx+nm[4]*ny+nm[7]*nz,az=nm[2]*nx+nm[5]*ny+nm[8]*nz;
    const inv=1/(Math.sqrt(ax*ax+ay*ay+az*az)||1);ax*=inv;ay*=inv;az*=inv;
    const diffuse=Math.max(0,-.42*ax+.75*ay+.51*az);
    light=.36+.15*ay+.85*diffuse+.14*Math.max(0,.6*ax+.5*ay-.62*az);
    spec=(.15+(g.attributes.wetness?.getX(i)||0)*.16)*Math.pow(Math.max(0,-.27*ax+.56*ay+.78*az),36);
   }
   const j=i*6;verts[j]=(proj[0]*x+proj[4]*y+proj[8]*z+proj[12]+1)*w*.5;
   verts[j+1]=(1-proj[1]*x-proj[5]*y-proj[9]*z-proj[13])*h*.5;
   verts[j+2]=proj[2]*x+proj[6]*y+proj[10]*z+proj[14];
   verts[j+3]=colorByte(r*light*1.09+spec);verts[j+4]=colorByte(green*light+spec*.96);verts[j+5]=colorByte(b*light*.96+spec*.90);
  }
  const indices=g.index?.array,count=indices?indices.length:p.count;
  for(let k=0;k<count;k+=3)this.triangle(verts,(indices?indices[k]:k)*6,(indices?indices[k+1]:k+1)*6,(indices?indices[k+2]:k+2)*6,mat.opacity,mat.side===T.DoubleSide);
 }
 triangle(v,a,b,c,alpha,both){
  const x=v[a],y=v[a+1],bx=v[b]-x,by=v[b+1]-y,cx=v[c]-x,cy=v[c+1]-y,det=bx*cy-by*cx;
  if((both?Math.abs(det): -det)<.002)return;
  const w=this.width,h=this.height,inv=1/det;
  const loX=Math.max(0,Math.ceil(Math.min(x,x+bx,x+cx)-.5)),hiX=Math.min(w-1,Math.floor(Math.max(x,x+bx,x+cx)-.5));
  const loY=Math.max(0,Math.ceil(Math.min(y,y+by,y+cy)-.5)),hiY=Math.min(h-1,Math.floor(Math.max(y,y+by,y+cy)-.5));
  const du=cy*inv,dv=-by*inv,px=this.frame.data,depth=this.depth;
  for(let j=loY;j<=hiY;j++){
   let u=((loX+.5-x)*cy-(j+.5-y)*cx)*inv,vv=((j+.5-y)*bx-(loX+.5-x)*by)*inv;
   for(let i=loX,index=j*w+loX;i<=hiX;i++,index++,u+=du,vv+=dv){
    const s=1-u-vv;if(u<0||vv<0||s<0)continue;
    const z=s*v[a+2]+u*v[b+2]+vv*v[c+2];if(z>=depth[index])continue;
    depth[index]=z;const offset=index*4;
    for(let k=0;k<3;k++){const color=s*v[a+3+k]+u*v[b+3+k]+vv*v[c+3+k];px[offset+k]+=alpha*(color-px[offset+k])}
   }
  }
 }
}
