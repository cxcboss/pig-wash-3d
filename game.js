var pp=0,jh=1,mp=2;var tf=1,xl=2,Li=3,_n=0,hn=1,Ve=2,Qi=0,qs=1,ef=2,nf=3,sf=4,gp=5,Ss=100,xp=101,_p=102,yp=103,vp=104,Mp=200,bp=201,Sp=202,Tp=203,kc=204,Vc=205,wp=206,Ap=207,Ep=208,Cp=209,Rp=210,Ip=211,Pp=212,Dp=213,Lp=214,_l=0,yl=1,vl=2,Ys=3,Ml=4,bl=5,Sl=6,Tl=7,rf=0,Up=1,Fp=2,ji=0,Np=1,Bp=2,Op=3,wl=4,zp=5,kp=6,Vp=7;var of=300,js=301,tr=302,Al=303,El=304,va=306,Ts=1e3,bs=1001,Gc=1002,Un=1003,Gp=1004;var Ma=1005;var Xn=1006,Cl=1007;var Rs=1008;var _i=1009,af=1010,cf=1011,io=1012,Rl=1013,ts=1014,qn=1015,so=1016,Il=1017,Pl=1018,ro=1020,lf=35902,uf=35899,hf=1021,ff=1022,Fn=1023,Wr=1026,oo=1027,Dl=1028,ba=1029,df=1030,Ll=1031;var Ul=1033,Sa=33776,Ta=33777,wa=33778,Aa=33779,Fl=35840,Nl=35841,Bl=35842,Ol=35843,zl=36196,kl=37492,Vl=37496,Gl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,Ql=37818,jl=37819,tu=37820,eu=37821,nu=36492,iu=36494,su=36495,ru=36283,ou=36284,au=36285,cu=36286;var Qo=2300,Hc=2301,Oc=2302,Wh=2400,Xh=2401,qh=2402;var Hp=3200,Wp=3201;var pf=0,Xp=1,es="",Be="srgb",Zs="srgb-linear",jo="linear",be="srgb";var Ws=7680;var Yh=519,qp=512,Yp=513,Zp=514,mf=515,Jp=516,$p=517,Kp=518,Qp=519,Wc=35044,er=35048;var gf="300 es",ti=2e3,ta=2001;var $i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Od=1234567,Zo=Math.PI/180,Xr=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function se(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function _g(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yg(i,t,e){return i!==t?(e-i)/(t-i):0}function Jo(i,t,e){return(1-e)*i+e*t}function vg(i,t,e,n){return Jo(i,t,1-Math.exp(-e*n))}function Mg(i,t=1){return t-Math.abs(xf(i,t*2)-t)}function bg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wg(i,t){return i+Math.random()*(t-i)}function Ag(i){return i*(.5-Math.random())}function Eg(i){i!==void 0&&(Od=i);let t=Od+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cg(i){return i*Zo}function Rg(i){return i*Xr}function Ig(i){return(i&i-1)===0&&i!==0}function Pg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Dg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lg(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ge={DEG2RAD:Zo,RAD2DEG:Xr,generateUUID:Zi,clamp:se,euclideanModulo:xf,mapLinear:_g,inverseLerp:yg,lerp:Jo,damp:vg,pingpong:Mg,smoothstep:bg,smootherstep:Sg,randInt:Tg,randFloat:wg,randFloatSpread:Ag,seededRandom:Eg,degToRad:Cg,radToDeg:Rg,isPowerOfTwo:Ig,ceilPowerOfTwo:Pg,floorPowerOfTwo:Dg,setQuaternionFromProperEuler:Lg,normalize:Me,denormalize:di},At=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(h!==x||c!==f||l!==d||u!==g){let m=1-a,p=c*f+l*d+u*g+h*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),T=Math.atan2(b,p*v);m=Math.sin(m*T)/b,a=Math.sin(a*T)/b}let _=a*v;if(c=c*m+f*_,l=l*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*d-l*f,t[e+1]=c*g+u*f+l*h-a*d,t[e+2]=l*g+u*d+a*f-c*h,t[e+3]=u*g-a*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h+f*d*g;break;case"YZX":this._x=f*u*h+l*d*g,this._y=l*d*h+f*u*g,this._z=l*u*g-f*d*h,this._w=l*u*h-f*d*g;break;case"XZY":this._x=f*u*h-l*d*g,this._y=l*d*h-f*u*g,this._z=l*u*g+f*d*h,this._w=l*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new L,zd=new Ye,ne=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],b=s[2],T=s[5],w=s[8];return r[0]=o*x+a*v+c*b,r[3]=o*m+a*y+c*T,r[6]=o*p+a*_+c*w,r[1]=l*x+u*v+h*b,r[4]=l*m+u*y+h*T,r[7]=l*p+u*_+h*w,r[2]=f*x+d*v+g*b,r[5]=f*m+d*y+g*T,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*o*u-e*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,g=e*h+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(s*l-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(gh.makeScale(t,e)),this}rotate(t){return this.premultiply(gh.makeRotation(-t)),this}translate(t,e){return this.premultiply(gh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gh=new ne;function _f(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){let i=qr("canvas");return i.style.display="block",i}var kd={};function Yr(i){i in kd||(kd[i]=!0,console.warn(i))}function tm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Vd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ug(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Hr(s.r),s.g=Hr(s.g),s.b=Hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:t,whitePoint:n,transfer:jo,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:be,toXYZ:Vd,fromXYZ:Gd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),i}var he=Ug();function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Sr,Xc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Sr===void 0&&(Sr=qr("canvas")),Sr.width=t.width,Sr.height=t.height;let s=Sr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Sr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ji(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ji(e[n]/255)*255):e[n]=Ji(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fg=0,Zr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xh(s[o].image)):r.push(xh(s[o]))}else r=xh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ng=0,_h=new L,yn=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=bs,s=bs,r=Xn,o=Rs,a=Fn,c=_i,l=i.DEFAULT_ANISOTROPY,u=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=Zi(),this.name="",this.source=new Zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_h).x}get height(){return this.source.getSize(_h).y}get depth(){return this.source.getSize(_h).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==of)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ts:t.x=t.x-Math.floor(t.x);break;case bs:t.x=t.x<0?0:1;break;case Gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ts:t.y=t.y-Math.floor(t.y);break;case bs:t.y=t.y<0?0:1;break;case Gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=of;yn.DEFAULT_ANISOTROPY=1;var Oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,b=(p+1)/2,T=(u+f)/4,w=(h+x)/4,R=(g+m)/4;return y>_&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=w/n):_>b?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=R/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=w/r,s=R/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-x)/v,this.z=(f-u)/v,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new yn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Un,this.minFilter=Un,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Se=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ui):ui.fromBufferAttribute(r,o),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)),fc.applyMatrix4(t.matrixWorld),this.union(fc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Oo),dc.subVectors(this.max,Oo),Tr.subVectors(t.a,Oo),wr.subVectors(t.b,Oo),Ar.subVectors(t.c,Oo),gs.subVectors(wr,Tr),xs.subVectors(Ar,wr),Os.subVectors(Tr,Ar);let e=[0,-gs.z,gs.y,0,-xs.z,xs.y,0,-Os.z,Os.y,gs.z,0,-gs.x,xs.z,0,-xs.x,Os.z,0,-Os.x,-gs.y,gs.x,0,-xs.y,xs.x,0,-Os.y,Os.x,0];return!yh(e,Tr,wr,Ar,dc)||(e=[1,0,0,0,1,0,0,0,1],!yh(e,Tr,wr,Ar,dc))?!1:(pc.crossVectors(gs,xs),e=[pc.x,pc.y,pc.z],yh(e,Tr,wr,Ar,dc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new L,new L,new L,new L,new L,new L,new L,new L],ui=new L,fc=new Se,Tr=new L,wr=new L,Ar=new L,gs=new L,xs=new L,Os=new L,Oo=new L,dc=new L,pc=new L,zs=new L;function yh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){zs.fromArray(i,r);let a=s.x*Math.abs(zs.x)+s.y*Math.abs(zs.y)+s.z*Math.abs(zs.z),c=t.dot(zs),l=e.dot(zs),u=n.dot(zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Bg=new Se,zo=new L,vh=new L,Ln=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(vh)),this.expandByPoint(zo.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wi=new L,Mh=new L,mc=new L,_s=new L,bh=new L,gc=new L,Sh=new L,pi=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mh.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),_s.copy(this.origin).sub(Mh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(mc),a=_s.dot(this.direction),c=-_s.dot(mc),l=_s.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Mh).addScaledVector(mc,f),d}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,r){bh.subVectors(e,t),gc.subVectors(n,t),Sh.crossVectors(bh,gc);let o=this.direction.dot(Sh),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_s.subVectors(this.origin,t);let c=a*this.direction.dot(gc.crossVectors(_s,gc));if(c<0)return null;let l=a*this.direction.dot(bh.cross(_s));if(l<0||c+l>o)return null;let u=-a*_s.dot(Sh);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,u,h,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),o=1/Er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*u,d=c*h,g=l*u,x=l*h;e[0]=f-x*a,e[4]=-o*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;e[0]=c*u,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*h,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=x-f*h,e[8]=g*h+d,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-l*u,e[6]=d*h+g,e[10]=f-x*h}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+x,e[5]=o*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Og,t,zg)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),ys.crossVectors(n,Hn),ys.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),ys.crossVectors(n,Hn)),ys.normalize(),xc.crossVectors(Hn,ys),s[0]=ys.x,s[4]=xc.x,s[8]=Hn.x,s[1]=ys.y,s[5]=xc.y,s[9]=Hn.y,s[2]=ys.z,s[6]=xc.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],b=n[15],T=s[0],w=s[4],R=s[8],S=s[12],M=s[1],E=s[5],A=s[9],P=s[13],U=s[2],N=s[6],z=s[10],W=s[14],B=s[3],Y=s[7],O=s[11],q=s[15];return r[0]=o*T+a*M+c*U+l*B,r[4]=o*w+a*E+c*N+l*Y,r[8]=o*R+a*A+c*z+l*O,r[12]=o*S+a*P+c*W+l*q,r[1]=u*T+h*M+f*U+d*B,r[5]=u*w+h*E+f*N+d*Y,r[9]=u*R+h*A+f*z+d*O,r[13]=u*S+h*P+f*W+d*q,r[2]=g*T+x*M+m*U+p*B,r[6]=g*w+x*E+m*N+p*Y,r[10]=g*R+x*A+m*z+p*O,r[14]=g*S+x*P+m*W+p*q,r[3]=v*T+y*M+_*U+b*B,r[7]=v*w+y*E+_*N+b*Y,r[11]=v*R+y*A+_*z+b*O,r[15]=v*S+y*P+_*W+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*u-r*c*u)+m*(+e*l*h-e*a*d-r*o*h+n*o*d+r*a*u-n*l*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=h*m*l-x*f*l+x*c*d-a*m*d-h*c*p+a*f*p,y=g*f*l-u*m*l-g*c*d+o*m*d+u*c*p-o*f*p,_=u*x*l-g*h*l+g*a*d-o*x*d-u*a*p+o*h*p,b=g*h*c-u*x*c-g*a*f+o*x*f+u*a*m-o*h*m,T=e*v+n*y+s*_+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=v*w,t[1]=(x*f*r-h*m*r-x*s*d+n*m*d+h*s*p-n*f*p)*w,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-u*c*r+u*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=_*w,t[9]=(g*h*r-u*x*r-g*n*d+e*x*d+u*n*p-e*h*p)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(u*a*r-o*h*r-u*n*l+e*h*l+o*n*d-e*a*d)*w,t[12]=b*w,t[13]=(u*x*s-g*h*s+g*n*f-e*x*f-u*n*m+e*h*m)*w,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,v=c*l,y=c*u,_=c*h,b=n.x,T=n.y,w=n.z;return s[0]=(1-(x+p))*b,s[1]=(d+_)*b,s[2]=(g-y)*b,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(m+v)*T,s[7]=0,s[8]=(g+y)*w,s[9]=(m-v)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),a=Er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);let l=1/r,u=1/o,h=1/a;return hi.elements[0]*=l,hi.elements[1]*=l,hi.elements[2]*=l,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ti,c=!1){let l=this.elements,u=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===ti)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ta)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti,c=!1){let l=this.elements,u=2/(e-t),h=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===ti)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ta)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Er=new L,hi=new $t,Og=new L(0,0,0),zg=new L(1,1,1),ys=new L,xc=new L,Hn=new L,Hd=new $t,Wd=new Ye,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wd.setFromEuler(this),this.setFromQuaternion(Wd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},kg=0,Xd=new L,Cr=new Ye,Xi=new $t,_c=new L,ko=new L,Vg=new L,Gg=new Ye,qd=new L(1,0,0),Yd=new L(0,1,0),Zd=new L(0,0,1),Jd={type:"added"},Hg={type:"removed"},Rr={type:"childadded",child:null},Th={type:"childremoved",child:null},nn=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Yn,n=new Ye,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new ne}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(t,e){return Cr.setFromAxisAngle(t,e),this.quaternion.premultiply(Cr),this}rotateX(t){return this.rotateOnAxis(qd,t)}rotateY(t){return this.rotateOnAxis(Yd,t)}rotateZ(t){return this.rotateOnAxis(Zd,t)}translateOnAxis(t,e){return Xd.copy(t).applyQuaternion(this.quaternion),this.position.add(Xd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qd,t)}translateY(t){return this.translateOnAxis(Yd,t)}translateZ(t){return this.translateOnAxis(Zd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_c.copy(t):_c.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(ko,_c,this.up):Xi.lookAt(_c,ko,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Cr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hg),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jd),Rr.child=t,this.dispatchEvent(Rr),Rr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,t,Vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,Gg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fi=new L,qi=new L,wh=new L,Yi=new L,Ir=new L,Pr=new L,$d=new L,Ah=new L,Eh=new L,Ch=new L,Rh=new Oe,Ih=new Oe,Ph=new Oe,un=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fi.subVectors(t,e),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fi.subVectors(s,e),qi.subVectors(n,e),wh.subVectors(t,e);let o=fi.dot(fi),a=fi.dot(qi),c=fi.dot(wh),l=qi.dot(qi),u=qi.dot(wh),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Yi.x),c.addScaledVector(o,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rh.setScalar(0),Ih.setScalar(0),Ph.setScalar(0),Rh.fromBufferAttribute(t,e),Ih.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rh,r.x),o.addScaledVector(Ih,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(t,e,n,s){return fi.subVectors(n,e),qi.subVectors(t,e),fi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ir.subVectors(s,n),Pr.subVectors(r,n),Ah.subVectors(t,n);let c=Ir.dot(Ah),l=Pr.dot(Ah);if(c<=0&&l<=0)return e.copy(n);Eh.subVectors(t,s);let u=Ir.dot(Eh),h=Pr.dot(Eh);if(u>=0&&h<=u)return e.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Ir,o);Ch.subVectors(t,r);let d=Ir.dot(Ch),g=Pr.dot(Ch);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Pr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return $d.subVectors(r,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector($d,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Ir,o).addScaledVector(Pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},yc={h:0,s:0,l:0};function Dh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=xf(t,1),e=se(e,0,1),n=se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Dh(o,r,t+1/3),this.g=Dh(o,r,t),this.b=Dh(o,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){let n=em[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}copyLinearToSRGB(t){return this.r=Hr(t.r),this.g=Hr(t.g),this.b=Hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return he.workingToColorSpace(gn.copy(this),t),Math.round(se(gn.r*255,0,255))*65536+Math.round(se(gn.g*255,0,255))*256+Math.round(se(gn.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(gn.copy(this),e);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Be){he.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,s=gn.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+e,vs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vs),t.getHSL(yc);let n=Jo(vs.h,yc.h,e),s=Jo(vs.s,yc.s,e),r=Jo(vs.l,yc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new jt;jt.NAMES=em;var Wg=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=qs,this.side=_n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=Vc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qs&&(n.blending=this.blending),this.side!==_n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==Vc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ze=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=rf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var je=new L,vc=new At,Xg=0,ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wc,this.updateRanges=[],this.gpuType=qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vc.fromBufferAttribute(this,e),vc.applyMatrix3(t),this.setXY(e,vc.x,vc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=di(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=di(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=di(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=di(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wc&&(t.usage=this.usage),t}};var na=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},qg=0,jn=new $t,Lh=new nn,Dr=new L,Wn=new Se,Vo=new Se,an=new L,Ue=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_f(t)?ia:na)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Lh.lookAt(t),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Se);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Wn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Wn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Wn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Wn.min),this.boundingBox.expandByPoint(Wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Wn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vo.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Wn.min,Vo.min),Wn.expandByPoint(an),an.addVectors(Wn.max,Vo.max),Wn.expandByPoint(an)):(Wn.expandByPoint(Vo.min),Wn.expandByPoint(Vo.max))}Wn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)an.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(an));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)an.fromBufferAttribute(a,l),c&&(Dr.fromBufferAttribute(t,l),an.add(Dr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;let l=new L,u=new L,h=new L,f=new At,d=new At,g=new At,x=new L,m=new L;function p(R,S,M){l.fromBufferAttribute(n,R),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),d.sub(f),g.sub(f);let E=1/(d.x*g.y-g.x*d.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(E),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(E),a[R].add(x),a[S].add(x),a[M].add(x),c[R].add(m),c[S].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){let M=v[R],E=M.start,A=M.count;for(let P=E,U=E+A;P<U;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new L,_=new L,b=new L,T=new L;function w(R){b.fromBufferAttribute(s,R),T.copy(b);let S=a[R];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),_.crossVectors(T,S);let E=_.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,E)}for(let R=0,S=v.length;R<S;++R){let M=v[R],E=M.start,A=M.count;for(let P=E,U=E+A;P<U;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*u;for(let p=0;p<u;p++)f[g++]=l[d++]}return new ye(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kd=new $t,ks=new pi,Mc=new Ln,Qd=new L,bc=new L,Sc=new L,Tc=new L,Uh=new L,wc=new L,jd=new L,Ac=new L,oe=class extends nn{constructor(t=new Ue,e=new Ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){wc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Uh.fromBufferAttribute(h,t),o?wc.addScaledVector(Uh,u):wc.addScaledVector(Uh.sub(e),u))}e.add(wc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(r),ks.copy(t.ray).recast(t.near),!(Mc.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Mc,Qd)===null||ks.origin.distanceToSquared(Qd)>(t.far-t.near)**2))&&(Kd.copy(r).invert(),ks.copy(t.ray).applyMatrix4(Kd),!(n.boundingBox!==null&&ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let T=a.getX(_),w=a.getX(_+1),R=a.getX(_+2);s=Ec(this,p,t,n,l,u,h,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=Ec(this,o,t,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,b=y;_<b;_+=3){let T=_,w=_+1,R=_+2;s=Ec(this,p,t,n,l,u,h,T,w,R),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Ec(this,o,t,n,l,u,h,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Yg(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===_n,a),c===null)return null;Ac.copy(a),Ac.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ac);return l<e.near||l>e.far?null:{distance:l,point:Ac.clone(),object:i}}function Ec(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,bc),i.getVertexPosition(c,Sc),i.getVertexPosition(l,Tc);let u=Yg(i,t,e,n,bc,Sc,Tc,jd);if(u){let h=new L;un.getBarycoord(jd,bc,Sc,Tc,h),s&&(u.uv=un.getInterpolatedAttribute(s,a,c,l,h,new At)),r&&(u.uv1=un.getInterpolatedAttribute(r,a,c,l,h,new At)),o&&(u.normal=un.getInterpolatedAttribute(o,a,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};un.getNormal(bc,Sc,Tc,f.normal),u.face=f,u.barycoord=h}return u}var mi=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(h,2));function g(x,m,p,v,y,_,b,T,w,R,S){let M=_/w,E=b/R,A=_/2,P=b/2,U=T/2,N=w+1,z=R+1,W=0,B=0,Y=new L;for(let O=0;O<z;O++){let q=O*E-P;for(let Q=0;Q<N;Q++){let st=Q*M-A;Y[x]=st*v,Y[m]=q*y,Y[p]=U,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[m]=0,Y[p]=T>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Q/w),h.push(1-O/R),W+=1}}for(let O=0;O<R;O++)for(let q=0;q<w;q++){let Q=f+q+N*O,st=f+q+N*(O+1),it=f+(q+1)+N*(O+1),ot=f+(q+1)+N*O;c.push(Q,st,ot),c.push(st,it,ot),B+=6}a.addGroup(d,B,S),d+=B,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function nr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=nr(i[e]);for(let s in n)t[s]=n[s]}return t}function Zg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var nm={clone:nr,merge:vn},Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=Zg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},sa=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new L,tp=new At,ep=new At,Pn=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,tp,ep),e.subVectors(ep,tp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Lr=-90,Ur=1,Zc=class extends nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(Lr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new Pn(Lr,Ur,t,e);r.layers=this.layers,this.add(r);let o=new Pn(Lr,Ur,t,e);o.layers=this.layers,this.add(o);let a=new Pn(Lr,Ur,t,e);a.layers=this.layers,this.add(a);let c=new Pn(Lr,Ur,t,e);c.layers=this.layers,this.add(c);let l=new Pn(Lr,Ur,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ta)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ra=class extends yn{constructor(t=[],e=js,n,s,r,o,a,c,l,u){super(t,e,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Jc=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ra(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new mi(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:Qi});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===Rs&&(e.minFilter=Xn),new Zc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},_e=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _e;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Kr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},oa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new L,Qr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=di(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=di(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=di(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=di(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=di(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),n=Me(n,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fr,Go=new L,Nr=new L,Br=new L,Or=new At,Ho=new At,im=new $t,Cc=new L,Wo=new L,Rc=new L,np=new At,Fh=new At,ip=new At,Js=class extends nn{constructor(t=new ws){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new Ue;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new oa(e,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new Qr(n,3,0,!1)),Fr.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Fr,this.material=t,this.center=new At(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Nr.setFromMatrixScale(this.matrixWorld),im.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Br.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Nr.multiplyScalar(-Br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ic(Cc.set(-.5,-.5,0),Br,o,Nr,s,r),Ic(Wo.set(.5,-.5,0),Br,o,Nr,s,r),Ic(Rc.set(.5,.5,0),Br,o,Nr,s,r),np.set(0,0),Fh.set(1,0),ip.set(1,1);let a=t.ray.intersectTriangle(Cc,Wo,Rc,!1,Go);if(a===null&&(Ic(Wo.set(-.5,.5,0),Br,o,Nr,s,r),Fh.set(0,1),a=t.ray.intersectTriangle(Cc,Rc,Wo,!1,Go),a===null))return;let c=t.ray.origin.distanceTo(Go);c<t.near||c>t.far||e.push({distance:c,point:Go.clone(),uv:un.getInterpolation(Go,Cc,Wo,Rc,np,Fh,ip,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ic(i,t,e,n,s,r){Or.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ho.x=r*Or.x-s*Or.y,Ho.y=s*Or.x+r*Or.y):Ho.copy(Or),i.copy(t),i.x+=Ho.x,i.y+=Ho.y,i.applyMatrix4(im)}var Xs=class extends yn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Un,u=Un,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jr=class extends ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zr=new $t,sp=new $t,Pc=[],rp=new Se,Qg=new $t,Xo=new oe,qo=new Ln,aa=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Se),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),rp.copy(t.boundingBox).applyMatrix4(zr),this.boundingBox.union(rp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ln),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zr),qo.copy(t.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(qo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qo.copy(this.boundingSphere),qo.applyMatrix4(n),t.ray.intersectsSphere(qo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),sp.multiplyMatrices(n,zr),Xo.matrixWorld=sp,Xo.raycast(t,Pc);for(let o=0,a=Pc.length;o<a;o++){let c=Pc[o];c.instanceId=r,c.object=this,e.push(c)}Pc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xs(new Float32Array(s*this.count),s,this.count,Dl,qn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nh=new L,jg=new L,tx=new ne,Dn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Nh.subVectors(n,e).cross(jg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Nh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tx.getNormalMatrix(t),s=this.coplanarPoint(Nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vs=new Ln,ex=new At(.5,.5),Dc=new L,As=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],v=r[12],y=r[13],_=r[14],b=r[15];if(s[0].setComponents(l-o,d-u,p-g,b-v).normalize(),s[1].setComponents(l+o,d+u,p+g,b+v).normalize(),s[2].setComponents(l+a,d+h,p+x,b+y).normalize(),s[3].setComponents(l-a,d-h,p-x,b-y).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,b-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,b-_).normalize(),e===ti)s[5].setComponents(l+c,d+f,p+m,b+_).normalize();else if(e===ta)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(t){Vs.center.set(0,0,0);let e=ex.distanceTo(t.center);return Vs.radius=.7071067811865476+e,Vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dc.x=s.normal.x>0?t.max.x:t.min.x,Dc.y=s.normal.y>0?t.max.y:t.min.y,Dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ci=new $t,Ri=new As,$c=class i{constructor(){this.coordinateSystem=ti}intersectsObject(t,e){if(!e.isArrayCamera||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(Ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,s.coordinateSystem,s.reversedDepth),Ri.intersectsObject(t))return!0}return!1}intersectsSprite(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(Ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,s.coordinateSystem,s.reversedDepth),Ri.intersectsSprite(t))return!0}return!1}intersectsSphere(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(Ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,s.coordinateSystem,s.reversedDepth),Ri.intersectsSphere(t))return!0}return!1}intersectsBox(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(Ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,s.coordinateSystem,s.reversedDepth),Ri.intersectsBox(t))return!0}return!1}containsPoint(t,e){if(!e||!e.cameras||e.cameras.length===0)return!1;for(let n=0;n<e.cameras.length;n++){let s=e.cameras[n];if(Ci.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),Ri.setFromProjectionMatrix(Ci,s.coordinateSystem,s.reversedDepth),Ri.containsPoint(t))return!0}return!1}clone(){return new i}};function Bh(i,t){return i-t}function nx(i,t){return i.z-t.z}function ix(i,t){return t.z-i.z}var Zh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},In=new $t,sx=new jt(1,1,1),op=new As,rx=new $c,Lc=new Se,Gs=new Ln,Yo=new L,ap=new L,ox=new L,Oh=new Zh,xn=new oe,Uc=[];function ax(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function Hs(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var ca=class extends oe{constructor(t,e,n=e*2,s){super(new Ue,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Xs(e,t,t,Fn,qn);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Xs(e,t,t,ba,ts);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Xs(e,t,t,Fn,qn);n.colorSpace=he.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(n*c),h=new ye(u,c,l);e.setAttribute(r,h)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new ye(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Se);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingBoxAt(r,Lc).applyMatrix4(In),t.union(Lc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,In),this.getBoundingSphereAt(r,Gs).applyMatrix4(In),t.union(Gs)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Bh),s=this._availableInstanceIds.shift(),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;In.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(sx.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Bh),c=this._availableGeometryIds.shift(),r[c]=s):(c=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(c,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let u in n.attributes){let h=e.getAttribute(u),f=n.getAttribute(u);ax(h,f,c);let d=h.itemSize;for(let g=h.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<d;p++)f.setComponent(m,p,0)}f.needsUpdate=!0,f.addUpdateRange(c*d,l*d)}if(s){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let f=0;f<o.count;f++)r.setX(u+f,c+o.getX(f));for(let f=o.count,d=h;f<d;f++)r.setX(u+f,c);r.needsUpdate=!0,r.addUpdateRange(u,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=s[o],l=n[c];if(l.active!==!1){if(r.index!==null){if(l.indexStart!==e){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=l,d=r.index,g=d.array,x=t-h;for(let m=u;m<u+f;m++)g[m]=g[m]+x;d.array.copyWithin(e,u,u+f),d.addUpdateRange(e,f),l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:u,reservedVertexCount:h}=l,f=r.attributes;for(let d in f){let g=f[d],{array:x,itemSize:m}=g;x.copyWithin(t*m,u*m,(u+h)*m),g.addUpdateRange(t*m,h*m)}l.vertexStart=t}t+=l.reservedVertexCount,l.start=r.index?l.indexStart:l.vertexStart,this._nextIndexStart=r.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Se,o=n.index,a=n.attributes.position;for(let c=s.start,l=s.start+s.count;c<l;c++){let u=c;o&&(u=o.getX(u)),r.expandByPoint(Yo.fromBufferAttribute(a,u))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new Ln;this.getBoundingBoxAt(t,Lc),Lc.getCenter(r.center);let o=n.index,a=n.attributes.position,c=0;for(let l=s.start,u=s.start+s.count;l<u;l++){let h=l;o&&(h=o.getX(h)),Yo.fromBufferAttribute(a,h),c=Math.max(c,r.center.distanceToSquared(Yo))}r.radius=Math.sqrt(c),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Bh);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);Hs(this._multiDrawCounts,s),Hs(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r,this._maxInstanceCount=t;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Hs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Hs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Hs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${e}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ue,this._initializeGeometry(r));let o=this.geometry;r.index&&Hs(r.index.array,o.index.array);for(let a in r.attributes)Hs(r.attributes[a].array,o.attributes[a].array)}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Se),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new Ln);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,u=s[l];xn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(l,xn.geometry.boundingBox),this.getBoundingSphereAt(l,xn.geometry.boundingSphere),xn.raycast(t,Uc);for(let h=0,f=Uc.length;h<f;h++){let d=Uc[h];d.object=this,d.batchId=a,e.push(d)}Uc.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(t,e,n,s,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=s.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,d=this._indirectTexture,g=d.image.data,x=n.isArrayCamera?rx:op;f&&!n.isArrayCamera&&(In.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),op.setFromProjectionMatrix(In,n.coordinateSystem,n.reversedDepth));let m=0;if(this.sortObjects){In.copy(this.matrixWorld).invert(),Yo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(In),ap.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(In);for(let y=0,_=c.length;y<_;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,In),this.getBoundingSphereAt(b,Gs).applyMatrix4(In);let T=!1;if(f&&(T=!x.intersectsSphere(Gs,n)),!T){let w=h[b],R=ox.subVectors(Gs.center,Yo).dot(ap);Oh.push(w.start,w.count,R,y)}}let p=Oh.list,v=this.customSort;v===null?p.sort(r.transparent?ix:nx):v.call(this,p,n);for(let y=0,_=p.length;y<_;y++){let b=p[y];l[m]=b.start*a,u[m]=b.count,g[m]=b.index,m++}Oh.reset()}else for(let p=0,v=c.length;p<v;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,_=!1;if(f&&(this.getMatrixAt(p,In),this.getBoundingSphereAt(y,Gs).applyMatrix4(In),_=!x.intersectsSphere(Gs,n)),!_){let b=h[y];l[m]=b.start*a,u[m]=b.count,g[m]=p,m++}}d.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(t,e,n,s,r,o){this.onBeforeRender(t,null,s,r,o)}};var Zn=class extends yn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},la=class extends yn{constructor(t,e,n=ts,s,r,o,a=Un,c=Un,l,u=Wr,h=1){if(u!==Wr&&u!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ua=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ha=class i extends Ue{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],c=[],l=[],u=e/2,h=Math.PI/2*t,f=e,d=2*h+f,g=n*2+r,x=s+1,m=new L,p=new L;for(let v=0;v<=g;v++){let y=0,_=0,b=0,T=0;if(v<=n){let S=v/n,M=S*Math.PI/2;_=-u-t*Math.cos(M),b=t*Math.sin(M),T=-t*Math.cos(M),y=S*h}else if(v<=n+r){let S=(v-n)/r;_=-u+S*e,b=t,T=0,y=h+S*f}else{let S=(v-n-r)/n,M=S*Math.PI/2;_=u+t*Math.sin(M),b=t*Math.cos(M),T=t*Math.sin(M),y=h+f+S*h}let w=Math.max(0,Math.min(1,y/d)),R=0;v===0?R=.5/s:v===g&&(R=-.5/s);for(let S=0;S<=s;S++){let M=S/s,E=M*Math.PI*2,A=Math.sin(E),P=Math.cos(E);p.x=-b*P,p.y=_,p.z=b*A,a.push(p.x,p.y,p.z),m.set(-b*P,T,b*A),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+R,w)}if(v>0){let S=(v-1)*x;for(let M=0;M<s;M++){let E=S+M,A=S+M+1,P=v*x+M,U=v*x+M+1;o.push(E,A,P),o.push(A,U,P)}}}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fa=class i extends Ue{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new L,u=new At;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let d=n+h/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Pi=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function v(){let _=new L,b=new L,T=0,w=(e-t)/n;for(let R=0;R<=r;R++){let S=[],M=R/r,E=M*(e-t)+t;for(let A=0;A<=s;A++){let P=A/s,U=P*c+a,N=Math.sin(U),z=Math.cos(U);b.x=E*N,b.y=-M*n+m,b.z=E*z,h.push(b.x,b.y,b.z),_.set(N,w,z).normalize(),f.push(_.x,_.y,_.z),d.push(P,1-M),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let M=x[S][R],E=x[S+1][R],A=x[S+1][R+1],P=x[S][R+1];(t>0||S!==0)&&(u.push(M,E,P),T+=3),(e>0||S!==r-1)&&(u.push(E,A,P),T+=3)}l.addGroup(p,T,0),p+=T}function y(_){let b=g,T=new At,w=new L,R=0,S=_===!0?t:e,M=_===!0?1:-1;for(let A=1;A<=s;A++)h.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let E=g;for(let A=0;A<=s;A++){let U=A/s*c+a,N=Math.cos(U),z=Math.sin(U);w.x=S*z,w.y=m*M,w.z=S*N,h.push(w.x,w.y,w.z),f.push(0,M,0),T.x=N*.5+.5,T.y=z*.5*M+.5,d.push(T.x,T.y),g++}for(let A=0;A<s;A++){let P=b+A,U=E+A;_===!0?u.push(U,U+1,P):u.push(U+1,U,P),R+=3}l.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Kc=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new L,_=new L,b=new L;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],_),d(e[T+2],b),c(y,_,b,v)}function c(v,y,_,b){let T=b+1,w=[];for(let R=0;R<=T;R++){w[R]=[];let S=v.clone().lerp(_,R/T),M=y.clone().lerp(_,R/T),E=T-R;for(let A=0;A<=E;A++)A===0&&R===T?w[R][A]=S:w[R][A]=S.clone().lerp(M,A/E)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){let M=Math.floor(S/2);S%2===0?(f(w[R][M+1]),f(w[R+1][M]),f(w[R][M])):(f(w[R][M+1]),f(w[R+1][M+1]),f(w[R+1][M]))}}function l(v){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let v=new L;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,b=p(v)/Math.PI+.5;o.push(_,1-b)}g(),h()}function h(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],b=o[v+4],T=Math.max(y,_,b),w=Math.min(y,_,b);T>.9&&w<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new L,y=new L,_=new L,b=new L,T=new At,w=new At,R=new At;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),b.copy(v).add(y).add(_).divideScalar(3);let E=m(b);x(T,M+0,v,E),x(w,M+2,y,E),x(R,M+4,_,E)}}function x(v,y,_,b){b<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new At:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new L,s=[],r=[],o=[],a=new L,c=new $t;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},da=class extends ei{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qc=class extends da{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Fc=new L,zh=new vf,kh=new vf,Vh=new vf,ni=class extends ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Fc.subVectors(s[0],s[1]).add(s[0]),l=Fc);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Fc.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Fc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),zh.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,g,x,m),kh.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,g,x,m),Vh.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(zh.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),kh.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Vh.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(zh.calc(c),kh.calc(c),Vh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function cp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function cx(i,t){let e=1-i;return e*e*t}function lx(i,t){return 2*(1-i)*i*t}function ux(i,t){return i*i*t}function $o(i,t,e,n){return cx(i,t)+lx(i,e)+ux(i,n)}function hx(i,t){let e=1-i;return e*e*e*t}function fx(i,t){let e=1-i;return 3*e*e*i*t}function dx(i,t){return 3*(1-i)*i*i*t}function px(i,t){return i*i*i*t}function Ko(i,t,e,n,s){return hx(i,t)+fx(i,e)+dx(i,n)+px(i,s)}var jc=class extends ei{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends ei{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},el=class extends ei{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nl=class extends ei{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},il=class extends ei{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends ei{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($o(t,s.x,r.x,o.x),$o(t,s.y,r.y,o.y),$o(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(cp(a,c.x,l.x,u.x,h.x),cp(a,c.y,l.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},mx=Object.freeze({__proto__:null,ArcCurve:Qc,CatmullRomCurve3:ni,CubicBezierCurve:jc,CubicBezierCurve3:tl,EllipseCurve:da,LineCurve:el,LineCurve3:nl,QuadraticBezierCurve:il,QuadraticBezierCurve3:pa,SplineCurve:sl});var ma=class i extends Kc{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Jn=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let v=p*f-o;for(let y=0;y<l;y++){let _=y*h-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){let y=v+l*p,_=v+l*(p+1),b=v+1+l*(p+1),T=v+1+l*p;d.push(y,_,T),d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},to=class i extends Ue{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],h=t,f=(e-t)/s,d=new L,g=new At;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let v=p+m,y=v,_=v+n+1,b=v+n+2,T=v+1;a.push(y,_,T),a.push(_,b,T)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Nn=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let T=b/e;h.x=-t*Math.cos(s+T*r)*Math.sin(o+y*a),h.y=t*Math.cos(o+y*a),h.z=t*Math.sin(s+T*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(T+_,1-y),v.push(l++)}u.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=u[p][v+1],_=u[p][v],b=u[p+1][v],T=u[p+1][v+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||c<Math.PI)&&d.push(_,b,T)}this.setIndex(d),this.setAttribute("position",new ae(g,3)),this.setAttribute("normal",new ae(x,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Di=class i extends Ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;h.x=(t+e*Math.cos(m))*Math.cos(x),h.y=(t+e*Math.cos(m))*Math.sin(x),h.z=e*Math.sin(m),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,v=(s+1)*d+g;o.push(x,m,v),o.push(m,p,v)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var xi=class i extends Ue{constructor(t=new pa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new At,u=new L,h=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ae(h,3)),this.setAttribute("normal",new ae(f,3)),this.setAttribute("uv",new ae(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),v(),p()}function m(y){u=t.getPointAt(y/e,u);let _=o.normals[y],b=o.binormals[y];for(let T=0;T<=s;T++){let w=T/s*Math.PI*2,R=Math.sin(w),S=-Math.cos(w);c.x=S*_.x+R*b.x,c.y=S*_.y+R*b.y,c.z=S*_.z+R*b.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let b=(s+1)*(y-1)+(_-1),T=(s+1)*y+(_-1),w=(s+1)*y+_,R=(s+1)*(y-1)+_;g.push(b,T,R),g.push(T,w,R)}}function v(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new mx[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ce=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pf,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function gx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},al=class extends $s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=t,a=2*e-n;break;case qh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Xh:o=t,c=2*n-e;break;case qh:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let b=0;b!==a;++b)r[b]=p*o[u+b]+v*o[l+b]+y*o[c+b]+_*o[h+b];return r}},cl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},ll=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nc(e,this.TimeBufferType),this.values=Nc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nc(t.times,Array),values:Nc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Qo:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&gx(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Hc;var Es=class extends $n{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Qo;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="color";var hl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="number";var fl=class extends $s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)Ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},ga=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};ga.prototype.ValueTypeName="quaternion";ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends $n{constructor(t,e,n){super(t,e,n)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Qo;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var zc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},pl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],g=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sm=new pl,eo=class{constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};eo.DEFAULT_MATERIAL_NAME="__DEFAULT";var kr=new WeakMap,ml=class extends eo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=zc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=kr.get(o);h===void 0&&(h=[],kr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=qr("img");function c(){u(),e&&e(this);let h=kr.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}kr.delete(this),r.manager.itemEnd(t)}function l(h){u(),s&&s(h),zc.remove(`image:${t}`);let f=kr.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}kr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),zc.add(`image:${t}`,a),r.manager.itemStart(t),a.src=t,a}};var xa=class extends eo{constructor(t){super(t)}load(t,e,n,s){let r=new yn,o=new ml(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},_a=class extends nn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ya=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gh=new $t,lp=new L,up=new L,Jh=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new As,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lp.setFromMatrixPosition(t.matrixWorld),e.position.copy(lp),up.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(up),e.updateMatrixWorld(),Gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gh,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ks=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$h=class extends Jh{constructor(){super(new Ks(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},no=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new $h}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gl=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Mf="\\[\\]\\.:\\/",xx=new RegExp("["+Mf+"]","g"),bf="[^"+Mf+"]",_x="[^"+Mf.replace("\\.","")+"]",yx=/((?:WC+[\/:])*)/.source.replace("WC",bf),vx=/(WCOD+)?/.source.replace("WCOD",_x),Mx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bf),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bf),Sx=new RegExp("^"+yx+vx+Mx+bx+"$"),Tx=["material","materials","bones","map"],Kh=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xx,"")}static parseTrackName(t){let e=Sx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Tx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Kh;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mS=new Float32Array(1);var hp=new $t,Qs=class{constructor(t,e,n=0,s=1/0){this.ray=new pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(t,e=!0,n=[]){return Qh(t,this,n,e),n.sort(fp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qh(t[s],this,n,e);return n.sort(fp),n}};function fp(i,t){return i.distance-t.distance}function Qh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],t,e,!0)}}var dp=new L,Bc=new L,Vr=new L,Gr=new L,Hh=new L,wx=new L,Ax=new L,En=class{constructor(t=new L,e=new L){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){dp.subVectors(t,this.start),Bc.subVectors(this.end,this.start);let n=Bc.dot(Bc),r=Bc.dot(dp)/n;return e&&(r=se(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=wx,n=Ax){let s=10000000000000001e-32,r,o,a=this.start,c=t.start,l=this.end,u=t.end;Vr.subVectors(l,a),Gr.subVectors(u,c),Hh.subVectors(a,c);let h=Vr.dot(Vr),f=Gr.dot(Gr),d=Gr.dot(Hh);if(h<=s&&f<=s)return e.copy(a),n.copy(c),e.sub(n),e.dot(e);if(h<=s)r=0,o=d/f,o=se(o,0,1);else{let g=Vr.dot(Hh);if(f<=s)o=0,r=se(-g/h,0,1);else{let x=Vr.dot(Gr),m=h*f-x*x;m!==0?r=se((x*d-g*f)/m,0,1):r=0,o=(x*r+d)/f,o<0?(o=0,r=se(-g/h,0,1)):o>1&&(o=1,r=se((x-g)/h,0,1))}}return e.copy(a).add(Vr.multiplyScalar(r)),n.copy(c).add(Gr.multiplyScalar(o)),e.sub(n),e.dot(e)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Sf(i,t,e,n){let s=Ex(n);switch(e){case hf:return i*t;case Dl:return i*t/s.components*s.byteLength;case ba:return i*t/s.components*s.byteLength;case df:return i*t*2/s.components*s.byteLength;case Ll:return i*t*2/s.components*s.byteLength;case ff:return i*t*3/s.components*s.byteLength;case Fn:return i*t*4/s.components*s.byteLength;case Ul:return i*t*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nl:case Ol:return Math.max(i,16)*Math.max(t,8)/4;case Fl:case Bl:return Math.max(i,8)*Math.max(t,8)/2;case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tu:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case eu:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nu:case iu:case su:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ru:case ou:return Math.ceil(i/4)*Math.ceil(t/4)*8;case au:case cu:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ex(i){switch(i){case _i:case af:return{byteLength:1,components:1};case io:case cf:case so:return{byteLength:2,components:1};case Il:case Pl:return{byteLength:2,components:4};case ts:case Rl:case qn:return{byteLength:4,components:1};case lf:case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cm(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Px(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,Vx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,t_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,n_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,i_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",l_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p_=`#ifdef USE_ENVMAP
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
#endif`,m_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,__=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y_=`#ifdef USE_GRADIENTMAP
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
}`,v_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S_=`uniform bool receiveShadow;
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
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,w_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,I_=`struct PhysicalMaterial {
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
}`,P_=`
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,k_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V_=`#if defined( USE_POINTS_UV )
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
#endif`,G_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,W_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,X_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,Z_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,My=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,by=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dy=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,Oy=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,ky=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,Jy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,tv=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,nv=`#define STANDARD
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
}`,iv=`#define TOON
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
}`,sv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,lv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Dx,alphahash_pars_fragment:Lx,alphamap_fragment:Ux,alphamap_pars_fragment:Fx,alphatest_fragment:Nx,alphatest_pars_fragment:Bx,aomap_fragment:Ox,aomap_pars_fragment:zx,batching_pars_vertex:kx,batching_vertex:Vx,begin_vertex:Gx,beginnormal_vertex:Hx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:Jx,clipping_planes_vertex:$x,color_fragment:Kx,color_pars_fragment:Qx,color_pars_vertex:jx,color_vertex:t_,common:e_,cube_uv_reflection_fragment:n_,defaultnormal_vertex:i_,displacementmap_pars_vertex:s_,displacementmap_vertex:r_,emissivemap_fragment:o_,emissivemap_pars_fragment:a_,colorspace_fragment:c_,colorspace_pars_fragment:l_,envmap_fragment:u_,envmap_common_pars_fragment:h_,envmap_pars_fragment:f_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:T_,envmap_vertex:p_,fog_vertex:m_,fog_pars_vertex:g_,fog_fragment:x_,fog_pars_fragment:__,gradientmap_pars_fragment:y_,lightmap_pars_fragment:v_,lights_lambert_fragment:M_,lights_lambert_pars_fragment:b_,lights_pars_begin:S_,lights_toon_fragment:w_,lights_toon_pars_fragment:A_,lights_phong_fragment:E_,lights_phong_pars_fragment:C_,lights_physical_fragment:R_,lights_physical_pars_fragment:I_,lights_fragment_begin:P_,lights_fragment_maps:D_,lights_fragment_end:L_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:B_,map_fragment:O_,map_pars_fragment:z_,map_particle_fragment:k_,map_particle_pars_fragment:V_,metalnessmap_fragment:G_,metalnessmap_pars_fragment:H_,morphinstance_vertex:W_,morphcolor_vertex:X_,morphnormal_vertex:q_,morphtarget_pars_vertex:Y_,morphtarget_vertex:Z_,normal_fragment_begin:J_,normal_fragment_maps:$_,normal_pars_fragment:K_,normal_pars_vertex:Q_,normal_vertex:j_,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:sy,opaque_fragment:ry,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:uy,roughnessmap_fragment:hy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:_y,skinning_vertex:yy,skinnormal_vertex:vy,specularmap_fragment:My,specularmap_pars_fragment:by,tonemapping_fragment:Sy,tonemapping_pars_fragment:Ty,transmission_fragment:wy,transmission_pars_fragment:Ay,uv_pars_fragment:Ey,uv_pars_vertex:Cy,uv_vertex:Ry,worldpos_vertex:Iy,background_vert:Py,background_frag:Dy,backgroundCube_vert:Ly,backgroundCube_frag:Uy,cube_vert:Fy,cube_frag:Ny,depth_vert:By,depth_frag:Oy,distanceRGBA_vert:zy,distanceRGBA_frag:ky,equirect_vert:Vy,equirect_frag:Gy,linedashed_vert:Hy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:Jy,meshmatcap_frag:$y,meshnormal_vert:Ky,meshnormal_frag:Qy,meshphong_vert:jy,meshphong_frag:tv,meshphysical_vert:ev,meshphysical_frag:nv,meshtoon_vert:iv,meshtoon_frag:sv,points_vert:rv,points_frag:ov,shadow_vert:av,shadow_frag:cv,sprite_vert:lv,sprite_frag:uv},Ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Ui={basic:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:vn([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:vn([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:vn([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:vn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:vn([Ct.points,Ct.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:vn([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:vn([Ct.common,Ct.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:vn([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:vn([Ct.sprite,Ct.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:vn([Ct.common,Ct.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:vn([Ct.lights,Ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ui.physical={uniforms:vn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var lu={r:0,b:0,g:0},ir=new Yn,hv=new $t;function fv(i,t,e,n,s,r,o){let a=new jt(0),c=r===!0?0:1,l,u,h=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let b=g(_);b&&(b.isCubeTexture||b.mapping===va)?(u===void 0&&(u=new oe(new mi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:nr(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ir.copy(_.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(ir)),u.material.toneMapped=he.getTransfer(b.colorSpace)!==be,(h!==b||f!==b.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new oe(new Jn(2,2),new gi({name:"BackgroundMaterial",uniforms:nr(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==be,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(lu,yf(i)),n.buffers.color.setClear(lu.r,lu.g,lu.b,_,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:v}}function dv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,E,A,P,U){let N=!1,z=h(P,A,E);r!==z&&(r=z,l(r.object)),N=d(M,P,A,U),N&&g(M,P,A,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(M,E,A,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,E,A){let P=A.wireframe===!0,U=n[M.id];U===void 0&&(U={},n[M.id]=U);let N=U[E.id];N===void 0&&(N={},U[E.id]=N);let z=N[P];return z===void 0&&(z=f(c()),N[P]=z),z}function f(M){let E=[],A=[],P=[];for(let U=0;U<e;U++)E[U]=0,A[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:A,attributeDivisors:P,object:M,attributes:{},index:null}}function d(M,E,A,P){let U=r.attributes,N=E.attributes,z=0,W=A.getAttributes();for(let B in W)if(W[B].location>=0){let O=U[B],q=N[B];if(q===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),O===void 0||O.attribute!==q||q&&O.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==P}function g(M,E,A,P){let U={},N=E.attributes,z=0,W=A.getAttributes();for(let B in W)if(W[B].location>=0){let O=N[B];O===void 0&&(B==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),B==="instanceColor"&&M.instanceColor&&(O=M.instanceColor));let q={};q.attribute=O,O&&O.data&&(q.data=O.data),U[B]=q,z++}r.attributes=U,r.attributesNum=z,r.index=P}function x(){let M=r.newAttributes;for(let E=0,A=M.length;E<A;E++)M[E]=0}function m(M){p(M,0)}function p(M,E){let A=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;A[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),U[M]!==E&&(i.vertexAttribDivisor(M,E),U[M]=E)}function v(){let M=r.newAttributes,E=r.enabledAttributes;for(let A=0,P=E.length;A<P;A++)E[A]!==M[A]&&(i.disableVertexAttribArray(A),E[A]=0)}function y(M,E,A,P,U,N,z){z===!0?i.vertexAttribIPointer(M,E,A,U,N):i.vertexAttribPointer(M,E,A,P,U,N)}function _(M,E,A,P){x();let U=P.attributes,N=A.getAttributes(),z=E.defaultAttributeValues;for(let W in N){let B=N[W];if(B.location>=0){let Y=U[W];if(Y===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Y=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Y=M.instanceColor)),Y!==void 0){let O=Y.normalized,q=Y.itemSize,Q=t.get(Y);if(Q===void 0)continue;let st=Q.buffer,it=Q.type,ot=Q.bytesPerElement,X=it===i.INT||it===i.UNSIGNED_INT||Y.gpuType===Rl;if(Y.isInterleavedBufferAttribute){let et=Y.data,_t=et.stride,Vt=Y.offset;if(et.isInstancedInterleavedBuffer){for(let Tt=0;Tt<B.locationSize;Tt++)p(B.location+Tt,et.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Tt=0;Tt<B.locationSize;Tt++)m(B.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Tt=0;Tt<B.locationSize;Tt++)y(B.location+Tt,q/B.locationSize,it,O,_t*ot,(Vt+q/B.locationSize*Tt)*ot,X)}else{if(Y.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)p(B.location+et,Y.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let et=0;et<B.locationSize;et++)m(B.location+et);i.bindBuffer(i.ARRAY_BUFFER,st);for(let et=0;et<B.locationSize;et++)y(B.location+et,q/B.locationSize,it,O,q*ot,q/B.locationSize*et*ot,X)}}else if(z!==void 0){let O=z[W];if(O!==void 0)switch(O.length){case 2:i.vertexAttrib2fv(B.location,O);break;case 3:i.vertexAttrib3fv(B.location,O);break;case 4:i.vertexAttrib4fv(B.location,O);break;default:i.vertexAttrib1fv(B.location,O)}}}}v()}function b(){R();for(let M in n){let E=n[M];for(let A in E){let P=E[A];for(let U in P)u(P[U].object),delete P[U];delete E[A]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let E=n[M.id];for(let A in E){let P=E[A];for(let U in P)u(P[U].object),delete P[U];delete E[A]}delete n[M.id]}function w(M){for(let E in n){let A=n[E];if(A[M.id]===void 0)continue;let P=A[M.id];for(let U in P)u(P[U].object),delete P[U];delete A[M.id]}}function R(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function pv(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function a(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function mv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Fn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let R=w===so&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==_i&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==qn&&!R)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:b,maxSamples:T}}function gv(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,y=v*4,_=p.clippingState||null;c.value=_,_=u(g,f,y,d);for(let b=0;b!==y;++b)_[b]=e[b];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function xv(i){let t=new WeakMap;function e(o,a){return a===Al?o.mapping=js:a===El&&(o.mapping=tr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Al||a===El)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Jc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var co=4,rm=[.125,.215,.35,.446,.526,.582],or=20,Tf=new Ks,om=new jt,wf=null,Af=0,Ef=0,Cf=!1,rr=(1+Math.sqrt(5))/2,ao=1/rr,am=[new L(-rr,ao,0),new L(rr,ao,0),new L(-ao,0,rr),new L(ao,0,rr),new L(0,rr,-ao),new L(0,rr,ao),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],_v=new L,fu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=_v}=r;wf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wf,Af,Ef),this._renderer.xr.enabled=Cf,t.scissorTest=!1,uu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===js||t.mapping===tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wf=this._renderer.getRenderTarget(),Af=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),Cf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xn,minFilter:Xn,generateMipmaps:!1,type:so,format:Fn,colorSpace:Zs,depthBuffer:!1},s=cm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cm(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=yv(r)),this._blurMaterial=vv(r,t,e)}return s}_compileMaterial(t){let e=new oe(this._lodPlanes[0],t);this._renderer.compile(e,Tf)}_sceneToCubeUV(t,e,n,s,r){let c=new Pn(90,1,e,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(om),h.toneMapping=ji,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new Ze({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new oe(new mi,x),p=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,p=!0):(x.color.copy(om),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[y]));let b=this._cubeSize;uu(s,_*b,y>2?b:0,b,b),h.setRenderTarget(s),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===js||t.mapping===tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new oe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;uu(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=am[(s-r-1)%am.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new oe(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*or-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):or;m>or&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${or}`);let p=[],v=0;for(let w=0;w<or;++w){let R=w/x,S=Math.exp(-R*R/2);p.push(S),w===0?v+=S:w<m&&(v+=2*S)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],b=3*_*(s>y-co?s-y+co:0),T=4*(this._cubeSize-_);uu(e,b,T,3*_,2*_),c.setRenderTarget(e),c.render(h,Tf)}};function yv(i){let t=[],e=[],n=[],s=i,r=i-co+1+rm.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-co?c=rm[o-i+co-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,R=T>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];v.set(S,x*g*T),y.set(f,m*g*T);let M=[T,T,T,T,T,T];_.set(M,p*g*T)}let b=new Ue;b.setAttribute("position",new ye(v,x)),b.setAttribute("uv",new ye(y,m)),b.setAttribute("faceIndex",new ye(_,p)),t.push(b),s>co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cm(i,t,e){let n=new Ii(i,t,e);return n.texture.mapping=va,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uu(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vv(i,t,e){let n=new Float32Array(or),s=new L(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:or,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Of(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function lm(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Of(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function um(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Of(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Of(){return`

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
	`}function Mv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Al||c===El,u=c===js||c===tr;if(l||u){let h=t.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new fu(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return l&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new fu(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function bv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,t,e,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){let f=h.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let b=v[y+0],T=v[y+1],w=v[y+2];f.push(b,T,T,w,w,b)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let b=y+0,T=y+1,w=y+2;f.push(b,T,T,w,w,b)}}else return;let m=new(_f(f)?ia:na)(f,1);m.version=x;let p=r.get(h);p&&t.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Tv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function wv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Av(i,t,e){let n=new WeakMap,s=new Oe;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,b=1;_>t.maxTextureSize&&(b=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*b*4*h),w=new ea(T,_,b,h);w.type=qn,w.needsUpdate=!0;let R=y*4;for(let M=0;M<h;M++){let E=m[M],A=p[M],P=v[M],U=_*b*4*M;for(let N=0;N<E.count;N++){let z=N*R;d===!0&&(s.fromBufferAttribute(E,N),T[U+z+0]=s.x,T[U+z+1]=s.y,T[U+z+2]=s.z,T[U+z+3]=0),g===!0&&(s.fromBufferAttribute(A,N),T[U+z+4]=s.x,T[U+z+5]=s.y,T[U+z+6]=s.z,T[U+z+7]=0),x===!0&&(s.fromBufferAttribute(P,N),T[U+z+8]=s.x,T[U+z+9]=s.y,T[U+z+10]=s.z,T[U+z+11]=P.itemSize===4?s.w:1)}}f={count:h,texture:w,size:new At(_,b)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ev(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Rm=new yn,hm=new la(1,1),Im=new ea,Pm=new Yc,Dm=new ra,fm=[],dm=[],pm=new Float32Array(16),mm=new Float32Array(9),gm=new Float32Array(4);function ho(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fm[s];if(r===void 0&&(r=new Float32Array(s),fm[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function pu(i,t){let e=dm[t];e===void 0&&(e=new Int32Array(t),dm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function Iv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Pv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;gm.set(n),i.uniformMatrix2fv(this.addr,!1,gm),rn(e,n)}}function Lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;mm.set(n),i.uniformMatrix3fv(this.addr,!1,mm),rn(e,n)}}function Uv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;pm.set(n),i.uniformMatrix4fv(this.addr,!1,pm),rn(e,n)}}function Fv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function zv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hm.compareFunction=mf,r=hm):r=Rm,e.setTexture2D(t||r,s)}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pm,s)}function Xv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dm,s)}function qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Im,s)}function Yv(i){switch(i){case 5126:return Cv;case 35664:return Rv;case 35665:return Iv;case 35666:return Pv;case 35674:return Dv;case 35675:return Lv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Nv;case 35668:case 35672:return Bv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return kv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}function Zv(i,t){i.uniform1fv(this.addr,t)}function Jv(i,t){let e=ho(t,this.size,2);i.uniform2fv(this.addr,e)}function $v(i,t){let e=ho(t,this.size,3);i.uniform3fv(this.addr,e)}function Kv(i,t){let e=ho(t,this.size,4);i.uniform4fv(this.addr,e)}function Qv(i,t){let e=ho(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jv(i,t){let e=ho(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tM(i,t){let e=ho(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eM(i,t){i.uniform1iv(this.addr,t)}function nM(i,t){i.uniform2iv(this.addr,t)}function iM(i,t){i.uniform3iv(this.addr,t)}function sM(i,t){i.uniform4iv(this.addr,t)}function rM(i,t){i.uniform1uiv(this.addr,t)}function oM(i,t){i.uniform2uiv(this.addr,t)}function aM(i,t){i.uniform3uiv(this.addr,t)}function cM(i,t){i.uniform4uiv(this.addr,t)}function lM(i,t,e){let n=this.cache,s=t.length,r=pu(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Rm,r[o])}function uM(i,t,e){let n=this.cache,s=t.length,r=pu(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pm,r[o])}function hM(i,t,e){let n=this.cache,s=t.length,r=pu(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dm,r[o])}function fM(i,t,e){let n=this.cache,s=t.length,r=pu(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Im,r[o])}function dM(i){switch(i){case 5126:return Zv;case 35664:return Jv;case 35665:return $v;case 35666:return Kv;case 35674:return Qv;case 35675:return jv;case 35676:return tM;case 5124:case 35670:return eM;case 35667:case 35671:return nM;case 35668:case 35672:return iM;case 35669:case 35673:return sM;case 5125:return rM;case 36294:return oM;case 36295:return aM;case 36296:return cM;case 35678:case 36198:case 36298:case 36306:case 35682:return lM;case 35679:case 36299:case 36307:return uM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return fM}}var If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Yv(e.type)}},Pf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dM(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function xm(i,t){i.seq.push(t),i.map[t.id]=t}function pM(i,t,e){let n=i.name,s=n.length;for(Rf.lastIndex=0;;){let r=Rf.exec(n),o=Rf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){xm(e,l===void 0?new If(a,i,t):new Pf(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Df(a),xm(e,h)),e=h}}}var lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);pM(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function _m(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mM=37297,gM=0;function xM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var ym=new ne;function _M(i){he._getMatrix(ym,he.workingColorSpace,i);let t=`mat3( ${ym.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case jo:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+xM(i.getShaderSource(t),a)}else return r}function yM(i,t){let e=_M(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function vM(i,t){let e;switch(t){case Np:e="Linear";break;case Bp:e="Reinhard";break;case Op:e="Cineon";break;case wl:e="ACESFilmic";break;case kp:e="AgX";break;case Vp:e="Neutral";break;case zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hu=new L;function MM(){he.getLuminanceCoefficients(hu);let i=hu.x.toFixed(4),t=hu.y.toFixed(4),e=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function SM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function TM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ea(i){return i!==""}function Mm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lf(i){return i.replace(wM,EM)}var AM=new Map;function EM(i,t){let e=le[t];if(e===void 0){let n=AM.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lf(e)}var CM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sm(i){return i.replace(CM,RM)}function RM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function IM(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===tf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function PM(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case tr:t="ENVMAP_TYPE_CUBE";break;case va:t="ENVMAP_TYPE_CUBE_UV";break}return t}function DM(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case tr:t="ENVMAP_MODE_REFRACTION";break}return t}function LM(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rf:t="ENVMAP_BLENDING_MULTIPLY";break;case Up:t="ENVMAP_BLENDING_MIX";break;case Fp:t="ENVMAP_BLENDING_ADD";break}return t}function UM(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function FM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=IM(e),l=PM(e),u=DM(e),h=LM(e),f=UM(e),d=bM(e),g=SM(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(m=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[Tm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?le.tonemapping_pars_fragment:"",e.toneMapping!==ji?vM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,yM("linearToOutputTexel",e.outputColorSpace),MM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),o=Lf(o),o=Mm(o,e),o=bm(o,e),a=Lf(a),a=Mm(a,e),a=bm(a,e),o=Sm(o),a=Sm(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+o,_=v+p+a,b=_m(s,s.VERTEX_SHADER,y),T=_m(s,s.FRAGMENT_SHADER,_);s.attachShader(x,b),s.attachShader(x,T),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(E){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(x)||"",P=s.getShaderInfoLog(b)||"",U=s.getShaderInfoLog(T)||"",N=A.trim(),z=P.trim(),W=U.trim(),B=!0,Y=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,b,T);else{let O=vm(s,b,"vertex"),q=vm(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+N+`
`+O+`
`+q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||W==="")&&(Y=!1);Y&&(E.diagnostics={runnable:B,programLog:N,vertexShader:{log:z,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(b),s.deleteShader(T),R=new lo(s,x),S=TM(s,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,mM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gM++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=T,this}var NM=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ff(t),e.set(t,n)),n}},Ff=class{constructor(t){this.id=NM++,this.code=t,this.usedTimes=0}};function BM(i,t,e,n,s,r,o){let a=new Jr,c=new Uf,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,M,E,A,P){let U=A.fog,N=P.geometry,z=S.isMeshStandardMaterial?A.environment:null,W=(S.isMeshStandardMaterial?e:t).get(S.envMap||z),B=W&&W.mapping===va?W.image.height:null,Y=g[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=O!==void 0?O.length:0,Q=0;N.morphAttributes.position!==void 0&&(Q=1),N.morphAttributes.normal!==void 0&&(Q=2),N.morphAttributes.color!==void 0&&(Q=3);let st,it,ot,X;if(Y){let pe=Ui[Y];st=pe.vertexShader,it=pe.fragmentShader}else st=S.vertexShader,it=S.fragmentShader,c.update(S),ot=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let et=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,Tt=P.isBatchedMesh===!0,te=!!S.map,xe=!!S.matcap,I=!!W,mt=!!S.aoMap,wt=!!S.lightMap,ht=!!S.bumpMap,gt=!!S.normalMap,ie=!!S.displacementMap,yt=!!S.emissiveMap,Ht=!!S.metalnessMap,Ee=!!S.roughnessMap,Ae=S.anisotropy>0,F=S.clearcoat>0,C=S.dispersion>0,H=S.iridescence>0,j=S.sheen>0,rt=S.transmission>0,tt=Ae&&!!S.anisotropyMap,Gt=F&&!!S.clearcoatMap,xt=F&&!!S.clearcoatNormalMap,Bt=F&&!!S.clearcoatRoughnessMap,Nt=H&&!!S.iridescenceMap,lt=H&&!!S.iridescenceThicknessMap,Mt=j&&!!S.sheenColorMap,Wt=j&&!!S.sheenRoughnessMap,Ot=!!S.specularMap,bt=!!S.specularColorMap,Rt=!!S.specularIntensityMap,k=rt&&!!S.transmissionMap,dt=rt&&!!S.thicknessMap,pt=!!S.gradientMap,Dt=!!S.alphaMap,ut=S.alphaTest>0,nt=!!S.alphaHash,zt=!!S.extensions,ee=ji;S.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ee=i.toneMapping);let ve={shaderID:Y,shaderType:S.type,shaderName:S.name,vertexShader:st,fragmentShader:it,defines:S.defines,customVertexShaderID:ot,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zs,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:xe,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:B,aoMap:mt,lightMap:wt,bumpMap:ht,normalMap:gt,displacementMap:f&&ie,emissiveMap:yt,normalMapObjectSpace:gt&&S.normalMapType===Xp,normalMapTangentSpace:gt&&S.normalMapType===pf,metalnessMap:Ht,roughnessMap:Ee,anisotropy:Ae,anisotropyMap:tt,clearcoat:F,clearcoatMap:Gt,clearcoatNormalMap:xt,clearcoatRoughnessMap:Bt,dispersion:C,iridescence:H,iridescenceMap:Nt,iridescenceThicknessMap:lt,sheen:j,sheenColorMap:Mt,sheenRoughnessMap:Wt,specularMap:Ot,specularColorMap:bt,specularIntensityMap:Rt,transmission:rt,transmissionMap:k,thicknessMap:dt,gradientMap:pt,opaque:S.transparent===!1&&S.blending===qs&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:ut,alphaHash:nt,combine:S.combine,mapUv:te&&x(S.map.channel),aoMapUv:mt&&x(S.aoMap.channel),lightMapUv:wt&&x(S.lightMap.channel),bumpMapUv:ht&&x(S.bumpMap.channel),normalMapUv:gt&&x(S.normalMap.channel),displacementMapUv:ie&&x(S.displacementMap.channel),emissiveMapUv:yt&&x(S.emissiveMap.channel),metalnessMapUv:Ht&&x(S.metalnessMap.channel),roughnessMapUv:Ee&&x(S.roughnessMap.channel),anisotropyMapUv:tt&&x(S.anisotropyMap.channel),clearcoatMapUv:Gt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:xt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Bt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&x(S.sheenRoughnessMap.channel),specularMapUv:Ot&&x(S.specularMap.channel),specularColorMapUv:bt&&x(S.specularColorMap.channel),specularIntensityMapUv:Rt&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:dt&&x(S.thicknessMap.channel),alphaMapUv:Dt&&x(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(gt||Ae),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(te||Dt),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:P.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:yt&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ve,flipSided:S.side===hn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:zt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let E in S.defines)M.push(E),M.push(S.defines[E]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=g[S.type],E;if(M){let A=Ui[M];E=nm.clone(A.uniforms)}else E=S.uniforms;return E}function b(S,M){let E;for(let A=0,P=u.length;A<P;A++){let U=u[A];if(U.cacheKey===M){E=U,++E.usedTimes;break}}return E===void 0&&(E=new FM(i,M,S,r),u.push(E)),E}function T(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function w(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:w,programs:u,dispose:R}}function OM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function zM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Am(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),t++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||zM),n.length>1&&n.sort(f||wm),s.length>1&&s.sort(f||wm)}function u(){for(let h=t,f=i.length;h<f;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function kM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Am,i.set(n,[o])):s>=r.length?(o=new Am,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function VM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new jt};break;case"SpotLight":e={position:new L,direction:new L,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function GM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var HM=0;function WM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function XM(i){let t=new VM,e=GM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let s=new L,r=new $t,o=new $t;function a(l){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,b=0,T=0,w=0;l.sort(WM);for(let S=0,M=l.length;S<M;S++){let E=l[S],A=E.color,P=E.intensity,U=E.distance,N=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=A.r*P,h+=A.g*P,f+=A.b*P;else if(E.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(E.sh.coefficients[z],P);w++}else if(E.isDirectionalLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let W=E.shadow,B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=E.shadow.matrix,v++}n.directional[d]=z,d++}else if(E.isSpotLight){let z=t.get(E);z.position.setFromMatrixPosition(E.matrixWorld),z.color.copy(A).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(E.angle),z.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),z.decay=E.decay,n.spot[x]=z;let W=E.shadow;if(E.map&&(n.spotLightMap[b]=E.map,b++,W.updateMatrices(E),E.castShadow&&T++),n.spotLightMatrix[x]=W.matrix,E.castShadow){let B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=N,_++}x++}else if(E.isRectAreaLight){let z=t.get(E);z.color.copy(A).multiplyScalar(P),z.halfWidth.set(E.width*.5,0,0),z.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=z,m++}else if(E.isPointLight){let z=t.get(E);if(z.color.copy(E.color).multiplyScalar(E.intensity),z.distance=E.distance,z.decay=E.decay,E.castShadow){let W=E.shadow,B=e.get(E);B.shadowIntensity=W.intensity,B.shadowBias=W.bias,B.shadowNormalBias=W.normalBias,B.shadowRadius=W.radius,B.shadowMapSize=W.mapSize,B.shadowCameraNear=W.camera.near,B.shadowCameraFar=W.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=E.shadow.matrix,y++}n.point[g]=z,g++}else if(E.isHemisphereLight){let z=t.get(E);z.skyColor.copy(E.color).multiplyScalar(P),z.groundColor.copy(E.groundColor).multiplyScalar(P),n.hemi[p]=z,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==v||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==b||R.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+b-T,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,R.directionalLength=d,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=v,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=b,R.numLightProbes=w,n.version=HM++)}function c(l,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function Em(i){let t=new XM(i),e=[],n=[];function s(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Em(i),t.set(s,[a])):r>=o.length?(a=new Em(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZM=`uniform sampler2D shadow_pass;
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
}`;function JM(i,t,e){let n=new As,s=new At,r=new At,o=new Oe,a=new rl({depthPacking:Wp}),c=new ol,l={},u=e.maxTextureSize,h={[_n]:hn,[hn]:_n,[Ve]:Ve},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:YM,fragmentShader:ZM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new oe(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tf;let p=this.type;this.render=function(T,w,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),A=i.state;A.setBlending(Qi),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=p!==Li&&this.type===Li,U=p===Li&&this.type!==Li;for(let N=0,z=T.length;N<z;N++){let W=T[N],B=W.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Y=B.getFrameExtents();if(s.multiply(Y),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Y.x),s.x=r.x*Y.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Y.y),s.y=r.y*Y.y,B.mapSize.y=r.y)),B.map===null||P===!0||U===!0){let q=this.type!==Li?{minFilter:Un,magFilter:Un}:{};B.map!==null&&B.map.dispose(),B.map=new Ii(s.x,s.y,q),B.map.texture.name=W.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let O=B.getViewportCount();for(let q=0;q<O;q++){let Q=B.getViewport(q);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),A.viewport(o),B.updateMatrices(W,q),n=B.getFrustum(),_(w,R,B.camera,W,this.type)}B.isPointLightShadow!==!0&&this.type===Li&&v(B,R),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,E)};function v(T,w){let R=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Ii(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,R,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,R,d,x,null)}function y(T,w,R,S){let M=null,E=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)M=E;else if(M=R.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let A=M.uuid,P=w.uuid,U=l[A];U===void 0&&(U={},l[A]=U);let N=U[P];N===void 0&&(N=M.clone(),U[P]=N,w.addEventListener("dispose",b)),M=N}if(M.visible=w.visible,M.wireframe=w.wireframe,S===Li?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=i.properties.get(M);A.light=R}return M}function _(T,w,R,S,M){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Li)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let P=t.update(T),U=T.material;if(Array.isArray(U)){let N=P.groups;for(let z=0,W=N.length;z<W;z++){let B=N[z],Y=U[B.materialIndex];if(Y&&Y.visible){let O=y(T,Y,S,M);T.onBeforeShadow(i,T,w,R,P,O,B),i.renderBufferDirect(R,null,P,O,T,B),T.onAfterShadow(i,T,w,R,P,O,B)}}}else if(U.visible){let N=y(T,U,S,M);T.onBeforeShadow(i,T,w,R,P,N,null),i.renderBufferDirect(R,null,P,N,T,null),T.onAfterShadow(i,T,w,R,P,N,null)}}let A=T.children;for(let P=0,U=A.length;P<U;P++)_(A[P],w,R,S,M)}function b(T){T.target.removeEventListener("dispose",b);for(let R in l){let S=l[R],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var $M={[_l]:yl,[vl]:Sl,[Ml]:Tl,[Ys]:bl,[yl]:_l,[Sl]:vl,[Tl]:Ml,[bl]:Ys};function KM(i,t){function e(){let k=!1,dt=new Oe,pt=null,Dt=new Oe(0,0,0,0);return{setMask:function(ut){pt!==ut&&!k&&(i.colorMask(ut,ut,ut,ut),pt=ut)},setLocked:function(ut){k=ut},setClear:function(ut,nt,zt,ee,ve){ve===!0&&(ut*=ee,nt*=ee,zt*=ee),dt.set(ut,nt,zt,ee),Dt.equals(dt)===!1&&(i.clearColor(ut,nt,zt,ee),Dt.copy(dt))},reset:function(){k=!1,pt=null,Dt.set(-1,0,0,0)}}}function n(){let k=!1,dt=!1,pt=null,Dt=null,ut=null;return{setReversed:function(nt){if(dt!==nt){let zt=t.get("EXT_clip_control");nt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),dt=nt;let ee=ut;ut=null,this.setClear(ee)}},getReversed:function(){return dt},setTest:function(nt){nt?et(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(nt){pt!==nt&&!k&&(i.depthMask(nt),pt=nt)},setFunc:function(nt){if(dt&&(nt=$M[nt]),Dt!==nt){switch(nt){case _l:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case vl:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ml:i.depthFunc(i.EQUAL);break;case bl:i.depthFunc(i.GEQUAL);break;case Sl:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=nt}},setLocked:function(nt){k=nt},setClear:function(nt){ut!==nt&&(dt&&(nt=1-nt),i.clearDepth(nt),ut=nt)},reset:function(){k=!1,pt=null,Dt=null,ut=null,dt=!1}}}function s(){let k=!1,dt=null,pt=null,Dt=null,ut=null,nt=null,zt=null,ee=null,ve=null;return{setTest:function(pe){k||(pe?et(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(pe){dt!==pe&&!k&&(i.stencilMask(pe),dt=pe)},setFunc:function(pe,Vn,Gn){(pt!==pe||Dt!==Vn||ut!==Gn)&&(i.stencilFunc(pe,Vn,Gn),pt=pe,Dt=Vn,ut=Gn)},setOp:function(pe,Vn,Gn){(nt!==pe||zt!==Vn||ee!==Gn)&&(i.stencilOp(pe,Vn,Gn),nt=pe,zt=Vn,ee=Gn)},setLocked:function(pe){k=pe},setClear:function(pe){ve!==pe&&(i.clearStencil(pe),ve=pe)},reset:function(){k=!1,dt=null,pt=null,Dt=null,ut=null,nt=null,zt=null,ee=null,ve=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,T=null,w=new jt(0,0,0),R=0,S=!1,M=null,E=null,A=null,P=null,U=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=W>=1):B.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=W>=2);let Y=null,O={},q=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),st=new Oe().fromArray(q),it=new Oe().fromArray(Q);function ot(k,dt,pt,Dt){let ut=new Uint8Array(4),nt=i.createTexture();i.bindTexture(k,nt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<pt;zt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(dt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return nt}let X={};X[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(Ys),ht(!1),gt(jh),et(i.CULL_FACE),mt(Qi);function et(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function _t(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function Vt(k,dt){return h[k]!==dt?(i.bindFramebuffer(k,dt),h[k]=dt,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=dt),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function Tt(k,dt){let pt=d,Dt=!1;if(k){pt=f.get(dt),pt===void 0&&(pt=[],f.set(dt,pt));let ut=k.textures;if(pt.length!==ut.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let nt=0,zt=ut.length;nt<zt;nt++)pt[nt]=i.COLOR_ATTACHMENT0+nt;pt.length=ut.length,Dt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(pt)}function te(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let xe={[Ss]:i.FUNC_ADD,[xp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};xe[yp]=i.MIN,xe[vp]=i.MAX;let I={[Mp]:i.ZERO,[bp]:i.ONE,[Sp]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ep]:i.DST_COLOR,[wp]:i.DST_ALPHA,[Tp]:i.ONE_MINUS_SRC_COLOR,[Vc]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Ap]:i.ONE_MINUS_DST_ALPHA,[Ip]:i.CONSTANT_COLOR,[Pp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function mt(k,dt,pt,Dt,ut,nt,zt,ee,ve,pe){if(k===Qi){x===!0&&(_t(i.BLEND),x=!1);return}if(x===!1&&(et(i.BLEND),x=!0),k!==gp){if(k!==m||pe!==S){if((p!==Ss||_!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,_=Ss),pe)switch(k){case qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFunc(i.ONE,i.ONE);break;case nf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ef:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,b=null,T=null,w.set(0,0,0),R=0,m=k,S=pe}return}ut=ut||dt,nt=nt||pt,zt=zt||Dt,(dt!==p||ut!==_)&&(i.blendEquationSeparate(xe[dt],xe[ut]),p=dt,_=ut),(pt!==v||Dt!==y||nt!==b||zt!==T)&&(i.blendFuncSeparate(I[pt],I[Dt],I[nt],I[zt]),v=pt,y=Dt,b=nt,T=zt),(ee.equals(w)===!1||ve!==R)&&(i.blendColor(ee.r,ee.g,ee.b,ve),w.copy(ee),R=ve),m=k,S=!1}function wt(k,dt){k.side===Ve?_t(i.CULL_FACE):et(i.CULL_FACE);let pt=k.side===hn;dt&&(pt=!pt),ht(pt),k.blending===qs&&k.transparent===!1?mt(Qi):mt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Dt=k.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),yt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function gt(k){k!==pp?(et(i.CULL_FACE),k!==E&&(k===jh?i.cullFace(i.BACK):k===mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),E=k}function ie(k){k!==A&&(z&&i.lineWidth(k),A=k)}function yt(k,dt,pt){k?(et(i.POLYGON_OFFSET_FILL),(P!==dt||U!==pt)&&(i.polygonOffset(dt,pt),P=dt,U=pt)):_t(i.POLYGON_OFFSET_FILL)}function Ht(k){k?et(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Ee(k){k===void 0&&(k=i.TEXTURE0+N-1),Y!==k&&(i.activeTexture(k),Y=k)}function Ae(k,dt,pt){pt===void 0&&(Y===null?pt=i.TEXTURE0+N-1:pt=Y);let Dt=O[pt];Dt===void 0&&(Dt={type:void 0,texture:void 0},O[pt]=Dt),(Dt.type!==k||Dt.texture!==dt)&&(Y!==pt&&(i.activeTexture(pt),Y=pt),i.bindTexture(k,dt||X[k]),Dt.type=k,Dt.texture=dt)}function F(){let k=O[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function C(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function lt(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Mt(k){st.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),st.copy(k))}function Wt(k){it.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),it.copy(k))}function Ot(k,dt){let pt=l.get(dt);pt===void 0&&(pt=new WeakMap,l.set(dt,pt));let Dt=pt.get(k);Dt===void 0&&(Dt=i.getUniformBlockIndex(dt,k.name),pt.set(k,Dt))}function bt(k,dt){let Dt=l.get(dt).get(k);c.get(dt)!==Dt&&(i.uniformBlockBinding(dt,Dt,k.__bindingPointIndex),c.set(dt,Dt))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Y=null,O={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,b=null,T=null,w=new jt(0,0,0),R=0,S=!1,M=null,E=null,A=null,P=null,U=null,st.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:et,disable:_t,bindFramebuffer:Vt,drawBuffers:Tt,useProgram:te,setBlending:mt,setMaterial:wt,setFlipSided:ht,setCullFace:gt,setLineWidth:ie,setPolygonOffset:yt,setScissorTest:Ht,activeTexture:Ee,bindTexture:Ae,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:H,texImage2D:Nt,texImage3D:lt,updateUBOMapping:Ot,uniformBlockBinding:bt,texStorage2D:xt,texStorage3D:Bt,texSubImage2D:j,texSubImage3D:rt,compressedTexSubImage2D:tt,compressedTexSubImage3D:Gt,scissor:Mt,viewport:Wt,reset:Rt}}function QM(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return d?new OffscreenCanvas(F,C):qr("canvas")}function x(F,C,H){let j=1,rt=Ae(F);if((rt.width>H||rt.height>H)&&(j=H/Math.max(rt.width,rt.height)),j<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let tt=Math.floor(j*rt.width),Gt=Math.floor(j*rt.height);h===void 0&&(h=g(tt,Gt));let xt=C?g(tt,Gt):h;return xt.width=tt,xt.height=Gt,xt.getContext("2d").drawImage(F,0,0,tt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+tt+"x"+Gt+")."),xt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),F;return F}function m(F){return F.generateMipmaps}function p(F){i.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(F,C,H,j,rt=!1){if(F!==null){if(i[F]!==void 0)return i[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let tt=C;if(C===i.RED&&(H===i.FLOAT&&(tt=i.R32F),H===i.HALF_FLOAT&&(tt=i.R16F),H===i.UNSIGNED_BYTE&&(tt=i.R8)),C===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.R8UI),H===i.UNSIGNED_SHORT&&(tt=i.R16UI),H===i.UNSIGNED_INT&&(tt=i.R32UI),H===i.BYTE&&(tt=i.R8I),H===i.SHORT&&(tt=i.R16I),H===i.INT&&(tt=i.R32I)),C===i.RG&&(H===i.FLOAT&&(tt=i.RG32F),H===i.HALF_FLOAT&&(tt=i.RG16F),H===i.UNSIGNED_BYTE&&(tt=i.RG8)),C===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RG8UI),H===i.UNSIGNED_SHORT&&(tt=i.RG16UI),H===i.UNSIGNED_INT&&(tt=i.RG32UI),H===i.BYTE&&(tt=i.RG8I),H===i.SHORT&&(tt=i.RG16I),H===i.INT&&(tt=i.RG32I)),C===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),H===i.UNSIGNED_INT&&(tt=i.RGB32UI),H===i.BYTE&&(tt=i.RGB8I),H===i.SHORT&&(tt=i.RGB16I),H===i.INT&&(tt=i.RGB32I)),C===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),H===i.UNSIGNED_INT&&(tt=i.RGBA32UI),H===i.BYTE&&(tt=i.RGBA8I),H===i.SHORT&&(tt=i.RGBA16I),H===i.INT&&(tt=i.RGBA32I)),C===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),C===i.RGBA){let Gt=rt?jo:he.getTransfer(j);H===i.FLOAT&&(tt=i.RGBA32F),H===i.HALF_FLOAT&&(tt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(tt=Gt===be?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(F,C){let H;return F?C===null||C===ts||C===ro?H=i.DEPTH24_STENCIL8:C===qn?H=i.DEPTH32F_STENCIL8:C===io&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ts||C===ro?H=i.DEPTH_COMPONENT24:C===qn?H=i.DEPTH_COMPONENT32F:C===io&&(H=i.DEPTH_COMPONENT16),H}function b(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==Un&&F.minFilter!==Xn?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function T(F){let C=F.target;C.removeEventListener("dispose",T),R(C),C.isVideoTexture&&u.delete(C)}function w(F){let C=F.target;C.removeEventListener("dispose",w),M(C)}function R(F){let C=n.get(F);if(C.__webglInit===void 0)return;let H=F.source,j=f.get(H);if(j){let rt=j[C.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(F),Object.keys(j).length===0&&f.delete(H)}n.remove(F)}function S(F){let C=n.get(F);i.deleteTexture(C.__webglTexture);let H=F.source,j=f.get(H);delete j[C.__cacheKey],o.memory.textures--}function M(F){let C=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(C.__webglFramebuffer[j]))for(let rt=0;rt<C.__webglFramebuffer[j].length;rt++)i.deleteFramebuffer(C.__webglFramebuffer[j][rt]);else i.deleteFramebuffer(C.__webglFramebuffer[j]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[j])}else{if(Array.isArray(C.__webglFramebuffer))for(let j=0;j<C.__webglFramebuffer.length;j++)i.deleteFramebuffer(C.__webglFramebuffer[j]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let j=0;j<C.__webglColorRenderbuffer.length;j++)C.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[j]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let H=F.textures;for(let j=0,rt=H.length;j<rt;j++){let tt=n.get(H[j]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(H[j])}n.remove(F)}let E=0;function A(){E=0}function P(){let F=E;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),E+=1,F}function U(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function N(F,C){let H=n.get(F);if(F.isVideoTexture&&Ht(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&H.__version!==F.version){let j=F.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,F,C);return}}else F.isExternalTexture&&(H.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+C)}function z(F,C){let H=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&H.__version!==F.version){X(H,F,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+C)}function W(F,C){let H=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&H.__version!==F.version){X(H,F,C);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+C)}function B(F,C){let H=n.get(F);if(F.version>0&&H.__version!==F.version){et(H,F,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+C)}let Y={[Ts]:i.REPEAT,[bs]:i.CLAMP_TO_EDGE,[Gc]:i.MIRRORED_REPEAT},O={[Un]:i.NEAREST,[Gp]:i.NEAREST_MIPMAP_NEAREST,[Ma]:i.NEAREST_MIPMAP_LINEAR,[Xn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},q={[qp]:i.NEVER,[Qp]:i.ALWAYS,[Yp]:i.LESS,[mf]:i.LEQUAL,[Zp]:i.EQUAL,[Kp]:i.GEQUAL,[Jp]:i.GREATER,[$p]:i.NOTEQUAL};function Q(F,C){if(C.type===qn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===Xn||C.magFilter===Cl||C.magFilter===Ma||C.magFilter===Rs||C.minFilter===Xn||C.minFilter===Cl||C.minFilter===Ma||C.minFilter===Rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Y[C.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Y[C.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Y[C.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,O[C.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,O[C.minFilter]),C.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,q[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Un||C.minFilter!==Ma&&C.minFilter!==Rs||C.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function st(F,C){let H=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",T));let j=C.source,rt=f.get(j);rt===void 0&&(rt={},f.set(j,rt));let tt=U(C);if(tt!==F.__cacheKey){rt[tt]===void 0&&(rt[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),rt[tt].usedTimes++;let Gt=rt[F.__cacheKey];Gt!==void 0&&(rt[F.__cacheKey].usedTimes--,Gt.usedTimes===0&&S(C)),F.__cacheKey=tt,F.__webglTexture=rt[tt].texture}return H}function it(F,C,H){return Math.floor(Math.floor(F/H)/C)}function ot(F,C,H,j){let tt=F.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,H,j,C.data);else{tt.sort((lt,Mt)=>lt.start-Mt.start);let Gt=0;for(let lt=1;lt<tt.length;lt++){let Mt=tt[Gt],Wt=tt[lt],Ot=Mt.start+Mt.count,bt=it(Wt.start,C.width,4),Rt=it(Mt.start,C.width,4);Wt.start<=Ot+1&&bt===Rt&&it(Wt.start+Wt.count-1,C.width,4)===bt?Mt.count=Math.max(Mt.count,Wt.start+Wt.count-Mt.start):(++Gt,tt[Gt]=Wt)}tt.length=Gt+1;let xt=i.getParameter(i.UNPACK_ROW_LENGTH),Bt=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let lt=0,Mt=tt.length;lt<Mt;lt++){let Wt=tt[lt],Ot=Math.floor(Wt.start/4),bt=Math.ceil(Wt.count/4),Rt=Ot%C.width,k=Math.floor(Ot/C.width),dt=bt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,Rt,k,dt,pt,H,j,C.data)}F.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,xt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Bt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function X(F,C,H){let j=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(j=i.TEXTURE_3D);let rt=st(F,C),tt=C.source;e.bindTexture(j,F.__webglTexture,i.TEXTURE0+H);let Gt=n.get(tt);if(tt.version!==Gt.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);let xt=he.getPrimaries(he.workingColorSpace),Bt=C.colorSpace===es?null:he.getPrimaries(C.colorSpace),Nt=C.colorSpace===es||xt===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let lt=x(C.image,!1,s.maxTextureSize);lt=Ee(C,lt);let Mt=r.convert(C.format,C.colorSpace),Wt=r.convert(C.type),Ot=y(C.internalFormat,Mt,Wt,C.colorSpace,C.isVideoTexture);Q(j,C);let bt,Rt=C.mipmaps,k=C.isVideoTexture!==!0,dt=Gt.__version===void 0||rt===!0,pt=tt.dataReady,Dt=b(C,lt);if(C.isDepthTexture)Ot=_(C.format===oo,C.type),dt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Ot,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Mt,Wt,null));else if(C.isDataTexture)if(Rt.length>0){k&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ot,Rt[0].width,Rt[0].height);for(let ut=0,nt=Rt.length;ut<nt;ut++)bt=Rt[ut],k?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Mt,Wt,bt.data):e.texImage2D(i.TEXTURE_2D,ut,Ot,bt.width,bt.height,0,Mt,Wt,bt.data);C.generateMipmaps=!1}else k?(dt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ot,lt.width,lt.height),pt&&ot(C,lt,Mt,Wt)):e.texImage2D(i.TEXTURE_2D,0,Ot,lt.width,lt.height,0,Mt,Wt,lt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){k&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ot,Rt[0].width,Rt[0].height,lt.depth);for(let ut=0,nt=Rt.length;ut<nt;ut++)if(bt=Rt[ut],C.format!==Fn)if(Mt!==null)if(k){if(pt)if(C.layerUpdates.size>0){let zt=Sf(bt.width,bt.height,C.format,C.type);for(let ee of C.layerUpdates){let ve=bt.data.subarray(ee*zt/bt.data.BYTES_PER_ELEMENT,(ee+1)*zt/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,ee,bt.width,bt.height,1,Mt,ve)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,lt.depth,Mt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ot,bt.width,bt.height,lt.depth,0,bt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,bt.width,bt.height,lt.depth,Mt,Wt,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ot,bt.width,bt.height,lt.depth,0,Mt,Wt,bt.data)}else{k&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,Ot,Rt[0].width,Rt[0].height);for(let ut=0,nt=Rt.length;ut<nt;ut++)bt=Rt[ut],C.format!==Fn?Mt!==null?k?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Mt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ot,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt.width,bt.height,Mt,Wt,bt.data):e.texImage2D(i.TEXTURE_2D,ut,Ot,bt.width,bt.height,0,Mt,Wt,bt.data)}else if(C.isDataArrayTexture)if(k){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ot,lt.width,lt.height,lt.depth),pt)if(C.layerUpdates.size>0){let ut=Sf(lt.width,lt.height,C.format,C.type);for(let nt of C.layerUpdates){let zt=lt.data.subarray(nt*ut/lt.data.BYTES_PER_ELEMENT,(nt+1)*ut/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,lt.width,lt.height,1,Mt,Wt,zt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Wt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,Mt,Wt,lt.data);else if(C.isData3DTexture)k?(dt&&e.texStorage3D(i.TEXTURE_3D,Dt,Ot,lt.width,lt.height,lt.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Mt,Wt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,Mt,Wt,lt.data);else if(C.isFramebufferTexture){if(dt)if(k)e.texStorage2D(i.TEXTURE_2D,Dt,Ot,lt.width,lt.height);else{let ut=lt.width,nt=lt.height;for(let zt=0;zt<Dt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ot,ut,nt,0,Mt,Wt,null),ut>>=1,nt>>=1}}else if(Rt.length>0){if(k&&dt){let ut=Ae(Rt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Ot,ut.width,ut.height)}for(let ut=0,nt=Rt.length;ut<nt;ut++)bt=Rt[ut],k?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Wt,bt):e.texImage2D(i.TEXTURE_2D,ut,Ot,Mt,Wt,bt);C.generateMipmaps=!1}else if(k){if(dt){let ut=Ae(lt);e.texStorage2D(i.TEXTURE_2D,Dt,Ot,ut.width,ut.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Wt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Mt,Wt,lt);m(C)&&p(j),Gt.__version=tt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function et(F,C,H){if(C.image.length!==6)return;let j=st(F,C),rt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+H);let tt=n.get(rt);if(rt.version!==tt.__version||j===!0){e.activeTexture(i.TEXTURE0+H);let Gt=he.getPrimaries(he.workingColorSpace),xt=C.colorSpace===es?null:he.getPrimaries(C.colorSpace),Bt=C.colorSpace===es||Gt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt);let Nt=C.isCompressedTexture||C.image[0].isCompressedTexture,lt=C.image[0]&&C.image[0].isDataTexture,Mt=[];for(let nt=0;nt<6;nt++)!Nt&&!lt?Mt[nt]=x(C.image[nt],!0,s.maxCubemapSize):Mt[nt]=lt?C.image[nt].image:C.image[nt],Mt[nt]=Ee(C,Mt[nt]);let Wt=Mt[0],Ot=r.convert(C.format,C.colorSpace),bt=r.convert(C.type),Rt=y(C.internalFormat,Ot,bt,C.colorSpace),k=C.isVideoTexture!==!0,dt=tt.__version===void 0||j===!0,pt=rt.dataReady,Dt=b(C,Wt);Q(i.TEXTURE_CUBE_MAP,C);let ut;if(Nt){k&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Rt,Wt.width,Wt.height);for(let nt=0;nt<6;nt++){ut=Mt[nt].mipmaps;for(let zt=0;zt<ut.length;zt++){let ee=ut[zt];C.format!==Fn?Ot!==null?k?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt,0,0,ee.width,ee.height,Ot,ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt,Rt,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt,0,0,ee.width,ee.height,Ot,bt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt,Rt,ee.width,ee.height,0,Ot,bt,ee.data)}}}else{if(ut=C.mipmaps,k&&dt){ut.length>0&&Dt++;let nt=Ae(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,Rt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(lt){k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Mt[nt].width,Mt[nt].height,Ot,bt,Mt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Rt,Mt[nt].width,Mt[nt].height,0,Ot,bt,Mt[nt].data);for(let zt=0;zt<ut.length;zt++){let ve=ut[zt].image[nt].image;k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt+1,0,0,ve.width,ve.height,Ot,bt,ve.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt+1,Rt,ve.width,ve.height,0,Ot,bt,ve.data)}}else{k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ot,bt,Mt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Rt,Ot,bt,Mt[nt]);for(let zt=0;zt<ut.length;zt++){let ee=ut[zt];k?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt+1,0,0,Ot,bt,ee.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,zt+1,Rt,Ot,bt,ee.image[nt])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),tt.__version=rt.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function _t(F,C,H,j,rt,tt){let Gt=r.convert(H.format,H.colorSpace),xt=r.convert(H.type),Bt=y(H.internalFormat,Gt,xt,H.colorSpace),Nt=n.get(C),lt=n.get(H);if(lt.__renderTarget=C,!Nt.__hasExternalTextures){let Mt=Math.max(1,C.width>>tt),Wt=Math.max(1,C.height>>tt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,tt,Bt,Mt,Wt,C.depth,0,Gt,xt,null):e.texImage2D(rt,tt,Bt,Mt,Wt,0,Gt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,rt,lt.__webglTexture,0,ie(C)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,rt,lt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(F,C,H){if(i.bindRenderbuffer(i.RENDERBUFFER,F),C.depthBuffer){let j=C.depthTexture,rt=j&&j.isDepthTexture?j.type:null,tt=_(C.stencilBuffer,rt),Gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=ie(C);yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,tt,C.width,C.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,tt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,tt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,F)}else{let j=C.textures;for(let rt=0;rt<j.length;rt++){let tt=j[rt],Gt=r.convert(tt.format,tt.colorSpace),xt=r.convert(tt.type),Bt=y(tt.internalFormat,Gt,xt,tt.colorSpace),Nt=ie(C);H&&yt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Bt,C.width,C.height):yt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Bt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(C.depthTexture);j.__renderTarget=C,(!j.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),N(C.depthTexture,0);let rt=j.__webglTexture,tt=ie(C);if(C.depthTexture.format===Wr)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(C.depthTexture.format===oo)yt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function te(F){let C=n.get(F),H=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let j=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),j){let rt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,j.removeEventListener("dispose",rt)};j.addEventListener("dispose",rt),C.__depthDisposeCallback=rt}C.__boundDepthTexture=j}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let j=F.texture.mipmaps;j&&j.length>0?Tt(C.__webglFramebuffer[0],F):Tt(C.__webglFramebuffer,F)}else if(H){C.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[j]),C.__webglDepthbuffer[j]===void 0)C.__webglDepthbuffer[j]=i.createRenderbuffer(),Vt(C.__webglDepthbuffer[j],F,!1);else{let rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=C.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}else{let j=F.texture.mipmaps;if(j&&j.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Vt(C.__webglDepthbuffer,F,!1);else{let rt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(F,C,H){let j=n.get(F);C!==void 0&&_t(j.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&te(F)}function I(F){let C=F.texture,H=n.get(F),j=n.get(C);F.addEventListener("dispose",w);let rt=F.textures,tt=F.isWebGLCubeRenderTarget===!0,Gt=rt.length>1;if(Gt||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=C.version,o.memory.textures++),tt){H.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer[xt]=[];for(let Bt=0;Bt<C.mipmaps.length;Bt++)H.__webglFramebuffer[xt][Bt]=i.createFramebuffer()}else H.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){H.__webglFramebuffer=[];for(let xt=0;xt<C.mipmaps.length;xt++)H.__webglFramebuffer[xt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let xt=0,Bt=rt.length;xt<Bt;xt++){let Nt=n.get(rt[xt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(F.samples>0&&yt(F)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let Bt=rt[xt];H.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[xt]);let Nt=r.convert(Bt.format,Bt.colorSpace),lt=r.convert(Bt.type),Mt=y(Bt.internalFormat,Nt,lt,Bt.colorSpace,F.isXRRenderTarget===!0),Wt=ie(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Mt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,H.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(H.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Q(i.TEXTURE_CUBE_MAP,C);for(let xt=0;xt<6;xt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)_t(H.__webglFramebuffer[xt][Bt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Bt);else _t(H.__webglFramebuffer[xt],F,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let xt=0,Bt=rt.length;xt<Bt;xt++){let Nt=rt[xt],lt=n.get(Nt),Mt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Mt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,lt.__webglTexture),Q(Mt,Nt),_t(H.__webglFramebuffer,F,Nt,i.COLOR_ATTACHMENT0+xt,Mt,0),m(Nt)&&p(Mt)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,j.__webglTexture),Q(xt,C),C.mipmaps&&C.mipmaps.length>0)for(let Bt=0;Bt<C.mipmaps.length;Bt++)_t(H.__webglFramebuffer[Bt],F,C,i.COLOR_ATTACHMENT0,xt,Bt);else _t(H.__webglFramebuffer,F,C,i.COLOR_ATTACHMENT0,xt,0);m(C)&&p(xt),e.unbindTexture()}F.depthBuffer&&te(F)}function mt(F){let C=F.textures;for(let H=0,j=C.length;H<j;H++){let rt=C[H];if(m(rt)){let tt=v(F),Gt=n.get(rt).__webglTexture;e.bindTexture(tt,Gt),p(tt),e.unbindTexture()}}}let wt=[],ht=[];function gt(F){if(F.samples>0){if(yt(F)===!1){let C=F.textures,H=F.width,j=F.height,rt=i.COLOR_BUFFER_BIT,tt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(F),xt=C.length>1;if(xt)for(let Nt=0;Nt<C.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer);let Bt=F.texture.mipmaps;Bt&&Bt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Nt=0;Nt<C.length;Nt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Nt]);let lt=n.get(C[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,H,j,0,0,H,j,rt,i.NEAREST),c===!0&&(wt.length=0,ht.length=0,wt.push(i.COLOR_ATTACHMENT0+Nt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(wt.push(tt),ht.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let Nt=0;Nt<C.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[Nt]);let lt=n.get(C[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,lt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let C=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function ie(F){return Math.min(s.maxSamples,F.samples)}function yt(F){let C=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Ht(F){let C=o.render.frame;u.get(F)!==C&&(u.set(F,C),F.update())}function Ee(F,C){let H=F.colorSpace,j=F.format,rt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||H!==Zs&&H!==es&&(he.getTransfer(H)===be?(j!==Fn||rt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),C}function Ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=W,this.setTextureCube=B,this.rebindTextures=xe,this.setupRenderTarget=I,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=yt}function jM(i,t){function e(n,s=es){let r,o=he.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===af)return i.BYTE;if(n===cf)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===qn)return i.FLOAT;if(n===so)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===ff)return i.RGB;if(n===Fn)return i.RGBA;if(n===Wr)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===Dl)return i.RED;if(n===ba)return i.RED_INTEGER;if(n===df)return i.RG;if(n===Ll)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===wa||n===Aa)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fl||n===Nl||n===Bl||n===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===kl||n===Vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===kl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tu||n===eu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===eu)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nu||n===iu||n===su)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nu)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===iu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===su)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ru||n===ou||n===au||n===cu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ru)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ou)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===au)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ro?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eb=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:tb,fragmentShader:eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Nf,p={},v=e.getContextAttributes(),y=null,_=null,b=[],T=[],w=new At,R=null,S=new Pn;S.viewport=new Oe;let M=new Pn;M.viewport=new Oe;let E=[S,M],A=new gl,P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=b[X];return et===void 0&&(et=new $r,b[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=b[X];return et===void 0&&(et=new $r,b[X]=et),et.getGripSpace()},this.getHand=function(X){let et=b[X];return et===void 0&&(et=new $r,b[X]=et),et.getHandSpace()};function N(X){let et=T.indexOf(X.inputSource);if(et===-1)return;let _t=b[et];_t!==void 0&&(_t.update(X.inputSource,X.frame,l||o),_t.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let X=0;X<b.length;X++){let et=T[X];et!==null&&(T[X]=null,b[X].disconnect(et))}P=null,U=null,m.reset();for(let X in p)delete p[X];t.setRenderTarget(y),d=null,f=null,h=null,s=null,_=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Vt=null,Tt=null;v.depth&&(Tt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?oo:Wr,Vt=v.stencil?ro:ts);let te={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ii(f.textureWidth,f.textureHeight,{format:Fn,type:_i,depthTexture:new la(f.textureWidth,f.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ii(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ot.setContext(s),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(X){for(let et=0;et<X.removed.length;et++){let _t=X.removed[et],Vt=T.indexOf(_t);Vt>=0&&(T[Vt]=null,b[Vt].disconnect(_t))}for(let et=0;et<X.added.length;et++){let _t=X.added[et],Vt=T.indexOf(_t);if(Vt===-1){for(let te=0;te<b.length;te++)if(te>=T.length){T.push(_t),Vt=te;break}else if(T[te]===null){T[te]=_t,Vt=te;break}if(Vt===-1)break}let Tt=b[Vt];Tt&&Tt.connect(_t)}}let B=new L,Y=new L;function O(X,et,_t){B.setFromMatrixPosition(et.matrixWorld),Y.setFromMatrixPosition(_t.matrixWorld);let Vt=B.distanceTo(Y),Tt=et.projectionMatrix.elements,te=_t.projectionMatrix.elements,xe=Tt[14]/(Tt[10]-1),I=Tt[14]/(Tt[10]+1),mt=(Tt[9]+1)/Tt[5],wt=(Tt[9]-1)/Tt[5],ht=(Tt[8]-1)/Tt[0],gt=(te[8]+1)/te[0],ie=xe*ht,yt=xe*gt,Ht=Vt/(-ht+gt),Ee=Ht*-ht;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ee),X.translateZ(Ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Tt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Ae=xe+Ht,F=I+Ht,C=ie-Ee,H=yt+(Vt-Ee),j=mt*I/F*Ae,rt=wt*I/F*Ae;X.projectionMatrix.makePerspective(C,H,j,rt,Ae,F),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function q(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,_t=X.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),A.near=M.near=S.near=et,A.far=M.far=S.far=_t,(P!==A.near||U!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,U=A.far),A.layers.mask=X.layers.mask|6,S.layers.mask=A.layers.mask&3,M.layers.mask=A.layers.mask&5;let Vt=X.parent,Tt=A.cameras;q(A,Vt);for(let te=0;te<Tt.length;te++)q(Tt[te],Vt);Tt.length===2?O(A,S,M):A.projectionMatrix.copy(S.projectionMatrix),Q(X,A,Vt)};function Q(X,et,_t){_t===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(_t.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(X){c=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(A)},this.getCameraTexture=function(X){return p[X]};let st=null;function it(X,et){if(u=et.getViewerPose(l||o),g=et,u!==null){let _t=u.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let Vt=!1;_t.length!==A.cameras.length&&(A.cameras.length=0,Vt=!0);for(let I=0;I<_t.length;I++){let mt=_t[I],wt=null;if(d!==null)wt=d.getViewport(mt);else{let gt=h.getViewSubImage(f,mt);wt=gt.viewport,I===0&&(t.setRenderTargetTextures(_,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(_))}let ht=E[I];ht===void 0&&(ht=new Pn,ht.layers.enable(I),ht.viewport=new Oe,E[I]=ht),ht.matrix.fromArray(mt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(mt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(wt.x,wt.y,wt.width,wt.height),I===0&&(A.matrix.copy(ht.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Vt===!0&&A.cameras.push(ht)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let I=h.getDepthInformation(_t[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let I=0;I<_t.length;I++){let mt=_t[I].camera;if(mt){let wt=p[mt];wt||(wt=new ua,p[mt]=wt);let ht=h.getCameraImage(mt);wt.sourceTexture=ht}}}}for(let _t=0;_t<b.length;_t++){let Vt=T[_t],Tt=b[_t];Vt!==null&&Tt!==void 0&&Tt.update(Vt,et,l||o)}st&&st(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ot=new Cm;ot.setAnimationLoop(it),this.setAnimationLoop=function(X){st=X},this.dispose=function(){}}},sr=new Yn,nb=new $t;function ib(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,v,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,sr.copy(_),sr.x*=-1,sr.y*=-1,sr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),m.envMapRotation.value.setFromMatrix4(nb.makeRotationFromEuler(sr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sb(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function l(v,y){let _=s[v.id];_===void 0&&(g(v),_=u(v),s[v.id]=_,v.addEventListener("dispose",m));let b=y.program;n.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function u(v){let y=h();v.__bindingPointIndex=y;let _=i.createBuffer(),b=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,b,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,b=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,w=_.length;T<w;T++){let R=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=R.length;S<M;S++){let E=R[S];if(d(E,T,S,b)===!0){let A=E.__offset,P=Array.isArray(E.value)?E.value:[E.value],U=0;for(let N=0;N<P.length;N++){let z=P[N],W=x(z);typeof z=="number"||typeof z=="boolean"?(E.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,A+U,E.__data)):z.isMatrix3?(E.__data[0]=z.elements[0],E.__data[1]=z.elements[1],E.__data[2]=z.elements[2],E.__data[3]=0,E.__data[4]=z.elements[3],E.__data[5]=z.elements[4],E.__data[6]=z.elements[5],E.__data[7]=0,E.__data[8]=z.elements[6],E.__data[9]=z.elements[7],E.__data[10]=z.elements[8],E.__data[11]=0):(z.toArray(E.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,b){let T=v.value,w=y+"_"+_;if(b[w]===void 0)return typeof T=="number"||typeof T=="boolean"?b[w]=T:b[w]=T.clone(),!0;{let R=b[w];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return b[w]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(v){let y=v.uniforms,_=0,b=16;for(let w=0,R=y.length;w<R;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let M=0,E=S.length;M<E;M++){let A=S[M],P=Array.isArray(A.value)?A.value:[A.value];for(let U=0,N=P.length;U<N;U++){let z=P[U],W=x(z),B=_%b,Y=B%W.boundary,O=B+Y;_+=Y,O!==0&&b-O<W.storage&&(_+=b-O),A.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=W.storage}}}let T=_%b;return T>0&&(_+=b-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var du=class{constructor(t={}){let{canvas:e=jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,b=!1;this._outputColorSpace=Be;let T=0,w=0,R=null,S=-1,M=null,E=new Oe,A=new Oe,P=null,U=new jt(0),N=0,z=e.width,W=e.height,B=1,Y=null,O=null,q=new Oe(0,0,z,W),Q=new Oe(0,0,z,W),st=!1,it=new As,ot=!1,X=!1,et=new $t,_t=new L,Vt=new Oe,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function xe(){return R===null?B:1}let I=n;function mt(D,V){return e.getContext(D,V)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){let V="webgl2";if(I=mt(V,D),I===null)throw mt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let wt,ht,gt,ie,yt,Ht,Ee,Ae,F,C,H,j,rt,tt,Gt,xt,Bt,Nt,lt,Mt,Wt,Ot,bt,Rt;function k(){wt=new bv(I),wt.init(),Ot=new jM(I,wt),ht=new mv(I,wt,t,Ot),gt=new KM(I,wt),ht.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),ie=new wv(I),yt=new OM,Ht=new QM(I,wt,gt,yt,ht,Ot,ie),Ee=new xv(_),Ae=new Mv(_),F=new Px(I),bt=new dv(I,F),C=new Sv(I,F,ie,bt),H=new Ev(I,C,F,ie),lt=new Av(I,ht,Ht),xt=new gv(yt),j=new BM(_,Ee,Ae,wt,ht,bt,xt),rt=new ib(_,yt),tt=new kM,Gt=new qM(wt),Nt=new fv(_,Ee,Ae,gt,H,d,c),Bt=new JM(_,H,ht),Rt=new sb(I,ie,ht,gt),Mt=new pv(I,wt,ie),Wt=new Tv(I,wt,ie),ie.programs=j.programs,_.capabilities=ht,_.extensions=wt,_.properties=yt,_.renderLists=tt,_.shadowMap=Bt,_.state=gt,_.info=ie}k();let dt=new Bf(_,I);this.xr=dt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let D=wt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=wt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(z,W,!1))},this.getSize=function(D){return D.set(z,W)},this.setSize=function(D,V,Z=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=D,W=V,e.width=Math.floor(D*B),e.height=Math.floor(V*B),Z===!0&&(e.style.width=D+"px",e.style.height=V+"px"),this.setViewport(0,0,D,V)},this.getDrawingBufferSize=function(D){return D.set(z*B,W*B).floor()},this.setDrawingBufferSize=function(D,V,Z){z=D,W=V,B=Z,e.width=Math.floor(D*Z),e.height=Math.floor(V*Z),this.setViewport(0,0,D,V)},this.getCurrentViewport=function(D){return D.copy(E)},this.getViewport=function(D){return D.copy(q)},this.setViewport=function(D,V,Z,$){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,V,Z,$),gt.viewport(E.copy(q).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(Q)},this.setScissor=function(D,V,Z,$){D.isVector4?Q.set(D.x,D.y,D.z,D.w):Q.set(D,V,Z,$),gt.scissor(A.copy(Q).multiplyScalar(B).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(D){gt.setScissorTest(st=D)},this.setOpaqueSort=function(D){Y=D},this.setTransparentSort=function(D){O=D},this.getClearColor=function(D){return D.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(D=!0,V=!0,Z=!0){let $=0;if(D){let G=!1;if(R!==null){let ft=R.texture.format;G=ft===Ul||ft===Ll||ft===ba}if(G){let ft=R.texture.type,Et=ft===_i||ft===ts||ft===io||ft===ro||ft===Il||ft===Pl,kt=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Jt=kt.r,Qt=kt.g,qt=kt.b;Et?(g[0]=Jt,g[1]=Qt,g[2]=qt,g[3]=Lt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=Jt,x[1]=Qt,x[2]=qt,x[3]=Lt,I.clearBufferiv(I.COLOR,0,x))}else $|=I.COLOR_BUFFER_BIT}V&&($|=I.DEPTH_BUFFER_BIT),Z&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Nt.dispose(),tt.dispose(),Gt.dispose(),yt.dispose(),Ee.dispose(),Ae.dispose(),H.dispose(),bt.dispose(),Rt.dispose(),j.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Gn),dt.removeEventListener("sessionend",cc),Vi.stop()};function pt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=ie.autoReset,V=Bt.enabled,Z=Bt.autoUpdate,$=Bt.needsUpdate,G=Bt.type;k(),ie.autoReset=D,Bt.enabled=V,Bt.autoUpdate=Z,Bt.needsUpdate=$,Bt.type=G}function ut(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){let V=D.target;V.removeEventListener("dispose",nt),zt(V)}function zt(D){ee(D),yt.remove(D)}function ee(D){let V=yt.get(D).programs;V!==void 0&&(V.forEach(function(Z){j.releaseProgram(Z)}),D.isShaderMaterial&&j.releaseShaderCache(D))}this.renderBufferDirect=function(D,V,Z,$,G,ft){V===null&&(V=Tt);let Et=G.isMesh&&G.matrixWorld.determinant()<0,kt=No(D,V,Z,$,G);gt.setMaterial($,Et);let Lt=Z.index,Jt=1;if($.wireframe===!0){if(Lt=C.getWireframeAttribute(Z),Lt===void 0)return;Jt=2}let Qt=Z.drawRange,qt=Z.attributes.position,K=Qt.start*Jt,at=(Qt.start+Qt.count)*Jt;ft!==null&&(K=Math.max(K,ft.start*Jt),at=Math.min(at,(ft.start+ft.count)*Jt)),Lt!==null?(K=Math.max(K,0),at=Math.min(at,Lt.count)):qt!=null&&(K=Math.max(K,0),at=Math.min(at,qt.count));let St=at-K;if(St<0||St===1/0)return;bt.setup(G,$,kt,Z,Lt);let vt,It=Mt;if(Lt!==null&&(vt=F.get(Lt),It=Wt,It.setIndex(vt)),G.isMesh)$.wireframe===!0?(gt.setLineWidth($.wireframeLinewidth*xe()),It.setMode(I.LINES)):It.setMode(I.TRIANGLES);else if(G.isLine){let ct=$.linewidth;ct===void 0&&(ct=1),gt.setLineWidth(ct*xe()),G.isLineSegments?It.setMode(I.LINES):G.isLineLoop?It.setMode(I.LINE_LOOP):It.setMode(I.LINE_STRIP)}else G.isPoints?It.setMode(I.POINTS):G.isSprite&&It.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))It.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ct=G._multiDrawStarts,Ut=G._multiDrawCounts,Xt=G._multiDrawCount,Zt=Lt?F.get(Lt).bytesPerElement:1,J=yt.get($).currentProgram.getUniforms();for(let Ft=0;Ft<Xt;Ft++)J.setValue(I,"_gl_DrawID",Ft),It.render(ct[Ft]/Zt,Ut[Ft])}else if(G.isInstancedMesh)It.renderInstances(K,St,G.count);else if(Z.isInstancedBufferGeometry){let ct=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ut=Math.min(Z.instanceCount,ct);It.renderInstances(K,St,Ut)}else It.render(K,St)};function ve(D,V,Z){D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=hn,D.needsUpdate=!0,ds(D,V,Z),D.side=_n,D.needsUpdate=!0,ds(D,V,Z),D.side=Ve):ds(D,V,Z)}this.compile=function(D,V,Z=null){Z===null&&(Z=D),p=Gt.get(Z),p.init(V),y.push(p),Z.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),D!==Z&&D.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let $=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let Et=0;Et<ft.length;Et++){let kt=ft[Et];ve(kt,Z,G),$.add(kt)}else ve(ft,Z,G),$.add(ft)}),p=y.pop(),$},this.compileAsync=function(D,V,Z=null){let $=this.compile(D,V,Z);return new Promise(G=>{function ft(){if($.forEach(function(Et){yt.get(Et).currentProgram.isReady()&&$.delete(Et)}),$.size===0){G(D);return}setTimeout(ft,10)}wt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let pe=null;function Vn(D){pe&&pe(D)}function Gn(){Vi.stop()}function cc(){Vi.start()}let Vi=new Cm;Vi.setAnimationLoop(Vn),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(D){pe=D,dt.setAnimationLoop(D),D===null?Vi.stop():Vi.start()},dt.addEventListener("sessionstart",Gn),dt.addEventListener("sessionend",cc),this.render=function(D,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(V),V=dt.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,V,R),p=Gt.get(D,y.length),p.init(V),y.push(p),et.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),it.setFromProjectionMatrix(et,ti,V.reversedDepth),X=this.localClippingEnabled,ot=xt.init(this.clippingPlanes,X),m=tt.get(D,v.length),m.init(),v.push(m),dt.enabled===!0&&dt.isPresenting===!0){let ft=_.xr.getDepthSensingMesh();ft!==null&&Lo(ft,V,-1/0,_.sortObjects)}Lo(D,V,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(Y,O),te=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,te&&Nt.addToRenderList(m,D),this.info.render.frame++,ot===!0&&xt.beginShadows();let Z=p.state.shadowsArray;Bt.render(Z,D,V),ot===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,G=m.transmissive;if(p.setupLights(),V.isArrayCamera){let ft=V.cameras;if(G.length>0)for(let Et=0,kt=ft.length;Et<kt;Et++){let Lt=ft[Et];lc($,G,D,Lt)}te&&Nt.render(D);for(let Et=0,kt=ft.length;Et<kt;Et++){let Lt=ft[Et];Uo(m,D,Lt,Lt.viewport)}}else G.length>0&&lc($,G,D,V),te&&Nt.render(D),Uo(m,D,V);R!==null&&w===0&&(Ht.updateMultisampleRenderTarget(R),Ht.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(_,D,V),bt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],ot===!0&&xt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Lo(D,V,Z,$){if(D.visible===!1)return;if(D.layers.test(V.layers)){if(D.isGroup)Z=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(V);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||it.intersectsSprite(D)){$&&Vt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(et);let Et=H.update(D),kt=D.material;kt.visible&&m.push(D,Et,kt,Z,Vt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||it.intersectsObject(D))){let Et=H.update(D),kt=D.material;if($&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Vt.copy(D.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Vt.copy(Et.boundingSphere.center)),Vt.applyMatrix4(D.matrixWorld).applyMatrix4(et)),Array.isArray(kt)){let Lt=Et.groups;for(let Jt=0,Qt=Lt.length;Jt<Qt;Jt++){let qt=Lt[Jt],K=kt[qt.materialIndex];K&&K.visible&&m.push(D,Et,K,Z,Vt.z,qt)}}else kt.visible&&m.push(D,Et,kt,Z,Vt.z,null)}}let ft=D.children;for(let Et=0,kt=ft.length;Et<kt;Et++)Lo(ft[Et],V,Z,$)}function Uo(D,V,Z,$){let G=D.opaque,ft=D.transmissive,Et=D.transparent;p.setupLightsView(Z),ot===!0&&xt.setGlobalState(_.clippingPlanes,Z),$&&gt.viewport(E.copy($)),G.length>0&&Gi(G,V,Z),ft.length>0&&Gi(ft,V,Z),Et.length>0&&Gi(Et,V,Z),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function lc(D,V,Z,$){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new Ii(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?so:_i,minFilter:Rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ft=p.state.transmissionRenderTarget[$.id],Et=$.viewport||E;ft.setSize(Et.z*_.transmissionResolutionScale,Et.w*_.transmissionResolutionScale);let kt=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Jt=_.getActiveMipmapLevel();_.setRenderTarget(ft),_.getClearColor(U),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),te&&Nt.render(Z);let Qt=_.toneMapping;_.toneMapping=ji;let qt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),ot===!0&&xt.setGlobalState(_.clippingPlanes,$),Gi(D,Z,$),Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft),wt.has("WEBGL_multisampled_render_to_texture")===!1){let K=!1;for(let at=0,St=V.length;at<St;at++){let vt=V[at],It=vt.object,ct=vt.geometry,Ut=vt.material,Xt=vt.group;if(Ut.side===Ve&&It.layers.test($.layers)){let Zt=Ut.side;Ut.side=hn,Ut.needsUpdate=!0,Fo(It,Z,$,ct,Ut,Xt),Ut.side=Zt,Ut.needsUpdate=!0,K=!0}}K===!0&&(Ht.updateMultisampleRenderTarget(ft),Ht.updateRenderTargetMipmap(ft))}_.setRenderTarget(kt,Lt,Jt),_.setClearColor(U,N),qt!==void 0&&($.viewport=qt),_.toneMapping=Qt}function Gi(D,V,Z){let $=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ft=D.length;G<ft;G++){let Et=D[G],kt=Et.object,Lt=Et.geometry,Jt=Et.group,Qt=Et.material;Qt.allowOverride===!0&&$!==null&&(Qt=$),kt.layers.test(Z.layers)&&Fo(kt,V,Z,Lt,Qt,Jt)}}function Fo(D,V,Z,$,G,ft){D.onBeforeRender(_,V,Z,$,G,ft),D.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(_,V,Z,$,D,ft),G.transparent===!0&&G.side===Ve&&G.forceSinglePass===!1?(G.side=hn,G.needsUpdate=!0,_.renderBufferDirect(Z,V,$,G,D,ft),G.side=_n,G.needsUpdate=!0,_.renderBufferDirect(Z,V,$,G,D,ft),G.side=Ve):_.renderBufferDirect(Z,V,$,G,D,ft),D.onAfterRender(_,V,Z,$,G,ft)}function ds(D,V,Z){V.isScene!==!0&&(V=Tt);let $=yt.get(D),G=p.state.lights,ft=p.state.shadowsArray,Et=G.state.version,kt=j.getParameters(D,G.state,ft,V,Z),Lt=j.getProgramCacheKey(kt),Jt=$.programs;$.environment=D.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(D.isMeshStandardMaterial?Ae:Ee).get(D.envMap||$.environment),$.envMapRotation=$.environment!==null&&D.envMap===null?V.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",nt),Jt=new Map,$.programs=Jt);let Qt=Jt.get(Lt);if(Qt!==void 0){if($.currentProgram===Qt&&$.lightsStateVersion===Et)return wn(D,kt),Qt}else kt.uniforms=j.getUniforms(D),D.onBeforeCompile(kt,_),Qt=j.acquireProgram(kt,Lt),Jt.set(Lt,Qt),$.uniforms=kt.uniforms;let qt=$.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(qt.clippingPlanes=xt.uniform),wn(D,kt),$.needsLights=uc(D),$.lightsStateVersion=Et,$.needsLights&&(qt.ambientLightColor.value=G.state.ambient,qt.lightProbe.value=G.state.probe,qt.directionalLights.value=G.state.directional,qt.directionalLightShadows.value=G.state.directionalShadow,qt.spotLights.value=G.state.spot,qt.spotLightShadows.value=G.state.spotShadow,qt.rectAreaLights.value=G.state.rectArea,qt.ltc_1.value=G.state.rectAreaLTC1,qt.ltc_2.value=G.state.rectAreaLTC2,qt.pointLights.value=G.state.point,qt.pointLightShadows.value=G.state.pointShadow,qt.hemisphereLights.value=G.state.hemi,qt.directionalShadowMap.value=G.state.directionalShadowMap,qt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,qt.spotShadowMap.value=G.state.spotShadowMap,qt.spotLightMatrix.value=G.state.spotLightMatrix,qt.spotLightMap.value=G.state.spotLightMap,qt.pointShadowMap.value=G.state.pointShadowMap,qt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Qt,$.uniformsList=null,Qt}function Ei(D){if(D.uniformsList===null){let V=D.currentProgram.getUniforms();D.uniformsList=lo.seqWithValue(V.seq,D.uniforms)}return D.uniformsList}function wn(D,V){let Z=yt.get(D);Z.outputColorSpace=V.outputColorSpace,Z.batching=V.batching,Z.batchingColor=V.batchingColor,Z.instancing=V.instancing,Z.instancingColor=V.instancingColor,Z.instancingMorph=V.instancingMorph,Z.skinning=V.skinning,Z.morphTargets=V.morphTargets,Z.morphNormals=V.morphNormals,Z.morphColors=V.morphColors,Z.morphTargetsCount=V.morphTargetsCount,Z.numClippingPlanes=V.numClippingPlanes,Z.numIntersection=V.numClipIntersection,Z.vertexAlphas=V.vertexAlphas,Z.vertexTangents=V.vertexTangents,Z.toneMapping=V.toneMapping}function No(D,V,Z,$,G){V.isScene!==!0&&(V=Tt),Ht.resetTextureUnits();let ft=V.fog,Et=$.isMeshStandardMaterial?V.environment:null,kt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Zs,Lt=($.isMeshStandardMaterial?Ae:Ee).get($.envMap||Et),Jt=$.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Qt=!!Z.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),qt=!!Z.morphAttributes.position,K=!!Z.morphAttributes.normal,at=!!Z.morphAttributes.color,St=ji;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(St=_.toneMapping);let vt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=vt!==void 0?vt.length:0,ct=yt.get($),Ut=p.state.lights;if(ot===!0&&(X===!0||D!==M)){let ke=D===M&&$.id===S;xt.setState($,D,ke)}let Xt=!1;$.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==Ut.state.version||ct.outputColorSpace!==kt||G.isBatchedMesh&&ct.batching===!1||!G.isBatchedMesh&&ct.batching===!0||G.isBatchedMesh&&ct.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&ct.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&ct.instancing===!1||!G.isInstancedMesh&&ct.instancing===!0||G.isSkinnedMesh&&ct.skinning===!1||!G.isSkinnedMesh&&ct.skinning===!0||G.isInstancedMesh&&ct.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ct.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ct.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ct.instancingMorph===!1&&G.morphTexture!==null||ct.envMap!==Lt||$.fog===!0&&ct.fog!==ft||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==xt.numPlanes||ct.numIntersection!==xt.numIntersection)||ct.vertexAlphas!==Jt||ct.vertexTangents!==Qt||ct.morphTargets!==qt||ct.morphNormals!==K||ct.morphColors!==at||ct.toneMapping!==St||ct.morphTargetsCount!==It)&&(Xt=!0):(Xt=!0,ct.__version=$.version);let Zt=ct.currentProgram;Xt===!0&&(Zt=ds($,V,G));let J=!1,Ft=!1,re=!1,Yt=Zt.getUniforms(),Fe=ct.uniforms;if(gt.useProgram(Zt.program)&&(J=!0,Ft=!0,re=!0),$.id!==S&&(S=$.id,Ft=!0),J||M!==D){gt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Yt.setValue(I,"projectionMatrix",D.projectionMatrix),Yt.setValue(I,"viewMatrix",D.matrixWorldInverse);let ue=Yt.map.cameraPosition;ue!==void 0&&ue.setValue(I,_t.setFromMatrixPosition(D.matrixWorld)),ht.logarithmicDepthBuffer&&Yt.setValue(I,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Yt.setValue(I,"isOrthographic",D.isOrthographicCamera===!0),M!==D&&(M=D,Ft=!0,re=!0)}if(G.isSkinnedMesh){Yt.setOptional(I,G,"bindMatrix"),Yt.setOptional(I,G,"bindMatrixInverse");let ke=G.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Yt.setValue(I,"boneTexture",ke.boneTexture,Ht))}G.isBatchedMesh&&(Yt.setOptional(I,G,"batchingTexture"),Yt.setValue(I,"batchingTexture",G._matricesTexture,Ht),Yt.setOptional(I,G,"batchingIdTexture"),Yt.setValue(I,"batchingIdTexture",G._indirectTexture,Ht),Yt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&Yt.setValue(I,"batchingColorTexture",G._colorsTexture,Ht));let qe=Z.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&lt.update(G,Z,Zt),(Ft||ct.receiveShadow!==G.receiveShadow)&&(ct.receiveShadow=G.receiveShadow,Yt.setValue(I,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Fe.envMap.value=Lt,Fe.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(Fe.envMapIntensity.value=V.environmentIntensity),Ft&&(Yt.setValue(I,"toneMappingExposure",_.toneMappingExposure),ct.needsLights&&Mr(Fe,re),ft&&$.fog===!0&&rt.refreshFogUniforms(Fe,ft),rt.refreshMaterialUniforms(Fe,$,B,W,p.state.transmissionRenderTarget[D.id]),lo.upload(I,Ei(ct),Fe,Ht)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(lo.upload(I,Ei(ct),Fe,Ht),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Yt.setValue(I,"center",G.center),Yt.setValue(I,"modelViewMatrix",G.modelViewMatrix),Yt.setValue(I,"normalMatrix",G.normalMatrix),Yt.setValue(I,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let ke=$.uniformsGroups;for(let ue=0,Pe=ke.length;ue<Pe;ue++){let li=ke[ue];Rt.update(li,Zt),Rt.bind(li,Zt)}}return Zt}function Mr(D,V){D.ambientLightColor.needsUpdate=V,D.lightProbe.needsUpdate=V,D.directionalLights.needsUpdate=V,D.directionalLightShadows.needsUpdate=V,D.pointLights.needsUpdate=V,D.pointLightShadows.needsUpdate=V,D.spotLights.needsUpdate=V,D.spotLightShadows.needsUpdate=V,D.rectAreaLights.needsUpdate=V,D.hemisphereLights.needsUpdate=V}function uc(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,V,Z){let $=yt.get(D);$.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),yt.get(D.texture).__webglTexture=V,yt.get(D.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Z,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,V){let Z=yt.get(D);Z.__webglFramebuffer=V,Z.__useDefaultFramebuffer=V===void 0};let Bs=I.createFramebuffer();this.setRenderTarget=function(D,V=0,Z=0){R=D,T=V,w=Z;let $=!0,G=null,ft=!1,Et=!1;if(D){let Lt=yt.get(D);if(Lt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Lt.__webglFramebuffer===void 0)Ht.setupRenderTarget(D);else if(Lt.__hasExternalTextures)Ht.rebindTextures(D,yt.get(D.texture).__webglTexture,yt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let qt=D.depthTexture;if(Lt.__boundDepthTexture!==qt){if(qt!==null&&yt.has(qt)&&(D.width!==qt.image.width||D.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(D)}}let Jt=D.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Et=!0);let Qt=yt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qt[V])?G=Qt[V][Z]:G=Qt[V],ft=!0):D.samples>0&&Ht.useMultisampledRTT(D)===!1?G=yt.get(D).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[Z]:G=Qt,E.copy(D.viewport),A.copy(D.scissor),P=D.scissorTest}else E.copy(q).multiplyScalar(B).floor(),A.copy(Q).multiplyScalar(B).floor(),P=st;if(Z!==0&&(G=Bs),gt.bindFramebuffer(I.FRAMEBUFFER,G)&&$&&gt.drawBuffers(D,G),gt.viewport(E),gt.scissor(A),gt.setScissorTest(P),ft){let Lt=yt.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+V,Lt.__webglTexture,Z)}else if(Et){let Lt=V;for(let Jt=0;Jt<D.textures.length;Jt++){let Qt=yt.get(D.textures[Jt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Jt,Qt.__webglTexture,Z,Lt)}}else if(D!==null&&Z!==0){let Lt=yt.get(D.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Lt.__webglTexture,Z)}S=-1},this.readRenderTargetPixels=function(D,V,Z,$,G,ft,Et,kt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){gt.bindFramebuffer(I.FRAMEBUFFER,Lt);try{let Jt=D.textures[kt],Qt=Jt.format,qt=Jt.type;if(!ht.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=D.width-$&&Z>=0&&Z<=D.height-G&&(D.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(V,Z,$,G,Ot.convert(Qt),Ot.convert(qt),ft))}finally{let Jt=R!==null?yt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(D,V,Z,$,G,ft,Et,kt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=yt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt)if(V>=0&&V<=D.width-$&&Z>=0&&Z<=D.height-G){gt.bindFramebuffer(I.FRAMEBUFFER,Lt);let Jt=D.textures[kt],Qt=Jt.format,qt=Jt.type;if(!ht.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let K=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,K),I.bufferData(I.PIXEL_PACK_BUFFER,ft.byteLength,I.STREAM_READ),D.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+kt),I.readPixels(V,Z,$,G,Ot.convert(Qt),Ot.convert(qt),0);let at=R!==null?yt.get(R).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,at);let St=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await tm(I,St,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,K),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ft),I.deleteBuffer(K),I.deleteSync(St),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,V=null,Z=0){let $=Math.pow(2,-Z),G=Math.floor(D.image.width*$),ft=Math.floor(D.image.height*$),Et=V!==null?V.x:0,kt=V!==null?V.y:0;Ht.setTexture2D(D,0),I.copyTexSubImage2D(I.TEXTURE_2D,Z,0,0,Et,kt,G,ft),gt.unbindTexture()};let hc=I.createFramebuffer(),fh=I.createFramebuffer();this.copyTextureToTexture=function(D,V,Z=null,$=null,G=0,ft=null){ft===null&&(G!==0?(Yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ft=G,G=0):ft=0);let Et,kt,Lt,Jt,Qt,qt,K,at,St,vt=D.isCompressedTexture?D.mipmaps[ft]:D.image;if(Z!==null)Et=Z.max.x-Z.min.x,kt=Z.max.y-Z.min.y,Lt=Z.isBox3?Z.max.z-Z.min.z:1,Jt=Z.min.x,Qt=Z.min.y,qt=Z.isBox3?Z.min.z:0;else{let qe=Math.pow(2,-G);Et=Math.floor(vt.width*qe),kt=Math.floor(vt.height*qe),D.isDataArrayTexture?Lt=vt.depth:D.isData3DTexture?Lt=Math.floor(vt.depth*qe):Lt=1,Jt=0,Qt=0,qt=0}$!==null?(K=$.x,at=$.y,St=$.z):(K=0,at=0,St=0);let It=Ot.convert(V.format),ct=Ot.convert(V.type),Ut;V.isData3DTexture?(Ht.setTexture3D(V,0),Ut=I.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ht.setTexture2DArray(V,0),Ut=I.TEXTURE_2D_ARRAY):(Ht.setTexture2D(V,0),Ut=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment);let Xt=I.getParameter(I.UNPACK_ROW_LENGTH),Zt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),J=I.getParameter(I.UNPACK_SKIP_PIXELS),Ft=I.getParameter(I.UNPACK_SKIP_ROWS),re=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Jt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Qt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,qt);let Yt=D.isDataArrayTexture||D.isData3DTexture,Fe=V.isDataArrayTexture||V.isData3DTexture;if(D.isDepthTexture){let qe=yt.get(D),ke=yt.get(V),ue=yt.get(qe.__renderTarget),Pe=yt.get(ke.__renderTarget);gt.bindFramebuffer(I.READ_FRAMEBUFFER,ue.__webglFramebuffer),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let li=0;li<Lt;li++)Yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(D).__webglTexture,G,qt+li),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(V).__webglTexture,ft,St+li)),I.blitFramebuffer(Jt,Qt,Et,kt,K,at,Et,kt,I.DEPTH_BUFFER_BIT,I.NEAREST);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||D.isRenderTargetTexture||yt.has(D)){let qe=yt.get(D),ke=yt.get(V);gt.bindFramebuffer(I.READ_FRAMEBUFFER,hc),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,fh);for(let ue=0;ue<Lt;ue++)Yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,qe.__webglTexture,G,qt+ue):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,G),Fe?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ke.__webglTexture,ft,St+ue):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ke.__webglTexture,ft),G!==0?I.blitFramebuffer(Jt,Qt,Et,kt,K,at,Et,kt,I.COLOR_BUFFER_BIT,I.NEAREST):Fe?I.copyTexSubImage3D(Ut,ft,K,at,St+ue,Jt,Qt,Et,kt):I.copyTexSubImage2D(Ut,ft,K,at,Jt,Qt,Et,kt);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Fe?D.isDataTexture||D.isData3DTexture?I.texSubImage3D(Ut,ft,K,at,St,Et,kt,Lt,It,ct,vt.data):V.isCompressedArrayTexture?I.compressedTexSubImage3D(Ut,ft,K,at,St,Et,kt,Lt,It,vt.data):I.texSubImage3D(Ut,ft,K,at,St,Et,kt,Lt,It,ct,vt):D.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ft,K,at,Et,kt,It,ct,vt.data):D.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ft,K,at,vt.width,vt.height,It,vt.data):I.texSubImage2D(I.TEXTURE_2D,ft,K,at,Et,kt,It,ct,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Xt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Zt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,J),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,re),ft===0&&V.generateMipmaps&&I.generateMipmap(Ut),gt.unbindTexture()},this.initRenderTarget=function(D){yt.get(D).__webglFramebuffer===void 0&&Ht.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Ht.setTextureCube(D,0):D.isData3DTexture?Ht.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Ht.setTexture2DArray(D,0):Ht.setTexture2D(D,0),gt.unbindTexture()},this.resetState=function(){T=0,w=0,R=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var rb=[["\u521D\u89C1\u5C0F\u6EE1","pig",[0],.44,100],["\u5154\u8033\u6CBE\u6CE5","rabbit",[1,0],.46,115],["\u829D\u9EBB\u70B9\u70B9","dumpling",[0,3],.48,130],["\u5C0F\u722A\u6E29\u6CC9","bear",[2,0],.5,150],["\u521D\u8BD5\u5976\u6CE1","lamb",[0,3],.5,150,"foam"],["\u59DC\u7CD6\u6C34\u82B1","ginger",[0,4],.58,160,"jet"],["\u6E05\u6CC9\u5C0F\u6876","capybara",[0,3,4],.62,170,"",65],["\u7F8A\u6BDB\u6413\u6413","lamb",[1,2,3],.65,175,"foam",0,22],["\u73AF\u5C3E\u843D\u53F6","panda",[0,3,4],.68,180],["\u80CC\u80CC\u51B2\u6D6A","pig",[2,3,4],.71,185,"jet",75],["\u67DA\u9999\u6CE1\u6D74","rabbit",null,.74,190,"foam",0,24],["\u6574\u8EAB\u7115\u65B0","bear",null,.78,195],["\u8349\u8393\u8033\u5C16","ginger",[0,1,3],.78,195,"foam",0,24],["\u677E\u6797\u6C34\u82B1","panda",null,.78,195,"",80],["\u829D\u9EBB\u6162\u6D17","dumpling",[2,3,4],.78,195,"jet"],["\u5348\u7761\u6C34\u8C5A","capybara",null,.78,195,"foam"],["\u767D\u4E91\u6BDB\u8863","lamb",[1,2,3],.78,195,"",80],["\u6842\u82B1\u6CE1\u6CE1","pig",null,.78,195,"foam",0,24],["\u73AF\u5C3E\u6F02\u6F02","panda",[0,2,4],.78,195,"jet",80],["\u6C64\u5C4B\u56E2\u5706","dumpling",null,.78,195,"foam"]],ns=rb.map(([i,t,e,n,s,r="",o=0,a=0],c)=>({id:c+1,name:i,guest:t,parts:e,density:n,seconds:s,task:r,water:o,foam:a})),Lm="bath-orders-v1",tn=i=>document.getElementById(i),ob=i=>Math.floor(Math.ceil(i)/60)+":"+String(Math.ceil(i)%60).padStart(2,"0");function Um({start:i,free:t,onFail:e,onMenu:n}){let s={},r=0,o="free",a=0,c=0,l=0,u=!1,h=0,f=null,d=document.hidden;try{let A=JSON.parse(localStorage.getItem(Lm)||"{}");for(let P of ns)Number.isFinite(A?.[P.id])&&A[P.id]>0&&(s[P.id]=A[P.id])}catch{}let g=()=>Math.min(20,ns.find(A=>!s[A.id])?.id||20),x=tn("order-map"),m=tn("orders"),p=tn("order-badge"),v=tn("order-hud"),y=tn("order-loss");function _(){let A=ns[r];v.hidden=o==="free",tn("free-goal").hidden=o!=="free",p.textContent=o==="free"?"\u95EF\u5173\u6311\u6218 \u203A":"\u5207\u6362\u6A21\u5F0F / \u9009\u5173",y.hidden=o!=="lost",tn("order-name").textContent="\u7B2C "+A.id+" \u5173 \xB7 "+A.name,tn("order-clock").textContent=ob(Math.max(0,a));let P=A.task==="foam"?"\u6413\u6CE1\u518D\u51B2":A.task==="jet"?"\u9AD8\u538B\u51B2\u6D17":"";tn("order-goal").dataset.taskDone=String(u),tn("order-goal").textContent=(P&&!u?A.task==="foam"?"\u5148\u6253\u6CE1\uFF0C\u518D\u7528\u6C34\u51B2\u5F00":"\u7528\u9AD8\u538B\u6C34\u67F1\u51B2\u6CE5":"\u6D17\u51C0"+(A.parts?A.parts.map(U=>["\u8138","\u8033\u6735","\u809A\u5B50","\u80CC","\u5C3E\u90E8"][U]).join("\u3001"):"\u5168\u8EAB"))+" \xB7 \u8FBE\u5230 100%";for(let[U,N,z]of[["water",c,A.water],["foam",l,A.foam]]){let W=tn("supply-"+U);W.hidden=!z,z&&(W.querySelector("meter").value=Math.max(0,N/z),W.querySelector("b").textContent=Math.ceil(Math.max(0,N)))}}function b(A){if(A&&o==="loading"||(A!==!m.hidden&&(A&&(R(performance.now(),null),n()),h=performance.now(),f=null),m.hidden=!A,p.setAttribute("aria-expanded",String(A)),!A))return;x.replaceChildren();for(let N of ns){let z=document.createElement("button");z.type="button",z.dataset.level=N.id,z.disabled=N.id>g(),z.textContent=N.id,z.setAttribute("aria-label",N.id+" "+N.name+(s[N.id]?" \u6700\u4F73 "+s[N.id]+"\u79D2":"")),s[N.id]&&(z.className="stamped"),N.id===g()&&z.classList.add("current"),z.onclick=()=>o==="playing"&&N.id===r+1?b(!1):T(N.id),x.append(z)}let P=Object.keys(s).length;tn("order-record").textContent="\u5DF2\u901A\u5173 "+P+" / 20";let U=tn("play-order");U.textContent=o==="playing"?"\u7EE7\u7EED\u7B2C "+(r+1)+" \u5173":P===20?"\u91CD\u73A9\u7B2C 20 \u5173":(P?"\u7EE7\u7EED":"\u5F00\u59CB")+"\u7B2C "+g()+" \u5173",U.onclick=o==="playing"?()=>b(!1):()=>T(g()),tn("orders-free").textContent=o==="free"?"\u7EE7\u7EED\u81EA\u7531\u6D17\u6FA1":"\u8FD4\u56DE\u81EA\u7531\u6D17\u6FA1"}async function T(A){if(A<1||A>g()||o==="loading")return;r=A-1;let P=ns[r];o="loading",b(!1),y.hidden=!0,a=P.seconds,c=P.water,l=P.foam,u=!P.task,f=null,_(),await i(P),o="playing",h=performance.now(),_()}function w(){if(o!=="loading"){if(o==="free"){b(!1);return}o="free",f=null,b(!1),_(),t()}}function R(A,P){if(o!=="playing"||d||!m.hidden)return;let U=Math.max(0,(A-h)/1e3);h=A,a-=U;let N=ns[r];f==="foam"&&N.foam&&(l-=U),(f==="jet"||f==="shower")&&N.water&&(c-=U*(f==="jet"?1.5:1)),f=P,a<=0||N.water&&c<=0||N.foam&&l<=0?(o="lost",f=null,tn("loss-name").textContent=a<=0?"\u65F6\u95F4\u5230\u4E86":N.water&&c<=0?"\u6C34\u7528\u5B8C\u4E86":"\u6CE1\u6CE1\u7528\u5B8C\u4E86",e(),_()):Math.floor((A-U*1e3)/200)!==Math.floor(A/200)&&_()}function S(){if(o!=="playing")return;o="won",f=null;let A=ns[r],P=Math.max(1,Math.ceil(A.seconds-a));s[A.id]=Math.min(s[A.id]||1/0,P);try{localStorage.setItem(Lm,JSON.stringify(s))}catch{}return _(),tn("order-goal").textContent="\u7528\u65F6 "+P+" \u79D2 \xB7 \u6700\u4F73 "+s[A.id]+" \u79D2","\u7528\u65F6 "+P+" \u79D2 \xB7 \u6700\u4F73 "+s[A.id]+" \u79D2"}p.onclick=()=>b(m.hidden),tn("orders-close").onclick=()=>b(!1),tn("orders-free").onclick=w,tn("order-retry").onclick=()=>T(r+1),tn("loss-free").onclick=w;function M(){d||(R(performance.now(),null),d=!0,f=null)}function E(){!d||document.hidden||(d=!1,h=performance.now(),f=null)}return document.addEventListener("freeze",M),document.addEventListener("resume",E),window.addEventListener("pagehide",M),window.addEventListener("pageshow",E),window.addEventListener("blur",M),window.addEventListener("focus",E),document.addEventListener("visibilitychange",()=>document.hidden?M():E()),{step:R,complete:S,menu:b,leave:w,retry:()=>T(r+1),next:()=>r<19?T(r+2):b(!0),get level(){return o==="free"?null:ns[r]},get failed(){return d&&o==="playing"||!m.hidden||o==="lost"||o==="loading"},get ready(){return u},mark(A){o==="playing"&&!u&&A===ns[r].task&&(u=!0,_())},freeze(){o==="playing"&&(f=null,o="settling")},award(){return o==="settling"&&(o="playing"),S()}}}var Fm=Math.pow(2,-24),mu=Symbol("SKIP_GENERATION");function ab(i){return i.index?i.index.count:i.attributes.position.count}function Bn(i){return ab(i)/3}function cb(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function Nm(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=cb(e,n);i.setIndex(new ye(s,1));for(let r=0;r<e;r++)s[r]=r}}function zf(i,t){let e=Bn(i),n=t||i.drawRange,s=n.start/3,r=(n.start+n.count)/3,o=Math.max(0,s),a=Math.min(e,r)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function kf(i,t){if(!i.groups||!i.groups.length)return zf(i,t);let e=[],n=new Set,s=t||i.drawRange,r=s.start/3,o=(s.start+s.count)/3;for(let c of i.groups){let l=c.start/3,u=(c.start+c.count)/3;n.add(Math.max(r,l)),n.add(Math.min(o,u))}let a=Array.from(n.values()).sort((c,l)=>c-l);for(let c=0;c<a.length-1;c++){let l=a[c],u=a[c+1];e.push({offset:Math.floor(l),count:Math.floor(u-l)})}return e}function Bm(i,t){let e=Bn(i),n=kf(i,t).sort((o,a)=>o.offset-a.offset),s=n[n.length-1];s.count=Math.min(e-s.offset,s.count);let r=0;return n.forEach(({count:o})=>r+=o),e!==r}function gu(i,t,e,n,s){let r=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,u=-1/0,h=1/0,f=1/0,d=1/0,g=-1/0,x=-1/0,m=-1/0;for(let p=t*6,v=(t+e)*6;p<v;p+=6){let y=i[p+0],_=i[p+1],b=y-_,T=y+_;b<r&&(r=b),T>c&&(c=T),y<h&&(h=y),y>g&&(g=y);let w=i[p+2],R=i[p+3],S=w-R,M=w+R;S<o&&(o=S),M>l&&(l=M),w<f&&(f=w),w>x&&(x=w);let E=i[p+4],A=i[p+5],P=E-A,U=E+A;P<a&&(a=P),U>u&&(u=U),E<d&&(d=E),E>m&&(m=E)}n[0]=r,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=u,s[0]=h,s[1]=f,s[2]=d,s[3]=g,s[4]=x,s[5]=m}function Om(i,t=null,e=null,n=null){let s=i.attributes.position,r=i.index?i.index.array:null,o=Bn(i),a=s.normalized,c;t===null?c=new Float32Array(o*6):c=t,e=e||0,n=n||o;let l=s.array,u=s.offset||0,h=3;s.isInterleavedBufferAttribute&&(h=s.data.stride);let f=["getX","getY","getZ"];for(let d=e;d<e+n;d++){let g=d*3,x=d*6,m=g+0,p=g+1,v=g+2;r&&(m=r[m],p=r[p],v=r[v]),a||(m=m*h+u,p=p*h+u,v=v*h+u);for(let y=0;y<3;y++){let _,b,T;a?(_=s[f[y]](m),b=s[f[y]](p),T=s[f[y]](v)):(_=l[m+y],b=l[p+y],T=l[v+y]);let w=_;b<w&&(w=b),T<w&&(w=T);let R=_;b>R&&(R=b),T>R&&(R=T);let S=(R-w)/2,M=y*2;c[x+M+0]=w+S,c[x+M+1]=S+(Math.abs(w)+S)*Fm}}return c}function Ce(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function Vf(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let s=i[n+3]-i[n];s>e&&(e=s,t=n)}return t}function Gf(i,t){t.set(i)}function Hf(i,t,e){let n,s;for(let r=0;r<3;r++){let o=r+3;n=i[r],s=t[r],e[r]=n<s?n:s,n=i[o],s=t[o],e[o]=n>s?n:s}}function Ca(i,t,e){for(let n=0;n<3;n++){let s=t[i+2*n],r=t[i+2*n+1],o=s-r,a=s+r;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function po(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}var is=32,ub=(i,t)=>i.candidate-t.candidate,Is=new Array(is).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),xu=new Float32Array(6);function Vm(i,t,e,n,s,r){let o=-1,a=0;if(r===0)o=Vf(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(r===1)o=Vf(i),o!==-1&&(a=hb(e,n,s,o));else if(r===2){let c=po(i),l=1.25*s,u=n*6,h=(n+s)*6;for(let f=0;f<3;f++){let d=t[f],m=(t[f+3]-d)/is;if(s<is/4){let p=[...Is];p.length=s;let v=0;for(let _=u;_<h;_+=6,v++){let b=p[v];b.candidate=e[_+2*f],b.count=0;let{bounds:T,leftCacheBounds:w,rightCacheBounds:R}=b;for(let S=0;S<3;S++)R[S]=1/0,R[S+3]=-1/0,w[S]=1/0,w[S+3]=-1/0,T[S]=1/0,T[S+3]=-1/0;Ca(_,e,T)}p.sort(ub);let y=s;for(let _=0;_<y;_++){let b=p[_];for(;_+1<y&&p[_+1].candidate===b.candidate;)p.splice(_+1,1),y--}for(let _=u;_<h;_+=6){let b=e[_+2*f];for(let T=0;T<y;T++){let w=p[T];b>=w.candidate?Ca(_,e,w.rightCacheBounds):(Ca(_,e,w.leftCacheBounds),w.count++)}}for(let _=0;_<y;_++){let b=p[_],T=b.count,w=s-b.count,R=b.leftCacheBounds,S=b.rightCacheBounds,M=0;T!==0&&(M=po(R)/c);let E=0;w!==0&&(E=po(S)/c);let A=1+1.25*(M*T+E*w);A<l&&(o=f,l=A,a=b.candidate)}}else{for(let y=0;y<is;y++){let _=Is[y];_.count=0,_.candidate=d+m+y*m;let b=_.bounds;for(let T=0;T<3;T++)b[T]=1/0,b[T+3]=-1/0}for(let y=u;y<h;y+=6){let T=~~((e[y+2*f]-d)/m);T>=is&&(T=is-1);let w=Is[T];w.count++,Ca(y,e,w.bounds)}let p=Is[is-1];Gf(p.bounds,p.rightCacheBounds);for(let y=is-2;y>=0;y--){let _=Is[y],b=Is[y+1];Hf(_.bounds,b.rightCacheBounds,_.rightCacheBounds)}let v=0;for(let y=0;y<is-1;y++){let _=Is[y],b=_.count,T=_.bounds,R=Is[y+1].rightCacheBounds;b!==0&&(v===0?Gf(T,xu):Hf(T,xu,xu)),v+=b;let S=0,M=0;v!==0&&(S=po(xu)/c);let E=s-v;E!==0&&(M=po(R)/c);let A=1+1.25*(S*v+M*E);A<l&&(o=f,l=A,a=_.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${r} used.`);return{axis:o,pos:a}}function hb(i,t,e,n){let s=0;for(let r=t,o=t+e;r<o;r++)s+=i[r*6+n*2];return s/e}var mo=class{constructor(){this.boundingData=new Float32Array(6)}};function Gm(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){for(let u=0;u<3;u++){let h=t[o*3+u];t[o*3+u]=t[a*3+u],t[a*3+u]=h}for(let u=0;u<6;u++){let h=e[o*6+u];e[o*6+u]=e[a*6+u],e[a*6+u]=h}o++,a--}else return o}}function Hm(i,t,e,n,s,r){let o=n,a=n+s-1,c=r.pos,l=r.axis*2;for(;;){for(;o<=a&&e[o*6+l]<c;)o++;for(;o<=a&&e[a*6+l]>=c;)a--;if(o<a){let u=i[o];i[o]=i[a],i[a]=u;for(let h=0;h<6;h++){let f=e[o*6+h];e[o*6+h]=e[a*6+h],e[a*6+h]=f}o++,a--}else return o}}function ze(i,t){return t[i+15]===65535}function Je(i,t){return t[i+6]}function en(i,t){return t[i+14]}function cn(i){return i+8}function ln(i,t){return t[i+6]}function _u(i,t){return t[i+7]}var Wm,Ra,yu,Xm,fb=Math.pow(2,32);function vu(i){return"count"in i?1:1+vu(i.left)+vu(i.right)}function qm(i,t,e){return Wm=new Float32Array(e),Ra=new Uint32Array(e),yu=new Uint16Array(e),Xm=new Uint8Array(e),Wf(i,t)}function Wf(i,t){let e=i/4,n=i/2,s="count"in t,r=t.boundingData;for(let o=0;o<6;o++)Wm[e+o]=r[o];if(s)if(t.buffer){let o=t.buffer;Xm.set(new Uint8Array(o),i);for(let a=i,c=i+o.byteLength;a<c;a+=32){let l=a/2;ze(l,yu)||(Ra[a/4+6]+=e)}return i+o.byteLength}else{let o=t.offset,a=t.count;return Ra[e+6]=o,yu[n+14]=a,yu[n+15]=65535,i+32}else{let o=t.left,a=t.right,c=t.splitAxis,l;if(l=Wf(i+32,o),l/4>fb)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Ra[e+6]=l/4,l=Wf(l,a),Ra[e+7]=c,l}}function db(i,t){let e=(i.index?i.index.count:i.attributes.position.count)/3,n=e>2**16,s=n?4:2,r=t?new SharedArrayBuffer(e*s):new ArrayBuffer(e*s),o=n?new Uint32Array(r):new Uint16Array(r);for(let a=0,c=o.length;a<c;a++)o[a]=a;return o}function pb(i,t,e,n,s){let{maxDepth:r,verbose:o,maxLeafTris:a,strategy:c,onProgress:l,indirect:u}=s,h=i._indirectBuffer,f=i.geometry,d=f.index?f.index.array:null,g=u?Hm:Gm,x=Bn(f),m=new Float32Array(6),p=!1,v=new mo;return gu(t,e,n,v.boundingData,m),_(v,e,n,m),v;function y(b){l&&l(b/x)}function _(b,T,w,R=null,S=0){if(!p&&S>=r&&(p=!0,o&&(console.warn(`MeshBVH: Max depth of ${r} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||S>=r)return y(T+w),b.offset=T,b.count=w,b;let M=Vm(b.boundingData,R,t,T,w,c);if(M.axis===-1)return y(T+w),b.offset=T,b.count=w,b;let E=g(h,d,t,T,w,M);if(E===T||E===T+w)y(T+w),b.offset=T,b.count=w;else{b.splitAxis=M.axis;let A=new mo,P=T,U=E-T;b.left=A,gu(t,P,U,A.boundingData,m),_(A,P,U,m,S+1);let N=new mo,z=E,W=w-U;b.right=N,gu(t,z,W,N.boundingData,m),_(N,z,W,m,S+1)}return b}}function Ym(i,t){let e=i.geometry;t.indirect&&(i._indirectBuffer=db(e,t.useSharedArrayBuffer),Bm(e,t.range)&&!t.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),i._indirectBuffer||Nm(e,t);let n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,s=zf(e,t.range),r=Om(e,null,s[0].offset,s[0].count),o=t.indirect?s:kf(e,t.range);i._roots=o.map(a=>{let c=pb(i,r,a.offset,a.count,t),l=vu(c),u=new n(32*l);return qm(0,c,u),u})}var On=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,s=-1/0;for(let r=0,o=t.length;r<o;r++){let c=t[r][e];n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}setFromPoints(t,e){let n=1/0,s=-1/0;for(let r=0,o=e.length;r<o;r++){let a=e[r],c=t.dot(a);n=c<n?c:n,s=c>s?c:s}this.min=n,this.max=s}isSeparated(t){return this.min>t.max||t.min>this.max}};On.prototype.setFromBox=(function(){let i=new L;return function(e,n){let s=n.min,r=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let u=0;u<=1;u++){i.x=s.x*c+r.x*(1-c),i.y=s.y*l+r.y*(1-l),i.z=s.z*u+r.z*(1-u);let h=e.dot(i);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var Uw=(function(){let i=new On;return function(e,n){let s=e.points,r=e.satAxes,o=e.satBounds,a=n.points,c=n.satAxes,l=n.satBounds;for(let u=0;u<3;u++){let h=o[u],f=r[u];if(i.setFromPoints(f,a),h.isSeparated(i))return!1}for(let u=0;u<3;u++){let h=l[u],f=c[u];if(i.setFromPoints(f,s),h.isSeparated(i))return!1}}})();var mb=(function(){let i=new L,t=new L,e=new L;return function(s,r,o){let a=s.start,c=i,l=r.start,u=t;e.subVectors(a,l),i.subVectors(s.end,s.start),t.subVectors(r.end,r.start);let h=e.dot(u),f=u.dot(c),d=u.dot(u),g=e.dot(c),m=c.dot(c)*d-f*f,p,v;m!==0?p=(h*f-g*d)/m:p=0,v=(h+p*f)/d,o.x=p,o.y=v}})(),Pa=(function(){let i=new At,t=new L,e=new L;return function(s,r,o,a){mb(s,r,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){s.at(c,o),r.at(l,a);return}else if(c>=0&&c<=1){l<0?r.at(0,a):r.at(1,a),s.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?s.at(0,o):s.at(1,o),r.closestPointToPoint(o,!0,a);return}else{let u;c<0?u=s.start:u=s.end;let h;l<0?h=r.start:h=r.end;let f=t,d=e;if(s.closestPointToPoint(h,!0,t),r.closestPointToPoint(u,!0,e),f.distanceToSquared(h)<=d.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(d);return}}}})(),Zm=(function(){let i=new L,t=new L,e=new Dn,n=new En;return function(r,o){let{radius:a,center:c}=r,{a:l,b:u,c:h}=o;if(n.start=l,n.end=u,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=u,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let x=o.getPlane(e);if(Math.abs(x.distanceToPoint(c))<=a){let p=x.projectPoint(c,t);if(o.containsPoint(p))return!0}return!1}})();var gb=["x","y","z"],ss=1e-15,Jm=ss*ss;function ii(i){return Math.abs(i)<ss}var fn=class extends un{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new L),this.satBounds=new Array(4).fill().map(()=>new On),this.points=[this.a,this.b,this.c],this.plane=new Dn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new En,this.needsUpdate=!0}intersectsSphere(t){return Zm(t,this)}update(){let t=this.a,e=this.b,n=this.c,s=this.points,r=this.satAxes,o=this.satBounds,a=r[0],c=o[0];this.getNormal(a),c.setFromPoints(a,s);let l=r[1],u=o[1];l.subVectors(t,e),u.setFromPoints(l,s);let h=r[2],f=o[2];h.subVectors(e,n),f.setFromPoints(h,s);let d=r[3],g=o[3];d.subVectors(n,t),g.setFromPoints(d,s);let x=l.length(),m=h.length(),p=d.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ss?m<ss||p<ss?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):m<ss?p<ss?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):p<ss&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};fn.prototype.closestPointToSegment=(function(){let i=new L,t=new L,e=new En;return function(s,r=null,o=null){let{start:a,end:c}=s,l=this.points,u,h=1/0;for(let f=0;f<3;f++){let d=(f+1)%3;e.start.copy(l[f]),e.end.copy(l[d]),Pa(e,s,i,t),u=i.distanceToSquared(t),u<h&&(h=u,r&&r.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),u=a.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),u=c.distanceToSquared(i),u<h&&(h=u,r&&r.copy(i),o&&o.copy(c)),Math.sqrt(h)}})();fn.prototype.intersectsTriangle=(function(){let i=new fn,t=new On,e=new On,n=new L,s=new L,r=new L,o=new L,a=new En,c=new En,l=new L,u=new At,h=new At;function f(y,_,b,T){let w=n;!y.isDegenerateIntoPoint&&!y.isDegenerateIntoSegment?w.copy(y.plane.normal):w.copy(_.plane.normal);let R=y.satBounds,S=y.satAxes;for(let A=1;A<4;A++){let P=R[A],U=S[A];if(t.setFromPoints(U,_.points),P.isSeparated(t)||(o.copy(w).cross(U),t.setFromPoints(o,y.points),e.setFromPoints(o,_.points),t.isSeparated(e)))return!1}let M=_.satBounds,E=_.satAxes;for(let A=1;A<4;A++){let P=M[A],U=E[A];if(t.setFromPoints(U,y.points),P.isSeparated(t)||(o.crossVectors(w,U),t.setFromPoints(o,y.points),e.setFromPoints(o,_.points),t.isSeparated(e)))return!1}return b&&(T||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),b.start.set(0,0,0),b.end.set(0,0,0)),!0}function d(y,_,b,T,w,R,S,M,E,A,P){let U=S/(S-M);A.x=T+(w-T)*U,P.start.subVectors(_,y).multiplyScalar(U).add(y),U=S/(S-E),A.y=T+(R-T)*U,P.end.subVectors(b,y).multiplyScalar(U).add(y)}function g(y,_,b,T,w,R,S,M,E,A,P){if(w>0)d(y.c,y.a,y.b,T,_,b,E,S,M,A,P);else if(R>0)d(y.b,y.a,y.c,b,_,T,M,S,E,A,P);else if(M*E>0||S!=0)d(y.a,y.b,y.c,_,b,T,S,M,E,A,P);else if(M!=0)d(y.b,y.a,y.c,b,_,T,M,S,E,A,P);else if(E!=0)d(y.c,y.a,y.b,T,_,b,E,S,M,A,P);else return!0;return!1}function x(y,_,b,T){let w=_.degenerateSegment,R=y.plane.distanceToPoint(w.start),S=y.plane.distanceToPoint(w.end);return ii(R)?ii(S)?f(y,_,b,T):(b&&(b.start.copy(w.start),b.end.copy(w.start)),y.containsPoint(w.start)):ii(S)?(b&&(b.start.copy(w.end),b.end.copy(w.end)),y.containsPoint(w.end)):y.plane.intersectLine(w,n)!=null?(b&&(b.start.copy(n),b.end.copy(n)),y.containsPoint(n)):!1}function m(y,_,b){let T=_.a;return ii(y.plane.distanceToPoint(T))&&y.containsPoint(T)?(b&&(b.start.copy(T),b.end.copy(T)),!0):!1}function p(y,_,b){let T=y.degenerateSegment,w=_.a;return T.closestPointToPoint(w,!0,n),w.distanceToSquared(n)<Jm?(b&&(b.start.copy(w),b.end.copy(w)),!0):!1}function v(y,_,b,T){if(y.isDegenerateIntoSegment)if(_.isDegenerateIntoSegment){let w=y.degenerateSegment,R=_.degenerateSegment,S=s,M=r;w.delta(S),R.delta(M);let E=n.subVectors(R.start,w.start),A=S.x*M.y-S.y*M.x;if(ii(A))return!1;let P=(E.x*M.y-E.y*M.x)/A,U=-(S.x*E.y-S.y*E.x)/A;if(P<0||P>1||U<0||U>1)return!1;let N=w.start.z+S.z*P,z=R.start.z+M.z*U;return ii(N-z)?(b&&(b.start.copy(w.start).addScaledVector(S,P),b.end.copy(w.start).addScaledVector(S,P)),!0):!1}else return _.isDegenerateIntoPoint?p(y,_,b):x(_,y,b,T);else{if(y.isDegenerateIntoPoint)return _.isDegenerateIntoPoint?_.a.distanceToSquared(y.a)<Jm?(b&&(b.start.copy(y.a),b.end.copy(y.a)),!0):!1:_.isDegenerateIntoSegment?p(_,y,b):m(_,y,b);if(_.isDegenerateIntoPoint)return m(y,_,b);if(_.isDegenerateIntoSegment)return x(y,_,b,T)}}return function(_,b=null,T=!1){this.needsUpdate&&this.update(),_.isExtendedTriangle?_.needsUpdate&&_.update():(i.copy(_),i.update(),_=i);let w=v(this,_,b,T);if(w!==void 0)return w;let R=this.plane,S=_.plane,M=S.distanceToPoint(this.a),E=S.distanceToPoint(this.b),A=S.distanceToPoint(this.c);ii(M)&&(M=0),ii(E)&&(E=0),ii(A)&&(A=0);let P=M*E,U=M*A;if(P>0&&U>0)return!1;let N=R.distanceToPoint(_.a),z=R.distanceToPoint(_.b),W=R.distanceToPoint(_.c);ii(N)&&(N=0),ii(z)&&(z=0),ii(W)&&(W=0);let B=N*z,Y=N*W;if(B>0&&Y>0)return!1;s.copy(R.normal),r.copy(S.normal);let O=s.cross(r),q=0,Q=Math.abs(O.x),st=Math.abs(O.y);st>Q&&(Q=st,q=1),Math.abs(O.z)>Q&&(q=2);let ot=gb[q],X=this.a[ot],et=this.b[ot],_t=this.c[ot],Vt=_.a[ot],Tt=_.b[ot],te=_.c[ot];if(g(this,X,et,_t,P,U,M,E,A,u,a))return f(this,_,b,T);if(g(_,Vt,Tt,te,B,Y,N,z,W,h,c))return f(this,_,b,T);if(u.y<u.x){let xe=u.y;u.y=u.x,u.x=xe,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(h.y<h.x){let xe=h.y;h.y=h.x,h.x=xe,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return u.y<h.x||h.y<u.x?!1:(b&&(h.x>u.x?b.start.copy(c.start):b.start.copy(a.start),h.y<u.y?b.end.copy(c.end):b.end.copy(a.end)),!0)}})();fn.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();fn.prototype.distanceToTriangle=(function(){let i=new L,t=new L,e=["a","b","c"],n=new En,s=new En;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let u=1/0;for(let h=0;h<3;h++){let f,d=e[h],g=o[d];this.closestPointToPoint(g,i),f=g.distanceToSquared(i),f<u&&(u=f,a&&a.copy(i),c&&c.copy(g));let x=this[d];o.closestPointToPoint(x,i),f=x.distanceToSquared(i),f<u&&(u=f,a&&a.copy(x),c&&c.copy(i))}for(let h=0;h<3;h++){let f=e[h],d=e[(h+1)%3];n.set(this[f],this[d]);for(let g=0;g<3;g++){let x=e[g],m=e[(g+1)%3];s.set(o[x],o[m]),Pa(n,s,i,t);let p=i.distanceToSquared(t);p<u&&(u=p,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(u)}})();var He=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new L,this.max=new L,this.matrix=new $t,this.invMatrix=new $t,this.points=new Array(8).fill().map(()=>new L),this.satAxes=new Array(3).fill().map(()=>new L),this.satBounds=new Array(3).fill().map(()=>new On),this.alignedSatBounds=new Array(3).fill().map(()=>new On),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};He.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,s=this.points;for(let l=0;l<=1;l++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*l|2*u|4*h,d=s[f];d.x=l?n.x:e.x,d.y=u?n.y:e.y,d.z=h?n.z:e.z,d.applyMatrix4(t)}let r=this.satBounds,o=this.satAxes,a=s[0];for(let l=0;l<3;l++){let u=o[l],h=r[l],f=1<<l,d=s[f];u.subVectors(a,d),h.setFromPoints(u,s)}let c=this.alignedSatBounds;c[0].setFromPointsField(s,"x"),c[1].setFromPointsField(s,"y"),c[2].setFromPointsField(s,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();He.prototype.intersectsBox=(function(){let i=new On;return function(e){this.needsUpdate&&this.update();let n=e.min,s=e.max,r=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=s.x,a[0].isSeparated(i)||(i.min=n.y,i.max=s.y,a[1].isSeparated(i))||(i.min=n.z,i.max=s.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],u=r[c];if(i.setFromBox(l,e),u.isSeparated(i))return!1}return!0}})();He.prototype.intersectsTriangle=(function(){let i=new fn,t=new Array(3),e=new On,n=new On,s=new L;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let f=0;f<3;f++){let d=a[f],g=c[f];if(e.setFromPoints(g,t),d.isSeparated(e))return!1}let l=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let d=l[f],g=u[f];if(e.setFromPoints(g,h),d.isSeparated(e))return!1}for(let f=0;f<3;f++){let d=c[f];for(let g=0;g<4;g++){let x=u[g];if(s.crossVectors(d,x),e.setFromPoints(s,t),n.setFromPoints(s,h),e.isSeparated(n))return!1}}return!0}})();He.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();He.prototype.distanceToPoint=(function(){let i=new L;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();He.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new En),e=new Array(12).fill().map(()=>new En),n=new L,s=new L;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(s),this.closestPointToPoint(s,n),o.closestPointToPoint(n,s),c&&c.copy(n),l&&l.copy(s)),0;let u=a*a,h=o.min,f=o.max,d=this.points,g=1/0;for(let m=0;m<8;m++){let p=d[m];s.copy(p).clamp(h,f);let v=p.distanceToSquared(s);if(v<g&&(g=v,c&&c.copy(p),l&&l.copy(s),v<u))return Math.sqrt(v)}let x=0;for(let m=0;m<3;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){let y=(m+1)%3,_=(m+2)%3,b=p<<y|v<<_,T=1<<m|p<<y|v<<_,w=d[b],R=d[T];t[x].set(w,R);let M=i[m],E=i[y],A=i[_],P=e[x],U=P.start,N=P.end;U[M]=h[M],U[E]=p?h[E]:f[E],U[A]=v?h[A]:f[E],N[M]=f[M],N[E]=p?h[E]:f[E],N[A]=v?h[A]:f[E],x++}for(let m=0;m<=1;m++)for(let p=0;p<=1;p++)for(let v=0;v<=1;v++){s.x=m?f.x:h.x,s.y=p?f.y:h.y,s.z=v?f.z:h.z,this.closestPointToPoint(s,n);let y=s.distanceToSquared(n);if(y<g&&(g=y,c&&c.copy(n),l&&l.copy(s),y<u))return Math.sqrt(y)}for(let m=0;m<12;m++){let p=t[m];for(let v=0;v<12;v++){let y=e[v];Pa(p,y,n,s);let _=n.distanceToSquared(s);if(_<g&&(g=_,c&&c.copy(n),l&&l.copy(s),_<u))return Math.sqrt(_)}}return Math.sqrt(g)}})();var Ps=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Xf=class extends Ps{constructor(){super(()=>new fn)}},Cn=new Xf;var qf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},me=new qf;var Ds,xo,go=[],bu=new Ps(()=>new Se);function $m(i,t,e,n,s,r){Ds=bu.getPrimitive(),xo=bu.getPrimitive(),go.push(Ds,xo),me.setBuffer(i._roots[t]);let o=Yf(0,i.geometry,e,n,s,r);me.clearBuffer(),bu.releasePrimitive(Ds),bu.releasePrimitive(xo),go.pop(),go.pop();let a=go.length;return a>0&&(xo=go[a-1],Ds=go[a-2]),o}function Yf(i,t,e,n,s=null,r=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(ze(u,c)){let f=Je(i,l),d=en(u,c);return Ce(i,a,Ds),n(f,d,!1,o,r+i,Ds)}else{let M=function(A){let{uint16Array:P,uint32Array:U}=me,N=A*2;for(;!ze(N,P);)A=cn(A),N=A*2;return Je(A,U)},E=function(A){let{uint16Array:P,uint32Array:U}=me,N=A*2;for(;!ze(N,P);)A=ln(A,U),N=A*2;return Je(A,U)+en(N,P)},f=cn(i),d=ln(i,l),g=f,x=d,m,p,v,y;if(s&&(v=Ds,y=xo,Ce(g,a,v),Ce(x,a,y),m=s(v),p=s(y),p<m)){g=d,x=f;let A=m;m=p,p=A,v=y}v||(v=Ds,Ce(g,a,v));let _=ze(g*2,c),b=e(v,_,m,o+1,r+g),T;if(b===2){let A=M(g),U=E(g)-A;T=n(A,U,!0,o+1,r+g,v)}else T=b&&Yf(g,t,e,n,s,r,o+1);if(T)return!0;y=xo,Ce(x,a,y);let w=ze(x*2,c),R=e(y,w,p,o+1,r+x),S;if(R===2){let A=M(x),U=E(x)-A;S=n(A,U,!0,o+1,r+x,y)}else S=R&&Yf(x,t,e,n,s,r,o+1);return!!S}}var Da=new L,Jf=new L;function Km(i,t,e={},n=0,s=1/0){let r=n*n,o=s*s,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:u=>(Da.copy(t).clamp(u.min,u.max),Da.distanceToSquared(t)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(t,Da);let f=t.distanceToSquared(Da);return f<a&&(Jf.copy(Da),a=f,c=h),f<r}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(Jf):e.point=Jf.clone(),e.distance=l,e.faceIndex=c,e}var Su=parseInt("180")>=169,_b=parseInt("180")<=161,ar=new L,cr=new L,lr=new L,Tu=new At,wu=new At,Au=new At,Qm=new L,jm=new L,t0=new L,La=new L;function yb(i,t,e,n,s,r,o,a){let c;if(r===hn?c=i.intersectTriangle(n,e,t,!0,s):c=i.intersectTriangle(t,e,n,r!==Ve,s),c===null)return null;let l=i.origin.distanceTo(s);return l<o||l>a?null:{distance:l,point:s.clone()}}function vb(i,t,e,n,s,r,o,a,c,l,u){ar.fromBufferAttribute(t,r),cr.fromBufferAttribute(t,o),lr.fromBufferAttribute(t,a);let h=yb(i,ar,cr,lr,La,c,l,u);if(h){if(n){Tu.fromBufferAttribute(n,r),wu.fromBufferAttribute(n,o),Au.fromBufferAttribute(n,a),h.uv=new At;let d=un.getInterpolation(La,ar,cr,lr,Tu,wu,Au,h.uv);Su||(h.uv=d)}if(s){Tu.fromBufferAttribute(s,r),wu.fromBufferAttribute(s,o),Au.fromBufferAttribute(s,a),h.uv1=new At;let d=un.getInterpolation(La,ar,cr,lr,Tu,wu,Au,h.uv1);Su||(h.uv1=d),_b&&(h.uv2=h.uv1)}if(e){Qm.fromBufferAttribute(e,r),jm.fromBufferAttribute(e,o),t0.fromBufferAttribute(e,a),h.normal=new L;let d=un.getInterpolation(La,ar,cr,lr,Qm,jm,t0,h.normal);h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1),Su||(h.normal=d)}let f={a:r,b:o,c:a,normal:new L,materialIndex:0};if(un.getNormal(ar,cr,lr,f.normal),h.face=f,h.faceIndex=r,Su){let d=new L;un.getBarycoord(La,ar,cr,lr,d),h.barycoord=d}}return h}function _o(i,t,e,n,s,r,o){let a=n*3,c=a+0,l=a+1,u=a+2,h=i.index;i.index&&(c=h.getX(c),l=h.getX(l),u=h.getX(u));let{position:f,normal:d,uv:g,uv1:x}=i.attributes,m=vb(e,f,d,g,x,c,l,u,t,r,o);return m?(m.faceIndex=n,s&&s.push(m),m):null}function Re(i,t,e,n){let s=i.a,r=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),s.x=n.getX(a),s.y=n.getY(a),s.z=n.getZ(a),r.x=n.getX(c),r.y=n.getY(c),r.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}function e0(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++)_o(c,t,e,u,r,o,a)}function n0(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=_o(a,t,e,h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function i0(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=u,Re(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function s0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],v=a[x+14],y=1/0,_=1/0,b=1/0,T=-1/0,w=-1/0,R=-1/0;for(let S=3*p,M=3*(p+v);S<M;S++){let E=n[S],A=s.getX(E),P=s.getY(E),U=s.getZ(E);A<y&&(y=A),A>T&&(T=A),P<_&&(_=P),P>w&&(w=P),U<b&&(b=U),U>R&&(R=U)}return c[f+0]!==y||c[f+1]!==_||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==R?(c[f+0]=y,c[f+1]=_,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=R,!0):!1}else{let p=f+8,v=o[f+6],y=p+d,_=v+d,b=g,T=!1,w=!1;t?b||(T=t.has(y),w=t.has(_),b=!T&&!w):(T=!0,w=!0);let R=b||T,S=b||w,M=!1;R&&(M=h(p,d,b));let E=!1;S&&(E=h(v,d,b));let A=M||E;if(A)for(let P=0;P<3;P++){let U=p+P,N=v+P,z=c[U],W=c[U+3],B=c[N],Y=c[N+3];c[f+P]=z<B?z:B,c[f+P+3]=W>Y?W:Y}return A}}}function si(i,t,e,n,s){let r,o,a,c,l,u,h=1/e.direction.x,f=1/e.direction.y,d=1/e.direction.z,g=e.origin.x,x=e.origin.y,m=e.origin.z,p=t[i],v=t[i+3],y=t[i+1],_=t[i+3+1],b=t[i+2],T=t[i+3+2];return h>=0?(r=(p-g)*h,o=(v-g)*h):(r=(v-g)*h,o=(p-g)*h),f>=0?(a=(y-x)*f,c=(_-x)*f):(a=(_-x)*f,c=(y-x)*f),r>c||a>o||((a>r||isNaN(r))&&(r=a),(c<o||isNaN(o))&&(o=c),d>=0?(l=(b-m)*d,u=(T-m)*d):(l=(T-m)*d,u=(b-m)*d),r>u||l>o)?!1:((l>r||r!==r)&&(r=l),(u<o||o!==o)&&(o=u),r<=s&&o>=n)}function r0(i,t,e,n,s,r,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let u=n,h=n+s;u<h;u++){let f=l?l[u]:u;_o(c,t,e,f,r,o,a)}}function o0(i,t,e,n,s,r,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,u=null;for(let h=n,f=n+s;h<f;h++){let d;d=_o(a,t,e,c?c[h]:h,null,r,o),d&&d.distance<l&&(u=d,l=d.distance)}return u}function a0(i,t,e,n,s,r,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let u=i,h=t+i;u<h;u++){let f;if(f=e.resolveTriangleIndex(u),Re(o,f*3,c,l),o.needsUpdate=!0,n(o,f,s,r))return!0}return!1}function c0(i,t,e,n,s,r,o){me.setBuffer(i._roots[t]),$f(0,i,e,n,s,r,o),me.clearBuffer()}function $f(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(ze(u,c)){let f=Je(i,l),d=en(u,c);e0(t,e,n,f,d,s,r,o)}else{let f=cn(i);si(f,a,n,r,o)&&$f(f,t,e,n,s,r,o);let d=ln(i,l);si(d,a,n,r,o)&&$f(d,t,e,n,s,r,o)}}var Mb=["x","y","z"];function l0(i,t,e,n,s,r){me.setBuffer(i._roots[t]);let o=Kf(0,i,e,n,s,r);return me.clearBuffer(),o}function Kf(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=me,l=i*2;if(ze(l,a)){let h=Je(i,c),f=en(l,a);return n0(t,e,n,h,f,s,r)}else{let h=_u(i,c),f=Mb[h],g=n.direction[f]>=0,x,m;g?(x=cn(i),m=ln(i,c)):(x=ln(i,c),m=cn(i));let v=si(x,o,n,s,r)?Kf(x,t,e,n,s,r):null;if(v){let b=v.point[f];if(g?b<=o[m+h]:b>=o[m+h+3])return v}let _=si(m,o,n,s,r)?Kf(m,t,e,n,s,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Eu=new Se,yo=new fn,vo=new fn,Ua=new $t,u0=new He,Cu=new He;function h0(i,t,e,n){me.setBuffer(i._roots[t]);let s=Qf(0,i,e,n);return me.clearBuffer(),s}function Qf(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=me,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),u0.set(e.boundingBox.min,e.boundingBox.max,n),s=u0),ze(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,x=Je(i,a),m=en(c,o);if(Ua.copy(n).invert(),e.boundsTree)return Ce(i,r,Cu),Cu.matrix.copy(Ua),Cu.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Cu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x*3,_=(m+x)*3;y<_;y+=3)if(Re(vo,y,h,f),vo.needsUpdate=!0,v.intersectsTriangle(vo))return!0;return!1}});{let p=Bn(e);for(let v=x*3,y=(m+x)*3;v<y;v+=3){Re(yo,v,h,f),yo.a.applyMatrix4(Ua),yo.b.applyMatrix4(Ua),yo.c.applyMatrix4(Ua),yo.needsUpdate=!0;for(let _=0,b=p*3;_<b;_+=3)if(Re(vo,_,d,g),vo.needsUpdate=!0,yo.intersectsTriangle(vo))return!0}}}else{let u=i+8,h=a[i+6];return Ce(u,r,Eu),!!(s.intersectsBox(Eu)&&Qf(u,t,e,n,s)||(Ce(h,r,Eu),s.intersectsBox(Eu)&&Qf(h,t,e,n,s)))}}var Ru=new $t,jf=new He,Fa=new He,bb=new L,Sb=new L,Tb=new L,wb=new L;function f0(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),jf.set(t.boundingBox.min,t.boundingBox.max,e),jf.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=Cn.getPrimitive(),d=Cn.getPrimitive(),g=bb,x=Sb,m=null,p=null;s&&(m=Tb,p=wb);let v=1/0,y=null,_=null;return Ru.copy(e).invert(),Fa.matrix.copy(Ru),i.shapecast({boundsTraverseOrder:b=>jf.distanceToBox(b),intersectsBounds:(b,T,w)=>w<v&&w<o?(T&&(Fa.min.copy(b.min),Fa.max.copy(b.max),Fa.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:R=>Fa.distanceToBox(R),intersectsBounds:(R,S,M)=>M<v&&M<o,intersectsRange:(R,S)=>{for(let M=R,E=R+S;M<E;M++){Re(d,3*M,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let A=b,P=b+T;A<P;A++){Re(f,3*A,l,c),f.needsUpdate=!0;let U=f.distanceToTriangle(d,g,m);if(U<v&&(x.copy(g),p&&p.copy(m),v=U,y=A,_=M),U<r)return!0}}}});{let w=Bn(t);for(let R=0,S=w;R<S;R++){Re(d,3*R,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=b,E=b+T;M<E;M++){Re(f,3*M,l,c),f.needsUpdate=!0;let A=f.distanceToTriangle(d,g,m);if(A<v&&(x.copy(g),p&&p.copy(m),v=A,y=M,_=R),A<r)return!0}}}}}),Cn.releasePrimitive(f),Cn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Ru),x.applyMatrix4(Ru),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function d0(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,s=e.attributes.position,r,o,a,c,l=0,u=i._roots;for(let f=0,d=u.length;f<d;f++)r=u[f],o=new Uint32Array(r),a=new Uint16Array(r),c=new Float32Array(r),h(0,l),l+=r.byteLength;function h(f,d,g=!1){let x=f*2;if(a[x+15]===65535){let p=o[f+6],v=a[x+14],y=1/0,_=1/0,b=1/0,T=-1/0,w=-1/0,R=-1/0;for(let S=p,M=p+v;S<M;S++){let E=3*i.resolveTriangleIndex(S);for(let A=0;A<3;A++){let P=E+A;P=n?n[P]:P;let U=s.getX(P),N=s.getY(P),z=s.getZ(P);U<y&&(y=U),U>T&&(T=U),N<_&&(_=N),N>w&&(w=N),z<b&&(b=z),z>R&&(R=z)}}return c[f+0]!==y||c[f+1]!==_||c[f+2]!==b||c[f+3]!==T||c[f+4]!==w||c[f+5]!==R?(c[f+0]=y,c[f+1]=_,c[f+2]=b,c[f+3]=T,c[f+4]=w,c[f+5]=R,!0):!1}else{let p=f+8,v=o[f+6],y=p+d,_=v+d,b=g,T=!1,w=!1;t?b||(T=t.has(y),w=t.has(_),b=!T&&!w):(T=!0,w=!0);let R=b||T,S=b||w,M=!1;R&&(M=h(p,d,b));let E=!1;S&&(E=h(v,d,b));let A=M||E;if(A)for(let P=0;P<3;P++){let U=p+P,N=v+P,z=c[U],W=c[U+3],B=c[N],Y=c[N+3];c[f+P]=z<B?z:B,c[f+P+3]=W>Y?W:Y}return A}}}function p0(i,t,e,n,s,r,o){me.setBuffer(i._roots[t]),td(0,i,e,n,s,r,o),me.clearBuffer()}function td(i,t,e,n,s,r,o){let{float32Array:a,uint16Array:c,uint32Array:l}=me,u=i*2;if(ze(u,c)){let f=Je(i,l),d=en(u,c);r0(t,e,n,f,d,s,r,o)}else{let f=cn(i);si(f,a,n,r,o)&&td(f,t,e,n,s,r,o);let d=ln(i,l);si(d,a,n,r,o)&&td(d,t,e,n,s,r,o)}}var Ab=["x","y","z"];function m0(i,t,e,n,s,r){me.setBuffer(i._roots[t]);let o=ed(0,i,e,n,s,r);return me.clearBuffer(),o}function ed(i,t,e,n,s,r){let{float32Array:o,uint16Array:a,uint32Array:c}=me,l=i*2;if(ze(l,a)){let h=Je(i,c),f=en(l,a);return o0(t,e,n,h,f,s,r)}else{let h=_u(i,c),f=Ab[h],g=n.direction[f]>=0,x,m;g?(x=cn(i),m=ln(i,c)):(x=ln(i,c),m=cn(i));let v=si(x,o,n,s,r)?ed(x,t,e,n,s,r):null;if(v){let b=v.point[f];if(g?b<=o[m+h]:b>=o[m+h+3])return v}let _=si(m,o,n,s,r)?ed(m,t,e,n,s,r):null;return v&&_?v.distance<=_.distance?v:_:v||_||null}}var Iu=new Se,Mo=new fn,bo=new fn,Na=new $t,g0=new He,Pu=new He;function x0(i,t,e,n){me.setBuffer(i._roots[t]);let s=nd(0,i,e,n);return me.clearBuffer(),s}function nd(i,t,e,n,s=null){let{float32Array:r,uint16Array:o,uint32Array:a}=me,c=i*2;if(s===null&&(e.boundingBox||e.computeBoundingBox(),g0.set(e.boundingBox.min,e.boundingBox.max,n),s=g0),ze(c,o)){let u=t.geometry,h=u.index,f=u.attributes.position,d=e.index,g=e.attributes.position,x=Je(i,a),m=en(c,o);if(Na.copy(n).invert(),e.boundsTree)return Ce(i,r,Pu),Pu.matrix.copy(Na),Pu.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:v=>Pu.intersectsBox(v),intersectsTriangle:v=>{v.a.applyMatrix4(n),v.b.applyMatrix4(n),v.c.applyMatrix4(n),v.needsUpdate=!0;for(let y=x,_=m+x;y<_;y++)if(Re(bo,3*t.resolveTriangleIndex(y),h,f),bo.needsUpdate=!0,v.intersectsTriangle(bo))return!0;return!1}});{let p=Bn(e);for(let v=x,y=m+x;v<y;v++){let _=t.resolveTriangleIndex(v);Re(Mo,3*_,h,f),Mo.a.applyMatrix4(Na),Mo.b.applyMatrix4(Na),Mo.c.applyMatrix4(Na),Mo.needsUpdate=!0;for(let b=0,T=p*3;b<T;b+=3)if(Re(bo,b,d,g),bo.needsUpdate=!0,Mo.intersectsTriangle(bo))return!0}}}else{let u=i+8,h=a[i+6];return Ce(u,r,Iu),!!(s.intersectsBox(Iu)&&nd(u,t,e,n,s)||(Ce(h,r,Iu),s.intersectsBox(Iu)&&nd(h,t,e,n,s)))}}var Du=new $t,id=new He,Ba=new He,Eb=new L,Cb=new L,Rb=new L,Ib=new L;function _0(i,t,e,n={},s={},r=0,o=1/0){t.boundingBox||t.computeBoundingBox(),id.set(t.boundingBox.min,t.boundingBox.max,e),id.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,u=t.attributes.position,h=t.index,f=Cn.getPrimitive(),d=Cn.getPrimitive(),g=Eb,x=Cb,m=null,p=null;s&&(m=Rb,p=Ib);let v=1/0,y=null,_=null;return Du.copy(e).invert(),Ba.matrix.copy(Du),i.shapecast({boundsTraverseOrder:b=>id.distanceToBox(b),intersectsBounds:(b,T,w)=>w<v&&w<o?(T&&(Ba.min.copy(b.min),Ba.max.copy(b.max),Ba.needsUpdate=!0),!0):!1,intersectsRange:(b,T)=>{if(t.boundsTree){let w=t.boundsTree;return w.shapecast({boundsTraverseOrder:R=>Ba.distanceToBox(R),intersectsBounds:(R,S,M)=>M<v&&M<o,intersectsRange:(R,S)=>{for(let M=R,E=R+S;M<E;M++){let A=w.resolveTriangleIndex(M);Re(d,3*A,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let P=b,U=b+T;P<U;P++){let N=i.resolveTriangleIndex(P);Re(f,3*N,l,c),f.needsUpdate=!0;let z=f.distanceToTriangle(d,g,m);if(z<v&&(x.copy(g),p&&p.copy(m),v=z,y=P,_=M),z<r)return!0}}}})}else{let w=Bn(t);for(let R=0,S=w;R<S;R++){Re(d,3*R,h,u),d.a.applyMatrix4(e),d.b.applyMatrix4(e),d.c.applyMatrix4(e),d.needsUpdate=!0;for(let M=b,E=b+T;M<E;M++){let A=i.resolveTriangleIndex(M);Re(f,3*A,l,c),f.needsUpdate=!0;let P=f.distanceToTriangle(d,g,m);if(P<v&&(x.copy(g),p&&p.copy(m),v=P,y=M,_=R),P<r)return!0}}}}}),Cn.releasePrimitive(f),Cn.releasePrimitive(d),v===1/0?null:(n.point?n.point.copy(x):n.point=x.clone(),n.distance=v,n.faceIndex=y,s&&(s.point?s.point.copy(p):s.point=p.clone(),s.point.applyMatrix4(Du),x.applyMatrix4(Du),s.distance=x.sub(s.point).length(),s.faceIndex=_),n)}function y0(){return typeof SharedArrayBuffer<"u"}var Oa=new me.constructor,Lu=new me.constructor,Ls=new Ps(()=>new Se),So=new Se,To=new Se,sd=new Se,rd=new Se,od=!1;function v0(i,t,e,n){if(od)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");od=!0;let s=i._roots,r=t._roots,o,a=0,c=0,l=new $t().copy(e).invert();for(let u=0,h=s.length;u<h;u++){Oa.setBuffer(s[u]),c=0;let f=Ls.getPrimitive();Ce(0,Oa.float32Array,f),f.applyMatrix4(l);for(let d=0,g=r.length;d<g&&(Lu.setBuffer(r[d]),o=yi(0,0,e,l,n,a,c,0,0,f),Lu.clearBuffer(),c+=r[d].length,!o);d++);if(Ls.releasePrimitive(f),Oa.clearBuffer(),a+=s[u].length,o)break}return od=!1,o}function yi(i,t,e,n,s,r=0,o=0,a=0,c=0,l=null,u=!1){let h,f;u?(h=Lu,f=Oa):(h=Oa,f=Lu);let d=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,p=f.uint32Array,v=f.uint16Array,y=i*2,_=t*2,b=ze(y,x),T=ze(_,v),w=!1;if(T&&b)u?w=s(Je(t,p),en(t*2,v),Je(i,g),en(i*2,x),c,o+t,a,r+i):w=s(Je(i,g),en(i*2,x),Je(t,p),en(t*2,v),a,r+i,c,o+t);else if(T){let R=Ls.getPrimitive();Ce(t,m,R),R.applyMatrix4(e);let S=cn(i),M=ln(i,g);Ce(S,d,So),Ce(M,d,To);let E=R.intersectsBox(So),A=R.intersectsBox(To);w=E&&yi(t,S,n,e,s,o,r,c,a+1,R,!u)||A&&yi(t,M,n,e,s,o,r,c,a+1,R,!u),Ls.releasePrimitive(R)}else{let R=cn(t),S=ln(t,p);Ce(R,m,sd),Ce(S,m,rd);let M=l.intersectsBox(sd),E=l.intersectsBox(rd);if(M&&E)w=yi(i,R,e,n,s,r,o,a,c+1,l,u)||yi(i,S,e,n,s,r,o,a,c+1,l,u);else if(M)if(b)w=yi(i,R,e,n,s,r,o,a,c+1,l,u);else{let A=Ls.getPrimitive();A.copy(sd).applyMatrix4(e);let P=cn(i),U=ln(i,g);Ce(P,d,So),Ce(U,d,To);let N=A.intersectsBox(So),z=A.intersectsBox(To);w=N&&yi(R,P,n,e,s,o,r,c,a+1,A,!u)||z&&yi(R,U,n,e,s,o,r,c,a+1,A,!u),Ls.releasePrimitive(A)}else if(E)if(b)w=yi(i,S,e,n,s,r,o,a,c+1,l,u);else{let A=Ls.getPrimitive();A.copy(rd).applyMatrix4(e);let P=cn(i),U=ln(i,g);Ce(P,d,So),Ce(U,d,To);let N=A.intersectsBox(So),z=A.intersectsBox(To);w=N&&yi(S,P,n,e,s,o,r,c,a+1,A,!u)||z&&yi(S,U,n,e,s,o,r,c,a+1,A,!u),Ls.releasePrimitive(A)}}return w}var Uu=new He,M0=new Se,Pb={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},ur=class i{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,s=t._roots,r=t._indirectBuffer,o=n.getIndex(),a;return e.cloneBuffers?a={roots:s.map(c=>c.slice()),index:o?o.array.slice():null,indirectBuffer:r?r.slice():null}:a={roots:s,index:o?o.array:null,indirectBuffer:r},a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:s,roots:r,indirectBuffer:o}=t,a=new i(e,{...n,[mu]:!0});if(a._roots=r,a._indirectBuffer=o||null,n.setIndex){let c=e.getIndex();if(c===null){let l=new ye(t.index,1,!1);e.setIndex(l)}else c.array!==s&&(c.array.set(s),c.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(e=Object.assign({...Pb,[mu]:!1},e),e.useSharedArrayBuffer&&!y0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=t,this._roots=null,this._indirectBuffer=null,e[mu]||(Ym(this,e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new Se))),this.resolveTriangleIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n}refit(t=null){return(this.indirect?d0:s0)(this,t)}traverse(t,e=0){let n=this._roots[e],s=new Uint32Array(n),r=new Uint16Array(n);o(0);function o(a,c=0){let l=a*2,u=r[l+15]===65535;if(u){let h=s[a+6],f=r[l+14];t(c,u,new Float32Array(n,a*4,6),h,f)}else{let h=a+32/4,f=s[a+6],d=s[a+7];t(c,u,new Float32Array(n,a*4,6),d)||(o(h,c+1),o(f,c+1))}}}raycast(t,e=_n,n=0,s=1/0){let r=this._roots,o=this.geometry,a=[],c=e.isMaterial,l=Array.isArray(e),u=o.groups,h=c?e.side:e,f=this.indirect?p0:c0;for(let d=0,g=r.length;d<g;d++){let x=l?e[u[d].materialIndex].side:h,m=a.length;if(f(this,d,x,t,a,n,s),l){let p=u[d].materialIndex;for(let v=m,y=a.length;v<y;v++)a[v].face.materialIndex=p}}return a}raycastFirst(t,e=_n,n=0,s=1/0){let r=this._roots,o=this.geometry,a=e.isMaterial,c=Array.isArray(e),l=null,u=o.groups,h=a?e.side:e,f=this.indirect?m0:l0;for(let d=0,g=r.length;d<g;d++){let x=c?e[u[d].materialIndex].side:h,m=f(this,d,x,t,n,s);m!=null&&(l==null||m.distance<l.distance)&&(l=m,c&&(m.face.materialIndex=u[d].materialIndex))}return l}intersectsGeometry(t,e){let n=!1,s=this._roots,r=this.indirect?x0:h0;for(let o=0,a=s.length;o<a&&(n=r(this,o,t,e),!n);o++);return n}shapecast(t){let e=Cn.getPrimitive(),n=this.indirect?a0:i0,{boundsTraverseOrder:s,intersectsBounds:r,intersectsRange:o,intersectsTriangle:a}=t;if(o&&a){let h=o;o=(f,d,g,x,m)=>h(f,d,g,x,m)?!0:n(f,d,this,a,g,x,e)}else o||(a?o=(h,f,d,g)=>n(h,f,this,a,d,g,e):o=(h,f,d)=>d);let c=!1,l=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let d=u[h];if(c=$m(this,h,r,o,s,l),c)break;l+=d.byteLength}return Cn.releasePrimitive(e),c}bvhcast(t,e,n){let{intersectsRanges:s,intersectsTriangles:r}=n,o=Cn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Re(o,x*3,a,c)}:g=>{Re(o,g*3,a,c)},u=Cn.getPrimitive(),h=t.geometry.index,f=t.geometry.attributes.position,d=t.indirect?g=>{let x=t.resolveTriangleIndex(g);Re(u,x*3,h,f)}:g=>{Re(u,g*3,h,f)};if(r){let g=(x,m,p,v,y,_,b,T)=>{for(let w=p,R=p+v;w<R;w++){d(w),u.a.applyMatrix4(e),u.b.applyMatrix4(e),u.c.applyMatrix4(e),u.needsUpdate=!0;for(let S=x,M=x+m;S<M;S++)if(l(S),o.needsUpdate=!0,r(o,u,S,w,y,_,b,T))return!0}return!1};if(s){let x=s;s=function(m,p,v,y,_,b,T,w){return x(m,p,v,y,_,b,T,w)?!0:g(m,p,v,y,_,b,T,w)}}else s=g}return v0(this,t,e,s)}intersectsBox(t,e){return Uu.set(t.min,t.max,e),Uu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>Uu.intersectsBox(n),intersectsTriangle:n=>Uu.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},s={},r=0,o=1/0){return(this.indirect?_0:f0)(this,t,e,n,s,r,o)}closestPointToPoint(t,e={},n=0,s=1/0){return Km(this,t,e,n,s)}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{Ce(0,new Float32Array(n),M0),t.union(M0)}),t}};function ad(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var ZE=parseInt("180")>=166,Fu=new pi,b0=new L,S0=new $t,Db=oe.prototype.raycast,Lb=ca.prototype.raycast,T0=new L,dn=new oe,Nu=[];function Bu(i,t){this.isBatchedMesh?Ub.call(this,i,t):Fb.call(this,i,t)}function Ub(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,s=this._drawRanges||this._geometryInfo,r=this.matrixWorld;dn.material=this.material,dn.geometry=this.geometry;let o=dn.geometry.boundsTree,a=dn.geometry.drawRange;dn.geometry.boundingSphere===null&&(dn.geometry.boundingSphere=new Ln);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let u=n[c].geometryIndex;if(dn.geometry.boundsTree=e[u],this.getMatrixAt(c,dn.matrixWorld).premultiply(r),!dn.geometry.boundsTree){this.getBoundingBoxAt(u,dn.geometry.boundingBox),this.getBoundingSphereAt(u,dn.geometry.boundingSphere);let h=s[u];dn.geometry.setDrawRange(h.start,h.count)}dn.raycast(i,Nu);for(let h=0,f=Nu.length;h<f;h++){let d=Nu[h];d.object=this,d.batchId=c,t.push(d)}Nu.length=0}dn.geometry.boundsTree=o,dn.geometry.drawRange=a,dn.material=null,dn.geometry=null}else Lb.call(this,i,t)}function Fb(i,t){if(this.geometry.boundsTree){if(this.material===void 0)return;S0.copy(this.matrixWorld).invert(),Fu.copy(i.ray).applyMatrix4(S0),T0.setFromMatrixScale(this.matrixWorld),b0.copy(Fu.direction).multiply(T0);let e=b0.length(),n=i.near/e,s=i.far/e,r=this.geometry.boundsTree;if(i.firstHitOnly===!0){let o=ad(r.raycastFirst(Fu,this.material,n,s),this,i);o&&t.push(o)}else{let o=r.raycast(Fu,this.material,n,s);for(let a=0,c=o.length;a<c;a++){let l=ad(o[a],this,i);l&&t.push(l)}}}else Db.call(this,i,t)}var w0=`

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
`;var A0=`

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
`;var t2=`
	${w0}
	${A0}
`;var Bb=1144215376,Ob=2,Ou=new Float32Array(256);for(let i=0;i<256;i++){let t=i/255;Ou[i]=t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)}var hr=new Map,za=new Map,E0=new Map;function zb(i){let t=new DataView(i),e=t.getUint32(0,!0),n=t.getUint16(4,!0);if(e!==Bb||n!==Ob)throw new Error(`Unsupported mesh binary format: 0x${e.toString(16)} v${n}`);let s=t.getUint32(8,!0),r=t.getUint32(12,!0),o=t.getFloat32(16,!0),a=t.getFloat32(20,!0),c=t.getFloat32(24,!0),l=t.getFloat32(28,!0),u=t.getFloat32(32,!0),h=t.getFloat32(36,!0),f=l-o,d=u-a,g=h-c,x=44,m=s*3*2,p=s*3,v=s*3,y=x+m+p+v+1&-2,_=new Uint16Array(i,x,s*3),b=new Int8Array(i,x+m,s*3),T=new Uint8Array(i,x+m+p,s*3),w=new Uint16Array(i,y,r),R=new Float32Array(s*3),S=new Float32Array(s*3),M=new Float32Array(s*3),E=1/65535;for(let P=0;P<s*3;P+=3){R[P]=o+_[P]*E*f,R[P+1]=a+_[P+1]*E*d,R[P+2]=c+_[P+2]*E*g;let U=b[P],N=b[P+1],z=b[P+2],W=1/(Math.hypot(U,N,z)||1);S[P]=U*W,S[P+1]=N*W,S[P+2]=z*W,M[P]=Ou[T[P]],M[P+1]=Ou[T[P+1]],M[P+2]=Ou[T[P+2]]}let A=new Uint16Array(r);return A.set(w),{positions:R,normals:S,colors:M,indices:A,vertexCount:s,indexCount:r}}async function cd(i,t="meshes"){if(hr.has(i))return hr.get(i);if(za.has(i))return za.get(i);let e=(async()=>{let n=await fetch(`${t}/${i}.bin`,{cache:"force-cache"});if(!n.ok)throw new Error(`Failed to load ${i}.bin (${n.status})`);let s=await n.arrayBuffer(),r=zb(s);return hr.set(i,r),hr.size>3&&hr.delete(hr.keys().next().value),za.delete(i),r})().catch(n=>{throw za.delete(i),n});return za.set(i,e),e}function C0(i,t,e="meshes"){let n=i.filter(o=>o!==t&&!hr.has(o)),s=typeof requestIdleCallback=="function"?o=>requestIdleCallback(o,{timeout:1800}):o=>setTimeout(o,320);function r(){let o=n.shift();o&&cd(o,e).catch(()=>{}).finally(()=>{n.length&&s(r)})}n.length&&s(r)}function R0(i){for(let t of i){if(E0.has(t))continue;let e=new Image;e.decoding="async",e.src=t,typeof e.decode=="function"&&e.decode().catch(()=>{}),E0.set(t,e)}}var kb=Ge.clamp,I0=Ge.smoothstep,zu=[{id:"pig",name:"\u5C0F\u732A",mudName:"\u6E29\u6CC9\u7EA2\u6CE5",mudLight:"#915030",mudDark:"#472213",mudSplash:"#a6754f",mudPuddle:"rgba(154,100,60,.57)",mudRough:.56},{id:"rabbit",name:"\u5782\u9732\u5154",mudName:"\u8349\u6728\u6DF1\u6CE5",mudLight:"#7b4528",mudDark:"#361b0e",mudSplash:"#8f603e",mudPuddle:"rgba(130,82,48,.58)",mudRough:.55},{id:"bear",name:"\u6817\u5B50\u718A",mudName:"\u5976\u767D\u706B\u5C71\u6CE5",mudLight:"#f7f1e3",mudDark:"#c9c1b0",mudSplash:"#ece5d5",mudPuddle:"rgba(232,224,206,.62)",mudRough:.68},{id:"capybara",name:"\u6C34\u8C5A\u541B",mudName:"\u8377\u5858\u6DE4\u6CE5",mudLight:"#495b4c",mudDark:"#202c24",mudSplash:"#455949",mudPuddle:"rgba(56,74,60,.62)",mudRough:.46}];zu.push({id:"dumpling",name:"\u829D\u9EBB\u56E2",mudName:"\u9ED1\u7CD6\u6CE5",mudLight:"#a58876",mudDark:"#4d393a",mudSplash:"#8e7567",mudPuddle:"rgba(126,90,77,.52)",mudRough:.66},{id:"ginger",name:"\u59DC\u7CD6\u4ED4",mudName:"\u9EC4\u59DC\u6CE5",mudLight:"#c99a5b",mudDark:"#865b37",mudSplash:"#bf935f",mudPuddle:"rgba(166,121,67,.55)",mudRough:.62},{id:"panda",name:"\u73AF\u5C3E\u5C0F\u718A\u732B",mudName:"\u6797\u95F4\u677E\u6CE5",mudLight:"#ad9572",mudDark:"#5e6048",mudSplash:"#8f8767",mudPuddle:"rgba(115,111,76,.54)",mudRough:.63},{id:"lamb",name:"\u5976\u6CE1\u7F8A",mudName:"\u8349\u7538\u6E7F\u6CE5",mudLight:"#b6a079",mudDark:"#726844",mudSplash:"#998c65",mudPuddle:"rgba(128,119,80,.55)",mudRough:.64});var wo=Object.fromEntries(zu.map(i=>[i.id,i])),D0=["\u8138\u86CB","\u8033\u6735","\u809A\u809A","\u80CC\u80CC","\u5C41\u5C41"];function Vb(i){return .5+.5*Math.sin(i)}function L0(i,t,e,n,s="pig"){let r=Math.abs(i),o=n+({dumpling:1.9,ginger:3.3,panda:4.1,lamb:5.2}[s]||0),c=.52+(.4*Math.sin(i*5.6+e*4.2+o+1.6*Math.sin(t*4))+.32*Math.sin(t*8.8-e*3.5+i*1.9+o*.4)+.22*Math.cos(i*10.4-e*4.8+t*2.2)+.12*Math.sin(e*16+t*9-i*4.7))+.11*Vb(e*3+i*6),l=s==="rabbit"?.3:s==="capybara"?.41:.365,u=s==="capybara"?.43:s==="rabbit"?.33:.29,h=s==="capybara"?.72:.8;if(e>h){let f=Math.exp(-((r-l)**2/.032+(t-u)**2/.026)),d=1-I0(Math.hypot(i/.44,(t-(s==="capybara"?.18:.02))/.32),.65,1.55);c-=(f*1.18+d*1.25)*I0(e,h,h+.42)}return t>.72&&e>.42&&(c-=.24),c+=.075*Math.sin(i*23+2.2*Math.sin(t*13+e*9))+.053*Math.cos(t*21-e*12+i*5),kb((c-.12)*1.48,0,1)}function Gb(i,t,e,n){return i==="rabbit"&&e>.76&&Math.abs(t)>.12||i==="bear"&&e>.66&&Math.abs(t)>.3&&n>.25||i==="capybara"&&e>.54&&Math.abs(t)>.28&&n>.05&&n<.48||["pig","dumpling","ginger","panda"].includes(i)&&e>.6&&Math.abs(t)>.28&&n>.16||i==="lamb"&&Math.abs(t)>.47&&e>.27&&n>.27?1:n>(i==="capybara"?.56:i==="rabbit"?.54:.66)&&e>-.26?0:n<(i==="capybara"?-.58:-.52)?4:e<-.24?2:3}function P0(i,t,e){let n=new pi(t,e),s=i.raycastFirst(n,_n,0,6);return s?s.point:null}function Hb(i,t){let e=wo[i]||wo.pig,n=new _e,s=new Ue,r=t.vertexCount;s.setAttribute("position",new ae(t.positions.slice(),3)),s.setAttribute("normal",new ae(t.normals.slice(),3)),s.setAttribute("color",new ae(t.colors.slice(),3)),s.setIndex(new ye(t.indices.slice(),1)),s.boundsTree=new ur(s);let o=s.attributes.position,a=s.attributes.normal,c=new Float32Array(r),l=new Float32Array(r),u=new Float32Array(r),h=new Float32Array(r),f=new Uint8Array(r),d=new L,g=new L,x=new L,m=s.index.array;for(let B=0;B<m.length;B+=3){let Y=m[B],O=m[B+1],q=m[B+2];d.fromBufferAttribute(o,Y),g.fromBufferAttribute(o,O).sub(d),x.fromBufferAttribute(o,q).sub(d);let Q=g.cross(x).length()/6;h[Y]+=Q,h[O]+=Q,h[q]+=Q}let p=Array.from({length:5},()=>new L),v=new Float32Array(5);for(let B=0;B<r;B++){let Y=o.getX(B),O=o.getY(B),q=o.getZ(B),Q=Gb(i,Y,O,q);f[B]=Q;let st=h[B];v[Q]+=st,p[Q].x+=Y*st,p[Q].y+=O*st,p[Q].z+=q*st}for(let B=0;B<5;B++)v[B]>0&&p[B].divideScalar(v[B]);s.setAttribute("wetness",new ye(l,1).setUsage(er)),s.setAttribute("grime",new ye(c,1).setUsage(er)),s.setAttribute("lather",new ye(u,1).setUsage(er));let y={impact:{value:new L(9,9,9)},press:{value:0},pressDepth:{value:.068},pressFalloff:{value:15},earFlex:{value:0},sniff:{value:0},mudLight:{value:new jt(e.mudLight)},mudDark:{value:new jt(e.mudDark)},mudRough:{value:e.mudRough},scanPulse:{value:0},scanTime:{value:0},cleanFlash:{value:0}},_=new ce({vertexColors:!0,roughness:.42,metalness:0});_.onBeforeCompile=B=>{Object.assign(B.uniforms,y),B.vertexShader=`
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
    
`+B.vertexShader,B.vertexShader=B.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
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
      float foamLift = lather * (.038 + .018 * foamBump);
      // \u51B2\u51FB\u51F9\u9677 + \u5916\u5708 Q \u5F39\u6CE2\u6D6A\u9686\u8D77\uFF08\u9AD8\u538B\u6C34\u67F1\u4E0B\u538B\u66F4\u6DF1\u3001\u56DE\u5F39\u66F4\u5F39\uFF09
      float dent = -press * pressDepth * exp(-dist2 * pressFalloff);
      float ring = press * (pressDepth * .24) * exp(-pow(sqrt(dist2) - .30, 2.) * 88.);
      transformed += normal * (.025 * grime + foamLift + dent + ring);
    `),B.fragmentShader=`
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
    
`+B.fragmentShader,B.fragmentShader=B.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      // 1. \u4E13\u5C5E\u9AD8\u5BF9\u6BD4\u5EA6\u6CE5\u6E0D\u6E32\u67D3\uFF08\u6E29\u6CC9\u7EA2\u6CE5 / \u5976\u767D\u706B\u5C71\u6CE5 / \u8377\u5858\u6DE4\u6CE5\uFF09
      float swirl = sin(basePos.x * 18. + 3. * sin(basePos.z * 8.5) + basePos.y * 9.) * .5 + .5;
      float grain = sin(basePos.x * 116. + basePos.z * 61.) * sin(basePos.y * 93. - basePos.z * 53.);
      float mudEdge = smoothstep(.032, .20, mud + .024 * grain);
      vec3 clay = mix(mudLight, mudDark, clamp(mud * .80 + .20 * swirl, 0., 1.)) * (1. + .035 * grain);
      vec3 wetSkin = diffuseColor.rgb * (1. - .055 * damp);
      diffuseColor.rgb = mix(wetSkin, clay, mudEdge);

      // 2. \u7ACB\u4F53\u73E0\u5149\u6CE1\u6CAB\u5C42\uFF08\u6E05\u6670\u5706\u6CE1\u7EC6\u80DE\u660E\u6697\u7EB9\u7406 + \u7C89\u9752\u91D1\u73CD\u73E0\u8679\u5F69\u5149\u6CFD\uFF09
      if (foam > .01) {
        float cellA = sin(basePos.x * 36. + sin(basePos.y * 30.)) * cos(basePos.z * 34. + basePos.y * 26.);
        float cellB = cos(basePos.x * 74. - basePos.z * 68.) * sin(basePos.y * 66. + basePos.x * 48.);
        float bubbles = smoothstep(-.55, .70, cellA * .62 + cellB * .38);
        float pearlPhase = basePos.x * 6.5 + basePos.y * 7.8 + basePos.z * 5.8;
        vec3 pearlTint = vec3(.98, .98, 1.0) + .12 * vec3(
          sin(pearlPhase),
          sin(pearlPhase + 2.094),
          sin(pearlPhase + 4.188)
        );
        // \u6CE1\u7F1D\u95F4\u6DE1\u9752\u7070\u67D4\u548C\u6697\u5F71\uFF0C\u8BA9\u6BCF\u9897\u5C0F\u6C14\u6CE1\u7ACB\u4F53\u9F13\u611F\u7ACB\u73B0
        vec3 foamShadow = vec3(.72, .86, .91);
        vec3 foamColor = mix(foamShadow, pearlTint, .38 + .62 * bubbles);
        float foamMask = smoothstep(.04, .32, foam + .07 * cellA);
        diffuseColor.rgb = mix(diffuseColor.rgb, foamColor, foamMask * .93);
      }

      // 3. \u90E8\u4F4D\u6D17\u51C0/\u6536\u5C3E\u6E29\u6DA6\u95EA\u5149
      diffuseColor.rgb += vec3(.22, .18, .08) * cleanFlash;
    `),B.fragmentShader=B.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
      // PowerWash \u98CE\u683C\u201C\u627E\u6B8B\u6CE5\u201D\u5168\u6A21\u578B\u91D1\u5149\u8109\u51B2\u9AD8\u4EAE\uFF1A\u6240\u6709\u6B8B\u6CE5\u77AC\u95F4\u91D1\u5149\u95EA\u70C1\u65E0\u6240\u9041\u5F62
      if (scanPulse > .005) {
        float sweep = exp(-pow((basePos.y - (-1.05 + fract(scanTime * .95) * 2.85)) * 4.2, 2.));
        float dirtMask = smoothstep(.025, .14, mud);
        float blink = .62 + .38 * sin(scanTime * 13.5);
        vec3 goldGlow = vec3(1.18, .78, .12) * dirtMask * scanPulse * (.85 + .65 * blink);
        vec3 scanBand = vec3(.95, .86, .42) * sweep * scanPulse * (.22 + .55 * dirtMask);
        totalEmissiveRadiance += goldGlow + scanBand;
      }
      // \u6CE1\u6CAB\u73E0\u5149\u5FAE\u5F31\u81EA\u53D1\u5149\u63D0\u4EAE\uFF0C\u786E\u4FDD\u5728\u6697\u9762\u4E5F\u5976\u767D\u84EC\u677E
      if (foam > .05) {
        totalEmissiveRadiance += vec3(.07, .09, .10) * smoothstep(.05, .6, foam);
      }
    `),B.fragmentShader=B.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      float baseRough = mix(mix(.47, .22, damp), mudRough, smoothstep(.05, .58, mud));
      roughnessFactor = mix(baseRough, .16, smoothstep(.08, .5, foam));
    `)};let b=new oe(s,_);b.raycast=Bu,b.castShadow=!1,b.receiveShadow=!0,n.add(b);let T=(B,Y)=>{let O=P0(s.boundsTree,new L(B,Y,2.2),new L(0,0,-1));return O?O.z:1},w=(B,Y)=>{let O=P0(s.boundsTree,new L(B,2.6,Y),new L(0,-1,0));return O?O.y:.78},R=new ce({color:3481886,roughness:.2}),S=new Ze({color:16775920}),M=new ce({color:12744308,roughness:.58}),E=new ce({color:6045234,roughness:.45}),A=new Nn(1,20,16),P=[];function U(B,Y,O,q,Q,st,it,ot){let X=new oe(A,Y);return X.position.set(O,q,Q),X.scale.set(st,it,ot),B.add(X),X}function N(B,Y,O,q=.011){let Q=new ni(B.map(([it,ot])=>new L(it,ot,T(it,ot)+q))),st=new oe(new xi(Q,14,Y,7,!1),O);return n.add(st),st}if(i==="rabbit"){let B=new ce({color:"#e2888d",roughness:.34}),Y=new ce({color:"#a86a6c",roughness:.42});for(let Q of[-1,1]){let st=Q*.295,it=.315,ot=T(st,it),X=new _e;X.position.set(st,it,ot+.012),X.rotation.y=Q*.44,n.add(X),P.push(X),U(X,R,0,0,0,.079,.096,.045),U(X,S,-.02,.032,.039,.022,.023,.01),U(X,S,.021,-.024,.038,.011,.011,.008),N([[Q*.24,.455],[Q*.295,.482],[Q*.345,.468]],.011,Y,.01);for(let[et,_t]of[[.43,.14],[.475,.155],[.455,.11]])U(n,M,Q*et,_t,T(Q*et,_t)+.006,.01,.009,.008)}let O=T(0,.175),q=U(n,B,0,.175,O+.014,.068,.048,.038);q.rotation.x=.18,N([[0,.145],[0,.095],[0,.062]],.01,Y,.011);for(let Q of[-1,1])N([[0,.062],[Q*.056,.04],[Q*.118,.068]],.01,Y,.011)}else if(i==="capybara"){let B=new ce({color:"#61412d",roughness:.46}),Y=new ce({color:"#4c3021",roughness:.42});for(let O of[-1,1]){let q=O*.392,Q=.422,st=T(q,Q),it=new _e;it.position.set(q,Q,st+.004),it.rotation.y=O*.56,n.add(it),P.push(it),U(it,R,0,-.006,0,.07,.048,.036),U(it,S,-.015,.01,.032,.015,.013,.008);let ot=U(it,B,0,.032,.008,.078,.021,.034);ot.rotation.z=-O*.08}N([[0,.2],[0,.11],[0,.03]],.011,Y,.011);for(let O of[-1,1])N([[0,.03],[O*.078,.006],[O*.155,.042]],.011,Y,.011)}else{let B=["bear","panda","lamb"].includes(i);for(let Y of[-1,1]){let O=Y*(i==="lamb"?.275:i==="ginger"?.3:.365),q=B?.349:.287,Q=T(O,q),st=new _e;st.position.set(O,q,Q+.012),st.rotation.y=Y*.49,n.add(st),P.push(st),U(st,R,0,0,0,.074,.094,.043),U(st,S,-.017,.032,.037,.019,.021,.009),N([[Y*.32,B?.475:.45],[Y*.37,B?.494:.468],[Y*.414,B?.478:.452]],.015,B?E:M);for(let[it,ot]of[[.46,.079],[.517,.088],[.49,.045]])U(n,M,Y*it,ot,T(Y*it,ot)+.006,.012,.01,.01)}if(B){let Y=new ce({color:"#49312a",roughness:.34}),O=T(0,.175);U(n,Y,0,.17,O+.014,.149,.096,.067),N([[0,.128],[0,.069],[0,.012]],.012,Y);for(let q of[-1,1])N([[0,.012],[q*.072,-.012],[q*.138,.013]],.012,Y)}else N([[-.138,-.179],[-.069,-.209],[.01,-.219],[.083,-.204],[.142,-.174]],.017,M)}let z=i==="pig"?.62:i==="rabbit"?.5:i==="bear"?.58:.52,W=w(0,z);return{group:n,g:s,p:o,n:a,skin:b,dirt:c,wetness:l,lather:u,weights:h,partIds:f,partCenters:p,hit:y.impact,force:y.press,pressDepth:y.pressDepth,pressFalloff:y.pressFalloff,earFlex:y.earFlex,sniff:y.sniff,scanPulse:y.scanPulse,scanTime:y.scanTime,cleanFlash:y.cleanFlash,eyes:P,species:i,config:e,crownZ:z,topSurfaceY:W}}async function U0(i="pig",t="meshes"){let e=await cd(i,t);return Hb(i,e)}function N0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ue,l=0;for(let u=0;u<i.length;++u){let h=i[u],f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,u),l+=d}}if(e){let u=0,h=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(h)}for(let u in r){let h=F0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<h;++f){let d=[];for(let x=0;x<o[u].length;++x)d.push(o[u][x][f]);let g=F0(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function F0(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let o=new t(r),a=new ye(o,e,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let h=c/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){let x=u.getComponent(f,g);a.setComponent(f+h,g,x)}}else o.set(u.array,c);c+=u.count*e}return s!==void 0&&(a.gpuType=s),a}function fr(i,{castShadow:t=!1,receiveShadow:e=!1}={}){i.updateWorldMatrix(!0,!0);let n=i.matrixWorld.clone().invert(),s=new Map;i.traverse(r=>{if(!r.isMesh)return;let o=r.material;s.has(o)||s.set(o,[]),s.get(o).push(r)});for(let[r,o]of s){if(o.length<2)continue;let a=o.map(u=>{let h=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let f of Object.keys(h.attributes))f!=="position"&&f!=="normal"&&f!=="uv"&&h.deleteAttribute(f);return h.attributes.uv||h.setAttribute("uv",new ye(new Float32Array(h.attributes.position.count*2),2)),h.applyMatrix4(new $t().multiplyMatrices(n,u.matrixWorld)),h}),c=N0(a,!1);for(let u of a)u.dispose();if(!c)continue;let l=new oe(c,r);l.castShadow=t,l.receiveShadow=e;for(let u of o)u.removeFromParent();i.add(l)}}function B0(){let i=document.createElement("canvas");i.width=2048,i.height=768;let t=i.getContext("2d"),e=i.width,n=i.height,s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#6fc8cf"),s.addColorStop(.48,"#c8e6cc"),s.addColorStop(.79,"#ffe9bd"),s.addColorStop(1,"#f1cd9c"),t.fillStyle=s,t.fillRect(0,0,e,n);let r=781;function o(){return r=r*16807%2147483647,r/2147483647}function a(x,m,p,v){t.fillStyle=v,t.beginPath(),t.arc(x,m,p,0,Math.PI*2),t.fill()}let c=t.createRadialGradient(1118,365,19,1118,365,99);c.addColorStop(0,"#ffe5a7"),c.addColorStop(1,"#ffe6ad00"),a(1118,365,99,c);let l=t.createLinearGradient(1118,324,1118,407);l.addColorStop(0,"#ffefbd"),l.addColorStop(1,"#ffd18e"),a(1118,365,38,l);function u(x,m,p){t.save(),t.translate(x,m),t.scale(p,p);let v=t.createLinearGradient(0,-35,0,12);v.addColorStop(0,"#fffcdf"),v.addColorStop(1,"#eee6c7"),t.fillStyle=v,t.beginPath(),t.moveTo(-89,8),t.bezierCurveTo(-90,-4,-68,-11,-60,-8),t.bezierCurveTo(-56,-28,-36,-34,-23,-28),t.bezierCurveTo(-14,-56,31,-50,39,-24),t.bezierCurveTo(55,-28,75,-19,78,-5),t.bezierCurveTo(96,-7,113,0,111,7),t.bezierCurveTo(85,13,-66,16,-89,8),t.fill(),t.restore()}for(let[x,m,p]of[[280,318,.75],[570,213,.59],[923,343,.36],[1233,209,.62],[1440,351,.85],[1732,255,.56],[981,158,.38]])u(x,m,p);let h=(x,m)=>m+17*Math.sin(x*.0074)+11*Math.sin(x*.023+1.7)+5*Math.cos(x*.051);function f(x,m,p){t.beginPath(),t.moveTo(0,n);for(let v=0;v<=e;v+=3)t.lineTo(v,x+p(v));t.lineTo(e,n),t.fillStyle=m,t.fill()}f(482,"#a9c5a8",x=>h(x,0)-66*Math.exp(-((x-890)**2)/12500)-20*Math.sin(x*.013)),f(520,"#91b7a0",x=>h(x+350,0)-62*Math.exp(-((x-1300)**2)/14e3)),f(566,"#6d9f86",x=>h(x*.8+80,0)-27*Math.cos(x*.013));function d(x,m,p,v){t.fillStyle=v,t.beginPath(),t.moveTo(x,m-p);for(let y of[.43,.66,.87,1])t.lineTo(x+p*y*.25,m-p+p*y),t.lineTo(x+p*y*.12,m-p+p*y*.96);t.lineTo(x,m);for(let y of[1,.87,.66,.43])t.lineTo(x-p*y*.24,m-p+p*y),t.lineTo(x-p*y*.11,m-p+p*y*.72);t.closePath(),t.fill()}for(let x=0;x<238;x++){let m=o()*e;d(m,565+h(m*.8+80,0)-27*Math.cos(m*.013)+6,8+o()*20,"#6d9f86")}f(659,"#82bba1",x=>8*Math.sin(x*.008)+3*Math.sin(x*.041)),t.strokeStyle="#638881",t.lineCap="round",t.lineWidth=2;for(let[x,m,p]of[[1030,364,1],[1046,352,.75],[790,368,.76]])t.beginPath(),t.moveTo(x-5*p,m-2*p),t.quadraticCurveTo(x-2*p,m-3*p,x,m+p),t.quadraticCurveTo(x+3*p,m-3*p,x+7*p,m-2*p),t.stroke();let g=new Zn(i);return g.colorSpace=Be,g}function O0(i){let t=(O,q=.56)=>new ce({color:O,roughness:q}),e=(O,q,Q)=>new L(O,q,Q),n=new Nn(1,20,16);function s(O,q,Q,st){let it=new oe(n,q);return it.position.set(...Q),it.scale.set(...st),O.add(it),it}function r(O,q,Q,st){let it=new ni(q.map(X=>e(...X))),ot=new oe(new xi(it,24,Q,8,!1),st);return O.add(ot),ot}let o={value:0},a=new ce({color:16777215,roughness:.32,metalness:.015});a.onBeforeCompile=O=>{O.uniforms.bathTime=o,O.vertexShader=`varying vec2 poolPoint;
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
   `)};let c=new oe(new Jn(100,65),a);c.rotation.x=-Math.PI/2,c.position.set(0,-.06,4),c.receiveShadow=!0,i.add(c);let l=new _e,u=t("#fbd565",.35),h=t("#e79149",.38),f=t("#473429"),d=t("#fff6c9");s(l,u,[0,.1,0],[.24,.14,.34]),s(l,u,[0,.3,.17],[.184,.17,.174]),s(l,h,[0,.263,.317],[.101,.048,.102]);for(let O of[-1,1]){s(l,f,[O*.103,.318,.304],[.022,.027,.018]),s(l,d,[O*.103-.005,.327,.319],[.006,.007,.005]);let q=s(l,u,[O*.194,.14,-.038],[.064,.091,.178]);q.rotation.x=-.28}let g=s(l,u,[0,.172,-.23],[.11,.101,.184]);g.rotation.x=.42,i.add(l);let x=new Ze({color:"#c8efcf",transparent:!0,opacity:.56,depthWrite:!1}),m=[];for(let O=0;O<2;O++){let q=new oe(new Di(.39+O*.11,.007,5,70),x);q.rotation.x=Math.PI/2,q.scale.y=.76,i.add(q),m.push(q)}let p=[t("#5c9670"),t("#72ac79"),t("#8dbb80"),t("#477e61")],v=t("#966d49"),y=new _e;i.add(y),r(y,[[-.9,.1,-.1],[-.48,.27,-.05],[-.07,.43,0],[.51,.64,-.12],[.96,.7,-.2]],.045,v);for(let O=0;O<10;O++){let q=-.74+O*.185,Q=.2+O*.05,st=O%2?1:-1;r(y,[[q,Q,0],[q+.1,Q+.08,-.02],[q+.18,Q+.12+.1*st,-.05]],.014,v);for(let it=0;it<3;it++){let ot=s(y,p[(O+it)%4],[q+.06+it*.075,Q+.04+it*.032+.09*st,-.03-it*.01],[.12,.055,.115]);ot.rotation.z=.36*st+it*.11}}let _=[],b=t("#f0a29b"),T=t("#fff0d9"),w=t("#f6c45c"),R=t("#f2b4aa");function S(O,q,Q,st,it,ot){let X=new _e;O.add(X),X.position.set(q,Q,st),X.scale.setScalar(it);for(let et=0;et<5;et++){let _t=et*Math.PI*2/5,Vt=s(X,ot,[.081*Math.sin(_t),.018,.081*Math.cos(_t)],[.058,.028,.074]);Vt.rotation.y=_t,Vt.rotation.x=.14*Math.cos(_t),Vt.rotation.z=-.14*Math.sin(_t)}return s(X,w,[0,.041,0],[.046,.028,.046]),X}for(let O of[2,5,7,9]){let q=-.67+O*.185,Q=S(y,q,.33+O*.046,-.015,.83,R);Q.rotation.x=.88,Q.rotation.z=O*.6}for(let O=0;O<4;O++){let q=[-1.86,1.33,2.29,-.87][O],Q=[1.73,2.64,1.92,3.98][O],st=S(i,q,-.048,Q,.78+O*.059,O%2?b:T);_.push([st,q,Q])}let M=new _e;i.add(M);for(let O=0;O<8;O++){let q=O*2.4,Q=s(M,t(O%3?"#d8e9d1":"#bce0d3",.23),[.18*Math.sin(q),.018+.034*(O%3),.09*Math.cos(q)],[.045+O%3*.025,.047+O%3*.023,.049+O%3*.024]);Q.castShadow=!1}M.position.set(1.31,-.045,-.75);let E=document.createElement("canvas");E.width=E.height=96;let A=E.getContext("2d"),P=A.createRadialGradient(48,48,0,48,48,47);P.addColorStop(0,"rgba(255,250,223,.64)"),P.addColorStop(.46,"rgba(255,251,235,.32)"),P.addColorStop(1,"rgba(255,255,242,0)"),A.fillStyle=P,A.fillRect(0,0,96,96);let U=new Zn(E);U.colorSpace=Be;let N=[];for(let O=0;O<7;O++){let q=new ws({map:U,transparent:!0,depthWrite:!1,opacity:.14}),Q=new Js(q);i.add(Q),N.push(Q)}for(let O=0;O<10;O++){let q=O*2.39996,Q=.4+O%7*.94,st=Math.sin(q)*(1.55+O%4*.67);if(Math.hypot(st,Q)<1.7)continue;let it=s(i,O%3?b:T,[st,-.048,Q],[.046,.009,.078]);it.rotation.y=q,_.push([it,st,Q])}let z=new _e;i.add(z);let W=t("#97a091"),B=t("#83a775");for(let O=0;O<6;O++){let q=(O<3?-1:1)*(2.69+O%3*.32);s(z,W,[q,.076,-1.36+O%3*.19],[.35+O%2*.16,.17+O%3*.07,.29]),s(z,B,[q-.02,.163+O%3*.056,-1.4+O%3*.19],[.27,.1,.21])}for(let O of[l,y,z,M,..._.map(q=>q[0]).filter(q=>q.isGroup)])fr(O);for(let O of[l,..._.map(q=>q[0])])O.userData.sprayMover=!0;let Y=0;return{layout(O){Y=Ge.smoothstep(1.4-O,0,.8),y.position.set(-2.65+Y*.94,2.54+Y*.36,-1.72),y.scale.setScalar(1.15)},tick(O){o.value=O,N.forEach((st,it)=>{let ot=(O*.105+it*.19)%1,X=it%2?1:-1;st.position.set(X*(1.18+it%3*.37)+.13*Math.sin(O*.46+it),ot*.82+.03,-.74+it%3*.22),st.scale.set(.34+.45*ot,.14+.6*ot,1),st.material.opacity=.19*Math.sin(ot*Math.PI)});let q=-1.98+Y*.82+.035*Math.sin(O*.49),Q=2.48+Y*.29;l.position.set(q,-.065+.012*Math.sin(O*1.5),Q),l.rotation.set(.036*Math.sin(O*.86),.56+.15*Math.sin(O*.36),.026*Math.sin(O*.94)),m.forEach((st,it)=>{st.position.set(q,-.049,Q);let ot=1+.055*Math.sin(O*1.5-it*.8);st.scale.set(ot,ot*.78,1)});for(let[st,it,ot]of _)st.position.x=it+Math.sin(O*.29+ot)*.075,st.position.z=ot+Math.sin(O*.21+it)*.05}}}function z0(i){let t=i.group||i,e=i.species||"pig",n=i.topSurfaceY??(e==="bear"?.875:e==="rabbit"?.81:e==="capybara"?.73:.766),s=i.crownZ??(e==="rabbit"?.5:e==="bear"?.58:e==="capybara"?.52:.62),r=new _e;t.add(r);let o=new Nn(1,24,18),a=(u,h,f,d,g,x,m,p)=>{let v=new oe(o,h);return v.position.set(f,d,g),v.scale.set(x,m,p),u.add(v),v},c=new ce({color:"#5b9454",roughness:.48}),l=new ce({color:"#6b4d32",roughness:.65});if(e==="rabbit"){let u=new ce({color:"#f9ca43",roughness:.42}),h=new ce({color:"#ffb8c6",roughness:.45}),f=new ce({color:"#ffd9e2",roughness:.44}),d=new ce({color:"#ffdf6b",roughness:.35});a(r,u,0,.105,.02,.118,.104,.118),a(r,u,0,.195,.02,.036,.025,.036),a(r,l,0,.215,.02,.011,.024,.011),a(r,c,.058,.21,.035,.056,.014,.03).rotation.set(.15,-.35,.38);let x=(m,p,v,y,_,b,T,w)=>{let R=new _e;R.position.set(m,p,v),R.scale.setScalar(y),R.rotation.set(_,b,T);for(let S=0;S<5;S++){let M=S*Math.PI*2/5,E=a(R,w,Math.sin(M)*.068,.012,Math.cos(M)*.068,.048,.018,.064);E.rotation.y=M,E.rotation.x=.18*Math.cos(M),E.rotation.z=-.18*Math.sin(M)}a(R,d,0,.026,0,.034,.022,.034),r.add(R)};x(-.088,.058,.108,.72,.68,-.35,.25,h),x(.082,.042,.115,.54,.72,.42,-.22,f),r.userData.restY=n-.015,r.userData.restRotZ=-.02,r.position.set(0,r.userData.restY,s+.04),r.rotation.z=r.userData.restRotZ}else if(e==="capybara"){let u=new ce({color:"#f5922f",roughness:.42}),h=new ce({color:"#ffae3d",roughness:.4});a(r,u,0,.115,0,.148,.122,.148),a(r,l,0,.232,0,.016,.012,.016),a(r,h,.01,.305,.008,.096,.082,.096),a(r,l,.01,.39,.008,.011,.022,.011),a(r,c,.068,.392,.02,.062,.015,.032).rotation.set(.12,-.25,.34),a(r,c,-.042,.386,-.005,.044,.013,.025).rotation.set(-.08,.35,-.45),r.userData.restY=n-.014,r.userData.restRotZ=.025,r.position.set(0,r.userData.restY,s+.02),r.rotation.z=r.userData.restRotZ}else{let u=new ce({color:"#fff0c7",roughness:.88}),h=new ce({color:"#54a8a2",roughness:.8}),f=new ce({color:"#f6a03d",roughness:.45}),d=new L(1,0,0),g=(p,v,y,_,b,T)=>{let w=new oe(new ha(p,v,8,24),T);w.quaternion.setFromUnitVectors(new L(0,1,0),d),w.position.set(y,_,b),r.add(w)};g(.098,.4,0,.095,.04,u),g(.102,.37,0,.145,-.08,u);for(let p of[-.175,-.122])for(let v=0;v<2;v++){let y=new oe(new Di(v?.102:.098,.009,8,36),h);y.rotation.y=Math.PI/2,y.position.set(p,v?.145:.095,v?-.08:.04),r.add(y)}let x=a(r,f,.105,.325,-.04,.114,.1,.114);x.rotation.z=-.05;let m=a(r,c,.147,.422,-.026,.068,.017,.036);m.rotation.z=.32,r.userData.restY=n-.022,r.userData.restRotZ=e==="bear"?-.04:-.06,r.position.set(0,r.userData.restY,s-.02),r.rotation.z=r.userData.restRotZ}return r.visible=!1,r}var ka=new L;function ri(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ka.copy(t),ka[n]=0,ka.normalize();let l=.5*o/(o+a),u=1-ka.angleTo(i)/c;return Math.sign(ka[e])===1?u*l:a/(o+a)+l+l*(1-u)}var ku=class i extends mi{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new L,l=new L,u=new L(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let p=0,v=0;p<h.length;p+=3,v+=2)switch(c.fromArray(h,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[p+0]=u.x*Math.sign(c.x)+l.x*r,h[p+1]=u.y*Math.sign(c.y)+l.y*r,h[p+2]=u.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[v+0]=ri(x,l,"z","y",r,n),d[v+1]=1-ri(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[v+0]=1-ri(x,l,"z","y",r,n),d[v+1]=1-ri(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[v+0]=1-ri(x,l,"x","z",r,t),d[v+1]=ri(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-ri(x,l,"x","z",r,t),d[v+1]=1-ri(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-ri(x,l,"x","y",r,t),d[v+1]=1-ri(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[v+0]=ri(x,l,"x","y",r,t),d[v+1]=1-ri(x,l,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Wb=(i,t,e)=>new L(i,t,e),zn=(i,t=.55,e=0)=>new ce({color:i,roughness:t,metalness:e});function Vu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t;let s=n.getContext("2d");e(s,i,t);let r=new Zn(n);return r.colorSpace=Be,r.anisotropy=4,r}function Xb(i,t,e=4){return Vu(512,512,(n,s,r)=>{n.fillStyle=t,n.fillRect(0,0,s,r);let o=s/e;for(let a=0;a<e;a++)for(let c=0;c<e;c++)n.fillStyle=i,n.fillRect(c*o+2,a*o+2,o-4,o-4),n.fillStyle="rgba(255,255,245,.27)",n.fillRect(c*o+3,a*o+3,o-6,2),n.fillStyle="rgba(54,82,68,.11)",n.fillRect(c*o+3,(a+1)*o-5,o-6,2)})}function ld(i){let t=new _e;i.add(t);function e(I,mt,wt,ht,gt,ie=t,yt=!0){let Ht=new oe(I,mt);return Ht.position.set(wt,ht,gt),Ht.castShadow=yt,Ht.receiveShadow=yt,ie.add(Ht),Ht}function n(I,mt,wt,ht,gt,ie,yt,Ht=.06,Ee=t){return e(new ku(ht,gt,ie,2,Math.min(Ht,ht/2,gt/2,ie/2)),yt,I,mt,wt,Ee)}function s(I,mt,wt,ht,gt,ie,yt,Ht=t){return e(new Pi(ht,gt,ie,48),yt,I,mt,wt,Ht)}function r(I,mt,wt,ht,gt,ie,yt,Ht=t){let Ee=e(new Nn(1,20,14),yt,I,mt,wt,Ht);return Ee.scale.set(ht,gt,ie),Ee}function o(I,mt,wt,ht=t){return e(new xi(new ni(I.map(gt=>Wb(...gt))),24,mt,10,!1),wt,0,0,0,ht)}let a=zn("#79a99a"),c=zn("#aed6c2",.35),l=zn("#c19050",.29,.35),u=zn("#bc8655"),h=zn("#996a49"),f=zn("#8b6146"),d=zn("#e4bd86"),g=zn("#ab703e",.35),x=zn("#f7e6c8"),m=zn("#375f68"),p=zn("#5a8e76"),v=zn("#e7a185"),y=zn("#d2ad7f"),_=O0(t),b=e(new Jn(15.6,5.85),new Ze({map:B0(),toneMapped:!1}),0,2.22,-3.48,t,!1);b.castShadow=b.receiveShadow=!1;let T=new _e;t.add(T);let w=Xb("#89bcab","#b9d1b6",4);w.wrapS=w.wrapT=Ts,w.repeat.set(12,1),e(new mi(25,1,.2),new ce({map:w,roughness:.45}),0,.28,-2.73,T),n(0,.82,-2.71,25,.12,.34,d,.052,T),n(2.37,.46,-2.62,.1,1.3,.11,u,.025,T),n(2.7,.46,-2.62,.1,1.3,.11,u,.025,T);let R=s(0,.003,0,1.64,1.58,.18,a,T);R.scale.z=.9;let S=s(0,.104,0,1.655,1.64,.065,c,T);S.scale.z=.9;let M=e(new Di(1.35,.007,6,96),y,0,.162,0,T);M.rotation.x=Math.PI/2,M.scale.y=.9,fr(T,{castShadow:!0,receiveShadow:!0});let E=s(0,.145,0,1.52,1.52,.027,zn("#eed2a7"),t);E.scale.z=.9;let A=document.createElement("canvas");A.width=A.height=192;let P=A.getContext("2d"),U=new Zn(A);U.generateMipmaps=!1,U.minFilter=Xn;let N=!1,z=0;E.material.onBeforeCompile=I=>{I.uniforms.bathWet={value:U},I.vertexShader=`varying vec2 stoneUV;
`+I.vertexShader,I.vertexShader=I.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
stoneUV=vec2(.5)+vec2(position.x/3.04,position.z/3.04);`),I.fragmentShader=`varying vec2 stoneUV; uniform sampler2D bathWet;
`+I.fragmentShader,I.fragmentShader=I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec4 puddle=texture2D(bathWet,stoneUV); float film=puddle.a; diffuseColor.rgb*=1.-film*.25; diffuseColor.rgb+=vec3(.016,.027,.028)*film; diffuseColor.rgb=mix(diffuseColor.rgb,puddle.rgb*.62,film*.34);`),I.fragmentShader=I.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.13,film);`)};function W(I,mt,wt="rgba(154,100,60,.57)"){let ht=(.5+I.x/3.04)*192,gt=(.5-I.z/(3.04*.9))*192,ie=9+Math.random()*5,yt=P.createRadialGradient(ht,gt,0,ht,gt,ie);yt.addColorStop(0,mt?wt:"rgba(180,218,208,.47)"),yt.addColorStop(.64,"rgba(176,199,176,.30)"),yt.addColorStop(1,"rgba(160,197,188,0)"),P.fillStyle=yt,P.fillRect(ht-ie,gt-ie,ie*2,ie*2),N=!0}function B(I){I-z>.42&&(P.globalCompositeOperation="destination-out",P.fillStyle="rgba(0,0,0,.038)",P.fillRect(0,0,192,192),P.globalCompositeOperation="source-over",z=I,N=!0),N&&(U.needsUpdate=!0,N=!1)}let Y=Vu(128,128,I=>{let mt=I.createRadialGradient(64,64,4,64,64,62);mt.addColorStop(0,"rgba(66,52,36,.44)"),mt.addColorStop(.45,"rgba(72,56,39,.28)"),mt.addColorStop(.76,"rgba(77,62,44,.11)"),mt.addColorStop(1,"rgba(77,62,44,0)"),I.fillStyle=mt,I.fillRect(0,0,128,128)}),O=e(new Jn(2.15,2.15),new Ze({map:Y,transparent:!0,depthWrite:!1,opacity:.96}),0,.168,0,t,!1);O.rotation.x=-Math.PI/2;let q=new _e;t.add(q),o([[-2.25,-.08,-.9],[-2.25,.85,-.9],[-2.25,1.18,-.9],[-2.14,1.31,-.87],[-1.91,1.32,-.79],[-1.8,1.26,-.67],[-1.8,1.14,-.62]],.055,l,q),s(-1.8,1.14,-.62,.069,.084,.095,l,q),s(-2.25,.67,-.9,.085,.085,.13,l,q),o([[-2.25,.76,-.9],[-2.25,.76,-.67]],.046,l,q),e(new Di(.127,.031,8,28),m,-2.25,.76,-.64,q);for(let I=0;I<3;I++){let mt=I*Math.PI*2/3;o([[-2.25,.76,-.64],[-2.25+.112*Math.cos(mt),.76+.112*Math.sin(mt),-.64]],.021,m,q)}r(-2.25,.76,-.607,.04,.04,.018,x,q),fr(q,{castShadow:!0,receiveShadow:!0});let Q=new _e;t.add(Q);let st=2.04,it=-.7;n(st,-.02,it,.9,.13,.76,u,.08,Q),s(st,.22,it,.37,.314,.58,u,Q);for(let I=0;I<14;I++){let mt=I*Math.PI/7;o([[st+.316*Math.cos(mt),-.022,it+.316*Math.sin(mt)],[st+.364*Math.cos(mt),.5,it+.364*Math.sin(mt)]],.006,h,Q)}for(let I of[.06,.394]){let mt=e(new Di(I>.3?.357:.326,.019,8,44),l,st,I,it,Q);mt.rotation.x=Math.PI/2}s(st,.516,it,.354,.354,.018,f,Q);for(let I=0;I<2;I++){let mt=n(st+.03,.562+I*.107,it,.63,.125,.45,I?x:v,.057,Q);mt.rotation.y=-.13+I*.23}for(let I of[-.19,-.145])n(st+I,.681,it+.013,.021,.124,.458,a,.008,Q).rotation.y=.1;fr(Q,{castShadow:!0,receiveShadow:!0});let ot=new _e;t.add(ot),n(2.43,1.06,-2.46,1.45,.09,.5,u,.025,ot),n(2.03,1.34,-2.42,.255,.46,.22,g,.062,ot),n(2.03,1.34,-2.3,.185,.2,.018,x,.012,ot);let X=Vu(128,144,I=>{I.fillStyle="#f9e3bb",I.fillRect(0,0,128,144),I.strokeStyle="#688e81",I.lineWidth=4,I.strokeRect(8,8,112,128),I.fillStyle="#d48c71";for(let mt=0;mt<5;mt++){let wt=mt*Math.PI*2/5;I.beginPath(),I.ellipse(64+18*Math.sin(wt),60+18*Math.cos(wt),11,16,-wt,0,Math.PI*2),I.fill()}I.fillStyle="#e8be70",I.beginPath(),I.arc(64,60,9,0,Math.PI*2),I.fill(),I.fillStyle="#769b87",I.fillRect(36,101,56,4),I.fillRect(46,113,36,3)}),et=e(new Jn(.174,.19),new ce({map:X}),2.03,1.34,-2.289,ot,!1);et.receiveShadow=!0,s(2.03,1.6,-2.42,.052,.056,.082,m,ot),n(2.07,1.66,-2.42,.18,.053,.073,m,.022,ot),s(2.75,1.26,-2.43,.134,.105,.33,c,ot);for(let I=0;I<6;I++){let mt=(I-2.5)*.096,wt=1.72+I%3*.093;o([[2.75,1.4,-2.43],[2.75+mt*.55,1.61,-2.43],[2.75+mt,wt,-2.43+.05*Math.sin(I)]],.014,p,ot);let ht=r(2.75+mt,wt,-2.43,.073,.153,.038,I%2?p:a,ot);ht.rotation.z=-mt*2.6}fr(ot,{castShadow:!0,receiveShadow:!0});let _t=Vu(384,200,(I,mt,wt)=>{I.fillStyle="#537882",I.fillRect(0,0,mt,wt),I.strokeStyle="#dedcc1",I.lineWidth=2,I.strokeRect(7,6,mt-14,wt-13),I.lineWidth=5,I.lineCap="round";for(let ht=0;ht<3;ht++)I.beginPath(),I.moveTo(170+ht*19,90),I.bezierCurveTo(153+ht*19,70,183+ht*19,65,168+ht*19,45),I.stroke();I.beginPath(),I.ellipse(190,106,42,12,0,0,Math.PI),I.stroke(),I.beginPath(),I.moveTo(155,125),I.quadraticCurveTo(190,137,225,125),I.stroke();for(let ht=0;ht<120;ht++)I.fillStyle=ht%2?"#ffffff08":"#16251b08",I.fillRect(ht*3.2,0,1,wt)}),Vt=new ce({map:_t,color:16777215,roughness:.94}),Tt=new _e;t.add(Tt);for(let I=0;I<3;I++){let mt=new mi(.445,.68,.035),wt=mt.attributes.uv;for(let gt=0;gt<wt.count;gt++)wt.setX(gt,wt.getX(gt)*.325+I/3);let ht=e(mt,Vt,I*.465,0,0,Tt);ht.rotation.z=(I-1)*.01}fr(Tt,{castShadow:!0,receiveShadow:!0});let te=n(-2.31,2.995,-2.48,1.69,.08,.1,u,.04,t),xe=n(-2.96,1.75,-2.53,.095,2.52,.11,u,.04,t);return Tt.position.set(-2.78,2.64,-2.44),{contact:O,useBackdrop(){for(let I of t.children)I!==O&&I!==E&&(I.visible=!1)},wetAt:W,updateContact(I,mt,wt,ht,gt=0){O.position.set(I,.168,mt);let ie=1+gt*.45;O.scale.set(wt*ie,ht*ie,1),O.material.opacity=Math.max(.22,.96-gt*.85)},tick(I){_.tick(I),B(I)},layout(I){_.layout(I);let mt=Ge.smoothstep(1.4-I,0,.78);q.position.x=mt*.68,Q.position.x=-mt*.62,ot.position.x=-mt*.9,Tt.position.x=-2.78+mt*.85,te.position.x=Tt.position.x+.465,xe.position.x=te.position.x-.68,Tt.position.y=2.64+mt*.1,te.position.y=Tt.position.y+.355}}}var qb=[{url:"art/courtyard-near.webp",w:5,h:9},{url:"art/courtyard-middle.webp",w:7,h:7},{url:"art/courtyard-wide.webp",w:15,h:6}],Va=(i,t,e)=>Math.max(t,Math.min(e,i)),hd=new Uint8ClampedArray(4097);for(let i=0;i<hd.length;i++){let t=i/2048,e=Va(t*(2.51*t+.03)/(t*(2.43*t+.59)+.14),0,1);hd[i]=255*(e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055)}var ud=i=>hd[Va(Math.round(i*2048),0,4096)],Ga=class{constructor(t){if(this.canvas=t,this.ctx=t.getContext("2d",{alpha:!1,willReadFrequently:!0}),!this.ctx)throw new Error("2D canvas unavailable");this.buffers=new WeakMap,this.skinNoise=new WeakMap,this.textures=new Map,this.combined=new $t,this.viewProjection=new $t,this.normalMatrix=new ne,this.instance=new $t,this.instanceWorld=new $t,this.tint=new jt,this.mudLight=new jt("#915030"),this.mudDark=new jt("#472213"),this.last=0}setSize(t,e){this.aspect=t/e;let n=Math.min(devicePixelRatio,1.3,600/Math.max(t,e));this.width=this.canvas.width=Math.max(1,Math.round(t*n)),this.height=this.canvas.height=Math.max(1,Math.round(e*n)),this.frame=this.ctx.createImageData(this.width,this.height),this.depth=new Float32Array(this.width*this.height),this.plateKey=""}background(t){let e=qb[this.aspect<.8?0:this.aspect<1.36?1:2],n=this.textures.get(e);n||(n=new Image,n.src=e.url,this.textures.set(e,n));let s=e.url+"/"+t.zoom.toFixed(2)+"/"+n.naturalWidth;if(s!==this.plateKey){let r=this.ctx,o=this.width,a=this.height,c=a*t.zoom/(t.top-t.bottom);r.fillStyle="#a4d6ce",r.fillRect(0,0,o,a),n.naturalWidth&&r.drawImage(n,(o-e.w*c)/2,(a-e.h*c)/2,e.w*c,e.h*c),this.base=r.getImageData(0,0,o,a).data,this.plateKey=s}this.frame.data.set(this.base),this.depth.fill(1/0)}render(t,e){let n=performance.now();if(n-this.last<31)return;this.last=n,this.background(e),t.updateMatrixWorld(),e.updateMatrixWorld(),this.viewProjection.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.pig?.config&&(this.mudLight.set(this.pig.config.mudLight),this.mudDark.set(this.pig.config.mudDark));let s;if(t.traverseVisible(r=>{if(r.userData.film){s=r;return}if(r.isMesh){if(!r.isInstancedMesh){this.mesh(r,r.matrixWorld,r.material.color);return}for(let o=0;o<r.count;o++)r.getMatrixAt(o,this.instance),this.instance.elements[0]!==0&&(this.instanceWorld.multiplyMatrices(r.matrixWorld,this.instance),r.instanceColor?r.getColorAt(o,this.tint):this.tint.copy(r.material.color),this.mesh(r,this.instanceWorld,this.tint))}}),this.ctx.putImageData(this.frame,0,0),s){let r=new L;for(let o=0;o<s.count;o++){s.getMatrixAt(o,this.instance),r.setFromMatrixPosition(this.instance).project(e);let a=(r.x+1)*this.width/2,c=(1-r.y)*this.height/2;if(a<0||c<0||a>=this.width||c>=this.height||r.z>this.depth[(c|0)*this.width+(a|0)]+.001)continue;let l=this.height*e.zoom/(e.top-e.bottom)*Math.hypot(...this.instance.elements.slice(0,3));l>.5&&this.ctx.drawImage(s.userData.film,a-l,c-l,2*l,2*l)}}}mesh(t,e,n){let s=t.geometry,r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,c=s.attributes.grime,l=s.attributes.lather,u=this.combined.multiplyMatrices(this.viewProjection,e).elements,h=this.normalMatrix.getNormalMatrix(e).elements,f=t.material,d=this.width,g=this.height,x=this.buffers.get(s);x||(x=new Float32Array(r.count*6),this.buffers.set(s,x));let m=this.pig?.scanPulse?.value||0,p=this.pig?.scanTime?.value||0,v=this.mudLight,y=this.mudDark,_=this.skinNoise.get(s);if(c&&!_){_=new Float32Array(r.count);for(let w=0;w<r.count;w++)_[w]=Math.sin(r.getX(w)*18+3*Math.sin(r.getZ(w)*8.5)+r.getY(w)*9);this.skinNoise.set(s,_)}for(let w=0;w<r.count;w++){let R=r.getX(w),S=r.getY(w),M=r.getZ(w),E=o?o.getX(w):0,A=o?o.getY(w):1,P=o?o.getZ(w):0,U=a?a.getX(w):n.r,N=a?a.getY(w):n.g,z=a?a.getZ(w):n.b,W=0,B=0,Y=0;if(c&&this.pig){let st=c.getX(w),it=l?l.getX(w):0,ot=this.pig.hit.value,X=this.pig.force.value,et=this.pig.pressDepth.value,_t=(R-ot.x)**2+(S-ot.y)**2+(M-ot.z)**2,Vt=.025*st+.042*it;X>.002&&_t<.9&&(Vt+=X*(-et*Math.exp(-15*_t)+et*.24*Math.exp(-88*(Math.sqrt(_t)-.3)**2)));let Tt=Va((st-.032)/.168,0,1),te=Tt*Tt*(3-2*Tt),xe=Va(st*.8+.1+.1*_[w],0,1),I=v.r+(y.r-v.r)*xe,mt=v.g+(y.g-v.g)*xe,wt=v.b+(y.b-v.b)*xe;if(U+=(I-U)*te,N+=(mt-N)*te,z+=(wt-z)*te,it>.04){let ht=Va((it-.04)/.3,0,1);U+=(.95-U)*ht*.92,N+=(.98-N)*ht*.92,z+=(1-z)*ht*.92}if(m>.01&&st>.03){let ht=m*(.7+.3*Math.sin(p*13.5));W+=1*ht,B+=.68*ht,Y+=.1*ht}R+=this.pig.earFlex.value*Ge.smoothstep(S,.61,1.55)*(.7+.3*Math.sign(R)),S+=this.pig.sniff.value*Ge.smoothstep(M,.96,1.44),R+=E*Vt,S+=A*Vt,M+=P*Vt}let O=1,q=0;if(!f.isMeshBasicMaterial){let st=h[0]*E+h[3]*A+h[6]*P,it=h[1]*E+h[4]*A+h[7]*P,ot=h[2]*E+h[5]*A+h[8]*P,X=1/(Math.sqrt(st*st+it*it+ot*ot)||1);st*=X,it*=X,ot*=X;let et=Math.max(0,-.42*st+.75*it+.51*ot);O=.36+.15*it+.85*et+.14*Math.max(0,.6*st+.5*it-.62*ot),q=(.15+(s.attributes.wetness?.getX(w)||0)*.16)*Math.pow(Math.max(0,-.27*st+.56*it+.78*ot),36)}let Q=w*6;x[Q]=(u[0]*R+u[4]*S+u[8]*M+u[12]+1)*d*.5,x[Q+1]=(1-u[1]*R-u[5]*S-u[9]*M-u[13])*g*.5,x[Q+2]=u[2]*R+u[6]*S+u[10]*M+u[14],x[Q+3]=ud(U*O*1.09+q+W),x[Q+4]=ud(N*O+q*.96+B),x[Q+5]=ud(z*O*.96+q*.9+Y)}let b=s.index?.array,T=b?b.length:r.count;for(let w=0;w<T;w+=3)this.triangle(x,(b?b[w]:w)*6,(b?b[w+1]:w+1)*6,(b?b[w+2]:w+2)*6,f.opacity,f.side===Ve)}triangle(t,e,n,s,r,o){let a=t[e],c=t[e+1],l=t[n]-a,u=t[n+1]-c,h=t[s]-a,f=t[s+1]-c,d=l*f-u*h;if((o?Math.abs(d):-d)<.002)return;let g=this.width,x=this.height,m=1/d,p=Math.max(0,Math.ceil(Math.min(a,a+l,a+h)-.5)),v=Math.min(g-1,Math.floor(Math.max(a,a+l,a+h)-.5)),y=Math.max(0,Math.ceil(Math.min(c,c+u,c+f)-.5)),_=Math.min(x-1,Math.floor(Math.max(c,c+u,c+f)-.5)),b=f*m,T=-u*m,w=this.frame.data,R=this.depth;for(let S=y;S<=_;S++){let M=((p+.5-a)*f-(S+.5-c)*h)*m,E=((S+.5-c)*l-(p+.5-a)*u)*m;for(let A=p,P=S*g+p;A<=v;A++,P++,M+=b,E+=T){let U=1-M-E;if(M<0||E<0||U<0)continue;let N=U*t[e+2]+M*t[n+2]+E*t[s+2];if(N>=R[P])continue;R[P]=N;let z=P*4;for(let W=0;W<3;W++){let B=U*t[e+3+W]+M*t[n+3+W]+E*t[s+3+W];w[z+W]+=r*(B-w[z+W])}}}}};var k0=[523.25,587.33,659.25,783.99,880];function V0(){let i,t,e,n,s,r,o,a,c=!1,l=!0,u="shower",h=0,f=0,d=0,g=0,x=!1;function m(E=10,A=45){if(!x)return;let P=performance.now();if(!(P-g<A)){g=P;try{let U=typeof globalThis<"u"&&(globalThis.wx||globalThis.tt);if(U&&typeof U.vibrateShort=="function"){U.vibrateShort({type:Array.isArray(E)||E>12?"medium":"light"});return}if(typeof navigator<"u"&&typeof navigator.vibrate=="function"){if(navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;navigator.vibrate(E)}}catch{}}}function p(){if(x=!0,!i){let E=window.AudioContext||window.webkitAudioContext;if(!E)return;i=new E,t=i.createGain(),t.gain.value=l?.36:0,t.connect(i.destination);let A=i.sampleRate*2,P=i.createBuffer(1,A,i.sampleRate),U=P.getChannelData(0),N=0;for(let it=0;it<A;it++)N=.86*N+.14*(Math.random()*2-1),U[it]=N*2.9;let z=i.createBufferSource();z.buffer=P,z.loop=!0,n=i.createBiquadFilter(),n.type="lowpass",n.frequency.value=1800,n.Q.value=.7,e=i.createGain(),e.gain.value=0,z.connect(n),n.connect(e),e.connect(t),z.start();let W=i.createBuffer(1,A,i.sampleRate),B=W.getChannelData(0),Y=0,O=0,q=0;for(let it=0;it<A;it++){let ot=Math.random()*2-1;Y=.997*Y+ot*.029,O=.985*O+ot*.032,q=.95*q+ot*.048,B[it]=(Y+O+q+ot*.18)*1.45}let Q=i.createBufferSource();Q.buffer=W,Q.loop=!0,r=i.createBiquadFilter(),r.type="bandpass",r.frequency.value=2600,r.Q.value=1.1,s=i.createGain(),s.gain.value=0,Q.connect(r),r.connect(s),s.connect(t),Q.start();let st=i.createBufferSource();st.buffer=W,st.loop=!0,a=i.createBiquadFilter(),a.type="highpass",a.frequency.value=3400,o=i.createGain(),o.gain.value=0,st.connect(a),a.connect(o),o.connect(t),st.start()}i.state==="suspended"&&i.resume().catch(()=>{})}function v(E,A,P,U=0,N=.16,z="sine"){if(!i||!l)return;let W=i.currentTime+U,B=i.createOscillator(),Y=i.createGain();B.type=z,B.frequency.setValueAtTime(Math.max(40,E),W),B.frequency.exponentialRampToValueAtTime(Math.max(40,A),W+P),Y.gain.setValueAtTime(8e-4,W),Y.gain.exponentialRampToValueAtTime(Math.max(.001,N),W+Math.min(.014,P*.25)),Y.gain.exponentialRampToValueAtTime(8e-4,W+P),B.connect(Y),Y.connect(t),B.start(W),B.onended=()=>{B.disconnect(),Y.disconnect()},B.stop(W+P+.02)}function y(E,A,P){let U=.92+Math.random()*.16;if(E==="capybara"){let B=136*U;v(B,B*(A==="face"?1.12:1.05),P?.14:.2,0,.16,"sine"),(P||Math.random()>.5)&&v(B*1.05,B*.94,.15,.1,.09,"triangle");return}if(E==="lamb"){[0,.075,.15].forEach((B,Y)=>v(335*U,(Y===2?254:405)*U,.09,B,.085,"triangle"));return}if(E==="panda"){v(475*U,710*U,.09,0,.1,"sine"),v(685*U,420*U,.12,.08,.09,"triangle");return}let N=({bear:168,rabbit:620,dumpling:216,ginger:380,pig:283}[E]||283)*U,z=A==="face",W=z?1.34:1.13;v(N,N*W,P?.105:.15,0,E==="rabbit"?.095:.16,E==="bear"?"sine":"triangle"),(z||Math.random()>.42)&&v(N*W,N*(z?.89:1.28),.12,.09,.1)}function _(E,A=u){if(u=A,!i||!e){c=E;return}let P=i.currentTime;if(!E){c=!1,e.gain.setTargetAtTime(0,P,.02),s.gain.setTargetAtTime(0,P,.018),o.gain.setTargetAtTime(0,P,.02);return}c=!0,A==="jet"?(e.gain.setTargetAtTime(.42,P,.028),s.gain.setTargetAtTime(.58,P,.024),o.gain.setTargetAtTime(0,P,.02),n.frequency.setTargetAtTime(2450,P,.04),r.frequency.setTargetAtTime(3400,P,.04),r.Q.setTargetAtTime(1.85,P,.04)):A==="foam"?(e.gain.setTargetAtTime(.08,P,.035),s.gain.setTargetAtTime(.1,P,.035),o.gain.setTargetAtTime(.32,P,.035),n.frequency.setTargetAtTime(950,P,.05),a.frequency.setTargetAtTime(3200,P,.05)):(e.gain.setTargetAtTime(.46,P,.035),s.gain.setTargetAtTime(.28,P,.035),o.gain.setTargetAtTime(0,P,.02),n.frequency.setTargetAtTime(1850,P,.05),r.frequency.setTargetAtTime(2350,P,.05),r.Q.setTargetAtTime(.95,P,.05))}function b(E,A=0,P=u,U=!1){if(!i||!c||!l)return;let N=i.currentTime,z=Math.min(900,A*260);if(P==="foam"){if(a.frequency.setTargetAtTime(2900+z*1.1,N,.04),E==="body"&&N-d>.075){d=N;let O=720+Math.random()*520;v(O,O*1.48,.038,0,.042,"sine")}return}let W=P==="jet",B=E==="body"?W?2650:1950:E==="pool"?2300:E==="stone"?2900:1450,Y=E==="body"?W?3650:2500:E==="pool"?2950:E==="stone"?3900:1900;if(n.frequency.setTargetAtTime(B+z*.7,N,.045),r.frequency.setTargetAtTime(Y+z,N,.045),U&&N-f>.055){f=N;let O=680+Math.random()*680;v(O,O*1.72,.045,0,.068,"sine"),v(O*1.5,O*2.2,.032,.012,.032,"triangle"),m(6,75)}else E!=="air"&&N-h>(W?.11:.19)&&(h=N,E==="pool"?v(640+Math.random()*140,260,.065,0,.042):E==="body"?v((W?440:360)+Math.random()*80,230,.055,0,W?.05:.034):v(780+Math.random()*160,480,.052,0,.038))}function T(E=!1){if(!i||!l)return;let A=i.currentTime;if(!E&&A-f<.07)return;f=A;let P=E?4:1;for(let U=0;U<P;U++){let N=580+Math.random()*720;v(N,N*1.65,.055,U*.032,E?.078:.052,"sine")}}function w(E){if(!i||!l)return;let A=k0[Math.max(0,Math.min(k0.length-1,E))];v(A,A*1.004,.42,0,.21,"sine"),v(A*2,A*2.008,.26,.015,.095,"triangle"),v(A*3,A*3.01,.16,.03,.04,"sine"),m([14,34,18],20)}function R(){!i||!l||(v(440,880,.22,0,.11,"sine"),v(659.25,1318.5,.28,.08,.085,"triangle"),m([10,36,10],20))}function S(){[523.25,659.25,783.99,1046.5,1318.5].forEach((E,A)=>{v(E,E*1.006,.52,A*.095,.18,"sine"),v(E*2,E*2.005,.28,A*.095+.01,.06,"triangle")}),m([18,42,22,42,34],10)}function M(){return p(),l=!l,t&&t.gain.setTargetAtTime(l?.36:0,i.currentTime,.02),l}return{init:p,voice:y,water:_,modulate:b,pop:T,chime:w,scan:R,win:S,haptic:m,toggle:M,impact(E){b(E,0,u,!1)}}}var Te=()=>new L,dr=new L(0,1,0),fd=2.39996323,rs=19,Gu=3;function Yb(i){return(i.x/1.64)**2+(i.z/1.47)**2<1?.17:-.055}function Zb(i){return i.isMesh&&!i.isInstancedMesh&&!i.material.transparent&&i.geometry.type!=="PlaneGeometry"}function Jb(){let i=new ma(1,0),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e);t.setXYZ(e,n*.42,s*1.15,r*.42)}return i.computeVertexNormals(),i}function G0(i,t,e){let n=t.contact.parent,s=new _e;i.add(s),s.visible=!1;let r=new ce({color:"#398c86",roughness:.24,metalness:.14}),o=new ce({color:"#1b5f66",roughness:.28,metalness:.18}),a=new ce({color:"#dfa959",roughness:.22,metalness:.56}),c=new ce({color:"#204c52",roughness:.34}),l=new ce({color:"#fff3d6",roughness:.32}),u=new ce({color:"#ffbdd4",roughness:.26}),h=(K,at,St,vt,It,ct)=>{let Ut=new oe(new Pi(at,St,vt,20),ct);return Ut.position.y=It,K.add(Ut),Ut},f=new _e;s.add(f),h(f,.148,.08,.15,-.08,r),h(f,.152,.146,.04,-.01,a),h(f,.138,.138,.012,.012,c),h(f,.064,.058,.34,-.27,r),h(f,.072,.068,.042,-.44,a);let d=[];for(let K=0;K<rs;K++){let at=K===0?0:Math.sqrt(K/(rs-1)),St=K*fd,vt=Math.cos(St)*at,It=Math.sin(St)*at;d.push([vt,It]);let ct=new oe(new Nn(.009,6,5),a);ct.position.set(vt*.112,.018,It*.112),ct.scale.y=.38,f.add(ct)}let g=new _e;g.visible=!1,s.add(g),h(g,.044,.068,.14,.06,a),h(g,.074,.098,.18,-.08,r),h(g,.108,.105,.048,-.17,a),h(g,.098,.084,.24,-.31,o),h(g,.074,.068,.045,-.44,a);let x=new _e;x.visible=!1,s.add(x),h(x,.115,.078,.14,-.06,l),h(x,.122,.118,.036,.01,u),h(x,.062,.058,.34,-.26,r),h(x,.07,.066,.042,-.44,a);for(let K=0;K<6;K++){let at=K*Math.PI/3,St=new oe(new Nn(.032,10,8),l);St.position.set(Math.cos(at)*.076,.034,Math.sin(at)*.076),x.add(St)}let m=new oe(new xi(new ni([Te(),new L(.18,-.22,.14),new L(.68,-.52,.42),new L(2.8,-1.35,1.2)]),18,.03,8,!1),r);i.add(m),m.visible=!1;let p=new to(.86,1,32);p.rotateX(-Math.PI/2);let v=new Ze({color:"#d8ffff",transparent:!0,opacity:.3,side:Ve,depthWrite:!1}),y=new oe(p,v);y.visible=!1,e&&i.add(y);let _=document.createElement("canvas");_.width=_.height=64;let b=_.getContext("2d"),T=b.createRadialGradient(32,32,0,32,32,31);T.addColorStop(0,"rgba(244,255,255,.76)"),T.addColorStop(.38,"rgba(220,248,250,.36)"),T.addColorStop(1,"rgba(205,245,248,0)"),b.fillStyle=T,b.fillRect(0,0,64,64);let w=new Zn(_),R=[];if(e)for(let K=0;K<24;K++){let at=new Js(new ws({map:w,transparent:!0,depthWrite:!1,opacity:.18}));at.visible=!1,i.add(at),R.push({o:at,life:0,origin:Te(),drift:Te(),span:.3,scale:.1})}let S=0;function M(K,at,St){let vt=new aa(K,at,St);return vt.frustumCulled=!1,vt.instanceMatrix.setUsage(er),vt.count=0,i.add(vt),vt}let E=new Ze({color:"#b4e8f2",transparent:!0,opacity:.52,depthWrite:!1}),A=new Ze({color:"#ebfeff",transparent:!0,opacity:.86,depthWrite:!1}),P=M(new Pi(.84,1,1,6,1),E,rs*Gu+4),U=M(new Pi(.38,1,1,5,1),A,rs*3+6),N=M(new Nn(1,7,6),new ce({roughness:.16,metalness:.12,transparent:!0,opacity:.84}),200),z=document.createElement("canvas");z.width=z.height=96;let W=z.getContext("2d"),B=W.createRadialGradient(47,45,3,48,48,46);for(let[K,at]of[[0,"rgba(245,255,255,.05)"],[.6,"rgba(196,235,244,.09)"],[.84,"rgba(147,239,237,.30)"],[.95,"rgba(236,194,252,.75)"],[1,"rgba(236,250,255,.1)"]])B.addColorStop(K,at);W.fillStyle=B,W.beginPath(),W.arc(48,48,46,0,Math.PI*2),W.fill();for(let[K,at,St,vt,It]of[[41,3.4,4.5,"#fff8ef",3.8],[42,.45,1.4,"#ffd7be",2.8],[39,1.32,2.4,"#9ef7ff",2.8],[41,4.7,5.5,"#fbd4ff",1.8]])W.strokeStyle=vt,W.lineWidth=It,W.lineCap="round",W.beginPath(),W.arc(48,48,K,at,St),W.stroke();W.fillStyle="white",W.beginPath(),W.ellipse(30,25,7,3.6,-.65,0,Math.PI*2),W.fill();let Y=new Zn(z);Y.colorSpace=Be;let O=64,q=new Ye,Q=Te(),st={point:Te()},it=Te(),ot=M(new Jn(2,2),new Ze({map:Y,transparent:!0,depthWrite:!1,toneMapped:!1}),O);ot.userData.film=z;let X=null,et=-1,_t=M(Jb(),new Ze({color:"#ffe475",transparent:!0,opacity:.96,depthWrite:!1}),72),Vt=new to(.9,1,36);Vt.rotateX(-Math.PI/2);let Tt=M(Vt,new Ze({color:"#c6f6df",side:Ve,transparent:!0,opacity:.5,depthWrite:!1}),40),te=new fa(1,24);te.rotateX(-Math.PI/2);let xe=M(te,new ce({color:"#80978a",side:Ve,roughness:.14,metalness:.16,transparent:!0,opacity:.24,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),56),I=document.createElement("canvas");I.width=128,I.height=192;let mt=I.getContext("2d"),wt=7841,ht=()=>(wt=wt*16807%2147483647)/2147483647;for(let K=0;K<280;K++){let at=ht()*128,St=ht()*192;mt.strokeStyle="rgba(218,250,255,"+(.1+ht()*.25)+")",mt.lineWidth=.5+ht()*1.1,mt.beginPath(),mt.moveTo(at,St),mt.quadraticCurveTo(at+.5,St+5,at+.7,St+8+ht()*24),mt.stroke()}let gt=new Zn(I);gt.wrapT=Ts;let ie=new Ze({map:gt,transparent:!0,opacity:.52,depthWrite:!1,side:Ve}),yt=new oe(new Pi(1,.34,1,22,3,!0),ie);yt.visible=!1,e&&i.add(yt);let Ht=[],Ee=[],Ae=null,F=-1;function C(K){if(Math.abs(K-F)<.001)return;F=K,Ae&&(Ae.geometry.dispose(),Ae.material.dispose()),Ht.length=Ee.length=0;let at=[],St=[];n.traverse(It=>{if(!Zb(It))return;let ct=It;for(;ct&&ct!==n&&!ct.userData.sprayMover;)ct=ct.parent;if(ct?.userData.sprayMover){Ee.push(It);return}let Ut=It.geometry,Xt=Ut.attributes.position,Zt=at.length/3,J=Te();for(let Ft=0;Ft<Xt.count;Ft++)J.fromBufferAttribute(Xt,Ft).applyMatrix4(It.matrixWorld),at.push(J.x,J.y,J.z);if(Ut.index)for(let Ft of Ut.index.array)St.push(Zt+Ft);else for(let Ft=0;Ft<Xt.count;Ft++)St.push(Zt+Ft)});let vt=new Ue;vt.setAttribute("position",new ae(at,3)),vt.setIndex(St),vt.boundsTree=new ur(vt),Ae=new oe(vt,new Ze({side:Ve})),Ae.raycast=Bu,Ht.push(Ae,...Ee)}let H=new Qs;H.firstHitOnly=!0;let j=Te(),rt=Te(),tt=Te(),Gt=Te(),xt=Te(),Bt=Te(),Nt=Te(),lt=Te(),Mt=Te(),Wt=Te(),Ot=Te(),bt=Te(0,0,-1),Rt=new nn,k=new jt,dt=new ne,pt=Array.from({length:rs},()=>({start:Te(),end:Te(),n:Te(),kind:"air",path:Array.from({length:Gu+1},Te),pieces:0})),Dt=Te(),ut=Te(),nt=[],zt=new L(0,1,0),ee=[],ve=[],pe=[],Vn=[],Gn=[],cc=0,Vi=0,Lo=0,Uo=0,lc=0,Gi=0,Fo=-1,ds=!1,Ei=0,wn={kind:"air",point:Te(),normal:Te(0,1,0)},No="shower",Mr="#a67b52",uc="rgba(154,100,60,.57)";function Bs(K,at,St,vt){K[at%St]=vt}function hc(K,at,St,vt,It){H.set(K,at),H.near=2e-5,H.far=St,nt.length=0,H.intersectObject(vt,!1,nt),It&&Ht.length&&H.intersectObjects(Ht,!1,nt);let ct=nt[0],Ut=ct?ct.distance:St,Xt=ct?ct.object===vt?"body":"solid":"air";if(ct?(dt.getNormalMatrix(ct.object.matrixWorld),lt.copy(ct.face.normal).applyNormalMatrix(dt).normalize(),lt.dot(at)>0&&lt.negate()):lt.copy(zt),at.y<-.001)for(let Zt of[.171,-.055]){let J=(Zt-K.y)/at.y;if(J<=.006||J>=Ut)continue;Mt.copy(K).addScaledVector(at,J);let Ft=(Mt.x/1.64)**2+(Mt.z/1.47)**2<=1;Zt>0&&!Ft||Zt<0&&Ft||(Ut=J,Xt=Zt>0?"stone":"pool",lt.copy(zt))}return Mt.copy(K).addScaledVector(at,Ut),Xt}function fh(K,at,St,vt,It,ct,Ut="shower",Xt=.016){No=Ut,X=at,q.setFromUnitVectors(new L(0,0,1),Mt.copy(It).negate()),rt.copy(K.origin).addScaledVector(K.direction,12.5);let Zt=hc(rt,K.direction,10.5,at,!0);if(Nt.copy(Mt),Zt==="air"){let ue=(0-rt.z)/(K.direction.z||-1);Nt.copy(rt).addScaledVector(K.direction,Math.max(2.2,Math.min(6.2,ue)))}if(Ot.copy(Nt).addScaledVector(St,Ut==="jet"?.86:.92).addScaledVector(vt,Ut==="jet"?-.46:-.52).addScaledVector(It,-2.05),Ot.y=Math.max(.32,Ot.y),!ds)Wt.copy(Ot),bt.copy(Nt).sub(Wt).normalize(),ds=!0;else{let ue=1-Math.exp(-Xt*26);Wt.lerp(Ot,ue)}Bt.copy(Nt).sub(Wt).normalize(),bt.lerp(Bt,1-Math.exp(-Xt*26)).normalize(),Gt.crossVectors(dr,Bt).normalize(),xt.crossVectors(Bt,Gt).normalize();let J=Ut==="jet",Ft=Ut==="foam",re=J?.042:Ft?.24:.38,Yt=J?.018:Ft?.072:.105,Fe=J?.002:Ft?.015:.012,qe=J?7:Ft?9:rs;for(let ue=0;ue<rs;ue++){let Pe=pt[ue];if(ue>=qe){Pe.pieces=0,Pe.kind="air";continue}let[li,Bo]=d[ue];Pe.start.copy(Wt).addScaledVector(Gt,li*Yt).addScaledVector(xt,Bo*Yt);let ps=(J?.004:.011)*Math.sin(ct*22+ue*7.3);tt.copy(Nt).addScaledVector(Gt,li*(re+ps)).addScaledVector(xt,Bo*(re*.88+ps)),Dt.copy(tt).sub(Pe.start);let br=Math.max(.25,Dt.length()),xg=Math.min(6.4,br+(J?.08:.38));Dt.divideScalar(br),Dt.y+=Fe*br,Pe.path[0].copy(Pe.start),Pe.pieces=0,Pe.kind="air";for(let ms=1;ms<=Gu;ms++){let dh=xg*ms/Gu;ut.copy(Pe.start).addScaledVector(Dt,dh),ut.y-=Fe*dh*dh;let ph=Pe.path[ms-1];j.copy(ut).sub(ph);let Bd=Math.max(.001,j.length());if(j.divideScalar(Bd),Pe.kind=hc(ph,j,Bd,at,!0),Pe.path[ms].copy(Mt),Pe.pieces=ms,Pe.kind!=="air"){Pe.n.copy(lt),Pe.path[ms].addScaledVector(j,-Math.min(ph.distanceTo(Pe.path[ms])*.42,Pe.kind==="body"?.018:.004));break}}Pe.end.copy(Pe.path[Pe.pieces])}let ke=pt[0];return wn.kind=ke.kind,wn.point.copy(ke.end),wn.normal.copy(ke.n),{primary:wn,shots:pt}}function D(K){Math.abs(K.x)>8||Math.abs(K.z)>8||Bs(ve,Vi++,40,{p:K.clone(),life:0,span:.56+Math.random()*.26})}function V(K,at,St){if(e&&at.y>.95&&Math.abs(K.y-.17)<.045&&(K.x/1.53)**2+(K.z/1.38)**2<1){t.wetAt(K,St,uc);return}if(at.y<-.25)return;let vt=ee.find(It=>It.p.distanceToSquared(K)<.022&&It.n.dot(at)>.85);if(vt){vt.age=0,vt.size=Math.min(.26,vt.size+.008);return}Bs(ee,Lo++,56,{p:K.clone(),n:at.clone(),size:.1+.06*Math.random(),age:0,dirty:St})}function Z(K,at,St,vt,It){Bs(pe,cc++,200,{p:K.clone(),v:at.clone(),color:St,size:vt,life:It})}let $=["#fff7ff","#d8fbff","#ffe2f1","#dcfef3","#fff7dc"];function G(K,at,St=.055,vt=1.65){let It={p:K.clone(),v:at.clone(),r:St,life:vt,span:vt,phase:Math.random()*Math.PI*2,color:$[Math.floor(Math.random()*$.length)]};return Bs(Vn,Uo++,O,It),It}function ft(K,at=18,St=1){for(let vt=0;vt<at;vt++){let It=Math.random()*Math.PI*2,ct=.25+Math.random()*.95,Ut=(.75+Math.random()*1.55)*St,Xt=new L(Math.cos(It)*Ut,Math.abs(Math.sin(ct))*Ut+.65,Math.sin(It)*Ut),Zt=new L((Math.random()-.5)*.22,(Math.random()-.5)*.18,(Math.random()-.5)*.22);G(K.clone().add(Zt),Xt,.038+Math.random()*.068,1+Math.random()*1.15)}}function Et(K,at=16,St=1){let vt=["#ffe46b","#fff5b8","#ffcf54","#ffffff"];for(let It=0;It<at;It++){let ct=It*fd+Math.random()*.4,Ut=(.65+Math.random()*1.15)*St,Xt=new L(Math.cos(ct)*Ut,.9+Math.random()*1.35*St,Math.sin(ct)*Ut);Bs(Gn,lc++,72,{p:K.clone().add(new L((Math.random()-.5)*.16,(Math.random()-.5)*.14,(Math.random()-.5)*.16)),v:Xt,size:.055+Math.random()*.055,life:.72+Math.random()*.48,span:1.1,spin:(Math.random()-.5)*10,rot:Math.random()*Math.PI,color:vt[It%vt.length]})}}function kt(K,at,St){if(St==="foam"){let J=K.n.clone().multiplyScalar(.35+Math.random()*.45);if(J.x+=(Math.random()-.5)*.75,J.z+=(Math.random()-.5)*.75,J.y+=.42+Math.random()*.52,G(K.end,J,.032+Math.random()*.052,1.2+Math.random()*1.1),R.length&&Math.random()<.55){let Ft=R[S++%R.length];Ft.life=Ft.span=.3+Math.random()*.22,Ft.origin.copy(K.end),Ft.drift.copy(K.n).multiplyScalar(.18),Ft.drift.y+=.38,Ft.scale=.12+Math.random()*.12,Ft.o.visible=!0}return}let vt=St==="jet";if(R.length&&Math.random()<(vt?.65:.42)){let J=R[S++%R.length];J.life=J.span=(vt?.18:.24)+Math.random()*.18,J.origin.copy(K.end),J.drift.copy(K.n).multiplyScalar((vt?.48:.26)+Math.random()*.3),J.drift.x+=(Math.random()-.5)*(vt?.78:.52),J.drift.y+=vt?.45:.32,J.scale=(vt?.1:.075)+Math.random()*.09,J.o.visible=!0}let It=K.path[Math.max(0,K.pieces-1)],ct=Te().subVectors(K.end,It).normalize(),Ut=vt?1.55:1,Xt=ct.addScaledVector(K.n,-ct.dot(K.n)).multiplyScalar((1.05+Math.random()*.85)*Ut);Xt.x+=(Math.random()-.5)*1.45*Ut,Xt.z+=(Math.random()-.5)*1.45*Ut,Xt.y+=(.28+Math.random()*.92)*Ut,Xt.addScaledVector(K.n,(.72+Math.random()*.95)*Ut),Xt.dot(K.n)<0&&Xt.reflect(K.n);let Zt=at&&Math.random()<.38?Mr:Math.random()>.45?"#e2faf6":"#85d4df";Z(K.end,Xt,Zt,(vt?.014:.011)+Math.random()*.02,.34+Math.random()*.4)}function Lt(K,at,St,vt,It){j.copy(vt).sub(St);let ct=j.length();Rt.position.copy(St).lerp(vt,.5),Rt.quaternion.setFromUnitVectors(dr,j.multiplyScalar(1/Math.max(1e-4,ct))),Rt.scale.set(It,ct,It),Rt.updateMatrix(),K.setMatrixAt(at,Rt.matrix)}function Jt(K,at){Mr=K||"#a67b52",uc=at||"rgba(154,100,60,.57)"}function Qt(K,at,St,vt,It=No){No=It;let ct=It==="jet",Ut=It==="foam";Ei=Ge.damp(Ei,St?1:0,St?26:18,K),!St&&Ei<.03&&(ds=!1);let Xt=Ei>.03;if(s.visible=m.visible=Xt,Xt&&(f.visible=It==="shower",g.visible=ct,x.visible=Ut,s.position.copy(Wt),s.quaternion.setFromUnitVectors(dr,bt),s.scale.setScalar(Ei),m.position.copy(Wt).addScaledVector(bt,-.45*Ei),m.scale.setScalar(Ei)),e&&(y.visible=St&&wn.kind==="body",y.visible)){y.position.copy(wn.point).addScaledVector(wn.normal,.016),y.quaternion.setFromUnitVectors(dr,wn.normal);let J=1+.14*Math.sin(at*(ct?36:22)),Ft=ct?.17:Ut?.25:.28;y.scale.setScalar(Ft*J),v.color.set(ct?"#b8f7ff":Ut?"#ffe8f5":"#d6fff5"),v.opacity=ct?.44:.28}for(let J of R){if(J.life-=K,J.life<=0){J.o.visible=!1;continue}let Ft=J.span-J.life,re=Ft/J.span;J.o.position.copy(J.origin).addScaledVector(J.drift,Ft),J.o.scale.setScalar(J.scale*(.85+1.55*re)),J.o.material.opacity=.34*Math.sin(Math.PI*re)}if(P.count=0,U.count=0,yt.visible=St&&!Ut&&e,St){if(E.color.set(ct?"#9ef1ff":Ut?"#ffffff":"#aadce5"),E.opacity=ct?.74:Ut?.34:.48,A.color.set(ct?"#ffffff":Ut?"#fff0fa":"#e0fbff"),yt.visible){let re=1.05;for(let Fe of pt)Fe.pieces&&(re=Math.min(re,Fe.start.distanceTo(Fe.end)*.65));let Yt=ct?.055+re*.045:.11+re*.11;yt.position.copy(Wt).addScaledVector(bt,re*.5),yt.quaternion.copy(s.quaternion),yt.scale.set(Yt,re,Yt),ie.opacity=ct?.68:.48,gt.offset.y=-at*(ct?6.8:4)}let J=ct?7:Ut?9:rs;Gi+=K*(ct?140:Ut?44:108);let Ft=Math.min(14,Math.floor(Gi));Gi-=Math.floor(Gi);for(let re=0;re<J;re++){let Yt=pt[re];if(!Yt.pieces)continue;let qe=(ct?re===0?.032:.011:Ut?re===0?.014:.008:re===0?.013:.0072)*(1+.16*Math.sin(re+at*28));for(let ue=0;ue<Yt.pieces;ue++)Lt(P,P.count++,Yt.path[ue],Yt.path[ue+1],qe*(1-ue*.12));let ke=ct?4:Ut?2:3;for(let ue=0;ue<ke;ue++){let Bo=(at*((ct?4.8:2.9)+re%4*.18)+re*.618+ue/ke)%1*Yt.pieces,ps=Math.min(Yt.pieces-1,Math.floor(Bo)),br=Bo-ps;rt.copy(Yt.path[ps]).lerp(Yt.path[ps+1],br),tt.copy(Yt.path[ps]).lerp(Yt.path[ps+1],Math.min(1,br+(ct?.3:.2))),U.count<rs*3+6&&Lt(U,U.count++,rt,tt,qe*(ct?1.55:1.38))}}for(let re=0;re<Ft;re++){let Yt=pt[Math.floor(Math.random()*J)];Yt&&Yt.kind!=="air"&&(kt(Yt,vt&&Yt.kind==="body",It),!Ut&&at-Fo>.068&&(Yt.kind==="pool"?D(Yt.end):Yt.kind!=="body"&&V(Yt.end,Yt.n,!1),Fo=at))}P.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=!0}let Zt=0;for(let J of pe){if(J.life<=0)continue;J.life-=K,J.v.y-=K*5.8,J.p.addScaledVector(J.v,K);let Ft=Yb(J.p);if(J.p.y<=Ft&&J.v.y<0){J.life=0,J.p.y=Ft+.004,Ft<0?Math.random()<.22&&D(J.p):Math.random()<.16&&V(J.p,dr,J.color===Mr);continue}Rt.position.copy(J.p),Rt.quaternion.setFromUnitVectors(dr,j.copy(J.v).normalize());let re=J.size*Math.min(1,Math.max(0,J.life)*9);Rt.scale.set(re,re*(1.3+Math.min(1,J.v.length()*.26)),re),Rt.updateMatrix(),N.setMatrixAt(Zt,Rt.matrix),N.setColorAt(Zt++,k.set(J.color))}if(N.count=Zt,Zt&&(N.instanceMatrix.needsUpdate=!0,N.instanceColor.needsUpdate=!0),Zt=0,St&&It==="foam"&&X&&wn.kind==="body"&&at-et>.12){et=at;let J=pt[Math.floor(Math.random()*9)];if(J.kind==="body"){let Ft=G(J.end,Te(),.045+Math.random()**2*.095,2.8+Math.random()*1.8);Ft.anchor=X.worldToLocal(J.end.clone().addScaledVector(J.n,.015)),Ft.slide=.2}}for(let J of Vn){if(J.life<=0)continue;if(J.life-=K,J.anchor&&X){if(St&&It!=="foam"&&wn.kind==="body"&&wn.point.distanceToSquared(J.p)<.15){J.life=0;continue}J.slide-=K,J.slide<=0&&(J.slide=.16,Q.set(0,-1,0).applyQuaternion(X.getWorldQuaternion(Rt.quaternion).invert()),it.copy(J.anchor).addScaledVector(Q,.018),X.geometry.boundsTree.closestPointToPoint(it,st),J.anchor.copy(st.point)),J.p.copy(J.anchor),X.localToWorld(J.p)}else J.v.multiplyScalar(Math.exp(-K*2.2)),J.v.y+=K*.85,J.p.addScaledVector(J.v,K),J.p.x+=Math.sin(at*4.2+J.phase)*K*.26,J.p.z+=Math.cos(at*3.6+J.phase)*K*.2;let Ft=1-Math.max(0,J.life)/J.span,re=Math.min(1,Ft*6),Yt=Ft>.88?1+(Ft-.88)*2.6:1,Fe=1+.09*Math.sin(at*8.5+J.phase),qe=J.r*re*Yt;Rt.position.copy(J.p),Rt.quaternion.copy(q),Rt.scale.set(qe*Fe,qe/Fe,qe*Fe),Rt.updateMatrix(),ot.setMatrixAt(Zt,Rt.matrix),ot.setColorAt(Zt++,k.set(J.color))}ot.count=Zt,Zt&&(ot.instanceMatrix.needsUpdate=!0,ot.instanceColor.needsUpdate=!0),Zt=0;for(let J of Gn){if(J.life<=0)continue;J.life-=K,J.v.multiplyScalar(Math.exp(-K*1.9)),J.v.y-=K*.95,J.p.addScaledVector(J.v,K),J.rot+=J.spin*K;let Ft=Math.max(0,J.life)/J.span,re=.55+.45*Math.sin(at*24+J.rot),Yt=J.size*Math.min(1,Ft*3.2)*re;Rt.position.copy(J.p),Rt.rotation.set(J.rot*.5,J.rot,J.rot*.3),Rt.scale.setScalar(Yt),Rt.updateMatrix(),_t.setMatrixAt(Zt,Rt.matrix),_t.setColorAt(Zt++,k.set(J.color))}_t.count=Zt,Zt&&(_t.instanceMatrix.needsUpdate=!0,_t.instanceColor.needsUpdate=!0),Zt=0;for(let J of ve){if(J.life+=K,J.life>=J.span)continue;Rt.position.copy(J.p),Rt.position.y=-.049,Rt.quaternion.identity();let Ft=J.life/J.span,re=.055+Ft*.42;Rt.scale.set(re,1,re*.88),Rt.updateMatrix(),Tt.setMatrixAt(Zt,Rt.matrix),Tt.setColorAt(Zt++,k.set("#defff1").multiplyScalar(1-Ft*.67))}Tt.count=Zt,Zt&&(Tt.instanceColor.needsUpdate=Tt.instanceMatrix.needsUpdate=!0),Zt=0;for(let J of ee){if(J.age+=K,J.age>7)continue;Rt.position.copy(J.p).addScaledVector(J.n,.005),Rt.quaternion.setFromUnitVectors(dr,J.n);let Ft=J.size*Math.min(1,7-J.age);Rt.scale.set(Ft,1,Ft*.79),Rt.updateMatrix(),xe.setMatrixAt(Zt,Rt.matrix),xe.setColorAt(Zt++,k.set(J.dirty?Mr:"#b4c4bc"))}xe.count=Zt,Zt&&(xe.instanceColor.needsUpdate=xe.instanceMatrix.needsUpdate=!0)}function qt(K){Et(K,28,1.35),ft(K,26,1.25);for(let at=0;at<36;at++){let St=at*fd;Z(K,new L(Math.cos(St)*1.5,1.45+Math.random()*1.55,Math.sin(St)*1.5),["#fad487","#f0aa9a","#c3ebe0"][at%3],.022+Math.random()*.024,1.1)}}return{clearFoam(){Uo=0,Vn.length=0,ot.count=0,X=null},aimAt:fh,frame:Qt,celebrate:qt,sparkle:Et,burstBubbles:ft,setGuestColors:Jt,shots:pt,primaryHit:wn,prepare:C}}var Pt=i=>document.getElementById(i),Xe=Pt("view"),Pd=Pt("stage"),cs=Ge.clamp,Qe=(i=0,t=0,e=0)=>new L(i,t,e),ls=zu.map(i=>i.id),sc;try{sc=new URLSearchParams(location.search)}catch{sc=new URLSearchParams}var Ne,Yu=Math.min(devicePixelRatio,1.65),Ha=0,Hu=0;if(sc.get("compat")==="1")Ne=new Ga(Xe);else try{Ne=new du({canvas:Xe,antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{Ne=new Ga(Xe)}Ne.isWebGLRenderer&&(Ne.setPixelRatio(Yu),Ne.shadowMap.enabled=!0,Ne.shadowMap.autoUpdate=!1,Ne.shadowMap.needsUpdate=!0,Ne.shadowMap.type=xl,Ne.outputColorSpace=Be,Ne.toneMapping=wl,Ne.toneMappingExposure=1.12);var wi=new Kr;wi.background=new jt("#a4d6ce");var De=new Ks(-3,3,2,-2,.1,55);De.position.set(0,4.74,18);De.lookAt(0,1.19,0);De.updateMatrixWorld();wi.add(new ya("#fff2d9","#c7ad9a",1.78));var fs=new no("#fff1d7",2.55);fs.position.set(-3.6,6.5,4.5);fs.target.position.y=.65;fs.castShadow=!0;Object.assign(fs.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-4.5,near:.1,far:16});fs.shadow.mapSize.set(512,512);fs.shadow.bias=-36e-5;fs.shadow.normalBias=.017;wi.add(fs,fs.target);var eg=new no("#e9faff",1.28);eg.position.set(3,3,-2.2);wi.add(eg);var yr=Ne.isWebGLRenderer?ld(wi):null,_d=!1,yd=!1,H0="",Wa=null,dd=new Map;function $b(){_d||!yr||(_d=!0)}function Kb(){if(!_d)return;let i=we.width/we.height,t=i<.8?"near":i<1.36?"middle":"wide",[e,n]=t==="near"?[5,9]:t==="middle"?[7,7]:[15,6];if(H0!==t){if(H0=t,!dd.has(t)){let o=new xa().load("art/courtyard-"+t+".webp");o.colorSpace=Be,dd.set(t,o)}Wa=dd.get(t)}if(!Wa.image?.width)return;yd||(yr.useBackdrop(),Ne.shadowMap.enabled=!1,yd=!0),wi.background=Wa;let s=(De.right-De.left)/(e*Us),r=(De.top-De.bottom)/(n*Us);Wa.repeat.set(s,r),Wa.offset.set((1-s)/2,(1-r)/2)}var Io=yr||ld(new Kr),Kn=G0(wi,Io,!!yr),Ie=V0();R0(["art/guest-pig.png","art/guest-rabbit.png","art/guest-bear.png","art/guest-capybara.png","art/shower.png","art/jet.png","art/foam.png","art/next.png","art/recenter.png","art/lens.png","art/replay.png","art/bell.png"]);var Fi=new Map,fe=ls.includes(sc.get("animal"))?sc.get("animal"):"pig",Kt=null,pr=null,Rn=null,ge=null,Ku=null,vr=null,Oi=null,We=null,as=null,oi=null,bn=null,pd=!1,rc=new Ye().setFromAxisAngle(Qe(0,1,0),.58),ng=new Ye().setFromAxisAngle(Qe(0,1,0),.42),Ja=rc.clone(),Mi=rc.clone(),W0=new Ye,X0=new Yn(0,0,0,"XYZ"),q0=new Ye,Y0=new Ye,Xa=Qe(),Us=1,Ai=1,ig=0,$e="shower",Sn=!1,Tn=!1,Qu=0,ai=1,kn=1,ju=-1,md=.72,Z0=0,ja=new Float32Array(5),Ni=new Float32Array(5),th=new Uint8Array(5),Zu=0,vd=0,Ao=new Map,ci=null,Qn=null,gr=3,xr=3,$a="pat",sg=1,Dd=0,rg=1,Ld=0,og="",Md=0,ah=!1,eh="mouse",bi=0,zi=0,bd=0,Sd=0,tc=0,Bi=null,J0=performance.now(),on=0,Ka=0,ag=0,Ju=-10,Si=null,Co=0,$0=-10,ec=!0,cg=Pt("lesson"),Qb,jb;function Po(){clearTimeout(Qb),clearTimeout(jb),cg.hidden=!0}function tS(){cg.hidden=!0}var Ke=new Map,lg=160,vi=null,us=!1,Ns=!0,oc=new Qs;oc.firstHitOnly=!0;var nh=new At,Fs=Qe(),gd=Qe(),qa=Qe(),Td=new Ye,pn=Qe(),Ro=new pi,Wu=Qe(),Xu=Qe(),K0=Qe(),Ud=Qe(0,0,-1).applyQuaternion(De.quaternion).normalize(),nc=Qe(0,1,0).applyQuaternion(De.quaternion).normalize(),ug=Qe(1,0,0).applyQuaternion(De.quaternion).normalize(),we,xd=4;function ch(){if(we=Xe.getBoundingClientRect(),!we.width||!we.height)return;let i=we.width/we.height;Io.layout(i),Io.contact.parent.updateMatrixWorld(!0),Kn.prepare(i),xd=Math.max(3.66,3.22/i),De.left=-xd*i/2,De.right=-De.left,De.top=xd/2,De.bottom=-De.top,De.zoom=Us,De.updateProjectionMatrix(),Ne.setSize(we.width,we.height,!1),Ne.isWebGLRenderer&&(Ne.shadowMap.needsUpdate=!0)}new ResizeObserver(ch).observe(Pd);window.addEventListener("resize",ch);ch();var de=Um({async start(i){Ti(),Kt&&fe===i.guest?rh():await lh(i.guest),Pt("guests").disabled=!0},free(){Ti(),Pt("guests").disabled=!1,rh()},onFail(){Ti(),Pt("dock").hidden=!0,Pt("target-ring").hidden=!0,Pt("seek").hidden=!0,Si=null},onMenu(){Po(),Ti(),Pt("choices").hidden=!0,Pt("guests").setAttribute("aria-expanded","false")}}),ih=[],qu=[],ic=[],Ya=[],Za=[],_r=.5,$u=new Map,hg=(i,t,e)=>i+t*64+e*4096,Qa=new Int8Array(0),Eo=new Float32Array(0),wd=new Ye(0,0,0,0),Ad,mr,Ed,os;function eS(){let i=Rn.index.array;mr=new Uint32Array(ge.count+1);for(let n=0;n<i.length;n++)mr[i[n]+1]++;for(let n=1;n<=ge.count;n++)mr[n]+=mr[n-1];let t=mr.slice();Ad=new Uint32Array(i.length),Ed=new Float32Array(i.length),os=new Float32Array(ge.count);for(let n=0;n<i.length;n+=3)for(let s=0;s<3;s++){let r=i[n+s],o=i[n+(s+1)%3],a=t[r]++;Ad[a]=o,Ed[a]=Math.hypot(ge.getX(r)-ge.getX(o),ge.getY(r)-ge.getY(o),ge.getZ(r)-ge.getZ(o))}$u.clear(),ih.length=0,Qa=new Int8Array(ge.count),Eo=new Float32Array(ge.count),wd.set(0,0,0,0);let e=Math.max(12,Math.floor(ge.count/360));for(let n=0;n<ge.count;n++){n%e===0&&ih.push(Qe().fromBufferAttribute(ge,n));let s=hg(Math.floor(ge.getX(n)/_r),Math.floor(ge.getY(n)/_r),Math.floor(ge.getZ(n)/_r)),r=$u.get(s);r||(r=[],$u.set(s,r)),r.push(n)}}function nS(i,t,e){let n=Math.ceil(t/_r),s=Math.floor(i.x/_r),r=Math.floor(i.y/_r),o=Math.floor(i.z/_r);for(let a=o-n;a<=o+n;a++)for(let c=r-n;c<=r+n;c++)for(let l=s-n;l<=s+n;l++){let u=$u.get(hg(l,c,a));if(u)for(let h=0;h<u.length;h++)e(u[h])}}function sh(i,t,e=1){if(!i&&!t)return;let n=4.6*e/Math.max(240,Math.min(we.width,we.height));q0.setFromAxisAngle(nc,i*n),Y0.setFromAxisAngle(ug,t*n),Mi.premultiply(q0).premultiply(Y0).normalize(),ig+=Math.abs(i)+Math.abs(t)}function fg(){Mi.copy(rc),Ai=1,Ie.haptic(8,30)}function ki(i,t=!1,e=2.4){let n=Pt("notice");n.textContent=i,n.classList.toggle("celebrate",t),t&&(n.style.animation="none",n.offsetWidth,n.style.animation=""),ag=on+e}function dg(){let i=wo[fe];Pt("guest-label").textContent=de.level?i.name:"\u6362\u52A8\u7269";for(let e of Pt("choices").querySelectorAll("button"))e.setAttribute("aria-pressed",String(e.dataset.animal===fe));let t=ls[(ls.indexOf(fe)+1)%ls.length];Pt("next-label").textContent="\u6D17"+wo[t].name,Pt("next-guest").setAttribute("aria-label","\u4E0B\u4E00\u4F4D\u5BA2\u4EBA\uFF1A"+wo[t].name)}function iS(i){try{if(location.protocol!=="http:"&&location.protocol!=="https:")return;let t=new URL(location.href);t.searchParams.set("animal",i),history.replaceState(null,"",t.pathname+t.search+t.hash)}catch{}}async function lh(i,t=!1){if(!(!ls.includes(i)||pd)&&(Pt("choices").hidden=!0,Pt("guests").setAttribute("aria-expanded","false"),!(Kt&&i===fe))){pd=!0,Pt("order-badge").disabled=!0;try{Ti();let e=Fi.get(i);if(!e){let n=await U0(i);e={pig:n,towel:z0(n)},Fi.set(i,e)}if(bn&&wi.remove(bn),fe=i,{pig:Kt,towel:pr}=e,{g:Rn,p:ge,n:Ku,skin:vr,weights:Oi,dirt:We,wetness:as,lather:oi,group:bn}=Kt,Fi.delete(i),Fi.set(i,e),Fi.size>3){let n=Fi.keys().next().value,s=Fi.get(n);Fi.delete(n);let r=new Set;for(let o of Fi.values())o.pig.group.traverse(a=>{r.add(a.geometry);for(let c of[].concat(a.material||[]))r.add(c)});s.pig.group.traverse(o=>{for(let a of[o.geometry].concat(o.material||[]))a&&!r.has(a)&&(a.dispose(),r.add(a))})}wi.add(bn),yr||(Ne.pig=Kt),Kn.setGuestColors(Kt.config.mudSplash,Kt.config.mudPuddle),dg(),iS(i),eS(),rh(),t&&ki(`${Kt.config.name}\u6765\u6CE1\u6FA1\u5566 \xB7 ${Kt.config.mudName}`),Fi.size===1&&C0(ls.slice(0,2),fe)}finally{pd=!1,Pt("order-badge").disabled=!1}}}function rh(){if(Kt){dg(),Kn.clearFoam(),Pd.classList.remove("clean"),xr=gr=3,Ld=0,Dd=0,Co=0,Kt.scanPulse.value=0,Kt.cleanFlash.value=0,Z0++,Z0>1&&(md=(md+1.94)%6.28),Sn=!1,Tn=!1,Qu=0,Si=null,vd=0,Ao.clear(),kn=ai=0,ju=-1,ig=0,Ja.copy(rc),Mi.copy(rc),Ai=Us=1,as.fill(0),oi.fill(0),ja.fill(0),Ni.fill(0),th.fill(0),Zu=0;for(let i=0;i<ge.count;i++){let t=de.level,e=L0(ge.getX(i),ge.getY(i),ge.getZ(i),t?t.id*.71:md,fe),n=t?!t.parts||t.parts.includes(Kt.partIds[i])?Math.max(0,e-(1-t.density)*.42)*t.density:0:e;We[i]=n;let s=Oi[i]*n;ai+=s;let r=Kt.partIds[i];ja[r]+=s,Ni[r]+=s}for(let i=0;i<5;i++)ja[i]<ai*.015&&(th[i]=1);kn=ai,Rn.attributes.wetness.needsUpdate=!0,Rn.attributes.lather.needsUpdate=!0,Rn.attributes.grime.needsUpdate=!0,Pt("win").hidden=!0,Pt("dock").hidden=!1,Pt("seek").hidden=!0,Pt("recenter").hidden=!0,Pt("target-ring").hidden=!0,Pt("notice").textContent="",hh("shower",!0),uh(),mg(.05),Do()}}function uh(i=null){let t=ai>0?100*(1-kn/ai):100,e=Sn?100:i!==null?i:Math.min(99,Math.floor(t+1e-7));e!==ju&&(ju=e,Pt("percent").innerHTML=e+"<small>%</small>",Pt("fill").style.setProperty("--amount",e),document.querySelector(".track").setAttribute("aria-valuenow",e),Pt("seek").hidden=Sn||Tn||e<65)}function Q0(){Sn||Tn||(de.freeze(),Tn=!0,Qu=0,Si=null,Pt("target-ring").hidden=!0,Pt("seek").hidden=!0,Pt("recenter").hidden=!0,Do(),Mi.copy(ng),Ai=1,ki("\u2728 \u95EA\u4EAE\u6536\u5C3E\u51B2\u51C0\u4E2D\u2026",!0,1.5),Ie.chime(4))}function sS(){Sn=!0,Tn=!1,kn=0,We.fill(0),oi.fill(0),Rn.attributes.grime.needsUpdate=!0,Rn.attributes.lather.needsUpdate=!0,Kt.scanPulse.value=0,Kt.cleanFlash.value=.7,Do(),Si=null,Pt("target-ring").hidden=!0,Mi.copy(ng),Ai=1,Ju=on,Kn.celebrate(bn.position.clone().add(Qe(0,.56,0))),Ie.win(),ki(`\u{1F389} ${Kt.config.name}\u9999\u55B7\u55B7\u51FA\u6D74\u5566\uFF01`,!0,3.2),Pt("win").hidden=!1,Pd.classList.add("clean"),Pt("dock").hidden=!1;let i=de.level?"\u91CD\u73A9\u672C\u5173":"\u518D\u6D17\u4E00\u6B21";if(Pt("again").querySelector("span").textContent=i,Pt("again").setAttribute("aria-label",i),Pt("win-title").textContent=de.level?"\u7B2C "+de.level.id+" \u5173\u901A\u8FC7\uFF01":"\u6D17\u5E72\u51C0\u5566\uFF01",de.level){ki(de.award(),!0,4);let t=de.level.id===20?"\u67E5\u770B\u5168\u90E8\u5173\u5361":"\u8FDB\u5165\u7B2C "+(de.level.id+1)+" \u5173";Pt("next-label").textContent=t,Pt("next-guest").setAttribute("aria-label",t)}Pt("seek").hidden=!0,Pt("recenter").hidden=!0,Po(),uh(100)}function hh(i,t=!1){if(!(i!==null&&!["shower","jet","foam"].includes(i))){i!==$e&&Ti(),Ns||de.step(performance.now(),i),$e=i;for(let e of document.querySelectorAll(".tools .tool"))e.setAttribute("aria-pressed",String(e.dataset.tool===i));Pt("put-down").hidden=i===null,Pt("hand-text").textContent={shower:"\u82B1\u6D12\u5728\u624B \xB7 \u6309\u4F4F\u51B2\u6C34\uFF0C\u677E\u624B\u505C",jet:"\u9AD8\u538B\u6C34\u67F1 \xB7 \u6309\u4F4F\u51B2\u987D\u6CE5\uFF0C\u677E\u624B\u505C",foam:"\u6CE1\u6CE1\u6D74 \xB7 \u6309\u4F4F\u6253\u6CE1\uFF0C\u518D\u6362\u82B1\u6D12"}[i]||"\u7A7A\u624B \xB7 \u70B9\u52A8\u7269\u62CD\u62CD\uFF0C\u70B9\u4E0B\u65B9\u5DE5\u5177\u62FF\u8D77",Pt("cursor").dataset.tool=i||"hand",Ns||Ie.water(!0,i),t||Ie.haptic(7,30)}}function Do(){de.step(performance.now(),null),ah=!1,Bi=null,Ns=!0,ec=!0,Ie.water(!1),Pt("cursor").hidden=!0,Ka=0}function rS(i){eh=i.pointerType,we=Xe.getBoundingClientRect(),bd=bi,Sd=zi,bi=i.clientX-we.left,zi=i.clientY-we.top-(eh==="touch"?Math.min(34,we.height*.056):0)}function ac(i,t){return!vr||!we.width?null:(nh.set(i/we.width*2-1,1-t/we.height*2),oc.setFromCamera(nh,De),oc.intersectObject(vr,!1)[0]||null)}function j0(i,t){let e=ac(i,t);if(e)return e;let n=eh==="touch"?14:6;for(let[s,r]of[[n,0],[-n,0],[0,n],[0,-n]]){let o=ac(i+s,t+r);if(o)return o}return null}function pg(i){return i.y>.62&&Math.abs(i.x)>.2?"ear":i.z>.72?"face":i.z<-.68?"tail":"flank"}function Fd(i,t){if(!Kt)return;Md=Math.floor(Math.random()*3),og=i,$a=i,sg=Math.random()<.5?-1:1,rg=(t?1.35:1)*(.84+Math.random()*.34),xr=.018,t&&(gr=0,Ie.haptic(14,40)),Dd=on+1.45+Math.random()*1.3,Ie.voice(fe,i,t);let e=Kt.config.name,n=i==="face"?fe==="capybara"?"\u6DE1\u5B9A\u5730\u772F\u4E86\u772F\u773C":fe==="bear"?"\u772F\u773C\u626D\u4E86\u626D\u5934":fe==="rabbit"?"\u8F7B\u8F7B\u6296\u4E86\u6296\u9F3B\u5C16":"\u54FC\u54FC\u5730\u6643\u4E86\u6643\u9F3B\u5B50":i==="ear"?"\u6296\u4E86\u6296\u5C0F\u8033\u6735":i==="tail"?"\u5F00\u5FC3\u5730\u626D\u4E86\u626D\u5C41\u80A1":fe==="rabbit"?"\u8F6F\u7CEF\u5730\u5F39\u8DF3\u4E86\u4E00\u4E0B":fe==="capybara"?"\u4F5B\u7CFB\u5730\u7A33\u7A33\u6643\u4E86\u6643":fe==="bear"?"\u6162\u60A0\u60A0\u5730\u6447\u4E86\u6447":"\u5F00\u5FC3\u5730\u6643\u4E86\u6643";Pt("mood").textContent=e+(t&&fe==="lamb"?"\u8E2E\u8D77\u5C0F\u8E44\uFF0C\u5F39\u4E86\u4E24\u4E0B":t&&fe==="panda"?"\u6643\u7740\u73AF\u5C3E\u6B6A\u8FC7\u5934":t&&fe==="ginger"?"\u8E66\u8D77\u6765\u55C5\u4E86\u55C5":t&&fe==="dumpling"?"\u9F13\u8D77\u8138\u988A\u6643\u4E86\u6643":n)}function mg(i){if(!Kt)return;let t=1-Math.exp(-i*14);Ja.slerp(Mi,t),Ja.angleTo(Mi)<2e-4&&Ja.copy(Mi),Us+=(Ai-Us)*t,De.zoom=Us,De.updateProjectionMatrix();let e=Math.round(Us*100)+"%";Xe.getAttribute("aria-description")!==e&&Xe.setAttribute("aria-description",e),xr+=i,gr+=i;let n=fe==="rabbit"?24:fe==="bear"?13:fe==="capybara"?11:19,s=fe==="bear"||fe==="capybara"?4.8:5.8,r=rg*Math.exp(-xr*s)*Math.sin(xr*(n+Md*3)),o=$a==="face",a=$a==="ear",c=r*sg;X0.set(r*(o?.19:.065),c*(o?.12:$a==="tail"?.18:.032),c*(a?.17:fe==="panda"?.13:.075),"XYZ"),W0.setFromEuler(X0),bn.quaternion.copy(Ja).multiply(W0),Kt.earFlex.value=c*(fe==="rabbit"?.2:fe==="bear"?.065:fe==="capybara"?.045:.1);let l=gr<.85?cs(r*.11,-.13,.13):0;bn.scale.set(1-l*.43,1+l,1-l*.43);let u=1,h=1,f=-1,d=1,g=-1,x=bn.quaternion;for(let R=0;R<ih.length;R++)pn.copy(ih[R]).multiply(bn.scale).applyQuaternion(x),pn.y<u&&(u=pn.y),pn.x<h&&(h=pn.x),pn.x>f&&(f=pn.x),pn.z<d&&(d=pn.z),pn.z>g&&(g=pn.z);if(pr.visible=Sn,Sn){let R=cs((on-Ju-.18)*3.8,0,1),S=1-Math.pow(1-R,3),M=pr.userData.restY??.78,E=pr.userData.restRotZ??-.04;pr.scale.setScalar(Math.max(.001,S)),pr.position.y=M+(1-S)*.25,pr.rotation.z=E+.16*(1-S)}let m=Sn?Math.max(0,Math.sin((on-Ju)*10))*Math.max(0,1-(on-Ju)*.65)*.22:0,p=fe==="rabbit"?Math.max(0,r)*.16:fe==="pig"&&$a==="flank"?Math.max(0,r)*.04:0,v={rabbit:.26,ginger:.24,lamb:.23,panda:.13,dumpling:.09,bear:.07,capybara:.035,pig:.14}[fe],y=p+Math.max(0,r)*v*(gr<.8?1:.27);Kt.sniff.value=r*(o?fe==="rabbit"?.032:.048:.009),bn.position.set(0,.17-u+m+y,0),bn.updateMatrixWorld(!0),Td.copy(x).invert();let _=Math.pow(Math.max(0,Math.cos(on*1.35+1.7)),110),b=Math.min(.9,(Bi&&ah?.28:0)+(Sn?.25:0)+(xr<.34?o?.65:.36:0));for(let R of Kt.eyes)R.scale.y=Math.max(.13,1-.86*_-b*(1-_)+(gr<.18&&Md===1?.48:0));if(Io.tick(on),Io.contact.parent.updateMatrixWorld(!0),yr){let R=(h+f)*.5,S=(d+g)*.5,M=cs((f-h)*.58,.72,1.35),E=cs((g-d)*.58,.72,1.35);yr.updateContact(R,S,M,E,m+y)}Xa.set(0,0,1).applyQuaternion(Mi);let T=Math.round(Ge.radToDeg(Ge.euclideanModulo(Math.atan2(Xa.x,Xa.z)-.58+Math.PI,2*Math.PI)-Math.PI));String(T)!==hs.getAttribute("aria-valuenow")&&hs.setAttribute("aria-valuenow",T),Xa.set(0,1,0).applyQuaternion(Mi);let w=Xa.y<.88||Math.abs(Ai-1)>.14;Pt("recenter").hidden=Sn||Tn||!w}function oS(i){nh.set(bi/we.width*2-1,1-zi/we.height*2),oc.setFromCamera(nh,De);let t=Kn.aimAt(oc.ray,vr,ug,nc,Ud,on,$e,i);if(Bi=t.primary.kind==="body"?t.primary:t.shots.find(e=>e.kind==="body")||null,Bi){Fs.copy(Bi.point||Bi.end),vr.worldToLocal(Fs),Kt.hit.value.copy(Fs);let e=pg(Fs);(on>Dd||e!==og&&(e==="face"||e==="ear")&&xr>.55)&&Fd(e,!1)}}function aS(i,t){let e=0;Ya.length=Za.length=0;let n=$e==="jet"?.3:.24;for(let s=0;s<ic.length;s++){let r=ic[s];os[r]===0&&Za.push(r),os[r]=n,Ya.push(r)}for(let s=0;s<Ya.length;s++){let r=Ya[s],o=os[r];for(let a=mr[r];a<mr[r+1];a++){let c=Ad[a],l=o-Ed[a];l<=os[c]+.014||(os[c]===0&&Za.push(c),os[c]=l,Ya.push(c))}}for(let s=0;s<Za.length;s++){let r=Za[s],o=Math.min(We[r],i*8.5*t*os[r]/n);if(os[r]=0,o>0){We[r]-=o;let a=Oi[r]*o;e+=a,Ni[Kt.partIds[r]]=Math.max(0,Ni[Kt.partIds[r]]-a),as[r]=Math.min(1,as[r]+i*4)}}return e}function cS(){for(let i=0;i<5;i++)if(!(th[i]||ja[i]<=0)&&Ni[i]/ja[i]<=.07){th[i]=1;let t=0;for(let n=0;n<ge.count;n++)Kt.partIds[n]===i&&We[n]>0&&(t+=Oi[n]*We[n],We[n]=0);t>0&&(kn=Math.max(0,kn-t),Ni[i]=0,Rn.attributes.grime.needsUpdate=!0),Ie.chime(Zu),Zu++;let e=Kt.partCenters[i].clone().applyMatrix4(bn.matrixWorld);Kn.sparkle(e,18,1.08),Kt.cleanFlash.value=.65,Fd(i===0?"face":i===1?"ear":i===4?"tail":"flank",!1),ki(`\u2728 ${D0[i]}\u6D17\u5E72\u51C0\u5566\uFF01(${Zu}/5)`,!0,2.2)}}function lS(i){let t=Kn.primaryHit,e=t.kind!=="air"?t.kind:Kn.shots[0].kind;if(!Bi){Ie.modulate(e,tc,$e,!1);return}gd.copy(Ud).negate().applyQuaternion(Td).normalize(),wd.angleTo(bn.quaternion)>2e-4&&(Qa.fill(0),wd.copy(bn.quaternion));let n=Rn.boundsTree,s=$e==="jet",r=$e==="foam",o=s?.31:r?.49:.46,a=0,c=0,l=!1,u=!1;qu.length=0,ic.length=0;let h=[];t.kind==="body"&&h.push({pos:t.point,norm:t.normal,r:o});let f=s||r?3:6;for(let d=1;d<Kn.shots.length&&h.length<=f;d++){let g=Kn.shots[d];g.kind==="body"&&h.push({pos:g.end,norm:g.n,r:o*.58})}for(let d=0;d<h.length;d++){let g=h[d];Wu.copy(g.pos),vr.worldToLocal(Wu),K0.copy(g.norm).applyQuaternion(Td).normalize();let x=g.r*g.r;nS(Wu,g.r,m=>{if(!r&&We[m]<=0&&oi[m]<=0&&as[m]>=.98&&(kn/ai>.3||m%29!==0))return;Xu.fromBufferAttribute(ge,m);let p=Xu.distanceToSquared(Wu);if(p>=x||(qa.fromBufferAttribute(Ku,m),qa.dot(K0)<-.05))return;let v=1-p/x;v<=Eo[m]||(Eo[m]===0&&qu.push(m),Eo[m]=v)})}for(let d=0;d<qu.length;d++){let g=qu[d],x=Eo[g];if(Eo[g]=0,qa.fromBufferAttribute(Ku,g),Xu.fromBufferAttribute(ge,g),!Qa[g]){let m=qa.dot(gd)>-.04;m&&(Ro.origin.copy(Xu).addScaledVector(qa,.005),Ro.direction.copy(gd),m=!n.raycastFirst(Ro,Ve,.002,4.2)),Qa[g]=m?1:-1}if(!(Qa[g]<0))if(r){let m=Math.min(1,oi[g]+i*5.2*(.35+.65*x));if(m!==oi[g]&&(oi[g]=m,l=!0),as[g]=Math.min(1,as[g]+i*2.5),u=!0,We[g]>0){let p=de.level?0:Math.min(We[g],i*1.4*x);We[g]-=p;let v=p*Oi[g];a+=v,Ni[Kt.partIds[g]]=Math.max(0,Ni[Kt.partIds[g]]-v)}}else{let m=s?2.2:1,p=oi[g]>.04,v=p?2.15:1;if(p){let y=Math.min(oi[g],i*(s?9.5:6.4)*(.35+.65*x));oi[g]-=y,c+=y*Oi[g]}if((kn/ai<.32||s)&&x>.25&&g%23===0&&ic.push(g),as[g]=Math.min(1,as[g]+i*(2.5+4.5*x)),u=!0,We[g]>0){let y=Math.min(We[g],i*8.4*m*v*(.24+.76*x));We[g]-=y;let _=y*Oi[g];a+=_,Ni[Kt.partIds[g]]=Math.max(0,Ni[Kt.partIds[g]]-_)}}}if(ic.length&&(a+=aS(i,s?2.2:1)),u&&(Rn.attributes.wetness.needsUpdate=!0),(l||c>0)&&(Rn.attributes.lather.needsUpdate=!0),c>1e-4&&de.mark("foam"),s&&(a>1e-4||u&&kn/ai<=.045)&&de.mark("jet"),c>.015){let d=Math.min(26,Math.max(8,Math.round(c*95)));Kn.burstBubbles(Bi.point||Bi.end,d,s?1.35:1.05),Ie.pop(c>.08),on-$0>2.8&&a>.01&&($0=on,ki(s?"\u{1F4A5} \u9AD8\u538B\u51B2\u6CE1 \xB7 \u5F3A\u529B\u878D\u6CE5\uFF01":"\u{1FAE7} \u6CE1\u6CE1\u878D\u6CE5 \xD72.15 \u7206\u88C2\uFF01",!0,1.8))}if(Ie.modulate("body",tc,$e,c>.006),s&&Ie.haptic(9,85),a<=0){de.level&&de.ready&&kn/ai<=.045&&Q0();return}if(Ld=on+.18,kn=Math.max(0,kn-a),Rn.attributes.grime.needsUpdate=!0,Si!==null&&We[Si]<.06){let d=Qe().fromBufferAttribute(ge,Si).applyMatrix4(bn.matrixWorld);Kn.sparkle(d,14,.85),Ie.pop(!0),Si=null,Pt("target-ring").hidden=!0}cS(),uh(),kn/ai<=.045&&(!de.level||de.ready)&&Q0()}function uS(){if(Sn||Tn||!Kt)return;if(de.level&&!de.ready&&kn/ai<=.045){let o=de.level.task==="foam";ki(o?"\u6413\u4E00\u56E2\u6CE1\uFF0C\u518D\u7528\u6C34\u51B2\u5F00":"\u7528\u9AD8\u538B\u5728\u8EAB\u4E0A\u51B2\u4E00\u4E0B",!0,3);return}Ie.init(),Ie.scan(),Co=2.8;let i=new Map;for(let o=0;o<ge.count;o++){if(We[o]<.03)continue;let a=`${Math.floor(ge.getX(o)*3)}/${Math.floor(ge.getY(o)*3)}/${Math.floor(ge.getZ(o)*3)}`,c=i.get(a);c||(c={key:a,mass:0,ids:[]},i.set(a,c)),c.mass+=Oi[o]*We[o],c.ids.push(o)}let t=[...i.values()].sort((o,a)=>a.mass/(1+(Ao.get(a.key)||0))-o.mass/(1+(Ao.get(o.key)||0))),e=Ud.clone().negate().normalize(),n=Qe(),s=Qe(),r=Qe();vd++;for(let o of t){let a=o.ids.sort((c,l)=>We[l]*Oi[l]-We[c]*Oi[c]);for(let c=0;c<Math.min(8,a.length);c++){let l=a[(c*Math.max(1,Math.floor(a.length/8))+(Ao.get(o.key)||0))%a.length];n.fromBufferAttribute(Ku,l).normalize(),s.fromBufferAttribute(ge,l);for(let u=0;u<=24;u++){if(!u)r.copy(n);else{let x=1-(u-.5)/12,m=Math.sqrt(Math.max(0,1-x*x)),p=u*2.39996+vd*.51;r.set(m*Math.cos(p),x,m*Math.sin(p)).normalize()}if(r.dot(n)<.25)continue;Ro.origin.copy(s).addScaledVector(r,4),Ro.direction.copy(r).negate();let h=Rn.boundsTree.raycastFirst(Ro,_n,0,5.2);if(!h||h.point.distanceToSquared(s)>6e-4)continue;let f=new Ye().setFromUnitVectors(r,e),d=Qe(0,1,0).applyQuaternion(f),g=d.clone().addScaledVector(e,-d.dot(e));if(g.lengthSq()>.04){g.normalize();let x=new Ye().setFromUnitVectors(g,nc),m=Qe().crossVectors(g,nc);(Math.abs(m.dot(e))>.001||g.dot(nc)>0)&&f.premultiply(x).normalize()}Ao.set(o.key,1+(Ao.get(o.key)||0)),Si=l,Mi.copy(f),Ai=1.02,ki("\u2728 \u5DF2\u9AD8\u4EAE\u9501\u5B9A\u6B8B\u6CE5\u4F4D\u7F6E\uFF01",!0,2.4);return}}}ki("\u2728 \u91D1\u5149\u9AD8\u4EAE\u5F00\u542F\uFF01\u7FFB\u4E00\u7FFB\u5C31\u80FD\u770B\u5230\u6B8B\u6CE5",!0,2.4)}function hS(i,t){let e=Pt("cursor");e.hidden=!1,e.dataset.tool=$e,e.style.left=i+"px",e.style.top=t+"px"}function Cd(){let i=[...Ke.values()];return{x:(i[0].x+i[1].x)/2,y:(i[0].y+i[1].y)/2,d:Math.hypot(i[1].x-i[0].x,i[1].y-i[0].y)}}function Rd(i){return i&&(i.moved||i.held)}function fS(i,t){t.timer=setTimeout(()=>{requestAnimationFrame(()=>{setTimeout(()=>{Ke.get(i)===t&&(t.held=!0)},0)})},lg)}function tg(i){ci=i.pointerId,ah=Ns=ec=!0,Ie.haptic(6,35)}function Id(i){if(rS(i),ac(bi,zi))return!0;let e=i.clientY-we.top,n=j0(bi,e)||j0(bi,zi);if(!n)return!1;let s=pn.copy(n.point).project(De);return bi=(s.x+1)*we.width/2,zi=(1-s.y)*we.height/2,!0}Xe.addEventListener("contextmenu",i=>i.preventDefault());function dS(i){if(de.failed||Tn||!Kt||Ke.has(i.pointerId)||Ke.size+ +!!Mn>=2)return;Po(),Pt("choices").hidden=!0,Pt("guests").setAttribute("aria-expanded","false"),i.preventDefault(),Ie.init();try{Xe.setPointerCapture(i.pointerId)}catch{}let t=Ke.values().next().value,e=i.button===2||i.button===1,n={x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY,captured:Xe.hasPointerCapture?.(i.pointerId)===!0,eventAt:i.timeStamp,held:!1,moved:!1,multi:!!t||!!Mn};if(Ke.set(i.pointerId,n),fS(i.pointerId,n),Sn||$e===null){t?(t.multi=!0,us=!0,Qn=null,vi=Cd()):(Qn=i.pointerId,n.pet=!e);return}if(t){if(t.multi=!0,ci!==null&&(!Ns||Rd(t))){Qn=i.pointerId;return}if(Qn!==null&&Rd(t)&&!e&&Id(i)){tg(i);return}us=!0,ci=Qn=null,Do(),vi=Cd();return}if(e||!Id(i)){Qn=i.pointerId,Xe.style.cursor="grabbing";return}tg(i)}Xe.addEventListener("pointerdown",dS);Xe.addEventListener("pointermove",i=>{let t=Ke.get(i.pointerId);if(!t||de.failed||Tn)return;i.preventDefault();let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,Math.hypot(t.x-t.startX,t.y-t.startY)>6&&(t.moved=!0),us){if(Ke.size!==2){us=!1,vi=null;return}let s=Cd();vi&&(sh(s.x-vi.x,s.y-vi.y,1),vi.d>10&&(Ai=cs(Ai*s.d/vi.d,.8,1.38))),vi=s;return}Qn===i.pointerId?sh(e,n,1):ci===i.pointerId&&Id(i)});function Nd(i){let t=Ke.get(i.pointerId);if(!t)return;let e=ci===i.pointerId,n=Qn===i.pointerId;if((e||t.pet)&&i.type==="pointerup"&&!t.multi&&!t.moved&&Ns&&i.timeStamp-t.eventAt<lg&&!Tn){let s=Xe.getBoundingClientRect(),r=ac(i.clientX-s.left,i.clientY-s.top)||e&&!Sn&&ac(bi,zi);r&&(Fs.copy(r.point),vr.worldToLocal(Fs),Kt.hit.value.copy(Fs),Fd(pg(Fs),!0))}if(clearTimeout(t.timer),Ke.delete(i.pointerId),e&&(ci=null,Do()),n&&(Qn=null,Xe.style.cursor="crosshair"),Ke.size<2&&(vi=null,us&&(us=!1,Ke.size===1))){let[s]=Ke.keys();Qn=s}Ke.size||(us=!1,ci=Qn=null,Xe.style.cursor="crosshair")}for(let i of["pointerup","pointercancel","lostpointercapture"])Xe.addEventListener(i,Nd);function Ti(){for(let i of Ke.values())clearTimeout(i.timer);Ke.clear(),vi=null,us=!1,ci=Qn=null,Mn=null,Pt("turn-bar").classList.remove("active"),Pt("turn-knob").style.setProperty("--dx","0px"),Pt("turn-knob").style.setProperty("--dy","0px"),Xe.style.cursor="crosshair",Do()}window.addEventListener("blur",Ti);window.addEventListener("pagehide",Ti);document.addEventListener("freeze",Ti);for(let i of["pointerup","pointercancel"])window.addEventListener(i,Nd);document.addEventListener("visibilitychange",()=>{document.hidden&&Ti()});Xe.addEventListener("wheel",i=>{i.preventDefault(),Ai=cs(Ai*Math.exp(-i.deltaY*.0011),.8,1.38)},{passive:!1});var hs=Pt("turn-bar"),oh=Pt("turn-knob"),Mn=null;hs.addEventListener("keydown",i=>{de.failed||Tn||!["ArrowRight","ArrowLeft","Home"].includes(i.key)||(i.preventDefault(),i.key==="Home"?fg():sh((i.key==="ArrowRight"?1:-1)*Math.min(we.width,we.height)*.06,0))});hs.addEventListener("pointerdown",i=>{if(!(de.failed||Tn||Mn||Ke.size>=2||Qn!==null)){ci!==null&&(Ke.get(ci).multi=!0),i.preventDefault(),Po(),Ie.init();try{hs.setPointerCapture(i.pointerId)}catch{}Mn={id:i.pointerId,x:i.clientX,y:i.clientY,startX:i.clientX,startY:i.clientY},hs.classList.add("active"),Ie.haptic(6,40)}});hs.addEventListener("pointermove",i=>{if(!Mn||Mn.id!==i.pointerId)return;i.preventDefault();let t=i.clientX-Mn.x,e=i.clientY-Mn.y;Mn.x=i.clientX,Mn.y=i.clientY,sh(t*1.45,e*.72,1);let n=cs((i.clientX-Mn.startX)*.45,-56,56),s=cs((i.clientY-Mn.startY)*.25,-5,5);oh.style.setProperty("--dx",n.toFixed(1)+"px"),oh.style.setProperty("--dy",s.toFixed(1)+"px")});function pS(i){!Mn||Mn.id!==i.pointerId||(Mn=null,hs.classList.remove("active"),oh.style.setProperty("--dx","0px"),oh.style.setProperty("--dy","0px"))}for(let i of["pointerup","pointercancel","lostpointercapture"])hs.addEventListener(i,pS);for(let i of document.querySelectorAll(".tools .tool"))i.onclick=()=>{Sn||Tn||(Po(),Ie.init(),hh($e===i.dataset.tool?null:i.dataset.tool))};Pt("put-down").onpointerdown=i=>{Ke.size&&(i.preventDefault(),hh(null))};Pt("put-down").onclick=()=>hh(null);Pt("seek").onclick=uS;Pt("recenter").onclick=fg;Pt("again").onclick=()=>{Ie.init(),de.level?de.retry():rh()};Pt("next-guest").onclick=()=>{if(Ie.init(),de.level){de.next();return}let i=ls[(ls.indexOf(fe)+1)%ls.length];lh(i,!0)};Pt("audio").onclick=()=>{let i=Ie.toggle();Pt("audio").setAttribute("aria-pressed",String(i)),Pt("audio").setAttribute("aria-label",i?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3")};Pt("guests").onclick=()=>{de.menu(!1),Ti(),Po(),Ie.init();let i=Pt("choices").hidden;Pt("choices").hidden=!i,Pt("guests").setAttribute("aria-expanded",String(i))};for(let i of Pt("choices").querySelectorAll("button"))i.onclick=()=>{Ie.init(),lh(i.dataset.animal,!0)};function gg(i){requestAnimationFrame(gg),(we.width!==Xe.clientWidth||we.height!==Xe.clientHeight)&&ch();let t=i-J0;if(Ne.isWebGLRenderer&&!document.hidden){Ha=t>65?Ha+1:0,Hu=t<24?Hu+1:0;let u=Ne.getPixelRatio();Ha>=6&&$b();let h=yd&&t>100?.8:Math.min(1,Yu);Ha>=6&&u>h?(Ne.setPixelRatio(Math.max(h,u-.35)),Ha=0):Hu>=180&&u<Yu&&(Ne.setPixelRatio(Math.min(Yu,u+.2)),Hu=0)}let e=Math.min(.1,Math.max(.001,t/1e3));if(J0=i,on+=e,!Kt){Io.tick(on),Ne.render(wi,De);return}if(mg(e),Tn){Qu+=e;let u=cs(Qu/.48,0,1),h=1-u*u,f=!1;for(let d=0;d<ge.count;d++)We[d]>0&&(We[d]*=h,f=!0),oi[d]>0&&(oi[d]*=h,f=!0);f&&(Rn.attributes.grime.needsUpdate=!0,Rn.attributes.lather.needsUpdate=!0),Kt.cleanFlash.value=.55*Math.sin(u*Math.PI),uh(Math.min(99,Math.max(ju,Math.round(96+u*4)))),u>=1&&sS()}for(let[u,h]of Ke)h.captured&&!Xe.hasPointerCapture(u)&&Nd({pointerId:u,type:"lostpointercapture"});let n=ci!==null?Ke.get(ci):null,s=$e!==null&&ah&&!us&&!Sn&&!Tn&&!de.failed&&Rd(n);de.step(performance.now(),s?$e:null);let r=s&&!de.failed;if(r){if(Ns&&(Ie.water(!0,$e),Ns=!1),tc=Ge.damp(tc,Math.hypot(bi-bd,zi-Sd)/Math.max(8,e*1e3),12,e),bd=bi,Sd=zi,oS(e),eh==="touch"&&hS(bi,zi),Ka+=e,ec||Ka>=.032){let u=ec?Math.max(e,.032):Ka;Ka=0,ec=!1,lS(u)}}else tc=0;Co>0?(Co=Math.max(0,Co-e),Kt.scanTime.value=on,Kt.scanPulse.value=Math.min(1,Co*1.4)):Kt.scanPulse.value=0;let o=Pt("target-ring");Si!==null&&!Sn&&!Tn?(pn.fromBufferAttribute(ge,Si),bn.localToWorld(pn),pn.project(De),o.hidden=!1,o.style.left=(pn.x+1)*we.width*.5+"px",o.style.top=(1-pn.y)*we.height*.5+"px"):o.hidden=!0;let a=$e==="jet"?.114:$e==="foam"?.034:.068,c=$e==="jet"?22:$e==="foam"?11:15;Kt.pressDepth.value=Ge.damp(Kt.pressDepth.value,a,16,e),Kt.pressFalloff.value=Ge.damp(Kt.pressFalloff.value,c,16,e);let l=gr<.13?1.22:r&&Bi?$e==="jet"?1.18:$e==="foam"?.55:.92:0;Kt.force.value=Ge.damp(Kt.force.value,l,r?18:10,e),Kt.cleanFlash.value>.002?Kt.cleanFlash.value=Ge.damp(Kt.cleanFlash.value,0,5.5,e):Kt.cleanFlash.value=0,on>ag&&Pt("notice").textContent&&(Pt("notice").textContent=""),Kn.frame(e,on,r,on<Ld,$e),Kb(),Ne.render(wi,De)}requestAnimationFrame(gg);lh(fe,!1).then(()=>tS()).catch(i=>{console.error("Failed to load initial animal:",i),ki("\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u5237\u65B0\u91CD\u8BD5",!1,6)});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
