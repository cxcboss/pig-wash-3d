var ym=0,Zf=1,_m=2;var Jf=1,iu=2,Wi=3,Rn=0,Sn=1,en=2,as=0,dr=1,$f=2,Kf=3,Qf=4,vm=5,Os=100,Mm=101,bm=102,Sm=103,Tm=104,wm=200,Am=201,Em=202,Cm=203,Cl=204,Rl=205,Rm=206,Im=207,Pm=208,Dm=209,Lm=210,Um=211,Nm=212,Fm=213,Bm=214,su=0,ru=1,ou=2,pr=3,au=4,cu=5,lu=6,uu=7,jf=0,Om=1,zm=2,cs=0,km=1,Vm=2,Gm=3,hu=4,Hm=5,Wm=6,Xm=7;var td=300,Sr=301,Tr=302,fu=303,du=304,ic=306,zs=1e3,Bs=1001,Il=1002,qn=1003,qm=1004;var sc=1005;var ni=1006,pu=1007;var Ws=1008;var Pi=1009,ed=1010,nd=1011,Do=1012,mu=1013,ls=1014,ii=1015,Lo=1016,gu=1017,xu=1018,Uo=1020,id=35902,sd=35899,rd=1021,od=1022,Yn=1023,xo=1026,No=1027,yu=1028,rc=1029,ad=1030,_u=1031;var vu=1033,oc=33776,ac=33777,cc=33778,lc=33779,Mu=35840,bu=35841,Su=35842,Tu=35843,wu=36196,Au=37492,Eu=37496,Cu=37808,Ru=37809,Iu=37810,Pu=37811,Du=37812,Lu=37813,Uu=37814,Nu=37815,Fu=37816,Bu=37817,Ou=37818,zu=37819,ku=37820,Vu=37821,Gu=36492,Hu=36494,Wu=36495,Xu=36283,qu=36284,Yu=36285,Zu=36286;var Ca=2300,Pl=2301,Al=2302,Ff=2400,Bf=2401,Of=2402;var Ym=3200,Zm=3201;var cd=0,Jm=1,us="",qe="srgb",mr="srgb-linear",Ra="linear",Le="srgb";var ur=7680;var zf=519,$m=512,Km=513,Qm=514,ld=515,jm=516,t0=517,e0=518,n0=519,Dl=35044,wr=35048;var ud="300 es",pi=2e3,Ia=2001;var rs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zp=1234567,Ta=Math.PI/180,yo=180/Math.PI;function Vi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Kx(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qx(i,t,e){return i!==t?(e-i)/(t-i):0}function wa(i,t,e){return(1-e)*i+e*t}function jx(i,t,e,n){return wa(i,t,1-Math.exp(-e*n))}function ty(i,t=1){return t-Math.abs(hd(i,t*2)-t)}function ey(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ny(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function iy(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sy(i,t){return i+Math.random()*(t-i)}function ry(i){return i*(.5-Math.random())}function oy(i){i!==void 0&&(zp=i);let t=zp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ay(i){return i*Ta}function cy(i){return i*yo}function ly(i){return(i&i-1)===0&&i!==0}function uy(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fy(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ai(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function De(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var un={DEG2RAD:Ta,RAD2DEG:yo,generateUUID:Vi,clamp:ae,euclideanModulo:hd,mapLinear:Kx,inverseLerp:Qx,lerp:wa,damp:jx,pingpong:ty,smoothstep:ey,smootherstep:ny,randInt:iy,randFloat:sy,randFloatSpread:ry,seededRandom:oy,degToRad:ay,radToDeg:cy,isPowerOfTwo:ly,ceilPowerOfTwo:uy,floorPowerOfTwo:hy,setQuaternionFromProperEuler:fy,normalize:De,denormalize:Ai},mt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let b=Math.sqrt(_),T=Math.atan2(b,p*v);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let y=a*v;if(c=c*m+f*y,l=l*m+d*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return af.copy(this).projectOnVector(t),this.sub(af)}reflect(t){return this.sub(af.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},af=new L,kp=new Ze,oe=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],_=s[4],y=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*x+a*v+c*b,r[3]=o*m+a*_+c*T,r[6]=o*p+a*y+c*w,r[1]=l*x+u*v+h*b,r[4]=l*m+u*_+h*T,r[7]=l*p+u*y+h*w,r[2]=f*x+d*v+g*b,r[5]=f*m+d*_+g*T,r[8]=f*p+d*y+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cf.makeScale(t,e)),this}rotate(t){return this.premultiply(cf.makeRotation(-t)),this}translate(t,e){return this.premultiply(cf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cf=new oe;function fd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _o(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function i0(){let i=_o("canvas");return i.style.display="block",i}var Vp={};function vo(i){i in Vp||(Vp[i]=!0,console.warn(i))}function s0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hp=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dy(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Le&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Le&&(s.r=go(s.r),s.g=go(s.g),s.b=go(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:Ra,toXYZ:Gp,fromXYZ:Hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:Gp,fromXYZ:Hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Se=dy();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function go(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jr,Ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Jr===void 0&&(Jr=_o("canvas")),Jr.width=t.width,Jr.height=t.height;let s=Jr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Jr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},py=0,Mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:py++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lf(s[o].image)):r.push(lf(s[o]))}else r=lf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var my=0,uf=new L,In=class i extends rs{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bs,s=Bs,r=ni,o=Ws,a=Yn,c=Pi,l=i.DEFAULT_ANISOTROPY,u=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=Vi(),this.name="",this.source=new Mo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(uf).x}get height(){return this.source.getSize(uf).y}get depth(){return this.source.getSize(uf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==td)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case Bs:t.x=t.x<0?0:1;break;case Il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case Bs:t.y=t.y<0?0:1;break;case Il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=td;In.DEFAULT_ANISOTROPY=1;var Je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,y=(d+1)/2,b=(p+1)/2,T=(u+f)/4,w=(h+x)/4,C=(g+m)/4;return _>y&&_>b?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=w/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=C/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ul=class extends rs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new In(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Mo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Ul{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nl=class extends In{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=qn,this.minFilter=qn,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ue=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qc.copy(n.boundingBox)),Qc.applyMatrix4(t.matrixWorld),this.union(Qc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),jc.subVectors(this.max,da),$r.subVectors(t.a,da),Kr.subVectors(t.b,da),Qr.subVectors(t.c,da),Ps.subVectors(Kr,$r),Ds.subVectors(Qr,Kr),sr.subVectors($r,Qr);let e=[0,-Ps.z,Ps.y,0,-Ds.z,Ds.y,0,-sr.z,sr.y,Ps.z,0,-Ps.x,Ds.z,0,-Ds.x,sr.z,0,-sr.x,-Ps.y,Ps.x,0,-Ds.y,Ds.x,0,-sr.y,sr.x,0];return!hf(e,$r,Kr,Qr,jc)||(e=[1,0,0,0,1,0,0,0,1],!hf(e,$r,Kr,Qr,jc))?!1:(tl.crossVectors(Ps,Ds),e=[tl.x,tl.y,tl.z],hf(e,$r,Kr,Qr,jc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new L,new L,new L,new L,new L,new L,new L,new L],Si=new L,Qc=new Ue,$r=new L,Kr=new L,Qr=new L,Ps=new L,Ds=new L,sr=new L,da=new L,jc=new L,tl=new L,rr=new L;function hf(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){rr.fromArray(i,r);let a=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=t.dot(rr),l=e.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var gy=new Ue,pa=new L,ff=new L,Xn=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gy.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pa.subVectors(t,this.center);let e=pa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ff.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pa.copy(t.center).add(ff)),this.expandByPoint(pa.copy(t.center).sub(ff))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ts=new L,df=new L,el=new L,Ls=new L,pf=new L,nl=new L,mf=new L,Ei=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ts)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ts.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ts.copy(this.origin).addScaledVector(this.direction,e),ts.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){df.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),Ls.copy(this.origin).sub(df);let r=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=Ls.dot(this.direction),c=-Ls.dot(el),l=Ls.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(df).addScaledVector(el,f),d}intersectSphere(t,e){ts.subVectors(t.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ts)!==null}intersectTriangle(t,e,n,s,r){pf.subVectors(e,t),nl.subVectors(n,t),mf.crossVectors(pf,nl);let o=this.direction.dot(mf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ls.subVectors(this.origin,t);let c=a*this.direction.dot(nl.crossVectors(Ls,nl));if(c<0)return null;let l=a*this.direction.dot(pf.cross(Ls));if(l<0||c+l>o)return null;let u=-a*Ls.dot(mf);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/jr.setFromMatrixColumn(t,0).length(),r=1/jr.setFromMatrixColumn(t,1).length(),o=1/jr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xy,t,yy)}lookAt(t,e,n){let s=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Us.crossVectors(n,ti),Us.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Us.crossVectors(n,ti)),Us.normalize(),il.crossVectors(ti,Us),s[0]=Us.x,s[4]=il.x,s[8]=ti.x,s[1]=Us.y,s[5]=il.y,s[9]=ti.y,s[2]=Us.z,s[6]=il.z,s[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],_=n[7],y=n[11],b=n[15],T=s[0],w=s[4],C=s[8],S=s[12],M=s[1],A=s[5],I=s[9],D=s[13],N=s[2],z=s[6],B=s[10],V=s[14],F=s[3],G=s[7],O=s[11],X=s[15];return r[0]=o*T+a*M+c*N+l*F,r[4]=o*w+a*A+c*z+l*G,r[8]=o*C+a*I+c*B+l*O,r[12]=o*S+a*D+c*V+l*X,r[1]=u*T+h*M+f*N+d*F,r[5]=u*w+h*A+f*z+d*G,r[9]=u*C+h*I+f*B+d*O,r[13]=u*S+h*D+f*V+d*X,r[2]=g*T+x*M+m*N+p*F,r[6]=g*w+x*A+m*z+p*G,r[10]=g*C+x*I+m*B+p*O,r[14]=g*S+x*D+m*V+p*X,r[3]=v*T+_*M+y*N+b*F,r[7]=v*w+_*A+y*z+b*G,r[11]=v*C+_*I+y*B+b*O,r[15]=v*S+_*D+y*V+b*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,_=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,y=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,b=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=e*v+n*_+s*y+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=v*w,t[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*w,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=_*w,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=y*w,t[9]=(g*h*r-u*x*r-g*n*d+e*x*d+u*n*p-e*h*p)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=b*w,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*w,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=c*l,_=c*u,y=c*h,b=n.x,T=n.y,w=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+y)*b,s[2]=(g-_)*b,s[3]=0,s[4]=(d-y)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+_)*w,s[9]=(m-v)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),a=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ti.copy(this);let l=1/r,u=1/o,h=1/a;return Ti.elements[0]*=l,Ti.elements[1]*=l,Ti.elements[2]*=l,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=h,Ti.elements[9]*=h,Ti.elements[10]*=h,e.setFromRotationMatrix(Ti),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===pi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Ia)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=pi,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===pi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Ia)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},jr=new L,Ti=new $t,xy=new L(0,0,0),yy=new L(1,1,1),Us=new L,il=new L,ti=new L,Wp=new $t,Xp=new Ze,si=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_y=0,qp=new L,to=new Ze,es=new $t,sl=new L,ma=new L,vy=new L,My=new Ze,Yp=new L(1,0,0),Zp=new L(0,1,0),Jp=new L(0,0,1),$p={type:"added"},by={type:"removed"},eo={type:"childadded",child:null},gf={type:"childremoved",child:null},dn=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_y++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new si,n=new Ze,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new oe}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Yp,t)}rotateY(t){return this.rotateOnAxis(Zp,t)}rotateZ(t){return this.rotateOnAxis(Jp,t)}translateOnAxis(t,e){return qp.copy(t).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yp,t)}translateY(t){return this.translateOnAxis(Zp,t)}translateZ(t){return this.translateOnAxis(Jp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sl.copy(t):sl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?es.lookAt(ma,sl,this.up):es.lookAt(sl,ma,this.up),this.quaternion.setFromRotationMatrix(es),s&&(es.extractRotation(s.matrixWorld),to.setFromRotationMatrix(es),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($p),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(by),gf.child=t,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),es.multiply(t.parent.matrixWorld)),t.applyMatrix4(es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($p),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,t,vy),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,My,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};dn.DEFAULT_UP=new L(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new L,ns=new L,xf=new L,is=new L,no=new L,io=new L,Kp=new L,yf=new L,_f=new L,vf=new L,Mf=new Je,bf=new Je,Sf=new Je,bn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ns.subVectors(n,e),xf.subVectors(t,e);let o=wi.dot(wi),a=wi.dot(ns),c=wi.dot(xf),l=ns.dot(ns),u=ns.dot(xf),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,is)===null?!1:is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,is)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,is.x),c.addScaledVector(o,is.y),c.addScaledVector(a,is.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Mf.setScalar(0),bf.setScalar(0),Sf.setScalar(0),Mf.fromBufferAttribute(t,e),bf.fromBufferAttribute(t,n),Sf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Mf,r.x),o.addScaledVector(bf,r.y),o.addScaledVector(Sf,r.z),o}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ns.subVectors(t,e),wi.cross(ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),wi.cross(ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;no.subVectors(s,n),io.subVectors(r,n),yf.subVectors(t,n);let c=no.dot(yf),l=io.dot(yf);if(c<=0&&l<=0)return e.copy(n);_f.subVectors(t,s);let u=no.dot(_f),h=io.dot(_f);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(no,o);vf.subVectors(t,r);let d=no.dot(vf),g=io.dot(vf);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(io,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return Kp.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(Kp,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(no,o).addScaledVector(io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},r0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ns={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Tf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=hd(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Tf(o,r,t+1/3),this.g=Tf(o,r,t),this.b=Tf(o,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=r0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=go(t.r),this.g=go(t.g),this.b=go(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Se.workingToColorSpace(En.copy(this),t),Math.round(ae(En.r*255,0,255))*65536+Math.round(ae(En.g*255,0,255))*256+Math.round(ae(En.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(En.copy(this),e);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(En.copy(this),e),t.r=En.r,t.g=En.g,t.b=En.b,t}getStyle(t=qe){Se.workingToColorSpace(En.copy(this),t);let e=En.r,n=En.g,s=En.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ns),this.setHSL(Ns.h+t,Ns.s+e,Ns.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ns),t.getHSL(rl);let n=wa(Ns.h,rl.h,e),s=wa(Ns.s,rl.s,e),r=wa(Ns.l,rl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ie;ie.NAMES=r0;var Sy=0,os=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sy++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=dr,this.side=Rn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Rl,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ur,this.stencilZFail=ur,this.stencilZPass=ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==dr&&(n.blending=this.blending),this.side!==Rn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Cl&&(n.blendSrc=this.blendSrc),this.blendDst!==Rl&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ur&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ur&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ur&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},tn=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ln=new L,ol=new mt,Ty=0,Ce=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ty++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ol.fromBufferAttribute(this,e),ol.applyMatrix3(t),this.setXY(e,ol.x,ol.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ai(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ai(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ai(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ai(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}};var Da=class extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var La=class extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}},wy=0,di=new $t,wf=new dn,so=new L,ei=new Ue,ga=new Ue,_n=new L,Oe=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wy++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fd(t)?La:Da)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return di.makeRotationFromQuaternion(t),this.applyMatrix4(di),this}rotateX(t){return di.makeRotationX(t),this.applyMatrix4(di),this}rotateY(t){return di.makeRotationY(t),this.applyMatrix4(di),this}rotateZ(t){return di.makeRotationZ(t),this.applyMatrix4(di),this}translate(t,e,n){return di.makeTranslation(t,e,n),this.applyMatrix4(di),this}scale(t,e,n){return di.makeScale(t,e,n),this.applyMatrix4(di),this}lookAt(t){return wf.lookAt(t),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ei.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ga.setFromBufferAttribute(a),this.morphTargetsRelative?(_n.addVectors(ei.min,ga.min),ei.expandByPoint(_n),_n.addVectors(ei.max,ga.max),ei.expandByPoint(_n)):(ei.expandByPoint(ga.min),ei.expandByPoint(ga.max))}ei.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_n));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)_n.fromBufferAttribute(a,l),c&&(so.fromBufferAttribute(t,l),_n.add(so)),s=Math.max(s,n.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new L,c[C]=new L;let l=new L,u=new L,h=new L,f=new mt,d=new mt,g=new mt,x=new L,m=new L;function p(C,S,M){l.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let A=1/(d.x*g.y-g.x*d.y);isFinite(A)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(A),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(A),a[C].add(x),a[S].add(x),a[M].add(x),c[C].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,S=v.length;C<S;++C){let M=v[C],A=M.start,I=M.count;for(let D=A,N=A+I;D<N;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let _=new L,y=new L,b=new L,T=new L;function w(C){b.fromBufferAttribute(s,C),T.copy(b);let S=a[C];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(T,S);let A=y.dot(c[C])<0?-1:1;o.setXYZW(C,_.x,_.y,_.z,A)}for(let C=0,S=v.length;C<S;++C){let M=v[C],A=M.start,I=M.count;for(let D=A,N=A+I;D<N;D+=3)w(t.getX(D+0)),w(t.getX(D+1)),w(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new Ce(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qp=new $t,or=new Ei,al=new Xn,jp=new L,cl=new L,ll=new L,ul=new L,Af=new L,hl=new L,tm=new L,fl=new L,se=class extends dn{constructor(t=new Oe,e=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){hl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Af.fromBufferAttribute(h,t),o?hl.addScaledVector(Af,u):hl.addScaledVector(Af.sub(e),u))}e.add(hl)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),or.copy(t.ray).recast(t.near),!(al.containsPoint(or.origin)===!1&&(or.intersectSphere(al,jp)===null||or.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&(Qp.copy(r).invert(),or.copy(t.ray).applyMatrix4(Qp),!(n.boundingBox!==null&&or.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,or)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let T=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);s=dl(this,p,t,n,l,u,h,T,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),_=a.getX(m+1),y=a.getX(m+2);s=dl(this,o,t,n,l,u,h,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,b=_;y<b;y+=3){let T=y,w=y+1,C=y+2;s=dl(this,p,t,n,l,u,h,T,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,_=m+1,y=m+2;s=dl(this,o,t,n,l,u,h,v,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Ay(i,t,e,n,s,r,o,a){let c;if(t.side===Sn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Rn,a),c===null)return null;fl.copy(a),fl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(fl);return l<e.near||l>e.far?null:{distance:l,point:fl.clone(),object:i}}function dl(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,cl),i.getVertexPosition(c,ll),i.getVertexPosition(l,ul);let u=Ay(i,t,e,n,cl,ll,ul,tm);if(u){let h=new L;bn.getBarycoord(tm,cl,ll,ul,h),s&&(u.uv=bn.getInterpolatedAttribute(s,a,c,l,h,new mt)),r&&(u.uv1=bn.getInterpolatedAttribute(r,a,c,l,h,new mt)),o&&(u.normal=bn.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};bn.getNormal(cl,ll,ul,f.normal),u.face=f,u.barycoord=h}return u}var Ci=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function g(x,m,p,v,_,y,b,T,w,C,S){let M=y/w,A=b/C,I=y/2,D=b/2,N=T/2,z=w+1,B=C+1,V=0,F=0,G=new L;for(let O=0;O<B;O++){let X=O*A-D;for(let $=0;$<z;$++){let rt=$*M-I;G[x]=rt*v,G[m]=X*_,G[p]=N,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=T>0?1:-1,u.push(G.x,G.y,G.z),h.push($/w),h.push(1-O/C),V+=1}}for(let O=0;O<C;O++)for(let X=0;X<w;X++){let $=f+X+z*O,rt=f+X+z*(O+1),at=f+(X+1)+z*(O+1),ft=f+(X+1)+z*O;c.push($,rt,ft),c.push(rt,at,ft),F+=6}a.addGroup(d,F,S),d+=F,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ar(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){let t={};for(let e=0;e<i.length;e++){let n=Ar(i[e]);for(let s in n)t[s]=n[s]}return t}function Ey(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var o0={clone:Ar,merge:Pn},Cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ry=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cy,this.fragmentShader=Ry,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=Ey(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ua=class extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fs=new L,em=new mt,nm=new mt,Hn=class extends Ua{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=yo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return yo*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z),Fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fs.x,Fs.y).multiplyScalar(-t/Fs.z)}getViewSize(t,e){return this.getViewBounds(t,em,nm),e.subVectors(nm,em)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ro=-90,oo=1,Fl=class extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Hn(ro,oo,t,e);s.layers=this.layers,this.add(s);let r=new Hn(ro,oo,t,e);r.layers=this.layers,this.add(r);let o=new Hn(ro,oo,t,e);o.layers=this.layers,this.add(o);let a=new Hn(ro,oo,t,e);a.layers=this.layers,this.add(a);let c=new Hn(ro,oo,t,e);c.layers=this.layers,this.add(c);let l=new Hn(ro,oo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Na=class extends In{constructor(t=[],e=Sr,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bl=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ci(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:as});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Ws&&(e.minFilter=ni),new Fl(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Te=class extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Iy={type:"move"},So=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var To=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new L,wo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ai(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ai(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ai(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ai(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ai(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=De(e,this.array),n=De(n,this.array),s=De(s,this.array),r=De(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ks=class extends os{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ao,xa=new L,co=new L,lo=new L,uo=new mt,ya=new mt,a0=new $t,pl=new L,_a=new L,ml=new L,im=new mt,Ef=new mt,sm=new mt,gr=class extends dn{constructor(t=new ks){if(super(),this.isSprite=!0,this.type="Sprite",ao===void 0){ao=new Oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(e,5);ao.setIndex([0,1,2,0,2,3]),ao.setAttribute("position",new wo(n,3,0,!1)),ao.setAttribute("uv",new wo(n,2,3,!1))}this.geometry=ao,this.material=t,this.center=new mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),co.setFromMatrixScale(this.matrixWorld),a0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&co.multiplyScalar(-lo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;gl(pl.set(-.5,-.5,0),lo,o,co,s,r),gl(_a.set(.5,-.5,0),lo,o,co,s,r),gl(ml.set(.5,.5,0),lo,o,co,s,r),im.set(0,0),Ef.set(1,0),sm.set(1,1);let a=t.ray.intersectTriangle(pl,_a,ml,!1,xa);if(a===null&&(gl(_a.set(-.5,.5,0),lo,o,co,s,r),Ef.set(0,1),a=t.ray.intersectTriangle(pl,ml,_a,!1,xa),a===null))return;let c=t.ray.origin.distanceTo(xa);c<t.near||c>t.far||e.push({distance:c,point:xa.clone(),uv:bn.getInterpolation(xa,pl,_a,ml,im,Ef,sm,new mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function gl(i,t,e,n,s,r){uo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=r*uo.x-s*uo.y,ya.y=s*uo.x+r*uo.y):ya.copy(uo),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(a0)}var fr=class extends In{constructor(t=null,e=1,n=1,s,r,o,a,c,l=qn,u=qn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ao=class extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ho=new $t,rm=new $t,xl=[],om=new Ue,Py=new $t,va=new se,Ma=new Xn,Ba=class extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ao(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Py)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ue),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),om.copy(t.boundingBox).applyMatrix4(ho),this.boundingBox.union(om)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ho),Ma.copy(t.boundingSphere).applyMatrix4(ho),this.boundingSphere.union(Ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(va.geometry=this.geometry,va.material=this.material,va.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),t.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ho),rm.multiplyMatrices(n,ho),va.matrixWorld=rm,va.raycast(t,xl);for(let o=0,a=xl.length;o<a;o++){let c=xl[o];c.instanceId=r,c.object=this,e.push(c)}xl.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ao(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,yu,ii));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cf=new L,Dy=new L,Ly=new oe,Wn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cf.subVectors(n,e).cross(Dy.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Cf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ly.getNormalMatrix(t),s=this.coplanarPoint(Cf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ar=new Xn,Uy=new mt(.5,.5),yl=new L,Vs=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=pi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-g,b-v).normalize(),s[1].setComponents(l+o,d+u,p+g,b+v).normalize(),s[2].setComponents(l+a,d+h,p+x,b+_).normalize(),s[3].setComponents(l-a,d-h,p-x,b-_).normalize(),n)s[4].setComponents(c,f,m,y).normalize(),s[5].setComponents(l-c,d-f,p-m,b-y).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-y).normalize(),e===pi)s[5].setComponents(l+c,d+f,p+m,b+y).normalize();else if(e===Ia)s[5].setComponents(c,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ar.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ar.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ar)}intersectsSprite(t){ar.center.set(0,0,0);let e=Uy.distanceTo(t.center);return ar.radius=.7071067811865476+e,ar.applyMatrix4(t.matrixWorld),this.intersectsSphere(ar)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yl.x=s.normal.x>0?t.max.x:t.min.x,yl.y=s.normal.y>0?t.max.y:t.min.y,yl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zi=new $t,ki=new Vs,Ol=class i{constructor(){this.coordinateSystem=pi}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ki.setFromProjectionMatrix(zi,s.coordinateSystem,s.reversedDepth),ki.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ki.setFromProjectionMatrix(zi,s.coordinateSystem,s.reversedDepth),ki.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ki.setFromProjectionMatrix(zi,s.coordinateSystem,s.reversedDepth),ki.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ki.setFromProjectionMatrix(zi,s.coordinateSystem,s.reversedDepth),ki.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(zi.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),ki.setFromProjectionMatrix(zi,s.coordinateSystem,s.reversedDepth),ki.containsPoint(t))return!0}return!1}clone(){return new i}};function Rf(i,t){return i-t}function Ny(i,t){return i.z-t.z}function Fy(i,t){return t.z-i.z}var kf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Gn=new $t,By=new ie(1,1,1),am=new Vs,Oy=new Ol,_l=new Ue,cr=new Xn,ba=new L,cm=new L,zy=new L,If=new kf,Cn=new se,vl=[];function ky(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function lr(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Oa=class extends se{constructor(t,e,n=e*2,s){super(new Oe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new fr(e,t,t,Yn,ii);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new fr(e,t,t,rc,ls);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new fr(e,t,t,Yn,ii);n.colorSpace=Se.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new Ce(u,c,l);e.setAttribute(r,h)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Ce(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingBoxAt(r,_l).applyMatrix4(Gn),t.union(_l)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Gn),this.getBoundingSphereAt(r,cr).applyMatrix4(Gn),t.union(cr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Rf),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Gn.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(By.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Rf),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let h=e.getAttribute(u),f=n.getAttribute(u);ky(h,f,c);let d=h.itemSize;for(let g=h.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(s){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,c+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=s[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=r.index,g=d.array,x=t-h;for(let m=u;m<u+f;m++)g[m]=g[m]+x;d.array.copyWithin(e,u,u+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:u,reservedVertexCount:h}=l,f=r.attributes;for(let d in f){let g=f[d],{array:x,itemSize:m}=g;x.copyWithin(t*m,u*m,(u+h)*m),g.addUpdateRange(t*m,h*m)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ue,o=n.index,a=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(ba.fromBufferAttribute(a,u))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Xn;this.getBoundingBoxAt(t,_l),_l.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let h=l;o&&(h=o.getX(h)),ba.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(ba))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Rf);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);lr(this._multiDrawCounts,s),lr(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),lr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),lr(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),lr(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Oe,this._initializeGeometry(r));let o=this.geometry;r.index&&lr(r.index.array,o.index.array);for(let a in r.attributes)lr(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;Cn.material=this.material,Cn.geometry.index=o.index,Cn.geometry.attributes=o.attributes,Cn.geometry.boundingBox===null&&(Cn.geometry.boundingBox=new Ue),Cn.geometry.boundingSphere===null&&(Cn.geometry.boundingSphere=new Xn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=s[l];Cn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Cn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,Cn.geometry.boundingBox),this.getBoundingSphereAt(l,Cn.geometry.boundingSphere),Cn.raycast(t,vl);for(let h=0,f=vl.length;h<f;h++){let d=vl[h];d.object=this,d.batchId=a,e.push(d)}vl.length=0}Cn.material=null,Cn.geometry.index=null,Cn.geometry.attributes={},Cn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data,x=n.isArrayCamera?Oy:am;f&&!n.isArrayCamera&&(Gn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),am.setFromProjectionMatrix(Gn,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){Gn.copy(this.matrixWorld).invert(),ba.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Gn),cm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Gn);for(let _=0,y=c.length;_<y;_++)if(c[_].visible&&c[_].active){let b=c[_].geometryIndex;this.getMatrixAt(_,Gn),this.getBoundingSphereAt(b,cr).applyMatrix4(Gn);let T=!1;if(f&&(T=!x.intersectsSphere(cr,n)),!T){let w=h[b],C=zy.subVectors(cr.center,ba).dot(cm);If.push(w.start,w.count,C,_)}}let p=If.list,v=this.customSort;v===null?p.sort(r.transparent?Fy:Ny):v.call(this,p,n);for(let _=0,y=p.length;_<y;_++){let b=p[_];l[m]=b.start*a,u[m]=b.count,g[m]=b.index,m++}If.reset()}else for(let p=0,v=c.length;p<v;p++)if(c[p].visible&&c[p].active){let _=c[p].geometryIndex,y=!1;if(f&&(this.getMatrixAt(p,Gn),this.getBoundingSphereAt(_,cr).applyMatrix4(Gn),y=!x.intersectsSphere(cr,n)),!y){let b=h[_];l[m]=b.start*a,u[m]=b.count,g[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,s,r,o){this.onBeforeRender(t,null,s,r,o)}};var ri=class extends In{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends In{constructor(t,e,n=ls,s,r,o,a=qn,c=qn,l,u=xo,h=1){if(u!==xo&&u!==No)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ka=class extends In{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Va=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=n*2+r,x=s+1,m=new L,p=new L;for(let v=0;v<=g;v++){let _=0,y=0,b=0,T=0;if(v<=n){let S=v/n,M=S*Math.PI/2;y=-u-t*Math.cos(M),b=t*Math.sin(M),T=-t*Math.cos(M),_=S*h}else if(v<=n+r){let S=(v-n)/r;y=-u+S*e,b=t,T=0,_=h+S*f}else{let S=(v-n-r)/n,M=S*Math.PI/2;y=u+t*Math.sin(M),b=t*Math.cos(M),T=t*Math.sin(M),_=h+f+S*h}let w=Math.max(0,Math.min(1,_/d)),C=0;v===0?C=.5/s:v===g&&(C=-.5/s);for(let S=0;S<=s;S++){let M=S/s,A=M*Math.PI*2,I=Math.sin(A),D=Math.cos(A);p.x=-b*D,p.y=y,p.z=b*I,a.push(p.x,p.y,p.z),m.set(-b*D,T,b*I),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+C,w)}if(v>0){let S=(v-1)*x;for(let M=0;M<s;M++){let A=S+M,I=S+M+1,D=v*x+M,N=v*x+M+1;o.push(A,I,D),o.push(I,N,D)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ga=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,u=new mt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oi=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function v(){let y=new L,b=new L,T=0,w=(e-t)/n;for(let C=0;C<=r;C++){let S=[],M=C/r,A=M*(e-t)+t;for(let I=0;I<=s;I++){let D=I/s,N=D*c+a,z=Math.sin(N),B=Math.cos(N);b.x=A*z,b.y=-M*n+m,b.z=A*B,h.push(b.x,b.y,b.z),y.set(z,w,B).normalize(),f.push(y.x,y.y,y.z),d.push(D,1-M),S.push(g++)}x.push(S)}for(let C=0;C<s;C++)for(let S=0;S<r;S++){let M=x[S][C],A=x[S+1][C],I=x[S+1][C+1],D=x[S][C+1];(t>0||S!==0)&&(u.push(M,A,D),T+=3),(e>0||S!==r-1)&&(u.push(A,I,D),T+=3)}l.addGroup(p,T,0),p+=T}function _(y){let b=g,T=new mt,w=new L,C=0,S=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let A=g;for(let I=0;I<=s;I++){let N=I/s*c+a,z=Math.cos(N),B=Math.sin(N);w.x=S*B,w.y=m*M,w.z=S*z,h.push(w.x,w.y,w.z),f.push(0,M,0),T.x=z*.5+.5,T.y=B*.5*M+.5,d.push(T.x,T.y),g++}for(let I=0;I<s;I++){let D=b+I,N=A+I;y===!0?u.push(N,N+1,D):u.push(N+1,N,D),C+=3}l.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var zl=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new L,y=new L,b=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],_),d(e[T+1],y),d(e[T+2],b),c(_,y,b,v)}function c(v,_,y,b){let T=b+1,w=[];for(let C=0;C<=T;C++){w[C]=[];let S=v.clone().lerp(y,C/T),M=_.clone().lerp(y,C/T),A=T-C;for(let I=0;I<=A;I++)I===0&&C===T?w[C][I]=S:w[C][I]=S.clone().lerp(M,I/A)}for(let C=0;C<T;C++)for(let S=0;S<2*(T-C)-1;S++){let M=Math.floor(S/2);S%2===0?(f(w[C][M+1]),f(w[C+1][M]),f(w[C][M])):(f(w[C][M+1]),f(w[C+1][M+1]),f(w[C+1][M]))}}function l(v){let _=new L;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function u(){let v=new L;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(y,1-b)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],b=o[v+4],T=Math.max(_,y,b),w=Math.min(_,y,b);T>.9&&w<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new L,_=new L,y=new L,b=new L,T=new mt,w=new mt,C=new mt;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),b.copy(v).add(_).add(y).divideScalar(3);let A=m(b);x(T,M+0,v,A),x(w,M+2,_,A),x(C,M+4,y,A)}}function x(v,_,y,b){b<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new mt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new $t;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ae(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ae(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Eo=class extends ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new mt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},kl=class extends Eo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Ml=new L,Pf=new pd,Df=new pd,Lf=new pd,mi=class extends ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ml.subVectors(s[0],s[1]).add(s[0]),l=Ml);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ml.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ml),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Pf.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),Df.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Lf.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Pf.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Df.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Lf.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(Pf.calc(c),Df.calc(c),Lf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function lm(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Vy(i,t){let e=1-i;return e*e*t}function Gy(i,t){return 2*(1-i)*i*t}function Hy(i,t){return i*i*t}function Aa(i,t,e,n){return Vy(i,t)+Gy(i,e)+Hy(i,n)}function Wy(i,t){let e=1-i;return e*e*e*t}function Xy(i,t){let e=1-i;return 3*e*e*i*t}function qy(i,t){return 3*(1-i)*i*i*t}function Yy(i,t){return i*i*i*t}function Ea(i,t,e,n,s){return Wy(i,t)+Xy(i,e)+qy(i,n)+Yy(i,s)}var Ha=class extends ai{constructor(t=new mt,e=new mt,n=new mt,s=new mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(t,s.x,r.x,o.x,a.x),Ea(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Vl=class extends ai{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ea(t,s.x,r.x,o.x,a.x),Ea(t,s.y,r.y,o.y,a.y),Ea(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wa=class extends ai{constructor(t=new mt,e=new mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new mt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends ai{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xa=class extends ai{constructor(t=new mt,e=new mt,n=new mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new mt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qa=class extends ai{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Aa(t,s.x,r.x,o.x),Aa(t,s.y,r.y,o.y),Aa(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ya=class extends ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new mt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(lm(a,c.x,l.x,u.x,h.x),lm(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new mt().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:kl,CatmullRomCurve3:mi,CubicBezierCurve:Ha,CubicBezierCurve3:Vl,EllipseCurve:Eo,LineCurve:Wa,LineCurve3:Gl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ya}),Wl=class extends ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this}},xr=class extends Wl{constructor(t){super(),this.type="Path",this.currentPoint=new mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wa(this.currentPoint.clone(),new mt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xa(this.currentPoint.clone(),new mt(t,e),new mt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ha(this.currentPoint.clone(),new mt(t,e),new mt(n,s),new mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Eo(t,e,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Co=class extends xr{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xr().fromJSON(s))}return this}};function Zy(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=c0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=jy(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>u&&(u=d),g>h&&(h=g)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return Za(r,o,e,a,c,l,0),o}function c0(i,t,e,n,s){let r;if(s===u_(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=um(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=um(o/n|0,i[o],i[o+1],r);return r&&Ro(r,r.next)&&($a(r),r=r.next),r}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ro(e,e.next)||Ye(e.prev,e,e.next)===0)){if($a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Za(i,t,e,n,s,r,o){if(!i)return;!o&&r&&s_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?$y(i,n,s,r):Jy(i)){t.push(c.i,i.i,l.i),$a(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Ky(yr(i),t),Za(i,t,e,n,s,r,2)):o===2&&Qy(i,t,e,n,s,r):Za(yr(i),t,e,n,s,r,1);break}}}function Jy(i){let t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Sa(s,a,r,c,o,l,g.x,g.y)&&Ye(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $y(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(u,h,f),x=Math.max(a,c,l),m=Math.max(u,h,f),p=Vf(d,g,t,e,n),v=Vf(x,m,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Sa(a,u,c,h,l,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Sa(a,u,c,h,l,f,y.x,y.y)&&Ye(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Sa(a,u,c,h,l,f,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Sa(a,u,c,h,l,f,y.x,y.y)&&Ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ky(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ro(n,s)&&u0(n,e,e.next,s)&&Ja(n,s)&&Ja(s,n)&&(t.push(n.i,e.i,s.i),$a(e),$a(e.next),e=i=s),e=e.next}while(e!==i);return yr(e)}function Qy(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&a_(o,a)){let c=h0(o,a);o=yr(o,o.next),c=yr(c,c.next),Za(o,t,e,n,s,r,0),Za(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function jy(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=c0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(o_(l))}s.sort(t_);for(let r=0;r<s.length;r++)e=e_(s[r],e);return e}function t_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function e_(i,t){let e=n_(i,t);if(!e)return t;let n=h0(e,i);return yr(n,n.next),yr(e,e.next)}function n_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ro(i,e))return e;do{if(Ro(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&l0(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);Ja(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&i_(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function i_(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function s_(i,t,e,n){let s=i;do s.z===0&&(s.z=Vf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r_(s)}function r_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Vf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function l0(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Sa(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&l0(i,t,e,n,s,r,o,a)}function a_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c_(i,t)&&(Ja(i,t)&&Ja(t,i)&&l_(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||Ro(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ro(i,t){return i.x===t.x&&i.y===t.y}function u0(i,t,e,n){let s=Sl(Ye(i,t,e)),r=Sl(Ye(i,t,n)),o=Sl(Ye(e,n,i)),a=Sl(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&bl(i,e,t)||r===0&&bl(i,n,t)||o===0&&bl(e,i,n)||a===0&&bl(e,t,n))}function bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Sl(i){return i>0?1:i<0?-1:0}function c_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&u0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ja(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function l_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function h0(i,t){let e=Gf(i.i,i.x,i.y),n=Gf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function um(i,t,e,n){let s=Gf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Hf=class{static triangulate(t,e,n=2){return Zy(t,e,n)}},hr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hm(t),fm(n,t);let o=t.length;e.forEach(hm);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,fm(n,e[c]);let a=Hf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function hm(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function fm(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ka=class i extends Oe{constructor(t=new Co([new mt(.5,.5),new mt(-.5,.5),new mt(-.5,-.5),new mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:h_,_,y=!1,b,T,w,C;p&&(_=p.getSpacedPoints(u),y=!0,f=!1,b=p.computeFrenetFrames(u,!1),T=new L,w=new L,C=new L),f||(m=0,d=0,g=0,x=0);let S=a.extractPoints(l),M=S.shape,A=S.holes;if(!hr.isClockWise(M)){M=M.reverse();for(let Z=0,K=A.length;Z<K;Z++){let J=A[Z];hr.isClockWise(J)&&(A[Z]=J.reverse())}}function D(Z){let J=10000000000000001e-36,j=Z[0];for(let dt=1;dt<=Z.length;dt++){let lt=dt%Z.length,xt=Z[lt],Wt=xt.x-j.x,jt=xt.y-j.y,U=Wt*Wt+jt*jt,E=Math.max(Math.abs(xt.x),Math.abs(xt.y),Math.abs(j.x),Math.abs(j.y)),q=J*E*E;if(U<=q){Z.splice(lt,1),dt--;continue}j=xt}}D(M),A.forEach(D);let N=A.length,z=M;for(let Z=0;Z<N;Z++){let K=A[Z];M=M.concat(K)}function B(Z,K,J){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(K,J)}let V=M.length;function F(Z,K,J){let j,dt,lt,xt=Z.x-K.x,Wt=Z.y-K.y,jt=J.x-Z.x,U=J.y-Z.y,E=xt*xt+Wt*Wt,q=xt*U-Wt*jt;if(Math.abs(q)>Number.EPSILON){let nt=Math.sqrt(E),ht=Math.sqrt(jt*jt+U*U),it=K.x-Wt/nt,zt=K.y+xt/nt,vt=J.x-U/ht,Lt=J.y+jt/ht,Pt=((vt-it)*U-(Lt-zt)*jt)/(xt*U-Wt*jt);j=it+xt*Pt-Z.x,dt=zt+Wt*Pt-Z.y;let gt=j*j+dt*dt;if(gt<=2)return new mt(j,dt);lt=Math.sqrt(gt/2)}else{let nt=!1;xt>Number.EPSILON?jt>Number.EPSILON&&(nt=!0):xt<-Number.EPSILON?jt<-Number.EPSILON&&(nt=!0):Math.sign(Wt)===Math.sign(U)&&(nt=!0),nt?(j=-Wt,dt=xt,lt=Math.sqrt(E)):(j=xt,dt=Wt,lt=Math.sqrt(E/2))}return new mt(j/lt,dt/lt)}let G=[];for(let Z=0,K=z.length,J=K-1,j=Z+1;Z<K;Z++,J++,j++)J===K&&(J=0),j===K&&(j=0),G[Z]=F(z[Z],z[J],z[j]);let O=[],X,$=G.concat();for(let Z=0,K=N;Z<K;Z++){let J=A[Z];X=[];for(let j=0,dt=J.length,lt=dt-1,xt=j+1;j<dt;j++,lt++,xt++)lt===dt&&(lt=0),xt===dt&&(xt=0),X[j]=F(J[j],J[lt],J[xt]);O.push(X),$=$.concat(X)}let rt;if(m===0)rt=hr.triangulateShape(z,A);else{let Z=[],K=[];for(let J=0;J<m;J++){let j=J/m,dt=d*Math.cos(j*Math.PI/2),lt=g*Math.sin(j*Math.PI/2)+x;for(let xt=0,Wt=z.length;xt<Wt;xt++){let jt=B(z[xt],G[xt],lt);It(jt.x,jt.y,-dt),j===0&&Z.push(jt)}for(let xt=0,Wt=N;xt<Wt;xt++){let jt=A[xt];X=O[xt];let U=[];for(let E=0,q=jt.length;E<q;E++){let nt=B(jt[E],X[E],lt);It(nt.x,nt.y,-dt),j===0&&U.push(nt)}j===0&&K.push(U)}}rt=hr.triangulateShape(Z,K)}let at=rt.length,ft=g+x;for(let Z=0;Z<V;Z++){let K=f?B(M[Z],$[Z],ft):M[Z];y?(w.copy(b.normals[0]).multiplyScalar(K.x),T.copy(b.binormals[0]).multiplyScalar(K.y),C.copy(_[0]).add(w).add(T),It(C.x,C.y,C.z)):It(K.x,K.y,0)}for(let Z=1;Z<=u;Z++)for(let K=0;K<V;K++){let J=f?B(M[K],$[K],ft):M[K];y?(w.copy(b.normals[Z]).multiplyScalar(J.x),T.copy(b.binormals[Z]).multiplyScalar(J.y),C.copy(_[Z]).add(w).add(T),It(C.x,C.y,C.z)):It(J.x,J.y,h/u*Z)}for(let Z=m-1;Z>=0;Z--){let K=Z/m,J=d*Math.cos(K*Math.PI/2),j=g*Math.sin(K*Math.PI/2)+x;for(let dt=0,lt=z.length;dt<lt;dt++){let xt=B(z[dt],G[dt],j);It(xt.x,xt.y,h+J)}for(let dt=0,lt=A.length;dt<lt;dt++){let xt=A[dt];X=O[dt];for(let Wt=0,jt=xt.length;Wt<jt;Wt++){let U=B(xt[Wt],X[Wt],j);y?It(U.x,U.y+_[u-1].y,_[u-1].x+J):It(U.x,U.y,h+J)}}}Y(),st();function Y(){let Z=s.length/3;if(f){let K=0,J=V*K;for(let j=0;j<at;j++){let dt=rt[j];Tt(dt[2]+J,dt[1]+J,dt[0]+J)}K=u+m*2,J=V*K;for(let j=0;j<at;j++){let dt=rt[j];Tt(dt[0]+J,dt[1]+J,dt[2]+J)}}else{for(let K=0;K<at;K++){let J=rt[K];Tt(J[2],J[1],J[0])}for(let K=0;K<at;K++){let J=rt[K];Tt(J[0]+V*u,J[1]+V*u,J[2]+V*u)}}n.addGroup(Z,s.length/3-Z,0)}function st(){let Z=s.length/3,K=0;Mt(z,K),K+=z.length;for(let J=0,j=A.length;J<j;J++){let dt=A[J];Mt(dt,K),K+=dt.length}n.addGroup(Z,s.length/3-Z,1)}function Mt(Z,K){let J=Z.length;for(;--J>=0;){let j=J,dt=J-1;dt<0&&(dt=Z.length-1);for(let lt=0,xt=u+m*2;lt<xt;lt++){let Wt=V*lt,jt=V*(lt+1),U=K+j+Wt,E=K+dt+Wt,q=K+dt+jt,nt=K+j+jt;Ht(U,E,q,nt)}}}function It(Z,K,J){c.push(Z),c.push(K),c.push(J)}function Tt(Z,K,J){fe(Z),fe(K),fe(J);let j=s.length/3,dt=v.generateTopUV(n,s,j-3,j-2,j-1);R(dt[0]),R(dt[1]),R(dt[2])}function Ht(Z,K,J,j){fe(Z),fe(K),fe(j),fe(K),fe(J),fe(j);let dt=s.length/3,lt=v.generateSideWallUV(n,s,dt-6,dt-3,dt-2,dt-1);R(lt[0]),R(lt[1]),R(lt[3]),R(lt[1]),R(lt[2]),R(lt[3])}function fe(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function R(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return f_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new i(n,t.options)}},h_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],u=t[s*3+1];return[new mt(r,o),new mt(a,c),new mt(l,u)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new mt(o,1-c),new mt(l,1-h),new mt(f,1-g),new mt(x,1-p)]:[new mt(a,1-c),new mt(u,1-h),new mt(d,1-g),new mt(m,1-p)]}};function f_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qa=class i extends zl{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ci=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let _=0;_<l;_++){let y=_*h-r;g.push(y,-v,0),x.push(0,0,1),m.push(_/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let _=v+l*p,y=v+l*(p+1),b=v+1+l*(p+1),T=v+1+l*p;d.push(_,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},_r=class i extends Oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,f=(e-t)/s,d=new L,g=new mt;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,_=v,y=v+n+1,b=v+n+2,T=v+1;a.push(_,y,T),a.push(y,b,T)}}this.setIndex(a),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Bn=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let T=b/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+_*a),h.y=t*Math.cos(o+_*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+_*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+y,1-_),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=u[p][v+1],y=u[p][v],b=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(_,y,T),(p!==n-1||c<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Hi=class i extends Oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ii=class i extends Oe{constructor(t=new qa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new mt,u=new L,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function x(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),v(),p()}function m(_){u=t.getPointAt(_/e,u);let y=o.normals[_],b=o.binormals[_];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,C=Math.sin(w),S=-Math.cos(w);c.x=S*y.x+C*b.x,c.y=S*y.y+C*b.y,c.z=S*y.z+C*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),T=(s+1)*_+(y-1),w=(s+1)*_+y,C=(s+1)*(_-1)+y;g.push(b,T,C),g.push(T,w,C)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)l.x=_/e,l.y=y/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ue=class extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cd,this.normalScale=new mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Xl=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tl(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function d_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends vr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ff,endingEnd:Ff}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bf:r=t,a=2*e-n;break;case Of:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bf:o=t,c=2*n-e;break;case Of:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*x+.5*g,y=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[l+b]+_*o[c+b]+y*o[h+b];return r}},Zl=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Jl=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tl(e,this.TimeBufferType),this.values=Tl(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Tl(t.times,Array),values:Tl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ca:e=this.InterpolantFactoryMethodDiscrete;break;case Pl:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return Pl;case this.InterpolantFactoryMethodSmooth:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&d_(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Pl;var Gs=class extends li{constructor(t,e,n){super(t,e,n)}};Gs.prototype.ValueTypeName="bool";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=Ca;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};$l.prototype.ValueTypeName="color";var Kl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};Kl.prototype.ValueTypeName="number";var Ql=class extends vr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ze.slerpFlat(r,0,o,l-a,o,l,c);return r}},ja=class extends li{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends li{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ca;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends li{constructor(t,e,n,s){super(t,e,n,s)}};jl.prototype.ValueTypeName="vector";var El={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},tu=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},f0=new tu,Io=class{constructor(t){this.manager=t!==void 0?t:f0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new WeakMap,eu=class extends Io{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=El.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=fo.get(o);h===void 0&&(h=[],fo.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=_o("img");function c(){u(),e&&e(this);let h=fo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}fo.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),El.remove(`image:${t}`);let f=fo.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}fo.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),El.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var tc=class extends Io{constructor(t){super(t)}load(t,e,n,s){let r=new In,o=new eu(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ec=class extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},nc=class extends ec{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Uf=new $t,dm=new L,pm=new L,Wf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new mt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new mt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dm.setFromMatrixPosition(t.matrixWorld),e.position.copy(dm),pm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(pm),e.updateMatrixWorld(),Uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Mr=class extends Ua{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Xf=class extends Wf{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Po=class extends ec{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nu=class extends Hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var md="\\[\\]\\.:\\/",p_=new RegExp("["+md+"]","g"),gd="[^"+md+"]",m_="[^"+md.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",gd),x_=/(WCOD+)?/.source.replace("WCOD",m_),y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),v_=new RegExp("^"+g_+x_+y_+__+"$"),M_=["material","materials","bones","map"],qf=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(t){let e=v_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=qf;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TT=new Float32Array(1);var mm=new $t,br=class{constructor(t,e,n=0,s=1/0){this.ray=new Ei(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new bo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mm),this}intersectObject(t,e=!0,n=[]){return Yf(t,this,n,e),n.sort(gm),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yf(t[s],this,n,e);return n.sort(gm),n}};function gm(i,t){return i.distance-t.distance}function Yf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Yf(r[o],t,e,!0)}}var xm=new L,wl=new L,po=new L,mo=new L,Nf=new L,b_=new L,S_=new L,On=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){xm.subVectors(t,this.start),wl.subVectors(this.end,this.start);let n=wl.dot(wl),r=wl.dot(xm)/n;return e&&(r=ae(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=b_,n=S_){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;po.subVectors(l,a),mo.subVectors(u,c),Nf.subVectors(a,c);let h=po.dot(po),f=mo.dot(mo),d=mo.dot(Nf);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=ae(o,0,1);else{let g=po.dot(Nf);if(f<=s)o=0,r=ae(-g/h,0,1);else{let x=po.dot(mo),m=h*f-x*x;m!==0?r=ae((x*d-g*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=ae(-g/h,0,1)):o>1&&(o=1,r=ae((x-g)/h,0,1))}}return e.copy(a).add(po.multiplyScalar(r)),n.copy(c).add(mo.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function xd(i,t,e,n){let s=T_(n);switch(e){case rd:return i*t;case yu:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case ad:return i*t*2/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case od:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case vu:return i*t*4/s.components*s.byteLength;case oc:case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bu:case Tu:return Math.max(i,16)*Math.max(t,8)/4;case Mu:case Su:return Math.max(i,8)*Math.max(t,8)/2;case wu:case Au:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cu:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ru:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Iu:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pu:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Du:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lu:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uu:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nu:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fu:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bu:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ou:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zu:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ku:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gu:case Hu:case Wu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xu:case qu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Yu:case Zu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T_(i){switch(i){case Pi:case ed:return{byteLength:1,components:1};case Do:case nd:case Lo:return{byteLength:2,components:1};case gu:case xu:return{byteLength:2,components:4};case ls:case mu:case ii:return{byteLength:4,components:1};case id:case sd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function F0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function C_(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var R_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,P_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,F_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,B_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,O_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,G_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,H_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,X_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Q_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,j_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,tv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rv="gl_FragColor = linearToOutputTexel( gl_FragColor );",ov=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,uv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,xv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_v=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Mv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,bv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Av=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ev=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Cv=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Iv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ov=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Xv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Yv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Zv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Qv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,sM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,dM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,pM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,gM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,yM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_M=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,MM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,SM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,TM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,EM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,CM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,NM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,FM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,BM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,OM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,VM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,GM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,HM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,XM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,YM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,JM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$M=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ib=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sb=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ob=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ab=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:R_,alphahash_pars_fragment:I_,alphamap_fragment:P_,alphamap_pars_fragment:D_,alphatest_fragment:L_,alphatest_pars_fragment:U_,aomap_fragment:N_,aomap_pars_fragment:F_,batching_pars_vertex:B_,batching_vertex:O_,begin_vertex:z_,beginnormal_vertex:k_,bsdfs:V_,iridescence_fragment:G_,bumpmap_pars_fragment:H_,clipping_planes_fragment:W_,clipping_planes_pars_fragment:X_,clipping_planes_pars_vertex:q_,clipping_planes_vertex:Y_,color_fragment:Z_,color_pars_fragment:J_,color_pars_vertex:$_,color_vertex:K_,common:Q_,cube_uv_reflection_fragment:j_,defaultnormal_vertex:tv,displacementmap_pars_vertex:ev,displacementmap_vertex:nv,emissivemap_fragment:iv,emissivemap_pars_fragment:sv,colorspace_fragment:rv,colorspace_pars_fragment:ov,envmap_fragment:av,envmap_common_pars_fragment:cv,envmap_pars_fragment:lv,envmap_pars_vertex:uv,envmap_physical_pars_fragment:Mv,envmap_vertex:hv,fog_vertex:fv,fog_pars_vertex:dv,fog_fragment:pv,fog_pars_fragment:mv,gradientmap_pars_fragment:gv,lightmap_pars_fragment:xv,lights_lambert_fragment:yv,lights_lambert_pars_fragment:_v,lights_pars_begin:vv,lights_toon_fragment:bv,lights_toon_pars_fragment:Sv,lights_phong_fragment:Tv,lights_phong_pars_fragment:wv,lights_physical_fragment:Av,lights_physical_pars_fragment:Ev,lights_fragment_begin:Cv,lights_fragment_maps:Rv,lights_fragment_end:Iv,logdepthbuf_fragment:Pv,logdepthbuf_pars_fragment:Dv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Uv,map_fragment:Nv,map_pars_fragment:Fv,map_particle_fragment:Bv,map_particle_pars_fragment:Ov,metalnessmap_fragment:zv,metalnessmap_pars_fragment:kv,morphinstance_vertex:Vv,morphcolor_vertex:Gv,morphnormal_vertex:Hv,morphtarget_pars_vertex:Wv,morphtarget_vertex:Xv,normal_fragment_begin:qv,normal_fragment_maps:Yv,normal_pars_fragment:Zv,normal_pars_vertex:Jv,normal_vertex:$v,normalmap_pars_fragment:Kv,clearcoat_normal_fragment_begin:Qv,clearcoat_normal_fragment_maps:jv,clearcoat_pars_fragment:tM,iridescence_pars_fragment:eM,opaque_fragment:nM,packing:iM,premultiplied_alpha_fragment:sM,project_vertex:rM,dithering_fragment:oM,dithering_pars_fragment:aM,roughnessmap_fragment:cM,roughnessmap_pars_fragment:lM,shadowmap_pars_fragment:uM,shadowmap_pars_vertex:hM,shadowmap_vertex:fM,shadowmask_pars_fragment:dM,skinbase_vertex:pM,skinning_pars_vertex:mM,skinning_vertex:gM,skinnormal_vertex:xM,specularmap_fragment:yM,specularmap_pars_fragment:_M,tonemapping_fragment:vM,tonemapping_pars_fragment:MM,transmission_fragment:bM,transmission_pars_fragment:SM,uv_pars_fragment:TM,uv_pars_vertex:wM,uv_vertex:AM,worldpos_vertex:EM,background_vert:CM,background_frag:RM,backgroundCube_vert:IM,backgroundCube_frag:PM,cube_vert:DM,cube_frag:LM,depth_vert:UM,depth_frag:NM,distanceRGBA_vert:FM,distanceRGBA_frag:BM,equirect_vert:OM,equirect_frag:zM,linedashed_vert:kM,linedashed_frag:VM,meshbasic_vert:GM,meshbasic_frag:HM,meshlambert_vert:WM,meshlambert_frag:XM,meshmatcap_vert:qM,meshmatcap_frag:YM,meshnormal_vert:ZM,meshnormal_frag:JM,meshphong_vert:$M,meshphong_frag:KM,meshphysical_vert:QM,meshphysical_frag:jM,meshtoon_vert:tb,meshtoon_frag:eb,points_vert:nb,points_frag:ib,shadow_vert:sb,shadow_frag:rb,sprite_vert:ob,sprite_frag:ab},Et={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Xi={basic:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Pn([Et.common,Et.specularmap,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Pn([Et.common,Et.envmap,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.roughnessmap,Et.metalnessmap,Et.fog,Et.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Pn([Et.common,Et.aomap,Et.lightmap,Et.emissivemap,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.gradientmap,Et.fog,Et.lights,{emissive:{value:new ie(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,Et.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Pn([Et.points,Et.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Pn([Et.common,Et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Pn([Et.common,Et.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Pn([Et.common,Et.bumpmap,Et.normalmap,Et.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Pn([Et.sprite,Et.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:Pn([Et.common,Et.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:Pn([Et.lights,Et.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Xi.physical={uniforms:Pn([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Ju={r:0,b:0,g:0},Er=new si,cb=new $t;function lb(i,t,e,n,s,r,o){let a=new ie(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,b=g(_);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(_,y){let b=g(y);b&&(b.isCubeTexture||b.mapping===ic)?(u===void 0&&(u=new se(new Ci(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:Ar(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Er.copy(y.backgroundRotation),Er.x*=-1,Er.y*=-1,Er.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cb.makeRotationFromEuler(Er)),u.material.toneMapped=Se.getTransfer(b.colorSpace)!==Le,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new se(new ci(2,2),new Ri({name:"BackgroundMaterial",uniforms:Ar(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Se.getTransfer(b.colorSpace)!==Le,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(Ju,dd(i)),n.buffers.color.setClear(Ju.r,Ju.g,Ju.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:m,dispose:v}}function ub(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,A,I,D,N){let z=!1,B=h(D,I,A);r!==B&&(r=B,l(r.object)),z=d(M,D,I,N),z&&g(M,D,I,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,y(M,A,I,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,A,I){let D=I.wireframe===!0,N=n[M.id];N===void 0&&(N={},n[M.id]=N);let z=N[A.id];z===void 0&&(z={},N[A.id]=z);let B=z[D];return B===void 0&&(B=f(c()),z[D]=B),B}function f(M){let A=[],I=[],D=[];for(let N=0;N<e;N++)A[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:D,object:M,attributes:{},index:null}}function d(M,A,I,D){let N=r.attributes,z=A.attributes,B=0,V=I.getAttributes();for(let F in V)if(V[F].location>=0){let O=N[F],X=z[F];if(X===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(X=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(X=M.instanceColor)),O===void 0||O.attribute!==X||X&&O.data!==X.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function g(M,A,I,D){let N={},z=A.attributes,B=0,V=I.getAttributes();for(let F in V)if(V[F].location>=0){let O=z[F];O===void 0&&(F==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),F==="instanceColor"&&M.instanceColor&&(O=M.instanceColor));let X={};X.attribute=O,O&&O.data&&(X.data=O.data),N[F]=X,B++}r.attributes=N,r.attributesNum=B,r.index=D}function x(){let M=r.newAttributes;for(let A=0,I=M.length;A<I;A++)M[A]=0}function m(M){p(M,0)}function p(M,A){let I=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;I[M]=1,D[M]===0&&(i.enableVertexAttribArray(M),D[M]=1),N[M]!==A&&(i.vertexAttribDivisor(M,A),N[M]=A)}function v(){let M=r.newAttributes,A=r.enabledAttributes;for(let I=0,D=A.length;I<D;I++)A[I]!==M[I]&&(i.disableVertexAttribArray(I),A[I]=0)}function _(M,A,I,D,N,z,B){B===!0?i.vertexAttribIPointer(M,A,I,N,z):i.vertexAttribPointer(M,A,I,D,N,z)}function y(M,A,I,D){x();let N=D.attributes,z=I.getAttributes(),B=A.defaultAttributeValues;for(let V in z){let F=z[V];if(F.location>=0){let G=N[V];if(G===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let O=G.normalized,X=G.itemSize,$=t.get(G);if($===void 0)continue;let rt=$.buffer,at=$.type,ft=$.bytesPerElement,Y=at===i.INT||at===i.UNSIGNED_INT||G.gpuType===mu;if(G.isInterleavedBufferAttribute){let st=G.data,Mt=st.stride,It=G.offset;if(st.isInstancedInterleavedBuffer){for(let Tt=0;Tt<F.locationSize;Tt++)p(F.location+Tt,st.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Tt=0;Tt<F.locationSize;Tt++)m(F.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Tt=0;Tt<F.locationSize;Tt++)_(F.location+Tt,X/F.locationSize,at,O,Mt*ft,(It+X/F.locationSize*Tt)*ft,Y)}else{if(G.isInstancedBufferAttribute){for(let st=0;st<F.locationSize;st++)p(F.location+st,G.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let st=0;st<F.locationSize;st++)m(F.location+st);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let st=0;st<F.locationSize;st++)_(F.location+st,X/F.locationSize,at,O,X*ft,X/F.locationSize*st*ft,Y)}}else if(B!==void 0){let O=B[V];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(F.location,O);break;case 3:i.vertexAttrib3fv(F.location,O);break;case 4:i.vertexAttrib4fv(F.location,O);break;default:i.vertexAttrib1fv(F.location,O)}}}}v()}function b(){C();for(let M in n){let A=n[M];for(let I in A){let D=A[I];for(let N in D)u(D[N].object),delete D[N];delete A[I]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let A=n[M.id];for(let I in A){let D=A[I];for(let N in D)u(D[N].object),delete D[N];delete A[I]}delete n[M.id]}function w(M){for(let A in n){let I=n[A];if(I[M.id]===void 0)continue;let D=I[M.id];for(let N in D)u(D[N].object),delete D[N];delete I[M.id]}}function C(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function hb(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fb(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Yn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===Lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Pi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ii&&!C)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:T}}function db(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Wn,a=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,_=v*4,y=p.clippingState||null;c.value=y,y=u(g,f,_,d);for(let b=0;b!==_;++b)y[b]=e[b];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==x;++_,y+=4)o.copy(h[_]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function pb(i){let t=new WeakMap;function e(o,a){return a===fu?o.mapping=Sr:a===du&&(o.mapping=Tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===fu||a===du)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Bl(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Bo=4,d0=[.125,.215,.35,.446,.526,.582],Ir=20,yd=new Mr,p0=new ie,_d=null,vd=0,Md=0,bd=!1,Rr=(1+Math.sqrt(5))/2,Fo=1/Rr,m0=[new L(-Rr,Fo,0),new L(Rr,Fo,0),new L(-Fo,0,Rr),new L(Fo,0,Rr),new L(0,Rr,-Fo),new L(0,Rr,Fo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],mb=new L,Qu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=mb}=r;_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(_d,vd,Md),this._renderer.xr.enabled=bd,t.scissorTest=!1,$u(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),_d=this._renderer.getRenderTarget(),vd=this._renderer.getActiveCubeFace(),Md=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Lo,format:Yn,colorSpace:mr,depthBuffer:!1},s=g0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gb(r)),this._blurMaterial=xb(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,yd)}_sceneToCubeUV(t,e,n,s,r){let c=new Hn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(p0),h.toneMapping=cs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:Sn,depthWrite:!1,depthTest:!1}),m=new se(new Ci,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(p0),p=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[_]));let b=this._cubeSize;$u(s,y*b,_>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Sr||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;$u(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yd)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=m0[(s-r-1)%m0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new se(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ir-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let p=[],v=0;for(let w=0;w<Ir;++w){let C=w/x,S=Math.exp(-C*C/2);p.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],b=3*y*(s>_-Bo?s-_+Bo:0),T=4*(this._cubeSize-y);$u(e,b,T,3*y,2*y),c.setRenderTarget(e),c.render(h,yd)}};function gb(i){let t=[],e=[],n=[],s=i,r=i-Bo+1+d0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Bo?c=d0[o-i+Bo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,C=T>2?0:-1,S=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(S,x*g*T),_.set(f,m*g*T);let M=[T,T,T,T,T,T];y.set(M,p*g*T)}let b=new Oe;b.setAttribute("position",new Ce(v,x)),b.setAttribute("uv",new Ce(_,m)),b.setAttribute("faceIndex",new Ce(y,p)),t.push(b),s>Bo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function g0(i,t,e){let n=new Gi(i,t,e);return n.texture.mapping=ic,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $u(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function xb(i,t,e){let n=new Float32Array(Ir),s=new L(0,1,0);return new Ri({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function x0(){return new Ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function y0(){return new Ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Dd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function yb(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===fu||c===du,u=c===Sr||c===Tr;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new Qu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _b(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vb(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],T=v[_+1],w=v[_+2];f.push(b,T,T,w,w,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,T=_+1,w=_+2;f.push(b,T,T,w,w,b)}}else return;let m=new(fd(f)?La:Da)(f,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Mb(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function bb(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sb(i,t,e){let n=new WeakMap,s=new Je;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let y=a.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*b*4*h),w=new Pa(T,y,b,h);w.type=ii,w.needsUpdate=!0;let C=_*4;for(let M=0;M<h;M++){let A=m[M],I=p[M],D=v[M],N=y*b*4*M;for(let z=0;z<A.count;z++){let B=z*C;d===!0&&(s.fromBufferAttribute(A,z),T[N+B+0]=s.x,T[N+B+1]=s.y,T[N+B+2]=s.z,T[N+B+3]=0),g===!0&&(s.fromBufferAttribute(I,z),T[N+B+4]=s.x,T[N+B+5]=s.y,T[N+B+6]=s.z,T[N+B+7]=0),x===!0&&(s.fromBufferAttribute(D,z),T[N+B+8]=s.x,T[N+B+9]=s.y,T[N+B+10]=s.z,T[N+B+11]=D.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new mt(y,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tb(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var B0=new In,_0=new za(1,1),O0=new Pa,z0=new Nl,k0=new Na,v0=[],M0=[],b0=new Float32Array(16),S0=new Float32Array(9),T0=new Float32Array(4);function ko(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=v0[s];if(r===void 0&&(r=new Float32Array(s),v0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function th(i,t){let e=M0[t];e===void 0&&(e=new Int32Array(t),M0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function wb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ab(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function Eb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function Cb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function Rb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;T0.set(n),i.uniformMatrix2fv(this.addr,!1,T0),mn(e,n)}}function Ib(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;S0.set(n),i.uniformMatrix3fv(this.addr,!1,S0),mn(e,n)}}function Pb(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;b0.set(n),i.uniformMatrix4fv(this.addr,!1,b0),mn(e,n)}}function Db(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Lb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function Ub(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function Nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function Fb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function Ob(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function zb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function kb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_0.compareFunction=ld,r=_0):r=B0,e.setTexture2D(t||r,s)}function Vb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||z0,s)}function Gb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||k0,s)}function Hb(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||O0,s)}function Wb(i){switch(i){case 5126:return wb;case 35664:return Ab;case 35665:return Eb;case 35666:return Cb;case 35674:return Rb;case 35675:return Ib;case 35676:return Pb;case 5124:case 35670:return Db;case 35667:case 35671:return Lb;case 35668:case 35672:return Ub;case 35669:case 35673:return Nb;case 5125:return Fb;case 36294:return Bb;case 36295:return Ob;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Vb;case 35680:case 36300:case 36308:case 36293:return Gb;case 36289:case 36303:case 36311:case 36292:return Hb}}function Xb(i,t){i.uniform1fv(this.addr,t)}function qb(i,t){let e=ko(t,this.size,2);i.uniform2fv(this.addr,e)}function Yb(i,t){let e=ko(t,this.size,3);i.uniform3fv(this.addr,e)}function Zb(i,t){let e=ko(t,this.size,4);i.uniform4fv(this.addr,e)}function Jb(i,t){let e=ko(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $b(i,t){let e=ko(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Kb(i,t){let e=ko(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qb(i,t){i.uniform1iv(this.addr,t)}function jb(i,t){i.uniform2iv(this.addr,t)}function t1(i,t){i.uniform3iv(this.addr,t)}function e1(i,t){i.uniform4iv(this.addr,t)}function n1(i,t){i.uniform1uiv(this.addr,t)}function i1(i,t){i.uniform2uiv(this.addr,t)}function s1(i,t){i.uniform3uiv(this.addr,t)}function r1(i,t){i.uniform4uiv(this.addr,t)}function o1(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||B0,r[o])}function a1(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||z0,r[o])}function c1(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||k0,r[o])}function l1(i,t,e){let n=this.cache,s=t.length,r=th(e,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||O0,r[o])}function u1(i){switch(i){case 5126:return Xb;case 35664:return qb;case 35665:return Yb;case 35666:return Zb;case 35674:return Jb;case 35675:return $b;case 35676:return Kb;case 5124:case 35670:return Qb;case 35667:case 35671:return jb;case 35668:case 35672:return t1;case 35669:case 35673:return e1;case 5125:return n1;case 36294:return i1;case 36295:return s1;case 36296:return r1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return l1}}var Td=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wb(e.type)}},wd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u1(e.type)}},Ad=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function w0(i,t){i.seq.push(t),i.map[t.id]=t}function h1(i,t,e){let n=i.name,s=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){w0(e,l===void 0?new Td(a,i,t):new wd(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Ad(a),w0(e,h)),e=h}}}var Oo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);h1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function A0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var f1=37297,d1=0;function p1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var E0=new oe;function m1(i){Se._getMatrix(E0,Se.workingColorSpace,i);let t=`mat3( ${E0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Ra:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function C0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+p1(i.getShaderSource(t),a)}else return r}function g1(i,t){let e=m1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function x1(i,t){let e;switch(t){case km:e="Linear";break;case Vm:e="Reinhard";break;case Gm:e="Cineon";break;case hu:e="ACESFilmic";break;case Wm:e="AgX";break;case Xm:e="Neutral";break;case Hm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ku=new L;function y1(){Se.getLuminanceCoefficients(Ku);let i=Ku.x.toFixed(4),t=Ku.y.toFixed(4),e=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uc).join(`
`)}function v1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function uc(i){return i!==""}function R0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function I0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(i){return i.replace(b1,T1)}var S1=new Map;function T1(i,t){let e=he[t];if(e===void 0){let n=S1.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ed(e)}var w1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function P0(i){return i.replace(w1,A1)}function A1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function E1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===iu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(t="SHADOWMAP_TYPE_VSM"),t}function C1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case Tr:t="ENVMAP_TYPE_CUBE";break;case ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function R1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:t="ENVMAP_MODE_REFRACTION";break}return t}function I1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jf:t="ENVMAP_BLENDING_MULTIPLY";break;case Om:t="ENVMAP_BLENDING_MIX";break;case zm:t="ENVMAP_BLENDING_ADD";break}return t}function P1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function D1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=E1(e),l=C1(e),u=R1(e),h=I1(e),f=P1(e),d=_1(e),g=v1(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(uc).join(`
`),p.length>0&&(p+=`
`)):(m=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uc).join(`
`),p=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cs?"#define TONE_MAPPING":"",e.toneMapping!==cs?he.tonemapping_pars_fragment:"",e.toneMapping!==cs?x1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,g1("linearToOutputTexel",e.outputColorSpace),y1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uc).join(`
`)),o=Ed(o),o=R0(o,e),o=I0(o,e),a=Ed(a),a=R0(a,e),a=I0(a,e),o=P0(o),a=P0(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+m+o,y=v+p+a,b=A0(s,s.VERTEX_SHADER,_),T=A0(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(b)||"",N=s.getShaderInfoLog(T)||"",z=I.trim(),B=D.trim(),V=N.trim(),F=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let O=C0(s,b,"vertex"),X=C0(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+O+`
`+X)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(B===""||V==="")&&(G=!1);G&&(A.diagnostics={runnable:F,programLog:z,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(b),s.deleteShader(T),C=new Oo(s,x),S=M1(s,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,f1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=d1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var L1=0,Cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rd(t),e.set(t,n)),n}},Rd=class{constructor(t){this.id=L1++,this.code=t,this.usedTimes=0}};function U1(i,t,e,n,s,r,o){let a=new bo,c=new Cd,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,A,I,D){let N=I.fog,z=D.geometry,B=S.isMeshStandardMaterial?I.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||B),F=V&&V.mapping===ic?V.image.height:null,G=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let O=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,X=O!==void 0?O.length:0,$=0;z.morphAttributes.position!==void 0&&($=1),z.morphAttributes.normal!==void 0&&($=2),z.morphAttributes.color!==void 0&&($=3);let rt,at,ft,Y;if(G){let ge=Xi[G];rt=ge.vertexShader,at=ge.fragmentShader}else rt=S.vertexShader,at=S.fragmentShader,c.update(S),ft=c.getVertexShaderID(S),Y=c.getFragmentShaderID(S);let st=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),It=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,Ht=!!S.map,fe=!!S.matcap,R=!!V,Z=!!S.aoMap,K=!!S.lightMap,J=!!S.bumpMap,j=!!S.normalMap,dt=!!S.displacementMap,lt=!!S.emissiveMap,xt=!!S.metalnessMap,Wt=!!S.roughnessMap,jt=S.anisotropy>0,U=S.clearcoat>0,E=S.dispersion>0,q=S.iridescence>0,nt=S.sheen>0,ht=S.transmission>0,it=jt&&!!S.anisotropyMap,zt=U&&!!S.clearcoatMap,vt=U&&!!S.clearcoatNormalMap,Lt=U&&!!S.clearcoatRoughnessMap,Pt=q&&!!S.iridescenceMap,gt=q&&!!S.iridescenceThicknessMap,Ct=nt&&!!S.sheenColorMap,Jt=nt&&!!S.sheenRoughnessMap,kt=!!S.specularMap,wt=!!S.specularColorMap,ee=!!S.specularIntensityMap,k=ht&&!!S.transmissionMap,_t=ht&&!!S.thicknessMap,bt=!!S.gradientMap,Ut=!!S.alphaMap,pt=S.alphaTest>0,ct=!!S.alphaHash,Ft=!!S.extensions,ne=cs;S.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ne=i.toneMapping);let Ne={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:rt,fragmentShader:at,defines:S.defines,customVertexShaderID:ft,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:It,instancingColor:It&&D.instanceColor!==null,instancingMorph:It&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:mr,alphaToCoverage:!!S.alphaToCoverage,map:Ht,matcap:fe,envMap:R,envMapMode:R&&V.mapping,envMapCubeUVHeight:F,aoMap:Z,lightMap:K,bumpMap:J,normalMap:j,displacementMap:f&&dt,emissiveMap:lt,normalMapObjectSpace:j&&S.normalMapType===Jm,normalMapTangentSpace:j&&S.normalMapType===cd,metalnessMap:xt,roughnessMap:Wt,anisotropy:jt,anisotropyMap:it,clearcoat:U,clearcoatMap:zt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Lt,dispersion:E,iridescence:q,iridescenceMap:Pt,iridescenceThicknessMap:gt,sheen:nt,sheenColorMap:Ct,sheenRoughnessMap:Jt,specularMap:kt,specularColorMap:wt,specularIntensityMap:ee,transmission:ht,transmissionMap:k,thicknessMap:_t,gradientMap:bt,opaque:S.transparent===!1&&S.blending===dr&&S.alphaToCoverage===!1,alphaMap:Ut,alphaTest:pt,alphaHash:ct,combine:S.combine,mapUv:Ht&&x(S.map.channel),aoMapUv:Z&&x(S.aoMap.channel),lightMapUv:K&&x(S.lightMap.channel),bumpMapUv:J&&x(S.bumpMap.channel),normalMapUv:j&&x(S.normalMap.channel),displacementMapUv:dt&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:xt&&x(S.metalnessMap.channel),roughnessMapUv:Wt&&x(S.roughnessMap.channel),anisotropyMapUv:it&&x(S.anisotropyMap.channel),clearcoatMapUv:zt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:vt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Jt&&x(S.sheenRoughnessMap.channel),specularMapUv:kt&&x(S.specularMap.channel),specularColorMapUv:wt&&x(S.specularColorMap.channel),specularIntensityMapUv:ee&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:_t&&x(S.thicknessMap.channel),alphaMapUv:Ut&&x(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(j||jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(Ht||Ut),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Mt,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:$,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:Ht&&S.map.isVideoTexture===!0&&Se.getTransfer(S.map.colorSpace)===Le,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&Se.getTransfer(S.emissiveMap.colorSpace)===Le,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===en,flipSided:S.side===Sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ft&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)M.push(A),M.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(v(M,S),_(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function _(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let M=g[S.type],A;if(M){let I=Xi[M];A=o0.clone(I.uniforms)}else A=S.uniforms;return A}function b(S,M){let A;for(let I=0,D=u.length;I<D;I++){let N=u[I];if(N.cacheKey===M){A=N,++A.usedTimes;break}}return A===void 0&&(A=new D1(i,M,S,r),u.push(A)),A}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function w(S){c.remove(S)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:C}}function N1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function F1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function L0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function U0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||F1),n.length>1&&n.sort(f||L0),s.length>1&&s.sort(f||L0)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function B1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new U0,i.set(n,[o])):s>=r.length?(o=new U0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function O1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ie};break;case"SpotLight":e={position:new L,direction:new L,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function z1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var k1=0;function V1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G1(i){let t=new O1,e=z1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new $t,o=new $t;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,_=0,y=0,b=0,T=0,w=0;l.sort(V1);for(let S=0,M=l.length;S<M;S++){let A=l[S],I=A.color,D=A.intensity,N=A.distance,z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)u+=I.r*D,h+=I.g*D,f+=I.b*D;else if(A.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(A.sh.coefficients[B],D);w++}else if(A.isDirectionalLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=A.shadow.matrix,v++}n.directional[d]=B,d++}else if(A.isSpotLight){let B=t.get(A);B.position.setFromMatrixPosition(A.matrixWorld),B.color.copy(I).multiplyScalar(D),B.distance=N,B.coneCos=Math.cos(A.angle),B.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),B.decay=A.decay,n.spot[x]=B;let V=A.shadow;if(A.map&&(n.spotLightMap[b]=A.map,b++,V.updateMatrices(A),A.castShadow&&T++),n.spotLightMatrix[x]=V.matrix,A.castShadow){let F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=z,y++}x++}else if(A.isRectAreaLight){let B=t.get(A);B.color.copy(I).multiplyScalar(D),B.halfWidth.set(A.width*.5,0,0),B.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=B,m++}else if(A.isPointLight){let B=t.get(A);if(B.color.copy(A.color).multiplyScalar(A.intensity),B.distance=A.distance,B.decay=A.decay,A.castShadow){let V=A.shadow,F=e.get(A);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=A.shadow.matrix,_++}n.point[g]=B,g++}else if(A.isHemisphereLight){let B=t.get(A);B.skyColor.copy(A.color).multiplyScalar(D),B.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Et.LTC_FLOAT_1,n.rectAreaLTC2=Et.LTC_FLOAT_2):(n.rectAreaLTC1=Et.LTC_HALF_1,n.rectAreaLTC2=Et.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=w,n.version=k1++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let _=l[p];if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(_.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function N0(i){let t=new G1(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function H1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new N0(i),t.set(s,[a])):r>=o.length?(a=new N0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var W1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function q1(i,t,e){let n=new Vs,s=new mt,r=new mt,o=new Je,a=new Xl({depthPacking:Zm}),c=new ql,l={},u=e.maxTextureSize,h={[Rn]:Sn,[Sn]:Rn,[en]:en},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:W1,fragmentShader:X1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Oe;g.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new se(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jf;let p=this.type;this.render=function(T,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),I=i.state;I.setBlending(as),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=p!==Wi&&this.type===Wi,N=p===Wi&&this.type!==Wi;for(let z=0,B=T.length;z<B;z++){let V=T[z],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let G=F.getFrameExtents();if(s.multiply(G),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,F.mapSize.y=r.y)),F.map===null||D===!0||N===!0){let X=this.type!==Wi?{minFilter:qn,magFilter:qn}:{};F.map!==null&&F.map.dispose(),F.map=new Gi(s.x,s.y,X),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let O=F.getViewportCount();for(let X=0;X<O;X++){let $=F.getViewport(X);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),I.viewport(o),F.updateMatrices(V,X),n=F.getFrustum(),y(w,C,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Wi&&v(F,C),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,A)};function v(T,w){let C=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Gi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,C,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,C,d,x,null)}function _(T,w,C,S){let M=null,A=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)M=A;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let I=M.uuid,D=w.uuid,N=l[I];N===void 0&&(N={},l[I]=N);let z=N[D];z===void 0&&(z=M.clone(),N[D]=z,w.addEventListener("dispose",b)),M=z}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Wi?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=C}return M}function y(T,w,C,S,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Wi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let D=t.update(T),N=T.material;if(Array.isArray(N)){let z=D.groups;for(let B=0,V=z.length;B<V;B++){let F=z[B],G=N[F.materialIndex];if(G&&G.visible){let O=_(T,G,S,M);T.onBeforeShadow(i,T,w,C,D,O,F),i.renderBufferDirect(C,null,D,O,T,F),T.onAfterShadow(i,T,w,C,D,O,F)}}}else if(N.visible){let z=_(T,N,S,M);T.onBeforeShadow(i,T,w,C,D,z,null),i.renderBufferDirect(C,null,D,z,T,null),T.onAfterShadow(i,T,w,C,D,z,null)}}let I=T.children;for(let D=0,N=I.length;D<N;D++)y(I[D],w,C,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(let C in l){let S=l[C],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Y1={[su]:ru,[ou]:lu,[au]:uu,[pr]:cu,[ru]:su,[lu]:ou,[uu]:au,[cu]:pr};function Z1(i,t){function e(){let k=!1,_t=new Je,bt=null,Ut=new Je(0,0,0,0);return{setMask:function(pt){bt!==pt&&!k&&(i.colorMask(pt,pt,pt,pt),bt=pt)},setLocked:function(pt){k=pt},setClear:function(pt,ct,Ft,ne,Ne){Ne===!0&&(pt*=ne,ct*=ne,Ft*=ne),_t.set(pt,ct,Ft,ne),Ut.equals(_t)===!1&&(i.clearColor(pt,ct,Ft,ne),Ut.copy(_t))},reset:function(){k=!1,bt=null,Ut.set(-1,0,0,0)}}}function n(){let k=!1,_t=!1,bt=null,Ut=null,pt=null;return{setReversed:function(ct){if(_t!==ct){let Ft=t.get("EXT_clip_control");ct?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),_t=ct;let ne=pt;pt=null,this.setClear(ne)}},getReversed:function(){return _t},setTest:function(ct){ct?st(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(ct){bt!==ct&&!k&&(i.depthMask(ct),bt=ct)},setFunc:function(ct){if(_t&&(ct=Y1[ct]),Ut!==ct){switch(ct){case su:i.depthFunc(i.NEVER);break;case ru:i.depthFunc(i.ALWAYS);break;case ou:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case au:i.depthFunc(i.EQUAL);break;case cu:i.depthFunc(i.GEQUAL);break;case lu:i.depthFunc(i.GREATER);break;case uu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=ct}},setLocked:function(ct){k=ct},setClear:function(ct){pt!==ct&&(_t&&(ct=1-ct),i.clearDepth(ct),pt=ct)},reset:function(){k=!1,bt=null,Ut=null,pt=null,_t=!1}}}function s(){let k=!1,_t=null,bt=null,Ut=null,pt=null,ct=null,Ft=null,ne=null,Ne=null;return{setTest:function(ge){k||(ge?st(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(ge){_t!==ge&&!k&&(i.stencilMask(ge),_t=ge)},setFunc:function(ge,hi,Qn){(bt!==ge||Ut!==hi||pt!==Qn)&&(i.stencilFunc(ge,hi,Qn),bt=ge,Ut=hi,pt=Qn)},setOp:function(ge,hi,Qn){(ct!==ge||Ft!==hi||ne!==Qn)&&(i.stencilOp(ge,hi,Qn),ct=ge,Ft=hi,ne=Qn)},setLocked:function(ge){k=ge},setClear:function(ge){Ne!==ge&&(i.clearStencil(ge),Ne=ge)},reset:function(){k=!1,_t=null,bt=null,Ut=null,pt=null,ct=null,Ft=null,ne=null,Ne=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,b=null,T=null,w=new ie(0,0,0),C=0,S=!1,M=null,A=null,I=null,D=null,N=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=V>=2);let G=null,O={},X=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),rt=new Je().fromArray(X),at=new Je().fromArray($);function ft(k,_t,bt,Ut){let pt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(k,ct),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<bt;Ft++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,pt):i.texImage2D(_t+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pt);return ct}let Y={};Y[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(pr),J(!1),j(Zf),st(i.CULL_FACE),Z(as);function st(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function Mt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function It(k,_t){return h[k]!==_t?(i.bindFramebuffer(k,_t),h[k]=_t,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=_t),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function Tt(k,_t){let bt=d,Ut=!1;if(k){bt=f.get(_t),bt===void 0&&(bt=[],f.set(_t,bt));let pt=k.textures;if(bt.length!==pt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ft=pt.length;ct<Ft;ct++)bt[ct]=i.COLOR_ATTACHMENT0+ct;bt.length=pt.length,Ut=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(bt)}function Ht(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let fe={[Os]:i.FUNC_ADD,[Mm]:i.FUNC_SUBTRACT,[bm]:i.FUNC_REVERSE_SUBTRACT};fe[Sm]=i.MIN,fe[Tm]=i.MAX;let R={[wm]:i.ZERO,[Am]:i.ONE,[Em]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[Lm]:i.SRC_ALPHA_SATURATE,[Pm]:i.DST_COLOR,[Rm]:i.DST_ALPHA,[Cm]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[Dm]:i.ONE_MINUS_DST_COLOR,[Im]:i.ONE_MINUS_DST_ALPHA,[Um]:i.CONSTANT_COLOR,[Nm]:i.ONE_MINUS_CONSTANT_COLOR,[Fm]:i.CONSTANT_ALPHA,[Bm]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(k,_t,bt,Ut,pt,ct,Ft,ne,Ne,ge){if(k===as){x===!0&&(Mt(i.BLEND),x=!1);return}if(x===!1&&(st(i.BLEND),x=!0),k!==vm){if(k!==m||ge!==S){if((p!==Os||y!==Os)&&(i.blendEquation(i.FUNC_ADD),p=Os,y=Os),ge)switch(k){case dr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFunc(i.ONE,i.ONE);break;case Kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case dr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $f:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,_=null,b=null,T=null,w.set(0,0,0),C=0,m=k,S=ge}return}pt=pt||_t,ct=ct||bt,Ft=Ft||Ut,(_t!==p||pt!==y)&&(i.blendEquationSeparate(fe[_t],fe[pt]),p=_t,y=pt),(bt!==v||Ut!==_||ct!==b||Ft!==T)&&(i.blendFuncSeparate(R[bt],R[Ut],R[ct],R[Ft]),v=bt,_=Ut,b=ct,T=Ft),(ne.equals(w)===!1||Ne!==C)&&(i.blendColor(ne.r,ne.g,ne.b,Ne),w.copy(ne),C=Ne),m=k,S=!1}function K(k,_t){k.side===en?Mt(i.CULL_FACE):st(i.CULL_FACE);let bt=k.side===Sn;_t&&(bt=!bt),J(bt),k.blending===dr&&k.transparent===!1?Z(as):Z(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ut=k.stencilWrite;a.setTest(Ut),Ut&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function j(k){k!==ym?(st(i.CULL_FACE),k!==A&&(k===Zf?i.cullFace(i.BACK):k===_m?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),A=k}function dt(k){k!==I&&(B&&i.lineWidth(k),I=k)}function lt(k,_t,bt){k?(st(i.POLYGON_OFFSET_FILL),(D!==_t||N!==bt)&&(i.polygonOffset(_t,bt),D=_t,N=bt)):Mt(i.POLYGON_OFFSET_FILL)}function xt(k){k?st(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Wt(k){k===void 0&&(k=i.TEXTURE0+z-1),G!==k&&(i.activeTexture(k),G=k)}function jt(k,_t,bt){bt===void 0&&(G===null?bt=i.TEXTURE0+z-1:bt=G);let Ut=O[bt];Ut===void 0&&(Ut={type:void 0,texture:void 0},O[bt]=Ut),(Ut.type!==k||Ut.texture!==_t)&&(G!==bt&&(i.activeTexture(bt),G=bt),i.bindTexture(k,_t||Y[k]),Ut.type=k,Ut.texture=_t)}function U(){let k=O[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ct(k){rt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),rt.copy(k))}function Jt(k){at.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),at.copy(k))}function kt(k,_t){let bt=l.get(_t);bt===void 0&&(bt=new WeakMap,l.set(_t,bt));let Ut=bt.get(k);Ut===void 0&&(Ut=i.getUniformBlockIndex(_t,k.name),bt.set(k,Ut))}function wt(k,_t){let Ut=l.get(_t).get(k);c.get(_t)!==Ut&&(i.uniformBlockBinding(_t,Ut,k.__bindingPointIndex),c.set(_t,Ut))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,O={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,_=null,y=null,b=null,T=null,w=new ie(0,0,0),C=0,S=!1,M=null,A=null,I=null,D=null,N=null,rt.set(0,0,i.canvas.width,i.canvas.height),at.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Mt,bindFramebuffer:It,drawBuffers:Tt,useProgram:Ht,setBlending:Z,setMaterial:K,setFlipSided:J,setCullFace:j,setLineWidth:dt,setPolygonOffset:lt,setScissorTest:xt,activeTexture:Wt,bindTexture:jt,unbindTexture:U,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:Pt,texImage3D:gt,updateUBOMapping:kt,uniformBlockBinding:wt,texStorage2D:vt,texStorage3D:Lt,texSubImage2D:nt,texSubImage3D:ht,compressedTexSubImage2D:it,compressedTexSubImage3D:zt,scissor:Ct,viewport:Jt,reset:ee}}function J1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,E){return d?new OffscreenCanvas(U,E):_o("canvas")}function x(U,E,q){let nt=1,ht=jt(U);if((ht.width>q||ht.height>q)&&(nt=q/Math.max(ht.width,ht.height)),nt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let it=Math.floor(nt*ht.width),zt=Math.floor(nt*ht.height);h===void 0&&(h=g(it,zt));let vt=E?g(it,zt):h;return vt.width=it,vt.height=zt,vt.getContext("2d").drawImage(U,0,0,it,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+it+"x"+zt+")."),vt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,E,q,nt,ht=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let it=E;if(E===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8)),E===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),E===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8)),E===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),E===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),E===i.RGBA){let zt=ht?Ra:Se.getTransfer(nt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=zt===Le?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(U,E){let q;return U?E===null||E===ls||E===Uo?q=i.DEPTH24_STENCIL8:E===ii?q=i.DEPTH32F_STENCIL8:E===Do&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ls||E===Uo?q=i.DEPTH_COMPONENT24:E===ii?q=i.DEPTH_COMPONENT32F:E===Do&&(q=i.DEPTH_COMPONENT16),q}function b(U,E){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==qn&&U.minFilter!==ni?Math.log2(Math.max(E.width,E.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?E.mipmaps.length:1}function T(U){let E=U.target;E.removeEventListener("dispose",T),C(E),E.isVideoTexture&&u.delete(E)}function w(U){let E=U.target;E.removeEventListener("dispose",w),M(E)}function C(U){let E=n.get(U);if(E.__webglInit===void 0)return;let q=U.source,nt=f.get(q);if(nt){let ht=nt[E.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&S(U),Object.keys(nt).length===0&&f.delete(q)}n.remove(U)}function S(U){let E=n.get(U);i.deleteTexture(E.__webglTexture);let q=U.source,nt=f.get(q);delete nt[E.__cacheKey],o.memory.textures--}function M(U){let E=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let ht=0;ht<E.__webglFramebuffer[nt].length;ht++)i.deleteFramebuffer(E.__webglFramebuffer[nt][ht]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let q=U.textures;for(let nt=0,ht=q.length;nt<ht;nt++){let it=n.get(q[nt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(q[nt])}n.remove(U)}let A=0;function I(){A=0}function D(){let U=A;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),A+=1,U}function N(U){let E=[];return E.push(U.wrapS),E.push(U.wrapT),E.push(U.wrapR||0),E.push(U.magFilter),E.push(U.minFilter),E.push(U.anisotropy),E.push(U.internalFormat),E.push(U.format),E.push(U.type),E.push(U.generateMipmaps),E.push(U.premultiplyAlpha),E.push(U.flipY),E.push(U.unpackAlignment),E.push(U.colorSpace),E.join()}function z(U,E){let q=n.get(U);if(U.isVideoTexture&&xt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&q.__version!==U.version){let nt=U.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,U,E);return}}else U.isExternalTexture&&(q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+E)}function B(U,E){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Y(q,U,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+E)}function V(U,E){let q=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&q.__version!==U.version){Y(q,U,E);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+E)}function F(U,E){let q=n.get(U);if(U.version>0&&q.__version!==U.version){st(q,U,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+E)}let G={[zs]:i.REPEAT,[Bs]:i.CLAMP_TO_EDGE,[Il]:i.MIRRORED_REPEAT},O={[qn]:i.NEAREST,[qm]:i.NEAREST_MIPMAP_NEAREST,[sc]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[pu]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},X={[$m]:i.NEVER,[n0]:i.ALWAYS,[Km]:i.LESS,[ld]:i.LEQUAL,[Qm]:i.EQUAL,[e0]:i.GEQUAL,[jm]:i.GREATER,[t0]:i.NOTEQUAL};function $(U,E){if(E.type===ii&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===ni||E.magFilter===pu||E.magFilter===sc||E.magFilter===Ws||E.minFilter===ni||E.minFilter===pu||E.minFilter===sc||E.minFilter===Ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[E.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[E.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[E.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,O[E.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,O[E.minFilter]),E.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qn||E.minFilter!==sc&&E.minFilter!==Ws||E.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function rt(U,E){let q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,E.addEventListener("dispose",T));let nt=E.source,ht=f.get(nt);ht===void 0&&(ht={},f.set(nt,ht));let it=N(E);if(it!==U.__cacheKey){ht[it]===void 0&&(ht[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ht[it].usedTimes++;let zt=ht[U.__cacheKey];zt!==void 0&&(ht[U.__cacheKey].usedTimes--,zt.usedTimes===0&&S(E)),U.__cacheKey=it,U.__webglTexture=ht[it].texture}return q}function at(U,E,q){return Math.floor(Math.floor(U/q)/E)}function ft(U,E,q,nt){let it=U.updateRanges;if(it.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,q,nt,E.data);else{it.sort((gt,Ct)=>gt.start-Ct.start);let zt=0;for(let gt=1;gt<it.length;gt++){let Ct=it[zt],Jt=it[gt],kt=Ct.start+Ct.count,wt=at(Jt.start,E.width,4),ee=at(Ct.start,E.width,4);Jt.start<=kt+1&&wt===ee&&at(Jt.start+Jt.count-1,E.width,4)===wt?Ct.count=Math.max(Ct.count,Jt.start+Jt.count-Ct.start):(++zt,it[zt]=Jt)}it.length=zt+1;let vt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),Pt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let gt=0,Ct=it.length;gt<Ct;gt++){let Jt=it[gt],kt=Math.floor(Jt.start/4),wt=Math.ceil(Jt.count/4),ee=kt%E.width,k=Math.floor(kt/E.width),_t=wt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,ee,k,_t,bt,q,nt,E.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function Y(U,E,q){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);let ht=rt(U,E),it=E.source;e.bindTexture(nt,U.__webglTexture,i.TEXTURE0+q);let zt=n.get(it);if(it.version!==zt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);let vt=Se.getPrimaries(Se.workingColorSpace),Lt=E.colorSpace===us?null:Se.getPrimaries(E.colorSpace),Pt=E.colorSpace===us||vt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let gt=x(E.image,!1,s.maxTextureSize);gt=Wt(E,gt);let Ct=r.convert(E.format,E.colorSpace),Jt=r.convert(E.type),kt=_(E.internalFormat,Ct,Jt,E.colorSpace,E.isVideoTexture);$(nt,E);let wt,ee=E.mipmaps,k=E.isVideoTexture!==!0,_t=zt.__version===void 0||ht===!0,bt=it.dataReady,Ut=b(E,gt);if(E.isDepthTexture)kt=y(E.format===No,E.type),_t&&(k?e.texStorage2D(i.TEXTURE_2D,1,kt,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,Ct,Jt,null));else if(E.isDataTexture)if(ee.length>0){k&&_t&&e.texStorage2D(i.TEXTURE_2D,Ut,kt,ee[0].width,ee[0].height);for(let pt=0,ct=ee.length;pt<ct;pt++)wt=ee[pt],k?bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,wt.width,wt.height,Ct,Jt,wt.data):e.texImage2D(i.TEXTURE_2D,pt,kt,wt.width,wt.height,0,Ct,Jt,wt.data);E.generateMipmaps=!1}else k?(_t&&e.texStorage2D(i.TEXTURE_2D,Ut,kt,gt.width,gt.height),bt&&ft(E,gt,Ct,Jt)):e.texImage2D(i.TEXTURE_2D,0,kt,gt.width,gt.height,0,Ct,Jt,gt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){k&&_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,kt,ee[0].width,ee[0].height,gt.depth);for(let pt=0,ct=ee.length;pt<ct;pt++)if(wt=ee[pt],E.format!==Yn)if(Ct!==null)if(k){if(bt)if(E.layerUpdates.size>0){let Ft=xd(wt.width,wt.height,E.format,E.type);for(let ne of E.layerUpdates){let Ne=wt.data.subarray(ne*Ft/wt.data.BYTES_PER_ELEMENT,(ne+1)*Ft/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,ne,wt.width,wt.height,1,Ct,Ne)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,wt.width,wt.height,gt.depth,Ct,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,kt,wt.width,wt.height,gt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,wt.width,wt.height,gt.depth,Ct,Jt,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,kt,wt.width,wt.height,gt.depth,0,Ct,Jt,wt.data)}else{k&&_t&&e.texStorage2D(i.TEXTURE_2D,Ut,kt,ee[0].width,ee[0].height);for(let pt=0,ct=ee.length;pt<ct;pt++)wt=ee[pt],E.format!==Yn?Ct!==null?k?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,wt.width,wt.height,Ct,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,kt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,wt.width,wt.height,Ct,Jt,wt.data):e.texImage2D(i.TEXTURE_2D,pt,kt,wt.width,wt.height,0,Ct,Jt,wt.data)}else if(E.isDataArrayTexture)if(k){if(_t&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,kt,gt.width,gt.height,gt.depth),bt)if(E.layerUpdates.size>0){let pt=xd(gt.width,gt.height,E.format,E.type);for(let ct of E.layerUpdates){let Ft=gt.data.subarray(ct*pt/gt.data.BYTES_PER_ELEMENT,(ct+1)*pt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,gt.width,gt.height,1,Ct,Jt,Ft)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Jt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,gt.width,gt.height,gt.depth,0,Ct,Jt,gt.data);else if(E.isData3DTexture)k?(_t&&e.texStorage3D(i.TEXTURE_3D,Ut,kt,gt.width,gt.height,gt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Ct,Jt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,gt.width,gt.height,gt.depth,0,Ct,Jt,gt.data);else if(E.isFramebufferTexture){if(_t)if(k)e.texStorage2D(i.TEXTURE_2D,Ut,kt,gt.width,gt.height);else{let pt=gt.width,ct=gt.height;for(let Ft=0;Ft<Ut;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,kt,pt,ct,0,Ct,Jt,null),pt>>=1,ct>>=1}}else if(ee.length>0){if(k&&_t){let pt=jt(ee[0]);e.texStorage2D(i.TEXTURE_2D,Ut,kt,pt.width,pt.height)}for(let pt=0,ct=ee.length;pt<ct;pt++)wt=ee[pt],k?bt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Ct,Jt,wt):e.texImage2D(i.TEXTURE_2D,pt,kt,Ct,Jt,wt);E.generateMipmaps=!1}else if(k){if(_t){let pt=jt(gt);e.texStorage2D(i.TEXTURE_2D,Ut,kt,pt.width,pt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Jt,gt)}else e.texImage2D(i.TEXTURE_2D,0,kt,Ct,Jt,gt);m(E)&&p(nt),zt.__version=it.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function st(U,E,q){if(E.image.length!==6)return;let nt=rt(U,E),ht=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+q);let it=n.get(ht);if(ht.version!==it.__version||nt===!0){e.activeTexture(i.TEXTURE0+q);let zt=Se.getPrimaries(Se.workingColorSpace),vt=E.colorSpace===us?null:Se.getPrimaries(E.colorSpace),Lt=E.colorSpace===us||zt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Pt=E.isCompressedTexture||E.image[0].isCompressedTexture,gt=E.image[0]&&E.image[0].isDataTexture,Ct=[];for(let ct=0;ct<6;ct++)!Pt&&!gt?Ct[ct]=x(E.image[ct],!0,s.maxCubemapSize):Ct[ct]=gt?E.image[ct].image:E.image[ct],Ct[ct]=Wt(E,Ct[ct]);let Jt=Ct[0],kt=r.convert(E.format,E.colorSpace),wt=r.convert(E.type),ee=_(E.internalFormat,kt,wt,E.colorSpace),k=E.isVideoTexture!==!0,_t=it.__version===void 0||nt===!0,bt=ht.dataReady,Ut=b(E,Jt);$(i.TEXTURE_CUBE_MAP,E);let pt;if(Pt){k&&_t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ee,Jt.width,Jt.height);for(let ct=0;ct<6;ct++){pt=Ct[ct].mipmaps;for(let Ft=0;Ft<pt.length;Ft++){let ne=pt[Ft];E.format!==Yn?kt!==null?k?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,ne.width,ne.height,kt,ne.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,ee,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,0,0,ne.width,ne.height,kt,wt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft,ee,ne.width,ne.height,0,kt,wt,ne.data)}}}else{if(pt=E.mipmaps,k&&_t){pt.length>0&&Ut++;let ct=jt(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,ee,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(gt){k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ct[ct].width,Ct[ct].height,kt,wt,Ct[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ee,Ct[ct].width,Ct[ct].height,0,kt,wt,Ct[ct].data);for(let Ft=0;Ft<pt.length;Ft++){let Ne=pt[Ft].image[ct].image;k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,Ne.width,Ne.height,kt,wt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,ee,Ne.width,Ne.height,0,kt,wt,Ne.data)}}else{k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,kt,wt,Ct[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ee,kt,wt,Ct[ct]);for(let Ft=0;Ft<pt.length;Ft++){let ne=pt[Ft];k?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,0,0,kt,wt,ne.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Ft+1,ee,kt,wt,ne.image[ct])}}}m(E)&&p(i.TEXTURE_CUBE_MAP),it.__version=ht.version,E.onUpdate&&E.onUpdate(E)}U.__version=E.version}function Mt(U,E,q,nt,ht,it){let zt=r.convert(q.format,q.colorSpace),vt=r.convert(q.type),Lt=_(q.internalFormat,zt,vt,q.colorSpace),Pt=n.get(E),gt=n.get(q);if(gt.__renderTarget=E,!Pt.__hasExternalTextures){let Ct=Math.max(1,E.width>>it),Jt=Math.max(1,E.height>>it);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,it,Lt,Ct,Jt,E.depth,0,zt,vt,null):e.texImage2D(ht,it,Lt,Ct,Jt,0,zt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ht,gt.__webglTexture,0,dt(E)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ht,gt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(U,E,q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),E.depthBuffer){let nt=E.depthTexture,ht=nt&&nt.isDepthTexture?nt.type:null,it=y(E.stencilBuffer,ht),zt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=dt(E);lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,it,E.width,E.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,it,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,it,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,U)}else{let nt=E.textures;for(let ht=0;ht<nt.length;ht++){let it=nt[ht],zt=r.convert(it.format,it.colorSpace),vt=r.convert(it.type),Lt=_(it.internalFormat,zt,vt,it.colorSpace),Pt=dt(E);q&&lt(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,Lt,E.width,E.height):lt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,Lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(U,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);let ht=nt.__webglTexture,it=dt(E);if(E.depthTexture.format===xo)lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(E.depthTexture.format===No)lt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function Ht(U){let E=n.get(U),q=U.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==U.depthTexture){let nt=U.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){let ht=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",ht)};nt.addEventListener("dispose",ht),E.__depthDisposeCallback=ht}E.__boundDepthTexture=nt}if(U.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let nt=U.texture.mipmaps;nt&&nt.length>0?Tt(E.__webglFramebuffer[0],U):Tt(E.__webglFramebuffer,U)}else if(q){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),It(E.__webglDepthbuffer[nt],U,!1);else{let ht=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}else{let nt=U.texture.mipmaps;if(nt&&nt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),It(E.__webglDepthbuffer,U,!1);else{let ht=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,it)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(U,E,q){let nt=n.get(U);E!==void 0&&Mt(nt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ht(U)}function R(U){let E=U.texture,q=n.get(U),nt=n.get(E);U.addEventListener("dispose",w);let ht=U.textures,it=U.isWebGLCubeRenderTarget===!0,zt=ht.length>1;if(zt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),it){q.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[vt]=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)q.__webglFramebuffer[vt][Lt]=i.createFramebuffer()}else q.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let vt=0;vt<E.mipmaps.length;vt++)q.__webglFramebuffer[vt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(zt)for(let vt=0,Lt=ht.length;vt<Lt;vt++){let Pt=n.get(ht[vt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&lt(U)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let vt=0;vt<ht.length;vt++){let Lt=ht[vt];q.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[vt]);let Pt=r.convert(Lt.format,Lt.colorSpace),gt=r.convert(Lt.type),Ct=_(Lt.internalFormat,Pt,gt,Lt.colorSpace,U.isXRRenderTarget===!0),Jt=dt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,Ct,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,q.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),$(i.TEXTURE_CUBE_MAP,E);for(let vt=0;vt<6;vt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Mt(q.__webglFramebuffer[vt][Lt],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Lt);else Mt(q.__webglFramebuffer[vt],U,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(E)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let vt=0,Lt=ht.length;vt<Lt;vt++){let Pt=ht[vt],gt=n.get(Pt),Ct=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ct=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,gt.__webglTexture),$(Ct,Pt),Mt(q.__webglFramebuffer,U,Pt,i.COLOR_ATTACHMENT0+vt,Ct,0),m(Pt)&&p(Ct)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,nt.__webglTexture),$(vt,E),E.mipmaps&&E.mipmaps.length>0)for(let Lt=0;Lt<E.mipmaps.length;Lt++)Mt(q.__webglFramebuffer[Lt],U,E,i.COLOR_ATTACHMENT0,vt,Lt);else Mt(q.__webglFramebuffer,U,E,i.COLOR_ATTACHMENT0,vt,0);m(E)&&p(vt),e.unbindTexture()}U.depthBuffer&&Ht(U)}function Z(U){let E=U.textures;for(let q=0,nt=E.length;q<nt;q++){let ht=E[q];if(m(ht)){let it=v(U),zt=n.get(ht).__webglTexture;e.bindTexture(it,zt),p(it),e.unbindTexture()}}}let K=[],J=[];function j(U){if(U.samples>0){if(lt(U)===!1){let E=U.textures,q=U.width,nt=U.height,ht=i.COLOR_BUFFER_BIT,it=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(U),vt=E.length>1;if(vt)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer);let Lt=U.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);let gt=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,q,nt,0,0,q,nt,ht,i.NEAREST),c===!0&&(K.length=0,J.length=0,K.push(i.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(K.push(it),J.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,J)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,zt.__webglColorRenderbuffer[Pt]);let gt=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let E=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function dt(U){return Math.min(s.maxSamples,U.samples)}function lt(U){let E=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function xt(U){let E=o.render.frame;u.get(U)!==E&&(u.set(U,E),U.update())}function Wt(U,E){let q=U.colorSpace,nt=U.format,ht=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||q!==mr&&q!==us&&(Se.getTransfer(q)===Le?(nt!==Yn||ht!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function jt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=fe,this.setupRenderTarget=R,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=lt}function $1(i,t){function e(n,s=us){let r,o=Se.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===gu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ed)return i.BYTE;if(n===nd)return i.SHORT;if(n===Do)return i.UNSIGNED_SHORT;if(n===mu)return i.INT;if(n===ls)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Lo)return i.HALF_FLOAT;if(n===rd)return i.ALPHA;if(n===od)return i.RGB;if(n===Yn)return i.RGBA;if(n===xo)return i.DEPTH_COMPONENT;if(n===No)return i.DEPTH_STENCIL;if(n===yu)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===ad)return i.RG;if(n===_u)return i.RG_INTEGER;if(n===vu)return i.RGBA_INTEGER;if(n===oc||n===ac||n===cc||n===lc)if(o===Le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ac)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mu||n===bu||n===Su||n===Tu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Su)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wu||n===Au||n===Eu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wu||n===Au)return o===Le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Cu||n===Ru||n===Iu||n===Pu||n===Du||n===Lu||n===Uu||n===Nu||n===Fu||n===Bu||n===Ou||n===zu||n===ku||n===Vu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ru)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Iu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Du)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ou)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ku)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vu)return o===Le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gu||n===Hu||n===Wu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gu)return o===Le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xu||n===qu||n===Yu||n===Zu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Uo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Id=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ri({vertexShader:K1,fragmentShader:Q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends rs{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Id,p={},v=e.getContextAttributes(),_=null,y=null,b=[],T=[],w=new mt,C=null,S=new Hn;S.viewport=new Je;let M=new Hn;M.viewport=new Je;let A=[S,M],I=new nu,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let st=b[Y];return st===void 0&&(st=new So,b[Y]=st),st.getTargetRaySpace()},this.getControllerGrip=function(Y){let st=b[Y];return st===void 0&&(st=new So,b[Y]=st),st.getGripSpace()},this.getHand=function(Y){let st=b[Y];return st===void 0&&(st=new So,b[Y]=st),st.getHandSpace()};function z(Y){let st=T.indexOf(Y.inputSource);if(st===-1)return;let Mt=b[st];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,l||o),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",V);for(let Y=0;Y<b.length;Y++){let st=T[Y];st!==null&&(T[Y]=null,b[Y].disconnect(st))}D=null,N=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(_),d=null,f=null,h=null,s=null,y=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",B),s.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,It=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?No:xo,It=v.stencil?Uo:ls);let Ht={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Gi(f.textureWidth,f.textureHeight,{format:Yn,type:Pi,depthTexture:new za(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Gi(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let st=0;st<Y.removed.length;st++){let Mt=Y.removed[st],It=T.indexOf(Mt);It>=0&&(T[It]=null,b[It].disconnect(Mt))}for(let st=0;st<Y.added.length;st++){let Mt=Y.added[st],It=T.indexOf(Mt);if(It===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=T.length){T.push(Mt),It=Ht;break}else if(T[Ht]===null){T[Ht]=Mt,It=Ht;break}if(It===-1)break}let Tt=b[It];Tt&&Tt.connect(Mt)}}let F=new L,G=new L;function O(Y,st,Mt){F.setFromMatrixPosition(st.matrixWorld),G.setFromMatrixPosition(Mt.matrixWorld);let It=F.distanceTo(G),Tt=st.projectionMatrix.elements,Ht=Mt.projectionMatrix.elements,fe=Tt[14]/(Tt[10]-1),R=Tt[14]/(Tt[10]+1),Z=(Tt[9]+1)/Tt[5],K=(Tt[9]-1)/Tt[5],J=(Tt[8]-1)/Tt[0],j=(Ht[8]+1)/Ht[0],dt=fe*J,lt=fe*j,xt=It/(-J+j),Wt=xt*-J;if(st.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Wt),Y.translateZ(xt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let jt=fe+xt,U=R+xt,E=dt-Wt,q=lt+(It-Wt),nt=Z*R/U*jt,ht=K*R/U*jt;Y.projectionMatrix.makePerspective(E,q,nt,ht,jt,U),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function X(Y,st){st===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(st.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let st=Y.near,Mt=Y.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),I.near=M.near=S.near=st,I.far=M.far=S.far=Mt,(D!==I.near||N!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let It=Y.parent,Tt=I.cameras;X(I,It);for(let Ht=0;Ht<Tt.length;Ht++)X(Tt[Ht],It);Tt.length===2?O(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),$(Y,I,It)};function $(Y,st,Mt){Mt===null?Y.matrix.copy(st.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(st.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(st.projectionMatrix),Y.projectionMatrixInverse.copy(st.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(Y){return p[Y]};let rt=null;function at(Y,st){if(u=st.getViewerPose(l||o),g=st,u!==null){let Mt=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let It=!1;Mt.length!==I.cameras.length&&(I.cameras.length=0,It=!0);for(let R=0;R<Mt.length;R++){let Z=Mt[R],K=null;if(d!==null)K=d.getViewport(Z);else{let j=h.getViewSubImage(f,Z);K=j.viewport,R===0&&(t.setRenderTargetTextures(y,j.colorTexture,j.depthStencilTexture),t.setRenderTarget(y))}let J=A[R];J===void 0&&(J=new Hn,J.layers.enable(R),J.viewport=new Je,A[R]=J),J.matrix.fromArray(Z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(K.x,K.y,K.width,K.height),R===0&&(I.matrix.copy(J.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),It===!0&&I.cameras.push(J)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let R=h.getDepthInformation(Mt[0]);R&&R.isValid&&R.texture&&m.init(R,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let R=0;R<Mt.length;R++){let Z=Mt[R].camera;if(Z){let K=p[Z];K||(K=new ka,p[Z]=K);let J=h.getCameraImage(Z);K.sourceTexture=J}}}}for(let Mt=0;Mt<b.length;Mt++){let It=T[Mt],Tt=b[Mt];It!==null&&Tt!==void 0&&Tt.update(It,st,l||o)}rt&&rt(Y,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}let ft=new F0;ft.setAnimationLoop(at),this.setAnimationLoop=function(Y){rt=Y},this.dispose=function(){}}},Cr=new si,j1=new $t;function tS(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,dd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,Cr.copy(y),Cr.x*=-1,Cr.y*=-1,Cr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Cr.y*=-1,Cr.z*=-1),m.envMapRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Cr)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function eS(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(g(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",m));let b=_.program;n.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function u(v){let _=h();v.__bindingPointIndex=_;let y=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,w=y.length;T<w;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let S=0,M=C.length;S<M;S++){let A=C[S];if(d(A,T,S,b)===!0){let I=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],N=0;for(let z=0;z<D.length;z++){let B=D[z],V=x(B);typeof B=="number"||typeof B=="boolean"?(A.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,I+N,A.__data)):B.isMatrix3?(A.__data[0]=B.elements[0],A.__data[1]=B.elements[1],A.__data[2]=B.elements[2],A.__data[3]=0,A.__data[4]=B.elements[3],A.__data[5]=B.elements[4],A.__data[6]=B.elements[5],A.__data[7]=0,A.__data[8]=B.elements[6],A.__data[9]=B.elements[7],A.__data[10]=B.elements[8],A.__data[11]=0):(B.toArray(A.__data,N),N+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,b){let T=v.value,w=_+"_"+y;if(b[w]===void 0)return typeof T=="number"||typeof T=="boolean"?b[w]=T:b[w]=T.clone(),!0;{let C=b[w];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return b[w]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function g(v){let _=v.uniforms,y=0,b=16;for(let w=0,C=_.length;w<C;w++){let S=Array.isArray(_[w])?_[w]:[_[w]];for(let M=0,A=S.length;M<A;M++){let I=S[M],D=Array.isArray(I.value)?I.value:[I.value];for(let N=0,z=D.length;N<z;N++){let B=D[N],V=x(B),F=y%b,G=F%V.boundary,O=F+G;y+=G,O!==0&&b-O<V.storage&&(y+=b-O),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=V.storage}}}let T=y%b;return T>0&&(y+=b-T),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function m(v){let _=v.target;_.removeEventListener("dispose",m);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ju=class{constructor(t={}){let{canvas:e=i0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=qe;let T=0,w=0,C=null,S=-1,M=null,A=new Je,I=new Je,D=null,N=new ie(0),z=0,B=e.width,V=e.height,F=1,G=null,O=null,X=new Je(0,0,B,V),$=new Je(0,0,B,V),rt=!1,at=new Vs,ft=!1,Y=!1,st=new $t,Mt=new L,It=new Je,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function fe(){return C===null?F:1}let R=n;function Z(P,W){return e.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",pt,!1),R===null){let W="webgl2";if(R=Z(W,P),R===null)throw Z(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let K,J,j,dt,lt,xt,Wt,jt,U,E,q,nt,ht,it,zt,vt,Lt,Pt,gt,Ct,Jt,kt,wt,ee;function k(){K=new _b(R),K.init(),kt=new $1(R,K),J=new fb(R,K,t,kt),j=new Z1(R,K),J.reversedDepthBuffer&&f&&j.buffers.depth.setReversed(!0),dt=new bb(R),lt=new N1,xt=new J1(R,K,j,lt,J,kt,dt),Wt=new pb(y),jt=new yb(y),U=new C_(R),wt=new ub(R,U),E=new vb(R,U,dt,wt),q=new Tb(R,E,U,dt),gt=new Sb(R,J,xt),vt=new db(lt),nt=new U1(y,Wt,jt,K,J,wt,vt),ht=new tS(y,lt),it=new B1,zt=new H1(K),Pt=new lb(y,Wt,jt,j,q,d,c),Lt=new q1(y,q,J),ee=new eS(R,dt,J,j),Ct=new hb(R,K,dt),Jt=new Mb(R,K,dt),dt.programs=nt.programs,y.capabilities=J,y.extensions=K,y.properties=lt,y.renderLists=it,y.shadowMap=Lt,y.state=j,y.info=dt}k();let _t=new Pd(y,R);this.xr=_t,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let P=K.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=K.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(B,V,!1))},this.getSize=function(P){return P.set(B,V)},this.setSize=function(P,W,Q=!0){if(_t.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=P,V=W,e.width=Math.floor(P*F),e.height=Math.floor(W*F),Q===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(B*F,V*F).floor()},this.setDrawingBufferSize=function(P,W,Q){B=P,V=W,F=Q,e.width=Math.floor(P*Q),e.height=Math.floor(W*Q),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(A)},this.getViewport=function(P){return P.copy(X)},this.setViewport=function(P,W,Q,tt){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,W,Q,tt),j.viewport(A.copy(X).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy($)},this.setScissor=function(P,W,Q,tt){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,W,Q,tt),j.scissor(I.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(P){j.setScissorTest(rt=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){O=P},this.getClearColor=function(P){return P.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,Q=!0){let tt=0;if(P){let H=!1;if(C!==null){let yt=C.texture.format;H=yt===vu||yt===_u||yt===rc}if(H){let yt=C.texture.type,At=yt===Pi||yt===ls||yt===Do||yt===Uo||yt===gu||yt===xu,Ot=Pt.getClearColor(),Dt=Pt.getClearAlpha(),Zt=Ot.r,te=Ot.g,Gt=Ot.b;At?(g[0]=Zt,g[1]=te,g[2]=Gt,g[3]=Dt,R.clearBufferuiv(R.COLOR,0,g)):(x[0]=Zt,x[1]=te,x[2]=Gt,x[3]=Dt,R.clearBufferiv(R.COLOR,0,x))}else tt|=R.COLOR_BUFFER_BIT}W&&(tt|=R.DEPTH_BUFFER_BIT),Q&&(tt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Pt.dispose(),it.dispose(),zt.dispose(),lt.dispose(),Wt.dispose(),jt.dispose(),q.dispose(),wt.dispose(),ee.dispose(),nt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",Qn),_t.removeEventListener("sessionend",_e),jn.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let P=dt.autoReset,W=Lt.enabled,Q=Lt.autoUpdate,tt=Lt.needsUpdate,H=Lt.type;k(),dt.autoReset=P,Lt.enabled=W,Lt.autoUpdate=Q,Lt.needsUpdate=tt,Lt.type=H}function pt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ct(P){let W=P.target;W.removeEventListener("dispose",ct),Ft(W)}function Ft(P){ne(P),lt.remove(P)}function ne(P){let W=lt.get(P).programs;W!==void 0&&(W.forEach(function(Q){nt.releaseProgram(Q)}),P.isShaderMaterial&&nt.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,Q,tt,H,yt){W===null&&(W=Tt);let At=H.isMesh&&H.matrixWorld.determinant()<0,Ot=Yc(P,W,Q,tt,H);j.setMaterial(tt,At);let Dt=Q.index,Zt=1;if(tt.wireframe===!0){if(Dt=E.getWireframeAttribute(Q),Dt===void 0)return;Zt=2}let te=Q.drawRange,Gt=Q.attributes.position,de=te.start*Zt,Ae=(te.start+te.count)*Zt;yt!==null&&(de=Math.max(de,yt.start*Zt),Ae=Math.min(Ae,(yt.start+yt.count)*Zt)),Dt!==null?(de=Math.max(de,0),Ae=Math.min(Ae,Dt.count)):Gt!=null&&(de=Math.max(de,0),Ae=Math.min(Ae,Gt.count));let Ve=Ae-de;if(Ve<0||Ve===1/0)return;wt.setup(H,tt,Ot,Q,Dt);let Ie,Ee=Ct;if(Dt!==null&&(Ie=U.get(Dt),Ee=Jt,Ee.setIndex(Ie)),H.isMesh)tt.wireframe===!0?(j.setLineWidth(tt.wireframeLinewidth*fe()),Ee.setMode(R.LINES)):Ee.setMode(R.TRIANGLES);else if(H.isLine){let Xt=tt.linewidth;Xt===void 0&&(Xt=1),j.setLineWidth(Xt*fe()),H.isLineSegments?Ee.setMode(R.LINES):H.isLineLoop?Ee.setMode(R.LINE_LOOP):Ee.setMode(R.LINE_STRIP)}else H.isPoints?Ee.setMode(R.POINTS):H.isSprite&&Ee.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)vo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Ee.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Xt=H._multiDrawStarts,Ge=H._multiDrawCounts,xe=H._multiDrawCount,Un=Dt?U.get(Dt).bytesPerElement:1,As=lt.get(tt).currentProgram.getUniforms();for(let Nn=0;Nn<xe;Nn++)As.setValue(R,"_gl_DrawID",Nn),Ee.render(Xt[Nn]/Un,Ge[Nn])}else if(H.isInstancedMesh)Ee.renderInstances(de,Ve,H.count);else if(Q.isInstancedBufferGeometry){let Xt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ge=Math.min(Q.instanceCount,Xt);Ee.renderInstances(de,Ve,Ge)}else Ee.render(de,Ve)};function Ne(P,W,Q){P.transparent===!0&&P.side===en&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,ir(P,W,Q),P.side=Rn,P.needsUpdate=!0,ir(P,W,Q),P.side=en):ir(P,W,Q)}this.compile=function(P,W,Q=null){Q===null&&(Q=P),p=zt.get(Q),p.init(W),_.push(p),Q.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),P!==Q&&P.traverseVisible(function(H){H.isLight&&H.layers.test(W.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();let tt=new Set;return P.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let At=0;At<yt.length;At++){let Ot=yt[At];Ne(Ot,Q,H),tt.add(Ot)}else Ne(yt,Q,H),tt.add(yt)}),p=_.pop(),tt},this.compileAsync=function(P,W,Q=null){let tt=this.compile(P,W,Q);return new Promise(H=>{function yt(){if(tt.forEach(function(At){lt.get(At).currentProgram.isReady()&&tt.delete(At)}),tt.size===0){H(P);return}setTimeout(yt,10)}K.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let ge=null;function hi(P){ge&&ge(P)}function Qn(){jn.stop()}function _e(){jn.start()}let jn=new F0;jn.setAnimationLoop(hi),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(P){ge=P,_t.setAnimationLoop(P),P===null?jn.stop():jn.start()},_t.addEventListener("sessionstart",Qn),_t.addEventListener("sessionend",_e),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(W),W=_t.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,W,C),p=zt.get(P,_.length),p.init(W),_.push(p),st.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),at.setFromProjectionMatrix(st,pi,W.reversedDepth),Y=this.localClippingEnabled,ft=vt.init(this.clippingPlanes,Y),m=it.get(P,v.length),m.init(),v.push(m),_t.enabled===!0&&_t.isPresenting===!0){let yt=y.xr.getDepthSensingMesh();yt!==null&&qr(yt,W,-1/0,y.sortObjects)}qr(P,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(G,O),Ht=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Ht&&Pt.addToRenderList(m,P),this.info.render.frame++,ft===!0&&vt.beginShadows();let Q=p.state.shadowsArray;Lt.render(Q,P,W),ft===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();let tt=m.opaque,H=m.transmissive;if(p.setupLights(),W.isArrayCamera){let yt=W.cameras;if(H.length>0)for(let At=0,Ot=yt.length;At<Ot;At++){let Dt=yt[At];Ts(tt,H,P,Dt)}Ht&&Pt.render(P);for(let At=0,Ot=yt.length;At<Ot;At++){let Dt=yt[At];bi(m,P,Dt,Dt.viewport)}}else H.length>0&&Ts(tt,H,P,W),Ht&&Pt.render(P),bi(m,P,W);C!==null&&w===0&&(xt.updateMultisampleRenderTarget(C),xt.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,W),wt.resetDefaultState(),S=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],ft===!0&&vt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function qr(P,W,Q,tt){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||at.intersectsSprite(P)){tt&&It.setFromMatrixPosition(P.matrixWorld).applyMatrix4(st);let At=q.update(P),Ot=P.material;Ot.visible&&m.push(P,At,Ot,Q,It.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||at.intersectsObject(P))){let At=q.update(P),Ot=P.material;if(tt&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),It.copy(P.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),It.copy(At.boundingSphere.center)),It.applyMatrix4(P.matrixWorld).applyMatrix4(st)),Array.isArray(Ot)){let Dt=At.groups;for(let Zt=0,te=Dt.length;Zt<te;Zt++){let Gt=Dt[Zt],de=Ot[Gt.materialIndex];de&&de.visible&&m.push(P,At,de,Q,It.z,Gt)}}else Ot.visible&&m.push(P,At,Ot,Q,It.z,null)}}let yt=P.children;for(let At=0,Ot=yt.length;At<Ot;At++)qr(yt[At],W,Q,tt)}function bi(P,W,Q,tt){let H=P.opaque,yt=P.transmissive,At=P.transparent;p.setupLightsView(Q),ft===!0&&vt.setGlobalState(y.clippingPlanes,Q),tt&&j.viewport(A.copy(tt)),H.length>0&&ws(H,W,Q),yt.length>0&&ws(yt,W,Q),At.length>0&&ws(At,W,Q),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Ts(P,W,Q,tt){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Gi(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Lo:Pi,minFilter:Ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let yt=p.state.transmissionRenderTarget[tt.id],At=tt.viewport||A;yt.setSize(At.z*y.transmissionResolutionScale,At.w*y.transmissionResolutionScale);let Ot=y.getRenderTarget(),Dt=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(N),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),Ht&&Pt.render(Q);let te=y.toneMapping;y.toneMapping=cs;let Gt=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),ft===!0&&vt.setGlobalState(y.clippingPlanes,tt),ws(P,Q,tt),xt.updateMultisampleRenderTarget(yt),xt.updateRenderTargetMipmap(yt),K.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Ae=0,Ve=W.length;Ae<Ve;Ae++){let Ie=W[Ae],Ee=Ie.object,Xt=Ie.geometry,Ge=Ie.material,xe=Ie.group;if(Ge.side===en&&Ee.layers.test(tt.layers)){let Un=Ge.side;Ge.side=Sn,Ge.needsUpdate=!0,nr(Ee,Q,tt,Xt,Ge,xe),Ge.side=Un,Ge.needsUpdate=!0,de=!0}}de===!0&&(xt.updateMultisampleRenderTarget(yt),xt.updateRenderTargetMipmap(yt))}y.setRenderTarget(Ot,Dt,Zt),y.setClearColor(N,z),Gt!==void 0&&(tt.viewport=Gt),y.toneMapping=te}function ws(P,W,Q){let tt=W.isScene===!0?W.overrideMaterial:null;for(let H=0,yt=P.length;H<yt;H++){let At=P[H],Ot=At.object,Dt=At.geometry,Zt=At.group,te=At.material;te.allowOverride===!0&&tt!==null&&(te=tt),Ot.layers.test(Q.layers)&&nr(Ot,W,Q,Dt,te,Zt)}}function nr(P,W,Q,tt,H,yt){P.onBeforeRender(y,W,Q,tt,H,yt),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),H.onBeforeRender(y,W,Q,tt,P,yt),H.transparent===!0&&H.side===en&&H.forceSinglePass===!1?(H.side=Sn,H.needsUpdate=!0,y.renderBufferDirect(Q,W,tt,H,P,yt),H.side=Rn,H.needsUpdate=!0,y.renderBufferDirect(Q,W,tt,H,P,yt),H.side=en):y.renderBufferDirect(Q,W,tt,H,P,yt),P.onAfterRender(y,W,Q,tt,H,yt)}function ir(P,W,Q){W.isScene!==!0&&(W=Tt);let tt=lt.get(P),H=p.state.lights,yt=p.state.shadowsArray,At=H.state.version,Ot=nt.getParameters(P,H.state,yt,W,Q),Dt=nt.getProgramCacheKey(Ot),Zt=tt.programs;tt.environment=P.isMeshStandardMaterial?W.environment:null,tt.fog=W.fog,tt.envMap=(P.isMeshStandardMaterial?jt:Wt).get(P.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Zt===void 0&&(P.addEventListener("dispose",ct),Zt=new Map,tt.programs=Zt);let te=Zt.get(Dt);if(te!==void 0){if(tt.currentProgram===te&&tt.lightsStateVersion===At)return la(P,Ot),te}else Ot.uniforms=nt.getUniforms(P),P.onBeforeCompile(Ot,y),te=nt.acquireProgram(Ot,Dt),Zt.set(Dt,te),tt.uniforms=Ot.uniforms;let Gt=tt.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Gt.clippingPlanes=vt.uniform),la(P,Ot),tt.needsLights=Zc(P),tt.lightsStateVersion=At,tt.needsLights&&(Gt.ambientLightColor.value=H.state.ambient,Gt.lightProbe.value=H.state.probe,Gt.directionalLights.value=H.state.directional,Gt.directionalLightShadows.value=H.state.directionalShadow,Gt.spotLights.value=H.state.spot,Gt.spotLightShadows.value=H.state.spotShadow,Gt.rectAreaLights.value=H.state.rectArea,Gt.ltc_1.value=H.state.rectAreaLTC1,Gt.ltc_2.value=H.state.rectAreaLTC2,Gt.pointLights.value=H.state.point,Gt.pointLightShadows.value=H.state.pointShadow,Gt.hemisphereLights.value=H.state.hemi,Gt.directionalShadowMap.value=H.state.directionalShadowMap,Gt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Gt.spotShadowMap.value=H.state.spotShadowMap,Gt.spotLightMatrix.value=H.state.spotLightMatrix,Gt.spotLightMap.value=H.state.spotLightMap,Gt.pointShadowMap.value=H.state.pointShadowMap,Gt.pointShadowMatrix.value=H.state.pointShadowMatrix),tt.currentProgram=te,tt.uniformsList=null,te}function Yr(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Oo.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function la(P,W){let Q=lt.get(P);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Yc(P,W,Q,tt,H){W.isScene!==!0&&(W=Tt),xt.resetTextureUnits();let yt=W.fog,At=tt.isMeshStandardMaterial?W.environment:null,Ot=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:mr,Dt=(tt.isMeshStandardMaterial?jt:Wt).get(tt.envMap||At),Zt=tt.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,te=!!Q.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Gt=!!Q.morphAttributes.position,de=!!Q.morphAttributes.normal,Ae=!!Q.morphAttributes.color,Ve=cs;tt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ve=y.toneMapping);let Ie=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Ee=Ie!==void 0?Ie.length:0,Xt=lt.get(tt),Ge=p.state.lights;if(ft===!0&&(Y===!0||P!==M)){let Bt=P===M&&tt.id===S;vt.setState(tt,P,Bt)}let xe=!1;tt.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ge.state.version||Xt.outputColorSpace!==Ot||H.isBatchedMesh&&Xt.batching===!1||!H.isBatchedMesh&&Xt.batching===!0||H.isBatchedMesh&&Xt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Xt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Xt.instancing===!1||!H.isInstancedMesh&&Xt.instancing===!0||H.isSkinnedMesh&&Xt.skinning===!1||!H.isSkinnedMesh&&Xt.skinning===!0||H.isInstancedMesh&&Xt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Xt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Xt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Xt.instancingMorph===!1&&H.morphTexture!==null||Xt.envMap!==Dt||tt.fog===!0&&Xt.fog!==yt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==vt.numPlanes||Xt.numIntersection!==vt.numIntersection)||Xt.vertexAlphas!==Zt||Xt.vertexTangents!==te||Xt.morphTargets!==Gt||Xt.morphNormals!==de||Xt.morphColors!==Ae||Xt.toneMapping!==Ve||Xt.morphTargetsCount!==Ee)&&(xe=!0):(xe=!0,Xt.__version=tt.version);let Un=Xt.currentProgram;xe===!0&&(Un=ir(tt,W,H));let As=!1,Nn=!1,ot=!1,ut=Un.getUniforms(),Nt=Xt.uniforms;if(j.useProgram(Un.program)&&(As=!0,Nn=!0,ot=!0),tt.id!==S&&(S=tt.id,Nn=!0),As||M!==P){j.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ut.setValue(R,"projectionMatrix",P.projectionMatrix),ut.setValue(R,"viewMatrix",P.matrixWorldInverse);let Vt=ut.map.cameraPosition;Vt!==void 0&&Vt.setValue(R,Mt.setFromMatrixPosition(P.matrixWorld)),J.logarithmicDepthBuffer&&ut.setValue(R,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ut.setValue(R,"isOrthographic",P.isOrthographicCamera===!0),M!==P&&(M=P,Nn=!0,ot=!0)}if(H.isSkinnedMesh){ut.setOptional(R,H,"bindMatrix"),ut.setOptional(R,H,"bindMatrixInverse");let Bt=H.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ut.setValue(R,"boneTexture",Bt.boneTexture,xt))}H.isBatchedMesh&&(ut.setOptional(R,H,"batchingTexture"),ut.setValue(R,"batchingTexture",H._matricesTexture,xt),ut.setOptional(R,H,"batchingIdTexture"),ut.setValue(R,"batchingIdTexture",H._indirectTexture,xt),ut.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&ut.setValue(R,"batchingColorTexture",H._colorsTexture,xt));let Rt=Q.morphAttributes;if((Rt.position!==void 0||Rt.normal!==void 0||Rt.color!==void 0)&&gt.update(H,Q,Un),(Nn||Xt.receiveShadow!==H.receiveShadow)&&(Xt.receiveShadow=H.receiveShadow,ut.setValue(R,"receiveShadow",H.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Nt.envMap.value=Dt,Nt.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&W.environment!==null&&(Nt.envMapIntensity.value=W.environmentIntensity),Nn&&(ut.setValue(R,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&ua(Nt,ot),yt&&tt.fog===!0&&ht.refreshFogUniforms(Nt,yt),ht.refreshMaterialUniforms(Nt,tt,F,V,p.state.transmissionRenderTarget[P.id]),Oo.upload(R,Yr(Xt),Nt,xt)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Oo.upload(R,Yr(Xt),Nt,xt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ut.setValue(R,"center",H.center),ut.setValue(R,"modelViewMatrix",H.modelViewMatrix),ut.setValue(R,"normalMatrix",H.normalMatrix),ut.setValue(R,"modelMatrix",H.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){let Bt=tt.uniformsGroups;for(let Vt=0,qt=Bt.length;Vt<qt;Vt++){let Kt=Bt[Vt];ee.update(Kt,Un),ee.bind(Kt,Un)}}return Un}function ua(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Zc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,W,Q){let tt=lt.get(P);tt.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),lt.get(P.texture).__webglTexture=W,lt.get(P.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:Q,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let Q=lt.get(P);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0};let jh=R.createFramebuffer();this.setRenderTarget=function(P,W=0,Q=0){C=P,T=W,w=Q;let tt=!0,H=null,yt=!1,At=!1;if(P){let Dt=lt.get(P);if(Dt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(R.FRAMEBUFFER,null),tt=!1;else if(Dt.__webglFramebuffer===void 0)xt.setupRenderTarget(P);else if(Dt.__hasExternalTextures)xt.rebindTextures(P,lt.get(P.texture).__webglTexture,lt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Gt=P.depthTexture;if(Dt.__boundDepthTexture!==Gt){if(Gt!==null&&lt.has(Gt)&&(P.width!==Gt.image.width||P.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(P)}}let Zt=P.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(At=!0);let te=lt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(te[W])?H=te[W][Q]:H=te[W],yt=!0):P.samples>0&&xt.useMultisampledRTT(P)===!1?H=lt.get(P).__webglMultisampledFramebuffer:Array.isArray(te)?H=te[Q]:H=te,A.copy(P.viewport),I.copy(P.scissor),D=P.scissorTest}else A.copy(X).multiplyScalar(F).floor(),I.copy($).multiplyScalar(F).floor(),D=rt;if(Q!==0&&(H=jh),j.bindFramebuffer(R.FRAMEBUFFER,H)&&tt&&j.drawBuffers(P,H),j.viewport(A),j.scissor(I),j.setScissorTest(D),yt){let Dt=lt.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+W,Dt.__webglTexture,Q)}else if(At){let Dt=W;for(let Zt=0;Zt<P.textures.length;Zt++){let te=lt.get(P.textures[Zt]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Zt,te.__webglTexture,Q,Dt)}}else if(P!==null&&Q!==0){let Dt=lt.get(P.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Dt.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(P,W,Q,tt,H,yt,At,Ot=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){j.bindFramebuffer(R.FRAMEBUFFER,Dt);try{let Zt=P.textures[Ot],te=Zt.format,Gt=Zt.type;if(!J.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-tt&&Q>=0&&Q<=P.height-H&&(P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot),R.readPixels(W,Q,tt,H,kt.convert(te),kt.convert(Gt),yt))}finally{let Zt=C!==null?lt.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(P,W,Q,tt,H,yt,At,Ot=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=lt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt)if(W>=0&&W<=P.width-tt&&Q>=0&&Q<=P.height-H){j.bindFramebuffer(R.FRAMEBUFFER,Dt);let Zt=P.textures[Ot],te=Zt.format,Gt=Zt.type;if(!J.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,de),R.bufferData(R.PIXEL_PACK_BUFFER,yt.byteLength,R.STREAM_READ),P.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ot),R.readPixels(W,Q,tt,H,kt.convert(te),kt.convert(Gt),0);let Ae=C!==null?lt.get(C).__webglFramebuffer:null;j.bindFramebuffer(R.FRAMEBUFFER,Ae);let Ve=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await s0(R,Ve,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,de),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,yt),R.deleteBuffer(de),R.deleteSync(Ve),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,Q=0){let tt=Math.pow(2,-Q),H=Math.floor(P.image.width*tt),yt=Math.floor(P.image.height*tt),At=W!==null?W.x:0,Ot=W!==null?W.y:0;xt.setTexture2D(P,0),R.copyTexSubImage2D(R.TEXTURE_2D,Q,0,0,At,Ot,H,yt),j.unbindTexture()};let tf=R.createFramebuffer(),ef=R.createFramebuffer();this.copyTextureToTexture=function(P,W,Q=null,tt=null,H=0,yt=null){yt===null&&(H!==0?(vo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=H,H=0):yt=0);let At,Ot,Dt,Zt,te,Gt,de,Ae,Ve,Ie=P.isCompressedTexture?P.mipmaps[yt]:P.image;if(Q!==null)At=Q.max.x-Q.min.x,Ot=Q.max.y-Q.min.y,Dt=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,te=Q.min.y,Gt=Q.isBox3?Q.min.z:0;else{let Rt=Math.pow(2,-H);At=Math.floor(Ie.width*Rt),Ot=Math.floor(Ie.height*Rt),P.isDataArrayTexture?Dt=Ie.depth:P.isData3DTexture?Dt=Math.floor(Ie.depth*Rt):Dt=1,Zt=0,te=0,Gt=0}tt!==null?(de=tt.x,Ae=tt.y,Ve=tt.z):(de=0,Ae=0,Ve=0);let Ee=kt.convert(W.format),Xt=kt.convert(W.type),Ge;W.isData3DTexture?(xt.setTexture3D(W,0),Ge=R.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(xt.setTexture2DArray(W,0),Ge=R.TEXTURE_2D_ARRAY):(xt.setTexture2D(W,0),Ge=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,W.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,W.unpackAlignment);let xe=R.getParameter(R.UNPACK_ROW_LENGTH),Un=R.getParameter(R.UNPACK_IMAGE_HEIGHT),As=R.getParameter(R.UNPACK_SKIP_PIXELS),Nn=R.getParameter(R.UNPACK_SKIP_ROWS),ot=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ie.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ie.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zt),R.pixelStorei(R.UNPACK_SKIP_ROWS,te),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Gt);let ut=P.isDataArrayTexture||P.isData3DTexture,Nt=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Rt=lt.get(P),Bt=lt.get(W),Vt=lt.get(Rt.__renderTarget),qt=lt.get(Bt.__renderTarget);j.bindFramebuffer(R.READ_FRAMEBUFFER,Vt.__webglFramebuffer),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let Kt=0;Kt<Dt;Kt++)ut&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(P).__webglTexture,H,Gt+Kt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,lt.get(W).__webglTexture,yt,Ve+Kt)),R.blitFramebuffer(Zt,te,At,Ot,de,Ae,At,Ot,R.DEPTH_BUFFER_BIT,R.NEAREST);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(H!==0||P.isRenderTargetTexture||lt.has(P)){let Rt=lt.get(P),Bt=lt.get(W);j.bindFramebuffer(R.READ_FRAMEBUFFER,tf),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,ef);for(let Vt=0;Vt<Dt;Vt++)ut?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Rt.__webglTexture,H,Gt+Vt):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Rt.__webglTexture,H),Nt?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Bt.__webglTexture,yt,Ve+Vt):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Bt.__webglTexture,yt),H!==0?R.blitFramebuffer(Zt,te,At,Ot,de,Ae,At,Ot,R.COLOR_BUFFER_BIT,R.NEAREST):Nt?R.copyTexSubImage3D(Ge,yt,de,Ae,Ve+Vt,Zt,te,At,Ot):R.copyTexSubImage2D(Ge,yt,de,Ae,Zt,te,At,Ot);j.bindFramebuffer(R.READ_FRAMEBUFFER,null),j.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Nt?P.isDataTexture||P.isData3DTexture?R.texSubImage3D(Ge,yt,de,Ae,Ve,At,Ot,Dt,Ee,Xt,Ie.data):W.isCompressedArrayTexture?R.compressedTexSubImage3D(Ge,yt,de,Ae,Ve,At,Ot,Dt,Ee,Ie.data):R.texSubImage3D(Ge,yt,de,Ae,Ve,At,Ot,Dt,Ee,Xt,Ie):P.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,yt,de,Ae,At,Ot,Ee,Xt,Ie.data):P.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,yt,de,Ae,Ie.width,Ie.height,Ee,Ie.data):R.texSubImage2D(R.TEXTURE_2D,yt,de,Ae,At,Ot,Ee,Xt,Ie);R.pixelStorei(R.UNPACK_ROW_LENGTH,xe),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Un),R.pixelStorei(R.UNPACK_SKIP_PIXELS,As),R.pixelStorei(R.UNPACK_SKIP_ROWS,Nn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ot),yt===0&&W.generateMipmaps&&R.generateMipmap(Ge),j.unbindTexture()},this.initRenderTarget=function(P){lt.get(P).__webglFramebuffer===void 0&&xt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?xt.setTextureCube(P,0):P.isData3DTexture?xt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?xt.setTexture2DArray(P,0):xt.setTexture2D(P,0),j.unbindTexture()},this.resetState=function(){T=0,w=0,C=null,j.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var V0={hard:[],bottle:[]},nS="#guests,#audio,#order-badge,#free-goal,#order-hud,#seek,#recenter,#turn-bar,#hand-text,#put-down,#tool-shower,#tool-jet,#tool-foam";function Ld(i,t,e){return Math.hypot(Math.max(0,e.l-i,i-e.r),Math.max(0,e.t-t,t-e.b))}function Ud(i,t,e,n,s,r=0){let o=0,a=1,c=e-i,l=n-t;if(Math.abs(c)<1e-6){if(i<s.l-r||i>s.r+r)return!1}else{let u=(s.l-r-i)/c,h=(s.r+r-i)/c;if(o=Math.max(o,Math.min(u,h)),a=Math.min(a,Math.max(u,h)),a<o)return!1}if(Math.abs(l)<1e-6){if(t<s.t-r||t>s.b+r)return!1}else{let u=(s.t-r-t)/l,h=(s.b+r-t)/l;if(o=Math.max(o,Math.min(u,h)),a=Math.min(a,Math.max(u,h)),a<o)return!1}return!0}function eh(i,t,e,n){return i.r>=t-n&&i.l<=t+n&&i.b>=e-n&&i.t<=e+n}function G0(i,t,e){return!i||i.hard.length===0&&i.bottle.length===0?V0:{hard:i.hard.filter(n=>eh(n,t,e,155)),bottle:i.bottle.filter(n=>eh(n,t,e,155))}}function H0(i,t,e,n,s,r){let o=0;for(let a of r.hard){let c=s+10;if(eh(a,i,t,c)){let l=Ld(i,t,a);l<s+4&&(o+=8+6*(1-l/(s+4))),l<c&&(o+=1.25*((c-l)/c)**2)}Ud(i,t,e,n,a,1)&&(o+=.42)}for(let a of r.bottle)if(eh(a,i,t,s+4)){let c=Ld(i,t,a);c<s+4&&(o+=1.2*(1-c/(s+4)))}return o}function W0(i,t){let[e,n]=t.head,[s,r]=t.grip;if(Ld(e,n,i)<=t.radius+1||Ud(s,r,e,n,i,t.handRadius))return!0;let o=t.stream;for(let a=1;a<o.length;a++)if(Ud(o[a-1][0],o[a-1][1],o[a][0],o[a][1],i,3))return!0;return!1}function iS(i,t){return i.l<t.r+6&&i.r>t.l-6&&i.t<t.b+6&&i.b>t.t-6}function sS(i,t,e,n,s,r){let o=Math.max(8,e.l),a=Math.max(8,e.t),c=e.r+6,l=e.b+6,u=[r,[o,a],[o,l],[c,l],[c,a],[c,a+28],[o,Math.max(8,l+31)],[i*.5-25,8],[i-50-8,8],[8,t-24-8],[i-50-8,t-24-8],[i*.5-25,t*.5-12]];for(let h of u){if(!h)continue;let f=Math.round(Math.max(6,Math.min(i-50-6,h[0]))),d=Math.round(Math.max(6,Math.min(t-24-6,h[1]))),g={l:f,t:d,r:f+50,b:d+24};if(!n.some(x=>iS(g,x))&&!W0(g,s))return[f,d]}return null}function rS(i,t,e){return i.bottle.some(n=>W0(n,t))&&i.anchor?sS(i.width,i.height,i.anchor,i.hard,t,e):null}function X0(i){let t=i.querySelector(".track"),e=i.querySelector("#grip-score-compact"),n=[...i.querySelectorAll(nS)],s=[...t.querySelectorAll(".glass,.cork,.shine")],r=V0,o=!0,a=null,c="",l=()=>o=!0;if(typeof ResizeObserver=="function"){let d=new ResizeObserver(l);for(let g of[i,t,...n])d.observe(g)}if(typeof MutationObserver=="function"){let d=new MutationObserver(l);for(let g of n)d.observe(g,{attributes:!0,attributeFilter:["hidden"]})}function u(d){if(!o&&r.width===d.width&&r.height===d.height&&r.left===d.left&&r.top===d.top)return r;function g(x){let m=x.getBoundingClientRect();return!m.width||!m.height||!x.getClientRects().length||getComputedStyle(x).visibility==="hidden"?null:{l:m.left-d.left,t:m.top-d.top,r:m.right-d.left,b:m.bottom-d.top}}return r={width:d.width,height:d.height,left:d.left,top:d.top,hard:n.map(g).filter(Boolean),bottle:s.map(g).filter(Boolean),anchor:g(t)},o=!1,r}function h(){a&&(a=null,t.removeAttribute("data-grip-clear"),e.hidden=!0)}function f(d,g,x){let m=rS(d,g,a);if(!m){h();return}(!a||a[0]!==m[0]||a[1]!==m[1])&&(e.style.transform="translate("+m[0]+"px,"+m[1]+"px)",a=m);let p=Math.max(0,x)+"%";c!==p&&(e.textContent=p,c=p),e.hidden&&(t.setAttribute("data-grip-clear",""),e.hidden=!1)}return{read:u,clear:h,show:f,invalidate:l,get compact(){return a}}}var ih=Math.PI*2,oS=Array.from({length:32},(i,t)=>t*ih/32),hs=(i,t,e)=>Math.max(t,Math.min(e,i)),q0=(i,t)=>{let e=(i-t)%ih;return e>Math.PI?e-ih:e<-Math.PI?e+ih:e},nh=i=>{let t=hs(i,0,1);return t*t*(3-2*t)};function Y0(i,t,e,n,s,r,o,a){let c=0,l=1/0;if(Math.abs(e)<1e-7){if(i<o||i>s-o)return!1}else{let u=(o-i)/e,h=(s-o-i)/e;c=Math.max(c,Math.min(u,h)),l=Math.min(l,Math.max(u,h))}if(Math.abs(n)<1e-7){if(t<o||t>r-o)return!1}else{let u=(o-t)/n,h=(r-o-t)/n;c=Math.max(c,Math.min(u,h)),l=Math.min(l,Math.max(u,h))}return a.lo=c,a.hi=l,l>=c}function Z0(){return{x:0,y:0,headX:0,headY:0,aimX:0,aimY:0,angle:0,hand:1,radius:12,age:0,reach:0,touch:!0,ready:!1,headRange:{},aimRange:{}}}function J0(i,t,e,n,s){i.x=t,i.y=e,i.hand=t<=n/2?1:-1,i.age=0,i.reach=0,i.ready=!1,i.touch=s}function $0(i,t,e,n,s,r,o){if(n<80||s<80||t<0||e<0||t>n||e>s)return!1;i.age+=Math.max(0,r);let a=Math.min(n,s),c=hs(a*.041,12,18),l=c+5,u=(i.touch?23:8)+c+4,h=hs(a*.147,51,68),f=u+(h-u)*(1-Math.exp(-20*i.age)),d=i.ready&&i.reach>f+6?Math.max(f,i.reach-r*132):f,g=hs(a*.116,34,54),x=Math.min(a*.46,h+g+l+15),m=.43*i.hand+1.75*(nh((x-t)/x)-nh((x-n+t)/x)),p=-.95+2.03*nh((x-e)/x)-1.5*nh((x-s+e)/x),v=Math.atan2(p,m),_=i.headRange,y=i.aimRange,b=G0(o,t,e),T=b.hard.length>0||b.bottle.length>0,w=-1/0,C=v,S=0,M=0;function A(z,B=!1){let V=Math.cos(z),F=Math.sin(z);if(!Y0(t,e,V,F,n,s,l,_)||_.hi<u||!Y0(t,e,V,F,n,s,8,y))return-1/0;let G=Math.max(_.lo,u),O=Math.min(_.hi,y.hi-14);if(G>O)return-1/0;let X=hs(d,G,O),$=hs(X+g,Math.max(X+14,y.lo),y.hi);function rt(Y,st){let Mt=T?H0(t+V*Y,e+F*Y,t+V*st,e+F*st,c,b):0,It=.6*Math.abs(d-Y)/f+Math.max(0,Y-d)*.046;return[1.7*Math.min(1,(st-Y)/g)-Mt-It,Mt]}let[at,ft]=rt(X,$);if(ft>=7)for(let Y=X+12;Y<=Math.min(O,d+80,a*.48);Y+=12){let st=hs(Y+g,Math.max(Y+14,y.lo),y.hi),[Mt]=rt(Y,st);Mt>at&&(at=Mt,X=Y,$=st)}return B&&(M=X,S=$),at+3.8*Math.cos(z-v)+(i.ready?2.1*Math.cos(z-i.angle):0)}function I(z){let B=A(z);B>w&&(w=B,C=z)}I(v),i.ready&&(I(i.angle),I(i.angle+q0(v,i.angle)*.44));for(let z of oS)I(z);if(!Number.isFinite(w))return!1;if(i.ready){let z=q0(C,i.angle),B=hs(r*11,.06,.6),V=i.angle+hs(z,-B,B);if(Number.isFinite(A(V)))C=V;else for(let F=1;F<=7;F++){let G=i.angle+z*F/7;if(Number.isFinite(A(G))){C=G;break}}}A(C,!0),i.angle=C,i.x=t,i.y=e,i.radius=c,i.reach=M,i.ready=!0;let D=Math.cos(C),N=Math.sin(C);return i.headX=t+D*M,i.headY=e+N*M,i.aimX=t+D*S,i.aimY=e+N*S,!0}var K0=i=>Math.max(0,Math.min(1,i)),qs=(i,t,e)=>{let n=K0((i-t)/(e-t));return n*n*(3-2*n)},gn=(i,t,e,n,s,r,o,a,c)=>1-qs(((i-n)/o)**2+((t-s)/a)**2+((e-r)/c)**2,.34,1),hc=(i,t,e,n,s,r)=>1-qs(((i-e)/s)**2+((t-n)/r)**2,.28,1),aS=(i,t,e)=>Math.max(gn(i,t,e,.45,1.23,.37,.3,.44,.39),.67*gn(i,t,e,.46,.99,.34,.28,.34,.38)),cS=(i,t,e)=>{let n=.02+.16*i+.08*Math.sin(4.2*t+1.3*i);return(1-qs(Math.abs(e-n),.09,.245))*qs(t,-.78,-.42)},lS=(i,t,e)=>Math.max(gn(i,t,e,.51,-.62,.56,.34,.35,.4),gn(i,t,e,-.51,-.65,.45,.34,.34,.38),gn(i,t,e,.47,-.58,-.63,.35,.39,.53),gn(i,t,e,-.52,-.6,-.7,.36,.39,.48)),uS=(i,t,e,n)=>n===3?Math.max(gn(i,t,e,.6,.2,.31,.43,.52,.45),.74*gn(i,t,e,.3,.63,.22,.54,.42,.46)):.85*hc(i,t,.42,.1,.27,.42)*(1-.45*qs(e,1.05,1.22)),hS=(i,t,e)=>Math.max(gn(i,t,e,.27,.02,-1.05,.49,.51,.62),.76*gn(i,t,e,-.41,-.18,-.87,.33,.38,.42),.68*gn(i,t,e,.25,-.18,-1.34,.32,.34,.52)),fS=(i,t,e,n)=>{if(n===0)return .9*hc(i,t,-.46,.13,.3,.46)*(1-.45*qs(e,1.07,1.23));let s=-.21+.25*t+.07*Math.sin(5*t);return i<0?gn(i,t,e,-.72,.37,s,.34,.55,.22):Math.max(gn(i,t,e,.7,.49,.37,.36,.27,.22),.83*gn(i,t,e,.68,-.02,-.21,.35,.34,.21))},dS=(i,t,e,n)=>n===0?Math.max(hc(i,t,.44,.23,.3,.44),.77*hc(i,t,-.46,.1,.28,.37))*(1-.54*qs(e,1.02,1.28)):Math.max(gn(i,t,e,-.47,.14,-.84,.42,.48,.5),.78*gn(i,t,e,.42,-.11,-.95,.4,.41,.53)),pS=(i,t,e,n)=>n===0?.91*hc(i,t,.6,.14,.31,.38)*(1-.46*qs(e,1.06,1.27)):n===2?gn(i,t,e,-.61,-.51,.37,.4,.42,.44):n===3?gn(i,t,e,-.66,.43,.05,.44,.44,.48):.9*gn(i,t,e,.44,.06,-.96,.49,.52,.54);function Xs(i,t,e,n,s,r,o=[]){return{name:i,guest:t,parts:e,density:n,pattern:s,finishText:r,goals:o,seconds:null,task:"",water:0,foam:0}}var sh=(i,t,e)=>({tool:i,part:t,text:e}),Q0=[Xs("\u5154\u8033\u4E0A\u7684\u6CE5\u70B9","rabbit",[1],.67,"earTips","\u6D17\u51C0\u4E24\u8033"),Xs("\u5C0F\u6EE1\u7684\u73AF\u8170\u6CE5\u5E26","pig",[2,3],.67,"belt","\u8F6C\u8EAB\u51B2\u51C0\u6CE5\u5E26"),Xs("\u6C34\u8C5A\u7684\u6CE5\u811A\u5370","capybara",[2,4],.68,"boots","\u6D17\u51C0\u811A\u5370"),Xs("\u767D\u6CE1\u56F4\u5DFE","lamb",[0,3],.7,"wool","\u6D17\u51C0\u56F4\u5DFE\u6CE5",[sh("foam",3,"\u80CC\u4E0A\u6253\u6CE1\u518D\u51B2")]),Xs("\u5C3E\u5DF4\u4E0A\u7684\u6CE5\u5370","panda",[4],.71,"rumpSeal","\u6D17\u51C0\u5C3E\u90E8\u6CE5\u5370",[sh("jet",4,"\u7528\u9AD8\u538B\u51B2\u5C3E\u90E8")]),Xs("\u96E8\u540E\u7684\u6CE5\u6C34\u75D5","bear",[0,3],.67,"rivulets","\u51B2\u51C0\u4E24\u4FA7\u6CE5\u75D5"),Xs("\u6CE1\u6CE1\u4E0E\u5C3E\u5370","ginger",[0,4],.69,"relay","\u6D17\u51C0\u8138\u548C\u5C3E\u90E8",[sh("foam",0,"\u8138\u4E0A\u6253\u6CE1\u518D\u51B2"),sh("jet",4,"\u7528\u9AD8\u538B\u51B2\u5C3E\u90E8")]),Xs("\u829D\u9EBB\u56E2\u7684\u56DB\u5904\u6CE5","dumpling",[0,2,3,4],.69,"islands","\u627E\u9F50\u56DB\u5904\u6CE5\u5370")];function Nd(i,t,e,n,s,r){if(!i)return t;if(i.parts&&!i.parts.includes(r))return 0;if(!i.pattern)return Math.max(0,t-(1-i.density)*.42)*i.density;let o=Math.abs(e),a=0;switch(i.pattern){case"earTips":a=aS(o,n,s);break;case"belt":a=cS(e,n,s);break;case"boots":a=lS(e,n,s);break;case"wool":a=uS(o,n,s,r);break;case"rumpSeal":a=hS(e,n,s);break;case"rivulets":a=fS(e,n,s,r);break;case"relay":a=dS(e,n,s,r);break;case"islands":a=pS(e,n,s,r);break}let c=(r===0?.53:.74)+(r===0?.47:.26)*t,l=1+.065*Math.sin(19*e+13*n-16*s)+.032*Math.cos(24*s-13*n);return K0(a*i.density*c*l)}function Fd(i,t,e,n){if(!i?.goals?.length||e!=="shower"&&e!=="jet")return 1;for(let s of i.goals)if(s.part===t){if(s.tool==="foam")return n?1:.58;if(s.tool==="jet")return e==="jet"?1:.62}return 1}var mS=[["\u521D\u89C1\u5C0F\u6EE1","pig",[0],.44,100],["\u5154\u8033\u6CBE\u6CE5","rabbit",[1,0],.46,115],["\u829D\u9EBB\u70B9\u70B9","dumpling",[0,3],.48,130],["\u5C0F\u722A\u6E29\u6CC9","bear",[2,0],.5,150],["\u521D\u8BD5\u5976\u6CE1","lamb",[0,3],.5,150,"foam"],["\u59DC\u7CD6\u6C34\u82B1","ginger",[0,4],.58,160,"jet"],["\u6E05\u6CC9\u5C0F\u6876","capybara",[0,3,4],.62,170,"",65],["\u7F8A\u6BDB\u6413\u6413","lamb",[1,2,3],.65,175,"foam",0,22],["\u73AF\u5C3E\u843D\u53F6","panda",[0,3,4],.68,180],["\u80CC\u80CC\u51B2\u6D6A","pig",[2,3,4],.71,185,"jet",75],["\u67DA\u9999\u6CE1\u6D74","rabbit",null,.74,190,"foam",0,24],["\u6574\u8EAB\u7115\u65B0","bear",null,.78,195],["\u8349\u8393\u8033\u5C16","ginger",[0,1,3],.78,195,"foam",0,24],["\u677E\u6797\u6C34\u82B1","panda",null,.78,195,"",80],["\u829D\u9EBB\u6162\u6D17","dumpling",[2,3,4],.78,195,"jet"],["\u5348\u7761\u6C34\u8C5A","capybara",null,.78,195,"foam"],["\u767D\u4E91\u6BDB\u8863","lamb",[1,2,3],.78,195,"",80],["\u6842\u82B1\u6CE1\u6CE1","pig",null,.78,195,"foam",0,24],["\u73AF\u5C3E\u6F02\u6F02","panda",[0,2,4],.78,195,"jet",80],["\u6C64\u5C4B\u56E2\u5706","dumpling",null,.78,195,"foam"]],j0=mS.map(([i,t,e,n,s,r="",o=0,a=0],c)=>({id:c+1,name:i,guest:t,parts:e,density:n,seconds:s,task:r,water:o,foam:a})),gi=[...j0,...Q0.map((i,t)=>({...i,id:j0.length+t+1}))],Pr=gi.length,tg="bath-beta28-orders-v1",on=i=>document.getElementById(i),gS=i=>Math.floor(Math.ceil(i)/60)+":"+String(Math.ceil(i)%60).padStart(2,"0");function eg({start:i,free:t,onFail:e,onMenu:n}){let s={},r=0,o="free",a=0,c=0,l=0,u=0,h=!1,f=0,d=0,g=null,x=document.hidden;try{let B=JSON.parse(localStorage.getItem(tg)||"{}");for(let V of gi)Number.isFinite(B?.[V.id])&&B[V.id]>0&&(s[V.id]=B[V.id])}catch{}let m=()=>gi.find(B=>!s[B.id])?.id||Pr,p=()=>gi[r].goals?.[f];function v(){let B=gi[r];return h?"":p()?.text||(B.task==="foam"?"\u5148\u6253\u6CE1\uFF0C\u518D\u7528\u6C34\u51B2\u5F00":B.task==="jet"?"\u7528\u9AD8\u538B\u6C34\u67F1\u51B2\u6CE5":"")}let _=on("order-map"),y=on("orders"),b=on("order-badge"),T=on("order-hud"),w=on("order-loss");function C(){let B=gi[r];T.hidden=o==="free",on("free-goal").hidden=o!=="free",b.textContent=o==="free"?"\u95EF\u5173\u6311\u6218 \u203A":"\u5207\u6362\u6A21\u5F0F / \u9009\u5173",w.hidden=o!=="lost",on("order-name").textContent="\u7B2C "+B.id+" \u5173 \xB7 "+B.name;let V=B.seconds===null;on("order-clock").hidden=V,on("order-clock").textContent=V?"":gS(Math.max(0,a)),on("order-goal").dataset.taskDone=String(h),on("order-goal").textContent=V?v()||B.finishText:(v()||"\u6D17\u51C0"+(B.parts?B.parts.map(F=>["\u8138","\u8033\u6735","\u809A\u5B50","\u80CC","\u5C3E\u90E8"][F]).join("\u3001"):"\u5168\u8EAB"))+" \xB7 \u8FBE\u5230 100%";for(let[F,G,O]of[["water",l,B.water],["foam",u,B.foam]]){let X=on("supply-"+F);X.hidden=!O,O&&(X.querySelector("meter").value=Math.max(0,G/O),X.querySelector("b").textContent=Math.ceil(Math.max(0,G)))}}function S(B){if(B&&o==="loading"||(B!==!y.hidden&&(B&&(I(performance.now(),null),n()),d=performance.now(),g=null),y.hidden=!B,b.setAttribute("aria-expanded",String(B)),!B))return;_.replaceChildren();for(let G of gi){let O=document.createElement("button");O.type="button",O.dataset.level=G.id,O.disabled=G.id>m(),O.textContent=G.id,O.setAttribute("aria-label",G.id+" "+G.name+(s[G.id]?" \u6700\u4F73 "+s[G.id]+"\u79D2":"")),s[G.id]&&(O.className="stamped"),G.id===m()&&O.classList.add("current"),O.onclick=()=>o==="playing"&&G.id===r+1?S(!1):M(G.id),_.append(O)}let V=Object.keys(s).length;on("order-record").textContent="\u5DF2\u901A\u5173 "+V+" / "+Pr;let F=on("play-order");F.textContent=o==="playing"?"\u7EE7\u7EED\u7B2C "+(r+1)+" \u5173":V===Pr?"\u91CD\u73A9\u7B2C "+Pr+" \u5173":(V?"\u7EE7\u7EED":"\u5F00\u59CB")+"\u7B2C "+m()+" \u5173",F.onclick=o==="playing"?()=>S(!1):()=>M(m()),on("orders-free").textContent=o==="free"?"\u7EE7\u7EED\u81EA\u7531\u6D17\u6FA1":"\u8FD4\u56DE\u81EA\u7531\u6D17\u6FA1"}async function M(B){if(!Number.isInteger(B)||B<1||B>m()||o==="loading")return;r=B-1;let V=gi[r];o="loading",S(!1),w.hidden=!0,a=V.seconds,c=0,l=V.water,u=V.foam,f=0,h=!V.task&&!V.goals?.length,g=null,C(),await i(V),o="playing",d=performance.now(),C()}function A(){if(o!=="loading"){if(o==="free"){S(!1);return}o="free",g=null,S(!1),C(),t()}}function I(B,V){if(o!=="playing"||x||!y.hidden)return;let F=Math.max(0,(B-d)/1e3);d=B,c+=F;let G=gi[r];G.seconds!==null&&(a-=F),g==="foam"&&G.foam&&(u-=F),(g==="jet"||g==="shower")&&G.water&&(l-=F*(g==="jet"?1.5:1)),g=V;let O=G.seconds!==null&&a<=0;O||G.water&&l<=0||G.foam&&u<=0?(o="lost",g=null,on("loss-name").textContent=O?"\u65F6\u95F4\u5230\u4E86":G.water&&l<=0?"\u6C34\u7528\u5B8C\u4E86":"\u6CE1\u6CE1\u7528\u5B8C\u4E86",e(),C()):Math.floor((B-F*1e3)/200)!==Math.floor(B/200)&&C()}function D(){if(o!=="playing"||!h)return;o="won",g=null;let B=gi[r],V=Math.max(1,Math.ceil(B.seconds===null?c:B.seconds-a));s[B.id]=Math.min(s[B.id]||1/0,V);try{localStorage.setItem(tg,JSON.stringify(s))}catch{}return C(),on("order-goal").textContent="\u7528\u65F6 "+V+" \u79D2 \xB7 \u6700\u4F73 "+s[B.id]+" \u79D2","\u7528\u65F6 "+V+" \u79D2 \xB7 \u6700\u4F73 "+s[B.id]+" \u79D2"}b.onclick=()=>S(y.hidden),on("orders-close").onclick=()=>S(!1),on("orders-free").onclick=A,on("order-retry").onclick=()=>M(r+1),on("loss-free").onclick=A;function N(){x||(I(performance.now(),null),x=!0,g=null)}function z(){!x||document.hidden||(x=!1,d=performance.now(),g=null)}return document.addEventListener("freeze",N),document.addEventListener("resume",z),window.addEventListener("pagehide",N),window.addEventListener("pageshow",z),window.addEventListener("blur",N),window.addEventListener("focus",z),document.addEventListener("visibilitychange",()=>document.hidden?N():z()),{step:I,complete:D,menu:S,leave:A,retry:()=>M(r+1),next:()=>r<Pr-1?M(r+2):S(!0),get level(){return o==="free"?null:gi[r]},get failed(){return x&&o==="playing"||!y.hidden||o==="lost"||o==="loading"},get ready(){return h},get goalHint(){return v()},mark(B,V){if(o!=="playing"||h)return;let F=gi[r],G=p();if(G){if(B!==G.tool||V!==G.part)return;f++,h=f===F.goals.length,C()}else B===F.task&&(h=!0,C())},freeze(){o==="playing"&&h&&(g=null,o="settling")},award(){return o==="settling"&&(o="playing"),D()}}}var ng=Math.pow(2,-24),rh=Symbol("SKIP_GENERATION");function xS(i){return i.index?i.index.count:i.attributes.position.count}function Zn(i){return xS(i)/3}function yS(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function ig(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=yS(e,n);i.setIndex(new Ce(s,1));for(let r=0;r<e;r++)s[r]=r}}function Bd(i,t){let e=Zn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Od(i,t){if(!i.groups||!i.groups.length)return Bd(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function sg(i,t){let e=Zn(i),n=Od(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function oh(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let _=i[p+0],y=i[p+1],b=_-y,T=_+y;b<r&&(r=b),T>c&&(c=T),_<h&&(h=_),_>g&&(g=_);let w=i[p+2],C=i[p+3],S=w-C,M=w+C;S<o&&(o=S),M>l&&(l=M),w<f&&(f=w),w>x&&(x=w);let A=i[p+4],I=i[p+5],D=A-I,N=A+I;D<a&&(a=D),N>u&&(u=N),A<d&&(d=A),A>m&&(m=A)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=g,s[4]=x,s[5]=m}function rg(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Zn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,x=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let _=0;_<3;_++){let y,b,T;a?(y=s[f[_]](m),b=s[f[_]](p),T=s[f[_]](v)):(y=l[m+_],b=l[p+_],T=l[v+_]);let w=y;b<w&&(w=b),T<w&&(w=T);let C=y;b>C&&(C=b),T>C&&(C=T);let S=(C-w)/2,M=_*2;c[x+M+0]=w+S,c[x+M+1]=S+(Math.abs(w)+S)*ng}}return c}function Fe(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function zd(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function kd(i,t){t.set(i)}function Vd(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function fc(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function Go(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var fs=32,vS=(i,t)=>i.candidate-t.candidate,Ys=new Array(fs).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),ah=new Float32Array(6);function cg(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=zd(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=zd(i),o!==-1&&(a=MS(e,n,s,o));else if(r===2){let c=Go(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/fs;if(s<fs/4){let p=[...Ys];p.length=s;let v=0;for(let y=u;y<h;y+=6,v++){let b=p[v];b.candidate=e[y+2*f],b.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:C}=b;for(let S=0;S<3;S++)C[S]=1/0,C[S+3]=-1/0,w[S]=1/0,w[S+3]=-1/0,T[S]=1/0,T[S+3]=-1/0;fc(y,e,T)}p.sort(vS);let _=s;for(let y=0;y<_;y++){let b=p[y];for(;y+1<_&&p[y+1].candidate===b.candidate;)p.splice(y+1,1),_--}for(let y=u;y<h;y+=6){let b=e[y+2*f];for(let T=0;T<_;T++){let w=p[T];b>=w.candidate?fc(y,e,w.rightCacheBounds):(fc(y,e,w.leftCacheBounds),w.count++)}}for(let y=0;y<_;y++){let b=p[y],T=b.count,w=s-b.count,C=b.leftCacheBounds,S=b.rightCacheBounds,M=0;T!==0&&(M=Go(C)/c);let A=0;w!==0&&(A=Go(S)/c);let I=1+1.25*(M*T+A*w);I<l&&(o=f,l=I,a=b.candidate)}}else{for(let _=0;_<fs;_++){let y=Ys[_];y.count=0,y.candidate=d+m+_*m;let b=y.bounds;for(let T=0;T<3;T++)b[T]=1/0,b[T+3]=-1/0}for(let _=u;_<h;_+=6){let T=~~((e[_+2*f]-d)/m);T>=fs&&(T=fs-1);let w=Ys[T];w.count++,fc(_,e,w.bounds)}let p=Ys[fs-1];kd(p.bounds,p.rightCacheBounds);for(let _=fs-2;_>=0;_--){let y=Ys[_],b=Ys[_+1];Vd(y.bounds,b.rightCacheBounds,y.rightCacheBounds)}let v=0;for(let _=0;_<fs-1;_++){let y=Ys[_],b=y.count,T=y.bounds,C=Ys[_+1].rightCacheBounds;b!==0&&(v===0?kd(T,ah):Vd(T,ah,ah)),v+=b;let S=0,M=0;v!==0&&(S=Go(ah)/c);let A=s-v;A!==0&&(M=Go(C)/c);let I=1+1.25*(S*v+M*A);I<l&&(o=f,l=I,a=y.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function MS(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var Ho=class{constructor(){this.boundingData=new Float32Array(6)}};function lg(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function ug(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function $e(i,t){return t[i+15]===65535}function an(i,t){return t[i+6]}function hn(i,t){return t[i+14]}function vn(i){return i+8}function Mn(i,t){return t[i+6]}function ch(i,t){return t[i+7]}var hg,dc,lh,fg,bS=Math.pow(2,32);function uh(i){return"count"in i?1:1+uh(i.left)+uh(i.right)}function dg(i,t,e){return hg=new Float32Array(e),dc=new Uint32Array(e),lh=new Uint16Array(e),fg=new Uint8Array(e),Gd(i,t)}function Gd(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)hg[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;fg.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;$e(l,lh)||(dc[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return dc[e+6]=o,lh[n+14]=a,lh[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=Gd(i+32,o),l/4>bS)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return dc[e+6]=l/4,l=Gd(l,a),dc[e+7]=c,l}}function SS(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function TS(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,g=u?ug:lg,x=Zn(f),m=new Float32Array(6),p=!1,v=new Ho;return oh(t,e,n,v.boundingData,m),y(v,e,n,m),v;function _(b){l&&l(b/x)}function y(b,T,w,C=null,S=0){if(!p&&S>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||S>=r)return _(T+w),b.offset=T,b.count=w,b;let M=cg(b.boundingData,C,t,T,w,c);if(M.axis===-1)return _(T+w),b.offset=T,b.count=w,b;let A=g(h,d,t,T,w,M);if(A===T||A===T+w)_(T+w),b.offset=T,b.count=w;else{b.splitAxis=M.axis;let I=new Ho,D=T,N=A-T;b.left=I,oh(t,D,N,I.boundingData,m),y(I,D,N,m,S+1);let z=new Ho,B=A,V=w-N;b.right=z,oh(t,B,V,z.boundingData,m),y(z,B,V,m,S+1)}return b}}function pg(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=SS(e,t.useSharedArrayBuffer),sg(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||ig(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=Bd(e,t.range),r=rg(e,null,s[0].offset,s[0].count),o=t.indirect?s:Od(e,t.range);i._roots=o.map(a=>{let c=TS(i,r,a.offset,a.count,t),l=uh(c),u=new n(32*l);return dg(0,c,u),u})}var Jn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};Jn.prototype.setFromBox=(function(){let i=new L;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var HE=(function(){let i=new Jn;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var wS=(function(){let i=new L,t=new L,e=new L;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),g=e.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-g*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),mc=(function(){let i=new mt,t=new L,e=new L;return function(s,r,o,a){wS(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),mg=(function(){let i=new L,t=new L,e=new Wn,n=new On;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){let p=x.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var AS=["x","y","z"],ds=1e-15,gg=ds*ds;function xi(i){return Math.abs(i)<ds}var Tn=class extends bn{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new Jn),this.points=[this.a,this.b,this.c],this.plane=new Wn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new On,this.needsUpdate=!0}intersectsSphere(t){return mg(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,s);let x=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ds?m<ds||p<ds?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<ds?p<ds?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<ds&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};Tn.prototype.closestPointToSegment=(function(){let i=new L,t=new L,e=new On;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),mc(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();Tn.prototype.intersectsTriangle=(function(){let i=new Tn,t=new Jn,e=new Jn,n=new L,s=new L,r=new L,o=new L,a=new On,c=new On,l=new L,u=new mt,h=new mt;function f(_,y,b,T){let w=n;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?w.copy(_.plane.normal):w.copy(y.plane.normal);let C=_.satBounds,S=_.satAxes;for(let I=1;I<4;I++){let D=C[I],N=S[I];if(t.setFromPoints(N,y.points),D.isSeparated(t)||(o.copy(w).cross(N),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}let M=y.satBounds,A=y.satAxes;for(let I=1;I<4;I++){let D=M[I],N=A[I];if(t.setFromPoints(N,_.points),D.isSeparated(t)||(o.crossVectors(w,N),t.setFromPoints(o,_.points),e.setFromPoints(o,y.points),t.isSeparated(e)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(_,y,b,T,w,C,S,M,A,I,D){let N=S/(S-M);I.x=T+(w-T)*N,D.start.subVectors(y,_).multiplyScalar(N).add(_),N=S/(S-A),I.y=T+(C-T)*N,D.end.subVectors(b,_).multiplyScalar(N).add(_)}function g(_,y,b,T,w,C,S,M,A,I,D){if(w>0)d(_.c,_.a,_.b,T,y,b,A,S,M,I,D);else if(C>0)d(_.b,_.a,_.c,b,y,T,M,S,A,I,D);else if(M*A>0||S!=0)d(_.a,_.b,_.c,y,b,T,S,M,A,I,D);else if(M!=0)d(_.b,_.a,_.c,b,y,T,M,S,A,I,D);else if(A!=0)d(_.c,_.a,_.b,T,y,b,A,S,M,I,D);else return!0;return!1}function x(_,y,b,T){let w=y.degenerateSegment,C=_.plane.distanceToPoint(w.start),S=_.plane.distanceToPoint(w.end);return xi(C)?xi(S)?f(_,y,b,T):(b&&(b.start.copy(w.start),b.end.copy(w.start)),_.containsPoint(w.start)):xi(S)?(b&&(b.start.copy(w.end),b.end.copy(w.end)),_.containsPoint(w.end)):_.plane.intersectLine(w,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),_.containsPoint(n)):!1}function m(_,y,b){let T=y.a;return xi(_.plane.distanceToPoint(T))&&_.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function p(_,y,b){let T=_.degenerateSegment,w=y.a;return T.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<gg?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function v(_,y,b,T){if(_.isDegenerateIntoSegment)if(y.isDegenerateIntoSegment){let w=_.degenerateSegment,C=y.degenerateSegment,S=s,M=r;w.delta(S),C.delta(M);let A=n.subVectors(C.start,w.start),I=S.x*M.y-S.y*M.x;if(xi(I))return!1;let D=(A.x*M.y-A.y*M.x)/I,N=-(S.x*A.y-S.y*A.x)/I;if(D<0||D>1||N<0||N>1)return!1;let z=w.start.z+S.z*D,B=C.start.z+M.z*N;return xi(z-B)?(b&&(b.start.copy(w.start).addScaledVector(S,D),b.end.copy(w.start).addScaledVector(S,D)),!0):!1}else return y.isDegenerateIntoPoint?p(_,y,b):x(y,_,b,T);else{if(_.isDegenerateIntoPoint)return y.isDegenerateIntoPoint?y.a.distanceToSquared(_.a)<gg?(b&&(b.start.copy(_.a),b.end.copy(_.a)),!0):!1:y.isDegenerateIntoSegment?p(y,_,b):m(y,_,b);if(y.isDegenerateIntoPoint)return m(_,y,b);if(y.isDegenerateIntoSegment)return x(_,y,b,T)}}return function(y,b=null,T=!1){this.needsUpdate&&this.update(),y.isExtendedTriangle?y.needsUpdate&&y.update():(i.copy(y),i.update(),y=i);let w=v(this,y,b,T);if(w!==void 0)return w;let C=this.plane,S=y.plane,M=S.distanceToPoint(this.a),A=S.distanceToPoint(this.b),I=S.distanceToPoint(this.c);xi(M)&&(M=0),xi(A)&&(A=0),xi(I)&&(I=0);let D=M*A,N=M*I;if(D>0&&N>0)return!1;let z=C.distanceToPoint(y.a),B=C.distanceToPoint(y.b),V=C.distanceToPoint(y.c);xi(z)&&(z=0),xi(B)&&(B=0),xi(V)&&(V=0);let F=z*B,G=z*V;if(F>0&&G>0)return!1;s.copy(C.normal),r.copy(S.normal);let O=s.cross(r),X=0,$=Math.abs(O.x),rt=Math.abs(O.y);rt>$&&($=rt,X=1),Math.abs(O.z)>$&&(X=2);let ft=AS[X],Y=this.a[ft],st=this.b[ft],Mt=this.c[ft],It=y.a[ft],Tt=y.b[ft],Ht=y.c[ft];if(g(this,Y,st,Mt,D,N,M,A,I,u,a))return f(this,y,b,T);if(g(y,It,Tt,Ht,F,G,z,B,V,h,c))return f(this,y,b,T);if(u.y<u.x){let fe=u.y;u.y=u.x,u.x=fe,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let fe=h.y;h.y=h.x,h.x=fe,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(c.start):b.start.copy(a.start),h.y<u.y?b.end.copy(c.end):b.end.copy(a.end)),!0)}})();Tn.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Tn.prototype.distanceToTriangle=(function(){let i=new L,t=new L,e=["a","b","c"],n=new On,s=new On;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],g=o[d];this.closestPointToPoint(g,i),f=g.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(g));let x=this[d];o.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(x),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];s.set(o[x],o[m]),mc(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var nn=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new $t,this.invMatrix=new $t,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new Jn),this.alignedSatBounds=new Array(3).fill().map(()=>new Jn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};nn.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();nn.prototype.intersectsBox=(function(){let i=new Jn;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();nn.prototype.intersectsTriangle=(function(){let i=new Tn,t=new Array(3),e=new Jn,n=new Jn,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(e.setFromPoints(g,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(d,x),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();nn.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();nn.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();nn.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new On),e=new Array(12).fill().map(()=>new On),n=new L,s=new L;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let v=p.distanceToSquared(s);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(s),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let _=(m+1)%3,y=(m+2)%3,b=p<<_|v<<y,T=1<<m|p<<_|v<<y,w=d[b],C=d[T];t[x].set(w,C);let M=i[m],A=i[_],I=i[y],D=e[x],N=D.start,z=D.end;N[M]=h[M],N[A]=p?h[A]:f[A],N[I]=v?h[I]:f[A],z[M]=f[M],z[A]=p?h[A]:f[A],z[I]=v?h[I]:f[A],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=v?f.z:h.z,this.closestPointToPoint(s,n);let _=s.distanceToSquared(n);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(s),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let _=e[v];mc(p,_,n,s);let y=n.distanceToSquared(s);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}}return Math.sqrt(g)}})();var Zs=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Hd=class extends Zs{constructor(){super(()=>new Tn)}},zn=new Hd;var Wd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},we=new Wd;var Js,Xo,Wo=[],fh=new Zs(()=>new Ue);function xg(i,t,e,n,s,r){Js=fh.getPrimitive(),Xo=fh.getPrimitive(),Wo.push(Js,Xo),we.setBuffer(i._roots[t]);let o=Xd(0,i.geometry,e,n,s,r);we.clearBuffer(),fh.releasePrimitive(Js),fh.releasePrimitive(Xo),Wo.pop(),Wo.pop();let a=Wo.length;return a>0&&(Xo=Wo[a-1],Js=Wo[a-2]),o}function Xd(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=we,u=i*2;if($e(u,c)){let f=an(i,l),d=hn(u,c);return Fe(i,a,Js),n(f,d,!1,o,r+i,Js)}else{let M=function(I){let{uint16Array:D,uint32Array:N}=we,z=I*2;for(;!$e(z,D);)I=vn(I),z=I*2;return an(I,N)},A=function(I){let{uint16Array:D,uint32Array:N}=we,z=I*2;for(;!$e(z,D);)I=Mn(I,N),z=I*2;return an(I,N)+hn(z,D)},f=vn(i),d=Mn(i,l),g=f,x=d,m,p,v,_;if(s&&(v=Js,_=Xo,Fe(g,a,v),Fe(x,a,_),m=s(v),p=s(_),p<m)){g=d,x=f;let I=m;m=p,p=I,v=_}v||(v=Js,Fe(g,a,v));let y=$e(g*2,c),b=e(v,y,m,o+1,r+g),T;if(b===2){let I=M(g),N=A(g)-I;T=n(I,N,!0,o+1,r+g,v)}else T=b&&Xd(g,t,e,n,s,r,o+1);if(T)return!0;_=Xo,Fe(x,a,_);let w=$e(x*2,c),C=e(_,w,p,o+1,r+x),S;if(C===2){let I=M(x),N=A(x)-I;S=n(I,N,!0,o+1,r+x,_)}else S=C&&Xd(x,t,e,n,s,r,o+1);return!!S}}var gc=new L,Yd=new L;function yg(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(gc.copy(t).clamp(u.min,u.max),gc.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,gc);let f=t.distanceToSquared(gc);return f<a&&(Yd.copy(gc),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Yd):e.point=Yd.clone(),e.distance=l,e.faceIndex=c,e}var dh=parseInt("180")>=169,CS=parseInt("180")<=161,Dr=new L,Lr=new L,Ur=new L,ph=new mt,mh=new mt,gh=new mt,_g=new L,vg=new L,Mg=new L,xc=new L;function RS(i,t,e,n,s,r,o,a){let c;if(r===Sn?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==en,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function IS(i,t,e,n,s,r,o,a,c,l,u){Dr.fromBufferAttribute(t,r),Lr.fromBufferAttribute(t,o),Ur.fromBufferAttribute(t,a);let h=RS(i,Dr,Lr,Ur,xc,c,l,u);if(h){if(n){ph.fromBufferAttribute(n,r),mh.fromBufferAttribute(n,o),gh.fromBufferAttribute(n,a),h.uv=new mt;let d=bn.getInterpolation(xc,Dr,Lr,Ur,ph,mh,gh,h.uv);dh||(h.uv=d)}if(s){ph.fromBufferAttribute(s,r),mh.fromBufferAttribute(s,o),gh.fromBufferAttribute(s,a),h.uv1=new mt;let d=bn.getInterpolation(xc,Dr,Lr,Ur,ph,mh,gh,h.uv1);dh||(h.uv1=d),CS&&(h.uv2=h.uv1)}if(e){_g.fromBufferAttribute(e,r),vg.fromBufferAttribute(e,o),Mg.fromBufferAttribute(e,a),h.normal=new L;let d=bn.getInterpolation(xc,Dr,Lr,Ur,_g,vg,Mg,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),dh||(h.normal=d)}let f={a:r,b:o,c:a,normal:new L,materialIndex:0};if(bn.getNormal(Dr,Lr,Ur,f.normal),h.face=f,h.faceIndex=r,dh){let d=new L;bn.getBarycoord(xc,Dr,Lr,Ur,d),h.barycoord=d}}return h}function qo(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:x}=i.attributes,m=IS(e,f,d,g,x,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Be(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function bg(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)qo(c,t,e,u,r,o,a)}function Sg(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=qo(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Tg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,Be(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function wg(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],v=a[x+14],_=1/0,y=1/0,b=1/0,T=-1/0,w=-1/0,C=-1/0;for(let S=3*p,M=3*(p+v);S<M;S++){let A=n[S],I=s.getX(A),D=s.getY(A),N=s.getZ(A);I<_&&(_=I),I>T&&(T=I),D<y&&(y=D),D>w&&(w=D),N<b&&(b=N),N>C&&(C=N)}return c[f+0]!==_||c[f+1]!==y||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==C?(c[f+0]=_,c[f+1]=y,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=C,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,y=v+d,b=g,T=!1,w=!1;t?b||(T=t.has(_),w=t.has(y),b=!T&&!w):(T=!0,w=!0);let C=b||T,S=b||w,M=!1;C&&(M=h(p,d,b));let A=!1;S&&(A=h(v,d,b));let I=M||A;if(I)for(let D=0;D<3;D++){let N=p+D,z=v+D,B=c[N],V=c[N+3],F=c[z],G=c[z+3];c[f+D]=B<F?B:F,c[f+D+3]=V>G?V:G}return I}}}function yi(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,p=t[i],v=t[i+3],_=t[i+1],y=t[i+3+1],b=t[i+2],T=t[i+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),f>=0?(a=(_-x)*f,c=(y-x)*f):(a=(y-x)*f,c=(_-x)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(b-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(b-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function Ag(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;qo(c,t,e,f,r,o,a)}}function Eg(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=qo(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function Cg(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Be(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function Rg(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),Zd(0,i,e,n,s,r,o),we.clearBuffer()}function Zd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=we,u=i*2;if($e(u,c)){let f=an(i,l),d=hn(u,c);bg(t,e,n,f,d,s,r,o)}else{let f=vn(i);yi(f,a,n,r,o)&&Zd(f,t,e,n,s,r,o);let d=Mn(i,l);yi(d,a,n,r,o)&&Zd(d,t,e,n,s,r,o)}}var PS=["x","y","z"];function Ig(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=Jd(0,i,e,n,s,r);return we.clearBuffer(),o}function Jd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=we,l=i*2;if($e(l,a)){let h=an(i,c),f=hn(l,a);return Sg(t,e,n,h,f,s,r)}else{let h=ch(i,c),f=PS[h],g=n.direction[f]>=0,x,m;g?(x=vn(i),m=Mn(i,c)):(x=Mn(i,c),m=vn(i));let v=yi(x,o,n,s,r)?Jd(x,t,e,n,s,r):null;if(v){let b=v.point[f];if(g?b<=o[m+h]:b>=o[m+h+3])return v}let y=yi(m,o,n,s,r)?Jd(m,t,e,n,s,r):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var xh=new Ue,Yo=new Tn,Zo=new Tn,yc=new $t,Pg=new nn,yh=new nn;function Dg(i,t,e,n){we.setBuffer(i._roots[t]);let s=$d(0,i,e,n);return we.clearBuffer(),s}function $d(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=we,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Pg.set(e.boundingBox.min,e.boundingBox.max,n),s=Pg),$e(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,x=an(i,a),m=hn(c,o);if(yc.copy(n).invert(),e.boundsTree)return Fe(i,r,yh),yh.matrix.copy(yc),yh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>yh.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x*3,y=(m+x)*3;_<y;_+=3)if(Be(Zo,_,h,f),Zo.needsUpdate=!0,v.intersectsTriangle(Zo))return!0;return!1}});{let p=Zn(e);for(let v=x*3,_=(m+x)*3;v<_;v+=3){Be(Yo,v,h,f),Yo.a.applyMatrix4(yc),Yo.b.applyMatrix4(yc),Yo.c.applyMatrix4(yc),Yo.needsUpdate=!0;for(let y=0,b=p*3;y<b;y+=3)if(Be(Zo,y,d,g),Zo.needsUpdate=!0,Yo.intersectsTriangle(Zo))return!0}}}else{let u=i+8,h=a[i+6];return Fe(u,r,xh),!!(s.intersectsBox(xh)&&$d(u,t,e,n,s)||(Fe(h,r,xh),s.intersectsBox(xh)&&$d(h,t,e,n,s)))}}var _h=new $t,Kd=new nn,_c=new nn,DS=new L,LS=new L,US=new L,NS=new L;function Lg(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),Kd.set(t.boundingBox.min,t.boundingBox.max,e),Kd.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=zn.getPrimitive(),d=zn.getPrimitive(),g=DS,x=LS,m=null,p=null;s&&(m=US,p=NS);let v=1/0,_=null,y=null;return _h.copy(e).invert(),_c.matrix.copy(_h),i.shapecast({boundsTraverseOrder:b=>Kd.distanceToBox(b),intersectsBounds:(b,T,w)=>w<v&&w<o?(T&&(_c.min.copy(b.min),_c.max.copy(b.max),_c.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:C=>_c.distanceToBox(C),intersectsBounds:(C,S,M)=>M<v&&M<o,intersectsRange:(C,S)=>{for(let M=C,A=C+S;M<A;M++){Be(d,3*M,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let I=b,D=b+T;I<D;I++){Be(f,3*I,l,c),f.needsUpdate=!0;let N=f.distanceToTriangle(d,g,m);if(N<v&&(x.copy(g),p&&p.copy(m),v=N,_=I,y=M),N<r)return!0}}}});{let w=Zn(t);for(let C=0,S=w;C<S;C++){Be(d,3*C,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=b,A=b+T;M<A;M++){Be(f,3*M,l,c),f.needsUpdate=!0;let I=f.distanceToTriangle(d,g,m);if(I<v&&(x.copy(g),p&&p.copy(m),v=I,_=M,y=C),I<r)return!0}}}}}),zn.releasePrimitive(f),zn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(_h),x.applyMatrix4(_h),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function Ug(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],v=a[x+14],_=1/0,y=1/0,b=1/0,T=-1/0,w=-1/0,C=-1/0;for(let S=p,M=p+v;S<M;S++){let A=3*i.resolveTriangleIndex(S);for(let I=0;I<3;I++){let D=A+I;D=n?n[D]:D;let N=s.getX(D),z=s.getY(D),B=s.getZ(D);N<_&&(_=N),N>T&&(T=N),z<y&&(y=z),z>w&&(w=z),B<b&&(b=B),B>C&&(C=B)}}return c[f+0]!==_||c[f+1]!==y||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==C?(c[f+0]=_,c[f+1]=y,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=C,!0):!1}else{let p=f+8,v=o[f+6],_=p+d,y=v+d,b=g,T=!1,w=!1;t?b||(T=t.has(_),w=t.has(y),b=!T&&!w):(T=!0,w=!0);let C=b||T,S=b||w,M=!1;C&&(M=h(p,d,b));let A=!1;S&&(A=h(v,d,b));let I=M||A;if(I)for(let D=0;D<3;D++){let N=p+D,z=v+D,B=c[N],V=c[N+3],F=c[z],G=c[z+3];c[f+D]=B<F?B:F,c[f+D+3]=V>G?V:G}return I}}}function Ng(i,t,e,n,s,r,o){we.setBuffer(i._roots[t]),Qd(0,i,e,n,s,r,o),we.clearBuffer()}function Qd(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=we,u=i*2;if($e(u,c)){let f=an(i,l),d=hn(u,c);Ag(t,e,n,f,d,s,r,o)}else{let f=vn(i);yi(f,a,n,r,o)&&Qd(f,t,e,n,s,r,o);let d=Mn(i,l);yi(d,a,n,r,o)&&Qd(d,t,e,n,s,r,o)}}var FS=["x","y","z"];function Fg(i,t,e,n,s,r){we.setBuffer(i._roots[t]);let o=jd(0,i,e,n,s,r);return we.clearBuffer(),o}function jd(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=we,l=i*2;if($e(l,a)){let h=an(i,c),f=hn(l,a);return Eg(t,e,n,h,f,s,r)}else{let h=ch(i,c),f=FS[h],g=n.direction[f]>=0,x,m;g?(x=vn(i),m=Mn(i,c)):(x=Mn(i,c),m=vn(i));let v=yi(x,o,n,s,r)?jd(x,t,e,n,s,r):null;if(v){let b=v.point[f];if(g?b<=o[m+h]:b>=o[m+h+3])return v}let y=yi(m,o,n,s,r)?jd(m,t,e,n,s,r):null;return v&&y?v.distance<=y.distance?v:y:v||y||null}}var vh=new Ue,Jo=new Tn,$o=new Tn,vc=new $t,Bg=new nn,Mh=new nn;function Og(i,t,e,n){we.setBuffer(i._roots[t]);let s=tp(0,i,e,n);return we.clearBuffer(),s}function tp(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=we,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),Bg.set(e.boundingBox.min,e.boundingBox.max,n),s=Bg),$e(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,x=an(i,a),m=hn(c,o);if(vc.copy(n).invert(),e.boundsTree)return Fe(i,r,Mh),Mh.matrix.copy(vc),Mh.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Mh.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let _=x,y=m+x;_<y;_++)if(Be($o,3*t.resolveTriangleIndex(_),h,f),$o.needsUpdate=!0,v.intersectsTriangle($o))return!0;return!1}});{let p=Zn(e);for(let v=x,_=m+x;v<_;v++){let y=t.resolveTriangleIndex(v);Be(Jo,3*y,h,f),Jo.a.applyMatrix4(vc),Jo.b.applyMatrix4(vc),Jo.c.applyMatrix4(vc),Jo.needsUpdate=!0;for(let b=0,T=p*3;b<T;b+=3)if(Be($o,b,d,g),$o.needsUpdate=!0,Jo.intersectsTriangle($o))return!0}}}else{let u=i+8,h=a[i+6];return Fe(u,r,vh),!!(s.intersectsBox(vh)&&tp(u,t,e,n,s)||(Fe(h,r,vh),s.intersectsBox(vh)&&tp(h,t,e,n,s)))}}var bh=new $t,ep=new nn,Mc=new nn,BS=new L,OS=new L,zS=new L,kS=new L;function zg(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ep.set(t.boundingBox.min,t.boundingBox.max,e),ep.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=zn.getPrimitive(),d=zn.getPrimitive(),g=BS,x=OS,m=null,p=null;s&&(m=zS,p=kS);let v=1/0,_=null,y=null;return bh.copy(e).invert(),Mc.matrix.copy(bh),i.shapecast({boundsTraverseOrder:b=>ep.distanceToBox(b),intersectsBounds:(b,T,w)=>w<v&&w<o?(T&&(Mc.min.copy(b.min),Mc.max.copy(b.max),Mc.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:C=>Mc.distanceToBox(C),intersectsBounds:(C,S,M)=>M<v&&M<o,intersectsRange:(C,S)=>{for(let M=C,A=C+S;M<A;M++){let I=w.resolveTriangleIndex(M);Be(d,3*I,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let D=b,N=b+T;D<N;D++){let z=i.resolveTriangleIndex(D);Be(f,3*z,l,c),f.needsUpdate=!0;let B=f.distanceToTriangle(d,g,m);if(B<v&&(x.copy(g),p&&p.copy(m),v=B,_=D,y=M),B<r)return!0}}}})}else{let w=Zn(t);for(let C=0,S=w;C<S;C++){Be(d,3*C,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=b,A=b+T;M<A;M++){let I=i.resolveTriangleIndex(M);Be(f,3*I,l,c),f.needsUpdate=!0;let D=f.distanceToTriangle(d,g,m);if(D<v&&(x.copy(g),p&&p.copy(m),v=D,_=M,y=C),D<r)return!0}}}}}),zn.releasePrimitive(f),zn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=_,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(bh),x.applyMatrix4(bh),s.distance=x.sub(s.point).length(),s.faceIndex=y),n)}function kg(){return typeof SharedArrayBuffer<"u"}var bc=new we.constructor,Sh=new we.constructor,$s=new Zs(()=>new Ue),Ko=new Ue,Qo=new Ue,np=new Ue,ip=new Ue,sp=!1;function Vg(i,t,e,n){if(sp)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");sp=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new $t().copy(e).invert();for(let u=0,h=s.length;u<h;u++){bc.setBuffer(s[u]),c=0;let f=$s.getPrimitive();Fe(0,bc.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(Sh.setBuffer(r[d]),o=Di(0,0,e,l,n,a,c,0,0,f),Sh.clearBuffer(),c+=r[d].length,!o);d++);if($s.releasePrimitive(f),bc.clearBuffer(),a+=s[u].length,o)break}return sp=!1,o}function Di(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Sh,f=bc):(h=bc,f=Sh);let d=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,_=i*2,y=t*2,b=$e(_,x),T=$e(y,v),w=!1;if(T&&b)u?w=s(an(t,p),hn(t*2,v),an(i,g),hn(i*2,x),c,o+t,a,r+i):w=s(an(i,g),hn(i*2,x),an(t,p),hn(t*2,v),a,r+i,c,o+t);else if(T){let C=$s.getPrimitive();Fe(t,m,C),C.applyMatrix4(e);let S=vn(i),M=Mn(i,g);Fe(S,d,Ko),Fe(M,d,Qo);let A=C.intersectsBox(Ko),I=C.intersectsBox(Qo);w=A&&Di(t,S,n,e,s,o,r,c,a+1,C,!u)||I&&Di(t,M,n,e,s,o,r,c,a+1,C,!u),$s.releasePrimitive(C)}else{let C=vn(t),S=Mn(t,p);Fe(C,m,np),Fe(S,m,ip);let M=l.intersectsBox(np),A=l.intersectsBox(ip);if(M&&A)w=Di(i,C,e,n,s,r,o,a,c+1,l,u)||Di(i,S,e,n,s,r,o,a,c+1,l,u);else if(M)if(b)w=Di(i,C,e,n,s,r,o,a,c+1,l,u);else{let I=$s.getPrimitive();I.copy(np).applyMatrix4(e);let D=vn(i),N=Mn(i,g);Fe(D,d,Ko),Fe(N,d,Qo);let z=I.intersectsBox(Ko),B=I.intersectsBox(Qo);w=z&&Di(C,D,n,e,s,o,r,c,a+1,I,!u)||B&&Di(C,N,n,e,s,o,r,c,a+1,I,!u),$s.releasePrimitive(I)}else if(A)if(b)w=Di(i,S,e,n,s,r,o,a,c+1,l,u);else{let I=$s.getPrimitive();I.copy(ip).applyMatrix4(e);let D=vn(i),N=Mn(i,g);Fe(D,d,Ko),Fe(N,d,Qo);let z=I.intersectsBox(Ko),B=I.intersectsBox(Qo);w=z&&Di(S,D,n,e,s,o,r,c,a+1,I,!u)||B&&Di(S,N,n,e,s,o,r,c,a+1,I,!u),$s.releasePrimitive(I)}}return w}var Th=new nn,Gg=new Ue,VS={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Nr=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[rh]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new Ce(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...VS,[rh]:!1},e),e.useSharedArrayBuffer&&!kg())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[rh]||(pg(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Ue))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?Ug:wg)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=Rn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?Ng:Rg;for(let d=0,g=r.length;d<g;d++){let x=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,x,t,a,n,s),l){let p=u[d].materialIndex;for(let v=m,_=a.length;v<_;v++)a[v].face.materialIndex=p}}return a}raycastFirst(t,e=Rn,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?Fg:Ig;for(let d=0,g=r.length;d<g;d++){let x=c?e[u[d].materialIndex].side:h,m=f(this,d,x,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?Og:Dg;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=zn.getPrimitive(),n=this.indirect?Cg:Tg,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,g,x,m)=>h(f,d,g,x,m)?!0:n(f,d,this,a,g,x,e)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=xg(this,h,r,o,s,l),c)break;l+=d.byteLength}return zn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=zn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Be(o,x*3,a,c)}:g=>{Be(o,g*3,a,c)},u=zn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let x=t.resolveTriangleIndex(g);Be(u,x*3,h,f)}:g=>{Be(u,g*3,h,f)};if(r){let g=(x,m,p,v,_,y,b,T)=>{for(let w=p,C=p+v;w<C;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let S=x,M=x+m;S<M;S++)if(l(S),o.needsUpdate=!0,r(o,u,S,w,_,y,b,T))return!0}return!1};if(s){let x=s;s=function(m,p,v,_,y,b,T,w){return x(m,p,v,_,y,b,T,w)?!0:g(m,p,v,_,y,b,T,w)}}else s=g}return Vg(this,t,e,s)}intersectsBox(t,e){return Th.set(t.min,t.max,e),Th.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Th.intersectsBox(n),intersectsTriangle:n=>Th.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?zg:Lg)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return yg(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Fe(0,new Float32Array(n),Gg),t.union(Gg)}),t}};function rp(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var iR=parseInt("180")>=166,wh=new Ei,Hg=new L,Wg=new $t,GS=se.prototype.raycast,HS=Oa.prototype.raycast,Xg=new L,wn=new se,Ah=[];function Eh(i,t){this.isBatchedMesh?WS.call(this,i,t):XS.call(this,i,t)}function WS(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;wn.material=this.material,wn.geometry=this.geometry;let o=wn.geometry.boundsTree,a=wn.geometry.drawRange;wn.geometry.boundingSphere===null&&(wn.geometry.boundingSphere=new Xn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(wn.geometry.boundsTree=e[u],this.getMatrixAt(c,wn.matrixWorld).premultiply(r),!wn.geometry.boundsTree){this.getBoundingBoxAt(u,wn.geometry.boundingBox),this.getBoundingSphereAt(u,wn.geometry.boundingSphere);let h=s[u];wn.geometry.setDrawRange(h.start,h.count)}wn.raycast(i,Ah);for(let h=0,f=Ah.length;h<f;h++){let d=Ah[h];d.object=this,d.batchId=c,t.push(d)}Ah.length=0}wn.geometry.boundsTree=o,wn.geometry.drawRange=a,wn.material=null,wn.geometry=null}else HS.call(this,i,t)}function XS(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;Wg.copy(this.matrixWorld).invert(),wh.copy(i.ray).applyMatrix4(Wg),Xg.setFromMatrixScale(this.matrixWorld),Hg.copy(wh.direction).multiply(Xg);let e=Hg.length(),n=i.near/e,s=i.far/e,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=rp(r.raycastFirst(wh,this.material,n,s),this,i);o&&t.push(o)}else{let o=r.raycast(wh,this.material,n,s);for(let a=0,c=o.length;a<c;a++){let l=rp(o[a],this,i);l&&t.push(l)}}}else GS.call(this,i,t)}var qg=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Yg=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var lR=`
	${qg}
	${Yg}
`;var YS=1144215376,ZS=2,Ch=new Float32Array(256);for(let i=0;i<256;i++){let t=i/255;Ch[i]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var Fr=new Map,Sc=new Map,Zg=new Map;function JS(i){let t=new DataView(i),e=t.getUint32(0,!0),n=t.getUint16(4,!0);if(e!==YS||n!==ZS)throw new Error(`Unsupported mesh binary format: 0x${e.toString(16)} v${n}`);let s=t.getUint32(8,!0),r=t.getUint32(12,!0),o=t.getFloat32(16,!0),a=t.getFloat32(20,!0),c=t.getFloat32(24,!0),l=t.getFloat32(28,!0),u=t.getFloat32(32,!0),h=t.getFloat32(36,!0),f=l-o,d=u-a,g=h-c,x=44,m=s*3*2,p=s*3,v=s*3,_=x+m+p+v+1&-2,y=new Uint16Array(i,x,s*3),b=new Int8Array(i,x+m,s*3),T=new Uint8Array(i,x+m+p,s*3),w=new Uint16Array(i,_,r),C=new Float32Array(s*3),S=new Float32Array(s*3),M=new Float32Array(s*3),A=1/65535;for(let D=0;D<s*3;D+=3){C[D]=o+y[D]*A*f,C[D+1]=a+y[D+1]*A*d,C[D+2]=c+y[D+2]*A*g;let N=b[D],z=b[D+1],B=b[D+2],V=1/(Math.hypot(N,z,B)||1);S[D]=N*V,S[D+1]=z*V,S[D+2]=B*V,M[D]=Ch[T[D]],M[D+1]=Ch[T[D+1]],M[D+2]=Ch[T[D+2]]}let I=new Uint16Array(r);return I.set(w),{positions:C,normals:S,colors:M,indices:I,vertexCount:s,indexCount:r}}async function op(i,t="meshes"){if(Fr.has(i))return Fr.get(i);if(Sc.has(i))return Sc.get(i);let e=(async()=>{let n=await fetch(`${t}/${i}.bin`,{cache:"force-cache"});if(!n.ok)throw new Error(`Failed to load ${i}.bin (${n.status})`);let s=await n.arrayBuffer(),r=JS(s);return Fr.set(i,r),Fr.size>3&&Fr.delete(Fr.keys().next().value),Sc.delete(i),r})().catch(n=>{throw Sc.delete(i),n});return Sc.set(i,e),e}function Jg(i,t,e="meshes"){let n=i.filter(o=>o!==t&&!Fr.has(o)),s=typeof requestIdleCallback=="function"?o=>requestIdleCallback(o,{timeout:1800}):o=>setTimeout(o,320);function r(){let o=n.shift();o&&op(o,e).catch(()=>{}).finally(()=>{n.length&&s(r)})}n.length&&s(r)}function $g(i){for(let t of i){if(Zg.has(t))continue;let e=new Image;e.decoding="async",e.src=t,typeof e.decode=="function"&&e.decode().catch(()=>{}),Zg.set(t,e)}}var $S=un.clamp,Kg=un.smoothstep,Rh=[{id:"pig",name:"\u5C0F\u732A",mudName:"\u6E29\u6CC9\u7EA2\u6CE5",mudLight:"#a16b4e",mudDark:"#653e2a",mudSplash:"#ad7c58",mudPuddle:"rgba(154,100,60,.57)",mudRough:.56},{id:"rabbit",name:"\u5782\u9732\u5154",mudName:"\u8349\u6728\u6DF1\u6CE5",mudLight:"#7b4528",mudDark:"#361b0e",mudSplash:"#8f603e",mudPuddle:"rgba(130,82,48,.58)",mudRough:.55},{id:"bear",name:"\u6817\u5B50\u718A",mudName:"\u5976\u767D\u706B\u5C71\u6CE5",mudLight:"#f7f1e3",mudDark:"#c9c1b0",mudSplash:"#ece5d5",mudPuddle:"rgba(232,224,206,.62)",mudRough:.68},{id:"capybara",name:"\u6C34\u8C5A\u541B",mudName:"\u8377\u5858\u6DE4\u6CE5",mudLight:"#495b4c",mudDark:"#202c24",mudSplash:"#455949",mudPuddle:"rgba(56,74,60,.62)",mudRough:.46}];Rh.push({id:"dumpling",name:"\u829D\u9EBB\u56E2",mudName:"\u9ED1\u7CD6\u6CE5",mudLight:"#a58876",mudDark:"#4d393a",mudSplash:"#8e7567",mudPuddle:"rgba(126,90,77,.52)",mudRough:.66},{id:"ginger",name:"\u59DC\u7CD6\u4ED4",mudName:"\u9EC4\u59DC\u6CE5",mudLight:"#c99a5b",mudDark:"#865b37",mudSplash:"#bf935f",mudPuddle:"rgba(166,121,67,.55)",mudRough:.62},{id:"panda",name:"\u73AF\u5C3E\u5C0F\u718A\u732B",mudName:"\u6797\u95F4\u677E\u6CE5",mudLight:"#ad9572",mudDark:"#5e6048",mudSplash:"#8f8767",mudPuddle:"rgba(115,111,76,.54)",mudRough:.63},{id:"lamb",name:"\u5976\u6CE1\u7F8A",mudName:"\u8349\u7538\u6E7F\u6CE5",mudLight:"#b6a079",mudDark:"#726844",mudSplash:"#998c65",mudPuddle:"rgba(128,119,80,.55)",mudRough:.64});var jo=Object.fromEntries(Rh.map(i=>[i.id,i])),jg=["\u8138\u86CB","\u8033\u6735","\u809A\u809A","\u80CC\u80CC","\u5C41\u5C41"];function KS(i){return .5+.5*Math.sin(i)}function tx(i,t,e,n,s="pig"){let r=Math.abs(i),o=n+({dumpling:1.9,ginger:3.3,panda:4.1,lamb:5.2}[s]||0),c=.52+(.4*Math.sin(i*5.6+e*4.2+o+1.6*Math.sin(t*4))+.32*Math.sin(t*8.8-e*3.5+i*1.9+o*.4)+.22*Math.cos(i*10.4-e*4.8+t*2.2)+.12*Math.sin(e*16+t*9-i*4.7))+.11*KS(e*3+i*6),l=s==="rabbit"?.3:s==="capybara"?.41:.365,u=s==="capybara"?.43:s==="rabbit"?.33:.29,h=s==="capybara"?.72:.8;if(e>h){let f=Math.exp(-((r-l)**2/.032+(t-u)**2/.026)),d=1-Kg(Math.hypot(i/.44,(t-(s==="capybara"?.18:.02))/.32),.65,1.55);c-=(f*1.18+d*1.25)*Kg(e,h,h+.42)}return t>.72&&e>.42&&(c-=.24),c+=.075*Math.sin(i*23+2.2*Math.sin(t*13+e*9))+.053*Math.cos(t*21-e*12+i*5),$S((c-.12)*1.48,0,1)}function ap(i,t,e,n){return i==="rabbit"&&e>.76&&Math.abs(t)>.12||i==="bear"&&e>.66&&Math.abs(t)>.3&&n>.25||i==="capybara"&&e>.54&&Math.abs(t)>.28&&n>.05&&n<.48||["pig","dumpling","ginger","panda"].includes(i)&&e>.6&&Math.abs(t)>.28&&n>.16||i==="lamb"&&Math.abs(t)>.47&&e>.27&&n>.27?1:n>(i==="capybara"?.56:i==="rabbit"?.54:.66)&&e>-.26?0:n<(i==="capybara"?-.58:-.52)?4:e<-.24?2:3}function Qg(i,t,e){let n=new Ei(t,e),s=i.raycastFirst(n,Rn,0,6);return s?s.point:null}function QS(i,t){let e=jo[i]||jo.pig,n=new Te,s=new Oe,r=t.vertexCount;s.setAttribute("position",new ce(t.positions.slice(),3)),s.setAttribute("normal",new ce(t.normals.slice(),3)),s.setAttribute("color",new ce(t.colors.slice(),3)),s.setIndex(new Ce(t.indices.slice(),1)),s.boundsTree=new Nr(s);let o=s.attributes.position,a=s.attributes.normal,c=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r),h=new Float32Array(r),f=new Uint8Array(r),d=new L,g=new L,x=new L,m=s.index.array;for(let F=0;F<m.length;F+=3){let G=m[F],O=m[F+1],X=m[F+2];d.fromBufferAttribute(o,G),g.fromBufferAttribute(o,O).sub(d),x.fromBufferAttribute(o,X).sub(d);let $=g.cross(x).length()/6;h[G]+=$,h[O]+=$,h[X]+=$}let p=Array.from({length:5},()=>new L),v=new Float32Array(5);for(let F=0;F<r;F++){let G=o.getX(F),O=o.getY(F),X=o.getZ(F),$=ap(i,G,O,X);f[F]=$;let rt=h[F];v[$]+=rt,p[$].x+=G*rt,p[$].y+=O*rt,p[$].z+=X*rt}for(let F=0;F<5;F++)v[F]>0&&p[F].divideScalar(v[F]);s.setAttribute("wetness",new Ce(l,1).setUsage(wr)),s.setAttribute("grime",new Ce(c,1).setUsage(wr)),s.setAttribute("lather",new Ce(u,1).setUsage(wr));let _={impact:{value:new L(9,9,9)},press:{value:0},pressDepth:{value:.068},pressFalloff:{value:15},earFlex:{value:0},sniff:{value:0},mudLight:{value:new ie(e.mudLight)},mudDark:{value:new ie(e.mudDark)},mudRough:{value:e.mudRough},scanPulse:{value:0},scanTime:{value:0},cleanFlash:{value:0},softMuzzle:{value:i==="pig"||i==="dumpling"||i==="ginger"?1:0}},y=new ue({vertexColors:!0,roughness:.63,metalness:0});y.onBeforeCompile=F=>{Object.assign(F.uniforms,_),F.vertexShader=`
      attribute float wetness;
      attribute float grime;
      attribute float lather;
      varying float damp;
      varying float mud;
      varying float foam;
      varying vec3 basePos;
      varying vec3 localNorm;
      uniform vec3 impact;
      uniform float press;
      uniform float pressDepth;
      uniform float pressFalloff;
      uniform float earFlex;
      uniform float sniff;
    
`+F.vertexShader,F.vertexShader=F.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      mud = grime;
      damp = wetness;
      foam = lather;
      basePos = position;
      localNorm = normal;
      transformed.x += earFlex * smoothstep(.61, 1.55, position.y) * (.7 + .3 * sign(position.x));
      transformed.y += sniff * smoothstep(.96, 1.44, position.z);
      float dist2 = dot(position - impact, position - impact);
      // \u7ACB\u4F53\u73E0\u5149\u6CE1\u6CAB\u5C42\u8F7B\u5FAE\u9F13\u8D77 + \u591A\u9891\u6C14\u6CE1\u7ACB\u4F53\u51F9\u51F8
      float foamBump = (.5 + .5 * sin(position.x * 34. + position.y * 29.) * cos(position.z * 32. - position.x * 24.));
      float foamLift = lather * (.028 + .018 * foamBump);
      // \u51B2\u51FB\u51F9\u9677 + \u5916\u5708 Q \u5F39\u6CE2\u6D6A\u9686\u8D77\uFF08\u9AD8\u538B\u6C34\u67F1\u4E0B\u538B\u66F4\u6DF1\u3001\u56DE\u5F39\u66F4\u5F39\uFF09
      float dent = -press * pressDepth * exp(-dist2 * pressFalloff);
      float ring = press * (pressDepth * .24) * exp(-pow(sqrt(dist2) - .30, 2.) * 88.);
      transformed += normal * (.016 * grime + foamLift + dent + ring);
    `),F.fragmentShader=`
      varying float damp;
      varying float mud;
      varying float foam;
      varying vec3 basePos;
      varying vec3 localNorm;
      uniform vec3 mudLight;
      uniform vec3 mudDark;
      uniform float mudRough;
      uniform float scanPulse;
      uniform float scanTime;
      uniform float cleanFlash;
      uniform float softMuzzle;

      // Staggered micro domes in local space. The fixed cell offsets never swim
      // when the animal turns or jiggles; triplanar weights avoid a pole or seam.
      vec3 soapCell(vec2 uv) {
        vec2 tile = floor(uv);
        float scatter = fract(.317 + .173 * tile.x + .287 * tile.y + .0137 * tile.x * tile.y);
        vec2 offset = vec2(fract(scatter * 11.71), fract(scatter * 17.13)) - .5;
        vec2 q = fract(uv) - .5 - offset * .20;
        float invRadius = 1. / (.34 + .105 * scatter);
        float radial = length(q) * invRadius;
        float dome = 1. - smoothstep(.40, 1.02, radial);
        float gloam = smoothstep(.25, .68, q.y * -invRadius + radial * .55) * dome;
        float softCap = (1. - smoothstep(.13, .66, length(q - vec2(-.08, .075)) * invRadius)) * dome;
        return vec3(dome, gloam, softCap);
      }
    
`+F.fragmentShader,F.fragmentShader=F.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float hydration = smoothstep(.025, .78, damp);
      float strata = sin(basePos.x * 4.8 + basePos.z * 3.1) * sin(basePos.y * 5.5 - basePos.z * 2.7);
      float grain = sin(dot(basePos, vec3(71., -36., 43.))) * sin(dot(basePos, vec3(-22., 83., 49.)));
      float mudEdge = smoothstep(.024, .205, mud + grain * .011);
      // Color remains driven by real residual mud. Dry clay has a light dusty
      // lip; a hydrated patch is denser in color and reflects a broader sheen.
      float bodyTone = mix(.19, .78, smoothstep(.13, .94, mud)) + .052 * strata;
      vec3 clay = mix(mudLight, mudDark, bodyTone);
      float clayLip = (1. - smoothstep(.12, .47, mud)) * (1. - hydration);
      clay = mix(clay, mudLight, .18 * clayLip) * (1. + grain * mix(.021, .006, hydration));
      clay *= mix(vec3(1.), vec3(.80, .77, .75), hydration);

      // Preserve each guest's baked markings. This mutes harsh skin highlights
      // without tinting the eye meshes or losing the pink snout and cheeks.
      vec3 coat = diffuseColor.rgb;
      float coatTone = dot(coat, vec3(.2126, .7152, .0722));
      coat = mix(coat, vec3(coatTone), .06) * mix(1., .935, hydration);
      coat *= 1. + .007 * grain;
      diffuseColor.rgb = mix(coat, clay, mudEdge);

      float soapMask = 0.;
      float soapCap = 0.;
      if (foam > .02) {
        vec3 blend = abs(localNorm);
        blend *= blend;
        blend *= blend;
        blend /= max(.0001, dot(blend, vec3(1.)));
        vec3 cells = soapCell(basePos.yz * 23. + vec2(.20, 1.2)) * blend.x
                   + soapCell(basePos.xz * 23. + vec2(5.12, 9.24)) * blend.y
                   + soapCell(basePos.xy * 23.) * blend.z;
        soapMask = smoothstep(.02, .29, foam) * (.77 + .19 * cells.x);
        soapCap = cells.z;
        vec3 cream = mix(vec3(.67, .76, .77), vec3(.93, .92, .875), cells.x);
        cream += vec3(.078, .069, .058) * cells.z - vec3(.053, .044, .029) * cells.y;
        diffuseColor.rgb = mix(diffuseColor.rgb, cream, soapMask);
      }

      // 3. \u90E8\u4F4D\u6D17\u51C0/\u6536\u5C3E\u6E29\u6DA6\u95EA\u5149
      diffuseColor.rgb += vec3(.22, .18, .08) * cleanFlash;
    `),F.fragmentShader=F.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // PowerWash \u98CE\u683C\u201C\u627E\u6B8B\u6CE5\u201D\u5168\u6A21\u578B\u91D1\u5149\u8109\u51B2\u9AD8\u4EAE\uFF1A\u6240\u6709\u6B8B\u6CE5\u77AC\u95F4\u91D1\u5149\u95EA\u70C1\u65E0\u6240\u9041\u5F62
      if (scanPulse > .005) {
        float sweep = exp(-pow((basePos.y - (-1.05 + fract(scanTime * .95) * 2.85)) * 4.2, 2.));
        float dirtMask = smoothstep(.025, .14, mud);
        float blink = .62 + .38 * sin(scanTime * 13.5);
        vec3 goldGlow = vec3(1.18, .78, .12) * dirtMask * scanPulse * (.85 + .65 * blink);
        vec3 scanBand = vec3(.95, .86, .42) * sweep * scanPulse * (.22 + .55 * dirtMask);
        totalEmissiveRadiance += goldGlow + scanBand;
      }
      // Keep bubble troughs and dry clumps visible even under the bath's sun.
      totalEmissiveRadiance += vec3(.012, .015, .016) * soapMask;
    `),F.fragmentShader=F.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float muzzle = softMuzzle * smoothstep(.98, 1.42, basePos.z);
      float skinRough = mix(.66 - .065 * muzzle, .40 - .060 * muzzle, hydration);
      float clayRough = mix(max(.74, mudRough + .16), clamp(mudRough - .058, .39, .62), hydration);
      float baseRough = mix(skinRough, clayRough, mudEdge);
      roughnessFactor = mix(baseRough, .48 - .09 * soapCap, soapMask);
    `)};let b=new se(s,y);b.raycast=Eh,b.castShadow=!1,b.receiveShadow=!0,n.add(b);let T=(F,G)=>{let O=Qg(s.boundsTree,new L(F,G,2.2),new L(0,0,-1));return O?O.z:1},w=(F,G)=>{let O=Qg(s.boundsTree,new L(F,2.6,G),new L(0,-1,0));return O?O.y:.78},C=new ue({color:3481886,roughness:.2}),S=new tn({color:16775920}),M=new ue({color:12744308,roughness:.58}),A=new ue({color:6045234,roughness:.45}),I=new Bn(1,20,16),D=[];function N(F,G,O,X,$,rt,at,ft){let Y=new se(I,G);return Y.position.set(O,X,$),Y.scale.set(rt,at,ft),F.add(Y),Y}function z(F,G,O,X=.011){let $=new mi(F.map(([at,ft])=>new L(at,ft,T(at,ft)+X))),rt=new se(new Ii($,14,G,7,!1),O);return n.add(rt),rt}if(i==="rabbit"){let F=new ue({color:"#e2888d",roughness:.34}),G=new ue({color:"#a86a6c",roughness:.42});for(let $ of[-1,1]){let rt=$*.295,at=.315,ft=T(rt,at),Y=new Te;Y.position.set(rt,at,ft+.012),Y.rotation.y=$*.44,n.add(Y),D.push(Y),N(Y,C,0,0,0,.079,.096,.045),N(Y,S,-.02,.032,.039,.022,.023,.01),N(Y,S,.021,-.024,.038,.011,.011,.008),z([[$*.24,.455],[$*.295,.482],[$*.345,.468]],.011,G,.01);for(let[st,Mt]of[[.43,.14],[.475,.155],[.455,.11]])N(n,M,$*st,Mt,T($*st,Mt)+.006,.01,.009,.008)}let O=T(0,.175),X=N(n,F,0,.175,O+.014,.068,.048,.038);X.rotation.x=.18,z([[0,.145],[0,.095],[0,.062]],.01,G,.011);for(let $ of[-1,1])z([[0,.062],[$*.056,.04],[$*.118,.068]],.01,G,.011)}else if(i==="capybara"){let F=new ue({color:"#61412d",roughness:.46}),G=new ue({color:"#4c3021",roughness:.42});for(let O of[-1,1]){let X=O*.392,$=.422,rt=T(X,$),at=new Te;at.position.set(X,$,rt+.004),at.rotation.y=O*.56,n.add(at),D.push(at),N(at,C,0,-.006,0,.07,.048,.036),N(at,S,-.015,.01,.032,.015,.013,.008);let ft=N(at,F,0,.032,.008,.078,.021,.034);ft.rotation.z=-O*.08}z([[0,.2],[0,.11],[0,.03]],.011,G,.011);for(let O of[-1,1])z([[0,.03],[O*.078,.006],[O*.155,.042]],.011,G,.011)}else{let F=["bear","panda","lamb"].includes(i);for(let G of[-1,1]){let O=G*(i==="lamb"?.275:i==="ginger"?.3:.365),X=F?.349:.287,$=T(O,X),rt=new Te;rt.position.set(O,X,$+.012),rt.rotation.y=G*.49,n.add(rt),D.push(rt),N(rt,C,0,0,0,.074,.094,.043),N(rt,S,-.017,.032,.037,.019,.021,.009),z([[G*.32,F?.475:.45],[G*.37,F?.494:.468],[G*.414,F?.478:.452]],.015,F?A:M);for(let[at,ft]of[[.46,.079],[.517,.088],[.49,.045]])N(n,M,G*at,ft,T(G*at,ft)+.006,.012,.01,.01)}if(F){let G=new ue({color:"#49312a",roughness:.34}),O=T(0,.175);N(n,G,0,.17,O+.014,.149,.096,.067),z([[0,.128],[0,.069],[0,.012]],.012,G);for(let X of[-1,1])z([[0,.012],[X*.072,-.012],[X*.138,.013]],.012,G)}else z([[-.138,-.179],[-.069,-.209],[.01,-.219],[.083,-.204],[.142,-.174]],.017,M)}let B=i==="pig"?.62:i==="rabbit"?.5:i==="bear"?.58:.52,V=w(0,B);return{group:n,g:s,p:o,n:a,skin:b,dirt:c,wetness:l,lather:u,weights:h,partIds:f,partCenters:p,hit:_.impact,force:_.press,pressDepth:_.pressDepth,pressFalloff:_.pressFalloff,earFlex:_.earFlex,sniff:_.sniff,scanPulse:_.scanPulse,scanTime:_.scanTime,cleanFlash:_.cleanFlash,eyes:D,species:i,config:e,crownZ:B,topSurfaceY:V}}async function ex(i="pig",t="meshes"){let e=await op(i,t);return QS(i,e)}function ix(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Oe,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=nx(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=nx(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function nx(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new Ce(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function Br(i,{castShadow:t=!1,receiveShadow:e=!1}={}){i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert(),s=new Map;i.traverse(r=>{if(!r.isMesh)return;let o=r.material;s.has(o)||s.set(o,[]),s.get(o).push(r)});for(let[r,o]of s){if(o.length<2)continue;let a=o.map(u=>{let h=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&f!=="uv"&&h.deleteAttribute(f);return h.attributes.uv||h.setAttribute("uv",new Ce(new Float32Array(h.attributes.position.count*2),2)),h.applyMatrix4(new $t().multiplyMatrices(n,u.matrixWorld)),h}),c=ix(a,!1);for(let u of a)u.dispose();if(!c)continue;let l=new se(c,r);l.castShadow=t,l.receiveShadow=e;for(let u of o)u.removeFromParent();i.add(l)}}function sx(){let i=document.createElement("canvas");i.width=2048,i.height=768;let t=i.getContext("2d"),e=i.width,n=i.height,s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#6fc8cf"),s.addColorStop(.48,"#c8e6cc"),s.addColorStop(.79,"#ffe9bd"),s.addColorStop(1,"#f1cd9c"),t.fillStyle=s,t.fillRect(0,0,e,n);let r=781;function o(){return r=r*16807%2147483647,r/2147483647}function a(x,m,p,v){t.fillStyle=v,t.beginPath(),t.arc(x,m,p,0,Math.PI*2),t.fill()}let c=t.createRadialGradient(1118,365,19,1118,365,99);c.addColorStop(0,"#ffe5a7"),c.addColorStop(1,"#ffe6ad00"),a(1118,365,99,c);let l=t.createLinearGradient(1118,324,1118,407);l.addColorStop(0,"#ffefbd"),l.addColorStop(1,"#ffd18e"),a(1118,365,38,l);function u(x,m,p){t.save(),t.translate(x,m),t.scale(p,p);let v=t.createLinearGradient(0,-35,0,12);v.addColorStop(0,"#fffcdf"),v.addColorStop(1,"#eee6c7"),t.fillStyle=v,t.beginPath(),t.moveTo(-89,8),t.bezierCurveTo(-90,-4,-68,-11,-60,-8),t.bezierCurveTo(-56,-28,-36,-34,-23,-28),t.bezierCurveTo(-14,-56,31,-50,39,-24),t.bezierCurveTo(55,-28,75,-19,78,-5),t.bezierCurveTo(96,-7,113,0,111,7),t.bezierCurveTo(85,13,-66,16,-89,8),t.fill(),t.restore()}for(let[x,m,p]of[[280,318,.75],[570,213,.59],[923,343,.36],[1233,209,.62],[1440,351,.85],[1732,255,.56],[981,158,.38]])u(x,m,p);let h=(x,m)=>m+17*Math.sin(x*.0074)+11*Math.sin(x*.023+1.7)+5*Math.cos(x*.051);function f(x,m,p){t.beginPath(),t.moveTo(0,n);for(let v=0;v<=e;v+=3)t.lineTo(v,x+p(v));t.lineTo(e,n),t.fillStyle=m,t.fill()}f(482,"#a9c5a8",x=>h(x,0)-66*Math.exp(-((x-890)**2)/12500)-20*Math.sin(x*.013)),f(520,"#91b7a0",x=>h(x+350,0)-62*Math.exp(-((x-1300)**2)/14e3)),f(566,"#6d9f86",x=>h(x*.8+80,0)-27*Math.cos(x*.013));function d(x,m,p,v){t.fillStyle=v,t.beginPath(),t.moveTo(x,m-p);for(let _ of[.43,.66,.87,1])t.lineTo(x+p*_*.25,m-p+p*_),t.lineTo(x+p*_*.12,m-p+p*_*.96);t.lineTo(x,m);for(let _ of[1,.87,.66,.43])t.lineTo(x-p*_*.24,m-p+p*_),t.lineTo(x-p*_*.11,m-p+p*_*.72);t.closePath(),t.fill()}for(let x=0;x<238;x++){let m=o()*e;d(m,565+h(m*.8+80,0)-27*Math.cos(m*.013)+6,8+o()*20,"#6d9f86")}f(659,"#82bba1",x=>8*Math.sin(x*.008)+3*Math.sin(x*.041)),t.strokeStyle="#638881",t.lineCap="round",t.lineWidth=2;for(let[x,m,p]of[[1030,364,1],[1046,352,.75],[790,368,.76]])t.beginPath(),t.moveTo(x-5*p,m-2*p),t.quadraticCurveTo(x-2*p,m-3*p,x,m+p),t.quadraticCurveTo(x+3*p,m-3*p,x+7*p,m-2*p),t.stroke();let g=new ri(i);return g.colorSpace=qe,g}function rx(i){let t=(O,X=.56)=>new ue({color:O,roughness:X}),e=(O,X,$)=>new L(O,X,$),n=new Bn(1,20,16);function s(O,X,$,rt){let at=new se(n,X);return at.position.set(...$),at.scale.set(...rt),O.add(at),at}function r(O,X,$,rt){let at=new mi(X.map(Y=>e(...Y))),ft=new se(new Ii(at,24,$,8,!1),rt);return O.add(ft),ft}let o={value:0},a=new ue({color:16777215,roughness:.32,metalness:.015});a.onBeforeCompile=O=>{O.uniforms.bathTime=o,O.vertexShader=`varying vec2 poolPoint;
`+O.vertexShader,O.vertexShader=O.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
poolPoint=(modelMatrix*vec4(transformed,1.)).xz;`),O.fragmentShader=`varying vec2 poolPoint; uniform float bathTime;
`+O.fragmentShader,O.fragmentShader=O.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 p=poolPoint;float t=bathTime*.31;
   vec2 bend=vec2(sin(p.y*1.24+t),cos(p.x*1.52-t*.7))*.33;
   vec2 k=(p+bend)*vec2(2.6,3.45);
   float channels=sin(k.x+sin(k.y)*.75)+cos(k.y+cos(k.x)*.46);
   float light=1.-smoothstep(.018,.18,abs(channels-.08));
   float shard=smoothstep(-.32,.91,sin(k.y*.64+k.x*.45-t*.22));
   float whorl=sin(p.x*1.3+p.y*.48+sin(p.y*.87)+t*.09)*.5+.5;
   vec3 base=mix(vec3(.030,.273,.278),vec3(.095,.488,.385),whorl*.86);base*=.91+.09*sin(p.y*.8+cos(p.x*.96));
   diffuseColor.rgb=base+vec3(.18,.22,.16)*light*shard*.44;
   `)};let c=new se(new ci(100,65),a);c.rotation.x=-Math.PI/2,c.position.set(0,-.06,4),c.receiveShadow=!0,i.add(c);let l=new Te,u=t("#fbd565",.35),h=t("#e79149",.38),f=t("#473429"),d=t("#fff6c9");s(l,u,[0,.1,0],[.24,.14,.34]),s(l,u,[0,.3,.17],[.184,.17,.174]),s(l,h,[0,.263,.317],[.101,.048,.102]);for(let O of[-1,1]){s(l,f,[O*.103,.318,.304],[.022,.027,.018]),s(l,d,[O*.103-.005,.327,.319],[.006,.007,.005]);let X=s(l,u,[O*.194,.14,-.038],[.064,.091,.178]);X.rotation.x=-.28}let g=s(l,u,[0,.172,-.23],[.11,.101,.184]);g.rotation.x=.42,i.add(l);let x=new tn({color:"#c8efcf",transparent:!0,opacity:.56,depthWrite:!1}),m=[];for(let O=0;O<2;O++){let X=new se(new Hi(.39+O*.11,.007,5,70),x);X.rotation.x=Math.PI/2,X.scale.y=.76,i.add(X),m.push(X)}let p=[t("#5c9670"),t("#72ac79"),t("#8dbb80"),t("#477e61")],v=t("#966d49"),_=new Te;i.add(_),r(_,[[-.9,.1,-.1],[-.48,.27,-.05],[-.07,.43,0],[.51,.64,-.12],[.96,.7,-.2]],.045,v);for(let O=0;O<10;O++){let X=-.74+O*.185,$=.2+O*.05,rt=O%2?1:-1;r(_,[[X,$,0],[X+.1,$+.08,-.02],[X+.18,$+.12+.1*rt,-.05]],.014,v);for(let at=0;at<3;at++){let ft=s(_,p[(O+at)%4],[X+.06+at*.075,$+.04+at*.032+.09*rt,-.03-at*.01],[.12,.055,.115]);ft.rotation.z=.36*rt+at*.11}}let y=[],b=t("#f0a29b"),T=t("#fff0d9"),w=t("#f6c45c"),C=t("#f2b4aa");function S(O,X,$,rt,at,ft){let Y=new Te;O.add(Y),Y.position.set(X,$,rt),Y.scale.setScalar(at);for(let st=0;st<5;st++){let Mt=st*Math.PI*2/5,It=s(Y,ft,[.081*Math.sin(Mt),.018,.081*Math.cos(Mt)],[.058,.028,.074]);It.rotation.y=Mt,It.rotation.x=.14*Math.cos(Mt),It.rotation.z=-.14*Math.sin(Mt)}return s(Y,w,[0,.041,0],[.046,.028,.046]),Y}for(let O of[2,5,7,9]){let X=-.67+O*.185,$=S(_,X,.33+O*.046,-.015,.83,C);$.rotation.x=.88,$.rotation.z=O*.6}for(let O=0;O<4;O++){let X=[-1.86,1.33,2.29,-.87][O],$=[1.73,2.64,1.92,3.98][O],rt=S(i,X,-.048,$,.78+O*.059,O%2?b:T);y.push([rt,X,$])}let M=new Te;i.add(M);for(let O=0;O<8;O++){let X=O*2.4,$=s(M,t(O%3?"#d8e9d1":"#bce0d3",.23),[.18*Math.sin(X),.018+.034*(O%3),.09*Math.cos(X)],[.045+O%3*.025,.047+O%3*.023,.049+O%3*.024]);$.castShadow=!1}M.position.set(1.31,-.045,-.75);let A=document.createElement("canvas");A.width=A.height=96;let I=A.getContext("2d"),D=I.createRadialGradient(48,48,0,48,48,47);D.addColorStop(0,"rgba(255,250,223,.64)"),D.addColorStop(.46,"rgba(255,251,235,.32)"),D.addColorStop(1,"rgba(255,255,242,0)"),I.fillStyle=D,I.fillRect(0,0,96,96);let N=new ri(A);N.colorSpace=qe;let z=[];for(let O=0;O<7;O++){let X=new ks({map:N,transparent:!0,depthWrite:!1,opacity:.14}),$=new gr(X);i.add($),z.push($)}for(let O=0;O<10;O++){let X=O*2.39996,$=.4+O%7*.94,rt=Math.sin(X)*(1.55+O%4*.67);if(Math.hypot(rt,$)<1.7)continue;let at=s(i,O%3?b:T,[rt,-.048,$],[.046,.009,.078]);at.rotation.y=X,y.push([at,rt,$])}let B=new Te;i.add(B);let V=t("#97a091"),F=t("#83a775");for(let O=0;O<6;O++){let X=(O<3?-1:1)*(2.69+O%3*.32);s(B,V,[X,.076,-1.36+O%3*.19],[.35+O%2*.16,.17+O%3*.07,.29]),s(B,F,[X-.02,.163+O%3*.056,-1.4+O%3*.19],[.27,.1,.21])}for(let O of[l,_,B,M,...y.map(X=>X[0]).filter(X=>X.isGroup)])Br(O);for(let O of[l,...y.map(X=>X[0])])O.userData.sprayMover=!0;let G=0;return{layout(O){G=un.smoothstep(1.4-O,0,.8),_.position.set(-2.65+G*.94,2.54+G*.36,-1.72),_.scale.setScalar(1.15)},tick(O){o.value=O,z.forEach((rt,at)=>{let ft=(O*.105+at*.19)%1,Y=at%2?1:-1;rt.position.set(Y*(1.18+at%3*.37)+.13*Math.sin(O*.46+at),ft*.82+.03,-.74+at%3*.22),rt.scale.set(.34+.45*ft,.14+.6*ft,1),rt.material.opacity=.19*Math.sin(ft*Math.PI)});let X=-1.98+G*.82+.035*Math.sin(O*.49),$=2.48+G*.29;l.position.set(X,-.065+.012*Math.sin(O*1.5),$),l.rotation.set(.036*Math.sin(O*.86),.56+.15*Math.sin(O*.36),.026*Math.sin(O*.94)),m.forEach((rt,at)=>{rt.position.set(X,-.049,$);let ft=1+.055*Math.sin(O*1.5-at*.8);rt.scale.set(ft,ft*.78,1)});for(let[rt,at,ft]of y)rt.position.x=at+Math.sin(O*.29+ft)*.075,rt.position.z=ft+Math.sin(O*.21+at)*.05}}}function ox(i){let t=i.group||i,e=i.species||"pig",n=i.topSurfaceY??(e==="bear"?.875:e==="rabbit"?.81:e==="capybara"?.73:.766),s=i.crownZ??(e==="rabbit"?.5:e==="bear"?.58:e==="capybara"?.52:.62),r=new Te;t.add(r);let o=new Bn(1,24,18),a=(u,h,f,d,g,x,m,p)=>{let v=new se(o,h);return v.position.set(f,d,g),v.scale.set(x,m,p),u.add(v),v},c=new ue({color:"#5b9454",roughness:.48}),l=new ue({color:"#6b4d32",roughness:.65});if(e==="rabbit"){let u=new ue({color:"#f9ca43",roughness:.42}),h=new ue({color:"#ffb8c6",roughness:.45}),f=new ue({color:"#ffd9e2",roughness:.44}),d=new ue({color:"#ffdf6b",roughness:.35});a(r,u,0,.105,.02,.118,.104,.118),a(r,u,0,.195,.02,.036,.025,.036),a(r,l,0,.215,.02,.011,.024,.011),a(r,c,.058,.21,.035,.056,.014,.03).rotation.set(.15,-.35,.38);let x=(m,p,v,_,y,b,T,w)=>{let C=new Te;C.position.set(m,p,v),C.scale.setScalar(_),C.rotation.set(y,b,T);for(let S=0;S<5;S++){let M=S*Math.PI*2/5,A=a(C,w,Math.sin(M)*.068,.012,Math.cos(M)*.068,.048,.018,.064);A.rotation.y=M,A.rotation.x=.18*Math.cos(M),A.rotation.z=-.18*Math.sin(M)}a(C,d,0,.026,0,.034,.022,.034),r.add(C)};x(-.088,.058,.108,.72,.68,-.35,.25,h),x(.082,.042,.115,.54,.72,.42,-.22,f),r.userData.restY=n-.015,r.userData.restRotZ=-.02,r.position.set(0,r.userData.restY,s+.04),r.rotation.z=r.userData.restRotZ}else if(e==="capybara"){let u=new ue({color:"#f5922f",roughness:.42}),h=new ue({color:"#ffae3d",roughness:.4});a(r,u,0,.115,0,.148,.122,.148),a(r,l,0,.232,0,.016,.012,.016),a(r,h,.01,.305,.008,.096,.082,.096),a(r,l,.01,.39,.008,.011,.022,.011),a(r,c,.068,.392,.02,.062,.015,.032).rotation.set(.12,-.25,.34),a(r,c,-.042,.386,-.005,.044,.013,.025).rotation.set(-.08,.35,-.45),r.userData.restY=n-.014,r.userData.restRotZ=.025,r.position.set(0,r.userData.restY,s+.02),r.rotation.z=r.userData.restRotZ}else{let u=new ue({color:"#fff0c7",roughness:.88}),h=new ue({color:"#54a8a2",roughness:.8}),f=new ue({color:"#f6a03d",roughness:.45}),d=new L(1,0,0),g=(p,v,_,y,b,T)=>{let w=new se(new Va(p,v,8,24),T);w.quaternion.setFromUnitVectors(new L(0,1,0),d),w.position.set(_,y,b),r.add(w)};g(.098,.4,0,.095,.04,u),g(.102,.37,0,.145,-.08,u);for(let p of[-.175,-.122])for(let v=0;v<2;v++){let _=new se(new Hi(v?.102:.098,.009,8,36),h);_.rotation.y=Math.PI/2,_.position.set(p,v?.145:.095,v?-.08:.04),r.add(_)}let x=a(r,f,.105,.325,-.04,.114,.1,.114);x.rotation.z=-.05;let m=a(r,c,.147,.422,-.026,.068,.017,.036);m.rotation.z=.32,r.userData.restY=n-.022,r.userData.restRotZ=e==="bear"?-.04:-.06,r.position.set(0,r.userData.restY,s-.02),r.rotation.z=r.userData.restRotZ}return r.visible=!1,r}var Tc=new L;function _i(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Tc.copy(t),Tc[n]=0,Tc.normalize();let l=.5*o/(o+a),u=1-Tc.angleTo(i)/c;return Math.sign(Tc[e])===1?u*l:a/(o+a)+l+l*(1-u)}var Ih=class i extends Ci{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=_i(x,l,"z","y",r,n),d[v+1]=1-_i(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-_i(x,l,"z","y",r,n),d[v+1]=1-_i(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-_i(x,l,"x","z",r,t),d[v+1]=_i(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-_i(x,l,"x","z",r,t),d[v+1]=1-_i(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-_i(x,l,"x","y",r,t),d[v+1]=1-_i(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=_i(x,l,"x","y",r,t),d[v+1]=1-_i(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var jS=(i,t,e)=>new L(i,t,e),$n=(i,t=.55,e=0)=>new ue({color:i,roughness:t,metalness:e});function Ph(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new ri(n);return r.colorSpace=qe,r.anisotropy=4,r}function tT(i,t,e=4){return Ph(512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);let o=s/e;for(let a=0;a<e;a++)for(let c=0;c<e;c++)n.fillStyle=i,n.fillRect(c*o+2,a*o+2,o-4,o-4),n.fillStyle="rgba(255,255,245,.27)",n.fillRect(c*o+3,a*o+3,o-6,2),n.fillStyle="rgba(54,82,68,.11)",n.fillRect(c*o+3,(a+1)*o-5,o-6,2)})}function cp(i){let t=new Te;i.add(t);function e(R,Z,K,J,j,dt=t,lt=!0){let xt=new se(R,Z);return xt.position.set(K,J,j),xt.castShadow=lt,xt.receiveShadow=lt,dt.add(xt),xt}function n(R,Z,K,J,j,dt,lt,xt=.06,Wt=t){return e(new Ih(J,j,dt,2,Math.min(xt,J/2,j/2,dt/2)),lt,R,Z,K,Wt)}function s(R,Z,K,J,j,dt,lt,xt=t){return e(new oi(J,j,dt,48),lt,R,Z,K,xt)}function r(R,Z,K,J,j,dt,lt,xt=t){let Wt=e(new Bn(1,20,14),lt,R,Z,K,xt);return Wt.scale.set(J,j,dt),Wt}function o(R,Z,K,J=t){return e(new Ii(new mi(R.map(j=>jS(...j))),24,Z,10,!1),K,0,0,0,J)}let a=$n("#79a99a"),c=$n("#aed6c2",.35),l=$n("#c19050",.29,.35),u=$n("#bc8655"),h=$n("#996a49"),f=$n("#8b6146"),d=$n("#e4bd86"),g=$n("#ab703e",.35),x=$n("#f7e6c8"),m=$n("#375f68"),p=$n("#5a8e76"),v=$n("#e7a185"),_=$n("#d2ad7f"),y=rx(t),b=e(new ci(15.6,5.85),new tn({map:sx(),toneMapped:!1}),0,2.22,-3.48,t,!1);b.castShadow=b.receiveShadow=!1;let T=new Te;t.add(T);let w=tT("#89bcab","#b9d1b6",4);w.wrapS=w.wrapT=zs,w.repeat.set(12,1),e(new Ci(25,1,.2),new ue({map:w,roughness:.45}),0,.28,-2.73,T),n(0,.82,-2.71,25,.12,.34,d,.052,T),n(2.37,.46,-2.62,.1,1.3,.11,u,.025,T),n(2.7,.46,-2.62,.1,1.3,.11,u,.025,T);let C=s(0,.003,0,1.64,1.58,.18,a,T);C.scale.z=.9;let S=s(0,.104,0,1.655,1.64,.065,c,T);S.scale.z=.9;let M=e(new Hi(1.35,.007,6,96),_,0,.162,0,T);M.rotation.x=Math.PI/2,M.scale.y=.9,Br(T,{castShadow:!0,receiveShadow:!0});let A=s(0,.145,0,1.52,1.52,.027,$n("#eed2a7"),t);A.scale.z=.9;let I=document.createElement("canvas");I.width=I.height=192;let D=I.getContext("2d"),N=new ri(I);N.generateMipmaps=!1,N.minFilter=ni;let z=!1,B=0;A.material.onBeforeCompile=R=>{R.uniforms.bathWet={value:N},R.vertexShader=`varying vec2 stoneUV;
`+R.vertexShader,R.vertexShader=R.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
stoneUV=vec2(.5)+vec2(position.x/3.04,position.z/3.04);`),R.fragmentShader=`varying vec2 stoneUV; uniform sampler2D bathWet;
`+R.fragmentShader,R.fragmentShader=R.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 puddle=texture2D(bathWet,stoneUV); float film=puddle.a; diffuseColor.rgb*=1.-film*.25; diffuseColor.rgb+=vec3(.016,.027,.028)*film; diffuseColor.rgb=mix(diffuseColor.rgb,puddle.rgb*.62,film*.34);`),R.fragmentShader=R.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.13,film);`)};function V(R,Z,K="rgba(154,100,60,.57)"){let J=(.5+R.x/3.04)*192,j=(.5-R.z/(3.04*.9))*192,dt=9+Math.random()*5,lt=D.createRadialGradient(J,j,0,J,j,dt);lt.addColorStop(0,Z?K:"rgba(180,218,208,.47)"),lt.addColorStop(.64,"rgba(176,199,176,.30)"),lt.addColorStop(1,"rgba(160,197,188,0)"),D.fillStyle=lt,D.fillRect(J-dt,j-dt,dt*2,dt*2),z=!0}function F(R){R-B>.42&&(D.globalCompositeOperation="destination-out",D.fillStyle="rgba(0,0,0,.038)",D.fillRect(0,0,192,192),D.globalCompositeOperation="source-over",B=R,z=!0),z&&(N.needsUpdate=!0,z=!1)}let G=Ph(128,128,R=>{let Z=R.createRadialGradient(64,64,4,64,64,62);Z.addColorStop(0,"rgba(66,52,36,.44)"),Z.addColorStop(.45,"rgba(72,56,39,.28)"),Z.addColorStop(.76,"rgba(77,62,44,.11)"),Z.addColorStop(1,"rgba(77,62,44,0)"),R.fillStyle=Z,R.fillRect(0,0,128,128)}),O=e(new ci(2.15,2.15),new tn({map:G,transparent:!0,depthWrite:!1,opacity:.96}),0,.168,0,t,!1);O.rotation.x=-Math.PI/2;let X=new Te;t.add(X),o([[-2.25,-.08,-.9],[-2.25,.85,-.9],[-2.25,1.18,-.9],[-2.14,1.31,-.87],[-1.91,1.32,-.79],[-1.8,1.26,-.67],[-1.8,1.14,-.62]],.055,l,X),s(-1.8,1.14,-.62,.069,.084,.095,l,X),s(-2.25,.67,-.9,.085,.085,.13,l,X),o([[-2.25,.76,-.9],[-2.25,.76,-.67]],.046,l,X),e(new Hi(.127,.031,8,28),m,-2.25,.76,-.64,X);for(let R=0;R<3;R++){let Z=R*Math.PI*2/3;o([[-2.25,.76,-.64],[-2.25+.112*Math.cos(Z),.76+.112*Math.sin(Z),-.64]],.021,m,X)}r(-2.25,.76,-.607,.04,.04,.018,x,X),Br(X,{castShadow:!0,receiveShadow:!0});let $=new Te;t.add($);let rt=2.04,at=-.7;n(rt,-.02,at,.9,.13,.76,u,.08,$),s(rt,.22,at,.37,.314,.58,u,$);for(let R=0;R<14;R++){let Z=R*Math.PI/7;o([[rt+.316*Math.cos(Z),-.022,at+.316*Math.sin(Z)],[rt+.364*Math.cos(Z),.5,at+.364*Math.sin(Z)]],.006,h,$)}for(let R of[.06,.394]){let Z=e(new Hi(R>.3?.357:.326,.019,8,44),l,rt,R,at,$);Z.rotation.x=Math.PI/2}s(rt,.516,at,.354,.354,.018,f,$);for(let R=0;R<2;R++){let Z=n(rt+.03,.562+R*.107,at,.63,.125,.45,R?x:v,.057,$);Z.rotation.y=-.13+R*.23}for(let R of[-.19,-.145])n(rt+R,.681,at+.013,.021,.124,.458,a,.008,$).rotation.y=.1;Br($,{castShadow:!0,receiveShadow:!0});let ft=new Te;t.add(ft),n(2.43,1.06,-2.46,1.45,.09,.5,u,.025,ft),n(2.03,1.34,-2.42,.255,.46,.22,g,.062,ft),n(2.03,1.34,-2.3,.185,.2,.018,x,.012,ft);let Y=Ph(128,144,R=>{R.fillStyle="#f9e3bb",R.fillRect(0,0,128,144),R.strokeStyle="#688e81",R.lineWidth=4,R.strokeRect(8,8,112,128),R.fillStyle="#d48c71";for(let Z=0;Z<5;Z++){let K=Z*Math.PI*2/5;R.beginPath(),R.ellipse(64+18*Math.sin(K),60+18*Math.cos(K),11,16,-K,0,Math.PI*2),R.fill()}R.fillStyle="#e8be70",R.beginPath(),R.arc(64,60,9,0,Math.PI*2),R.fill(),R.fillStyle="#769b87",R.fillRect(36,101,56,4),R.fillRect(46,113,36,3)}),st=e(new ci(.174,.19),new ue({map:Y}),2.03,1.34,-2.289,ft,!1);st.receiveShadow=!0,s(2.03,1.6,-2.42,.052,.056,.082,m,ft),n(2.07,1.66,-2.42,.18,.053,.073,m,.022,ft),s(2.75,1.26,-2.43,.134,.105,.33,c,ft);for(let R=0;R<6;R++){let Z=(R-2.5)*.096,K=1.72+R%3*.093;o([[2.75,1.4,-2.43],[2.75+Z*.55,1.61,-2.43],[2.75+Z,K,-2.43+.05*Math.sin(R)]],.014,p,ft);let J=r(2.75+Z,K,-2.43,.073,.153,.038,R%2?p:a,ft);J.rotation.z=-Z*2.6}Br(ft,{castShadow:!0,receiveShadow:!0});let Mt=Ph(384,200,(R,Z,K)=>{R.fillStyle="#537882",R.fillRect(0,0,Z,K),R.strokeStyle="#dedcc1",R.lineWidth=2,R.strokeRect(7,6,Z-14,K-13),R.lineWidth=5,R.lineCap="round";for(let J=0;J<3;J++)R.beginPath(),R.moveTo(170+J*19,90),R.bezierCurveTo(153+J*19,70,183+J*19,65,168+J*19,45),R.stroke();R.beginPath(),R.ellipse(190,106,42,12,0,0,Math.PI),R.stroke(),R.beginPath(),R.moveTo(155,125),R.quadraticCurveTo(190,137,225,125),R.stroke();for(let J=0;J<120;J++)R.fillStyle=J%2?"#ffffff08":"#16251b08",R.fillRect(J*3.2,0,1,K)}),It=new ue({map:Mt,color:16777215,roughness:.94}),Tt=new Te;t.add(Tt);for(let R=0;R<3;R++){let Z=new Ci(.445,.68,.035),K=Z.attributes.uv;for(let j=0;j<K.count;j++)K.setX(j,K.getX(j)*.325+R/3);let J=e(Z,It,R*.465,0,0,Tt);J.rotation.z=(R-1)*.01}Br(Tt,{castShadow:!0,receiveShadow:!0});let Ht=n(-2.31,2.995,-2.48,1.69,.08,.1,u,.04,t),fe=n(-2.96,1.75,-2.53,.095,2.52,.11,u,.04,t);return Tt.position.set(-2.78,2.64,-2.44),{contact:O,useBackdrop(){for(let R of t.children)R!==O&&R!==A&&(R.visible=!1)},wetAt:V,updateContact(R,Z,K,J,j=0){O.position.set(R,.168,Z);let dt=1+j*.45;O.scale.set(K*dt,J*dt,1),O.material.opacity=Math.max(.22,.96-j*.85)},tick(R){y.tick(R),F(R)},layout(R){y.layout(R);let Z=un.smoothstep(1.4-R,0,.78);X.position.x=Z*.68,$.position.x=-Z*.62,ft.position.x=-Z*.9,Tt.position.x=-2.78+Z*.85,Ht.position.x=Tt.position.x+.465,fe.position.x=Ht.position.x-.68,Tt.position.y=2.64+Z*.1,Ht.position.y=Tt.position.y+.355}}}var eT=[{url:"art/courtyard-near.webp",w:5,h:9},{url:"art/courtyard-middle.webp",w:7,h:7},{url:"art/courtyard-wide.webp",w:15,h:6}],wc=(i,t,e)=>Math.max(t,Math.min(e,i)),up=new Uint8ClampedArray(4097);for(let i=0;i<up.length;i++){let t=i/2048,e=wc(t*(2.51*t+.03)/(t*(2.43*t+.59)+.14),0,1);up[i]=255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}var lp=i=>up[wc(Math.round(i*2048),0,4096)],Ac=class{constructor(t){if(this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),!this.ctx)throw new Error("2D canvas unavailable");this.buffers=new WeakMap,this.skinNoise=new WeakMap,this.textures=new Map,this.combined=new $t,this.viewProjection=new $t,this.normalMatrix=new oe,this.instance=new $t,this.instanceWorld=new $t,this.tint=new ie,this.mudLight=new ie("#915030"),this.mudDark=new ie("#472213"),this.last=0}setSize(t,e){this.aspect=t/e;let n=Math.min(devicePixelRatio,1.3,600/Math.max(t,e));this.width=this.canvas.width=Math.max(1,Math.round(t*n)),this.height=this.canvas.height=Math.max(1,Math.round(e*n)),this.frame=this.ctx.createImageData(this.width,this.height),this.depth=new Float32Array(this.width*this.height),this.plateKey=""}background(t){let e=eT[this.aspect<.8?0:this.aspect<1.36?1:2],n=this.textures.get(e);n||(n=new Image,n.src=e.url,this.textures.set(e,n));let s=e.url+"/"+t.zoom.toFixed(2)+"/"+n.naturalWidth;if(s!==this.plateKey){let r=this.ctx,o=this.width,a=this.height,c=a*t.zoom/(t.top-t.bottom);r.fillStyle="#a4d6ce",r.fillRect(0,0,o,a),n.naturalWidth&&r.drawImage(n,(o-e.w*c)/2,(a-e.h*c)/2,e.w*c,e.h*c),this.base=r.getImageData(0,0,o,a).data,this.plateKey=s}this.frame.data.set(this.base),this.depth.fill(1/0)}render(t,e){let n=performance.now();if(n-this.last<31)return;this.last=n,this.background(e),t.updateMatrixWorld(),e.updateMatrixWorld(),this.viewProjection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.pig?.config&&(this.mudLight.set(this.pig.config.mudLight),this.mudDark.set(this.pig.config.mudDark));let s;if(t.traverseVisible(r=>{if(r.userData.film){s=r;return}if(r.isMesh){if(!r.isInstancedMesh){this.mesh(r,r.matrixWorld,r.material.color);return}for(let o=0;o<r.count;o++)r.getMatrixAt(o,this.instance),this.instance.elements[0]!==0&&(this.instanceWorld.multiplyMatrices(r.matrixWorld,this.instance),r.instanceColor?r.getColorAt(o,this.tint):this.tint.copy(r.material.color),this.mesh(r,this.instanceWorld,this.tint))}}),this.ctx.putImageData(this.frame,0,0),s){let r=new L;for(let o=0;o<s.count;o++){s.getMatrixAt(o,this.instance),r.setFromMatrixPosition(this.instance).project(e);let a=(r.x+1)*this.width/2,c=(1-r.y)*this.height/2;if(a<0||c<0||a>=this.width||c>=this.height||r.z>this.depth[(c|0)*this.width+(a|0)]+.001)continue;let l=this.height*e.zoom/(e.top-e.bottom)*Math.hypot(...this.instance.elements.slice(0,3));l>.5&&this.ctx.drawImage(s.userData.film,a-l,c-l,2*l,2*l)}}}mesh(t,e,n){let s=t.geometry,r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,c=s.attributes.grime,l=s.attributes.lather,u=this.combined.multiplyMatrices(this.viewProjection,e).elements,h=this.normalMatrix.getNormalMatrix(e).elements,f=t.material,d=this.width,g=this.height,x=this.buffers.get(s);x||(x=new Float32Array(r.count*6),this.buffers.set(s,x));let m=this.pig?.scanPulse?.value||0,p=this.pig?.scanTime?.value||0,v=this.mudLight,_=this.mudDark,y=this.skinNoise.get(s);if(c&&!y){y=new Float32Array(r.count);for(let w=0;w<r.count;w++)y[w]=Math.sin(r.getX(w)*18+3*Math.sin(r.getZ(w)*8.5)+r.getY(w)*9);this.skinNoise.set(s,y)}for(let w=0;w<r.count;w++){let C=r.getX(w),S=r.getY(w),M=r.getZ(w),A=o?o.getX(w):0,I=o?o.getY(w):1,D=o?o.getZ(w):0,N=a?a.getX(w):n.r,z=a?a.getY(w):n.g,B=a?a.getZ(w):n.b,V=0,F=0,G=0;if(c&&this.pig){let rt=c.getX(w),at=l?l.getX(w):0,ft=this.pig.hit.value,Y=this.pig.force.value,st=this.pig.pressDepth.value,Mt=(C-ft.x)**2+(S-ft.y)**2+(M-ft.z)**2,It=.025*rt+.042*at;Y>.002&&Mt<.9&&(It+=Y*(-st*Math.exp(-15*Mt)+st*.24*Math.exp(-88*(Math.sqrt(Mt)-.3)**2)));let Tt=wc((rt-.032)/.168,0,1),Ht=Tt*Tt*(3-2*Tt),fe=wc(rt*.8+.1+.1*y[w],0,1),R=v.r+(_.r-v.r)*fe,Z=v.g+(_.g-v.g)*fe,K=v.b+(_.b-v.b)*fe;if(N+=(R-N)*Ht,z+=(Z-z)*Ht,B+=(K-B)*Ht,at>.04){let J=wc((at-.04)/.3,0,1);N+=(.95-N)*J*.92,z+=(.98-z)*J*.92,B+=(1-B)*J*.92}if(m>.01&&rt>.03){let J=m*(.7+.3*Math.sin(p*13.5));V+=1*J,F+=.68*J,G+=.1*J}C+=this.pig.earFlex.value*un.smoothstep(S,.61,1.55)*(.7+.3*Math.sign(C)),S+=this.pig.sniff.value*un.smoothstep(M,.96,1.44),C+=A*It,S+=I*It,M+=D*It}let O=1,X=0;if(!f.isMeshBasicMaterial){let rt=h[0]*A+h[3]*I+h[6]*D,at=h[1]*A+h[4]*I+h[7]*D,ft=h[2]*A+h[5]*I+h[8]*D,Y=1/(Math.sqrt(rt*rt+at*at+ft*ft)||1);rt*=Y,at*=Y,ft*=Y;let st=Math.max(0,-.42*rt+.75*at+.51*ft);O=.36+.15*at+.85*st+.14*Math.max(0,.6*rt+.5*at-.62*ft),X=(.15+(s.attributes.wetness?.getX(w)||0)*.16)*Math.pow(Math.max(0,-.27*rt+.56*at+.78*ft),36)}let $=w*6;x[$]=(u[0]*C+u[4]*S+u[8]*M+u[12]+1)*d*.5,x[$+1]=(1-u[1]*C-u[5]*S-u[9]*M-u[13])*g*.5,x[$+2]=u[2]*C+u[6]*S+u[10]*M+u[14],x[$+3]=lp(N*O*1.09+X+V),x[$+4]=lp(z*O+X*.96+F),x[$+5]=lp(B*O*.96+X*.9+G)}let b=s.index?.array,T=b?b.length:r.count;for(let w=0;w<T;w+=3)this.triangle(x,(b?b[w]:w)*6,(b?b[w+1]:w+1)*6,(b?b[w+2]:w+2)*6,f.opacity,f.side===en)}triangle(t,e,n,s,r,o){let a=t[e],c=t[e+1],l=t[n]-a,u=t[n+1]-c,h=t[s]-a,f=t[s+1]-c,d=l*f-u*h;if((o?Math.abs(d):-d)<.002)return;let g=this.width,x=this.height,m=1/d,p=Math.max(0,Math.ceil(Math.min(a,a+l,a+h)-.5)),v=Math.min(g-1,Math.floor(Math.max(a,a+l,a+h)-.5)),_=Math.max(0,Math.ceil(Math.min(c,c+u,c+f)-.5)),y=Math.min(x-1,Math.floor(Math.max(c,c+u,c+f)-.5)),b=f*m,T=-u*m,w=this.frame.data,C=this.depth;for(let S=_;S<=y;S++){let M=((p+.5-a)*f-(S+.5-c)*h)*m,A=((S+.5-c)*l-(p+.5-a)*u)*m;for(let I=p,D=S*g+p;I<=v;I++,D++,M+=b,A+=T){let N=1-M-A;if(M<0||A<0||N<0)continue;let z=N*t[e+2]+M*t[n+2]+A*t[s+2];if(z>=C[D])continue;C[D]=z;let B=D*4;for(let V=0;V<3;V++){let F=N*t[e+3+V]+M*t[n+3+V]+A*t[s+3+V];w[B+V]+=r*(F-w[B+V])}}}}};var ax="bath-beta28-sound-v1",cx=[523.25,587.33,659.25,783.99,880];function lx(){let i,t,e,n,s,r,o,a,c=!1,l=!0;try{l=localStorage.getItem(ax)!=="off"}catch{}let u="shower",h=0,f=0,d=0,g=0,x=!1;function m(A=10,I=45){if(!x)return;let D=performance.now();if(!(D-g<I)){g=D;try{let N=typeof globalThis<"u"&&(globalThis.wx||globalThis.tt);if(N&&typeof N.vibrateShort=="function"){N.vibrateShort({type:Array.isArray(A)||A>12?"medium":"light"});return}if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;navigator.vibrate(A)}}catch{}}}function p(){if(x=!0,!i){let A=window.AudioContext||window.webkitAudioContext;if(!A)return;i=new A,t=i.createGain(),t.gain.value=l?.28:0,t.connect(i.destination);let I=i.sampleRate*2,D=i.createBuffer(1,I,i.sampleRate),N=D.getChannelData(0),z=0;for(let at=0;at<I;at++)z=.86*z+.14*(Math.random()*2-1),N[at]=z*2.9;let B=i.createBufferSource();B.buffer=D,B.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=1800,n.Q.value=.7,e=i.createGain(),e.gain.value=0,B.connect(n),n.connect(e),e.connect(t),B.start();let V=i.createBuffer(1,I,i.sampleRate),F=V.getChannelData(0),G=0,O=0,X=0;for(let at=0;at<I;at++){let ft=Math.random()*2-1;G=.997*G+ft*.029,O=.985*O+ft*.032,X=.95*X+ft*.048,F[at]=(G+O+X+ft*.18)*1.45}let $=i.createBufferSource();$.buffer=V,$.loop=!0,r=i.createBiquadFilter(),r.type="bandpass",r.frequency.value=2600,r.Q.value=1.1,s=i.createGain(),s.gain.value=0,$.connect(r),r.connect(s),s.connect(t),$.start();let rt=i.createBufferSource();rt.buffer=V,rt.loop=!0,a=i.createBiquadFilter(),a.type="highpass",a.frequency.value=3400,o=i.createGain(),o.gain.value=0,rt.connect(a),a.connect(o),o.connect(t),rt.start()}i.state==="suspended"&&i.resume().catch(()=>{})}function v(A,I,D,N=0,z=.16,B="sine"){if(!i||!l)return;let V=i.currentTime+N,F=i.createOscillator(),G=i.createGain();F.type=B,F.frequency.setValueAtTime(Math.max(40,A),V),F.frequency.exponentialRampToValueAtTime(Math.max(40,I),V+D),G.gain.setValueAtTime(8e-4,V),G.gain.exponentialRampToValueAtTime(Math.max(.001,z),V+Math.min(.014,D*.25)),G.gain.exponentialRampToValueAtTime(8e-4,V+D),F.connect(G),G.connect(t),F.start(V),F.onended=()=>{F.disconnect(),G.disconnect()},F.stop(V+D+.02)}function _(A,I,D){let N=.92+Math.random()*.16;if(A==="capybara"){let F=136*N;v(F,F*(I==="face"?1.12:1.05),D?.14:.2,0,.16,"sine"),(D||Math.random()>.5)&&v(F*1.05,F*.94,.15,.1,.09,"triangle");return}if(A==="lamb"){[0,.075,.15].forEach((F,G)=>v(335*N,(G===2?254:405)*N,.09,F,.085,"triangle"));return}if(A==="panda"){v(475*N,710*N,.09,0,.1,"sine"),v(685*N,420*N,.12,.08,.09,"triangle");return}let z=({bear:168,rabbit:620,dumpling:216,ginger:380,pig:283}[A]||283)*N,B=I==="face",V=B?1.34:1.13;v(z,z*V,D?.105:.15,0,A==="rabbit"?.095:.16,A==="bear"?"sine":"triangle"),(B||Math.random()>.42)&&v(z*V,z*(B?.89:1.28),.12,.09,.1)}function y(A,I=u){if(u=I,!i||!e){c=A;return}let D=i.currentTime;if(!A){c=!1,e.gain.setTargetAtTime(0,D,.02),s.gain.setTargetAtTime(0,D,.018),o.gain.setTargetAtTime(0,D,.02);return}c=!0,I==="jet"?(e.gain.setTargetAtTime(.42,D,.028),s.gain.setTargetAtTime(.58,D,.024),o.gain.setTargetAtTime(0,D,.02),n.frequency.setTargetAtTime(2450,D,.04),r.frequency.setTargetAtTime(3400,D,.04),r.Q.setTargetAtTime(1.85,D,.04)):I==="foam"?(e.gain.setTargetAtTime(.08,D,.035),s.gain.setTargetAtTime(.1,D,.035),o.gain.setTargetAtTime(.32,D,.035),n.frequency.setTargetAtTime(950,D,.05),a.frequency.setTargetAtTime(3200,D,.05)):(e.gain.setTargetAtTime(.46,D,.035),s.gain.setTargetAtTime(.28,D,.035),o.gain.setTargetAtTime(0,D,.02),n.frequency.setTargetAtTime(1850,D,.05),r.frequency.setTargetAtTime(2350,D,.05),r.Q.setTargetAtTime(.95,D,.05))}function b(A,I=0,D=u,N=!1){if(!i||!c||!l)return;let z=i.currentTime,B=Math.min(900,I*260);if(D==="foam"){if(a.frequency.setTargetAtTime(2900+B*1.1,z,.04),A==="body"&&z-d>.135){d=z;let O=720+Math.random()*520;v(O,O*1.48,.038,0,.042,"sine")}return}let V=D==="jet",F=A==="body"?V?2650:1950:A==="pool"?2300:A==="stone"?2900:1450,G=A==="body"?V?3650:2500:A==="pool"?2950:A==="stone"?3900:1900;if(n.frequency.setTargetAtTime(F+B*.7,z,.045),r.frequency.setTargetAtTime(G+B,z,.045),N&&z-f>.105){f=z;let O=680+Math.random()*680;v(O,O*1.72,.045,0,.068,"sine"),v(O*1.5,O*2.2,.032,.012,.032,"triangle"),m(6,75)}else A!=="air"&&z-h>(V?.15:.24)&&(h=z,A==="pool"?v(640+Math.random()*140,260,.065,0,.042):A==="body"?v((V?440:360)+Math.random()*80,230,.055,0,V?.05:.034):v(780+Math.random()*160,480,.052,0,.038))}function T(A=!1){if(!i||!l)return;let I=i.currentTime;if(!A&&I-f<.07)return;f=I;let D=A?3:1;for(let N=0;N<D;N++){let z=580+Math.random()*720;v(z,z*1.65,.055,N*.032,A?.078:.052,"sine")}}function w(A){if(!i||!l)return;let I=cx[Math.max(0,Math.min(cx.length-1,A))];v(I,I*1.004,.42,0,.21,"sine"),v(I*2,I*2.008,.26,.015,.095,"triangle"),v(I*3,I*3.01,.16,.03,.04,"sine"),m([14,34,18],20)}function C(){!i||!l||(v(440,880,.22,0,.11,"sine"),v(659.25,1318.5,.28,.08,.085,"triangle"),m([10,36,10],20))}function S(){[523.25,659.25,783.99,1046.5,1318.5].forEach((A,I)=>{v(A,A*1.006,.52,I*.095,.18,"sine"),v(A*2,A*2.005,.28,I*.095+.01,.06,"triangle")}),m([18,42,22,42,34],10)}function M(){p(),l=!l;try{localStorage.setItem(ax,l?"on":"off")}catch{}return t&&t.gain.setTargetAtTime(l?.28:0,i.currentTime,.02),l}return{init:p,voice:_,water:y,modulate:b,pop:T,chime:w,scan:C,win:S,haptic:m,toggle:M,get enabled(){return l},impact(A){b(A,0,u,!1)}}}var ve=()=>new L,Ks=new L(0,1,0),hp=2.39996323,qi=19,Dh=3;function nT(i){return(i.x/1.64)**2+(i.z/1.47)**2<1?.17:-.055}function iT(i){return i.isMesh&&!i.isInstancedMesh&&!i.material.transparent&&i.geometry.type!=="PlaneGeometry"}function sT(){let i=new Qa(1,0),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e);t.setXYZ(e,n*.42,s*1.15,r*.42)}return i.computeVertexNormals(),i}function ux(i,t,e){let n=t.contact.parent,s=new Te;i.add(s),s.visible=!1;let r=new ue({color:"#398c86",roughness:.24,metalness:.14}),o=new ue({color:"#1b5f66",roughness:.28,metalness:.18}),a=new ue({color:"#dfa959",roughness:.22,metalness:.56}),c=new ue({color:"#204c52",roughness:.34}),l=new ue({color:"#fff3d6",roughness:.32}),u=new ue({color:"#ffbdd4",roughness:.26}),h=(ot,ut,Nt,Rt,Bt,Vt)=>{let qt=new se(new oi(ut,Nt,Rt,20),Vt);return qt.position.y=Bt,ot.add(qt),qt},f={shower:[qi,.112,.018],jet:[7,.021,.14],foam:[9,.074,.043]},d=new Te;s.add(d),e&&(h(d,.148,.08,.15,-.08,r),h(d,.152,.146,.04,-.01,a),h(d,.138,.138,.012,.012,c));let g=[];for(let ot=0;ot<qi;ot++){let ut=ot===0?0:Math.sqrt(ot/(qi-1)),Nt=ot*hp,Rt=Math.cos(Nt)*ut,Bt=Math.sin(Nt)*ut;if(g.push([Rt,Bt]),e){let Vt=new se(new Bn(.009,6,5),a);Vt.position.set(Rt*.112,.018,Bt*.112),Vt.scale.y=.38,d.add(Vt)}}if(!e){let[,ot,ut]=f.shower,Nt=.012,Rt=.0124,Bt=.142,Vt=new Co;Vt.absarc(0,0,Bt,0,Math.PI*2,!1);for(let[et,Qt]of g){let pe=new xr;pe.absarc(et*ot,-Qt*ot,Rt,0,Math.PI*2,!0),Vt.holes.push(pe)}let qt=new Ka(Vt,{depth:Nt,bevelEnabled:!1,curveSegments:5});qt.rotateX(-Math.PI/2),qt.translate(0,ut-Nt,0),d.add(new se(qt,a));let Kt=new se(new oi(.151,.14,.037,20,1,!0),r);Kt.position.y=ut-.019,d.add(Kt);let re=new se(new _r(.128,.149,24),o);re.rotation.x=Math.PI/2,re.position.y=ut-Nt-.004,d.add(re)}let x=new Te;x.visible=!1,s.add(x),h(x,.044,.068,.14,.06,a),h(x,.074,.098,.18,-.08,r),h(x,.108,.105,.048,-.17,a);let m=new Te;m.visible=!1,s.add(m),h(m,.115,.078,.14,-.06,l),h(m,.122,.118,.036,.01,u),h(x,.039,.039,.013,.134,c),h(m,.102,.102,.016,.037,c);for(let[ot,ut]of[[x,"jet"],[m,"foam"]]){let[Nt,Rt,Bt]=f[ut];for(let Vt=0;Vt<Nt;Vt++){let[qt,Kt]=g[Vt],re=new se(new Bn(.009,6,5),ut==="foam"?u:l);re.position.set(qt*Rt,Bt,Kt*Rt),re.scale.y=.32,ot.add(re)}}let p=new Te;s.add(p),h(p,.063,.056,.303,0,r),h(p,.064,.063,.027,.148,a),h(p,.067,.059,.04,-.148,a);for(let ot=-1;ot<=1;ot++)h(p,.064,.064,.017,ot*.072,o);let v=new se(new oi(1,.83,1,12),r),_=new se(new Bn(1,12,8),a);s.add(v,_);let y=new se(new Ii(new mi([ve(),new L(.13,-.23,.08),new L(.52,-.57,.16),new L(2.7,-1.42,.49)]),18,.024,7,!1),r);s.add(y);let b=new _r(.86,1,32);b.rotateX(-Math.PI/2);let T=new tn({color:"#d8ffff",transparent:!0,opacity:.3,side:en,depthWrite:!1}),w=new se(b,T);w.visible=!1,e&&i.add(w);let C=document.createElement("canvas");C.width=C.height=64;let S=C.getContext("2d"),M=S.createRadialGradient(32,32,0,32,32,31);M.addColorStop(0,"rgba(244,255,255,.76)"),M.addColorStop(.38,"rgba(220,248,250,.36)"),M.addColorStop(1,"rgba(205,245,248,0)"),S.fillStyle=M,S.fillRect(0,0,64,64);let A=new ri(C),I=[];if(e)for(let ot=0;ot<24;ot++){let ut=new gr(new ks({map:A,transparent:!0,depthWrite:!1,opacity:.18}));ut.visible=!1,i.add(ut),I.push({o:ut,life:0,origin:ve(),drift:ve(),span:.3,scale:.1})}let D=0;function N(ot,ut,Nt){let Rt=new Ba(ot,ut,Nt);return Rt.frustumCulled=!1,Rt.instanceMatrix.setUsage(wr),Rt.count=0,i.add(Rt),Rt}let z=new tn({color:"#b4e8f2",transparent:!0,opacity:.52,depthWrite:!1}),B=new tn({color:"#ebfeff",transparent:!0,opacity:.86,depthWrite:!1}),V=N(new oi(.84,1,1,6,1),z,qi*Dh+4),F=N(new oi(.38,1,1,5,1),B,qi*3+6),G=e?null:N(new oi(.7,1,1,8),new tn({color:"#b4e8f2"}),qi),O=N(new Bn(1,7,6),new ue({roughness:.16,metalness:.12,transparent:!0,opacity:.84}),200),X=document.createElement("canvas");X.width=X.height=96;let $=X.getContext("2d"),rt=$.createRadialGradient(47,45,3,48,48,46);for(let[ot,ut]of[[0,"rgba(245,255,255,.05)"],[.6,"rgba(196,235,244,.09)"],[.84,"rgba(147,239,237,.30)"],[.95,"rgba(236,194,252,.75)"],[1,"rgba(236,250,255,.1)"]])rt.addColorStop(ot,ut);$.fillStyle=rt,$.beginPath(),$.arc(48,48,46,0,Math.PI*2),$.fill();for(let[ot,ut,Nt,Rt,Bt]of[[41,3.4,4.5,"#fff8ef",3.8],[42,.45,1.4,"#ffd7be",2.8],[39,1.32,2.4,"#9ef7ff",2.8],[41,4.7,5.5,"#fbd4ff",1.8]])$.strokeStyle=Rt,$.lineWidth=Bt,$.lineCap="round",$.beginPath(),$.arc(48,48,ot,ut,Nt),$.stroke();$.fillStyle="white",$.beginPath(),$.ellipse(30,25,7,3.6,-.65,0,Math.PI*2),$.fill();let at=new ri(X);at.colorSpace=qe;let ft=64,Y=new Ze,st=ve(),Mt={point:ve()},It=ve(),Tt=N(new ci(2,2),new tn({map:at,transparent:!0,depthWrite:!1,toneMapped:!1}),ft);Tt.userData.film=X;let Ht=null,fe=-1,R=N(sT(),new tn({color:"#ffe475",transparent:!0,opacity:.96,depthWrite:!1}),72),Z=new _r(.9,1,36);Z.rotateX(-Math.PI/2);let K=N(Z,new tn({color:"#c6f6df",side:en,transparent:!0,opacity:.5,depthWrite:!1}),40),J=new Ga(1,24);J.rotateX(-Math.PI/2);let j=N(J,new ue({color:"#80978a",side:en,roughness:.14,metalness:.16,transparent:!0,opacity:.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),56),dt=document.createElement("canvas");dt.width=128,dt.height=192;let lt=dt.getContext("2d"),xt=7841,Wt=()=>(xt=xt*16807%2147483647)/2147483647;for(let ot=0;ot<280;ot++){let ut=Wt()*128,Nt=Wt()*192;lt.strokeStyle="rgba(218,250,255,"+(.1+Wt()*.25)+")",lt.lineWidth=.5+Wt()*1.1,lt.beginPath(),lt.moveTo(ut,Nt),lt.quadraticCurveTo(ut+.5,Nt+5,ut+.7,Nt+8+Wt()*24),lt.stroke()}let jt=new ri(dt);jt.wrapT=zs;let U=new tn({map:jt,transparent:!0,opacity:.52,depthWrite:!1,side:en}),E=new se(new oi(1,.34,1,22,3,!0),U);E.visible=!1,e&&i.add(E);let q=[],nt=[],ht=null,it=-1;function zt(ot){if(Math.abs(ot-it)<.001)return;it=ot,ht&&(ht.geometry.dispose(),ht.material.dispose()),q.length=nt.length=0;let ut=[],Nt=[];n.traverse(Bt=>{if(!iT(Bt))return;let Vt=Bt;for(;Vt&&Vt!==n&&!Vt.userData.sprayMover;)Vt=Vt.parent;if(Vt?.userData.sprayMover){nt.push(Bt);return}let qt=Bt.geometry,Kt=qt.attributes.position,re=ut.length/3,et=ve();for(let Qt=0;Qt<Kt.count;Qt++)et.fromBufferAttribute(Kt,Qt).applyMatrix4(Bt.matrixWorld),ut.push(et.x,et.y,et.z);if(qt.index)for(let Qt of qt.index.array)Nt.push(re+Qt);else for(let Qt=0;Qt<Kt.count;Qt++)Nt.push(re+Qt)});let Rt=new Oe;Rt.setAttribute("position",new ce(ut,3)),Rt.setIndex(Nt),Rt.boundsTree=new Nr(Rt),ht=new se(Rt,new tn({side:en})),ht.raycast=Eh,q.push(ht,...nt)}let vt=new br;vt.firstHitOnly=!0;let Lt=ve(),Pt=ve(),gt=ve(),Ct=ve(),Jt=ve(),kt=ve(),wt=ve(),ee=ve(),k=ve(),_t=ve(),bt=ve(0,0,-1),Ut=ve(),pt=ve(),ct=ve(),Ft=ve(),ne=ve(),Ne=ve(),ge=new Ze,hi=new Ze,Qn=ve(0,0,1),_e=new dn,jn=new ie,qr=new oe,bi=Array.from({length:qi},()=>({start:ve(),end:ve(),n:ve(),kind:"air",path:Array.from({length:Dh+1},ve),pieces:0})),Ts=ve(),ws=ve(),nr=[],ir=new L(0,1,0),Yr=[],la=[],Yc=[],ua=[],Zc=[],jh=0,tf=0,ef=0,P=0,W=0,Q=0,tt=-1,H={kind:"air",point:ve(),normal:ve(0,1,0)},yt="shower",At="#a67b52",Ot="rgba(154,100,60,.57)";function Dt(ot,ut,Nt,Rt){ot[ut%Nt]=Rt}function Zt(ot,ut,Nt,Rt,Bt){vt.set(ot,ut),vt.near=2e-5,vt.far=Nt,nr.length=0,vt.intersectObject(Rt,!1,nr),Bt&&q.length&&vt.intersectObjects(q,!1,nr);let Vt=nr[0],qt=Vt?Vt.distance:Nt,Kt=Vt?Vt.object===Rt?"body":"solid":"air";if(Vt?(qr.getNormalMatrix(Vt.object.matrixWorld),ee.copy(Vt.face.normal).applyNormalMatrix(qr).normalize(),ee.dot(ut)>0&&ee.negate()):ee.copy(ir),ut.y<-.001)for(let re of[.171,-.055]){let et=(re-ot.y)/ut.y;if(et<=.006||et>=qt)continue;k.copy(ot).addScaledVector(ut,et);let Qt=(k.x/1.64)**2+(k.z/1.47)**2<=1;re>0&&!Qt||re<0&&Qt||(qt=et,Kt=re>0?"stone":"pool",ee.copy(ir))}return k.copy(ot).addScaledVector(ut,qt),Kt}function te(ot,ut,Nt,Rt,Bt,Vt,qt,Kt,re,et="shower",Qt=!1){yt=et;let pe=(ut.top-ut.bottom)/ut.zoom,be=(ut.right-ut.left)/ut.zoom;function fi(Rs,Xe,$c,Kc){return Rs.copy(ut.position).addScaledVector(Kt,Kc).addScaledVector(Vt,(Xe/Nt-.5)*be).addScaledVector(qt,(.5-$c/Rt)*pe)}fi(Pt,ot.aimX,ot.aimY,12.5);let Es=Zt(Pt,Kt,10.5,Bt,!0);wt.copy(k),Es==="air"&&wt.copy(Pt).addScaledVector(Kt,Math.max(2.2,Math.min(6.2,-Pt.z/Kt.z)));let ha=Math.max(11,Math.min(14.3,Pt.copy(wt).sub(ut.position).dot(Kt)-.86));fi(Ut,ot.x,ot.y,ha-.1),fi(pt,ot.headX,ot.headY,ha);let Pe=ot.radius*pe/Rt/.154;bt.copy(wt).sub(pt).normalize(),ge.setFromUnitVectors(Ks,bt),Ct.set(1,0,0).applyQuaternion(ge),Jt.set(0,0,1).applyQuaternion(ge);let Oi=et==="jet",fa=et==="foam",Zr=Oi?x:fa?m:d;d.visible=et==="shower",x.visible=Oi,m.visible=fa,Zr.position.copy(pt),Zr.quaternion.copy(ge),Zr.scale.setScalar(Pe),p.position.copy(Ut),ct.copy(pt).sub(Ut).normalize(),p.quaternion.setFromUnitVectors(Ks,ct),p.scale.setScalar(Pe),ne.copy(pt).addScaledVector(bt,-.09*Pe);let Cs=!e&&et==="shower";Cs&&(Ft.copy(ct).negate().addScaledVector(bt,ct.dot(bt)).normalize(),ne.copy(pt).addScaledVector(Ft,.139*Pe).addScaledVector(bt,-.015*Pe)),Pt.copy(Ut).addScaledVector(ct,.11*Pe),Ft.copy(ne).sub(Pt),v.position.copy(Pt).addScaledVector(Ft,.5),v.quaternion.setFromUnitVectors(Ks,Ft.clone().normalize()),v.scale.set(.039*Pe,Ft.length(),.039*Pe),_.position.copy(ne),_.scale.setScalar((Cs?.041:.066)*Pe),y.position.copy(Ut).addScaledVector(ct,-.15*Pe),hi.setFromAxisAngle(Qn,ot.hand>0?.29:-.21),y.quaternion.copy(ut.quaternion).multiply(hi),y.scale.set(ot.hand>0?-Pe:Pe,Pe,Pe);let[Jc,Lp,Up]=f[et];if(_t.copy(pt).addScaledVector(bt,Up*Pe),H.kind="air",!Qt)return;Ht=Bt,Y.setFromUnitVectors(Qn,k.copy(Kt).negate());let Np=Oi?.042:fa?.24:.38,Fp=Oi?.002:fa?.015:.012;for(let Rs=0;Rs<qi;Rs++){let Xe=bi[Rs];if(Rs>=Jc){Xe.pieces=0,Xe.kind="air";continue}let[$c,Kc]=g[Rs];Xe.start.copy(Ne.set($c*Lp,Up,Kc*Lp).multiplyScalar(Pe).applyQuaternion(ge)).add(pt);let Bp=(Oi?.004:.011)*Math.sin(re*22+Rs*7.3);gt.copy(wt).addScaledVector(Ct,$c*(Np+Bp)).addScaledVector(Jt,Kc*(Np*.88+Bp)),Ts.copy(gt).sub(Xe.start);let sf=Math.max(.25,Ts.length()),$x=Math.min(6.4,sf+(Oi?.08:.38));Ts.divideScalar(sf),Ts.y+=Fp*sf,Xe.path[0].copy(Xe.start),Xe.pieces=0,Xe.kind="air";for(let Is=1;Is<=Dh;Is++){let rf=$x*Is/Dh;ws.copy(Xe.start).addScaledVector(Ts,rf),ws.y-=Fp*rf*rf;let of=Xe.path[Is-1];Lt.copy(ws).sub(of);let Op=Math.max(.001,Lt.length());if(Lt.divideScalar(Op),Xe.kind=Zt(of,Lt,Op,Bt,!0),Xe.path[Is].copy(k),Xe.pieces=Is,Xe.kind!=="air"){Xe.n.copy(ee),Xe.path[Is].addScaledVector(Lt,-Math.min(of.distanceTo(Xe.path[Is])*.42,Xe.kind==="body"?.018:.004));break}}Xe.end.copy(Xe.path[Xe.pieces])}let nf=bi[0];return H.kind=nf.kind,H.point.copy(nf.end),H.normal.copy(nf.n),{primary:H,shots:bi}}function Gt(ot){Math.abs(ot.x)>8||Math.abs(ot.z)>8||Dt(la,tf++,40,{p:ot.clone(),life:0,span:.56+Math.random()*.26})}function de(ot,ut,Nt){if(e&&ut.y>.95&&Math.abs(ot.y-.17)<.045&&(ot.x/1.53)**2+(ot.z/1.38)**2<1){t.wetAt(ot,Nt,Ot);return}if(ut.y<-.25)return;let Rt=Yr.find(Bt=>Bt.p.distanceToSquared(ot)<.022&&Bt.n.dot(ut)>.85);if(Rt){Rt.age=0,Rt.size=Math.min(.26,Rt.size+.008);return}Dt(Yr,ef++,56,{p:ot.clone(),n:ut.clone(),size:.1+.06*Math.random(),age:0,dirty:Nt})}function Ae(ot,ut,Nt,Rt,Bt){Dt(Yc,jh++,200,{p:ot.clone(),v:ut.clone(),color:Nt,size:Rt,life:Bt})}let Ve=["#fff7ff","#d8fbff","#ffe2f1","#dcfef3","#fff7dc"];function Ie(ot,ut,Nt=.055,Rt=1.65){let Bt={p:ot.clone(),v:ut.clone(),r:Nt,life:Rt,span:Rt,phase:Math.random()*Math.PI*2,color:Ve[Math.floor(Math.random()*Ve.length)]};return Dt(ua,P++,ft,Bt),Bt}function Ee(ot,ut=18,Nt=1){for(let Rt=0;Rt<ut;Rt++){let Bt=Math.random()*Math.PI*2,Vt=.25+Math.random()*.95,qt=(.75+Math.random()*1.55)*Nt,Kt=new L(Math.cos(Bt)*qt,Math.abs(Math.sin(Vt))*qt+.65,Math.sin(Bt)*qt),re=new L((Math.random()-.5)*.22,(Math.random()-.5)*.18,(Math.random()-.5)*.22);Ie(ot.clone().add(re),Kt,.038+Math.random()*.068,1+Math.random()*1.15)}}function Xt(ot,ut=16,Nt=1){let Rt=["#ffe46b","#fff5b8","#ffcf54","#ffffff"];for(let Bt=0;Bt<ut;Bt++){let Vt=Bt*hp+Math.random()*.4,qt=(.65+Math.random()*1.15)*Nt,Kt=new L(Math.cos(Vt)*qt,.9+Math.random()*1.35*Nt,Math.sin(Vt)*qt);Dt(Zc,W++,72,{p:ot.clone().add(new L((Math.random()-.5)*.16,(Math.random()-.5)*.14,(Math.random()-.5)*.16)),v:Kt,size:.055+Math.random()*.055,life:.72+Math.random()*.48,span:1.1,spin:(Math.random()-.5)*10,rot:Math.random()*Math.PI,color:Rt[Bt%Rt.length]})}}function Ge(ot,ut,Nt){if(Nt==="foam"){let et=ot.n.clone().multiplyScalar(.35+Math.random()*.45);if(et.x+=(Math.random()-.5)*.75,et.z+=(Math.random()-.5)*.75,et.y+=.42+Math.random()*.52,Ie(ot.end,et,.032+Math.random()*.052,1.2+Math.random()*1.1),I.length&&Math.random()<.55){let Qt=I[D++%I.length];Qt.life=Qt.span=.3+Math.random()*.22,Qt.origin.copy(ot.end),Qt.drift.copy(ot.n).multiplyScalar(.18),Qt.drift.y+=.38,Qt.scale=.12+Math.random()*.12,Qt.o.visible=!0}return}let Rt=Nt==="jet";if(I.length&&Math.random()<(Rt?.65:.42)){let et=I[D++%I.length];et.life=et.span=(Rt?.18:.24)+Math.random()*.18,et.origin.copy(ot.end),et.drift.copy(ot.n).multiplyScalar((Rt?.48:.26)+Math.random()*.3),et.drift.x+=(Math.random()-.5)*(Rt?.78:.52),et.drift.y+=Rt?.45:.32,et.scale=(Rt?.1:.075)+Math.random()*.09,et.o.visible=!0}let Bt=ot.path[Math.max(0,ot.pieces-1)],Vt=ve().subVectors(ot.end,Bt).normalize(),qt=Rt?1.55:1,Kt=Vt.addScaledVector(ot.n,-Vt.dot(ot.n)).multiplyScalar((1.05+Math.random()*.85)*qt);Kt.x+=(Math.random()-.5)*1.45*qt,Kt.z+=(Math.random()-.5)*1.45*qt,Kt.y+=(.28+Math.random()*.92)*qt,Kt.addScaledVector(ot.n,(.72+Math.random()*.95)*qt),Kt.dot(ot.n)<0&&Kt.reflect(ot.n);let re=ut&&Math.random()<.38?At:Math.random()>.45?"#e2faf6":"#85d4df";Ae(ot.end,Kt,re,(Rt?.014:.011)+Math.random()*.02,.34+Math.random()*.4)}function xe(ot,ut,Nt,Rt,Bt){Lt.copy(Rt).sub(Nt);let Vt=Lt.length();_e.position.copy(Nt).lerp(Rt,.5),_e.quaternion.setFromUnitVectors(Ks,Lt.multiplyScalar(1/Math.max(1e-4,Vt))),_e.scale.set(Bt,Vt,Bt),_e.updateMatrix(),ot.setMatrixAt(ut,_e.matrix)}function Un(ot,ut){At=ot||"#a67b52",Ot=ut||"rgba(154,100,60,.57)"}function As(ot,ut,Nt,Rt,Bt=yt,Vt=Nt){yt=Bt;let qt=Bt==="jet",Kt=Bt==="foam";if(s.visible=Vt,e&&(w.visible=Nt&&H.kind==="body",w.visible)){w.position.copy(H.point).addScaledVector(H.normal,.016),w.quaternion.setFromUnitVectors(Ks,H.normal);let et=1+.14*Math.sin(ut*(qt?36:22)),Qt=qt?.17:Kt?.25:.28;w.scale.setScalar(Qt*et),T.color.set(qt?"#b8f7ff":Kt?"#ffe8f5":"#d6fff5"),T.opacity=qt?.44:.28}for(let et of I){if(et.life-=ot,et.life<=0){et.o.visible=!1;continue}let Qt=et.span-et.life,pe=Qt/et.span;et.o.position.copy(et.origin).addScaledVector(et.drift,Qt),et.o.scale.setScalar(et.scale*(.85+1.55*pe)),et.o.material.opacity=.34*Math.sin(Math.PI*pe)}if(V.count=0,F.count=0,G&&(G.count=0),E.visible=Nt&&!Kt&&e,Nt){if(z.color.set(qt?"#9ef1ff":Kt?"#ffffff":"#aadce5"),z.opacity=qt?.74:Kt?.34:.48,B.color.set(qt?"#ffffff":Kt?"#fff0fa":"#e0fbff"),E.visible){let pe=1.05;for(let fi of bi)fi.pieces&&(pe=Math.min(pe,fi.start.distanceTo(fi.end)*.65));let be=qt?.055+pe*.045:.11+pe*.11;E.position.copy(_t).addScaledVector(bt,pe*.5),E.quaternion.copy(ge),E.scale.set(be,pe,be),U.opacity=qt?.68:.48,jt.offset.y=-ut*(qt?6.8:4)}let et=qt?7:Kt?9:qi;Q+=ot*(qt?122:Kt?40:96);let Qt=Math.min(14,Math.floor(Q));Q-=Math.floor(Q);for(let pe=0;pe<et;pe++){let be=bi[pe];if(!be.pieces)continue;let Es=(qt?pe===0?.032:.011:Kt?pe===0?.014:.008:pe===0?.013:.0072)*(1+.16*Math.sin(pe+ut*28));if(G&&Bt==="shower"){let Pe=d.scale.x,Oi=be.start.distanceTo(be.path[1]);Oi>1e-4&&(Pt.copy(be.start).lerp(be.path[1],Math.min(1,.026*Pe/Oi)),xe(G,G.count++,be.start,Pt,.0094*Pe))}for(let Pe=0;Pe<be.pieces;Pe++)xe(V,V.count++,be.path[Pe],be.path[Pe+1],Es*(1-Pe*.12));let ha=qt?4:Kt?2:3;for(let Pe=0;Pe<ha;Pe++){let Zr=(ut*((qt?4.8:2.9)+pe%4*.18)+pe*.618+Pe/ha)%1*be.pieces,Cs=Math.min(be.pieces-1,Math.floor(Zr)),Jc=Zr-Cs;Pt.copy(be.path[Cs]).lerp(be.path[Cs+1],Jc),gt.copy(be.path[Cs]).lerp(be.path[Cs+1],Math.min(1,Jc+(qt?.3:.2))),F.count<qi*3+6&&xe(F,F.count++,Pt,gt,Es*(qt?1.55:1.38))}}for(let pe=0;pe<Qt;pe++){let be=bi[Math.floor(Math.random()*et)];be&&be.kind!=="air"&&(Ge(be,Rt&&be.kind==="body",Bt),!Kt&&ut-tt>.068&&(be.kind==="pool"?Gt(be.end):be.kind!=="body"&&de(be.end,be.n,!1),tt=ut))}V.instanceMatrix.needsUpdate=F.instanceMatrix.needsUpdate=!0,G?.count&&(G.instanceMatrix.needsUpdate=!0)}let re=0;for(let et of Yc){if(et.life<=0)continue;et.life-=ot,et.v.y-=ot*5.8,et.p.addScaledVector(et.v,ot);let Qt=nT(et.p);if(et.p.y<=Qt&&et.v.y<0){et.life=0,et.p.y=Qt+.004,Qt<0?Math.random()<.22&&Gt(et.p):Math.random()<.16&&de(et.p,Ks,et.color===At);continue}_e.position.copy(et.p),_e.quaternion.setFromUnitVectors(Ks,Lt.copy(et.v).normalize());let pe=et.size*Math.min(1,Math.max(0,et.life)*9);_e.scale.set(pe,pe*(1.3+Math.min(1,et.v.length()*.26)),pe),_e.updateMatrix(),O.setMatrixAt(re,_e.matrix),O.setColorAt(re++,jn.set(et.color))}if(O.count=re,re&&(O.instanceMatrix.needsUpdate=!0,O.instanceColor.needsUpdate=!0),re=0,Nt&&Bt==="foam"&&Ht&&H.kind==="body"&&ut-fe>.12){fe=ut;let et=bi[Math.floor(Math.random()*9)];if(et.kind==="body"){let Qt=Ie(et.end,ve(),.045+Math.random()**2*.095,2.8+Math.random()*1.8);Qt.anchor=Ht.worldToLocal(et.end.clone().addScaledVector(et.n,.015)),Qt.slide=.2}}for(let et of ua){if(et.life<=0)continue;if(et.life-=ot,et.anchor&&Ht){if(Nt&&Bt!=="foam"&&H.kind==="body"&&H.point.distanceToSquared(et.p)<.15){et.life=0;continue}et.slide-=ot,et.slide<=0&&(et.slide=.16,st.set(0,-1,0).applyQuaternion(Ht.getWorldQuaternion(_e.quaternion).invert()),It.copy(et.anchor).addScaledVector(st,.018),Ht.geometry.boundsTree.closestPointToPoint(It,Mt),et.anchor.copy(Mt.point)),et.p.copy(et.anchor),Ht.localToWorld(et.p)}else et.v.multiplyScalar(Math.exp(-ot*2.2)),et.v.y+=ot*.85,et.p.addScaledVector(et.v,ot),et.p.x+=Math.sin(ut*4.2+et.phase)*ot*.26,et.p.z+=Math.cos(ut*3.6+et.phase)*ot*.2;let Qt=1-Math.max(0,et.life)/et.span,pe=Math.min(1,Qt*6),be=Qt>.88?1+(Qt-.88)*2.6:1,fi=1+.09*Math.sin(ut*8.5+et.phase),Es=et.r*pe*be;_e.position.copy(et.p),_e.quaternion.copy(Y),_e.scale.set(Es*fi,Es/fi,Es*fi),_e.updateMatrix(),Tt.setMatrixAt(re,_e.matrix),Tt.setColorAt(re++,jn.set(et.color))}Tt.count=re,re&&(Tt.instanceMatrix.needsUpdate=!0,Tt.instanceColor.needsUpdate=!0),re=0;for(let et of Zc){if(et.life<=0)continue;et.life-=ot,et.v.multiplyScalar(Math.exp(-ot*1.9)),et.v.y-=ot*.95,et.p.addScaledVector(et.v,ot),et.rot+=et.spin*ot;let Qt=Math.max(0,et.life)/et.span,pe=.55+.45*Math.sin(ut*24+et.rot),be=et.size*Math.min(1,Qt*3.2)*pe;_e.position.copy(et.p),_e.rotation.set(et.rot*.5,et.rot,et.rot*.3),_e.scale.setScalar(be),_e.updateMatrix(),R.setMatrixAt(re,_e.matrix),R.setColorAt(re++,jn.set(et.color))}R.count=re,re&&(R.instanceMatrix.needsUpdate=!0,R.instanceColor.needsUpdate=!0),re=0;for(let et of la){if(et.life+=ot,et.life>=et.span)continue;_e.position.copy(et.p),_e.position.y=-.049,_e.quaternion.identity();let Qt=et.life/et.span,pe=.055+Qt*.42;_e.scale.set(pe,1,pe*.88),_e.updateMatrix(),K.setMatrixAt(re,_e.matrix),K.setColorAt(re++,jn.set("#defff1").multiplyScalar(1-Qt*.67))}K.count=re,re&&(K.instanceColor.needsUpdate=K.instanceMatrix.needsUpdate=!0),re=0;for(let et of Yr){if(et.age+=ot,et.age>7)continue;_e.position.copy(et.p).addScaledVector(et.n,.005),_e.quaternion.setFromUnitVectors(Ks,et.n);let Qt=et.size*Math.min(1,7-et.age);_e.scale.set(Qt,1,Qt*.79),_e.updateMatrix(),j.setMatrixAt(re,_e.matrix),j.setColorAt(re++,jn.set(et.dirty?At:"#b4c4bc"))}j.count=re,re&&(j.instanceColor.needsUpdate=j.instanceMatrix.needsUpdate=!0)}function Nn(ot){Xt(ot,28,1.35),Ee(ot,26,1.25);for(let ut=0;ut<36;ut++){let Nt=ut*hp;Ae(ot,new L(Math.cos(Nt)*1.5,1.45+Math.random()*1.55,Math.sin(Nt)*1.5),["#fad487","#f0aa9a","#c3ebe0"][ut%3],.022+Math.random()*.024,1.1)}}return{clearFoam(){P=0,ua.length=0,Tt.count=0,Ht=null},aimAt:te,gripPoint:Ut,headPoint:pt,nozzle:_t,frame:As,celebrate:Nn,sparkle:Xt,burstBubbles:Ee,setGuestColors:Un,shots:bi,primaryHit:H,prepare:zt}}var St=i=>document.getElementById(i),Qe=St("view"),qh=St("stage"),ia=X0(qh),xs=un.clamp,je=(i=0,t=0,e=0)=>new L(i,t,e),Ms=Rh.map(i=>i.id),Gc;try{Gc=new URLSearchParams(location.search)}catch{Gc=new URLSearchParams}var We,Fh=Math.min(devicePixelRatio,1.65),Ec=0,Lh=0;if(Gc.get("compat")==="1")We=new Ac(Qe);else try{We=new ju({canvas:Qe,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{We=new Ac(Qe)}We.isWebGLRenderer&&(We.setPixelRatio(Fh),We.shadowMap.enabled=!0,We.shadowMap.autoUpdate=!1,We.shadowMap.needsUpdate=!0,We.shadowMap.type=iu,We.outputColorSpace=qe,We.toneMapping=hu,We.toneMappingExposure=1.12);var Fi=new To;Fi.background=new ie("#a4d6ce");var ze=new Mr(-3,3,2,-2,.1,55);ze.position.set(0,4.74,18);ze.lookAt(0,1.19,0);ze.updateMatrixWorld();Fi.add(new nc("#fff2d9","#c7ad9a",1.78));var Ss=new Po("#fff1d7",2.55);Ss.position.set(-3.6,6.5,4.5);Ss.target.position.y=.65;Ss.castShadow=!0;Object.assign(Ss.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:16});Ss.shadow.mapSize.set(512,512);Ss.shadow.bias=-36e-5;Ss.shadow.normalBias=.017;Fi.add(Ss,Ss.target);var wx=new Po("#e9faff",1.28);wx.position.set(3,3,-2.2);Fi.add(wx);var Wr=We.isWebGLRenderer?cp(Fi):null,xp=!1,yp=!1,hx="",Cc=null,fp=new Map;function rT(){xp||!Wr||(xp=!0)}function oT(){if(!xp)return;let i=me.width/me.height,t=i<.8?"near":i<1.36?"middle":"wide",[e,n]=t==="near"?[5,9]:t==="middle"?[7,7]:[15,6];if(hx!==t){if(hx=t,!fp.has(t)){let o=new tc().load("art/courtyard-"+t+".webp");o.colorSpace=qe,fp.set(t,o)}Cc=fp.get(t)}if(!Cc.image?.width)return;yp||(Wr.useBackdrop(),We.shadowMap.enabled=!1,yp=!0),Fi.background=Cc;let s=(ze.right-ze.left)/(e*Qs),r=(ze.top-ze.bottom)/(n*Qs);Cc.repeat.set(s,r),Cc.offset.set((1-s)/2,(1-r)/2)}var aa=Wr||cp(new To),Ke=ux(Fi,aa,!!Wr),Re=lx();$g(["art/guest-pig.png","art/guest-rabbit.png","art/guest-bear.png","art/guest-capybara.png","art/shower.png","art/jet.png","art/foam.png","art/next.png","art/recenter.png","art/lens.png","art/replay.png","art/bell.png"]);var Yi=new Map,Me=Ms.includes(Gc.get("animal"))?Gc.get("animal"):"pig",Yt=null,zr=null,kn=null,ye=null,zh=null,Xr=null,Ki=null,rn=null,gs=null,vi=null,Ln=null,dp=!1,Hc=new Ze().setFromAxisAngle(je(0,1,0),.58),Ax=new Ze().setFromAxisAngle(je(0,1,0),.42),Uc=Hc.clone(),Li=Hc.clone(),fx=new Ze,dx=new si(0,0,0,"XYZ"),px=new Ze,mx=new Ze,Rc=je(),Qs=1,Bi=1,Ex=0,sn="shower",fn=!1,yn=!1,kh=0,Mi=1,Kn=1,Wc=-1,pp=.72,gx=0,Bc=new Float32Array(5),Ji=new Float32Array(5),Vh=new Uint8Array(5),_p=0,vp=0,xx=-10,ta=new Map,Vn=null,$i=null,Vr=3,Gr=3,Nc="pat",Cx=1,Rp=0,Rx=1,Ip=0,Ix="",Mp=0,Yh=!1,Px="mouse",ys=0,_s=0,bp=0,Sp=0,Oc=0,ui=null,yx=performance.now(),cn=0,ea=0,Dx=0,Bh=-10,Ui=null,sa=0,_x=-10,ra=!0,Lx=St("lesson"),aT,cT;function ca(){clearTimeout(aT),clearTimeout(cT),Lx.hidden=!0}function lT(){Lx.hidden=!0}var ke=new Map,Xc=new Set,zc=Z0(),Ux=145,Nx=!1,Zi=null,tr=!1,vs=!0,Tp=new br;Tp.firstHitOnly=!0;var vx=new mt,js=je(),Ic=je(),Pc=je(),wp=new Ze,mp=je(),Mx=je(),Dn=je(),oa=new Ei,Or=je(),Uh=je(),bx=je(),Fx=je(0,0,-1).applyQuaternion(ze.quaternion).normalize(),kc=je(0,1,0).applyQuaternion(ze.quaternion).normalize(),Bx=je(1,0,0).applyQuaternion(ze.quaternion).normalize(),me,gp=4;function Zh(){let i=Qe.getBoundingClientRect(),t=me&&(me.width!==i.width||me.height!==i.height||me.x!==i.x||me.y!==i.y);if(me=i,t&&Nx&&(ke.size||xn)&&Ni(),!me.width||!me.height)return;let e=me.width/me.height;aa.layout(e),aa.contact.parent.updateMatrixWorld(!0),Ke.prepare(e),gp=Math.max(3.66,3.22/e),ze.left=-gp*e/2,ze.right=-ze.left,ze.top=gp/2,ze.bottom=-ze.top,ze.zoom=Qs,ze.updateProjectionMatrix(),We.setSize(me.width,me.height,!1),We.isWebGLRenderer&&(We.shadowMap.needsUpdate=!0)}new ResizeObserver(Zh).observe(qh);window.addEventListener("resize",Zh);Zh();var le=eg({async start(i){Ni(),Yt&&Me===i.guest?Wh():await Jh(i.guest),St("guests").disabled=!0},free(){Ni(),St("guests").disabled=!1,Wh()},onFail(){Ni(),St("dock").hidden=!0,St("target-ring").hidden=!0,St("seek").hidden=!0,Ui=null},onMenu(){ca(),Ni(),St("choices").hidden=!0,St("guests").setAttribute("aria-expanded","false")}}),Gh=[],Nh=[],Vc=[],Dc=[],Lc=[],Hr=.5,Oh=new Map,Ox=(i,t,e)=>i+t*64+e*4096,Fc=new Int8Array(0),na=new Float32Array(0),Ap=new Ze(0,0,0,0),Ep,kr,Cp,ps;function uT(){let i=kn.index.array;kr=new Uint32Array(ye.count+1);for(let n=0;n<i.length;n++)kr[i[n]+1]++;for(let n=1;n<=ye.count;n++)kr[n]+=kr[n-1];let t=kr.slice();Ep=new Uint32Array(i.length),Cp=new Float32Array(i.length),ps=new Float32Array(ye.count);for(let n=0;n<i.length;n+=3)for(let s=0;s<3;s++){let r=i[n+s],o=i[n+(s+1)%3],a=t[r]++;Ep[a]=o,Cp[a]=Math.hypot(ye.getX(r)-ye.getX(o),ye.getY(r)-ye.getY(o),ye.getZ(r)-ye.getZ(o))}Oh.clear(),Gh.length=0,Fc=new Int8Array(ye.count),na=new Float32Array(ye.count),Ap.set(0,0,0,0);let e=Math.max(12,Math.floor(ye.count/360));for(let n=0;n<ye.count;n++){n%e===0&&Gh.push(je().fromBufferAttribute(ye,n));let s=Ox(Math.floor(ye.getX(n)/Hr),Math.floor(ye.getY(n)/Hr),Math.floor(ye.getZ(n)/Hr)),r=Oh.get(s);r||(r=[],Oh.set(s,r)),r.push(n)}}function hT(i,t,e){let n=Math.ceil(t/Hr),s=Math.floor(i.x/Hr),r=Math.floor(i.y/Hr),o=Math.floor(i.z/Hr);for(let a=o-n;a<=o+n;a++)for(let c=r-n;c<=r+n;c++)for(let l=s-n;l<=s+n;l++){let u=Oh.get(Ox(l,c,a));if(u)for(let h=0;h<u.length;h++)e(u[h])}}function Hh(i,t,e=1){if(!i&&!t)return;let n=4.6*e/Math.max(240,Math.min(me.width,me.height));px.setFromAxisAngle(kc,i*n),mx.setFromAxisAngle(Bx,t*n),Li.premultiply(px).premultiply(mx).normalize(),Ex+=Math.abs(i)+Math.abs(t)}function zx(){Li.copy(Hc),Bi=1,Re.haptic(8,30)}function Qi(i,t=!1,e=2.4){let n=St("notice");n.textContent=i,n.classList.toggle("celebrate",t),t&&(n.style.animation="none",n.offsetWidth,n.style.animation=""),Dx=cn+e}function kx(){let i=jo[Me];St("guest-label").textContent=le.level?i.name:"\u6362\u52A8\u7269";for(let e of St("choices").querySelectorAll("button"))e.setAttribute("aria-pressed",String(e.dataset.animal===Me));let t=Ms[(Ms.indexOf(Me)+1)%Ms.length];St("next-label").textContent="\u6D17"+jo[t].name,St("next-guest").setAttribute("aria-label","\u4E0B\u4E00\u4F4D\u5BA2\u4EBA\uFF1A"+jo[t].name)}function fT(i){try{if(location.protocol!=="http:"&&location.protocol!=="https:")return;let t=new URL(location.href);t.searchParams.set("animal",i),history.replaceState(null,"",t.pathname+t.search+t.hash)}catch{}}async function Jh(i,t=!1){if(!(!Ms.includes(i)||dp)&&(St("choices").hidden=!0,St("guests").setAttribute("aria-expanded","false"),!(Yt&&i===Me))){dp=!0,St("order-badge").disabled=!0;try{Ni();let e=Yi.get(i);if(!e){let n=await ex(i);e={pig:n,towel:ox(n)},Yi.set(i,e)}if(Ln&&Fi.remove(Ln),Me=i,{pig:Yt,towel:zr}=e,{g:kn,p:ye,n:zh,skin:Xr,weights:Ki,dirt:rn,wetness:gs,lather:vi,group:Ln}=Yt,Yi.delete(i),Yi.set(i,e),Yi.size>3){let n=Yi.keys().next().value,s=Yi.get(n);Yi.delete(n);let r=new Set;for(let o of Yi.values())o.pig.group.traverse(a=>{r.add(a.geometry);for(let c of[].concat(a.material||[]))r.add(c)});s.pig.group.traverse(o=>{for(let a of[o.geometry].concat(o.material||[]))a&&!r.has(a)&&(a.dispose(),r.add(a))})}Fi.add(Ln),Wr||(We.pig=Yt),Ke.setGuestColors(Yt.config.mudSplash,Yt.config.mudPuddle),kx(),fT(i),uT(),Wh(),t&&Qi(`${Yt.config.name}\u6765\u6CE1\u6FA1\u5566 \xB7 ${Yt.config.mudName}`),Yi.size===1&&Jg(Ms.slice(0,2),Me)}finally{dp=!1,St("order-badge").disabled=!1}}}function Wh(){if(Yt){kx(),Ke.clearFoam(),qh.classList.remove("clean"),Gr=Vr=3,Ip=0,Rp=0,sa=0,Yt.scanPulse.value=0,Yt.cleanFlash.value=0,gx++,gx>1&&(pp=(pp+1.94)%6.28),fn=!1,yn=!1,kh=0,Ui=null,vp=0,ta.clear(),Kn=Mi=0,Wc=-1,Ex=0,Uc.copy(Hc),Li.copy(Hc),Bi=Qs=1,gs.fill(0),vi.fill(0),Bc.fill(0),Ji.fill(0),Vh.fill(0),_p=0;for(let i=0;i<ye.count;i++){let t=le.level,e=tx(ye.getX(i),ye.getY(i),ye.getZ(i),t?t.id*.71:pp,Me),n=Nd(t,e,ye.getX(i),ye.getY(i),ye.getZ(i),Yt.partIds[i]);rn[i]=n;let s=Ki[i]*n;Mi+=s;let r=Yt.partIds[i];Bc[r]+=s,Ji[r]+=s}for(let i=0;i<5;i++)Bc[i]<Mi*.015&&(Vh[i]=1);Kn=Mi,kn.attributes.wetness.needsUpdate=!0,kn.attributes.lather.needsUpdate=!0,kn.attributes.grime.needsUpdate=!0,St("win").hidden=!0,St("dock").hidden=!1,St("seek").hidden=!0,St("recenter").hidden=!0,St("target-ring").hidden=!0,St("notice").textContent="",Kh("shower",!0),$h(),Wx(.05),er()}}function $h(i=null){let t=Mi>0?100*(1-Kn/Mi):100,e=fn?100:i!==null?i:Math.min(99,Math.floor(t+1e-7));e!==Wc&&(Wc=e,St("percent").innerHTML=e+"<small>%</small>",St("fill").style.setProperty("--amount",e),document.querySelector(".track").setAttribute("aria-valuenow",e),St("seek").hidden=fn||yn||e<65)}function Sx(){fn||yn||(le.freeze(),yn=!0,kh=0,Ui=null,St("target-ring").hidden=!0,St("seek").hidden=!0,St("recenter").hidden=!0,er(),Li.copy(Ax),Bi=1,Qi("\u2728 \u95EA\u4EAE\u6536\u5C3E\u51B2\u51C0\u4E2D\u2026",!0,1.5),Re.chime(4))}function dT(){fn=!0,yn=!1,Kn=0,rn.fill(0),vi.fill(0),kn.attributes.grime.needsUpdate=!0,kn.attributes.lather.needsUpdate=!0,Yt.scanPulse.value=0,Yt.cleanFlash.value=.7,er(),Ui=null,St("target-ring").hidden=!0,Li.copy(Ax),Bi=1,Bh=cn,Ke.celebrate(Ln.position.clone().add(je(0,.56,0))),Re.win(),Qi(`\u{1F389} ${Yt.config.name}\u9999\u55B7\u55B7\u51FA\u6D74\u5566\uFF01`,!0,3.2),St("win").hidden=!1,qh.classList.add("clean"),St("dock").hidden=!1;let i=le.level?"\u91CD\u73A9\u672C\u5173":"\u518D\u6D17\u4E00\u6B21";if(St("again").querySelector("span").textContent=i,St("again").setAttribute("aria-label",i),St("win-title").textContent=le.level?"\u7B2C "+le.level.id+" \u5173\u901A\u8FC7\uFF01":"\u6D17\u5E72\u51C0\u5566\uFF01",le.level){Qi(le.award(),!0,4);let t=le.level.id===Pr?"\u67E5\u770B\u5168\u90E8\u5173\u5361":"\u8FDB\u5165\u7B2C "+(le.level.id+1)+" \u5173";St("next-label").textContent=t,St("next-guest").setAttribute("aria-label",t)}St("seek").hidden=!0,St("recenter").hidden=!0,ca(),$h(100)}function Kh(i,t=!1){if(!(i!==null&&!["shower","jet","foam"].includes(i))){i!==sn&&Ni(),vs||le.step(performance.now(),i),sn=i;for(let e of document.querySelectorAll(".tools .tool"))e.setAttribute("aria-pressed",String(e.dataset.tool===i));St("put-down").hidden=i===null,St("hand-text").textContent=i==="foam"?"\u6309\u4F4F\u6253\u6CE1":i?"\u6309\u4F4F\u51B2\u6C34":"\u7A7A\u624B",St("cursor").dataset.tool=i||"hand",vs||Re.water(!0,i),t||Re.haptic(7,30)}}function er(){ia.clear(),le.step(performance.now(),null),Yh=!1,ui=null,vs=!0,ra=!0,Re.water(!1),St("cursor").hidden=!0,ea=0}function Vx(i){Px=i.pointerType,ys=i.clientX-me.left,_s=i.clientY-me.top}function Gx(){return fn?me.width<355?1.45:1.55:1.38}function pT(i,t){return!Xr||!me.width?null:(vx.set(i/me.width*2-1,1-t/me.height*2),Tp.setFromCamera(vx,ze),Tp.intersectObject(Xr,!1)[0]||null)}function Hx(i){return i.y>.62&&Math.abs(i.x)>.2?"ear":i.z>.72?"face":i.z<-.68?"tail":"flank"}function Pp(i,t){if(!Yt)return;Mp=Math.floor(Math.random()*3),Ix=i,Nc=i,Cx=Math.random()<.5?-1:1,Rx=(t?1.35:1)*(.84+Math.random()*.34),Gr=.018,t&&(Vr=0,Re.haptic(14,40)),Rp=cn+1.45+Math.random()*1.3,(t||cn-xx>2.6)&&(Re.voice(Me,i,t),xx=cn);let e=Yt.config.name,n=i==="face"?Me==="capybara"?"\u6DE1\u5B9A\u5730\u772F\u4E86\u772F\u773C":Me==="bear"?"\u772F\u773C\u626D\u4E86\u626D\u5934":Me==="rabbit"?"\u8F7B\u8F7B\u6296\u4E86\u6296\u9F3B\u5C16":"\u54FC\u54FC\u5730\u6643\u4E86\u6643\u9F3B\u5B50":i==="ear"?"\u6296\u4E86\u6296\u5C0F\u8033\u6735":i==="tail"?"\u5F00\u5FC3\u5730\u626D\u4E86\u626D\u5C41\u80A1":Me==="rabbit"?"\u8F6F\u7CEF\u5730\u5F39\u8DF3\u4E86\u4E00\u4E0B":Me==="capybara"?"\u4F5B\u7CFB\u5730\u7A33\u7A33\u6643\u4E86\u6643":Me==="bear"?"\u6162\u60A0\u60A0\u5730\u6447\u4E86\u6447":"\u5F00\u5FC3\u5730\u6643\u4E86\u6643";St("mood").textContent=e+(t&&Me==="lamb"?"\u8E2E\u8D77\u5C0F\u8E44\uFF0C\u5F39\u4E86\u4E24\u4E0B":t&&Me==="panda"?"\u6643\u7740\u73AF\u5C3E\u6B6A\u8FC7\u5934":t&&Me==="ginger"?"\u8E66\u8D77\u6765\u55C5\u4E86\u55C5":t&&Me==="dumpling"?"\u9F13\u8D77\u8138\u988A\u6643\u4E86\u6643":n)}function Wx(i){if(!Yt)return;let t=1-Math.exp(-i*14);Uc.slerp(Li,t),Uc.angleTo(Li)<2e-4&&Uc.copy(Li),Qs+=(Bi-Qs)*t,ze.zoom=Qs,ze.updateProjectionMatrix();let e=Math.round(Qs*100)+"%";Qe.getAttribute("aria-description")!==e&&Qe.setAttribute("aria-description",e),Gr+=i,Vr+=i;let n=Me==="rabbit"?24:Me==="bear"?13:Me==="capybara"?11:19,s=Me==="bear"||Me==="capybara"?4.8:5.8,r=Rx*Math.exp(-Gr*s)*Math.sin(Gr*(n+Mp*3)),o=Nc==="face",a=Nc==="ear",c=r*Cx;dx.set(r*(o?.19:.065),c*(o?.12:Nc==="tail"?.18:.032),c*(a?.17:Me==="panda"?.13:.075),"XYZ"),fx.setFromEuler(dx),Ln.quaternion.copy(Uc).multiply(fx),Yt.earFlex.value=c*(Me==="rabbit"?.2:Me==="bear"?.065:Me==="capybara"?.045:.1);let l=Vr<.85?xs(r*.11,-.13,.13):0;Ln.scale.set(1-l*.43,1+l,1-l*.43);let u=1,h=1,f=-1,d=1,g=-1,x=Ln.quaternion;for(let C=0;C<Gh.length;C++)Dn.copy(Gh[C]).multiply(Ln.scale).applyQuaternion(x),Dn.y<u&&(u=Dn.y),Dn.x<h&&(h=Dn.x),Dn.x>f&&(f=Dn.x),Dn.z<d&&(d=Dn.z),Dn.z>g&&(g=Dn.z);if(zr.visible=fn,fn){let C=xs((cn-Bh-.18)*3.8,0,1),S=1-Math.pow(1-C,3),M=zr.userData.restY??.78,A=zr.userData.restRotZ??-.04;zr.scale.setScalar(Math.max(.001,S)),zr.position.y=M+(1-S)*.25,zr.rotation.z=A+.16*(1-S)}let m=fn?Math.max(0,Math.sin((cn-Bh)*10))*Math.max(0,1-(cn-Bh)*.65)*.22:0,p=Me==="rabbit"?Math.max(0,r)*.16:Me==="pig"&&Nc==="flank"?Math.max(0,r)*.04:0,v={rabbit:.26,ginger:.24,lamb:.23,panda:.13,dumpling:.09,bear:.07,capybara:.035,pig:.14}[Me],_=p+Math.max(0,r)*v*(Vr<.8?1:.27);Yt.sniff.value=r*(o?Me==="rabbit"?.032:.048:.009),Ln.position.set(0,.17-u+m+_,0),Ln.updateMatrixWorld(!0),wp.copy(x).invert();let y=Math.pow(Math.max(0,Math.cos(cn*1.35+1.7)),110),b=Math.min(.9,(ui&&Yh?.28:0)+(fn?.25:0)+(Gr<.34?o?.65:.36:0));for(let C of Yt.eyes)C.scale.y=Math.max(.13,1-.86*y-b*(1-y)+(Vr<.18&&Mp===1?.48:0));if(aa.tick(cn),aa.contact.parent.updateMatrixWorld(!0),Wr){let C=(h+f)*.5,S=(d+g)*.5,M=xs((f-h)*.58,.72,1.35),A=xs((g-d)*.58,.72,1.35);Wr.updateContact(C,S,M,A,m+_)}Rc.set(0,0,1).applyQuaternion(Li);let T=Math.round(un.radToDeg(un.euclideanModulo(Math.atan2(Rc.x,Rc.z)-.58+Math.PI,2*Math.PI)-Math.PI));String(T)!==bs.getAttribute("aria-valuenow")&&bs.setAttribute("aria-valuenow",T),Rc.set(0,1,0).applyQuaternion(Li);let w=Rc.y<.88||Math.abs(Bi-1)>.14;St("recenter").hidden=fn||yn||!w}function ms(i){return mp.copy(i).project(ze),[(mp.x+1)*me.width*.5,(1-mp.y)*me.height*.5]}function mT(i){let t=Ke.aimAt(zc,ze,me.width,me.height,Xr,Bx,kc,Fx,cn,sn,i),e=St("cursor");if(ui=null,!i){e.hidden=!0;return}if(ui=t.primary.kind==="body"?t.primary:t.shots.find(n=>n.kind==="body")||null,t.primary.kind!=="air"){e.dataset.surface=t.primary.kind;let[n,s]=ms(t.primary.point);vT(n,s)}else e.hidden=!0;if(ui){js.copy(ui.point||ui.end),Xr.worldToLocal(js),Yt.hit.value.copy(js);let n=Hx(js);(cn>Rp||n!==Ix&&(n==="face"||n==="ear")&&Gr>.55)&&Pp(n,!1)}}function gT(i,t){let e=0;Dc.length=Lc.length=0;let n=sn==="jet"?.3:.24;for(let s=0;s<Vc.length;s++){let r=Vc[s];ps[r]===0&&Lc.push(r),ps[r]=n,Dc.push(r)}for(let s=0;s<Dc.length;s++){let r=Dc[s],o=ps[r];for(let a=kr[r];a<kr[r+1];a++){let c=Ep[a],l=o-Cp[a];l<=ps[c]+.014||(ps[c]===0&&Lc.push(c),ps[c]=l,Dc.push(c))}}for(let s=0;s<Lc.length;s++){let r=Lc[s],o=Math.min(rn[r],i*8.5*t*ps[r]/n);if(ps[r]=0,o>0){rn[r]-=o;let a=Ki[r]*o;e+=a,Ji[Yt.partIds[r]]=Math.max(0,Ji[Yt.partIds[r]]-a),gs[r]=Math.min(1,gs[r]+i*4)}}return e}function xT(){for(let i=0;i<5;i++)if(!(Vh[i]||Bc[i]<=0)&&Ji[i]/Bc[i]<=.07){Vh[i]=1;let t=0;for(let n=0;n<ye.count;n++)Yt.partIds[n]===i&&rn[n]>0&&(t+=Ki[n]*rn[n],rn[n]=0);t>0&&(Kn=Math.max(0,Kn-t),Ji[i]=0,kn.attributes.grime.needsUpdate=!0),Re.chime(_p),_p++;let e=Yt.partCenters[i].clone().applyMatrix4(Ln.matrixWorld);Ke.sparkle(e,18,1.08),Yt.cleanFlash.value=.65,Pp(i===0?"face":i===1?"ear":i===4?"tail":"flank",!1),Qi(jg[i]+"\u6D17\u51C0",!0,1.5)}}function yT(i){let t=Ke.primaryHit,e=t.kind!=="air"?t.kind:Ke.shots[0].kind;if(!ui){Re.modulate(e,Oc,sn,!1);return}Ic.copy(Ke.nozzle).sub(ui.point||ui.end).applyQuaternion(wp).normalize(),(Ap.angleTo(Ln.quaternion)>2e-4||Mx.dot(Ic)<.988)&&(Fc.fill(0),Ap.copy(Ln.quaternion),Mx.copy(Ic));let n=kn.boundsTree,s=sn==="jet",r=sn==="foam",o=s?.31:r?.49:.46,a=0,c=0,l=0,u=0,h=le.level,f=!!h?.pattern,d=!1,g=!1;Nh.length=0,Vc.length=0;let x=[];t.kind==="body"&&x.push({pos:t.point,norm:t.normal,r:o});let m=s||r?3:6;for(let p=1;p<Ke.shots.length&&x.length<=m;p++){let v=Ke.shots[p];v.kind==="body"&&x.push({pos:v.end,norm:v.n,r:o*.58})}for(let p=0;p<x.length;p++){let v=x[p];Or.copy(v.pos),Xr.worldToLocal(Or),s&&f&&(u|=1<<ap(Me,Or.x,Or.y,Or.z)),bx.copy(v.norm).applyQuaternion(wp).normalize();let _=v.r*v.r;hT(Or,v.r,y=>{if(!r&&rn[y]<=0&&vi[y]<=0&&gs[y]>=.98&&(Kn/Mi>.3||y%29!==0))return;Uh.fromBufferAttribute(ye,y);let b=Uh.distanceToSquared(Or);if(b>=_||(Pc.fromBufferAttribute(zh,y),Pc.dot(bx)<-.05))return;let T=1-b/_;T<=na[y]||(na[y]===0&&Nh.push(y),na[y]=T)})}for(let p=0;p<Nh.length;p++){let v=Nh[p],_=na[v];if(na[v]=0,Pc.fromBufferAttribute(zh,v),Uh.fromBufferAttribute(ye,v),!Fc[v]){let y=Pc.dot(Ic)>-.04;y&&(oa.origin.copy(Uh).addScaledVector(Pc,.005),oa.direction.copy(Ic),y=!n.raycastFirst(oa,en,.002,4.2)),Fc[v]=y?1:-1}if(!(Fc[v]<0))if(r){let y=Math.min(1,vi[v]+i*5.2*(.35+.65*_));if(y!==vi[v]&&(vi[v]=y,d=!0),gs[v]=Math.min(1,gs[v]+i*2.5),g=!0,rn[v]>0){let b=le.level?0:Math.min(rn[v],i*1.4*_);rn[v]-=b;let T=b*Ki[v];a+=T,Ji[Yt.partIds[v]]=Math.max(0,Ji[Yt.partIds[v]]-T)}}else{let y=s?2.2:1,b=vi[v]>.04,T=b?2.15:1;if(b){let w=Math.min(vi[v],i*(s?9.5:6.4)*(.35+.65*_));vi[v]-=w,c+=w*Ki[v],w>1e-4&&(l|=1<<Yt.partIds[v])}if((Kn/Mi<.32||s)&&_>.25&&v%23===0&&Vc.push(v),gs[v]=Math.min(1,gs[v]+i*(2.5+4.5*_)),g=!0,rn[v]>0){let w=Math.min(rn[v],i*8.4*y*T*(.24+.76*_)*Fd(h,Yt.partIds[v],sn,b));rn[v]-=w;let C=w*Ki[v];a+=C,Ji[Yt.partIds[v]]=Math.max(0,Ji[Yt.partIds[v]]-C)}}}if(Vc.length&&(a+=gT(i,s?2.2:1)),g&&(kn.attributes.wetness.needsUpdate=!0),(d||c>0)&&(kn.attributes.lather.needsUpdate=!0),c>1e-4&&le.mark("foam"),s&&(a>1e-4||g&&Kn/Mi<=.045)&&le.mark("jet"),f)for(let p=0;p<5;p++)l&1<<p&&le.mark("foam",p),u&1<<p&&le.mark("jet",p);if(c>.015){let p=Math.min(26,Math.max(8,Math.round(c*95)));Ke.burstBubbles(ui.point||ui.end,p,s?1.35:1.05),Re.pop(c>.08),cn-_x>2.8&&a>.01&&(_x=cn,Qi("\u6CE1\u6CE1\u51B2\u5F00\u4E86",!0,1.5))}if(Re.modulate("body",Oc,sn,c>.006),s&&Re.haptic(9,85),a<=0){le.level&&le.ready&&Kn/Mi<=.045&&Sx();return}if(Ip=cn+.18,Kn=Math.max(0,Kn-a),kn.attributes.grime.needsUpdate=!0,Ui!==null&&rn[Ui]<.06){let p=je().fromBufferAttribute(ye,Ui).applyMatrix4(Ln.matrixWorld);Ke.sparkle(p,14,.85),Re.pop(!0),Ui=null,St("target-ring").hidden=!0}xT(),$h(),Kn/Mi<=.045&&(!le.level||le.ready)&&Sx()}function _T(){if(fn||yn||!Yt)return;if(le.level&&!le.ready&&Kn/Mi<=.045){let o=le.level.task==="foam";Qi(le.goalHint||(o?"\u6253\u6CE1\u518D\u7528\u6C34\u51B2":"\u7528\u9AD8\u538B\u51B2\u4E00\u4E0B"),!0,3);return}Re.init(),Re.scan(),sa=2.8;let i=new Map;for(let o=0;o<ye.count;o++){if(rn[o]<.03)continue;let a=`${Math.floor(ye.getX(o)*3)}/${Math.floor(ye.getY(o)*3)}/${Math.floor(ye.getZ(o)*3)}`,c=i.get(a);c||(c={key:a,mass:0,ids:[]},i.set(a,c)),c.mass+=Ki[o]*rn[o],c.ids.push(o)}let t=[...i.values()].sort((o,a)=>a.mass/(1+(ta.get(a.key)||0))-o.mass/(1+(ta.get(o.key)||0))),e=Fx.clone().negate().normalize(),n=je(),s=je(),r=je();vp++;for(let o of t){let a=o.ids.sort((c,l)=>rn[l]*Ki[l]-rn[c]*Ki[c]);for(let c=0;c<Math.min(8,a.length);c++){let l=a[(c*Math.max(1,Math.floor(a.length/8))+(ta.get(o.key)||0))%a.length];n.fromBufferAttribute(zh,l).normalize(),s.fromBufferAttribute(ye,l);for(let u=0;u<=24;u++){if(!u)r.copy(n);else{let x=1-(u-.5)/12,m=Math.sqrt(Math.max(0,1-x*x)),p=u*2.39996+vp*.51;r.set(m*Math.cos(p),x,m*Math.sin(p)).normalize()}if(r.dot(n)<.25)continue;oa.origin.copy(s).addScaledVector(r,4),oa.direction.copy(r).negate();let h=kn.boundsTree.raycastFirst(oa,Rn,0,5.2);if(!h||h.point.distanceToSquared(s)>6e-4)continue;let f=new Ze().setFromUnitVectors(r,e),d=je(0,1,0).applyQuaternion(f),g=d.clone().addScaledVector(e,-d.dot(e));if(g.lengthSq()>.04){g.normalize();let x=new Ze().setFromUnitVectors(g,kc),m=je().crossVectors(g,kc);(Math.abs(m.dot(e))>.001||g.dot(kc)>0)&&f.premultiply(x).normalize()}ta.set(o.key,1+(ta.get(o.key)||0)),Ui=l,Li.copy(f),Bi=1.02,Qi("\u2728 \u5DF2\u9AD8\u4EAE\u9501\u5B9A\u6B8B\u6CE5\u4F4D\u7F6E\uFF01",!0,2.4);return}}}Qi("\u2728 \u91D1\u5149\u9AD8\u4EAE\u5F00\u542F\uFF01\u7FFB\u4E00\u7FFB\u5C31\u80FD\u770B\u5230\u6B8B\u6CE5",!0,2.4)}function vT(i,t){let e=St("cursor");e.hidden=!1,e.dataset.tool=sn,e.style.left=i+"px",e.style.top=t+"px"}function Xx(){let i=[...ke.values()];return{x:(i[0].x+i[1].x)/2,y:(i[0].y+i[1].y)/2,d:Math.hypot(i[1].x-i[0].x,i[1].y-i[0].y)}}function MT(i){return i&&(i.moved||i.held)}function bT(i,t){t.timer=setTimeout(()=>{requestAnimationFrame(()=>{setTimeout(()=>{ke.get(i)===t&&(t.held=!0)},0)})},Ux)}Qe.addEventListener("contextmenu",i=>i.preventDefault());function ST(i){if(le.failed||yn||!Yt||ke.has(i.pointerId)||ke.size+ +!!xn>=2||i.button>2)return;ca(),St("choices").hidden=!0,St("guests").setAttribute("aria-expanded","false"),i.preventDefault(),Re.init();try{Qe.setPointerCapture(i.pointerId)}catch{}let t=ke.values().next().value,e=i.button===1||i.button===2,n=i.pointerType==="touch"&&Xc.size>1,s={x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,captured:Qe.hasPointerCapture?.(i.pointerId)===!0,eventAt:i.timeStamp,held:!1,moved:!1,multi:!!t||!!xn||n};if(ke.set(i.pointerId,s),t||xn){t&&(t.multi=!0),Vn=$i=null,er(),ke.size===2&&(tr=!0,Zi=Xx());return}if(fn||sn===null||e||n){$i=i.pointerId,s.pet=!e,Qe.style.cursor="grabbing";return}Vx(i),J0(zc,ys,_s,me.width,Px==="touch"),ia.invalidate(),bp=ys,Sp=_s,Vn=i.pointerId,Yh=vs=ra=!0,bT(i.pointerId,s),Re.haptic(5,45)}window.addEventListener("pointerdown",i=>{if(i.pointerType!=="touch"||(Xc.add(i.pointerId),Xc.size<2||Vn===null))return;let t=ke.get(Vn);t&&(t.multi=!0,clearTimeout(t.timer)),Vn=null,er()},!0);for(let i of["pointerup","pointercancel"])window.addEventListener(i,t=>{t.pointerType==="touch"&&Xc.delete(t.pointerId)},!0);Qe.addEventListener("pointerdown",ST);Qe.addEventListener("pointermove",i=>{let t=ke.get(i.pointerId);if(!t||le.failed||yn)return;i.preventDefault();let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Math.hypot(t.x-t.startX,t.y-t.startY)>6&&(t.moved=!0),tr){if(ke.size!==2){tr=!1,Zi=null;return}let s=Xx();Zi&&(Hh(s.x-Zi.x,s.y-Zi.y,1),Zi.d>10&&(Bi=xs(Bi*s.d/Zi.d,.8,Gx()))),Zi=s;return}$i===i.pointerId?Hh(e,n,1):Vn===i.pointerId&&(Vx(i),(ys<0||_s<0||ys>me.width||_s>me.height)&&Ni())});function Dp(i){let t=ke.get(i.pointerId);if(!t)return;let e=Vn===i.pointerId,n=$i===i.pointerId;if((e||t.pet)&&i.type==="pointerup"&&!t.multi&&!t.moved&&vs&&i.timeStamp-t.eventAt<Ux&&!yn){let s=Qe.getBoundingClientRect(),r=pT(i.clientX-s.left,i.clientY-s.top);r&&(js.copy(r.point),Xr.worldToLocal(js),Yt.hit.value.copy(js),Pp(Hx(js),!0),fn&&Ke.sparkle(r.point,4,.36))}if(clearTimeout(t.timer),ke.delete(i.pointerId),e&&(Vn=null,er()),n&&($i=null,Qe.style.cursor="crosshair"),ke.size<2&&(Zi=null,tr&&(tr=!1,ke.size===1))){let[s]=ke.keys();$i=s}ke.size||(tr=!1,Vn=$i=null,Qe.style.cursor="crosshair")}for(let i of["pointerup","pointercancel","lostpointercapture"])Qe.addEventListener(i,Dp);function Ni(){for(let i of ke.values())clearTimeout(i.timer);ke.clear(),Zi=null,tr=!1,Vn=$i=null,xn=null,St("turn-bar").classList.remove("active"),St("turn-knob").style.setProperty("--dx","0px"),St("turn-knob").style.setProperty("--dy","0px"),Qe.style.cursor="crosshair",er()}var qc=St("orders"),qx=St("order-shade"),Yx=St("order-badge"),Tx=!1;new MutationObserver(()=>{let i=!qc.hidden;i!==Tx&&(Tx=i,qx.hidden=!i,(i?St("orders-close"):Yx).focus({preventScroll:!0}))}).observe(qc,{attributes:!0,attributeFilter:["hidden"]});qx.addEventListener("click",()=>le.menu(!1));qc.addEventListener("keydown",i=>{if(i.key!=="Tab"||i.isComposing)return;let t=qc.querySelectorAll("button:not([disabled])");if(!t.length)return;let e=t[0],n=t[t.length-1];(i.shiftKey&&document.activeElement===e||!i.shiftKey&&document.activeElement===n)&&(i.preventDefault(),(i.shiftKey?n:e).focus())});document.addEventListener("keydown",i=>{if(!(i.key!=="Escape"||i.isComposing)){if(!qc.hidden){i.preventDefault(),le.menu(!1),Yx.focus({preventScroll:!0});return}St("choices").hidden||(i.preventDefault(),St("choices").hidden=!0,St("guests").setAttribute("aria-expanded","false"),St("guests").focus({preventScroll:!0})),Ni()}});function Qh(){Xc.clear(),Ni()}window.addEventListener("blur",Qh);window.addEventListener("pagehide",Qh);document.addEventListener("freeze",Qh);for(let i of["pointerup","pointercancel"])window.addEventListener(i,Dp);document.addEventListener("visibilitychange",()=>{document.hidden&&Qh()});Qe.addEventListener("wheel",i=>{i.preventDefault(),Bi=xs(Bi*Math.exp(-i.deltaY*.0011),.8,Gx())},{passive:!1});var bs=St("turn-bar"),Xh=St("turn-knob"),xn=null;bs.addEventListener("keydown",i=>{le.failed||yn||!["ArrowRight","ArrowLeft","Home"].includes(i.key)||(i.preventDefault(),i.key==="Home"?zx():Hh((i.key==="ArrowRight"?1:-1)*Math.min(me.width,me.height)*.06,0))});bs.addEventListener("pointerdown",i=>{if(!(le.failed||yn||xn||ke.size>=2||$i!==null)){Vn!==null&&(ke.get(Vn).multi=!0,Vn=null,er()),i.preventDefault(),ca(),Re.init();try{bs.setPointerCapture(i.pointerId)}catch{}xn={id:i.pointerId,x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY},bs.classList.add("active"),Re.haptic(6,40)}});bs.addEventListener("pointermove",i=>{if(!xn||xn.id!==i.pointerId)return;i.preventDefault();let t=i.clientX-xn.x,e=i.clientY-xn.y;xn.x=i.clientX,xn.y=i.clientY,Hh(t*1.45,e*.72,1);let n=xs((i.clientX-xn.startX)*.45,-56,56),s=xs((i.clientY-xn.startY)*.25,-5,5);Xh.style.setProperty("--dx",n.toFixed(1)+"px"),Xh.style.setProperty("--dy",s.toFixed(1)+"px")});function Zx(i){!xn||xn.id!==i.pointerId||(xn=null,ke.size===1&&Vn===null&&($i=ke.keys().next().value),bs.classList.remove("active"),Xh.style.setProperty("--dx","0px"),Xh.style.setProperty("--dy","0px"))}for(let i of["pointerup","pointercancel","lostpointercapture"])bs.addEventListener(i,Zx);for(let i of["pointercancel","pointerup"])window.addEventListener(i,Zx);Nx=!0;for(let i of document.querySelectorAll(".tools .tool"))i.onclick=()=>{fn||yn||(ca(),Re.init(),Kh(sn===i.dataset.tool?null:i.dataset.tool))};St("put-down").onpointerdown=i=>{ke.size&&(i.preventDefault(),Kh(null))};St("put-down").onclick=()=>Kh(null);St("seek").onclick=_T;St("recenter").onclick=zx;St("again").onclick=()=>{Re.init(),le.level?le.retry():Wh()};St("next-guest").onclick=()=>{if(Re.init(),le.level){le.next();return}let i=Ms[(Ms.indexOf(Me)+1)%Ms.length];Jh(i,!0)};St("audio").setAttribute("aria-pressed",String(Re.enabled));St("audio").setAttribute("aria-label",Re.enabled?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3");St("audio").onclick=()=>{let i=Re.toggle();St("audio").setAttribute("aria-pressed",String(i)),St("audio").setAttribute("aria-label",i?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3")};St("guests").onclick=()=>{le.menu(!1),Ni(),ca(),Re.init();let i=St("choices").hidden;St("choices").hidden=!i,St("guests").setAttribute("aria-expanded",String(i))};for(let i of St("choices").querySelectorAll("button"))i.onclick=()=>{Re.init(),Jh(i.dataset.animal,!0)};function Jx(i){requestAnimationFrame(Jx),(me.width!==Qe.clientWidth||me.height!==Qe.clientHeight)&&Zh();let t=i-yx;if(We.isWebGLRenderer&&!document.hidden){Ec=t>65?Ec+1:0,Lh=t<24?Lh+1:0;let m=We.getPixelRatio();Ec>=6&&rT();let p=yp&&t>100?.8:Math.min(1,Fh);Ec>=6&&m>p?(We.setPixelRatio(Math.max(p,m-.35)),Ec=0):Lh>=180&&m<Fh&&(We.setPixelRatio(Math.min(Fh,m+.2)),Lh=0)}let e=Math.min(.1,Math.max(.001,t/1e3));if(yx=i,cn+=e,!Yt){aa.tick(cn),We.render(Fi,ze);return}if(Wx(e),yn){kh+=e;let m=xs(kh/.48,0,1),p=1-m*m,v=!1;for(let _=0;_<ye.count;_++)rn[_]>0&&(rn[_]*=p,v=!0),vi[_]>0&&(vi[_]*=p,v=!0);v&&(kn.attributes.grime.needsUpdate=!0,kn.attributes.lather.needsUpdate=!0),Yt.cleanFlash.value=.55*Math.sin(m*Math.PI),$h(Math.min(99,Math.max(Wc,Math.round(96+m*4)))),m>=1&&dT()}for(let[m,p]of ke)p.captured&&!Qe.hasPointerCapture(m)&&Dp({pointerId:m,type:"lostpointercapture"});let n=ke.get(Vn),s=!!n&&sn!==null&&Yh&&!tr&&!xn&&!fn&&!yn&&!le.failed,r=s?ia.read(me):null,o=s&&$0(zc,ys,_s,me.width,me.height,e,r),a=o&&MT(n);le.step(performance.now(),a?sn:null);let c=a&&!le.failed,l=o&&!le.failed&&!yn&&!fn;if(l?mT(c):St("cursor").hidden=!0,c){if(vs&&(Re.water(!0,sn),vs=!1),Oc=un.damp(Oc,Math.hypot(ys-bp,_s-Sp)/Math.max(8,e*1e3),12,e),bp=ys,Sp=_s,ea+=e,ra||ea>=.032){let m=ra?Math.max(e,.032):ea;ea=0,ra=!1,yT(m)}}else Oc=0,vs||(vs=!0,Re.water(!1),ea=0,ra=!0);sa>0?(sa=Math.max(0,sa-e),Yt.scanTime.value=cn,Yt.scanPulse.value=Math.min(1,sa*1.4)):Yt.scanPulse.value=0;let u=St("target-ring");Ui!==null&&!fn&&!yn?(Dn.fromBufferAttribute(ye,Ui),Ln.localToWorld(Dn),Dn.project(ze),u.hidden=!1,u.style.left=(Dn.x+1)*me.width*.5+"px",u.style.top=(1-Dn.y)*me.height*.5+"px"):u.hidden=!0;let h=sn==="jet"?.114:sn==="foam"?.034:.068,f=sn==="jet"?22:sn==="foam"?11:15;Yt.pressDepth.value=un.damp(Yt.pressDepth.value,h,16,e),Yt.pressFalloff.value=un.damp(Yt.pressFalloff.value,f,16,e);let d=Vr<.13?1.22:c&&ui?sn==="jet"?1.18:sn==="foam"?.55:.92:0;Yt.force.value=un.damp(Yt.force.value,d,c?18:10,e),Yt.cleanFlash.value>.002?Yt.cleanFlash.value=un.damp(Yt.cleanFlash.value,0,5.5,e):Yt.cleanFlash.value=0,cn>Dx&&St("notice").textContent&&(St("notice").textContent="");let g=c&&!yn&&!fn&&!le.failed,x=l&&!yn&&!fn;if(Ke.frame(e,cn,g,cn<Ip,sn,x),g){let m=Ke.shots[0];ia.show(r,{grip:ms(Ke.gripPoint),head:ms(Ke.headPoint),radius:zc.radius,handRadius:zc.radius*.43+1,stream:m.path.slice(0,m.pieces+1).map(ms)},Wc)}else ia.clear();if(Qe.hasAttribute("data-observe-grip")){let m=Ke.primaryHit;Qe.dispatchEvent(new CustomEvent("bath-geometry",{detail:x?{hand:[ys,_s],grip:ms(Ke.gripPoint),head:ms(Ke.headPoint),nozzle:ms(Ke.nozzle),port:g?ms(Ke.shots[0].start):null,water:g,hudCompact:ia.compact,kind:g?m.kind:null,mark:g&&m.kind!=="air"?ms(m.point):null}:{water:!1}}))}oT(),We.render(Fi,ze)}requestAnimationFrame(Jx);Jh(Me,!1).then(()=>lT()).catch(i=>{console.error("Failed to load initial animal:",i),Qi("\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0",!1,6)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
