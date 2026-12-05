import * as T from 'three';
import { landscape,spring } from './garden.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const V=(x,y,z)=>new T.Vector3(x,y,z);
const material=(color,roughness=.55,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
function paint(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d');draw(ctx,w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
function tiles(bg,grout,grid=4){return paint(512,512,(c,w,h)=>{c.fillStyle=grout;c.fillRect(0,0,w,h);const s=w/grid;
 for(let j=0;j<grid;j++)for(let i=0;i<grid;i++){c.fillStyle=bg;c.fillRect(i*s+2,j*s+2,s-4,s-4);c.fillStyle='rgba(255,255,245,.27)';c.fillRect(i*s+3,j*s+3,s-6,2);c.fillStyle='rgba(54,82,68,.11)';c.fillRect(i*s+3,(j+1)*s-5,s-6,2)}
})}
export function bath(scene){
 const world=new T.Group();scene.add(world);
 function add(g,m,x,y,z,parent=world){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
 function box(x,y,z,w,h,d,m,r=.06){return add(new RoundedBoxGeometry(w,h,d,2,Math.min(r,w/2,h/2,d/2)),m,x,y,z)}
 function cyl(x,y,z,r1,r2,h,m){return add(new T.CylinderGeometry(r1,r2,h,64),m,x,y,z)}
 function ell(x,y,z,a,b,c,m){let o=add(new T.SphereGeometry(1,24,16),m,x,y,z);o.scale.set(a,b,c);return o}
 function tube(points,r,m){return add(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>V(...p))),32,r,12,false),m,0,0,0)}
 const sage=material('#79a99a'),rim=material('#aed6c2',.35),brass=material('#c19050',.29,.35),wood=material('#bc8655'),cream=material('#f7e6c8'),indigo=material('#375f68'),moss=material('#5a8e76'),salmon=material('#e7a185');
 const garden=spring(world);
 const sky=add(new T.PlaneGeometry(15.6,5.85),new T.MeshBasicMaterial({map:landscape(),toneMapped:false}),0,2.22,-3.48);sky.castShadow=sky.receiveShadow=false;
 const wallTex=tiles('#89bcab','#b9d1b6',4);wallTex.wrapS=wallTex.wrapT=T.RepeatWrapping;wallTex.repeat.set(12,1);
 const wall=add(new T.BoxGeometry(25,1,.20),new T.MeshStandardMaterial({map:wallTex,roughness:.45}),0,.28,-2.73);
 box(0,.82,-2.71,25,.12,.34,material('#e4bd86'),.052);
 box(2.37,.46,-2.62,.10,1.3,.11,wood,.025);box(2.70,.46,-2.62,.10,1.3,.11,wood,.025);
 // Rounded terrazzo washing dais, a glazed rim and a slip-resistant inset.
 const plinth=cyl(0,.003,0,1.64,1.58,.18,sage);plinth.scale.z=.90;
 const lip=cyl(0,.104,0,1.655,1.64,.065,rim);lip.scale.z=.90;
 const inset=cyl(0,.145,0,1.52,1.52,.027,material('#eed2a7'));inset.scale.z=.90;
 for(let i=0;i<1;i++){let t=add(new T.TorusGeometry(1.35+i*.052,.007,6,128),material('#d2ad7f'),0,.162,0);t.rotation.x=Math.PI/2;t.scale.y=.90}
 // A soft print underneath the feet grounds the model even at low shadow resolution.
 const wetCanvas=document.createElement('canvas');wetCanvas.width=wetCanvas.height=192;
 const wetContext=wetCanvas.getContext('2d'),wetMap=new T.CanvasTexture(wetCanvas);wetMap.generateMipmaps=false;wetMap.minFilter=T.LinearFilter;
 let wetChanged=false,evaporateAt=0;
 inset.material.onBeforeCompile=shader=>{
  shader.uniforms.bathWet={value:wetMap};
  shader.vertexShader='varying vec2 stoneUV;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nstoneUV=vec2(.5)+vec2(position.x/3.04,position.z/3.04);');
  shader.fragmentShader='varying vec2 stoneUV; uniform sampler2D bathWet;\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec4 puddle=texture2D(bathWet,stoneUV); float film=puddle.a; diffuseColor.rgb*=1.-film*.27; diffuseColor.rgb+=vec3(.016,.027,.028)*film; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.105,.044),film*(1.-puddle.b)*.26);');
  shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.13,film);');
 };
 function wetAt(p,dirty){
  const x=(.5+p.x/3.04)*192,y=(.5-p.z/(3.04*.90))*192,r=9+Math.random()*5;
  const stain=wetContext.createRadialGradient(x,y,0,x,y,r);stain.addColorStop(0,dirty?'rgba(154,100,60,.57)':'rgba(180,218,208,.47)');stain.addColorStop(.64,'rgba(176,199,176,.32)');stain.addColorStop(1,'rgba(160,197,188,0)');
  wetContext.fillStyle=stain;wetContext.fillRect(x-r,y-r,r*2,r*2);wetChanged=true;
 }
 function updateWet(t){
  if(t-evaporateAt>.4){wetContext.globalCompositeOperation='destination-out';wetContext.fillStyle='rgba(0,0,0,.037)';wetContext.fillRect(0,0,192,192);wetContext.globalCompositeOperation='source-over';evaporateAt=t;wetChanged=true}
  if(wetChanged){wetMap.needsUpdate=true;wetChanged=false}
 }
 const shadowTex=paint(128,128,(c)=>{let grad=c.createRadialGradient(64,64,3,64,64,63);grad.addColorStop(0,'rgba(77,62,44,.40)');grad.addColorStop(.56,'rgba(77,62,44,.22)');grad.addColorStop(1,'rgba(77,62,44,0)');c.fillStyle=grad;c.fillRect(0,0,128,128)});
 const contact=add(new T.PlaneGeometry(2.20,2.1),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false}),0,.17,0);contact.rotation.x=-Math.PI/2;contact.castShadow=false;
 const tapStart=world.children.length;
 // Tap, wheel handle and enamel hot-water dot.
 tube([[-2.25,-.08,-.9],[-2.25,.85,-.9],[-2.25,1.18,-.90],[-2.14,1.31,-.87],[-1.91,1.32,-.79],[-1.80,1.26,-.67],[-1.80,1.14,-.62]],.055,brass);
 cyl(-1.8,1.14,-.62,.069,.084,.095,brass);cyl(-2.25,.67,-.90,.085,.085,.13,brass);
 tube([[-2.25,.76,-.90],[-2.25,.76,-.67]],.046,brass);
 let wheel=add(new T.TorusGeometry(.127,.031,8,32),indigo,-2.25,.76,-.64);for(let a=0;a<3;a++){const b=a*Math.PI*2/3;tube([[-2.25,.76,-.64],[-2.25+.112*Math.cos(b),.76+.112*Math.sin(b),-.64]],.021,indigo)}
 ell(-2.25,.76,-.607,.04,.04,.018,cream);
 const pailStart=world.children.length;
 // Cedar pail with staves, hoop and folded terry cloth.
 const bx=2.04,bz=-.70;box(bx,-.02,bz,.90,.13,.76,wood,.08); cyl(bx,.22,bz,.37,.314,.58,wood);
 for(let j=0;j<14;j++){let a=j*Math.PI/7;tube([[bx+.316*Math.cos(a),-.022,bz+.316*Math.sin(a)],[bx+.364*Math.cos(a),.50,bz+.364*Math.sin(a)]],.006,material('#996a49'))}
 for(let h of [.06,.394]){let tor=add(new T.TorusGeometry(h>.3?.357:.326,.019,8,52),brass,bx,h,bz);tor.rotation.x=Math.PI/2}
 cyl(bx,.516,bz,.354,.354,.018,material('#8b6146'));
 for(let j=0;j<2;j++){const ob=box(bx+.03,.562+j*.107,bz,.63,.125,.45,j?cream:salmon,.057);ob.rotation.y=-.13+j*.23}
 for(let dx of [-.19,-.145])box(bx+dx,.681,bz+.013,.021,.124,.458,sage,.008).rotation.y=.10;
 const shelfStart=world.children.length;
 // Small amber pump and a sprig on the ledge.
 box(2.43,1.06,-2.46,1.45,.09,.50,wood,.025);
 box(2.03,1.34,-2.42,.255,.46,.22,material('#ab703e',.35),.062);
 box(2.03,1.34,-2.30,.185,.20,.018,cream,.012);
 const seal=paint(128,144,(c)=>{c.fillStyle='#f9e3bb';c.fillRect(0,0,128,144);c.strokeStyle='#688e81';c.lineWidth=4;c.strokeRect(8,8,112,128);
 c.fillStyle='#d48c71';for(let j=0;j<5;j++){const a=j*Math.PI*2/5;c.beginPath();c.ellipse(64+18*Math.sin(a),60+18*Math.cos(a),11,16,-a,0,Math.PI*2);c.fill()}c.fillStyle='#e8be70';c.beginPath();c.arc(64,60,9,0,Math.PI*2);c.fill();c.fillStyle='#769b87';c.fillRect(36,101,56,4);c.fillRect(46,113,36,3)});
 const label=add(new T.PlaneGeometry(.174,.19),new T.MeshStandardMaterial({map:seal}),2.03,1.34,-2.289);label.castShadow=false;cyl(2.03,1.6,-2.42,.052,.056,.082,indigo);box(2.07,1.66,-2.42,.18,.053,.073,indigo,.022);
 let vase=cyl(2.75,1.26,-2.43,.134,.105,.33,rim);
 for(let j=0;j<6;j++){const dx=(j-2.5)*.096,hi=1.72+(j%3)*.093;
 tube([[2.75,1.4,-2.43],[2.75+dx*.55,1.61,-2.43],[2.75+dx,hi,-2.43+.05*Math.sin(j)]],.014,moss);
 let leaf=ell(2.75+dx,hi,-2.43,.073,.153,.038,j%2?moss:sage);leaf.rotation.z=-dx*2.6;}
 const shelfEnd=world.children.length;
 function collect(start,end){const group=new T.Group();for(const child of world.children.slice(start,end))group.add(child);return group}
 const shelf=collect(shelfStart,shelfEnd),pail=collect(pailStart,shelfStart),tap=collect(tapStart,pailStart);world.add(shelf,pail,tap);
 // Indigo-dyed entry curtain; its seams open onto the painted mountain view.
 const cloth=paint(384,200,(c,w,h)=>{c.fillStyle='#537882';c.fillRect(0,0,w,h);c.strokeStyle='#dedcc1';c.lineWidth=2;c.strokeRect(7,6,w-14,h-13);
 c.lineWidth=5;c.lineCap='round';for(let i=0;i<3;i++){c.beginPath();c.moveTo(170+i*19,90);c.bezierCurveTo(153+i*19,70,183+i*19,65,168+i*19,45);c.stroke()}
 c.beginPath();c.ellipse(190,106,42,12,0,0,Math.PI);c.stroke();c.beginPath();c.moveTo(155,125);c.quadraticCurveTo(190,137,225,125);c.stroke();
 for(let i=0;i<120;i++){c.fillStyle=i%2?'#ffffff08':'#16251b08';c.fillRect(i*3.2,0,1,h)}});
 const curtain=new T.Group();world.add(curtain);
 for(let i=0;i<3;i++){const tex=cloth.clone();tex.needsUpdate=true;tex.repeat.x=.325;tex.offset.x=i/3;const flap=add(new T.BoxGeometry(.445,.68,.035),new T.MeshStandardMaterial({map:tex,color:0xffffff,roughness:.94}),i*.465,0,0,curtain);flap.rotation.z=(i-1)*.010}
 const rail=box(-2.31,2.995,-2.48,1.69,.08,.10,wood,.04);
 const post=box(-2.96,1.75,-2.53,.095,2.52,.11,wood,.04);
 curtain.position.set(-2.78,2.64,-2.44);
 return {contact,wetAt,tick(t){garden.tick(t);updateWet(t)},layout(aspect){garden.layout(aspect);const tight=T.MathUtils.smoothstep(1.4-aspect,0,.78);tap.position.x=tight*.68;pail.position.x=-tight*.62;shelf.position.x=-tight*.9;curtain.position.x=-2.78+tight*.85;rail.position.x=curtain.position.x+.465;post.position.x=rail.position.x-.68;curtain.position.y=2.64+tight*.10;rail.position.y=curtain.position.y+.355}};
}
