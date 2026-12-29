var WORLD=(()=>{var ba=Object.defineProperty;var jh=Object.getOwnPropertyDescriptor;var Qh=Object.getOwnPropertyNames;var Kh=Object.prototype.hasOwnProperty;var Ts=(i,t)=>{for(var e in t)ba(i,e,{get:t[e],enumerable:!0})},tf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Qh(t))!Kh.call(i,s)&&s!==e&&ba(i,s,{get:()=>t[s],enumerable:!(n=jh(t,s))||n.enumerable});return i};var ef=i=>tf(ba({},"__esModule",{value:!0}),i);var rg={};Ts(rg,{has:()=>ig,mount:()=>sg});var Ac=0,el=1,Tc=2;var Si=1,Rc=2,_s=3,hi=0,nn=1,gn=2,wi=0,ys=1,nl=2,il=3,sl=4,Cc=5;var Ei=100,Ic=101,Pc=102,Lc=103,Nc=104,Dc=200,Uc=201,Fc=202,Oc=203,rl=204,ol=205,Bc=206,zc=207,kc=208,Gc=209,Vc=210,Hc=211,Wc=212,Xc=213,qc=214,Yr=0,Zr=1,Jr=2,ns=3,$r=4,jr=5,Qr=6,Kr=7,Eo=0,Yc=1,Zc=2,Bn=0,al=1,ll=2,cl=3,hl=4,fl=5,ul=6,dl=7;var pl=300,jn=301,fi=302,ir=303,sr=304,to=1e3,Pn=1001,eo=1002,Pe=1003,Ao=1004;var ml=1005;var Ge=1006,Jc=1007;var Ai=1008;var sn=1009,gl=1010,xl=1011,vs=1012,To=1013,wn=1014,rn=1015,En=1016,Ro=1017,Co=1018,Ti=1020,_l=35902,yl=35899,vl=1021,bl=1022,An=1023,Nn=1026,zn=1027,Ml=1028,Io=1029,ui=1030,Po=1031;var Lo=1033,rr=33776,or=33777,ar=33778,lr=33779,No=35840,Do=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,ko=37488,Go=37489,cr=37490,Vo=37491,Ho=37808,Wo=37809,Xo=37810,qo=37811,Yo=37812,Zo=37813,Jo=37814,$o=37815,jo=37816,Qo=37817,Ko=37818,ta=37819,ea=37820,na=37821,ia=36492,sa=36494,ra=36495,oa=36283,aa=36284,hr=36285,la=36286;var Us=2300,no=2301,Xr=2302,Ya=2303,Za=2400,Ja=2401,$a=2402;var $c=3200;var ca=0,jc=1,Qn="",ke="srgb",Fs="srgb-linear",Os="linear",Se="srgb";var qr=7680;var Qc=519,Kc=512,th=513,eh=514,Sl=515,nh=516,ih=517,wl=518,El=519,Al=35044;var Tl="300 es",dn=2e3,is=2001;function nf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var sf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(sf.Float16Array=Float16Array);function rf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sh(){let i=Bs("canvas");return i.style.display="block",i}var Jl={},ss=null;function zs(...i){let t="THREE."+i.shift();ss?ss("log",t,...i):console.log(t,...i)}function rh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=rh(i);let t="THREE."+i.shift();if(ss)ss("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=rh(i);let t="THREE."+i.shift();if(ss)ss("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ln(...i){let t=i.join(" ");t in Jl||(Jl[t]=!0,ae(...i))}function oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ah={[Yr]:Yr,[Jr]:Qr,[$r]:$r,[ns]:jr,[Zr]:Zr,[Qr]:Jr,[Kr]:Kr,[jr]:ns},Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ma=Math.PI/180,io=180/Math.PI;function Ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function Sa(i,t,e){return(1-e)*i+e*t}function ha(i){return Math.pow(2,Math.floor(Math.log2(i)))}function fa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ch(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=fa(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var te=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],f=n[s+2],p=n[s+3],h=r[o+0],u=r[o+1],d=r[o+2],v=r[o+3];if(p!==v||l!==h||c!==u||f!==d){let x=l*h+c*u+f*d+p*v;x<0&&(h=-h,u=-u,d=-d,v=-v,x=-x);let m=1-a;if(x<.9995){let w=Math.acos(x),O=Math.sin(w);m=Math.sin(m*w)/O,a=Math.sin(a*w)/O,l=l*m+h*a,c=c*m+u*a,f=f*m+d*a,p=p*m+v*a}else{l=l*m+h*a,c=c*m+u*a,f=f*m+d*a,p=p*m+v*a;let w=1/Math.sqrt(l*l+c*c+f*f+p*p);l*=w,c*=w,f*=w,p*=w}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],f=n[s+3],p=r[o],h=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+f*p+l*u-c*h,t[e+1]=l*d+f*h+c*p-a*u,t[e+2]=c*d+f*u+a*h-l*p,t[e+3]=f*d-a*p-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),f=a(s/2),p=a(r/2),h=l(n/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=h*f*p+c*u*d,this._y=c*u*p-h*f*d,this._z=c*f*d+h*u*p,this._w=c*f*p-h*u*d;break;case"YXZ":this._x=h*f*p+c*u*d,this._y=c*u*p-h*f*d,this._z=c*f*d-h*u*p,this._w=c*f*p+h*u*d;break;case"ZXY":this._x=h*f*p-c*u*d,this._y=c*u*p+h*f*d,this._z=c*f*d+h*u*p,this._w=c*f*p-h*u*d;break;case"ZYX":this._x=h*f*p-c*u*d,this._y=c*u*p+h*f*d,this._z=c*f*d-h*u*p,this._w=c*f*p+h*u*d;break;case"YZX":this._x=h*f*p+c*u*d,this._y=c*u*p+h*f*d,this._z=c*f*d-h*u*p,this._w=c*f*p-h*u*d;break;case"XZY":this._x=h*f*p-c*u*d,this._y=c*u*p-h*f*d,this._z=c*f*d+h*u*p,this._w=c*f*p+h*u*d;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],f=e[6],p=e[10],h=n+a+p;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>p){let u=2*Math.sqrt(1+n-a-p);this._w=(f-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>p){let u=2*Math.sqrt(1+a-n-p);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+p-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*a+s*c-r*l,this._y=s*f+o*l+r*a-n*c,this._z=r*f+o*c+n*l-s*a,this._w=o*f-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},rt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion($l.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion($l.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),f=2*(a*e-r*s),p=2*(r*n-o*e);return this.x=e+l*c+o*p-a*f,this.y=n+l*f+a*c-r*p,this.z=s+l*p+r*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return wa.copy(this).projectOnVector(t),this.sub(wa)}reflect(t){return this.sub(wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wa=new rt,$l=new Un,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],f=n[4],p=n[7],h=n[2],u=n[5],d=n[8],v=s[0],x=s[3],m=s[6],w=s[1],O=s[4],E=s[7],S=s[2],y=s[5],g=s[8];return r[0]=o*v+a*w+l*S,r[3]=o*x+a*O+l*y,r[6]=o*m+a*E+l*g,r[1]=c*v+f*w+p*S,r[4]=c*x+f*O+p*y,r[7]=c*m+f*E+p*g,r[2]=h*v+u*w+d*S,r[5]=h*x+u*O+d*y,r[8]=h*m+u*E+d*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*a*c-n*r*f+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=f*o-a*c,h=a*l-f*r,u=c*r-o*l,d=e*p+n*h+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=p*v,t[1]=(s*c-f*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(f*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=u*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ea.makeScale(t,e)),this}rotate(t){return Ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ea.makeRotation(-t)),this}translate(t,e){return Ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new le,jl=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){let i={enabled:!0,workingColorSpace:Fs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Se&&(s.r=Yn(s.r),s.g=Yn(s.g),s.b=Yn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Se&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Os:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fs]:{primaries:t,whitePoint:n,transfer:Os,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:jl,fromXYZ:Ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}var ge=af();function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bi,so=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bi===void 0&&(Bi=Bs("canvas")),Bi.width=t.width,Bi.height=t.height;let s=Bi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lf=0,rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Aa(s[o].image)):r.push(Aa(s[o]))}else r=Aa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?so.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}var cf=0,Ta=new rt,Qe=class i extends Dn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ge,o=Ai,a=An,l=sn,c=i.DEFAULT_ANISOTROPY,f=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ri(),this.name="",this.source=new rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ta).x}get height(){return this.source.getSize(Ta).y}get depth(){return this.source.getSize(Ta).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case to:t.x=t.x-Math.floor(t.x);break;case Pn:t.x=t.x<0?0:1;break;case eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case to:t.y=t.y-Math.floor(t.y);break;case Pn:t.y=t.y<0?0:1;break;case eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=pl;Qe.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],p=l[8],h=l[1],u=l[5],d=l[9],v=l[2],x=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(p-v)<.01&&Math.abs(d-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(p+v)<.1&&Math.abs(d+x)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let O=(c+1)/2,E=(u+1)/2,S=(m+1)/2,y=(f+h)/4,g=(p+v)/4,b=(d+x)/4;return O>E&&O>S?O<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(O),s=y/n,r=g/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=y/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=g/r,s=b/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-d)*(x-d)+(p-v)*(p-v)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(x-d)/w,this.y=(p-v)/w,this.z=(h-f)/w,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends Dn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends ro{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ks=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var oo=class extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pe,this.minFilter=Pe,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ee=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,c,f,p,h,u,d,v,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,f,p,h,u,d,v,x)}set(t,e,n,s,r,o,a,l,c,f,p,h,u,d,v,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=f,m[10]=p,m[14]=h,m[3]=u,m[7]=d,m[11]=v,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),o=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let h=o*f,u=o*p,d=a*f,v=a*p;e[0]=l*f,e[4]=-l*p,e[8]=c,e[1]=u+d*c,e[5]=h-v*c,e[9]=-a*l,e[2]=v-h*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*f,u=l*p,d=c*f,v=c*p;e[0]=h+v*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*p,e[5]=o*f,e[9]=-a,e[2]=u*a-d,e[6]=v+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*f,u=l*p,d=c*f,v=c*p;e[0]=h-v*a,e[4]=-o*p,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*f,e[9]=v-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*f,u=o*p,d=a*f,v=a*p;e[0]=l*f,e[4]=d*c-u,e[8]=h*c+v,e[1]=l*p,e[5]=v*c+h,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,u=o*c,d=a*l,v=a*c;e[0]=l*f,e[4]=v-h*p,e[8]=d*p+u,e[1]=p,e[5]=o*f,e[9]=-a*f,e[2]=-c*f,e[6]=u*p+d,e[10]=h-v*p}else if(t.order==="XZY"){let h=o*l,u=o*c,d=a*l,v=a*c;e[0]=l*f,e[4]=-p,e[8]=c*f,e[1]=h*p+v,e[5]=o*f,e[9]=u*p-d,e[2]=d*p-u,e[6]=a*f,e[10]=v*p+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hf,t,ff)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),ti.crossVectors(n,an),ti.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),ti.crossVectors(n,an)),ti.normalize(),xr.crossVectors(an,ti),s[0]=ti.x,s[4]=xr.x,s[8]=an.x,s[1]=ti.y,s[5]=xr.y,s[9]=an.y,s[2]=ti.z,s[6]=xr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],f=n[1],p=n[5],h=n[9],u=n[13],d=n[2],v=n[6],x=n[10],m=n[14],w=n[3],O=n[7],E=n[11],S=n[15],y=s[0],g=s[4],b=s[8],U=s[12],C=s[1],T=s[5],L=s[9],P=s[13],N=s[2],F=s[6],j=s[10],k=s[14],tt=s[3],V=s[7],J=s[11],it=s[15];return r[0]=o*y+a*C+l*N+c*tt,r[4]=o*g+a*T+l*F+c*V,r[8]=o*b+a*L+l*j+c*J,r[12]=o*U+a*P+l*k+c*it,r[1]=f*y+p*C+h*N+u*tt,r[5]=f*g+p*T+h*F+u*V,r[9]=f*b+p*L+h*j+u*J,r[13]=f*U+p*P+h*k+u*it,r[2]=d*y+v*C+x*N+m*tt,r[6]=d*g+v*T+x*F+m*V,r[10]=d*b+v*L+x*j+m*J,r[14]=d*U+v*P+x*k+m*it,r[3]=w*y+O*C+E*N+S*tt,r[7]=w*g+O*T+E*F+S*V,r[11]=w*b+O*L+E*j+S*J,r[15]=w*U+O*P+E*k+S*it,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],f=t[2],p=t[6],h=t[10],u=t[14],d=t[3],v=t[7],x=t[11],m=t[15],w=l*u-c*h,O=a*u-c*p,E=a*h-l*p,S=o*u-c*f,y=o*h-l*f,g=o*p-a*f;return e*(v*w-x*O+m*E)-n*(d*w-x*S+m*y)+s*(d*O-v*S+m*g)-r*(d*E-v*y+x*g)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],f=t[10];return e*(o*f-a*c)-n*(r*f-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],f=t[8],p=t[9],h=t[10],u=t[11],d=t[12],v=t[13],x=t[14],m=t[15],w=e*a-n*o,O=e*l-s*o,E=e*c-r*o,S=n*l-s*a,y=n*c-r*a,g=s*c-r*l,b=f*v-p*d,U=f*x-h*d,C=f*m-u*d,T=p*x-h*v,L=p*m-u*v,P=h*m-u*x,N=w*P-O*L+E*T+S*C-y*U+g*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(a*P-l*L+c*T)*F,t[1]=(s*L-n*P-r*T)*F,t[2]=(v*g-x*y+m*S)*F,t[3]=(h*y-p*g-u*S)*F,t[4]=(l*C-o*P-c*U)*F,t[5]=(e*P-s*C+r*U)*F,t[6]=(x*E-d*g-m*O)*F,t[7]=(f*g-h*E+u*O)*F,t[8]=(o*L-a*C+c*b)*F,t[9]=(n*C-e*L-r*b)*F,t[10]=(d*y-v*E+m*w)*F,t[11]=(p*E-f*y-u*w)*F,t[12]=(a*U-o*T-l*b)*F,t[13]=(e*T-n*U+s*b)*F,t[14]=(v*O-d*S-x*w)*F,t[15]=(f*S-p*O+h*w)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,f=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,f*a+n,f*l-s*o,0,c*l-s*a,f*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,f=o+o,p=a+a,h=r*c,u=r*f,d=r*p,v=o*f,x=o*p,m=a*p,w=l*c,O=l*f,E=l*p,S=n.x,y=n.y,g=n.z;return s[0]=(1-(v+m))*S,s[1]=(u+E)*S,s[2]=(d-O)*S,s[3]=0,s[4]=(u-E)*y,s[5]=(1-(h+m))*y,s[6]=(x+w)*y,s[7]=0,s[8]=(d+O)*g,s[9]=(x-w)*g,s[10]=(1-(h+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=zi.set(s[0],s[1],s[2]).length(),a=zi.set(s[4],s[5],s[6]).length(),l=zi.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vn.copy(this);let c=1/o,f=1/a,p=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=f,vn.elements[5]*=f,vn.elements[6]*=f,vn.elements[8]*=p,vn.elements[9]*=p,vn.elements[10]*=p,e.setFromRotationMatrix(vn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=dn,l=!1){let c=this.elements,f=2*r/(e-t),p=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===dn)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===is)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=dn,l=!1){let c=this.elements,f=2/(e-t),p=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===dn)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===is)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new rt,vn=new Ee,hf=new rt(0,0,0),ff=new rt(1,1,1),ti=new rt,xr=new rt,an=new rt,Kl=new Ee,tc=new Un,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],f=s[9],p=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var os=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},uf=0,ec=new rt,ki=new Un,Vn=new Ee,_r=new rt,Rs=new rt,df=new rt,pf=new Un,nc=new rt(1,0,0),ic=new rt(0,1,0),sc=new rt(0,0,1),rc={type:"added"},mf={type:"removed"},Gi={type:"childadded",child:null},Ra={type:"childremoved",child:null},Ca=!0,Ia=!0,tn=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new rt,e=new Zn,n=new Un,s=new rt(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ee},normalMatrix:{value:new le}}),this.matrix=new Ee,this.matrixWorld=new Ee,this.matrixAutoUpdate=Ca,this.matrixWorldAutoUpdate=Ia,this.matrixWorldNeedsUpdate=!1,this.layers=new os,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?_r.copy(t):_r.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Rs,_r,this.up):Vn.lookAt(_r,Rs,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(Vn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mf),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(!this.visible)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),p=o(t.shapes),h=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),p.length>0&&(n.shapes=p),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let f=a[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ca=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ia=t}};tn.DEFAULT_UP=new rt(0,1,0);var pn=class extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gf={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),m=this._getHandJoint(c,v);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=f.position.distanceTo(p.position),u=.02,d=.005;c.inputState.pinching&&h>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gf)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},mi={h:0,s:0,l:0};function Pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ue=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=of(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pa(o,r,t+1/3),this.g=Pa(o,r,t),this.b=Pa(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=hh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return ge.workingToColorSpace(Xe.copy(this),t),Math.round(xe(Xe.r*255,0,255))*65536+Math.round(xe(Xe.g*255,0,255))*256+Math.round(xe(Xe.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,f=(a+o)/2;if(a===o)l=0,c=0;else{let p=o-a;switch(c=f<=.5?p/(o+a):p/(2-o-a),o){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ke){ge.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(mi),bn.s===0&&(bn.h=mi.h),mi.s===0&&(mi.h=bn.h);let n=Sa(bn.h,mi.h,e),s=Sa(bn.s,mi.s,e),r=Sa(bn.l,mi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new ue;ue.NAMES=hh;var Gs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ue(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new rt,Hn=new rt,La=new rt,Wn=new rt,Vi=new rt,Hi=new rt,oc=new rt,Na=new rt,Da=new rt,Ua=new rt,Fa=new we,Oa=new we,Ba=new we,cs=class i{constructor(t=new rt,e=new rt,n=new rt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Hn.subVectors(n,e),La.subVectors(t,e);let o=Mn.dot(Mn),a=Mn.dot(Hn),l=Mn.dot(La),c=Hn.dot(Hn),f=Hn.dot(La),p=o*c-a*a;if(p===0)return r.set(0,0,0),null;let h=1/p,u=(c*l-a*f)*h,d=(o*f-a*l)*h;return r.set(1-u-d,d,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wn.x),l.addScaledVector(o,Wn.y),l.addScaledVector(a,Wn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Fa.setScalar(0),Oa.setScalar(0),Ba.setScalar(0),Fa.fromBufferAttribute(t,e),Oa.fromBufferAttribute(t,n),Ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Fa,r.x),o.addScaledVector(Oa,r.y),o.addScaledVector(Ba,r.z),o}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Hn.subVectors(t,e),Mn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Mn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Vi.subVectors(s,n),Hi.subVectors(r,n),Na.subVectors(t,n);let l=Vi.dot(Na),c=Hi.dot(Na);if(l<=0&&c<=0)return e.copy(n);Da.subVectors(t,s);let f=Vi.dot(Da),p=Hi.dot(Da);if(f>=0&&p<=f)return e.copy(s);let h=l*p-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return o=l/(l-f),e.copy(n).addScaledVector(Vi,o);Ua.subVectors(t,r);let u=Vi.dot(Ua),d=Hi.dot(Ua);if(d>=0&&u<=d)return e.copy(r);let v=u*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Hi,a);let x=f*d-u*p;if(x<=0&&p-f>=0&&u-d>=0)return oc.subVectors(r,s),a=(p-f)/(p-f+(u-d)),e.copy(s).addScaledVector(oc,a);let m=1/(x+v+h);return o=v*m,a=h*m,e.copy(n).addScaledVector(Vi,o).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new rt(1/0,1/0,1/0),e=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(r,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Cs),vr.subVectors(this.max,Cs),Wi.subVectors(t.a,Cs),Xi.subVectors(t.b,Cs),qi.subVectors(t.c,Cs),!za(xf,Wi,Xi,qi,vr)))return!1;ei.subVectors(Xi,Wi),ni.subVectors(qi,Xi),gi.subVectors(Wi,qi);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-gi.z,gi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,gi.z,0,-gi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-gi.y,gi.x,0];return za(e,Wi,Xi,qi,vr)?(br.crossVectors(ei,ni),e=[br.x,br.y,br.z],za(e,Wi,Xi,qi,vr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xn=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Sn=new rt,yr=new si,Wi=new rt,Xi=new rt,qi=new rt,ei=new rt,ni=new rt,gi=new rt,Cs=new rt,vr=new rt,br=new rt,xi=new rt,xf=[1,0,0,0,1,0,0,0,1];function za(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){xi.fromArray(i,r);let a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),f=n.dot(xi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>a)return!1}return!0}var Ue=new rt,Mr=new te,_f=0,je=class extends Dn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Al,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?fa(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ch(t,this.array)}};var hs=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fs=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},yf=new si,Is=new rt,ka=new rt,us=class{constructor(t=new rt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Is,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(ka)),this.expandByPoint(Is.copy(t.center).sub(ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vf=0,un=new Ee,Ga=new tn,Yi=new rt,ln=new si,Ps=new si,Cn=new rt,Sr=new rt,wr=new rt,en=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nf(t)?fs:hs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return Ga.lookAt(t),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,ln.min),wr.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Sr),this.boundingBox.expandByPoint(wr)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ps.setFromBufferAttribute(a),this.morphTargetsRelative?(Sr.addVectors(ln.min,Ps.min),wr.addVectors(ln.max,Ps.max),ln.expandByPoint(Sr),ln.expandByPoint(wr)):(ln.expandByPoint(Ps.min),ln.expandByPoint(Ps.max))}ln.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,f=a.count;c<f;c++)Cn.fromBufferAttribute(a,c),l&&(Yi.fromBufferAttribute(t,c),Cn.add(Yi)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new rt,l[U]=new rt;let f=new rt,p=new rt,h=new rt,u=new te,d=new te,v=new te,x=new rt,m=new rt;function w(U,C,T){c[U]=c[C]=c[T]=1,f.fromBufferAttribute(n,U),p.fromBufferAttribute(n,C),h.fromBufferAttribute(n,T),u.fromBufferAttribute(r,U),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,T),p.sub(f),h.sub(f),d.sub(u),v.sub(u);let L=1/(d.x*v.y-v.x*d.y);isFinite(L)&&(x.copy(p).multiplyScalar(v.y).addScaledVector(h,-d.y).multiplyScalar(L),m.copy(h).multiplyScalar(d.x).addScaledVector(p,-v.x).multiplyScalar(L),a[U].add(x),a[C].add(x),a[T].add(x),l[U].add(m),l[C].add(m),l[T].add(m))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let U=0,C=O.length;U<C;++U){let T=O[U],L=T.start,P=T.count;for(let N=L,F=Math.min(t.count,L+P);N<F;N+=3)w(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let E=new rt,S=new rt,y=new rt,g=new rt;function b(U){y.fromBufferAttribute(s,U),g.copy(y);let C=a[U];E.copy(C),E.sub(y.multiplyScalar(y.dot(C))).normalize(),E.lengthSq()===0&&(Math.abs(g.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(g,E).normalize()),S.crossVectors(g,C);let L=S.dot(l[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,L)}for(let U=0,C=n.count;U<C;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new rt,r=new rt,o=new rt,a=new rt,l=new rt,c=new rt,f=new rt,p=new rt;if(t)for(let h=0,u=t.count;h<u;h+=3){let d=t.getX(h+0),v=t.getX(h+1),x=t.getX(h+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(f),l.add(f),c.add(f),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),f.subVectors(o,r),p.subVectors(s,r),f.cross(p),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(a,l){let c=a.array,f=a.itemSize,p=a.normalized,h=new c.constructor(l.length*f),u=0,d=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?u=l[v]*a.data.stride+a.offset:u=l[v]*f;for(let m=0;m<f;m++)h[d++]=c[u++]}return new je(h,f,p)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let f=0,p=c.length;f<p;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let p=0,h=c.length;p<h;p++){let u=c[p];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],p=r[c];for(let h=0,u=p.length;h<u;h++)f.push(p[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,f=o.length;c<f;c++){let p=o[c];this.addGroup(p.start,p.count,p.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vs=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Al,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ac(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=ac(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ac(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Je=new rt,ds=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?fa(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){zs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){zs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ch(t,this.data.array)}},Va=new rt,bf=new rt,Mf=new le,cn=class{constructor(t=new rt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Va.subVectors(n,e).cross(bf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Va),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mf.getNormalMatrix(t),s=this.coplanarPoint(Va).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sf=0,Jn=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ys,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rl,this.blendDst=ol,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ue(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ue().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new te().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new te().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},vi=class extends Jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zi,Ls=new rt,Ji=new rt,$i=new rt,ji=new te,Ns=new te,fh=new Ee,Er=new rt,Ds=new rt,Ar=new rt,lc=new te,Ha=new te,cc=new te,ps=class extends tn{constructor(t=new vi){if(super(),this.isSprite=!0,this.type="Sprite",Zi===void 0){Zi=new en;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vs(e,5);Zi.setIndex([0,1,2,0,2,3]),Zi.setAttribute("position",new ds(n,3,0,!1)),Zi.setAttribute("uv",new ds(n,2,3,!1))}this.geometry=Zi,this.material=t,this.center=new te(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&re('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),fh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-$i.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Tr(Er.set(-.5,-.5,0),$i,o,Ji,s,r),Tr(Ds.set(.5,-.5,0),$i,o,Ji,s,r),Tr(Ar.set(.5,.5,0),$i,o,Ji,s,r),lc.set(0,0),Ha.set(1,0),cc.set(1,1);let a=t.ray.intersectTriangle(Er,Ds,Ar,!1,Ls);if(a===null&&(Tr(Ds.set(-.5,.5,0),$i,o,Ji,s,r),Ha.set(0,1),a=t.ray.intersectTriangle(Er,Ar,Ds,!1,Ls),a===null))return;let l=t.ray.origin.distanceTo(Ls);l<t.near||l>t.far||e.push({distance:l,point:Ls.clone(),uv:cs.getInterpolation(Ls,Er,Ds,Ar,lc,Ha,cc,new te),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Tr(i,t,e,n,s,r){ji.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ns.x=r*ji.x-s*ji.y,Ns.y=s*ji.x+r*ji.y):Ns.copy(ji),i.copy(t),i.x+=Ns.x,i.y+=Ns.y,i.applyMatrix4(fh)}var qn=new rt,Wa=new rt,Rr=new rt,Cr=new rt,Hs=class{constructor(t=new rt,e=new rt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wa.copy(t).add(e).multiplyScalar(.5),Rr.copy(e).sub(t).normalize(),Cr.copy(this.origin).sub(Wa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Rr),a=Cr.dot(this.direction),l=-Cr.dot(Rr),c=Cr.lengthSq(),f=Math.abs(1-o*o),p,h,u,d;if(f>0)if(p=o*l-a,h=o*a-l,d=r*f,p>=0)if(h>=-d)if(h<=d){let v=1/f;p*=v,h*=v,u=p*(p+o*h+2*a)+h*(o*p+h+2*l)+c}else h=r,p=Math.max(0,-(o*h+a)),u=-p*p+h*(h+2*l)+c;else h=-r,p=Math.max(0,-(o*h+a)),u=-p*p+h*(h+2*l)+c;else h<=-d?(p=Math.max(0,-(-o*r+a)),h=p>0?-r:Math.min(Math.max(-r,-l),r),u=-p*p+h*(h+2*l)+c):h<=d?(p=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(p=Math.max(0,-(o*r+a)),h=p>0?r:Math.min(Math.max(-r,-l),r),u=-p*p+h*(h+2*l)+c);else h=o>0?-r:r,p=Math.max(0,-(o*h+a)),u=-p*p+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Wa).addScaledVector(Rr,h),u}intersectSphere(t,e){if(t.radius<0)return null;qn.subVectors(t.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,o=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,o=(t.min.y-h.y)*f),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),p>=0?(a=(t.min.z-h.z)*p,l=(t.max.z-h.z)*p):(a=(t.max.z-h.z)*p,l=(t.min.z-h.z)*p),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,f=a.z,p=t.x-o.x,h=t.y-o.y,u=t.z-o.z,d=e.x-o.x,v=e.y-o.y,x=e.z-o.z,m=n.x-o.x,w=n.y-o.y,O=n.z-o.z,E=Math.abs(l),S=Math.abs(c),y=Math.abs(f),g,b,U,C,T,L,P,N,F,j,k,tt;if(E>=S&&E>=y?(U=l,L=p,F=d,tt=m,l>=0?(g=c,b=f,C=h,T=u,P=v,N=x,j=w,k=O):(g=f,b=c,C=u,T=h,P=x,N=v,j=O,k=w)):S>=y?(U=c,L=h,F=v,tt=w,c>=0?(g=f,b=l,C=u,T=p,P=x,N=d,j=O,k=m):(g=l,b=f,C=p,T=u,P=d,N=x,j=m,k=O)):(U=f,L=u,F=x,tt=O,f>=0?(g=l,b=c,C=p,T=h,P=d,N=v,j=m,k=w):(g=c,b=l,C=h,T=p,P=v,N=d,j=w,k=m)),U===0)return null;let V=g/U,J=b/U,it=1/U,Q=C-V*L,et=T-J*L,K=P-V*F,X=N-J*F,ft=j-V*tt,Y=k-J*tt,lt=ft*X-Y*K,nt=Q*Y-et*ft,B=K*et-X*Q;if(s){if(lt<0||nt<0||B<0)return null}else if((lt<0||nt<0||B<0)&&(lt>0||nt>0||B>0))return null;let Z=lt+nt+B;if(Z===0)return null;let dt=it*(lt*L+nt*F+B*tt);return(Z>0?dt<0:dt>0)?null:this.at(dt/Z,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fn=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hc=new Ee,_i=new Hs,Ir=new us,fc=new rt,Pr=new rt,Lr=new rt,Nr=new rt,uc=new rt,dc=new rt,pc=new rt,Dr=new te,Ur=new te,Fr=new te,Xa=new we,Or=new we,mc=new rt,Br=new rt,Ce=class extends tn{constructor(t=new en,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Or.setScalar(0);for(let c=0,f=o.length;c<f;c++){let p=l[c];p!==0&&(Xa.fromBufferAttribute(o[c],e),a?Or.addScaledVector(Xa,p):Or.addScaledVector(Xa.sub(n),p))}n.add(Or)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(Ir.containsPoint(_i.origin)===!1&&(_i.intersectSphere(Ir,fc)===null||_i.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(hc.copy(r).invert(),_i.copy(t.ray).applyMatrix4(hc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=h.length;d<v;d++){let x=h[d],m=o[x.materialIndex],w=Math.max(x.start,u.start),O=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let E=w,S=O;E<S;E+=3){let y=a.getX(E),g=a.getX(E+1),b=a.getX(E+2);s=zr(this,m,t,n,c,f,p,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let x=d,m=v;x<m;x+=3){let w=a.getX(x),O=a.getX(x+1),E=a.getX(x+2);s=zr(this,o,t,n,c,f,p,w,O,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=h.length;d<v;d++){let x=h[d],m=o[x.materialIndex],w=Math.max(x.start,u.start),O=Math.min(l.count,Math.min(x.start+x.count,u.start+u.count));for(let E=w,S=O;E<S;E+=3){let y=E,g=E+1,b=E+2;s=zr(this,m,t,n,c,f,p,y,g,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let x=d,m=v;x<m;x+=3){let w=x,O=x+1,E=x+2;s=zr(this,o,t,n,c,f,p,w,O,E),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function wf(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===hi,a),l===null)return null;Br.copy(a),Br.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Br);return c<e.near||c>e.far?null:{distance:c,point:Br.clone(),object:i}}function zr(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Pr),i.getVertexAttribute("position",l,Lr),i.getVertexAttribute("position",c,Nr);let f=wf(i,t,e,n,Pr,Lr,Nr,mc);if(f){let p=new rt;cs.getBarycoord(mc,Pr,Lr,Nr,p),s&&(i.getVertexAttribute("uv",a,Dr),i.getVertexAttribute("uv",l,Ur),i.getVertexAttribute("uv",c,Fr),f.uv=new te().addScaledVector(Dr,p.x).addScaledVector(Ur,p.y).addScaledVector(Fr,p.z)),r&&(i.getVertexAttribute("uv1",a,Dr),i.getVertexAttribute("uv1",l,Ur),i.getVertexAttribute("uv1",c,Fr),f.uv1=new te().addScaledVector(Dr,p.x).addScaledVector(Ur,p.y).addScaledVector(Fr,p.z)),o&&(i.getVertexAttribute("normal",a,uc),i.getVertexAttribute("normal",l,dc),i.getVertexAttribute("normal",c,pc),f.normal=new rt().addScaledVector(uc,p.x).addScaledVector(dc,p.y).addScaledVector(pc,p.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new rt,materialIndex:0};cs.getNormal(Pr,Lr,Nr,h.normal),f.face=h,f.barycoord=p}return f}var ao=class extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Pe,f=Pe,p,h){super(null,o,a,l,c,f,s,r,p,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=new us,Ef=new te(.5,.5),kr=new rt,ri=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,o=new cn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],f=r[4],p=r[5],h=r[6],u=r[7],d=r[8],v=r[9],x=r[10],m=r[11],w=r[12],O=r[13],E=r[14],S=r[15];if(s[0].setComponents(c-o,u-f,m-d,S-w).normalize(),s[1].setComponents(c+o,u+f,m+d,S+w).normalize(),s[2].setComponents(c+a,u+p,m+v,S+O).normalize(),s[3].setComponents(c-a,u-p,m-v,S-O).normalize(),n)s[4].setComponents(l,h,x,E).normalize(),s[5].setComponents(c-l,u-h,m-x,S-E).normalize();else if(s[4].setComponents(c-l,u-h,m-x,S-E).normalize(),e===dn)s[5].setComponents(c+l,u+h,m+x,S+E).normalize();else if(e===is)s[5].setComponents(l,h,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){yi.center.set(0,0,0);let e=Ef.distanceTo(t.center);return yi.radius=.7071067811865476+e,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(kr.x=s.normal.x>0?t.max.x:t.min.x,kr.y=s.normal.y>0?t.max.y:t.min.y,kr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gc=new Ee,lo=class i{constructor(){this.coordinateSystem=dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ri),n[s].setFromProjectionMatrix(gc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ri),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ws=class extends Qe{constructor(t=[],e=jn,n,s,r,o,a,l,c,f){super(t,e,n,s,r,o,a,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bi=class extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var $n=class extends Qe{constructor(t,e,n=wn,s,r,o,a=Pe,l=Pe,c,f=Nn,p=1){if(f!==Nn&&f!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:p};super(h,s,r,o,a,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends $n{constructor(t,e=wn,n=jn,s,r,o=Pe,a=Pe,l,c=Nn){let f={width:t,height:t,depth:1},p=[f,f,f,f,f,f];super(t,t,e,n,s,r,o,a,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},On=class i extends en{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],f=[],p=[],h=0,u=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(p,2));function d(v,x,m,w,O,E,S,y,g,b,U){let C=E/g,T=S/b,L=E/2,P=S/2,N=y/2,F=g+1,j=b+1,k=0,tt=0,V=new rt;for(let J=0;J<j;J++){let it=J*T-P;for(let Q=0;Q<F;Q++){let et=Q*C-L;V[v]=et*w,V[x]=it*O,V[m]=N,c.push(V.x,V.y,V.z),V[v]=0,V[x]=0,V[m]=y>0?1:-1,f.push(V.x,V.y,V.z),p.push(Q/g),p.push(1-J/b),k+=1}}for(let J=0;J<b;J++)for(let it=0;it<g;it++){let Q=h+it+F*J,et=h+it+F*(J+1),K=h+(it+1)+F*(J+1),X=h+(it+1)+F*J;l.push(Q,et,X),l.push(et,K,X),tt+=6}a.addGroup(u,tt,U),u+=tt,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ms=class i extends en{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],h=[],u=[],d=0,v=[],x=n/2,m=0;w(),o===!1&&(t>0&&O(!0),e>0&&O(!1)),this.setIndex(f),this.setAttribute("position",new Re(p,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function w(){let E=new rt,S=new rt,y=0,g=(e-t)/n;for(let b=0;b<=r;b++){let U=[],C=b/r,T=C*(e-t)+t;for(let L=0;L<=s;L++){let P=L/s,N=P*l+a,F=Math.sin(N),j=Math.cos(N);S.x=T*F,S.y=-C*n+x,S.z=T*j,p.push(S.x,S.y,S.z),E.set(F,g,j).normalize(),h.push(E.x,E.y,E.z),u.push(P,1-C),U.push(d++)}v.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let C=v[U][b],T=v[U+1][b],L=v[U+1][b+1],P=v[U][b+1];(t>0||U!==0)&&(f.push(C,T,P),y+=3),(e>0||U!==r-1)&&(f.push(T,L,P),y+=3)}c.addGroup(m,y,0),m+=y}function O(E){let S=d,y=new te,g=new rt,b=0,U=E===!0?t:e,C=E===!0?1:-1;for(let L=1;L<=s;L++)p.push(0,x*C,0),h.push(0,C,0),u.push(.5,.5),d++;let T=d;for(let L=0;L<=s;L++){let N=L/s*l+a,F=Math.cos(N),j=Math.sin(N);g.x=U*j,g.y=x*C,g.z=U*F,p.push(g.x,g.y,g.z),h.push(0,C,0),y.x=F*.5+.5,y.y=j*.5*C+.5,u.push(y.x,y.y),d++}for(let L=0;L<s;L++){let P=S+L,N=T+L;E===!0?f.push(N,N+1,P):f.push(N+1,N,P),b+=3}c.addGroup(m,b,E===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ys=class i extends ms{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var oi=class i extends en{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,f=l+1,p=t/a,h=e/l,u=[],d=[],v=[],x=[];for(let m=0;m<f;m++){let w=m*h-o;for(let O=0;O<c;O++){let E=O*p-r;d.push(E,-w,0),v.push(0,0,1),x.push(O/a),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<a;w++){let O=w+c*m,E=w+c*(m+1),S=w+1+c*(m+1),y=w+1+c*m;u.push(O,E,y),u.push(E,S,y)}this.setIndex(u),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends en{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],f=[],p=t,h=(e-t)/s,u=new rt,d=new te;for(let v=0;v<=s;v++){for(let x=0;x<=n;x++){let m=r+x/n*o;u.x=p*Math.cos(m),u.y=p*Math.sin(m),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,f.push(d.x,d.y)}p+=h}for(let v=0;v<s;v++){let x=v*(n+1);for(let m=0;m<n;m++){let w=m+x,O=w,E=w+n+1,S=w+n+2,y=w+1;a.push(O,E,y),a.push(E,S,y)}}this.setIndex(a),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Js=class i extends en{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,f=[],p=new rt,h=new rt,u=[],d=[],v=[],x=[];for(let m=0;m<=n;m++){let w=[],O=m/n,E=o+O*a,S=t*Math.cos(E),y=Math.sqrt(t*t-S*S),g=0;m===0&&o===0?g=.5/e:m===n&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let U=b/e,C=s+U*r;p.x=-y*Math.cos(C),p.y=S,p.z=y*Math.sin(C),d.push(p.x,p.y,p.z),h.copy(p).normalize(),v.push(h.x,h.y,h.z),x.push(U+g,1-O),w.push(c++)}f.push(w)}for(let m=0;m<n;m++)for(let w=0;w<e;w++){let O=f[m][w+1],E=f[m][w],S=f[m+1][w],y=f[m+1][w+1];(m!==0||o>0)&&u.push(O,E,y),(m!==n-1||l<Math.PI)&&u.push(E,S,y)}this.setIndex(u),this.setAttribute("position",new Re(d,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var $s=class i extends en{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],p=[],h=new rt,u=new rt,d=new rt;for(let v=0;v<=n;v++){let x=o+v/n*a;for(let m=0;m<=s;m++){let w=m/s*r;u.x=(t+e*Math.cos(x))*Math.cos(w),u.y=(t+e*Math.cos(x))*Math.sin(w),u.z=e*Math.sin(x),c.push(u.x,u.y,u.z),h.x=t*Math.cos(w),h.y=t*Math.sin(w),d.subVectors(u,h).normalize(),f.push(d.x,d.y,d.z),p.push(m/s),p.push(v/n)}}for(let v=1;v<=n;v++)for(let x=1;x<=s;x++){let m=(s+1)*v+x-1,w=(s+1)*(v-1)+x-1,O=(s+1)*(v-1)+x,E=(s+1)*v+x;l.push(m,w,E),l.push(w,O,E)}this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ci(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xc(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xc(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=Ci(i[e]);for(let s in n)t[s]=n[s]}return t}function xc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Af(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Rl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var uh={clone:Ci,merge:qe},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ci(t.uniforms),this.uniformsGroups=Af(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ue().setHex(s.value);break;case"v2":this.uniforms[n].value=new te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ee().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gs=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ca,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Eo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ho=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$c,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},fo=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uo=class extends ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Za,endingEnd:Za}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ja:r=t,a=2*e-n;break;case $a:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ja:o=t,l=2*n-e;break;case $a:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=o*f}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,u=this._weightNext,d=(n-e)/(s-e),v=d*d,x=v*d,m=-h*x+2*h*v-h*d,w=(1+h)*x+(-1.5-2*h)*v+(-.5+h)*d+1,O=(-1-u)*x+(1.5+u)*v+.5*d,E=u*x-u*v;for(let S=0;S!==a;++S)r[S]=m*o[f+S]+w*o[c+S]+O*o[l+S]+E*o[p+S];return r}},po=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=(n-e)/(s-e),p=1-f;for(let h=0;h!==a;++h)r[h]=o[c+h]*p+o[l+h]*f;return r}},mo=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},go=class extends ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,f=this.inTangents,p=this.outTangents;if(!f||!p){let d=(n-e)/(s-e),v=1-d;for(let x=0;x!==a;++x)r[x]=o[c+x]*v+o[l+x]*d;return r}let h=a*2,u=t-1;for(let d=0;d!==a;++d){let v=o[c+d],x=o[l+d],m=u*h+d*2,w=p[m],O=p[m+1],E=t*h+d*2,S=f[E],y=f[E+1],g=If(n,e,w,S,s);r[d]=dh(g,v,O,y,x)}return r}};function dh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function If(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=dh(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qi(e,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qi(t.times,Array),values:Qi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Gr(t.settings)&&(n.settings={inTangents:Qi(t.settings.inTangents,Array),outTangents:Qi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new go(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Us:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Xr:e=this.InterpolantFactoryMethodSmooth;break;case Ya:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Xr;case this.InterpolantFactoryMethodBezier:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Gr(this.settings)&&(_c(this.settings.inTangents,t),_c(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Gr(this.settings)&&(yc(this.settings.inTangents,t),yc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){re("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&rf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xr,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],f=t[a+1];if(c!==f&&(a!==1||c!==t[0]))if(s)l=!0;else{let p=a*n,h=p-n,u=p+n;for(let d=0;d!==n;++d){let v=e[p+d];if(v!==e[h+d]||v!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let p=a*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[p+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _c(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function yc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=no;var li=class extends hn{constructor(t,e,n){super(t,e,n)}};li.prototype.ValueTypeName="bool";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=Us;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="color";var _o=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};_o.prototype.ValueTypeName="number";var yo=class extends ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let f=c+a;c!==f;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},js=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new yo(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends hn{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=Us;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};vo.prototype.ValueTypeName="vector";var bo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,o,a),r=!0},this.itemEnd=function(f){o++,s.onProgress!==void 0&&s.onProgress(f,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return c.push(f,p),this},this.removeHandler=function(f){let p=c.indexOf(f);return p!==-1&&c.splice(p,2),this},this.getHandler=function(f){for(let p=0,h=c.length;p<h;p+=2){let u=c[p],d=c[p+1];if(u.global&&(u.lastIndex=0),u.test(f))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ph=new bo,Mo=class{constructor(t){this.manager=t!==void 0?t:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends tn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ue(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Qs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ue(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},qa=new Ee,vc=new rt,bc=new rt,So=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new te(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ri,this._frameExtents=new te(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vc.setFromMatrixPosition(t.matrixWorld),e.position.copy(vc),bc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bc),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(qa,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===is||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vr=new rt,Hr=new Un,In=new rt,tr=class extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ee,this.projectionMatrix=new Ee,this.projectionMatrixInverse=new Ee,this.coordinateSystem=dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Hr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Hr,In.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Vr,Hr,In),In.x===1&&In.y===1&&In.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Hr,In.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ii=new rt,Mc=new te,Sc=new te,$e=class extends tr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ii.x,ii.y).multiplyScalar(-t/ii.z),ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ii.x,ii.y).multiplyScalar(-t/ii.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,Sc),e.subVectors(Sc,Mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mi=class extends tr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ja=class extends So{constructor(){super(new Mi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},er=class extends Qs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new ja}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ki=-90,ts=1,xs=class extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Ki,ts,t,e);s.layers=this.layers,this.add(s);let r=new $e(Ki,ts,t,e);r.layers=this.layers,this.add(r);let o=new $e(Ki,ts,t,e);o.layers=this.layers,this.add(o);let a=new $e(Ki,ts,t,e);a.layers=this.layers,this.add(a);let l=new $e(Ki,ts,t,e);l.layers=this.layers,this.add(l);let c=new $e(Ki,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===is)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,f]=this.children,p=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;t.isWebGLRenderer===!0?x=t.state.buffers.depth.getReversed():x=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),x&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(p,h,u),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},wo=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Cl="\\[\\]\\.:\\/",Pf=new RegExp("["+Cl+"]","g"),Il="[^"+Cl+"]",Lf="[^"+Cl.replace("\\.","")+"]",Nf=/((?:WC+[\/:])*)/.source.replace("WC",Il),Df=/(WCOD+)?/.source.replace("WCOD",Lf),Uf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),Ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),Of=new RegExp("^"+Nf+Df+Uf+Ff+"$"),Bf=["material","materials","bones","map"],Wr=["__proto__","constructor","prototype"],Qa=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Pf,"")}static parseTrackName(t){let e=Of.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Wr.includes(n)||Wr.includes(e.objectIndex)||Wr.includes(s)||Wr.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Qa;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);var wc=new Ee,nr=class{constructor(t,e,n=0,s=1/0){this.ray=new Hs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new os,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wc),this}intersectObject(t,e=!0,n=[]){return Ka(t,this,n,e),n.sort(Ec),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ka(t[s],this,n,e);return n.sort(Ec),n}};function Ec(i,t){return i.distance-t.distance}function Ka(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ka(r[o],t,e,!0)}}var tl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Pl(i,t,e,n){let s=zf(n);switch(e){case vl:return i*t;case Ml:return i*t/s.components*s.byteLength;case Io:return i*t/s.components*s.byteLength;case ui:return i*t*2/s.components*s.byteLength;case Po:return i*t*2/s.components*s.byteLength;case bl:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Lo:return i*t*4/s.components*s.byteLength;case rr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ar:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:case Fo:return Math.max(i,16)*Math.max(t,8)/4;case No:case Uo:return Math.max(i,8)*Math.max(t,8)/2;case Oo:case Bo:case ko:case Go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zo:case cr:case Vo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ta:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ea:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ia:case sa:case ra:return Math.ceil(i/4)*Math.ceil(t/4)*16;case oa:case aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case hr:case la:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zf(i){switch(i){case sn:case gl:return{byteLength:1,components:1};case vs:case xl:case En:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case wn:case To:case rn:return{byteLength:4,components:1};case _l:case yl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fh(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qf(i){let t=new WeakMap;function e(l,c){let f=l.array,p=l.usage,h=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,p),l.onUploadCallback();let d;if(f instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)d=i.HALF_FLOAT;else if(f instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)d=i.SHORT;else if(f instanceof Uint32Array)d=i.UNSIGNED_INT;else if(f instanceof Int32Array)d=i.INT;else if(f instanceof Int8Array)d=i.BYTE;else if(f instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:d,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let p=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,p);else{h.sort(s);let u=0;for(let d=1;d<h.length;d++){let v=h[u],x=h[d];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++u,h[u]=x)}h.length=u+1;for(let d=0,v=h.length;d<v;d++){let x=h[d];i.bufferSubData(f,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:o,update:a}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$f=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eu=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,nu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,su=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ru=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ou=`#ifdef USE_IRIDESCENCE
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
#endif`,au=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,uu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,du=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mu=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,gu=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,xu=`vec3 transformedNormal = objectNormal;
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
#endif`,_u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Su=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Eu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Tu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ru=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Cu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Iu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nu=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Du=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Uu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ou=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Bu=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,zu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Wu=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Xu=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Ju=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$u=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ju=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ku=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,td=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nd=`#if defined( USE_POINTS_UV )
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
#endif`,id=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,od=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ad=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ld=`#ifdef USE_MORPHTARGETS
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
#endif`,cd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ud=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,md=`#ifdef USE_NORMALMAP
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
#endif`,gd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Md=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ed=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ad=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Td=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Cd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Id=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Pd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Ld=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,Dd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ud=`#ifdef USE_SKINNING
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
#endif`,Fd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Od=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kd=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Vd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Hd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Xd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yd=`uniform sampler2D t2D;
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
}`,Zd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`#include <common>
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
}`,Kd=`#if DEPTH_PACKING == 3200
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
}`,tp=`#define DISTANCE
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
}`,ep=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,ap=`uniform vec3 diffuse;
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
}`,lp=`#define LAMBERT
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
}`,cp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,hp=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,up=`#define NORMAL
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
}`,dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,pp=`#define PHONG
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
}`,mp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,gp=`#define STANDARD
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
}`,xp=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,_p=`#define TOON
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
}`,yp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,vp=`uniform float size;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Mp=`#include <common>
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
}`,Sp=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,wp=`uniform float rotation;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Yf,alphahash_pars_fragment:Zf,alphamap_fragment:Jf,alphamap_pars_fragment:$f,alphatest_fragment:jf,alphatest_pars_fragment:Qf,aomap_fragment:Kf,aomap_pars_fragment:tu,batching_pars_vertex:eu,batching_vertex:nu,begin_vertex:iu,beginnormal_vertex:su,bsdfs:ru,iridescence_fragment:ou,bumpmap_pars_fragment:au,clipping_planes_fragment:lu,clipping_planes_pars_fragment:cu,clipping_planes_pars_vertex:hu,clipping_planes_vertex:fu,color_fragment:uu,color_pars_fragment:du,color_pars_vertex:pu,color_vertex:mu,common:gu,defaultnormal_vertex:xu,displacementmap_pars_vertex:_u,displacementmap_vertex:yu,emissivemap_fragment:vu,emissivemap_pars_fragment:bu,colorspace_fragment:Mu,colorspace_pars_fragment:Su,envmap_fragment:wu,envmap_common_pars_fragment:Eu,envmap_pars_fragment:Au,envmap_pars_vertex:Tu,envmap_physical_pars_fragment:Bu,envmap_vertex:Ru,fog_vertex:Cu,fog_pars_vertex:Iu,fog_fragment:Pu,fog_pars_fragment:Lu,gradientmap_pars_fragment:Nu,lightmap_pars_fragment:Du,lights_lambert_fragment:Uu,lights_lambert_pars_fragment:Fu,lights_pars_begin:Ou,lights_toon_fragment:zu,lights_toon_pars_fragment:ku,lights_phong_fragment:Gu,lights_phong_pars_fragment:Vu,lights_physical_fragment:Hu,lights_physical_pars_fragment:Wu,lights_fragment_begin:Xu,lights_fragment_maps:qu,lights_fragment_end:Yu,lightprobes_pars_fragment:Zu,logdepthbuf_fragment:Ju,logdepthbuf_pars_fragment:$u,logdepthbuf_pars_vertex:ju,logdepthbuf_vertex:Qu,map_fragment:Ku,map_pars_fragment:td,map_particle_fragment:ed,map_particle_pars_fragment:nd,metalnessmap_fragment:id,metalnessmap_pars_fragment:sd,morphinstance_vertex:rd,morphcolor_vertex:od,morphnormal_vertex:ad,morphtarget_pars_vertex:ld,morphtarget_vertex:cd,normal_fragment_begin:hd,normal_fragment_maps:fd,normal_pars_fragment:ud,normal_pars_vertex:dd,normal_vertex:pd,normalmap_pars_fragment:md,clearcoat_normal_fragment_begin:gd,clearcoat_normal_fragment_maps:xd,clearcoat_pars_fragment:_d,iridescence_pars_fragment:yd,opaque_fragment:vd,packing:bd,premultiplied_alpha_fragment:Md,project_vertex:Sd,dithering_fragment:wd,dithering_pars_fragment:Ed,roughnessmap_fragment:Ad,roughnessmap_pars_fragment:Td,shadowmap_pars_fragment:Rd,shadowmap_pars_vertex:Cd,shadowmap_vertex:Id,shadowmask_pars_fragment:Pd,skinbase_vertex:Ld,skinning_pars_vertex:Nd,skinning_vertex:Dd,skinnormal_vertex:Ud,specularmap_fragment:Fd,specularmap_pars_fragment:Od,tonemapping_fragment:Bd,tonemapping_pars_fragment:zd,transmission_fragment:kd,transmission_pars_fragment:Gd,uv_pars_fragment:Vd,uv_pars_vertex:Hd,uv_vertex:Wd,worldpos_vertex:Xd,background_vert:qd,background_frag:Yd,backgroundCube_vert:Zd,backgroundCube_frag:Jd,cube_vert:$d,cube_frag:jd,depth_vert:Qd,depth_frag:Kd,distance_vert:tp,distance_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:op,meshbasic_frag:ap,meshlambert_vert:lp,meshlambert_frag:cp,meshmatcap_vert:hp,meshmatcap_frag:fp,meshnormal_vert:up,meshnormal_frag:dp,meshphong_vert:pp,meshphong_frag:mp,meshphysical_vert:gp,meshphysical_frag:xp,meshtoon_vert:_p,meshtoon_frag:yp,points_vert:vp,points_frag:bp,shadow_vert:Mp,shadow_frag:Sp,sprite_vert:wp,sprite_frag:Ep},dr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ws(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new On(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:wi});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===Ai&&(e.minFilter=Ge),new xs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pa=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xs(1,10,null),this._boxMesh=new Ce(new On(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===jn||t.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ma(i,t,e){return new dr(i,{minFilter:Ai,generateMipmaps:t,type:En,colorSpace:Fs,depthBuffer:e})}function Ms(i,t,e){return new mn({name:i,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:nn,blending:wi,depthTest:!1,depthWrite:!1})}function mh(i){return Ms(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gh(i){return Ms(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ap=256,xh=256,Tp=512,Dl=class{constructor(t){this._cubeMapGenerator=new pa(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(ha(6/r),16),Ap),a=Math.min(2*o,xh),l=2/a,c=2/o,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ma(o,!1,!1),n.texture.minFilter=Ge);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Rp());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===jn||t.mapping===fi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ha(s),xh),Tp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ma(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Rp(){return Ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Vt={common:{diffuse:{value:new ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ue(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Gn={basic:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ue(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:qe([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ue(0)},specular:{value:new ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:qe([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:qe([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ue(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:qe([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:qe([Vt.points,Vt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:qe([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:qe([Vt.common,Vt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:qe([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:qe([Vt.sprite,Vt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:qe([Vt.common,Vt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:qe([Vt.lights,Vt.fog,{color:{value:new ue(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Gn.physical={uniforms:qe([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ue(0)},specularColor:{value:new ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var ua={r:0,b:0,g:0},Cp=new Ee,Oh=new le;Oh.set(-1,0,0,0,1,0,0,0,1);function Ip(i,t,e,n,s,r){let o=new ue(0),a=s===!0?0:1,l,c,f=null,p=0,h=null,u=new WeakMap,d=null;function v(S){let y=S.isScene===!0?S.background:null;if(y&&y.isTexture){let g=y.mapping;(g===jn||g===fi||g===ir||g===sr)&&S.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(S):y=t.get(y)}return y}function x(S){let y=S.background,g=u.get(S);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(S,g));let b=S.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let U=y.image;if(!(U&&(y.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;d===null&&(d=new Dl(i)),g.renderTarget=d.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function m(S){let y=!1,g=v(S);g===null?O(o,a):g&&g.isColor&&(O(g,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(S,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new Ce(new On(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Ci(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Oh),c.material.toneMapped=ge.getTransfer(g.colorSpace)!==Se,(f!==g||p!==g.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=g,p=g.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ce(new oi(2,2),new mn({name:"BackgroundMaterial",uniforms:Ci(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ge.getTransfer(g.colorSpace)!==Se,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(f!==g||p!==g.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=g,p=g.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function O(S,y){S.getRGB(ua,Rl(i)),e.buffers.color.setClear(ua.r,ua.g,ua.b,y,r)}function E(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),a=y,O(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,O(o,a)},render:m,addToRenderList:w,dispose:E}}function Pp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(T,L,P,N,F){let j=!1,k=p(T,N,P,L);r!==k&&(r=k,c(r.object)),j=u(T,N,P,F),j&&d(T,N,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,E(T,L,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function f(T){return i.deleteVertexArray(T)}function p(T,L,P,N){let F=N.wireframe===!0,j=n[L.id];j===void 0&&(j={},n[L.id]=j);let k=T.isInstancedMesh===!0?T.id:0,tt=j[k];tt===void 0&&(tt={},j[k]=tt);let V=tt[P.id];V===void 0&&(V={},tt[P.id]=V);let J=V[F];return J===void 0&&(J=h(l()),V[F]=J),J}function h(T){let L=[],P=[],N=[];for(let F=0;F<e;F++)L[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:N,object:T,attributes:{},index:null}}function u(T,L,P,N){let F=r.attributes,j=L.attributes,k=0,tt=P.getAttributes();for(let V in tt)if(tt[V].location>=0){let it=F[V],Q=j[V];if(Q===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),it===void 0||it.attribute!==Q||Q&&it.data!==Q.data)return!0;k++}return r.attributesNum!==k||r.index!==N}function d(T,L,P,N){let F={},j=L.attributes,k=0,tt=P.getAttributes();for(let V in tt)if(tt[V].location>=0){let it=j[V];it===void 0&&(V==="instanceMatrix"&&T.instanceMatrix&&(it=T.instanceMatrix),V==="instanceColor"&&T.instanceColor&&(it=T.instanceColor));let Q={};Q.attribute=it,it&&it.data&&(Q.data=it.data),F[V]=Q,k++}r.attributes=F,r.attributesNum=k,r.index=N}function v(){let T=r.newAttributes;for(let L=0,P=T.length;L<P;L++)T[L]=0}function x(T){m(T,0)}function m(T,L){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[T]=1,N[T]===0&&(i.enableVertexAttribArray(T),N[T]=1),F[T]!==L&&(i.vertexAttribDivisor(T,L),F[T]=L)}function w(){let T=r.newAttributes,L=r.enabledAttributes;for(let P=0,N=L.length;P<N;P++)L[P]!==T[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function O(T,L,P,N,F,j,k){k===!0?i.vertexAttribIPointer(T,L,P,F,j):i.vertexAttribPointer(T,L,P,N,F,j)}function E(T,L,P,N){v();let F=N.attributes,j=P.getAttributes(),k=L.defaultAttributeValues;for(let tt in j){let V=j[tt];if(V.location>=0){let J=F[tt];if(J===void 0&&(tt==="instanceMatrix"&&T.instanceMatrix&&(J=T.instanceMatrix),tt==="instanceColor"&&T.instanceColor&&(J=T.instanceColor)),J!==void 0){let it=J.normalized,Q=J.itemSize,et=t.get(J);if(et===void 0)continue;let K=et.buffer,X=et.type,ft=et.bytesPerElement,Y=X===i.INT||X===i.UNSIGNED_INT||J.gpuType===To;if(J.isInterleavedBufferAttribute){let lt=J.data,nt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,B=J.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Z=0;Z<V.locationSize;Z++)m(V.location+Z,lt.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Z=0;Z<V.locationSize;Z++)x(V.location+Z);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Z=0;Z<V.locationSize;Z++)O(V.location+Z,Q/V.locationSize,X,it,nt*ft,(B+Q/V.locationSize*Z)*ft,Y)}else{if(J.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt,J.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let lt=0;lt<V.locationSize;lt++)x(V.location+lt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let lt=0;lt<V.locationSize;lt++)O(V.location+lt,Q/V.locationSize,X,it,Q*ft,Q/V.locationSize*lt*ft,Y)}}else if(k!==void 0){let it=k[tt];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(V.location,it);break;case 3:i.vertexAttrib3fv(V.location,it);break;case 4:i.vertexAttrib4fv(V.location,it);break;default:i.vertexAttrib1fv(V.location,it)}}}}w()}function S(){U();for(let T in n){let L=n[T];for(let P in L){let N=L[P];for(let F in N){let j=N[F];for(let k in j)f(j[k].object),delete j[k];delete N[F]}}delete n[T]}}function y(T){if(n[T.id]===void 0)return;let L=n[T.id];for(let P in L){let N=L[P];for(let F in N){let j=N[F];for(let k in j)f(j[k].object),delete j[k];delete N[F]}}delete n[T.id]}function g(T){for(let L in n){let P=n[L];for(let N in P){let F=P[N];if(F[T.id]===void 0)continue;let j=F[T.id];for(let k in j)f(j[k].object),delete j[k];delete F[T.id]}}}function b(T){for(let L in n){let P=n[L],N=T.isInstancedMesh===!0?T.id:0,F=P[N];if(F!==void 0){for(let j in F){let k=F[j];for(let tt in k)f(k[tt].object),delete k[tt];delete F[j]}delete P[N],Object.keys(P).length===0&&delete n[L]}}}function U(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:x,disableUnusedAttributes:w}}function Lp(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function a(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Np(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==An&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==sn&&g!==rn&&!b&&n.convert(g)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(ae("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),O=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:w,maxVaryings:O,maxFragmentUniforms:E,maxSamples:S,samples:y}}function Dp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new cn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let u=p.length!==0||h||n!==0||s;return s=h,n=p.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,h){e=f(p,h,0)},this.setState=function(p,h,u){let d=p.clippingPlanes,v=p.clipIntersection,x=p.clipShadows,m=i.get(p);if(!s||d===null||d.length===0||r&&!x)r?f(null):c();else{let w=r?0:n,O=w*4,E=m.clippingState||null;l.value=E,E=f(d,h,O,u);for(let S=0;S!==O;++S)E[S]=e[S];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(p,h,u,d){let v=p!==null?p.length:0,x=null;if(v!==0){if(x=l.value,d!==!0||x===null){let m=u+v*4,w=h.matrixWorldInverse;a.getNormalMatrix(w),(x===null||x.length<m)&&(x=new Float32Array(m));for(let O=0,E=u;O!==v;++O,E+=4)o.copy(p[O]).applyMatrix4(w,a),o.normal.toArray(x,E),x[E+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}var _h=256,Up=3,Fp=20,Bh=256,zh=16,Op=3,Bp=new rt,zp=new ue,ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pa(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Bp}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(zp));let x=new xs(n,s,f);return x.position.copy(a),x.update(l,t),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=d,t.background=v,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(_h,ha(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===fi?this._setSize(t.image.length===0?_h:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ma(t,!1,!1),n=Math.log2(t)-Up;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ma(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kp(),this._integrationMaterial=Gp());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zh);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Op)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Bh*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vp());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function kp(){return Ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Gp(){return Ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vp(){return Ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fp}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hp(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?o(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===ir||u===sr)if(t.has(h)){let d=t.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let v=new dr(d.height);return v.fromEquirectangularTexture(i,h),t.set(h,v),h.addEventListener("dispose",c),a(v.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,d=u===ir||u===sr,v=u===jn||u===fi;if(d||v){let x=e.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new ga(i)),x=d?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),x.texture;if(x!==void 0)return x.texture;{let w=h.image;return d&&w&&w.height>0||v&&w&&l(w)?(n===null&&(n=new ga(i)),x=d?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,e.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function a(h,u){return u===ir?h.mapping=jn:u===sr&&(h.mapping=fi),h}function l(h){let u=0,d=6;for(let v=0;v<d;v++)h[v]!==void 0&&u++;return u===d}function c(h){let u=h.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Wp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ln("WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function f(d){let v=d.attributes;for(let x in v)t.update(v[x],i.ARRAY_BUFFER)}function p(d){let v=d.index,x=d.attributes.position,m=0;if(x===void 0)return;let w=v!==null?v.count:x.count-1,O=x.count>=65535?fs:hs,E=new O(Math.ceil(w/3)*6,1),S=E.array;if(v!==null){let g=v.array;m=v.version;for(let b=0,U=0;b<w;b+=3){let C=g[b+0],T=g[b+1],L=g[b+2];S[U++]=C,S[U++]=T,S[U++]=T,S[U++]=L,S[U++]=L,S[U++]=C}}else{m=x.version;for(let g=0,b=0;g<w;g+=3){let U=g+0,C=g+1,T=g+2;S[b++]=U,S[b++]=C,S[b++]=C,S[b++]=T,S[b++]=T,S[b++]=U}}E.version=m;let y=r.get(d);y&&t.remove(y),r.set(d,E)}function h(d){let v=r.get(d);if(v){let x=d.index;x!==null&&v.version<x.version&&p(d)}else p(d);return r.get(d)}function u(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function qp(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,h){i.drawElements(n,h,r,p*o),e.update(h,n,1)}function c(p,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,p*o,u),e.update(h,n,u))}function f(p,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,p,0,u);let v=0;for(let x=0;x<u;x++)v+=h[x];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Yp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:re("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zp(i,t,e){let n=new WeakMap,s=new we;function r(o,a,l){let c=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=f!==void 0?f.length:0,h=n.get(a);if(h===void 0||h.count!==p){let U=function(){g.dispose(),n.delete(a),a.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],w=a.morphAttributes.color||[],O=0;u===!0&&(O=1),d===!0&&(O=2),v===!0&&(O=3);let E=a.attributes.position.count*O,S=1;E>t.maxTextureSize&&(S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let y=new Float32Array(E*S*4*p),g=new ks(y,E,S,p);g.type=rn,g.needsUpdate=!0;let b=O*4;for(let C=0;C<p;C++){let T=x[C],L=m[C],P=w[C],N=E*S*4*C;for(let F=0;F<T.count;F++){let j=F*b;u===!0&&(s.fromBufferAttribute(T,F),y[N+j+0]=s.x,y[N+j+1]=s.y,y[N+j+2]=s.z,y[N+j+3]=0),d===!0&&(s.fromBufferAttribute(L,F),y[N+j+4]=s.x,y[N+j+5]=s.y,y[N+j+6]=s.z,y[N+j+7]=0),v===!0&&(s.fromBufferAttribute(P,F),y[N+j+8]=s.x,y[N+j+9]=s.y,y[N+j+10]=s.z,y[N+j+11]=P.itemSize===4?s.w:1)}}h={count:p,texture:g,size:new te(E,S)},n.set(a,h),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Jp(i,t,e,n,s){let r=new WeakMap;function o(c){let f=s.render.frame,p=c.geometry,h=t.get(c,p);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function a(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:o,dispose:a}}var $p={[al]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[hl]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[fl]:"CUSTOM_TONE_MAPPING"};function jp(i,t,e,n,s,r){let o=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,f=new en;f.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Re([0,2,0,0,2,0],2));let p=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Ce(f,p),u=new Mi(-1,1,1,-1,0,1),d=null,v=null,x=!1,m,w=null,O=[],E=!1,S=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<O.length;b++){let U=O[b];U.setSize&&U.setSize(y,g)}},this.setEffects=function(y){O=y,E=O.length>0&&O[0].isRenderPass===!0;let g=o.width,b=o.height;O.length>0&&a===null&&(a=new Ke(g,b,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(g,b,{type:En,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&O.some(C=>C.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&c===null&&(c=new $n(g,b),r===!0&&(c.format=zn,c.type=Ti)),o.dispose(),o.depthTexture=U?c:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let C=0;C<O.length;C++){let T=O[C];T.setSize&&T.setSize(g,b),U&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(y,g){if(x||y.toneMapping===Bn&&O.length===0)return!1;if(w=g,g!==null){let b=g.width,U=g.height;(o.width!==b||o.height!==U)&&this.setSize(b,U)}return E===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Bn,!0},this.hasRenderPass=function(){return E},this.end=function(y){y.toneMapping=m,x=!0;let g=performance.now(),b=(g-S)/1e3;S=g;let U=o,C=a;for(let T=0;T<O.length;T++){let L=O[T];L.enabled!==!1&&(L.render(y,C,U,b),L.needsSwap!==!1&&(U=C,C=C===a?l:a))}if(d!==y.outputColorSpace||v!==y.toneMapping){d=y.outputColorSpace,v=y.toneMapping,p.defines={},ge.getTransfer(d)===Se&&(p.defines.SRGB_TRANSFER="");let T=$p[v];T&&(p.defines[T]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=U.texture,y.setRenderTarget(w),y.render(h,u),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),p.dispose()}}var kh=new Qe,Gh=new $n(1,1),Vh=new Xs(1),Hh=new ks,Wh=new oo,Xh=new Ws,yh=[],vh=[],bh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Ss(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yh[s];if(r===void 0&&(r=new Float32Array(s),yh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _a(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Kp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),Oe(e,n)}}function im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Oe(e,n)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Oe(e,n)}}function rm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function ya(i){return i.version===0&&(i.compareFunction=El,i.needsUpdate=!0),i}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ya(Gh):r=kh,e.setTexture2D(t||r,s)}function pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ya(Vh):r=Xh,e.setTextureCube(t||r,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function xm(i){switch(i){case 5126:return Qp;case 35664:return Kp;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return fm;case 36296:return um;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function _m(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){let e=Ss(t,this.size,2);i.uniform2fv(this.addr,e)}function vm(i,t){let e=Ss(t,this.size,3);i.uniform3fv(this.addr,e)}function bm(i,t){let e=Ss(t,this.size,4);i.uniform4fv(this.addr,e)}function Mm(i,t){let e=Ss(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sm(i,t){let e=Ss(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function wm(i,t){let e=Ss(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Em(i,t){i.uniform1iv(this.addr,t)}function Am(i,t){i.uniform2iv(this.addr,t)}function Tm(i,t){i.uniform3iv(this.addr,t)}function Rm(i,t){i.uniform4iv(this.addr,t)}function Cm(i,t){i.uniform1uiv(this.addr,t)}function Im(i,t){i.uniform2uiv(this.addr,t)}function Pm(i,t){i.uniform3uiv(this.addr,t)}function Lm(i,t){i.uniform4uiv(this.addr,t)}function Nm(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ya(Gh):o=kh;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Dm(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wh,r[o])}function Um(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ya(Vh):o=Xh;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Fm(i,t,e){let n=this.cache,s=t.length,r=_a(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Hh,r[o])}function Om(i){switch(i){case 5126:return _m;case 35664:return ym;case 35665:return vm;case 35666:return bm;case 35674:return Mm;case 35675:return Sm;case 35676:return wm;case 5124:case 35670:return Em;case 35667:case 35671:return Am;case 35668:case 35672:return Tm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Im;case 36295:return Pm;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}var Ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=xm(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Om(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ll=/(\w+)(\])?(\[|\.)?/g;function wh(i,t){i.seq.push(t),i.map[t.id]=t}function Bm(i,t,e){let n=i.name,s=n.length;for(Ll.lastIndex=0;;){let r=Ll.exec(n),o=Ll.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){wh(e,c===void 0?new Ul(a,i,t):new Fl(a,i,t));break}else{let p=e.map[a];p===void 0&&(p=new Ol(a),wh(e,p)),e=p}}}var bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Bm(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var zm=37297,km=0;function Gm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Ah=new le;function Vm(i){ge._getMatrix(Ah,ge.workingColorSpace,i);let t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Os:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Th(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Gm(i.getShaderSource(t),a)}else return r}function Hm(i,t){let e=Vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Wm={[al]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[hl]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[fl]:"Custom"};function Xm(i,t){let e=Wm[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var da=new rt;function qm(){ge.getLuminanceCoefficients(da);let i=da.x.toFixed(4),t=da.y.toFixed(4),e=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Zm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ur(i){return i!==""}function Rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $m=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace($m,jm)}function jm(i,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bl(e)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(Qm,Km)}function Km(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var t0={[Si]:"SHADOWMAP_TYPE_PCF",[_s]:"SHADOWMAP_TYPE_VSM"};function e0(i){return t0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var n0={[fi]:"ENVMAP_MODE_REFRACTION"};function i0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":n0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var s0={[Eo]:"ENVMAP_BLENDING_MULTIPLY",[Yc]:"ENVMAP_BLENDING_MIX",[Zc]:"ENVMAP_BLENDING_ADD"};function r0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":s0[i.combine]||"ENVMAP_BLENDING_NONE"}function o0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=e0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=i0(e),p=r0(e),h=Ym(e),u=Zm(r),d=s.createProgram(),v,x,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),v.length>0&&(v+=`
`),x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ur).join(`
`),x.length>0&&(x+=`
`)):(v=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),x=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?de.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Hm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),o=Bl(o),o=Rh(o,e),o=Ch(o,e),a=Bl(a),a=Rh(a,e),a=Ch(a,e),o=Ih(o),a=Ih(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,x=["#define varying in",e.glslVersion===Tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=m+v+o,O=m+x+a,E=Eh(s,s.VERTEX_SHADER,w),S=Eh(s,s.FRAGMENT_SHADER,O);s.attachShader(d,E),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function y(C){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(d)||"",L=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(S)||"",N=T.trim(),F=L.trim(),j=P.trim(),k=!0,tt=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,E,S);else{let V=Th(s,E,"vertex"),J=Th(s,S,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+V+`
`+J)}else N!==""?ae("WebGLProgram: Program Info Log:",N):(F===""||j==="")&&(tt=!1);tt&&(C.diagnostics={runnable:k,programLog:N,vertexShader:{log:F,prefix:v},fragmentShader:{log:j,prefix:x}})}s.deleteShader(E),s.deleteShader(S),g=new bs(s,d),b=Jm(s,d)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(d,zm)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=E,this.fragmentShader=S,this}var a0=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kl(t),e.set(t,n)),n}},kl=class{constructor(t){this.id=a0++,this.code=t,this.usedTimes=0}};function l0(i){return i===ui||i===cr||i===hr}function c0(i,t,e,n,s,r){let o=new os,a=new zl,l=new Set,c=[],f=new Map,p=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,b,U,C,T,L){let P=C.fog,N=T.geometry,F=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,k=t.get(g.envMap||F,j),tt=h[g.type],V=n.precision;g.precision!==null&&(V=n.getMaxPrecision(g.precision),V!==g.precision&&ae("WebGLProgram.getParameters:",g.precision,"not supported, using",V,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=J!==void 0?J.length:0,Q=0;N.morphAttributes.position!==void 0&&(Q=1),N.morphAttributes.normal!==void 0&&(Q=2),N.morphAttributes.color!==void 0&&(Q=3);let et,K,X,ft;if(tt){let Pt=Gn[tt];et=Pt.vertexShader,K=Pt.fragmentShader}else{et=g.vertexShader,K=g.fragmentShader;let Pt=a.getVertexShaderStage(g),fe=a.getFragmentShaderStage(g);a.update(g,Pt,fe),X=Pt.id,ft=fe.id}let Y=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),nt=T.isInstancedMesh===!0,B=T.isBatchedMesh===!0,Z=!!g.map,dt=!!g.matcap,I=!!k,st=I&&k.isPMREMTexture===!0,_t=!!g.aoMap,zt=!!g.lightMap,kt=!!g.bumpMap&&g.wireframe===!1,qt=!!g.normalMap,mt=!!g.displacementMap,Mt=!!g.emissiveMap,ie=!!g.metalnessMap,ee=!!g.roughnessMap,Ht=g.anisotropy>0,z=g.clearcoat>0,Jt=g.diffuseRoughness>0,At=g.dispersion>0,jt=g.retroreflectivity>0,Tt=g.iridescence>0,be=g.sheen>0,Qt=g.transmission>0,oe=Ht&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,M=z&&!!g.clearcoatNormalMap,ht=z&&!!g.clearcoatRoughnessMap,Et=Jt&&!!g.diffuseRoughnessMap,vt=Tt&&!!g.iridescenceMap,Nt=Tt&&!!g.iridescenceThicknessMap,Dt=be&&!!g.sheenColorMap,gt=be&&!!g.sheenRoughnessMap,xt=!!g.specularMap,Lt=!!g.specularColorMap,Gt=!!g.specularIntensityMap,q=Qt&&!!g.transmissionMap,pt=Qt&&!!g.thicknessMap,St=!!g.gradientMap,Ct=!!g.alphaMap,Ot=g.alphaTest>0,Bt=!!g.alphaHash,Kt=!!g.extensions,wt=Bn;g.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(wt=i.toneMapping);let ce=st?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Yt={shaderID:tt,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:K,defines:g.defines,customVertexShaderID:X,customFragmentShaderID:ft,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:V,batching:B,batchingColor:B&&T._colorsTexture!==null,instancing:nt,instancingColor:nt&&T.instanceColor!==null,instancingMorph:nt&&T.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Z,matcap:dt,envMap:I,envMapMode:I&&k.mapping,envMapPMREM:st,envMapMaxLod:st?ce.length-1:null,envMapSize:st?ce[0].width:null,aoMap:_t,lightMap:zt,bumpMap:kt,normalMap:qt,displacementMap:mt,emissiveMap:Mt,normalMapObjectSpace:qt&&g.normalMapType===jc,normalMapTangentSpace:qt&&g.normalMapType===ca,packedNormalMap:qt&&g.normalMapType===ca&&l0(g.normalMap.format),metalnessMap:ie,roughnessMap:ee,anisotropy:Ht,anisotropyMap:oe,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:M,clearcoatRoughnessMap:ht,diffuseRoughness:Jt,diffuseRoughnessMap:Et,dispersion:At,retroreflection:jt,iridescence:Tt,iridescenceMap:vt,iridescenceThicknessMap:Nt,sheen:be,sheenColorMap:Dt,sheenRoughnessMap:gt,specularMap:xt,specularColorMap:Lt,specularIntensityMap:Gt,transmission:Qt,transmissionMap:q,thicknessMap:pt,gradientMap:St,opaque:g.transparent===!1&&g.blending===ys&&g.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Ot,alphaHash:Bt,combine:g.combine,mapUv:Z&&u(g.map.channel),aoMapUv:_t&&u(g.aoMap.channel),lightMapUv:zt&&u(g.lightMap.channel),bumpMapUv:kt&&u(g.bumpMap.channel),normalMapUv:qt&&u(g.normalMap.channel),displacementMapUv:mt&&u(g.displacementMap.channel),emissiveMapUv:Mt&&u(g.emissiveMap.channel),metalnessMapUv:ie&&u(g.metalnessMap.channel),roughnessMapUv:ee&&u(g.roughnessMap.channel),anisotropyMapUv:oe&&u(g.anisotropyMap.channel),clearcoatMapUv:D&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:M&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:gt&&u(g.sheenRoughnessMap.channel),specularMapUv:xt&&u(g.specularMap.channel),specularColorMapUv:Lt&&u(g.specularColorMap.channel),specularIntensityMapUv:Gt&&u(g.specularIntensityMap.channel),transmissionMapUv:q&&u(g.transmissionMap.channel),thicknessMapUv:pt&&u(g.thicknessMap.channel),alphaMapUv:Ct&&u(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(qt||Ht),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!N.attributes.uv&&(Z||Ct),fog:!!P,useFog:g.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&qt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:lt,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:Q,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:Z&&g.map.isVideoTexture===!0&&ge.getTransfer(g.map.colorSpace)===Se,decodeVideoTextureEmissive:Mt&&g.emissiveMap.isVideoTexture===!0&&ge.getTransfer(g.emissiveMap.colorSpace)===Se,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===gn,flipSided:g.side===nn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||B)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let U in g.defines)b.push(U),b.push(g.defines[U]);return g.isRawShaderMaterial===!1&&(x(b,g),m(b,g)),b.push(g.customProgramCacheKey),b.join()}function x(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function m(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function w(g){let b=h[g.type],U;if(b){let C=Gn[b];U=uh.clone(C.uniforms)}else U=g.uniforms;return U}function O(g,b){let U=f.get(b);return U!==void 0?++U.usedTimes:(U=new o0(i,b,g,s),c.push(U),f.set(b,U)),U}function E(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),f.delete(g.cacheKey),g.destroy()}}function S(g){a.remove(g)}function y(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:w,acquireProgram:O,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:y}}function h0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function f0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function a(h,u,d,v,x,m){let w=i[t];return w===void 0?(w={id:h.id,object:h,geometry:u,material:d,materialVariant:o(h),groupOrder:v,renderOrder:h.renderOrder,z:x,group:m},i[t]=w):(w.id=h.id,w.object=h,w.geometry=u,w.material=d,w.materialVariant=o(h),w.groupOrder=v,w.renderOrder=h.renderOrder,w.z=x,w.group=m),t++,w}function l(h,u,d,v,x,m,w){w.reversedDepth===!0&&(x=-x);let O=a(h,u,d,v,x,m);d.transmission>0?n.push(O):d.transparent===!0?s.push(O):e.push(O)}function c(h,u,d,v,x,m){let w=a(h,u,d,v,x,m);d.transmission>0?n.unshift(w):d.transparent===!0?s.unshift(w):e.unshift(w)}function f(h,u){e.length>1&&e.sort(h||f0),n.length>1&&n.sort(u||Lh),s.length>1&&s.sort(u||Lh)}function p(){for(let h=t,u=i.length;h<u;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:f}}function u0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function d0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new rt,color:new ue};break;case"SpotLight":e={position:new rt,direction:new rt,color:new ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new rt,color:new ue,distance:0,decay:0};break;case"HemisphereLight":e={direction:new rt,skyColor:new ue,groundColor:new ue};break;case"RectAreaLight":e={color:new ue,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=e,e}}}function p0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m0=0;function g0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function x0(i){let t=new d0,e=p0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new rt,r=new Ee,o=new Ee;function a(c){let f=0,p=0,h=0,u=0,d=0,v=0,x=0,m=0,w=0,O=0,E=0,S=0,y=0,g=0,b=0,U=0;c.sort(g0);for(let T=0,L=c.length;T<L;T++){let P=c[T],N=P.color,F=P.intensity,j=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ui?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=N.r*F,p+=N.g*F,h+=N.b*F;else if(P.isSunLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=k;let it=V.getViewportCount();for(let Q=0;Q<it;Q++)n.sunShadowMatrix[v+Q]=V.getMatrix(Q),n.sunShadowCascade[v+Q]=V._cascadeData[Q];v+=it,d++}n.sun[u]=tt,u++}else if(P.isDirectionalLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[x]=J,n.directionalShadowMap[x]=k,n.directionalShadowMatrix[x]=P.shadow.matrix,S++}n.directional[x]=tt,x++}else if(P.isSpotLight){let tt=t.get(P);tt.position.setFromMatrixPosition(P.matrixWorld),tt.color.copy(N).multiplyScalar(F),tt.distance=j,tt.coneCos=Math.cos(P.angle),tt.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),tt.decay=P.decay,n.spot[w]=tt;let V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&U++),n.spotLightMatrix[w]=V.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[w]=J,n.spotShadowMap[w]=k,g++}w++}else if(P.isRectAreaLight){let tt=t.get(P);tt.color.copy(N).multiplyScalar(F),tt.halfWidth.set(P.width*.5,0,0),tt.halfHeight.set(0,P.height*.5,0),n.rectArea[O]=tt,O++}else if(P.isPointLight){let tt=t.get(P);if(tt.color.copy(P.color).multiplyScalar(P.intensity),tt.distance=P.distance,tt.decay=P.decay,P.castShadow){let V=P.shadow,J=e.get(P);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=P.shadow.matrix,y++}n.point[m]=tt,m++}else if(P.isHemisphereLight){let tt=t.get(P);tt.skyColor.copy(P.color).multiplyScalar(F),tt.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[E]=tt,E++}}O>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=p,n.ambient[2]=h;let C=n.hash;(C.sunLength!==u||C.directionalLength!==x||C.pointLength!==m||C.spotLength!==w||C.rectAreaLength!==O||C.hemiLength!==E||C.numSunShadows!==d||C.numDirectionalShadows!==S||C.numPointShadows!==y||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=x,n.spot.length=w,n.rectArea.length=O,n.point.length=m,n.hemi.length=E,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=g,n.spotShadowMap.length=g,n.spotLightMatrix.length=g+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,C.sunLength=u,C.directionalLength=x,C.pointLength=m,C.spotLength=w,C.rectAreaLength=O,C.hemiLength=E,C.numSunShadows=d,C.numDirectionalShadows=S,C.numPointShadows=y,C.numSpotShadows=g,C.numSpotMaps=b,n.version=m0++)}function l(c,f){let p=0,h=0,u=0,d=0,v=0,x=0,m=f.matrixWorldInverse;for(let w=0,O=c.length;w<O;w++){let E=c[w];if(E.isSunLight){let S=n.sun[p];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),p++}else if(E.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(E.isSpotLight){let S=n.spot[d];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(E.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(E.width*.5,0,0),S.halfHeight.set(0,E.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(E.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Dh(i){let t=new x0(i),e=[],n=[],s=[];function r(p){f.camera=p,e.length=0,n.length=0,s.length=0}function o(p){p.isLightProbeGrid?s.push(p):e.push(p)}function a(p){n.push(p)}function l(){t.setup(e),s.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){t.setupView(e,p)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Dh(i),t.set(s,[a])):r>=o.length?(a=new Dh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,b0=[new rt(1,0,0),new rt(-1,0,0),new rt(0,1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1)],M0=[new rt(0,-1,0),new rt(0,-1,0),new rt(0,0,1),new rt(0,0,-1),new rt(0,-1,0),new rt(0,-1,0)],Uh=new Ee,fr=new rt,Nl=new rt;function S0(i,t,e){let n=new ri,s=new te,r=new te,o=new we,a=new ho,l=new fo,c={},f=e.maxTextureSize,p={[hi]:nn,[nn]:hi,[gn]:gn},h=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new te},radius:{value:4}},vertexShader:y0,fragmentShader:v0}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let d=new en;d.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ce(d,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Si;let m=this.type;this.render=function(y,g,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===Rc&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Si);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),L=i.state;L.setBlending(wi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=m!==this.type;P&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=y.length;N<F;N++){let j=y[N],k=j.shadow;if(k===void 0){ae("WebGLShadowMap:",j,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let tt=k.getFrameExtents();s.multiply(tt),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/tt.x),s.x=r.x*tt.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/tt.y),s.y=r.y*tt.y,k.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=V,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===_s){if(j.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Ke(s.x,s.y,{format:ui,type:En,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),k.map.texture.name=j.name+".shadowMap",k.map.depthTexture=new $n(s.x,s.y,rn),k.map.depthTexture.name=j.name+".shadowMapDepth",k.map.depthTexture.format=Nn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pe,k.map.depthTexture.magFilter=Pe}else j.isPointLight?(k.map=new dr(s.x),k.map.depthTexture=new Xs(s.x,wn)):(k.map=new Ke(s.x,s.y),k.map.depthTexture=new $n(s.x,s.y,wn)),k.map.depthTexture.name=j.name+".shadowMap",k.map.depthTexture.format=Nn,this.type===Si?(k.map.depthTexture.compareFunction=V?wl:Sl,k.map.depthTexture.minFilter=Ge,k.map.depthTexture.magFilter=Ge):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Pe,k.map.depthTexture.magFilter=Pe);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let J=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();j.isPointLight!==!0&&k.updateMatrices(j,b);let it=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:b.layers;for(let Q=0;Q<J;Q++){let et=k.getCamera(Q);if(j.isPointLight){let K=k.camera,X=k.matrix,ft=j.distance||K.far;ft!==K.far&&(K.far=ft,K.updateProjectionMatrix()),fr.setFromMatrixPosition(j.matrixWorld),K.position.copy(fr),Nl.copy(K.position),Nl.add(b0[Q]),K.up.copy(M0[Q]),K.lookAt(Nl),K.updateMatrixWorld(),X.makeTranslation(-fr.x,-fr.y,-fr.z),Uh.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Uh,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(k.map),i.clear());let K=k.getViewport(Q);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),L.viewport(o)}n=k.getFrustum(Q),E(g,b,et,j,it,this.type)}k.isPointLightShadow!==!0&&this.type===_s&&w(k,b),k.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(U,C,T)};function w(y,g){let b=t.update(v);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null?y.mapPass=new Ke(s.x,s.y,{format:ui,type:En}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),h.uniforms.shadow_pass.value=y.map.depthTexture,h.uniforms.resolution.value.set(y.map.width,y.map.height),h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(g,null,b,h,v,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(g,null,b,u,v,null)}function O(y,g,b,U){let C=null,T=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(T!==void 0)C=T;else if(C=b.isPointLight===!0?l:a,i.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=C.uuid,P=g.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let F=N[P];F===void 0&&(F=C.clone(),N[P]=F,g.addEventListener("dispose",S)),C=F}if(C.visible=g.visible,C.wireframe=g.wireframe,U===_s?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:p[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let L=i.properties.get(C);L.light=b}return C}function E(y,g,b,U,C,T){if(!y.visible)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&T===_s)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let N=t.update(y),F=y.material;if(Array.isArray(F)){let j=N.groups;for(let k=0,tt=j.length;k<tt;k++){let V=j[k],J=F[V.materialIndex];if(J&&J.visible){let it=O(y,J,U,T);y.onBeforeShadow(i,y,g,b,N,it,V),i.renderBufferDirect(b,null,N,it,y,V),y.onAfterShadow(i,y,g,b,N,it,V)}}}else if(F.visible){let j=O(y,F,U,T);y.onBeforeShadow(i,y,g,b,N,j,null),i.renderBufferDirect(b,null,N,j,y,null),y.onAfterShadow(i,y,g,b,N,j,null)}}let P=y.children;for(let N=0,F=P.length;N<F;N++)E(P[N],g,b,U,C,T)}function S(y){y.target.removeEventListener("dispose",S);for(let b in c){let U=c[b],C=y.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function w0(i,t){function e(){let q=!1,pt=new we,St=null,Ct=new we(0,0,0,0);return{setMask:function(Ot){St!==Ot&&!q&&(i.colorMask(Ot,Ot,Ot,Ot),St=Ot)},setLocked:function(Ot){q=Ot},setClear:function(Ot,Bt,Kt,wt,ce){ce===!0&&(Ot*=wt,Bt*=wt,Kt*=wt),pt.set(Ot,Bt,Kt,wt),Ct.equals(pt)===!1&&(i.clearColor(Ot,Bt,Kt,wt),Ct.copy(pt))},reset:function(){q=!1,St=null,Ct.set(-1,0,0,0)}}}function n(){let q=!1,pt=!1,St=null,Ct=null,Ot=null;return{setReversed:function(Bt){if(pt!==Bt){let Kt=t.get("EXT_clip_control");Bt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Bt;let wt=Ot;Ot=null,this.setClear(wt)}},getReversed:function(){return pt},setTest:function(Bt){Bt?lt(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(Bt){St!==Bt&&!q&&(i.depthMask(Bt),St=Bt)},setFunc:function(Bt){if(pt&&(Bt=ah[Bt]),Ct!==Bt){switch(Bt){case Yr:i.depthFunc(i.NEVER);break;case Zr:i.depthFunc(i.ALWAYS);break;case Jr:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case $r:i.depthFunc(i.EQUAL);break;case jr:i.depthFunc(i.GEQUAL);break;case Qr:i.depthFunc(i.GREATER);break;case Kr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Bt}},setLocked:function(Bt){q=Bt},setClear:function(Bt){Ot!==Bt&&(Ot=Bt,pt&&(Bt=1-Bt),i.clearDepth(Bt))},reset:function(){q=!1,St=null,Ct=null,Ot=null,pt=!1}}}function s(){let q=!1,pt=null,St=null,Ct=null,Ot=null,Bt=null,Kt=null,wt=null,ce=null;return{setTest:function(Yt){q||(Yt?lt(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Yt){pt!==Yt&&!q&&(i.stencilMask(Yt),pt=Yt)},setFunc:function(Yt,Pt,fe){(St!==Yt||Ct!==Pt||Ot!==fe)&&(i.stencilFunc(Yt,Pt,fe),St=Yt,Ct=Pt,Ot=fe)},setOp:function(Yt,Pt,fe){(Bt!==Yt||Kt!==Pt||wt!==fe)&&(i.stencilOp(Yt,Pt,fe),Bt=Yt,Kt=Pt,wt=fe)},setLocked:function(Yt){q=Yt},setClear:function(Yt){ce!==Yt&&(i.clearStencil(Yt),ce=Yt)},reset:function(){q=!1,pt=null,St=null,Ct=null,Ot=null,Bt=null,Kt=null,wt=null,ce=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,f={},p={},h={},u=new WeakMap,d=[],v=null,x=!1,m=null,w=null,O=null,E=null,S=null,y=null,g=null,b=new ue(0,0,0),U=0,C=!1,T=null,L=null,P=null,N=null,F=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(V)[1]),k=tt>=1):V.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),k=tt>=2);let J=null,it={},Q=i.getParameter(i.SCISSOR_BOX),et=i.getParameter(i.VIEWPORT),K=new we().fromArray(Q),X=new we().fromArray(et);function ft(q,pt,St,Ct){let Ot=new Uint8Array(4),Bt=i.createTexture();i.bindTexture(q,Bt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<St;Kt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,Ot):i.texImage2D(pt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ot);return Bt}let Y={};Y[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(i.DEPTH_TEST),o.setFunc(ns),qt(!1),mt(el),lt(i.CULL_FACE),zt(wi);function lt(q){f[q]!==!0&&(i.enable(q),f[q]=!0)}function nt(q){f[q]!==!1&&(i.disable(q),f[q]=!1)}function B(q,pt){return q===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===pt&&h[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),h[i.DRAW_FRAMEBUFFER]=pt,h[i.READ_FRAMEBUFFER]=pt,!0):h[q]===pt?!1:(i.bindFramebuffer(q,pt),h[q]=pt,!0)}function Z(q){return q===i.FRAMEBUFFER&&(q=i.DRAW_FRAMEBUFFER),h[q]||null}function dt(q,pt){let St=d,Ct=!1;if(q){St=u.get(pt),St===void 0&&(St=[],u.set(pt,St));let Ot=q.textures;if(St.length!==Ot.length||St[0]!==i.COLOR_ATTACHMENT0){for(let Bt=0,Kt=Ot.length;Bt<Kt;Bt++)St[Bt]=i.COLOR_ATTACHMENT0+Bt;St.length=Ot.length,Ct=!0}}else St[0]!==i.BACK&&(St[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(St)}function I(q){return v!==q?(i.useProgram(q),v=q,!0):!1}let st={[Ei]:i.FUNC_ADD,[Ic]:i.FUNC_SUBTRACT,[Pc]:i.FUNC_REVERSE_SUBTRACT};st[Lc]=i.MIN,st[Nc]=i.MAX;let _t={[Dc]:i.ZERO,[Uc]:i.ONE,[Fc]:i.SRC_COLOR,[rl]:i.SRC_ALPHA,[Vc]:i.SRC_ALPHA_SATURATE,[kc]:i.DST_COLOR,[Bc]:i.DST_ALPHA,[Oc]:i.ONE_MINUS_SRC_COLOR,[ol]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[zc]:i.ONE_MINUS_DST_ALPHA,[Hc]:i.CONSTANT_COLOR,[Wc]:i.ONE_MINUS_CONSTANT_COLOR,[Xc]:i.CONSTANT_ALPHA,[qc]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(q,pt,St,Ct,Ot,Bt,Kt,wt,ce,Yt){if(q===wi){x===!0&&(nt(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),q!==Cc){if(q!==m||Yt!==C){if((w!==Ei||S!==Ei)&&(i.blendEquation(i.FUNC_ADD),w=Ei,S=Ei),Yt)switch(q){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",q);break}else switch(q){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case il:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sl:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",q);break}O=null,E=null,y=null,g=null,b.set(0,0,0),U=0,m=q,C=Yt}return}Ot=Ot||pt,Bt=Bt||St,Kt=Kt||Ct,(pt!==w||Ot!==S)&&(i.blendEquationSeparate(st[pt],st[Ot]),w=pt,S=Ot),(St!==O||Ct!==E||Bt!==y||Kt!==g)&&(i.blendFuncSeparate(_t[St],_t[Ct],_t[Bt],_t[Kt]),O=St,E=Ct,y=Bt,g=Kt),(wt.equals(b)===!1||ce!==U)&&(i.blendColor(wt.r,wt.g,wt.b,ce),b.copy(wt),U=ce),m=q,C=!1}function kt(q,pt){q.side===gn?nt(i.CULL_FACE):lt(i.CULL_FACE);let St=q.side===nn;pt&&(St=!St),qt(St),q.blending===ys&&q.transparent===!1?zt(wi):zt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let Ct=q.stencilWrite;a.setTest(Ct),Ct&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ie(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(q){T!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),T=q)}function mt(q){q!==Ac?(lt(i.CULL_FACE),q!==L&&(q===el?i.cullFace(i.BACK):q===Tc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),L=q}function Mt(q){q!==P&&(k&&i.lineWidth(q),P=q)}function ie(q,pt,St){q?(lt(i.POLYGON_OFFSET_FILL),(N!==pt||F!==St)&&(N=pt,F=St,o.getReversed()&&(pt=-pt,St=-St),i.polygonOffset(pt,St))):nt(i.POLYGON_OFFSET_FILL)}function ee(q){q?lt(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Ht(q){q===void 0&&(q=i.TEXTURE0+j-1),J!==q&&(i.activeTexture(q),J=q)}function z(q,pt,St){St===void 0&&(J===null?St=i.TEXTURE0+j-1:St=J);let Ct=it[St];Ct===void 0&&(Ct={type:void 0,texture:void 0},it[St]=Ct),(Ct.type!==q||Ct.texture!==pt)&&(J!==St&&(i.activeTexture(St),J=St),i.bindTexture(q,pt||Y[q]),Ct.type=q,Ct.texture=pt)}function Jt(){let q=it[J];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function At(){try{i.compressedTexImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function jt(){try{i.compressedTexImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function Tt(){try{i.texSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function be(){try{i.texSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function Qt(){try{i.compressedTexSubImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function oe(){try{i.compressedTexSubImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function D(){try{i.texStorage2D(...arguments)}catch(q){re("WebGLState:",q)}}function M(){try{i.texStorage3D(...arguments)}catch(q){re("WebGLState:",q)}}function ht(){try{i.texImage2D(...arguments)}catch(q){re("WebGLState:",q)}}function Et(){try{i.texImage3D(...arguments)}catch(q){re("WebGLState:",q)}}function vt(q){return p[q]!==void 0?p[q]:i.getParameter(q)}function Nt(q,pt){p[q]!==pt&&(i.pixelStorei(q,pt),p[q]=pt)}function Dt(q){K.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function gt(q){X.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),X.copy(q))}function xt(q,pt){let St=c.get(pt);St===void 0&&(St=new WeakMap,c.set(pt,St));let Ct=St.get(q);Ct===void 0&&(Ct=i.getUniformBlockIndex(pt,q.name),i.uniformBlockBinding(pt,Ct,Ct),St.set(q,Ct))}function Lt(q,pt,St){let Ot=c.get(pt).get(q);l[Ot]!==St&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ot,St),l[Ot]=St)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},p={},J=null,it={},h={},l={},u=new WeakMap,d=[],v=null,x=!1,m=null,w=null,O=null,E=null,S=null,y=null,g=null,b=new ue(0,0,0),U=0,C=!1,T=null,L=null,P=null,N=null,F=null,K.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:nt,bindFramebuffer:B,getBoundFramebuffer:Z,drawBuffers:dt,useProgram:I,setBlending:zt,setMaterial:kt,setFlipSided:qt,setCullFace:mt,setLineWidth:Mt,setPolygonOffset:ie,setScissorTest:ee,activeTexture:Ht,bindTexture:z,unbindTexture:Jt,compressedTexImage2D:At,compressedTexImage3D:jt,texImage2D:ht,texImage3D:Et,pixelStorei:Nt,getParameter:vt,updateUBOMapping:xt,uniformBlockBinding:Lt,texStorage2D:D,texStorage3D:M,texSubImage2D:Tt,texSubImage3D:be,compressedTexSubImage2D:Qt,compressedTexSubImage3D:oe,scissor:Dt,viewport:gt,reset:Gt}}function E0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new te,f=new WeakMap,p=new Set,h,u=new WeakMap,d=new Set,v=new FinalizationRegistry(D=>d.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,M){return x?new OffscreenCanvas(D,M):Bs("canvas")}function w(D,M,ht){let Et=1,vt=oe(D);if((vt.width>ht||vt.height>ht)&&(Et=ht/Math.max(vt.width,vt.height)),Et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Nt=Math.floor(Et*vt.width),Dt=Math.floor(Et*vt.height);h===void 0&&(h=m(Nt,Dt));let gt=M?m(Nt,Dt):h;return gt.width=Nt,gt.height=Dt,gt.getContext("2d").drawImage(D,0,0,Nt,Dt),ae("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Nt+"x"+Dt+")."),gt}else return"data"in D&&ae("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),D;return D}function O(D){return D.type===rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function E(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(D,M,ht,Et,vt,Nt=!1){if(D!==null){if(i[D]!==void 0)return i[D];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Dt;Et&&(Dt=t.get("EXT_texture_norm16"),Dt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=M;if(M===i.RED&&(ht===i.FLOAT&&(gt=i.R32F),ht===i.HALF_FLOAT&&(gt=i.R16F),ht===i.UNSIGNED_BYTE&&(gt=i.R8),ht===i.UNSIGNED_SHORT&&Dt&&(gt=Dt.R16_EXT),ht===i.SHORT&&Dt&&(gt=Dt.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(gt=i.R8UI),ht===i.UNSIGNED_SHORT&&(gt=i.R16UI),ht===i.UNSIGNED_INT&&(gt=i.R32UI),ht===i.BYTE&&(gt=i.R8I),ht===i.SHORT&&(gt=i.R16I),ht===i.INT&&(gt=i.R32I)),M===i.RG&&(ht===i.FLOAT&&(gt=i.RG32F),ht===i.HALF_FLOAT&&(gt=i.RG16F),ht===i.UNSIGNED_BYTE&&(gt=i.RG8),ht===i.UNSIGNED_SHORT&&Dt&&(gt=Dt.RG16_EXT),ht===i.SHORT&&Dt&&(gt=Dt.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(gt=i.RG8UI),ht===i.UNSIGNED_SHORT&&(gt=i.RG16UI),ht===i.UNSIGNED_INT&&(gt=i.RG32UI),ht===i.BYTE&&(gt=i.RG8I),ht===i.SHORT&&(gt=i.RG16I),ht===i.INT&&(gt=i.RG32I)),M===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),ht===i.UNSIGNED_INT&&(gt=i.RGB32UI),ht===i.BYTE&&(gt=i.RGB8I),ht===i.SHORT&&(gt=i.RGB16I),ht===i.INT&&(gt=i.RGB32I)),M===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),ht===i.UNSIGNED_INT&&(gt=i.RGBA32UI),ht===i.BYTE&&(gt=i.RGBA8I),ht===i.SHORT&&(gt=i.RGBA16I),ht===i.INT&&(gt=i.RGBA32I)),M===i.RGB&&(ht===i.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGB16_EXT),ht===i.SHORT&&Dt&&(gt=Dt.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),M===i.RGBA){let xt=Nt?Os:ge.getTransfer(vt);ht===i.FLOAT&&(gt=i.RGBA32F),ht===i.HALF_FLOAT&&(gt=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(gt=xt===Se?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&Dt&&(gt=Dt.RGBA16_EXT),ht===i.SHORT&&Dt&&(gt=Dt.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function g(D,M){let ht;return D?M===null||M===wn||M===Ti?ht=i.DEPTH24_STENCIL8:M===rn?ht=i.DEPTH32F_STENCIL8:M===vs&&(ht=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===wn||M===Ti?ht=i.DEPTH_COMPONENT24:M===rn?ht=i.DEPTH_COMPONENT32F:M===vs&&(ht=i.DEPTH_COMPONENT16),ht}function b(D,M){return O(D)===!0||D.isFramebufferTexture&&D.minFilter!==Pe&&D.minFilter!==Ge?Math.log2(Math.max(M.width,M.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?M.mipmaps.length:1}function U(D){let M=new WeakRef(D);n.get(D).__ref=M,d.add(M),v.register(D,M,M)}function C(D){let M=n.get(D).__ref;M!==void 0&&(d.delete(M),v.unregister(M))}function T(D){P(D.target)}function L(D){N(D.target)}function P(D){D.removeEventListener("dispose",T),C(D),j(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&p.delete(D)}function N(D){D.removeEventListener("dispose",L),C(D),tt(D)}function F(){for(let D of d){let M=D.deref();M!==void 0&&(M.isRenderTarget===!0?N(M):P(M))}d.clear(),p.clear()}function j(D){let M=n.get(D);if(M.__webglInit===void 0)return;let ht=D.source,Et=u.get(ht);if(Et){let vt=Et[M.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&k(D),Object.keys(Et).length===0&&u.delete(ht)}n.remove(D)}function k(D){let M=n.get(D);i.deleteTexture(M.__webglTexture);let ht=D.source,Et=u.get(ht);delete Et[M.__cacheKey],o.memory.textures--}function tt(D){let M=n.get(D);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ht=D.depthTexture;if(ht&&ht.renderTarget===D&&P(ht),D.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(M.__webglFramebuffer[vt]))for(let Nt=0;Nt<M.__webglFramebuffer[vt].length;Nt++)i.deleteFramebuffer(M.__webglFramebuffer[vt][Nt]);else i.deleteFramebuffer(M.__webglFramebuffer[vt]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[vt])}else{if(Array.isArray(M.__webglFramebuffer))for(let vt=0;vt<M.__webglFramebuffer.length;vt++)i.deleteFramebuffer(M.__webglFramebuffer[vt]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let vt=0;vt<M.__webglColorRenderbuffer.length;vt++)M.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[vt]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Et=D.textures;for(let vt=0,Nt=Et.length;vt<Nt;vt++){let Dt=n.get(Et[vt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),o.memory.textures--),n.remove(Et[vt])}n.remove(D)}let V=0;function J(){V=0}function it(){return V}function Q(D){V=D}function et(){let D=V;return D>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,D}function K(D){let M=[];return M.push(D.wrapS),M.push(D.wrapT),M.push(D.wrapR||0),M.push(D.magFilter),M.push(D.minFilter),M.push(D.anisotropy),M.push(D.internalFormat),M.push(D.format),M.push(D.type),M.push(D.generateMipmaps),M.push(D.mipmapsAutoUpdate),M.push(D.premultiplyAlpha),M.push(D.flipY),M.push(D.unpackAlignment),M.push(D.colorSpace),M.join()}function X(D,M){let ht=n.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ht.__version!==D.version){let Et=D.image;if(Et===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(ht,D,M);return}}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+M)}function ft(D,M){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){zt(ht,D,M);return}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+M)}function Y(D,M){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){zt(ht,D,M);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+M)}function lt(D,M){let ht=n.get(D);if(D.version>0&&ht.__version!==D.version){kt(ht,D,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+M)}let nt={[to]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[eo]:i.MIRRORED_REPEAT},B={[Pe]:i.NEAREST,[Ao]:i.NEAREST_MIPMAP_NEAREST,[ml]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[Jc]:i.LINEAR_MIPMAP_NEAREST,[Ai]:i.LINEAR_MIPMAP_LINEAR},Z={[Kc]:i.NEVER,[El]:i.ALWAYS,[th]:i.LESS,[Sl]:i.LEQUAL,[eh]:i.EQUAL,[wl]:i.GEQUAL,[nh]:i.GREATER,[ih]:i.NOTEQUAL};function dt(D,M){let ht=M.magFilter,Et=M.minFilter;if(M.type===rn&&M.format!==Nn&&M.format!==zn&&t.has("OES_texture_float_linear")===!1&&((ht!==Pe||Et!==Pe&&Et!==Ao)&&Ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ht=Pe,Et=Et!==Pe&&Et!==Ge&&M.mipmaps.length>0?Ao:Pe),i.texParameteri(D,i.TEXTURE_WRAP_S,nt[M.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,nt[M.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,nt[M.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,B[ht]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,B[Et]),M.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Z[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pe||M.minFilter!==ml&&M.minFilter!==Ai||M.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function I(D,M){let ht=!1;D.__webglInit===void 0&&(D.__webglInit=!0,M.addEventListener("dispose",T),U(M));let Et=M.source,vt=u.get(Et);vt===void 0&&(vt={},u.set(Et,vt));let Nt=K(M);if(Nt!==D.__cacheKey){vt[Nt]===void 0&&(vt[Nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ht=!0),vt[Nt].usedTimes++;let Dt=vt[D.__cacheKey];Dt!==void 0&&(vt[D.__cacheKey].usedTimes--,Dt.usedTimes===0&&k(M)),D.__cacheKey=Nt,D.__webglTexture=vt[Nt].texture}return ht}function st(D,M,ht){return Math.floor(Math.floor(D/ht)/M)}function _t(D,M,ht,Et){let Nt=D.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ht,Et,M.data);else{Nt.sort((Gt,q)=>Gt.start-q.start);let Dt=0;for(let Gt=1;Gt<Nt.length;Gt++){let q=Nt[Dt],pt=Nt[Gt],St=q.start+q.count,Ct=st(pt.start,M.width,4),Ot=st(q.start,M.width,4);pt.start<=St+1&&Ct===Ot&&st(pt.start+pt.count-1,M.width,4)===Ct?q.count=Math.max(q.count,pt.start+pt.count-q.start):(++Dt,Nt[Dt]=pt)}Nt.length=Dt+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Gt=0,q=Nt.length;Gt<q;Gt++){let pt=Nt[Gt],St=Math.floor(pt.start/4),Ct=Math.ceil(pt.count/4),Ot=St%M.width,Bt=Math.floor(St/M.width),Kt=Ct,wt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(i.TEXTURE_2D,0,Ot,Bt,Kt,wt,ht,Et,M.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function zt(D,M,ht){let Et=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Et=i.TEXTURE_3D);let vt=I(D,M),Nt=M.source;e.bindTexture(Et,D.__webglTexture,i.TEXTURE0+ht);let Dt=n.get(Nt);if(Nt.version!==Dt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let wt=ge.getPrimaries(ge.workingColorSpace),ce=M.colorSpace===Qn?null:ge.getPrimaries(M.colorSpace),Yt=M.colorSpace===Qn||wt===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let xt=w(M.image,!1,s.maxTextureSize);xt=Qt(M,xt);let Lt=r.convert(M.format,M.colorSpace),Gt=r.convert(M.type),q=y(M.internalFormat,Lt,Gt,M.normalized,M.colorSpace,M.isVideoTexture);dt(Et,M);let pt,St=M.mipmaps,Ct=M.isVideoTexture!==!0,Ot=Dt.__version===void 0||vt===!0,Bt=Nt.dataReady,Kt=b(M,xt);if(M.isDepthTexture)q=g(M.format===zn,M.type),Ot&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,q,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,q,xt.width,xt.height,0,Lt,Gt,null));else if(M.isDataTexture)if(St.length>0){Ct&&Ot&&e.texStorage2D(i.TEXTURE_2D,Kt,q,St[0].width,St[0].height);for(let wt=0,ce=St.length;wt<ce;wt++)pt=St[wt],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,pt.width,pt.height,Lt,Gt,pt.data):e.texImage2D(i.TEXTURE_2D,wt,q,pt.width,pt.height,0,Lt,Gt,pt.data);M.generateMipmaps=!1}else Ct?(Ot&&e.texStorage2D(i.TEXTURE_2D,Kt,q,xt.width,xt.height),Bt&&_t(M,xt,Lt,Gt)):e.texImage2D(i.TEXTURE_2D,0,q,xt.width,xt.height,0,Lt,Gt,xt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ct&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,q,St[0].width,St[0].height,xt.depth);for(let wt=0,ce=St.length;wt<ce;wt++)if(pt=St[wt],M.format!==An)if(Lt!==null)if(Ct){if(Bt)if(M.layerUpdates.size>0){let Yt=Pl(pt.width,pt.height,M.format,M.type);for(let Pt of M.layerUpdates){let fe=pt.data.subarray(Pt*Yt/pt.data.BYTES_PER_ELEMENT,(Pt+1)*Yt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,Pt,pt.width,pt.height,1,Lt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,pt.width,pt.height,xt.depth,Lt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,wt,q,pt.width,pt.height,xt.depth,0,pt.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?Bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,wt,0,0,0,pt.width,pt.height,xt.depth,Lt,Gt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,wt,q,pt.width,pt.height,xt.depth,0,Lt,Gt,pt.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ct&&Ot&&e.texStorage2D(i.TEXTURE_2D,Kt,q,St[0].width,St[0].height);for(let wt=0,ce=St.length;wt<ce;wt++)pt=St[wt],M.format!==An?Lt!==null?Ct?Bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,wt,0,0,pt.width,pt.height,Lt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,wt,q,pt.width,pt.height,0,pt.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,pt.width,pt.height,Lt,Gt,pt.data):e.texImage2D(i.TEXTURE_2D,wt,q,pt.width,pt.height,0,Lt,Gt,pt.data)}else if(M.isDataArrayTexture)if(Ct){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,q,xt.width,xt.height,xt.depth),Bt)if(M.layerUpdates.size>0){let wt=Pl(xt.width,xt.height,M.format,M.type);for(let ce of M.layerUpdates){let Yt=xt.data.subarray(ce*wt/xt.data.BYTES_PER_ELEMENT,(ce+1)*wt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,xt.width,xt.height,1,Lt,Gt,Yt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Gt,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,q,xt.width,xt.height,xt.depth,0,Lt,Gt,xt.data);else if(M.isData3DTexture)Ct?(Ot&&e.texStorage3D(i.TEXTURE_3D,Kt,q,xt.width,xt.height,xt.depth),Bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Lt,Gt,xt.data)):e.texImage3D(i.TEXTURE_3D,0,q,xt.width,xt.height,xt.depth,0,Lt,Gt,xt.data);else if(M.isFramebufferTexture){if(Ot)if(Ct)e.texStorage2D(i.TEXTURE_2D,Kt,q,xt.width,xt.height);else{let wt=xt.width,ce=xt.height;for(let Yt=0;Yt<Kt;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,q,wt,ce,0,Lt,Gt,null),wt>>=1,ce>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let wt=i.canvas;if(wt.getAttribute("content")!=="drawable"&&wt.setAttribute("content","drawable"),xt.hasAttribute("drawable")||xt.setAttribute("drawable",""),xt.parentNode!==wt){wt.appendChild(xt),p.add(M),wt.onpaint=fe=>{let Ae=fe.changedElements;for(let Ye of p)Ae.includes(Ye.image)&&(Ye.needsUpdate=!0)},wt.requestPaint();return}let ce;try{ce=wt.getElementImageDefaultSize(xt)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;wt.requestPaint();return}let Yt=Math.ceil(ce.width),Pt=Math.ceil(ce.height);if(Yt===0||Pt===0)return;(Ot||D.__width!==Yt||D.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Yt,D.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,xt,{width:Yt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(St.length>0){if(Ct&&Ot){let wt=oe(St[0]);e.texStorage2D(i.TEXTURE_2D,Kt,q,wt.width,wt.height)}for(let wt=0,ce=St.length;wt<ce;wt++)pt=St[wt],Ct?Bt&&e.texSubImage2D(i.TEXTURE_2D,wt,0,0,Lt,Gt,pt):e.texImage2D(i.TEXTURE_2D,wt,q,Lt,Gt,pt);M.generateMipmaps=!1}else if(Ct){if(Ot){let wt=oe(xt);e.texStorage2D(i.TEXTURE_2D,Kt,q,wt.width,wt.height)}Bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,Gt,xt)}else e.texImage2D(i.TEXTURE_2D,0,q,Lt,Gt,xt);O(M)&&M.mipmapsAutoUpdate===!0&&E(Et),Dt.__version=Nt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function kt(D,M,ht){if(M.image.length!==6)return;let Et=I(D,M),vt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ht);let Nt=n.get(vt);if(vt.version!==Nt.__version||Et===!0){e.activeTexture(i.TEXTURE0+ht);let Dt=ge.getPrimaries(ge.workingColorSpace),gt=M.colorSpace===Qn?null:ge.getPrimaries(M.colorSpace),xt=M.colorSpace===Qn||Dt===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Lt=M.isCompressedTexture||M.image[0].isCompressedTexture,Gt=M.image[0]&&M.image[0].isDataTexture,q=[];for(let Pt=0;Pt<6;Pt++)!Lt&&!Gt?q[Pt]=w(M.image[Pt],!0,s.maxCubemapSize):q[Pt]=Gt?M.image[Pt].image:M.image[Pt],q[Pt]=Qt(M,q[Pt]);let pt=q[0],St=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),Ot=y(M.internalFormat,St,Ct,M.normalized,M.colorSpace),Bt=M.isVideoTexture!==!0,Kt=Nt.__version===void 0||Et===!0,wt=vt.dataReady,ce=b(M,pt);dt(i.TEXTURE_CUBE_MAP,M);let Yt;if(M.isDepthTexture){if(Ot=g(M.format===zn,M.type),Kt)if(Bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ot,pt.width,pt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ot,pt.width,pt.height,0,St,Ct,null)}else if(Lt){Bt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ot,pt.width,pt.height);for(let Pt=0;Pt<6;Pt++){Yt=q[Pt].mipmaps;for(let fe=0;fe<Yt.length;fe++){let Ae=Yt[fe];M.format!==An?St!==null?Bt?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,Ae.width,Ae.height,St,Ae.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ot,Ae.width,Ae.height,0,Ae.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,0,0,Ae.width,Ae.height,St,Ct,Ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe,Ot,Ae.width,Ae.height,0,St,Ct,Ae.data)}}}else{if(Yt=M.mipmaps,Bt&&Kt){Yt.length>0&&ce++;let Pt=oe(q[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ot,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Gt){Bt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,q[Pt].width,q[Pt].height,St,Ct,q[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ot,q[Pt].width,q[Pt].height,0,St,Ct,q[Pt].data);for(let fe=0;fe<Yt.length;fe++){let Ye=Yt[fe].image[Pt].image;Bt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,Ye.width,Ye.height,St,Ct,Ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ot,Ye.width,Ye.height,0,St,Ct,Ye.data)}}else{Bt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,St,Ct,q[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Ot,St,Ct,q[Pt]);for(let fe=0;fe<Yt.length;fe++){let Ae=Yt[fe];Bt?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,0,0,St,Ct,Ae.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,fe+1,Ot,St,Ct,Ae.image[Pt])}}}O(M)&&M.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Nt.__version=vt.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}function qt(D,M,ht,Et,vt,Nt){let Dt=r.convert(ht.format,ht.colorSpace),gt=r.convert(ht.type),xt=y(ht.internalFormat,Dt,gt,ht.normalized,ht.colorSpace),Lt=n.get(M),Gt=n.get(ht);if(Gt.__renderTarget=M,!Lt.__hasExternalTextures){let q=Math.max(1,M.width>>Nt),pt=Math.max(1,M.height>>Nt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Nt,xt,q,pt,M.depth,0,Dt,gt,null):e.texImage2D(vt,Nt,xt,q,pt,0,Dt,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,vt,Gt.__webglTexture,0,jt(M)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,vt,Gt.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(D,M,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,D),M.depthBuffer){let Et=M.depthTexture,vt=Et&&Et.isDepthTexture?Et.type:null,Nt=g(M.stencilBuffer,vt),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(M),Nt,M.width,M.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(M),Nt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,D)}else{let Et=M.textures;for(let vt=0;vt<Et.length;vt++){let Nt=Et[vt],Dt=r.convert(Nt.format,Nt.colorSpace),gt=r.convert(Nt.type),xt=y(Nt.internalFormat,Dt,gt,Nt.normalized,Nt.colorSpace);Tt(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,jt(M),xt,M.width,M.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,jt(M),xt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,xt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(D,M,ht){let Et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(M.depthTexture);vt.__renderTarget=M;let Nt=Et?M.depthTexture.image[0]:M.depthTexture.image;(!vt.__webglTexture||Nt.width!==M.width||Nt.height!==M.height)&&(Nt.width=M.width,Nt.height=M.height,M.depthTexture.needsUpdate=!0),Et?lt(M.depthTexture,0):X(M.depthTexture,0);let Dt=vt.__webglTexture,gt=jt(M),xt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,Lt=M.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Nn)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,xt,Dt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,xt,Dt,0);else if(M.depthTexture.format===zn)Tt(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,xt,Dt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,xt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(D){let M=n.get(D),ht=D.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==D.depthTexture){let Et=D.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Et){let vt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Et.removeEventListener("dispose",vt)};Et.addEventListener("dispose",vt),M.__depthDisposeCallback=vt}M.__boundDepthTexture=Et}if(D.depthTexture&&!M.__autoAllocateDepthBuffer)if(ht)for(let Et=0;Et<6;Et++)Mt(M.__webglFramebuffer[Et],D,Et);else D.texture.mipmaps.length>0?Mt(M.__webglFramebuffer[0],D,0):Mt(M.__webglFramebuffer,D,0);else if(ht){M.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Et]),M.__webglDepthbuffer[Et]===void 0)M.__webglDepthbuffer[Et]=i.createRenderbuffer(),mt(M.__webglDepthbuffer[Et],D,!1);else{let vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=M.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Nt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),mt(M.__webglDepthbuffer,D,!1);else{let vt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(D,M,ht){let Et=n.get(D);M!==void 0&&qt(Et.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&ie(D)}function Ht(D){let M=D.texture,ht=n.get(D),Et=n.get(M);D.addEventListener("dispose",L),U(D);let vt=D.textures,Nt=D.isWebGLCubeRenderTarget===!0,Dt=vt.length>1;if(Dt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=M.version,o.memory.textures++),Nt){ht.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(M.mipmaps.length>0){ht.__webglFramebuffer[gt]=[];for(let xt=0;xt<M.mipmaps.length;xt++)ht.__webglFramebuffer[gt][xt]=i.createFramebuffer()}else ht.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ht.__webglFramebuffer=[];for(let gt=0;gt<M.mipmaps.length;gt++)ht.__webglFramebuffer[gt]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let gt=0,xt=vt.length;gt<xt;gt++){let Lt=n.get(vt[gt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Tt(D)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let gt=0;gt<vt.length;gt++){let xt=vt[gt];ht.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[gt]);let Lt=r.convert(xt.format,xt.colorSpace),Gt=r.convert(xt.type),q=y(xt.internalFormat,Lt,Gt,xt.normalized,xt.colorSpace,D.isXRRenderTarget===!0),pt=jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,q,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(ht.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),dt(i.TEXTURE_CUBE_MAP,M);for(let gt=0;gt<6;gt++)if(M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)qt(ht.__webglFramebuffer[gt][xt],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else qt(ht.__webglFramebuffer[gt],D,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);O(M)?E(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let gt=0,xt=vt.length;gt<xt;gt++){let Lt=vt[gt],Gt=n.get(Lt),q=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(q=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,Gt.__webglTexture),dt(q,Lt),qt(ht.__webglFramebuffer,D,Lt,i.COLOR_ATTACHMENT0+gt,q,0),O(Lt)&&E(q)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(gt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Et.__webglTexture),dt(gt,M),M.mipmaps.length>0)for(let xt=0;xt<M.mipmaps.length;xt++)qt(ht.__webglFramebuffer[xt],D,M,i.COLOR_ATTACHMENT0,gt,xt);else qt(ht.__webglFramebuffer,D,M,i.COLOR_ATTACHMENT0,gt,0);O(M)?E(gt):M.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ie(D)}function z(D){let M=D.textures;for(let ht=0,Et=M.length;ht<Et;ht++){let vt=M[ht];if(O(vt)&&vt.mipmapsAutoUpdate===!0){let Nt=S(D),Dt=n.get(vt).__webglTexture;e.bindTexture(Nt,Dt),E(Nt),e.unbindTexture()}}}let Jt=[];function At(D){if(D.samples>0){if(Tt(D)===!1){let M=D.textures,ht=D.width,Et=D.height,vt=i.COLOR_BUFFER_BIT,Nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(D),gt=M.length>1;if(gt)for(let Lt=0;Lt<M.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<M.length;Lt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let Gt=n.get(M[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,ht,Et,0,0,ht,Et,vt,i.NEAREST),l===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+Lt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Jt.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Lt=0;Lt<M.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let Gt=n.get(M[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let M=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function jt(D){return Math.min(s.maxSamples,D.samples)}function Tt(D){let M=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function be(D){let M=o.render.frame;f.get(D)!==M&&(f.set(D,M),D.update())}function Qt(D,M){let ht=D.colorSpace,Et=D.format,vt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ht!==Fs&&ht!==Qn&&(ge.getTransfer(ht)===Se?(Et!==An||vt!==sn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",ht)),M}function oe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=J,this.getTextureUnits=it,this.setTextureUnits=Q,this.setTexture2D=X,this.setTexture2DArray=ft,this.setTexture3D=Y,this.setTextureCube=lt,this.rebindTextures=ee,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Tt,this.dispose=F}function A0(i,t){function e(n,s=Qn){let r,o=ge.getTransfer(s);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gl)return i.BYTE;if(n===xl)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===To)return i.INT;if(n===wn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===vl)return i.ALPHA;if(n===bl)return i.RGB;if(n===An)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===Ml)return i.RED;if(n===Io)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===Po)return i.RG_INTEGER;if(n===Lo)return i.RGBA_INTEGER;if(n===rr||n===or||n===ar||n===lr)if(o===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===No||n===Do||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===No)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===ko||n===Go||n===cr||n===Vo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return o===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ko)return r.COMPRESSED_R11_EAC;if(n===Go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===cr)return r.COMPRESSED_RG11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Jo||n===$o||n===jo||n===Qo||n===Ko||n===ta||n===ea||n===na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ho)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Wo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Yo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$o)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ko)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ta)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ea)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===na)return o===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===sa||n===ra)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ra)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===oa||n===aa||n===hr||n===la)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===oa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===la)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ti?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var T0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R0=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:T0,fragmentShader:R0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends Dn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,f=null,p=null,h=null,u=null,d=null,v=typeof XRWebGLBinding<"u",x=new Gl,m={},w=e.getContextAttributes(),O=null,E=null,S=[],y=[],g=new te,b=null,U=null,C=new $e;C.viewport=new we;let T=new $e;T.viewport=new we;let L=[C,T],P=new wo,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let X=S[K];return X===void 0&&(X=new as,S[K]=X),X.getTargetRaySpace()},this.getControllerGrip=function(K){let X=S[K];return X===void 0&&(X=new as,S[K]=X),X.getGripSpace()},this.getHand=function(K){let X=S[K];return X===void 0&&(X=new as,S[K]=X),X.getHandSpace()};function j(K){let X=y.indexOf(K.inputSource);if(X===-1)return;let ft=S[X];ft!==void 0&&(ft.update(K.inputSource,K.frame,c||o),ft.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",tt);for(let K=0;K<S.length;K++){let X=y[K];X!==null&&(y[K]=null,S[K].disconnect(X))}N=null,F=null,x.reset();for(let K in m)delete m[K];if(t.setRenderTarget(O),u=null,h=null,p=null,s=null,E=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),U!==null){let K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(O=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",k),s.addEventListener("inputsourceschange",tt),w.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,Y=null,lt=null;w.depth&&(lt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=w.stencil?zn:Nn,Y=w.stencil?Ti:wn);let nt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};p=this.getBinding(),h=p.createProjectionLayer(nt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Ke(h.textureWidth,h.textureHeight,{format:An,type:sn,depthTexture:new $n(h.textureWidth,h.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ft={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Ke(u.framebufferWidth,u.framebufferHeight,{format:An,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(K){for(let X=0;X<K.removed.length;X++){let ft=K.removed[X],Y=y.indexOf(ft);Y>=0&&(y[Y]=null,S[Y].disconnect(ft))}for(let X=0;X<K.added.length;X++){let ft=K.added[X],Y=y.indexOf(ft);if(Y===-1){for(let nt=0;nt<S.length;nt++)if(nt>=y.length){y.push(ft),Y=nt;break}else if(y[nt]===null){y[nt]=ft,Y=nt;break}if(Y===-1)break}let lt=S[Y];lt&&lt.connect(ft)}}function V(K,X){X===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(X.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let X=K.near,ft=K.far;x.texture!==null&&(x.depthNear>0&&(X=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),P.near=T.near=C.near=X,P.far=T.far=C.far=ft,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=K.layers.mask|6,C.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let Y=K.parent,lt=P.cameras;V(P,Y);for(let nt=0;nt<lt.length;nt++)V(lt[nt],Y);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),J(K,P,Y)};function J(K,X,ft){ft===null?K.matrix.copy(X.matrixWorld):(K.matrix.copy(ft.matrixWorld),K.matrix.invert(),K.matrix.multiply(X.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(X.projectionMatrix),K.projectionMatrixInverse.copy(X.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=io*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(K){return m[K]};let it=null;function Q(K,X){if(f=X.getViewerPose(c||o),d=X,f!==null){let ft=f.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let Y=!1;ft.length!==P.cameras.length&&(P.cameras.length=0,Y=!0);for(let Z=0;Z<ft.length;Z++){let dt=ft[Z],I=null;if(u!==null)I=u.getViewport(dt);else{let _t=p.getViewSubImage(h,dt);I=_t.viewport,Z===0&&(t.setRenderTargetTextures(E,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(E))}let st=L[Z];st===void 0&&(st=new $e,st.layers.enable(Z),st.viewport=new we,L[Z]=st),st.matrix.fromArray(dt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(dt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(I.x,I.y,I.width,I.height),Z===0&&(P.matrix.copy(st.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Y===!0&&P.cameras.push(st)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Z=p.getDepthInformation(ft[0]);Z&&Z.isValid&&Z.texture&&x.init(Z,s.renderState)}if(lt&&lt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Z=0;Z<ft.length;Z++){let dt=ft[Z].camera;if(dt){let I=m[dt];I||(I=new qs,m[dt]=I);let st=p.getCameraImage(dt);I.sourceTexture=st}}}}for(let ft=0;ft<S.length;ft++){let Y=y[ft],lt=S[ft];Y!==null&&lt!==void 0&&lt.update(Y,X,c||o)}it&&it(K,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),d=null}let et=new Fh;et.setAnimationLoop(Q),this.setAnimationLoop=function(K){it=K},this.dispose=function(){}}},C0=new Ee,qh=new le;qh.set(-1,0,0,0,1,0,0,0,1);function I0(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,Rl(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,w,O,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(x,m):m.isMeshLambertMaterial?(r(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(x,m),p(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(x,m),h(x,m),m.isMeshPhysicalMaterial&&u(x,m,E)):m.isMeshMatcapMaterial?(r(x,m),d(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),v(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&a(x,m)):m.isPointsMaterial?l(x,m,w,O):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===nn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===nn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let w=t.get(m),O=w.envMap,E=w.envMapRotation;O&&(x.envMap.value=O,x.envMapRotation.value.setFromMatrix4(C0.makeRotationFromEuler(E)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(qh),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function a(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,w,O){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*w,x.scale.value=O*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function p(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function u(x,m,w){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===nn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,m){m.matcap&&(x.matcap.value=m.matcap)}function v(x,m){let w=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function P0(i,t,e,n){let s={},r={};function o(w,O){let E=O.program;n.uniformBlockBinding(w,E,s[w.id])}function a(w,O){let E=s[w.id];E===void 0&&(d(w),E=l(w),s[w.id]=E,w.addEventListener("dispose",x));let S=O.program;n.updateUBOMapping(w,S);let y=t.render.frame;r[w.id]!==y&&(c(w),r[w.id]=y)}function l(w){let O=i.createBuffer(),E=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,O),i.bufferData(i.UNIFORM_BUFFER,E,S),i.bindBuffer(i.UNIFORM_BUFFER,null),O}function c(w){let O=s[w.id],E=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,O);for(let y=0,g=E.length;y<g;y++){let b=E[y];if(Array.isArray(b))for(let U=0,C=b.length;U<C;U++)f(b[U],y,U,S);else f(b,y,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(w,O,E,S){if(h(w,O,E,S)===!0){let y=w.__offset,g=w.value;if(Array.isArray(g)){let b=0;for(let U=0;U<g.length;U++){let C=g[U],T=v(C,!0);p(C,w.__data,b),b+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else p(g,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,w.__data)}}function p(w,O,E){typeof w=="number"||typeof w=="boolean"?O[E]=w:w.isMatrix3?(O[E]=w.elements[0],O[E+1]=w.elements[1],O[E+2]=w.elements[2],O[E+3]=0,O[E+4]=w.elements[3],O[E+5]=w.elements[4],O[E+6]=w.elements[5],O[E+7]=0,O[E+8]=w.elements[6],O[E+9]=w.elements[7],O[E+10]=w.elements[8],O[E+11]=0):ArrayBuffer.isView(w)?O.set(w.subarray(0,O.length-E),E):w.toArray(O,E)}function h(w,O,E,S){let y=w.value,g=O+"_"+E;if(Array.isArray(y)){S[g]===void 0&&(S[g]=[]);let b=S[g],U=!1;for(let C=0;C<y.length;C++)u(y[C],b,C)===!0&&(U=!0);return U}return u(y,S,g)}function u(w,O,E){if(O[E]===void 0)return typeof w=="number"||typeof w=="boolean"?O[E]=w:ArrayBuffer.isView(w)?O[E]=w.slice():O[E]=w.clone(),!0;{let S=O[E];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return O[E]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(S.equals(w)===!1)return S.copy(w),!0}}return!1}function d(w){let O=w.uniforms,E=0,S=16;for(let g=0,b=O.length;g<b;g++){let U=Array.isArray(O[g])?O[g]:[O[g]];for(let C=0,T=U.length;C<T;C++){let L=U[C],P=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(O[g])||Array.isArray(L.value),F=E;for(let k=0,tt=P.length;k<tt;k++){let V=P[k],J=v(V,N),it=E%S,Q=it%J.boundary,et=it+Q;E+=Q,et!==0&&S-et<J.storage&&(E+=S-et),k===0&&(F=E),E+=J.storage}let j=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new j((E-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let y=E%S;return y>0&&(E+=S-y),w.__size=E,w.__cache={},this}function v(w,O){let E={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(E.boundary=4,E.storage=4):w.isVector2?(E.boundary=8,E.storage=8):w.isVector3||w.isColor?(E.boundary=16,E.storage=12):w.isVector4?(E.boundary=16,E.storage=16):w.isMatrix3?(E.boundary=16,E.storage=48):w.isMatrix4?(E.boundary=16,E.storage=64):w.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(E.boundary=16,E.storage=w.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",w),O===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(w){let O=w.target;O.removeEventListener("dispose",x),i.deleteBuffer(s[O.id]),delete s[O.id],delete r[O.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:o,update:a,dispose:m}}var L0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function N0(){return kn===null&&(kn=new ao(L0,16,16,ui,En),kn.name="DFG_LUT",kn.minFilter=Ge,kn.magFilter=Ge,kn.wrapS=Pn,kn.wrapT=Pn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var xa=class{constructor(t={}){let{canvas:e=sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:u=sn}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=u,x=new Set([Lo,Po,Io]),m=new Set([sn,wn,vs,Ti,Ro,Co]),w=new Uint32Array(4),O=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,y=null,g=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,T=!1,L=null,P=null,N=null,F=null;this._outputColorSpace=ke;let j=0,k=0,tt=null,V=-1,J=null,it=new we,Q=new we,et=null,K=new ue(0),X=0,ft=e.width,Y=e.height,lt=1,nt=null,B=null,Z=new we(0,0,ft,Y),dt=new we(0,0,ft,Y),I=!1,st=new ri,_t=new lo,zt=!1,kt=!1,qt=new Ee,mt=new rt,Mt=new we,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function Ht(){return tt===null?lt:1}let z=n;function Jt(_,A){return e.getContext(_,A)}let At,jt,Tt,be,Qt,oe,D,M,ht,Et,vt,Nt,Dt,gt,xt,Lt,Gt,q,pt,St,Ct,Ot,Bt;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),z===null){let A="webgl2";if(z=Jt(A,_),z===null)throw Jt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(_){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),re("WebGLRenderer: "+_.message),_}function Kt(){At=new Wp(z),At.init(),Ct=new A0(z,At),jt=new Np(z,At,t,Ct),Tt=new w0(z,At),jt.reversedDepthBuffer&&h&&Tt.buffers.depth.setReversed(!0),P=z.createFramebuffer(),N=z.createFramebuffer(),F=z.createFramebuffer(),be=new Yp(z),Qt=new h0,oe=new E0(z,At,Tt,Qt,jt,Ct,be),D=new Hp(C),M=new qf(z),Ot=new Pp(z,M),ht=new Xp(z,M,be,Ot),Et=new Jp(z,ht,M,Ot,be),q=new Zp(z,jt,oe),xt=new Dp(Qt),vt=new c0(C,D,At,jt,Ot,xt),Nt=new I0(C,Qt),Dt=new u0,gt=new _0(At),Gt=new Ip(C,D,Tt,Et,d,l),Lt=new S0(C,Et,jt),Bt=new P0(z,be,jt,Tt),pt=new Lp(z,At,be),St=new qp(z,At,be),be.programs=vt.programs,C.capabilities=jt,C.extensions=At,C.properties=Qt,C.renderLists=Dt,C.shadowMap=Lt,C.state=Tt,C.info=be}v!==sn&&(U=new jp(v,e.width,e.height,a,s,r));let wt=new Vl(C,z);this.xr=wt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let _=At.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=At.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(_){_===void 0||_===lt||(lt=_,this.setSize(ft,Y,!1))},this.getSize=function(_){return _.set(ft,Y)},this.setSize=function(_,A,H=!0){if(wt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}ft=_,Y=A,e.width=Math.floor(_*lt),e.height=Math.floor(A*lt),H===!0&&(e.style.width=_+"px",e.style.height=A+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,_,A)},this.getDrawingBufferSize=function(_){return _.set(ft*lt,Y*lt).floor()},this.setDrawingBufferSize=function(_,A,H){ft=_,Y=A,lt=H,e.width=Math.floor(_*H),e.height=Math.floor(A*H),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,_,A)},this.setEffects=function(_){if(v===sn){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let A=0;A<_.length;A++)if(_[A].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(it)},this.getViewport=function(_){return _.copy(Z)},this.setViewport=function(_,A,H,R){_.isVector4?Z.set(_.x,_.y,_.z,_.w):Z.set(_,A,H,R),Tt.viewport(it.copy(Z).multiplyScalar(Ht()).round())},this.getScissor=function(_){return _.copy(dt)},this.setScissor=function(_,A,H,R){_.isVector4?dt.set(_.x,_.y,_.z,_.w):dt.set(_,A,H,R),Tt.scissor(Q.copy(dt).multiplyScalar(Ht()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(_){Tt.setScissorTest(I=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){B=_},this.getClearColor=function(_){return _.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(_=!0,A=!0,H=!0){let R=0;if(_){let W=!1;if(tt!==null){let ct=tt.texture.format;W=x.has(ct)}if(W){let ct=tt.texture.type,yt=m.has(ct),ot=Gt.getClearColor(),at=Gt.getClearAlpha(),ut=ot.r,Rt=ot.g,Ut=ot.b;yt?(w[0]=ut,w[1]=Rt,w[2]=Ut,w[3]=at,z.clearBufferuiv(z.COLOR,0,w)):(O[0]=ut,O[1]=Rt,O[2]=Ut,O[3]=at,z.clearBufferiv(z.COLOR,0,O))}else R|=z.COLOR_BUFFER_BIT}A&&(R|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(R|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R!==0&&z.clear(R)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),L=_},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),U!==null&&U.dispose(),Gt.dispose(),Dt.dispose(),gt.dispose(),oe.dispose(),Qt.dispose(),D.dispose(),Et.dispose(),ht.dispose(),Ot.dispose(),Bt.dispose(),vt.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",Pi),wt.removeEventListener("sessionend",Li),Rn.stop()};function ce(_){_.preventDefault(),zs("WebGLRenderer: Context Lost."),T=!0}function Yt(){zs("WebGLRenderer: Context Restored."),T=!1;let _=be.autoReset,A=Lt.enabled,H=Lt.autoUpdate,R=Lt.needsUpdate,W=Lt.type;Kt(),be.autoReset=_,Lt.enabled=A,Lt.autoUpdate=H,Lt.needsUpdate=R,Lt.type=W}function Pt(_){re("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function fe(_){let A=_.target;A.removeEventListener("dispose",fe),Ae(A)}function Ae(_){Ye(_),Qt.remove(_)}function Ye(_){let A=Qt.get(_).programs;A!==void 0&&(A.forEach(function(H){vt.releaseProgram(H)}),(_.isShaderMaterial||_.isNodeMaterial)&&vt.releaseShaderCache(_))}this.renderBufferDirect=function(_,A,H,R,W,ct){A===null&&(A=ie);let yt=W.isMesh&&W.matrixWorld.determinantAffine()<0,ot=mr(_,A,H,R,W);Tt.setMaterial(R,yt);let at=H.index,ut=1;if(R.wireframe===!0){if(at=ht.getWireframeAttribute(H),at===void 0)return;ut=2}let Rt=H.drawRange,Ut=H.attributes.position,It=Rt.start*ut,Xt=(Rt.start+Rt.count)*ut;ct!==null&&(It=Math.max(It,ct.start*ut),Xt=Math.min(Xt,(ct.start+ct.count)*ut)),at!==null?(It=Math.max(It,0),Xt=Math.min(Xt,at.count)):Ut!=null&&(It=Math.max(It,0),Xt=Math.min(Xt,Ut.count));let $t=Xt-It;if($t<0||$t===1/0)return;Ot.setup(W,R,ot,H,at);let se,Zt=pt;if(at!==null&&(se=M.get(at),Zt=St,Zt.setIndex(se)),W.isMesh)R.wireframe===!0?(Tt.setLineWidth(R.wireframeLinewidth*Ht()),Zt.setMode(z.LINES)):Zt.setMode(z.TRIANGLES);else if(W.isLine){let pe=R.linewidth;pe===void 0&&(pe=1),Tt.setLineWidth(pe*Ht()),W.isLineSegments?Zt.setMode(z.LINES):W.isLineLoop?Zt.setMode(z.LINE_LOOP):Zt.setMode(z.LINE_STRIP)}else W.isPoints?Zt.setMode(z.POINTS):W.isSprite&&Zt.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(At.get("WEBGL_multi_draw"))Zt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let pe=W._multiDrawStarts,Ft=W._multiDrawCounts,me=W._multiDrawCount,he=at?M.get(at).bytesPerElement:1,_n=Qt.get(R).currentProgram.getUniforms();for(let De=0;De<me;De++)_n.setValue(z,"_gl_DrawID",De),Zt.render(pe[De]/he,Ft[De])}else if(W.isInstancedMesh)Zt.renderInstances(It,$t,W.count);else if(H.isInstancedBufferGeometry){let pe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ft=Math.min(H.instanceCount,pe);Zt.renderInstances(It,$t,Ft)}else Zt.render(It,$t)};function Kn(_,A,H,R){L!==null&&_.isNodeMaterial&&L.setObject(R,_),zt===!0&&xt.setState(_,H,!1),_.transparent===!0&&_.side===gn&&_.forceSinglePass===!1?(_.side=nn,_.needsUpdate=!0,xn(_,A,R),_.side=hi,_.needsUpdate=!0,xn(_,A,R),_.side=gn):xn(_,A,R)}this.compile=function(_,A,H=null){H===null&&(H=_),L!==null&&L.renderStart(_,A,H),y=gt.get(H),y.init(A),b.push(y),H.traverseVisible(function(W){W.isLight&&W.layers.test(A.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),_!==H&&_.traverseVisible(function(W){W.isLight&&W.layers.test(A.layers)&&(y.pushLight(W),W.castShadow&&y.pushShadow(W))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),kt=this.localClippingEnabled,zt=xt.init(this.clippingPlanes,kt),zt===!0&&xt.setGlobalState(this.clippingPlanes,A),L!==null&&Lt.render(y.state.shadowsArray,H,A);let R=new Set;return _.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ct=W.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let ot=ct[yt];Kn(ot,H,A,W),R.add(ot)}else Kn(ct,H,A,W),R.add(ct)}),y=b.pop(),L!==null&&L.renderEnd(),R},this.compileAsync=function(_,A,H=null){let R=this.compile(_,A,H);return new Promise(W=>{function ct(){if(R.forEach(function(yt){let at=Qt.get(yt).currentProgram;(at===void 0||at.isReady())&&R.delete(yt)}),R.size===0){W(_);return}setTimeout(ct,10)}At.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ii=null;function Ze(_){Ii&&Ii(_)}function Pi(){Rn.stop()}function Li(){Rn.start()}let Rn=new Fh;Rn.setAnimationLoop(Ze),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(_){Ii=_,wt.setAnimationLoop(_),_===null?Rn.stop():Rn.start()},wt.addEventListener("sessionstart",Pi),wt.addEventListener("sessionend",Li),this.render=function(_,A){if(A!==void 0&&A.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;L!==null&&L.renderStart(_,A);let H=wt.enabled===!0&&wt.isPresenting===!0,R=U!==null&&(tt===null||H)&&U.begin(C,tt);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(A),A=wt.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,A,tt),y=gt.get(_,b.length),y.init(A),y.state.textureUnits=oe.getTextureUnits(),b.push(y),qt.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?_t.setFromArrayCamera(A):st.setFromProjectionMatrix(qt,dn,A.reversedDepth),kt=this.localClippingEnabled,zt=xt.init(this.clippingPlanes,kt),S=Dt.get(_,g.length),S.init(),g.push(S),this.info.render.frame++,wt.enabled===!0&&wt.isPresenting===!0){let yt=C.xr.getDepthSensingMesh();yt!==null&&Ni(yt,A,-1/0,C.sortObjects)}Ni(_,A,0,C.sortObjects),S.finish(),L!==null&&L.updateLights(y.state.lightsArray),C.sortObjects===!0&&S.sort(nt,B),ee=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,ee&&Gt.addToRenderList(S,_),this.info.autoReset===!0&&this.info.reset(),zt===!0&&xt.beginShadows();let W=y.state.shadowsArray;if(Lt.render(W,_,A),zt===!0&&xt.endShadows(),(R&&U.hasRenderPass())===!1){let yt=S.opaque,ot=S.transmissive;if(y.setupLights(),A.isArrayCamera){let at=A.cameras;if(ot.length>0)for(let ut=0,Rt=at.length;ut<Rt;ut++){let Ut=at[ut];Di(yt,ot,_,Ut)}ee&&Gt.render(_);for(let ut=0,Rt=at.length;ut<Rt;ut++){let Ut=at[ut];Es(S,_,Ut,Ut.viewport)}}else ot.length>0&&Di(yt,ot,_,A),ee&&Gt.render(_),Es(S,_,A)}tt!==null&&k===0&&(oe.updateMultisampleRenderTarget(tt),oe.updateRenderTargetMipmap(tt)),R&&U.end(C),_.isScene===!0&&_.onAfterRender(C,_,A),Ot.resetDefaultState(),V=-1,J=null,b.pop(),b.length>0?(y=b[b.length-1],oe.setTextureUnits(y.state.textureUnits),zt===!0&&xt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?S=g[g.length-1]:S=null,L!==null&&L.renderEnd()};function Ni(_,A,H,R){if(!_.visible)return;if(_.layers.test(A.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(A);else if(_.isLight)y.pushLight(_),_.castShadow&&y.pushShadow(_);else if(_.isSprite){let yt=A.isArrayCamera?_t:st;if(!_.frustumCulled||_.intersectsFrustum(yt)){R&&Mt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(qt);let ot=Et.update(_),at=_.material;at.visible&&S.push(_,ot,at,H,Mt.z,null,A)}}else if(_.isMesh||_.isLine||_.isPoints){let yt=A.isArrayCamera?_t:st;if(!_.frustumCulled||_.intersectsFrustum(yt)){let ot=Et.update(_),at=_.material;if(R&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Mt.copy(_.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Mt.copy(ot.boundingSphere.center)),Mt.applyMatrix4(_.matrixWorld).applyMatrix4(qt)),Array.isArray(at)){let ut=ot.groups;for(let Rt=0,Ut=ut.length;Rt<Ut;Rt++){let It=ut[Rt],Xt=at[It.materialIndex];Xt&&Xt.visible&&S.push(_,ot,Xt,H,Mt.z,It,A)}}else at.visible&&S.push(_,ot,at,H,Mt.z,null,A)}}}let ct=_.children;for(let yt=0,ot=ct.length;yt<ot;yt++)Ni(ct[yt],A,H,R)}function Es(_,A,H,R){let{opaque:W,transmissive:ct,transparent:yt}=_;y.setupLightsView(H),zt===!0&&xt.setGlobalState(C.clippingPlanes,H),R&&Tt.viewport(it.copy(R)),W.length>0&&Ui(W,A,H),ct.length>0&&Ui(ct,A,H),yt.length>0&&Ui(yt,A,H),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function Di(_,A,H,R){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[R.id]===void 0){let It=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[R.id]=new Ke(1,1,{generateMipmaps:!0,type:It?En:sn,minFilter:Ai,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let ct=y.state.transmissionRenderTarget[R.id],yt=R.viewport||it;ct.setSize(yt.z*C.transmissionResolutionScale,yt.w*C.transmissionResolutionScale);let ot=C.getRenderTarget(),at=C.getActiveCubeFace(),ut=C.getActiveMipmapLevel();C.setRenderTarget(ct),C.getClearColor(K),X=C.getClearAlpha(),X<1&&C.setClearColor(16777215,.5),C.clear(),ee&&Gt.render(H);let Rt=C.toneMapping;C.toneMapping=Bn;let Ut=R.viewport;if(R.viewport!==void 0&&(R.viewport=void 0),y.setupLightsView(R),zt===!0&&xt.setGlobalState(C.clippingPlanes,R),Ui(_,H,R),oe.updateMultisampleRenderTarget(ct),oe.updateRenderTargetMipmap(ct),At.has("WEBGL_multisampled_render_to_texture")===!1){let It=!1;for(let Xt=0,$t=A.length;Xt<$t;Xt++){let se=A[Xt],{object:Zt,geometry:pe,material:Ft,group:me}=se;if(Ft.side===gn&&Zt.layers.test(R.layers)){let he=Ft.side;Ft.side=nn,Ft.needsUpdate=!0,Fi(Zt,H,R,pe,Ft,me),Ft.side=he,Ft.needsUpdate=!0,It=!0}}It===!0&&(oe.updateMultisampleRenderTarget(ct),oe.updateRenderTargetMipmap(ct))}C.setRenderTarget(ot,at,ut),C.setClearColor(K,X),Ut!==void 0&&(R.viewport=Ut),C.toneMapping=Rt}function Ui(_,A,H){let R=A.isScene===!0?A.overrideMaterial:null;for(let W=0,ct=_.length;W<ct;W++){let yt=_[W],{object:ot,geometry:at,group:ut}=yt,Rt=yt.material;Rt.allowOverride===!0&&R!==null&&(Rt=R),ot.layers.test(H.layers)&&Fi(ot,A,H,at,Rt,ut)}}function Fi(_,A,H,R,W,ct){L!==null&&W.isNodeMaterial&&L.setObject(_,W),_.onBeforeRender(C,A,H,R,W,ct),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),W.onBeforeRender(C,A,H,R,_,ct),W.transparent===!0&&W.side===gn&&W.forceSinglePass===!1?(W.side=nn,W.needsUpdate=!0,C.renderBufferDirect(H,A,R,W,_,ct),W.side=hi,W.needsUpdate=!0,C.renderBufferDirect(H,A,R,W,_,ct),W.side=gn):C.renderBufferDirect(H,A,R,W,_,ct),_.onAfterRender(C,A,H,R,W,ct)}function Oi(_){let A=0;for(let H of _)H.texture!==null&&A++;return A}function xn(_,A,H){A.isScene!==!0&&(A=ie);let R=Qt.get(_),W=y.state.lights,ct=y.state.shadowsArray,yt=W.state.version,ot=vt.getParameters(_,W.state,ct,A,H,y.state.lightProbeGridArray),at=vt.getProgramCacheKey(ot),ut=R.programs;R.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?A.environment:null,R.fog=A.fog;let Rt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;R.envMap=D.get(_.envMap||R.environment,Rt),R.envMapRotation=R.environment!==null&&_.envMap===null?A.environmentRotation:_.envMapRotation,ut===void 0&&(_.addEventListener("dispose",fe),ut=new Map,R.programs=ut,R.programVariants=new Map);let Ut=ut.get(at);if(Ut!==void 0){if(R.currentProgram===Ut&&R.lightsStateVersion===yt)return pi(_,ot),Ut}else ot.uniforms=vt.getUniforms(_),L!==null&&_.isNodeMaterial&&L.build(_,H,ot),_.onBeforeCompile(ot,C),Ut=vt.acquireProgram(ot,at),ut.set(at,Ut),R.uniforms=ot.uniforms;let It=R.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(It.clippingPlanes=xt.uniform),pi(_,ot),R.needsLights=G(_),R.lightsStateVersion=yt,R.needsLights&&(It.ambientLightColor.value=W.state.ambient,It.sunLights.value=W.state.sun,It.sunLightShadows.value=W.state.sunShadow,It.directionalLights.value=W.state.directional,It.directionalLightShadows.value=W.state.directionalShadow,It.spotLights.value=W.state.spot,It.spotLightShadows.value=W.state.spotShadow,It.rectAreaLights.value=W.state.rectArea,It.ltc_1.value=W.state.rectAreaLTC1,It.ltc_2.value=W.state.rectAreaLTC2,It.pointLights.value=W.state.point,It.pointLightShadows.value=W.state.pointShadow,It.hemisphereLights.value=W.state.hemi,It.sunShadowMatrix.value=W.state.sunShadowMatrix,It.sunShadowCascade.value=W.state.sunShadowCascade,It.directionalShadowMatrix.value=W.state.directionalShadowMatrix,It.spotLightMatrix.value=W.state.spotLightMatrix,It.spotLightMap.value=W.state.spotLightMap,It.pointShadowMatrix.value=W.state.pointShadowMatrix),R.numLightProbeGrids=Oi(y.state.lightProbeGridArray),R.currentProgram=Ut,R.uniformsList=null,Ut}function pr(_,A,H,R,W){let ct=Qt.get(_),yt=ct.currentProgram.id+","+R+","+W,ot=ct.programVariants.get(yt);return ot===void 0?(ot=xn(_,A,H),ct.programVariants.set(yt,ot)):(ct.currentProgram=ot,ct.uniformsList=null,ct.outputColorSpace=R,ct.toneMapping=W),ot}function As(_){if(_.uniformsList===null){let A=_.currentProgram.getUniforms();_.uniformsList=bs.seqWithValue(A.seq,_.uniforms)}return _.uniformsList}function pi(_,A){let H=Qt.get(_);H.outputColorSpace=A.outputColorSpace,H.batching=A.batching,H.batchingColor=A.batchingColor,H.instancing=A.instancing,H.instancingColor=A.instancingColor,H.instancingMorph=A.instancingMorph,H.skinning=A.skinning,H.morphTargets=A.morphTargets,H.morphNormals=A.morphNormals,H.morphColors=A.morphColors,H.morphTargetsCount=A.morphTargetsCount,H.numClippingPlanes=A.numClippingPlanes,H.numIntersection=A.numClipIntersection,H.vertexAlphas=A.vertexAlphas,H.vertexTangents=A.vertexTangents,H.toneMapping=A.toneMapping}function mr(_,A,H,R,W){A.isScene!==!0&&(A=ie),oe.resetTextureUnits();let ct=A.fog,yt=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?A.environment:null,ot=tt===null?C.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ge.workingColorSpace,at=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap,ut=D.get(R.envMap||yt,at),Rt=R.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ut=!!H.attributes.tangent&&(!!R.normalMap||R.anisotropy>0),It=!!H.morphAttributes.position,Xt=!!H.morphAttributes.normal,$t=!!H.morphAttributes.color,se=Bn;R.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(se=C.toneMapping);let Zt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=Zt!==void 0?Zt.length:0,Ft=Qt.get(R),me=y.state.lights;if(zt===!0&&(kt===!0||_!==J)){let Me=_===J&&R.id===V;xt.setState(R,_,Me)}let he=!1,_n=!1;R.version===Ft.__version?Ft.needsLights&&Ft.lightsStateVersion!==me.state.version||W.isBatchedMesh&&Ft.batching===!1||!W.isBatchedMesh&&Ft.batching===!0||W.isBatchedMesh&&Ft.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ft.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ft.instancing===!1||!W.isInstancedMesh&&Ft.instancing===!0||W.isSkinnedMesh&&Ft.skinning===!1||!W.isSkinnedMesh&&Ft.skinning===!0||W.isInstancedMesh&&Ft.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ft.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ft.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ft.instancingMorph===!1&&W.morphTexture!==null||Ft.envMap!==ut||R.fog===!0&&Ft.fog!==ct||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==xt.numPlanes||Ft.numIntersection!==xt.numIntersection)||Ft.vertexAlphas!==Rt||Ft.vertexTangents!==Ut||Ft.morphTargets!==It||Ft.morphNormals!==Xt||Ft.morphColors!==$t||Ft.morphTargetsCount!==pe||Ft.numLightProbeGrids!==Oi(y.state.lightProbeGridArray)?he=!0:(Ft.outputColorSpace!==ot||Ft.toneMapping!==se)&&(_n=!0):(he=!0,Ft.__version=R.version);let De=Ft.currentProgram;(he===!0||_n===!0)&&(De=_n===!0?pr(R,A,W,ot,se):xn(R,A,W),L&&R.isNodeMaterial&&L.onUpdateProgram(R,De,Ft));let yn=!1,ze=!1,fn=!1,ye=De.getUniforms(),Ie=Ft.uniforms;if(Tt.useProgram(De.program)&&(yn=!0,ze=!0,fn=!0),R.id!==V&&(V=R.id,ze=!0),yn||J!==_){Tt.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",_.projectionMatrix),ye.setValue(z,"viewMatrix",_.matrixWorldInverse);let ve=ye.map.cameraPosition;ve!==void 0&&ve.setValue(z,mt.setFromMatrixPosition(_.matrixWorld)),jt.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(R.isMeshPhongMaterial||R.isMeshToonMaterial||R.isMeshLambertMaterial||R.isMeshBasicMaterial||R.isMeshStandardMaterial||R.isShaderMaterial)&&ye.setValue(z,"isOrthographic",_.isOrthographicCamera===!0),J!==_&&(J=_,ze=!0,fn=!0)}if(Ft.needsLights&&(me.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",me.state.sunShadowMap,oe),me.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",me.state.directionalShadowMap,oe),me.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",me.state.spotShadowMap,oe),me.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",me.state.pointShadowMap,oe)),W.isSkinnedMesh){ye.setOptional(z,W,"bindMatrix"),ye.setOptional(z,W,"bindMatrixInverse");let Me=W.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ye.setValue(z,"boneTexture",Me.boneTexture,oe))}W.isBatchedMesh&&(ye.setOptional(z,W,"batchingTexture"),ye.setValue(z,"batchingTexture",W._matricesTexture,oe),ye.setOptional(z,W,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",W._indirectTexture,oe),ye.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",W._colorsTexture,oe));let Ve=H.morphAttributes;if((Ve.position!==void 0||Ve.normal!==void 0||Ve.color!==void 0)&&q.update(W,H,De),(ze||Ft.receiveShadow!==W.receiveShadow)&&(Ft.receiveShadow=W.receiveShadow,ye.setValue(z,"receiveShadow",W.receiveShadow)),(R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial)&&R.envMap===null&&A.environment!==null&&(Ie.envMapIntensity.value=A.environmentIntensity),Ie.dfgLUT!==void 0&&(Ie.dfgLUT.value=N0()),ze){if(ye.setValue(z,"toneMappingExposure",C.toneMappingExposure),Ft.needsLights&&gr(Ie,fn),ct&&R.fog===!0&&Nt.refreshFogUniforms(Ie,ct),Nt.refreshMaterialUniforms(Ie,R,lt,Y,y.state.transmissionRenderTarget[_.id]),Ft.needsLights&&Ft.numLightProbeGrids>0){let Me=E,ve=0;for(let He of y.state.lightProbeGridArray)He.texture!==null&&(Me.textures[ve]=He.texture,Me.min[ve]=He.boundingBox.min,Me.max[ve]=He.boundingBox.max,Me.resolution[ve]=He.resolution,Me.intensity[ve]=He.intensity,ve++);for(let He in Me)Me[He].length=ve;Ie.probesSH.value=Me.textures,Ie.probesMin.value=Me.min,Ie.probesMax.value=Me.max,Ie.probesResolution.value=Me.resolution,Ie.probesIntensity.value=Me.intensity}bs.upload(z,As(Ft),Ie,oe)}if(R.isShaderMaterial&&R.uniformsNeedUpdate===!0&&(bs.upload(z,As(Ft),Ie,oe),R.uniformsNeedUpdate=!1),R.isSpriteMaterial&&ye.setValue(z,"center",W.center),ye.setValue(z,"modelViewMatrix",W.modelViewMatrix),ye.setValue(z,"normalMatrix",W.normalMatrix),ye.setValue(z,"modelMatrix",W.matrixWorld),R.uniformsGroups!==void 0){let Me=R.uniformsGroups;for(let ve=0,He=Me.length;ve<He;ve++){let Zl=Me[ve];Bt.update(Zl,De),Bt.bind(Zl,De)}}return De}function gr(_,A){_.ambientLightColor.needsUpdate=A,_.sunLights.needsUpdate=A,_.sunLightShadows.needsUpdate=A,_.directionalLights.needsUpdate=A,_.directionalLightShadows.needsUpdate=A,_.pointLights.needsUpdate=A,_.pointLightShadows.needsUpdate=A,_.spotLights.needsUpdate=A,_.spotLightShadows.needsUpdate=A,_.rectAreaLights.needsUpdate=A,_.hemisphereLights.needsUpdate=A}function G(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(_,A,H){let R=Qt.get(_);R.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,R.__autoAllocateDepthBuffer===!1&&(R.__useRenderToTexture=!1),Qt.get(_.texture).__webglTexture=A,Qt.get(_.depthTexture).__webglTexture=R.__autoAllocateDepthBuffer?void 0:H,R.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,A){let H=Qt.get(_);H.__webglFramebuffer=A,H.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(_,A=0,H=0){tt=_,j=A,k=H;let R=null,W=!1,ct=!1;if(_){let ot=Qt.get(_);if(ot.__useDefaultFramebuffer!==void 0){Tt.bindFramebuffer(z.FRAMEBUFFER,ot.__webglFramebuffer),it.copy(_.viewport),Q.copy(_.scissor),et=_.scissorTest,Tt.viewport(it),Tt.scissor(Q),Tt.setScissorTest(et),V=-1;return}else if(ot.__webglFramebuffer===void 0)oe.setupRenderTarget(_);else if(ot.__hasExternalTextures)oe.rebindTextures(_,Qt.get(_.texture).__webglTexture,Qt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Rt=_.depthTexture;if(ot.__boundDepthTexture!==Rt){if(Rt!==null&&Qt.has(Rt)&&(_.width!==Rt.image.width||_.height!==Rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(_)}}let at=_.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(ct=!0);let ut=Qt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ut[A])?R=ut[A][H]:R=ut[A],W=!0):_.samples>0&&oe.useMultisampledRTT(_)===!1?R=Qt.get(_).__webglMultisampledFramebuffer:Array.isArray(ut)?R=ut[H]:R=ut,it.copy(_.viewport),Q.copy(_.scissor),et=_.scissorTest}else it.copy(Z).multiplyScalar(lt).round(),Q.copy(dt).multiplyScalar(lt).round(),et=I;if(H!==0&&(R=P),Tt.bindFramebuffer(z.FRAMEBUFFER,R)&&Tt.drawBuffers(_,R),Tt.viewport(it),Tt.scissor(Q),Tt.setScissorTest(et),W){let ot=Qt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+A,ot.__webglTexture,H)}else if(ct){let ot=A;for(let at=0;at<_.textures.length;at++){let ut=Qt.get(_.textures[at]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+at,ut.__webglTexture,H,ot)}}else if(_!==null&&H!==0){let ot=Qt.get(_.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ot.__webglTexture,H)}V=-1};function $(_){let A=Qt.get(_);return(A.__readFormat!==_.format||A.__readType!==_.type)&&(A.__readFormat=_.format,A.__readType=_.type,A.__formatReadable=jt.textureFormatReadable(_.format),A.__typeReadable=jt.textureTypeReadable(_.type)),A}this.readRenderTargetPixels=function(_,A,H,R,W,ct,yt,ot=0){if(!(_&&_.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let at=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&yt!==void 0&&(at=at[yt]),Array.isArray(at)&&(at=at[0]),at){let ut=Tt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,at);try{let Rt=_.textures[ot],Ut=Rt.format,It=Rt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ot);let Xt=$(Rt);if(Xt.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=_.width-R&&H>=0&&H<=_.height-W&&z.readPixels(A,H,R,W,Ct.convert(Ut),Ct.convert(It),ct)}finally{Tt.bindFramebuffer(z.READ_FRAMEBUFFER,ut)}}},this.readRenderTargetPixelsAsync=async function(_,A,H,R,W,ct,yt,ot=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let at=Qt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&yt!==void 0&&(at=at[yt]),Array.isArray(at)&&(at=at[0]),at)if(A>=0&&A<=_.width-R&&H>=0&&H<=_.height-W){let ut=Tt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,at);let Rt=_.textures[ot],Ut=Rt.format,It=Rt.type;_.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ot);let Xt=$(Rt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,ct.byteLength,z.STREAM_READ),z.readPixels(A,H,R,W,Ct.convert(Ut),Ct.convert(It),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Tt.bindFramebuffer(z.READ_FRAMEBUFFER,ut);let se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await oh(z,se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ct),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($t),z.deleteSync(se),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,A=null,H=0){let R=Math.pow(2,-H),W=Math.floor(_.image.width*R),ct=Math.floor(_.image.height*R),yt=A!==null?A.x:0,ot=A!==null?A.y:0;oe.setTexture2D(_,0),Tt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,H,0,0,yt,ot,W,ct),Tt.unbindTexture()},this.copyTextureToTexture=function(_,A,H=null,R=null,W=0,ct=0){let yt,ot,at,ut,Rt,Ut,It,Xt,$t,se=_.isCompressedTexture?_.mipmaps[ct]:_.image;if(H!==null)yt=H.max.x-H.min.x,ot=H.max.y-H.min.y,at=H.isBox3?H.max.z-H.min.z:1,ut=H.min.x,Rt=H.min.y,Ut=H.isBox3?H.min.z:0;else{let ye=Math.pow(2,-W);yt=Math.floor(_.width*ye),ot=Math.floor(_.height*ye),_.isDataArrayTexture?at=se.depth:_.isData3DTexture?at=Math.floor(se.depth*ye):at=1,ut=0,Rt=0,Ut=0}R!==null?(It=R.x,Xt=R.y,$t=R.z):(It=0,Xt=0,$t=0);let Zt=Ct.convert(A.format),pe=Ct.convert(A.type),Ft;A.isData3DTexture?(oe.setTexture3D(A,0),Ft=z.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(oe.setTexture2DArray(A,0),Ft=z.TEXTURE_2D_ARRAY):(oe.setTexture2D(A,0),Ft=z.TEXTURE_2D),Tt.activeTexture(z.TEXTURE0),Tt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,A.flipY),Tt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Tt.pixelStorei(z.UNPACK_ALIGNMENT,A.unpackAlignment);let me=Tt.getParameter(z.UNPACK_ROW_LENGTH),he=Tt.getParameter(z.UNPACK_IMAGE_HEIGHT),_n=Tt.getParameter(z.UNPACK_SKIP_PIXELS),De=Tt.getParameter(z.UNPACK_SKIP_ROWS),yn=Tt.getParameter(z.UNPACK_SKIP_IMAGES);Tt.pixelStorei(z.UNPACK_ROW_LENGTH,se.width),Tt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,se.height),Tt.pixelStorei(z.UNPACK_SKIP_PIXELS,ut),Tt.pixelStorei(z.UNPACK_SKIP_ROWS,Rt),Tt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ut);let ze=_.isDataArrayTexture||_.isData3DTexture,fn=A.isDataArrayTexture||A.isData3DTexture;if(_.isDepthTexture){let ye=Qt.get(_),Ie=Qt.get(A),Ve=Qt.get(ye.__renderTarget),Me=Qt.get(Ie.__renderTarget);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ve=0;ve<at;ve++)ze&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.get(_).__webglTexture,W,Ut+ve),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Qt.get(A).__webglTexture,ct,$t+ve)),z.blitFramebuffer(ut,Rt,ut+yt,Rt+ot,It,Xt,It+yt,Xt+ot,z.DEPTH_BUFFER_BIT,z.NEAREST);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||_.isRenderTargetTexture||Qt.has(_)){let ye=Qt.get(_),Ie=Qt.get(A);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,N),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Ve=0;Ve<at;Ve++)ze?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,W,Ut+Ve):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,W),fn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.__webglTexture,ct,$t+Ve):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ie.__webglTexture,ct),W!==0?z.blitFramebuffer(ut,Rt,ut+yt,Rt+ot,It,Xt,It+yt,Xt+ot,z.COLOR_BUFFER_BIT,z.NEAREST):fn?z.copyTexSubImage3D(Ft,ct,It,Xt,$t+Ve,ut,Rt,yt,ot):z.copyTexSubImage2D(Ft,ct,It,Xt,ut,Rt,yt,ot);Tt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fn?_.isDataTexture||_.isData3DTexture?z.texSubImage3D(Ft,ct,It,Xt,$t,yt,ot,at,Zt,pe,se.data):A.isCompressedArrayTexture?z.compressedTexSubImage3D(Ft,ct,It,Xt,$t,se.width,se.height,at,Zt,se.data):z.texSubImage3D(Ft,ct,It,Xt,$t,yt,ot,at,Zt,pe,se):_.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ct,It,Xt,yt,ot,Zt,pe,se.data):_.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ct,It,Xt,se.width,se.height,Zt,se.data):z.texSubImage2D(z.TEXTURE_2D,ct,It,Xt,yt,ot,Zt,pe,se);Tt.pixelStorei(z.UNPACK_ROW_LENGTH,me),Tt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,he),Tt.pixelStorei(z.UNPACK_SKIP_PIXELS,_n),Tt.pixelStorei(z.UNPACK_SKIP_ROWS,De),Tt.pixelStorei(z.UNPACK_SKIP_IMAGES,yn),ct===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&z.generateMipmap(Ft),Tt.unbindTexture()},this.initRenderTarget=function(_){Qt.get(_).__webglFramebuffer===void 0&&oe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?oe.setTextureCube(_,0):_.isData3DTexture?oe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?oe.setTexture2DArray(_,0):oe.setTexture2D(_,0),Tt.unbindTexture()},this.resetState=function(){j=0,k=0,tt=null,Tt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Zh(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new en;l.morphTargetsRelative=a;let c=0;for(let f=0;f<i.length;++f){let p=i[f],h=0,u=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in p.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(p.attributes[d]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in p.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(p.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=p.index.count;else if(p.attributes.position!==void 0)d=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,f),c+=d}}if(e){let f=0,p=[];for(let h=0;h<i.length;++h){let u=i[h].index;for(let d=0;d<u.count;++d)p.push(u.getX(d)+f);f+=i[h].attributes.position.count}l.setIndex(p)}for(let f in r){let p=Yh(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in o){let p=o[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let h=0;h<p;++h){let u=[];for(let v=0;v<o[f].length;++v)u.push(o[f][v][h]);let d=Yh(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(d)}}}return l}function Yh(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=f.isInterleavedBufferAttribute?rn:f.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let o=new t(r),a=new je(o,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let p=l/e;for(let h=0,u=f.count;h<u;h++)for(let d=0;d<e;d++){let v=f.getComponent(h,d);a.setComponent(h+p,d,v)}}else o.set(f.array,l);l+=f.count*e}return s!==void 0&&(a.gpuType=s),a}var D0=new Float64Array(1),Py=new Int32Array(D0.buffer);var Wt=Math.PI,ne=(i,t,e)=>i+(t-i)*e,Le=(i,t,e)=>Math.max(t,Math.min(e,i)),bt=Math.sin,Be=Math.cos,_e=Math.abs,on=i=>{let t=bt(i*127.1+3.7)*43758.5;return t-Math.floor(t)},ws='"JetBrains Mono",Menlo,monospace';function Jh(i,t,e){let n={},s=(G,$)=>n[G]||(n[G]=$()),r=[],o=new gs({vertexColors:!0}),a=new Fn({vertexColors:!0}),l={},c=(G,$)=>l[G+"|"+($?1:0)]||(l[G+"|"+($?1:0)]=$?new Fn({color:G}):new gs({color:G})),f=(G,$,_,A,H)=>(G.position.set(_,A,H),G.castShadow=G.receiveShadow=!0,$.add(G),G),p=(G,$,_,A,H,R=0,W=0,ct=0,yt=0)=>{let ot=new Ce(s("b",()=>new On(1,1,1)),c(H,yt));return ot.scale.set($,_,A),f(ot,G,R,W+_/2,ct)},h=(G,$,_,A,H,R=0,W=0,ct=0,yt=18,ot=0)=>f(new Ce(s(["c",$,_,A,yt]+"",()=>new ms($,_,A,yt)),c(H,ot)),G,R,W+A/2,ct),u=(G,$,_,A=0,H=0,R=0,W=0,ct=16)=>{let yt=new Ce(s("s"+ct,()=>new Js(1,ct,ct*.7|0)),c(_,W));return yt.scale.setScalar($),f(yt,G,A,H,R)},d=(G,$,_,A,H,R=0,W=0,ct=0,yt=0)=>{let ot=u(G,1,H,R,W,ct,yt);return ot.scale.set($,_,A),ot},v=(G,$,_,A,H=0,R=0,W=0,ct=16,yt=0)=>f(new Ce(s(["k",$,_,ct]+"",()=>new Ys($,_,ct)),c(A,yt)),G,H,R+_/2,W),x=(G,$,_,A,H=0,R=0,W=0,ct=2*Wt,yt=0)=>f(new Ce(s(["t",$,_,ct]+"",()=>new $s($,_,8,22,ct)),c(A,yt)),G,H,R,W),m=(G,$=0,_=0,A=0,H=0)=>{let R=new pn;return R.position.set($,_,A),R.rotation.y=H,G?.add(R),R},w=(G,$,_,A)=>{let H=m(G,$,_,A);return H.userData.j=1,H},O=G=>{G.updateMatrixWorld(!0);let $=G.matrixWorld.clone().invert(),_=[[],[]],A=[],H=R=>{for(let W of R.children)if(!W.userData.j){if(W.isMesh&&!W.material.map&&!W.material.transparent&&W.geometry.index){let ct=W.geometry.clone();ct.deleteAttribute("uv"),ct.applyMatrix4($.clone().multiply(W.matrixWorld));let yt=ct.attributes.position.count,ot=new Float32Array(yt*3),at=W.material.color;if(W.geometry.attributes.color)ot.set(W.geometry.attributes.color.array);else for(let ut=0;ut<yt;ut++)ot[ut*3]=at.r,ot[ut*3+1]=at.g,ot[ut*3+2]=at.b;ct.setAttribute("color",new je(ot,3)),_[W.material.isMeshBasicMaterial?1:0].push(ct),A.push(W)}H(W)}};return H(G),A.forEach(R=>R.parent.remove(R)),_.map(R=>{if(!R.length)return null;let W=Zh(R);return R.forEach(ct=>ct.dispose()),W})},E=G=>{let[$,_]=O(G);if($){let A=new Ce($,o);A.castShadow=A.receiveShadow=!0,A.userData.j=1,G.add(A)}if(_){let A=new Ce(_,a);A.userData.j=1,G.add(A)}return G},S={},y=(G,$)=>{if(!S[G]){let R=new pn;$(R),S[G]=O(R)}let[_,A]=S[G],H=new pn;if(_){let R=new Ce(_,o);R.castShadow=R.receiveShadow=!0,H.add(R)}return A&&H.add(new Ce(A,a)),H.userData.j=1,H},g=(G,$,_)=>{let A=document.createElement("canvas");A.width=G,A.height=$,_(A.getContext("2d"),G,$);let H=new bi(A);return H.colorSpace=ke,H.userData={c:A,f:_},r.push(H),H},b=(G,$,_,A,H,R,W,ct=512,yt={})=>{let ot=new Ce(new oi($,_),new Fn({map:g(ct,Math.round(ct*_/$),W),...yt}));return ot.position.set(A,H,R),ot.userData.j=1,ot.redraw=at=>{let ut=ot.material.map,Rt=ut.userData.c;(at||W)(Rt.getContext("2d"),Rt.width,Rt.height),ut.needsUpdate=!0},G.add(ot),ot},U=(G,$,_,A,H,R)=>{let W=G.split(`
`),ct=R||A/W.length*.72,yt=()=>Math.max(...W.map(ot=>$.measureText(ot).width));do $.font=`800 ${ct}px ${ws}`,ct-=2;while(yt()>_*.92&&ct>6);$.textAlign="center",$.textBaseline="middle",$.fillStyle=H,W.forEach((ot,at)=>$.fillText(ot,_/2,A/2+(at-(W.length-1)/2)*ct*1.3))},C=(G,$,_,A,H,R,W,ct="#10201f",yt="#ffd23f",ot=512)=>{let at={t:$,bg:ct,fg:yt},ut=b(G,_,A,H,R,W,(Rt,Ut,It)=>{Rt.fillStyle=at.bg,Rt.fillRect(0,0,Ut,It),U(at.t,Rt,Ut,It,at.fg)},ot);return ut.set=(Rt,Ut=at.bg,It=at.fg)=>{Rt===at.t&&Ut===at.bg&&It===at.fg||(Object.assign(at,{t:Rt,bg:Ut,fg:It}),ut.redraw())},ut},T={say:["#fffdf2","#10201f"],tag:["#10201f","#ffffff"],hot:["#d9431c","#ffffff"],sun:["#ffd23f","#10201f"],cyan:["#7df3ff","#10201f"],ok:["#2fae60","#ffffff"]},L=(G,$,_,A,H=.26)=>{let R=new ps(new vi({transparent:!0,depthTest:!1,depthWrite:!1}));R.position.set($,_,A),R.renderOrder=5,R.visible=!1,R.userData.j=1,G.add(R);let W="",ct=0;return R.set=(yt,ot="say")=>{let at=yt+ot;if(!yt)return R.visible=!1,W="",R;if(at===W)return R;W=at,ct=1;let ut=yt.split(`
`),Rt=document.createElement("canvas"),Ut=Rt.getContext("2d");Ut.font=`800 40px ${ws}`;let It=Math.max(...ut.map(Ft=>Ut.measureText(Ft).width))+40,Xt=ut.length*50+24;Rt.width=It,Rt.height=Xt+(ot=="say"?22:0);let $t=Rt.getContext("2d"),[se,Zt]=T[ot];$t.fillStyle=se,$t.beginPath(),$t.roundRect(0,0,It,Xt,10),$t.fill(),ot=="say"&&($t.beginPath(),$t.moveTo(It*.42,Xt-1),$t.lineTo(It*.5,Xt+22),$t.lineTo(It*.58,Xt-1),$t.fill()),$t.font=`800 40px ${ws}`,$t.textAlign="center",$t.textBaseline="middle",$t.fillStyle=Zt,ut.forEach((Ft,me)=>$t.fillText(Ft,It/2,37+me*50)),R.material.map?.dispose();let pe=new bi(Rt);return pe.colorSpace=ke,R.material.map=pe,R.material.depthTest=ot=="tag"||ot=="ok",R.material.needsUpdate=!0,R.visible=!0,R.userData.r=Rt.width/Rt.height,R.userData.h=H*Rt.height/50,R.center.set(.5,0),R},R.grow=yt=>{ct=Math.max(0,ct-yt*4);let ot=R.userData.h*(1+bt(ct*Wt)*.25);R.scale.set(ot*R.userData.r,ot,1)},P.push(R),R},P=[],N=new xa({canvas:i,antialias:!1,powerPreference:"high-performance"});N.outputColorSpace=ke,N.shadowMap.enabled=!0,N.shadowMap.type=Si;let F=new ls,j=new $e(40,1.6,.1,120),k=new Ks("#fff2dd","#7a5a5a",1.6),tt=new er("#ffe2b8",2);tt.castShadow=!0,tt.shadow.mapSize.set(1024,1024),Object.assign(tt.shadow.camera,{left:-11,right:11,top:10,bottom:-8,near:1,far:46}),tt.shadow.bias=-.002,F.add(k,tt,tt.target);let V="#2b1a1e",J="#f8cfae",it={ok:G=>{Q(G),et(G)},joy:G=>{[-1,1].forEach($=>x(G,.05,.015,"#10201f",$*.12,-.03,.335,Wt)),et(G,1.25)},tears:G=>{it.joy(G),[-1,1].forEach($=>{d(G,.03,.05,.02,"#6fd6ff",$*.15,-.1,.33),d(G,.026,.04,.02,"#6fd6ff",$*.17,-.2,.3)})},sad:G=>{Q(G);let $=x(G,.06,.015,"#a23a3a",0,-.15,.335,Wt);[-1,1].forEach(_=>{let A=p(G,.09,.018,.02,V,_*.13,.075,.33);A.rotation.z=-_*.35})},cross:G=>{Q(G),x(G,.05,.015,"#a23a3a",0,-.14,.335,Wt),[-1,1].forEach($=>{let _=p(G,.1,.022,.02,V,$*.12,.07,.34);_.rotation.z=$*.4})},sleep:G=>{[-1,1].forEach($=>p(G,.09,.016,.02,"#10201f",$*.12,-.02,.345)),u(G,.035,"#a23a3a",0,-.12,.34)},wow:G=>{Q(G,1.2),d(G,.045,.06,.02,"#a23a3a",0,-.13,.335)}},Q=(G,$=1)=>[-1,1].forEach(_=>d(G,.04*$,.058*$,.03,"#10201f",_*.12,-.01,.335)),et=(G,$=1)=>{let _=x(G,.07*$,.016,"#a23a3a",0,-.085,.34,Wt);_.rotation.z=Wt},K=(G,$={})=>{$={x:0,y:0,z:0,...$};let _=w(G,$.x||0,$.y||0,$.z||0),A=JSON.stringify([$.man,$.c,$.sk,$.bow,$.bun,$.tie,$.hair]);_.rotation.y=$.ry||0,$.k&&_.scale.setScalar($.k);let H=$.c||($.man?"#d9efff":"#fff8ea"),R=$.sk||($.man?"#34405e":"#2c3f8c"),W=$.man||$.bun,ct=()=>y("leg"+$.man+R,Zt=>{h(Zt,.075,.075,.46,$.man?R:J,0,-.46,0,8),!$.man&&!$.bun&&h(Zt,.082,.082,.13,"#ffffff",0,-.46,0,8),d(Zt,.1,.075,.16,"#10201f",0,-.48,.05)}),yt=[-.11,.11].map(Zt=>{let pe=w(_,Zt,.52,0);return pe.add(ct()),pe}),ot=y("body"+A,Zt=>{if($.man)h(Zt,.2,.18,.2,R,0,.42,0,14),h(Zt,.21,.2,.5,H,0,.6,0,14),p(Zt,.09,.36,.03,$.tie||"#ff6a45",0,.7,.2);else if(h(Zt,.19,$.bun?.32:.37,$.bun?.46:.36,R,0,$.bun?.3:.4,0,16),h(Zt,.15,.2,.38,H,0,.74,0,14),!$.bun){let pe=v(Zt,.09,.14,"#2c3f8c",0,.92,.15,4);pe.rotation.x=Wt}});_.add(ot);let at=[-1,1].map(Zt=>{let pe=w(_,Zt*.2,1.08,0);return pe.add(y("arm"+H,Ft=>{h(Ft,.055,.055,.4,H,0,-.4,0,8),u(Ft,.068,J,0,-.43,0,0,10)})),pe.rotation.z=Zt*.22,pe}),ut=w(_,0,1.45,0),Rt=Zt=>y("head"+A+Zt,pe=>{u(pe,.33,Zt,0,0,.03);let Ft=u(pe,.365,V,0,.075,-.075);$.man?Ft.scale.set(.35,.31,.33):$.bun&&u(pe,.16,V,0,.45,-.05),W||([-1,1].forEach(he=>d(pe,.1,.27,.2,V,he*.27,-.1,-.02)),d(pe,.31,.3,.2,V,0,-.12,-.16));let me=d(pe,.29,.13,.22,V,0,.2,.13);if(me.rotation.x=.25,[-1,1].forEach(he=>d(pe,.055,.035,.02,"#ff9a8a",he*.2,-.1,.29)),!W&&$.bow!==0){let he=m(pe,.2,.36,.08);he.rotation.z=-.35,[-1,1].forEach(_n=>{let De=v(he,.14,.24,$.bow||"#ffffff",_n*.13,0,0,8);De.position.y=0,De.rotation.z=_n*Wt/2,De.scale.z=.5}),u(he,.06,$.bow||"#ffffff",0,0,0,0,8)}}),Ut=Rt(J),It=null,Xt="",$t=!1;ut.add(Ut);let se={g:_,legs:yt,arms:at,h:ut,body:ot,hold:at[1],mood:Zt=>(Zt===Xt||(Xt=Zt,It&&ut.remove(It),It=y("face"+Zt,it[Zt]),ut.add(It)),se),red:Zt=>(!!Zt===$t||($t=!!Zt,ut.remove(Ut),Ut=Rt($t?"#ff5a3c":J),ut.add(Ut)),se),ph:on($.x*3+($.z||0)*7+1)*6,act:"idle",tick:(Zt,pe)=>{let Ft=se.act,me=Zt+se.ph,he=Math.min(1,pe*9),_n=[0,.22],De=[0,0],yn=[0,0],ze=[.22,.22],fn=[0,0],ye=0,Ie=0,Ve=bt(me*1.7)*.05,Me=0;if(Ft=="walk"){let ve=bt(me*9)*.7;yn=[-ve*.8,ve*.8],fn=[ve,-ve],Me=_e(bt(me*9))*.05}else Ft=="wave"?ze[1]=2.6+bt(me*8)*.3:Ft=="cheer"?(ze=[2.7+bt(me*9)*.2,2.7-bt(me*9)*.2],Me=_e(bt(me*6))*.18):Ft=="phone"?(yn=[-1.25,-1.25],ze=[-.25,-.25],Ie=.28):Ft=="read"?(yn=[-1.05,-1.05],ze=[-.2,-.2],Ie=.2):Ft=="hands"?ze[1]=2.95+bt(me*4)*.1:Ft=="sleep"?(Ie=.45+bt(me*1.6)*.06,Ve=.25):Ft=="dance"?(ze=[1.6+bt(me*6),1.6-bt(me*6)],Me=_e(bt(me*6))*.12,Ve=bt(me*6)*.15,fn=[bt(me*6)*.4,-bt(me*6)*.4]):Ft=="shiver"?(Ve=bt(me*40)*.03,ze=[.9,.9]):Ft=="point"?yn[1]=-1.5:Ft=="carry"&&(yn=[-1.4,-1.4],ze=[.1,.1]);se.sit&&(fn=[-1.45,-1.45]),se.arms.forEach((ve,He)=>{ve.rotation.x=ne(ve.rotation.x,yn[He],he),ve.rotation.z=ne(ve.rotation.z,(He?1:-1)*ze[He],he)}),se.legs.forEach((ve,He)=>ve.rotation.x=ne(ve.rotation.x,fn[He],he)),ut.rotation.x=ne(ut.rotation.x,Ie,he),ut.rotation.z=ne(ut.rotation.z,Ve,he),se.body.position.y=0,_.position.y=(se.y0||0)+Me}};return se.y0=$.y||0,se.mood($.mood||"ok"),X.push(se),se},X=[],ft=(G,$=0,_=0,A=0,H=1)=>{let R=w(G,$,_,A);R.scale.setScalar(H);let W=w(R,0,0,0);W.add(y("rb",at=>{p(at,.62,.62,.46,"#8fa3b0",0,.16),p(at,.3,.2,.03,"#10201f",0,.4,.23),[-.17,.17].forEach(ut=>u(at,.1,"#10201f",ut,.09,.05))}));let ct=w(R,0,.8,0);ct.add(y("rh",at=>{p(at,1,.66,.62,"#7fe6f5"),p(at,.8,.4,.06,"#10201f",0,.13,.3),h(at,.03,.03,.3,"#10201f",0,.66),u(at,.08,"#ff6a45",0,1,0,1)}));let yt={};["ok","joy","mad","off"].forEach(at=>{yt[at]=y("re"+at,ut=>{let Rt=at=="mad"?"#ff3b30":"#7df3ff";if(at=="joy"){[-.2,.2].forEach(It=>x(ut,.08,.025,Rt,It,.33,.345,Wt,1));let Ut=x(ut,.07,.02,Rt,0,.25,.345,Wt,1);Ut.rotation.z=Wt}else at!="off"&&[-.2,.2].forEach(Ut=>u(ut,.08,Rt,Ut,.35,.34,1))}),yt[at].visible=at=="ok",ct.add(yt[at])});let ot=[-1,1].map(at=>{let ut=w(R,at*.34,.68,0);return ut.add(y("ra",Rt=>{h(Rt,.05,.05,.42,"#8fa3b0",0,-.42,0,8),u(Rt,.08,"#7fe6f5",0,-.45,0)})),ut.rotation.z=at*.3,ut});return{g:R,h:ct,b:W,arms:ot,mood:at=>{for(let ut in yt)yt[ut].visible=ut==at}}},Y=(G,$=0,_=0,A=0,H=1)=>{let R=w(G,$,_,A),W="#f0a24a";R.scale.setScalar(H),R.add(y("cb",ut=>{d(ut,.32,.4,.36,W,0,.42,-.1),d(ut,.2,.28,.1,"#ffe2bd",0,.4,.2),[-.14,.14].forEach(Rt=>u(ut,.1,"#ffffff",Rt,.1,.18))}));let ct=w(R,0,.95,.06);ct.add(y("ch",ut=>{u(ut,.31,W),[-1,1].forEach(Rt=>v(ut,.12,.22,W,Rt*.18,.2,0,8)),u(ut,.035,"#d9516a",0,-.05,.31),[-1,1].forEach(Rt=>[0,1].forEach(Ut=>p(ut,.16,.01,.01,"#7a4c2a",Rt*.26,-.07-Ut*.05,.24)))}));let yt=y("ce",ut=>[-1,1].forEach(Rt=>u(ut,.045,"#10201f",Rt*.11,.03,.28))),ot=y("cz",ut=>[-1,1].forEach(Rt=>p(ut,.09,.015,.02,"#10201f",Rt*.11,.02,.3)));ct.add(yt,ot),ot.visible=!1;let at=w(R,0,.3,-.42);return at.add(y("ct",ut=>h(ut,.05,.06,.7,W,0,0,0,8))),{g:R,h:ct,t:at,sleep:ut=>{yt.visible=!ut,ot.visible=ut},tick:ut=>{at.rotation.z=bt(ut*3)*.5,ct.rotation.z=bt(ut*2)*.1}}},lt={tree:(G,$,_,A=1,H="#2f9a57")=>{let R=m(G,$,0,_);R.scale.setScalar(A),h(R,.12,.16,1,"#7a4c2a"),u(R,.8,H,0,1.6,0),u(R,.55,H,.5,1.3,.2),u(R,.5,H,-.5,1.4,.1)},plant:(G,$,_,A=1)=>{let H=m(G,$,0,_);H.scale.setScalar(A),h(H,.3,.22,.5,"#e07f4a",0,0,0,14);for(let R=0;R<7;R++){let W=R*.9;d(H,.18,.36,.18,["#2f9a57","#4fb255","#7fc24a"][R%3],Be(W)*.24,.72+R*.12,bt(W)*.2).rotation.set(bt(W)*.5,0,-Be(W)*.5)}},table:(G,$,_,A=1.6,H=.8,R=.8,W="#a5683a")=>{let ct=m(G,$,0,_);return p(ct,A,.09,H,W,0,R-.09),[-1,1].forEach(yt=>[-1,1].forEach(ot=>p(ct,.08,R-.09,.08,"#7a4c2a",yt*(A/2-.08),0,ot*(H/2-.08)))),ct},room:(G,{w:$=18,d:_=6,front:A=3.4,h:H=4.4,wall:R="#f6d9a8",low:W="#0f7f78",trim:ct="#ffd23f",floor:yt=["#c97a55","#d98f66"],win:ot=[],ww:at=1.5})=>{k.intensity=2.15,k.groundColor.set("#a07a6a");for(let Ut=0;Ut<$;Ut++)for(let It=0;It<_+A;It++)p(G,1,.1,1,yt[(Ut+It)%2],-$/2+.5+Ut,-.1,-_+.5+It);let ut=-$/2,Rt=(Ut,It,Xt,$t)=>It-Ut>.01&&p(G,It-Ut,$t-Xt,.2,R,(Ut+It)/2,Xt,-_-.1);[...ot].sort((Ut,It)=>Ut-It).forEach(Ut=>{Rt(ut,Ut-at,0,H),Rt(Ut-at,Ut+at,0,1.3),Rt(Ut-at,Ut+at,3.3,H),ut=Ut+at,p(G,at*2+.3,.12,.34,"#fff8ea",Ut,1.2,-_+.05),p(G,at*2+.3,.12,.26,"#fff8ea",Ut,3.27,-_+.03),[-at-.08,at+.08].forEach(It=>p(G,.12,2.1,.26,"#fff8ea",Ut+It,1.25,-_+.03)),p(G,.07,2,.1,"#fff8ea",Ut,1.3,-_),p(G,at*2,.07,.1,"#fff8ea",Ut,2.3,-_)}),Rt(ut,$/2,0,H),W&&(p(G,$,.95,.06,W,0,0,-_+.02),p(G,$,.08,.1,ct,0,.95,-_+.03)),[-1,1].forEach(Ut=>p(G,.2,H,_+2.4,R,Ut*($/2+.1),0,-_/2+1.2)),p(G,$+.4,.2,1,"#8a4a4a",0,H-.1,-_+.4)},field:(G,{g1:$="#7ec850",g2:_="#74bd49",path:A,w:H=44})=>{for(let R=0;R<H/2;R++)p(G,2,.1,26,R%2?$:_,-H/2+1+R*2,-.1,-7);A&&p(G,H,.03,4.6,A,0,-.015,1.4),[[-15,6,"#4fb255"],[-5,4.5,"#5dbb5a"],[6,5.5,"#46a850"],[16,6.5,"#55b557"]].forEach(([R,W,ct])=>d(G,W*1.5,W*.62,3,ct,R,-.4,-18))},school:(G,$,_,A=1,H)=>{let R=m(G,$,0,_);R.scale.setScalar(A),p(R,9,4.6,3,"#fff3df");let W=p(R,9.8,.5,3.8,"#ff6a45",0,4.6);p(R,8.4,.5,2.6,"#e2542f",0,5.05),p(R,1.5,2,.2,"#0f7f78",0,0,1.5);for(let ct=0;ct<6;ct++)for(let yt=0;yt<2;yt++)yt==0&&(ct==2||ct==3)||(p(R,.95,1.1,.1,"#ffffff",-3.75+ct*1.5,.7+yt*2.1,1.5),p(R,.78,.92,.14,H?"#ffd98a":"#6fc6ee",-3.75+ct*1.5,.79+yt*2.1,1.5,H));return R},sky:(G,$,_=70,A=34,H=-24,R=8)=>b(G,_,A,0,R,H,(W,ct,yt)=>{let ot=W.createLinearGradient(0,0,0,yt);$.forEach((at,ut)=>ot.addColorStop(ut/($.length-1),at)),W.fillStyle=ot,W.fillRect(0,0,ct,yt)},64,{fog:!1}),easel:(G,$,_,A=1.2)=>{let H=m(G,$,0,_);return[-.4,.4].forEach(R=>p(H,.07,1.7,.07,"#7a4c2a",R)),p(H,A,.08,.12,"#7a4c2a",0,.7,.06),H},post:(G,$,_,A="#0f7f78",H=.8)=>{let R=m(G,$,0,_);return p(R,.9,H,.7,A),p(R,1,.08,.8,"#ffd23f",0,H),R},cloud:(G,$,_,A,H=1)=>{let R=w(G,$,_,A);return R.scale.setScalar(H),R.add(y("cloud",W=>[[0,0,.7],[.7,-.1,.5],[-.7,-.1,.5],[.2,.35,.5]].forEach(([ct,yt,ot])=>u(W,ot,"#ffffff",ct,yt,0,1)))),R},bunting:(G,$,_,A,H)=>{let R=Math.round((_-$)/.6);for(let W=0;W<R;W++){let ct=W/(R-1),yt=v(G,.17,.34,["#ff7a55","#ffd23f","#7df3ff","#ff9be0"][W%4],ne($,_,ct),A-bt(ct*Wt)*.5-.34,H,4);yt.rotation.set(Wt,Wt/4,0),yt.scale.z=.2}},book:(G,$,_,A,H,R=.7)=>{p(G,R,.13,.5,H,$,_,A),p(G,R-.06,.09,.02,"#fffdf2",$,_+.02,A+.25)},phone:(G="#7df3ff")=>y("ph"+G,$=>{p($,.22,.38,.04,"#10201f",0,-.19),p($,.18,.3,.01,G,0,-.15,.025,1),p($,.18,.3,.01,G,0,-.15,-.025,1)}),bookIn:(G="#ff6a45")=>y("bk"+G,$=>{[-1,1].forEach(_=>{let A=p($,.3,.03,.36,G,_*.14,0);A.rotation.z=_*.25;let H=p($,.27,.03,.32,"#fffdf2",_*.14,.025);H.rotation.z=_*.25})}),hat:(G="#ffd23f")=>y("hat"+G,$=>{h($,.56,.56,.05,G,0,0,0,20);let _=u($,.33,G,0,.03,0);_.scale.y=.28,h($,.34,.34,.07,"#ff7a55",0,.04,0,18)})},nt={},B=(G,$)=>nt[G+$]||(nt[G+$]=g(64,64,_=>{_.fillStyle=$,_.font=`800 50px ${ws},sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(G,32,35)})),Z=[...Array(34)].map(()=>{let G=new ps(new vi({transparent:!0,depthWrite:!1}));return G.visible=!1,G.userData={t:9,v:new rt},G}),dt=0,I=(G,$,_,A,H,R={})=>{let W=Z[dt++%Z.length],ct=W.userData;W.material.map=B(G,$),W.material.needsUpdate=!0,W.position.set(_,A,H),ct.v.set(R.vx||0,R.vy??.7,R.vz||0),ct.g=R.g||0,ct.life=R.life||2.2,ct.size=R.size||.4,ct.t=0,W.visible=!0},st=[...Array(60)].map((G,$)=>{let _=new Ce(s("b",()=>new On(1,1,1)),c(["#ffd23f","#ff7a55","#7df3ff","#ff9be0","#2fae60"][$%5],1));return _.scale.set(.1,.06,.1),_.position.y=-9,_.userData={v:new rt,t:9},_}),_t=0,zt=(G,$,_,A=16,H=1)=>{for(let R=0;R<A;R++){let W=st[_t++%60],ct=R/A*2*Wt;W.position.set(G,$,_),W.userData.v.set(Be(ct)*1.9*H,(2.6+R%4*.8)*H,bt(ct)*1.2*H+.5),W.userData.t=0}},kt=0,qt={},mt=(G,$,_)=>{let A=Math.floor($/_);return qt[G]===A?!1:(qt[G]=A,!0)},Mt=new pn;F.add(Mt,...Z,...st);let ie=m(Mt),Ht={S:F,world:Mt,thief:(G,$,_)=>{let A=K(G,{man:1,c:"#2b2f45",sk:"#1c2033",tie:"#2b2f45",x:$,z:_});return w(A.h,0,0,0).add(y("mask",R=>{d(R,.34,.09,.33,"#10201f",0,-.01,.045),[-1,1].forEach(W=>d(R,.05,.035,.03,"#ffffff",W*.12,-.01,.36)),d(R,.37,.2,.37,"#10201f",0,.22,-.03)})),A},st:ie,box:p,cyl:h,ball:u,egg:d,cone:v,tor:x,grp:m,joint:w,bake:E,shared:y,pic:b,tex:g,sign:C,bubble:L,person:K,robot:ft,cat:Y,emit:I,burst:zt,every:mt,rain:G=>kt=G,lines:U,sun:tt,hemi:k,FONT:ws,Color:ue,Vector3:rt,cam:j,calm:t.calm,data:t.data||{},sen:()=>t.sen?.()||"",...lt},z={b:[-7,7,-.3,2.6],start:[0,1.6],cam:[3.4,9],look:1.5,fog:[20,60],bg:"#2a1830",spread:.55,...e[t.scene](Ht)};F.background=new ue(z.bg),F.fog=new Gs(z.bg,...z.fog),E(ie);let Jt=z.noMe?null:K(Mt,{man:t.me?.man,bow:t.me?.bow,x:z.start[0],z:z.start[1]}),At=Jt?Jt.g.position:new rt(z.start[0],0,z.start[1]),jt={};(z.items||[]).forEach(G=>{let $=new Ce(new On(G.w||1.4,G.h||2.4,G.d||1),new Fn({visible:!1}));$.position.set(G.x,(G.y0||0)+(G.h||2.4)/2,G.z),$.userData.k=G.k,Mt.add($);let _=w(Mt,G.x,G.y,G.mz??G.z);_.add(y("mk",H=>d(H,.1,.19,.1,"#ffd23f",0,0,0,1)));let A=new Ce(s("rg",()=>new Zs(.34,.42,32)),new Fn({color:"#ffd23f",transparent:!0,opacity:.7,side:gn,depthWrite:!1}));A.rotation.x=-Wt/2,A.position.set(G.sx??G.x,.03,G.sz??.4),Mt.add(A),jt[G.k]={...G,sx:G.sx??G.x,sz:G.sz??.4,hit:$,mk:_,rg:A}});let Tt=" .:-=+*#%@",be=document.createElement("canvas");be.width=Tt.length*32,be.height=56;{let G=be.getContext("2d");G.fillStyle="#000",G.fillRect(0,0,be.width,56),G.fillStyle="#fff",G.font=`800 46px ${ws}`,G.textAlign="center",G.textBaseline="middle",[...Tt].forEach(($,_)=>G.fillText($,_*32+16,30))}let Qt=new bi(be);Qt.minFilter=Ge;let oe=new Ke(4,4,{samples:4}),D=new mn({uniforms:{s:{value:oe.texture},a:{value:Qt},n:{value:Tt.length},res:{value:new te},cell:{value:new te(8,14)},t:{value:0},cut:{value:0},old:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D s,a;uniform vec2 res,cell;uniform float n,t,cut,old;
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 p=v*res,id=floor(p/cell),f=fract(p/cell);vec3 c=texture2D(s,v).rgb,q=texture2D(s,(id+.5)*cell/res).rgb;
 c=pow(c,vec3(1./2.2));q=pow(q,vec3(1./2.2));float l=dot(q,vec3(.3,.59,.11));float w=h(id+floor(t*3.+h(id)*9.));
 float i=clamp(floor(l*(n-1.)+w*.9),1.,n-1.);float g=texture2D(a,vec2((i+f.x)/n,f.y)).r;
 vec3 solid=mix(c,c*(.88+.3*g),.24);vec3 txt=q*(.3+1.35*g)+q*q*.12;
 float m=smoothstep(0.,.18,cut-abs(length((v-.5)*vec2(res.x/res.y,1.))-(1.-cut)*1.3))*step(.001,cut);
 vec3 o=mix(solid,txt,m);o=mix(o,vec3(dot(o,vec3(.3,.59,.11)))*vec3(1.12,.98,.78),old*.32);
 float d=length(v-.5);o*=1.-d*d*.42;gl_FragColor=vec4(o,1.);}`,depthTest:!1}),M=new ls,ht=new Mi(-1,1,1,-1,0,1),Et=new Ce(new oi(2,2),D);Et.frustumCulled=!1,M.add(Et);let vt=0,Nt=0,Dt=0,gt=Math.min(devicePixelRatio||1,1.6),xt=()=>{let G=i.clientWidth,$=i.clientHeight;if(!G||G==vt&&$==Nt)return;vt=G,Nt=$,N.setPixelRatio(gt),N.setSize(G,$,!1);let _=G*gt|0,A=$*gt|0;oe.setSize(_,A),D.uniforms.res.value.set(_,A);let H=Math.max(4,Math.round(G/190))*gt;D.uniforms.cell.value.set(H,H*1.75),j.aspect=G/$,j.updateProjectionMatrix()},Lt=null,Gt=0,q=null,pt=null,St={},Ct=null,Ot=z.face??.2,Bt=0,Kt=0,wt=!0,ce=0,Yt="",Pt=t.s,fe=new rt,Ae=new rt,Ye=new rt,Kn=new rt,Ii=!0,Ze=z.b,Pi=G=>{let $=jt[G];$&&(pt=G,q=new te($.sx,$.sz))},Li=G=>{if(xt(),!vt)return;Gt+=G;let $=t.calm;Kt=Math.max(0,Kt-G*.9);let _=!1;if(Jt){let ot=(St.r?1:0)-(St.l?1:0),at=(St.d?1:0)-(St.u?1:0);if(ot||at)q=null,pt=null;else if(q&&(ot=q.x-At.x,at=q.y-At.z,Math.hypot(ot,at)<.09&&(ot=at=0,q=null,pt))){let Xt=pt,$t=jt[Xt];pt=null,Ot=Math.atan2($t.x-At.x,Math.min(-.01,$t.z-At.z)),t.onAct?.(Xt)}let ut=Math.hypot(ot,at);if(_=ut>0,_){let Xt=Math.min(ut/G,pt?5.2:4.3)*G;At.x=Le(At.x+ot/ut*Xt,Ze[0],Ze[1]),At.z=Le(At.z+at/ut*Xt,Ze[2],Ze[3]),Ot=Math.atan2(ot,at);let $t=Bt;Bt+=G*10.5,Math.floor(Bt/Wt)!=Math.floor($t/Wt)&&t.onStep?.()}if(z.lane){let Xt=z.lane,$t=Xt.get(Pt);if($t!==Lt&&(Lt!==null&&_e(Xt.x($t)-At.x)>.35&&!pt&&!_&&(q=new te(Xt.x($t),Xt.z),q.l=1),Lt=$t),!pt&&!q?.l&&At.z>Xt.min){let se=Xt.v(At.x);se!==$t&&!z.hide?.("lane",Pt)&&(Lt=se,t.onAct?.("lane",se))}}let Rt=Ot-Jt.g.rotation.y;Rt=Math.atan2(bt(Rt),Be(Rt)),Jt.g.rotation.y+=Rt*Math.min(1,G*11),Jt.act=_?"walk":z.meAct?.(Pt)||"idle",Jt.mood(z.meMood?.(Pt)||"ok"),_&&(Jt.ph=Bt/9*1-Gt);let Ut=null,It=1.2;for(let Xt in jt){let $t=jt[Xt];if(z.hide?.(Xt,Pt))continue;let se=Math.hypot($t.sx-At.x,$t.sz-At.z);se<It&&(It=se,Ut=Xt)}Ut!==Ct&&(Ct=Ut,t.onNear?.(Ut))}let A=z.shot?.(Pt,Gt,At);for(let ot in jt){let at=jt[ot],ut=z.hide?.(ot,Pt)||A;at.mk.visible=!ut,at.rg.visible=!ut,at.mk.position.y=at.y+bt(Gt*3+at.x)*.09,at.mk.rotation.y=Gt*2,at.rg.material.opacity=ot==Ct?.95:.35+bt(Gt*3+at.x)*.15,at.rg.scale.setScalar(ot==Ct?1.25:1)}X.forEach(ot=>ot.g.visible&&ot.tick(Gt,$?.05:G)),z.tick(Pt,Gt,G,At),Jt&&(Jt.g.visible=!(A&&A[6])),P.forEach(ot=>ot.visible&&ot.grow(G)),Z.forEach(ot=>{let at=ot.userData;if(ot.visible){if(at.t+=G,at.t>at.life){ot.visible=!1;return}at.v.y-=at.g*G,ot.position.addScaledVector(at.v,G),ot.material.opacity=Math.min(1,(at.life-at.t)*2,at.t*6),ot.scale.setScalar(at.size)}}),st.forEach((ot,at)=>{let ut=ot.userData;if(kt&&ut.t>5&&at<kt&&(ut.t=0,ut.rain=1,ot.position.set(fe.x+(Math.random()-.5)*12,Ae.y+4+Math.random()*3,Ae.z+Math.random()*4-1),ut.v.set(0,-1,0)),ut.t>(ut.rain?5:1.7)){ot.position.y=-9,ut.rain=0,ut.t=9;return}ut.t+=G,ut.rain?ut.v.set(bt(Gt*2+at)*.5,-1.3,0):ut.v.y-=G*6,ot.position.addScaledVector(ut.v,G),ot.rotation.x+=G*6,ot.rotation.y+=G*5}),z.fixSun||(tt.position.set(At.x*.5+6,11,9),tt.target.position.set(At.x*.5,0,-1));let H=Le((z.fit||1.25)/j.aspect,1,1.45),R=Math.min((Ze[1]-Ze[0])/2,(z.edge??2.5)*Math.max(1,j.aspect/1.6)),W=Le(At.x*(z.follow??.8),Ze[0]+R,Ze[1]-R);if(A){let ot=1+(H-1)*.8;Kn.set(A[3],A[4],A[5]),Ye.set(A[0],A[1],A[2]).sub(Kn).multiplyScalar(ot).add(Kn)}else Ye.set(W,z.cam[0]*(1+(H-1)*.5),At.z*.25+z.cam[1]*H),Kn.set(W+(z.lx||0),z.look,z.lz??-1.5);let ct=$||Ii?1:Math.min(1,G*3);Ii=!1,fe.lerp(Ye,ct),Ae.lerp(Kn,ct),j.position.copy(fe),j.lookAt(Ae),z.late?.(Pt,Gt,j),N.setRenderTarget(oe),N.render(F,j),N.setRenderTarget(null);let yt=D.uniforms;yt.t.value=$?0:Gt,yt.cut.value=$?0:Kt,yt.old.value=ne(yt.old.value,z.old?.(Pt)?1:0,Math.min(1,G*3)),N.render(M,ht)},Rn=0,Ni=G=>{if(!wt)return;if(!i.isConnected)return Es();ce=requestAnimationFrame(Ni);let $=(G-Rn)/1e3;if($<.024)return;Rn=G;let _=i.getBoundingClientRect();!_.width||_.bottom<0||_.top>innerHeight||document.hidden||($>.06&&$<1?++Dt>25&&gt>.6&&(gt*=.78,vt=0,Dt=0,gt<.8&&(N.shadowMap.enabled=!1)):Dt=Math.max(0,Dt-1),Li(Math.min(.1,$)))},Es=()=>{wt&&(wt=!1,cancelAnimationFrame(ce),removeEventListener("keyup",mr),removeEventListener("blur",gr),r.forEach(G=>G.dispose()),Object.values(n).forEach(G=>G.dispose()),oe.dispose(),N.dispose(),N.forceContextLoss())},Di=new nr,Ui=new cn(new rt(0,1,0),0),Fi=new te,Oi=new rt,xn=null,pr=G=>{let $=i.getBoundingClientRect();Fi.set((G.clientX-$.left)/$.width*2-1,1-(G.clientY-$.top)/$.height*2),Di.setFromCamera(Fi,j)},As=()=>{let G=Di.ray.intersectPlane(Ui,Oi);return new te(Le(G?Oi.x:At.x+Fi.x*6,Ze[0],Ze[1]),Le(G?Oi.z:Ze[2],Ze[2],Ze[3]))};i.addEventListener("pointerdown",G=>{i.setPointerCapture(G.pointerId),i.focus({preventScroll:!0}),pr(G),xn=[G.clientX,G.clientY];let $=Di.intersectObjects(Object.values(jt).filter(_=>!z.hide?.(_.k,Pt)).map(_=>_.hit))[0];$?Pi($.object.userData.k):(pt=null,q=As())}),i.addEventListener("pointermove",G=>{!xn||Math.hypot(G.clientX-xn[0],G.clientY-xn[1])<14||(pr(G),pt=null,q=As())}),["pointerup","pointercancel"].forEach(G=>i.addEventListener(G,()=>xn=null));let pi={ArrowLeft:"l",ArrowRight:"r",ArrowUp:"u",ArrowDown:"d",a:"l",d:"r",w:"u",s:"d"},mr=G=>{let $=pi[G.key]||pi[G.key.toLowerCase?.()];$&&(St[$]=0)},gr=()=>St={};return i.addEventListener("keydown",G=>{let $=pi[G.key]||pi[G.key.toLowerCase()];$?(St[$]=1,G.preventDefault()):(G.key=="Enter"||G.key==" "||G.key=="e")&&!G.repeat&&(G.preventDefault(),Ct&&Pi(Ct))}),addEventListener("keyup",mr),addEventListener("blur",gr),t.manual||(ce=requestAnimationFrame(Ni)),{act:Pi,stop:Es,draw:Li,items:()=>Object.values(jt).filter(G=>!z.hide?.(G.k,Pt)).map(G=>({k:G.k,do:G.do(Pt)})),near:()=>Ct,cut:()=>Kt=1,burst:()=>zt(At.x,1.6,At.z-.6,18),warp:(G,$)=>At.set(G,0,$),pos:()=>[At.x,At.z],info:()=>({...N.info.render}),hint:z.hint,calls:()=>{N.info.autoReset=!1,N.info.reset(),Li(.01);let G=N.info.render.calls,$=N.info.render.triangles;return N.info.autoReset=!0,[G,$]}}}var Hl={};Ts(Hl,{phones:()=>U0,rules:()=>F0});var U0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.room(h,{w:20,d:7,win:[-6.4,6.4],ww:1.6,h:5.2}),i.sky(u,["#5fc8f5","#c9efff"],24,9,-10,3),[[-7,-9],[7.4,-9]].forEach(([X,ft])=>i.tree(h,X,ft,1.3)),[0,1,2].forEach(X=>X&&t(h,10,.45*X,2.2,["","#b9764c","#a5683f"][X],0,0,-2-X*1.7-.2));let d=o(u),v=o(u);v.visible=!1;let x=X=>[(X%6-2.5)*1.55,(2-(X/6|0))*.45,-1.9-(2-(X/6|0))*1.7],m=[];for(let X=0;X<18;X++){let[ft,Y,lt]=x(X),nt=o(d,ft,Y,lt+.55);t(nt,1.25,.07,.55,"#d9a066",0,.72),[-.55,.55].forEach(_t=>t(nt,.06,.72,.5,"#8fa3b0",_t));let B=["#ff7a55","#ffd23f","#7df3ff","#ff9be0","#a5f08a","#b98cff"][X%6],Z=o(v,ft,Y,lt+.55);e(Z,.55,.42,.66,B,0,0,0,18),e(Z,.62,.62,.07,"#fff8ea",0,.66,0,20);let dt=p(u,{x:ft,y:Y+.12,z:lt,k:.92});dt.sit=1;let I=i.phone(["#7df3ff","#ff9be0","#a5f08a","#ffd23f"][X%4]);I.position.set(0,1.02,.42),I.rotation.x=-.5,dt.g.add(I);let st=i.bookIn();st.position.set(0,.86,.45),dt.g.add(st),m.push({p:dt,ph:I,bk:st})}l(d),[[-9,-5.6],[9,-5.6],[-9,-2],[9,-2.4]].forEach(([X,ft])=>i.plant(v,X,ft,1.6)),i.bunting(v,-9.5,9.5,5.45,-5.8),[-7,-3.5,0,3.5,7].forEach((X,ft)=>{e(v,1.5,1.5,.02,["#7a5ad0","#ff9be0","#35d6c0","#ffd23f","#ff7a55"][ft],X,.005,1.2,28),e(v,.9,.9,.02,"#fff8ea",X,.012,1.2,24)}),[-6,-2,2,6].forEach((X,ft)=>n(v,.36,["#ff7a55","#ffd23f","#7df3ff","#ff9be0"][ft],X*1.15,5.3,-3,1)),l(v),c(u,"Page 40, ex. 2",3.4,1.3,0,4,-6.86,"#17544f","#ffffff");let w=a(u,0,4,-6.8);w.userData.j=1;let O=c(w,`NO PHONES
in lessons!`,3.6,1.45,0,0,.05,"#fffdf2","#c1272d"),E=p(u,{man:1,x:-6.6,z:-.9,ry:.5,k:1.12}),S=f(E.g,0,2.15,0,.25),y=f(E.g,0,-.02,.5,.18).set("T.Chris","tag"),g=o(u,-8.4,0,-.9);t(g,1.1,.7,.7,"#a5683a"),t(g,1,.02,.6,"#5b3420",0,.7),l(g),c(g,"phone box",.95,.3,0,.4,.36,"#fff8ea","#10201f",256);let b=o(g,0,.72,0);[-.36,-.12,.12,.36].forEach((X,ft)=>{let Y=i.phone(["#7df3ff","#ff9be0","#a5f08a","#ffd23f"][ft]);Y.position.set(X,.12,0),Y.rotation.z=(ft-1.5)*.12,b.add(Y)});let U=f(m[8].p.g,0,2.05,0,.2).set("Fah","ok"),C=r(m[8].p.g,.5,.025,"#2fae60",0,.1,0,2*Wt,1);C.rotation.x=Wt/2,C.userData.j=1;let T=o(u,4.6,0,-.7);[-.4,.4].forEach(X=>t(T,.07,1.7,.07,"#7a4c2a",X)),t(T,1.2,.08,.12,"#7a4c2a",0,.7,.06),l(T);let L=c(T,`NO
PHONES`,1.05,.9,0,1.25,.09,"#fffdf2","#c1272d",256),P=o(u,8.6,0,-.8);t(P,1.2,.8,.7,"#34405e"),l(P),c(P,"OVERHAUL",1.1,.28,0,.45,.36,"#ffd23f","#10201f",256);let N=a(P,0,.8,0);e(N,.05,.05,1,"#d9e2e4",0,0,0,10),n(N,.16,"#ff3b30",0,1.05);let F=o(u,6.7,0,-.8);e(F,.42,.5,.8,"#8fa3b0"),l(F);let j=a(F,0,.8,0);e(j,.32,.32,.16,"#ff3b30",0,0,0,20);let k=o(u,-5,0,-.75);e(k,.05,.05,1.2,"#7a4c2a"),l(k);let tt=c(k,"strict",1.05,.42,0,1.35,.06,"#ff7a55","#10201f",256),V=f(u,0,0,0,.3),J=f(u,1.2,3.5,-3,.34),it=0,Q=0,et=0,K=(X,ft)=>{let Y=X.proh&&X.enf;return ft==8?!Y||X.ex:X.proh?X.enf?X.mood=="lenient"&&(X.pr||[4,13]).includes(ft):ft%3!=1:ft%6!=5&&ft%7!=3};return{b:[-9,9,-.1,2.4],start:[1.4,1.4],cam:[4.2,9.4],look:1.7,lz:-2.6,edge:3.4,follow:.7,hint:"You run this school. Walk to a yellow light.",items:[{k:"mood",x:-5,z:-.75,y:1.95,sz:.5,sx:-4.5,do:X=>[X.mood=="strict"?"Make T.Chris lenient":"Make T.Chris strict","v","mood",X.mood=="strict"?"lenient":"strict"]},{k:"enf",x:-6.6,z:-.9,y:2.95,sz:.5,do:X=>[X.enf?"Tell him to stop":"Tell him: enforce the rule","t","enf"]},{k:"ex",x:-.75,z:-3.6,y:3.05,sx:-.75,sz:.3,w:1.2,h:3.4,do:X=>[X.ex?"Take back Fah\u2019s card":"Exempt Fah","t","ex"]},{k:"proh",x:4.6,z:-.7,y:2.05,sz:.6,do:X=>[X.proh?"Take the sign down":"Prohibit phones","t","proh"]},{k:"ring",x:6.7,z:-.8,y:1.4,sz:.5,w:1,do:X=>[X.ring?"Stop the phone":"Make a phone ring!","r","ring"]},{k:"over",x:8.6,z:-.8,y:2.4,sz:.5,do:X=>[X.over?"Bring the old school back":"Overhaul the school","t","over"]}],shot:X=>{if(X.ring){if(X.rg<18){let[ft,Y,lt]=x(X.rg);return[ft*.6-.6,Y+2.4,lt+5.6,ft*.75-.4,Y+1.3,lt]}return[-3,3.6,8,-3,1.6,-2]}},tick:(X,ft,Y)=>{let lt=X.proh&&X.enf,nt=X.mood=="lenient";if(m.forEach(({p:B,ph:Z,bk:dt},I)=>{let st=K(X,I),_t=X.ring&&X.rg==I;Z.visible=st,dt.visible=!st,B.act=st?"phone":I%5==2&&lt?"hands":"read",B.mood(st?I%3?"joy":"ok":I==8&&lt&&!X.ex?"sad":_t?"wow":"ok"),_t?(Z.position.y=1.35+_e(bt(ft*9))*.12,Z.rotation.z=bt(ft*34)*.25,B.mood("wow")):(Z.position.y=ne(Z.position.y,1.02,.2),Z.rotation.z=0)}),C.visible=!!X.ex&&X.proh,Q=ne(Q,X.proh?1:0,Math.min(1,Y*6)),w.scale.setScalar(Math.max(.001,Q)),w.rotation.z=(1-Q)*2,L.set(X.proh?`SIGN
IS UP`:`NO
PHONES`,X.proh?"#d6f6e6":"#fffdf2",X.proh?"#0f7f78":"#c1272d"),tt.set(X.mood,nt?"#a5f08a":"#ff7a55"),et=ne(et,X.over?1:0,Math.min(1,Y*7)),N.rotation.z=ne(.6,-.6,et),!!X.over!=!!it&&(it=X.over,ft>.3))for(let B=0;B<4;B++)i.burst(-6+B*4,2,-1.5,15,1.4);if(d.visible=!X.over,v.visible=!!X.over,b.visible=!!lt,j.scale.y=X.ring?.4:1,E.mood(!X.proh||!X.enf?"sad":nt?"joy":"ok"),E.act=lt?X.ring?"point":"idle":X.enf&&!X.proh?"shiver":"idle",X.ring&&X.rg<18){let[B,Z,dt]=x(X.rg);V.position.set(B,Z+2.25,dt),V.set(X.rg==8&&X.ex&&lt?"BEEP! BEEP!":"RING! "+(X.call?.[0]||""),"hot"),i.every("r",ft,.35)&&i.emit("\u266A","#ff5a45",B+(Math.random()-.5),Z+1.9,dt+.3,{vy:1.1,size:.35})}else V.set("");J.set(X.ring&&!(X.rg<18)?"... silence ...":"","tag"),S.set(lt&&X.ring?nt&&X.rg!=8?`Here you are!
It\u2019s after class.`:X.ex&&X.rg==8?"":`You can have it
back on Friday.`:"")}}},F0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,bubble:p,person:h,st:u,world:d}=i,v=["must","dont","mustnt","allowed","supposed","should","better"],x=[["#6a5ad0","#ffb27a","#ffe0a8"],["#3fb4f0","#bfeaff"],["#22d3c5","#d6fff2"]].map((B,Z)=>{let dt=i.sky(d,B);return dt.position.z-=Z*.1,dt});i.field(u,{path:"#d9764a"}),[-.6,3.4].forEach(B=>t(u,44,.02,.08,"#ffffff",0,.02,B)),i.school(u,-9,-12,1),[[9,-10],[13,-12],[-17,-10],[5,-13]].forEach(([B,Z],dt)=>i.tree(u,B,Z,1.5+dt%2*.5)),[-3.4,3.4].forEach(B=>e(u,.07,.07,4.6,"#7a4c2a",B,0,-6.4)),i.bunting(u,-3.4,3.4,3.6,-6.3);let m=f(d,"Sports Day 2026",6.6,1,0,4.1,-6.3,"#ffd23f","#10201f",768);[0,1].forEach(B=>t(u,15.4,.55*B+.02,1.3,"#c9d6da",0,0,-1.9-B*1.7));let w=[[-6,9,-20,1.6],[5,10,-21,2],[12,8.5,-20,1.4]].map(B=>i.cloud(d,...B)),O=l(d,9,8.6,-17),E=l(O,0,0,0);n(E,1.5,"#ffd23f",0,0,0,1);for(let B=0;B<12;B++){let Z=B/12*2*Wt,dt=r(E,.28,.8,"#ffb52e",Be(Z)*2,bt(Z)*2,0,4,1);dt.position.y=bt(Z)*2,dt.rotation.z=Z-Wt/2}let S=l(O,0,0,1.45);[-.5,.5].forEach(B=>n(S,.18,"#10201f",B,.3,0,1));let y=o(S,.55,.1,"#a23a3a",0,-.05,0,Wt,1);y.rotation.z=Wt;let g=[3,12,7,18,0,15,9,5,11,2,17,6,14,1,19,8,10,4,16,13],b=g.map((B,Z)=>{let dt=Z/10|0,I=(Z%10-4.5)*1.5,st=h(d,{x:I,y:(1-dt)*.55+.02,z:-3.5+dt*1.7,k:.95}),_t=l(st.h,0,.3,-.02);return _t.add(i.hat()),_t.rotation.z=(on(Z)-.5)*.2,{p:st,h:_t,o:B,e:0}}),U=(B,Z)=>{let dt=l(b[B].p.h,0,.32,0);return Z(dt),c(dt),dt.visible=!1,dt},C=U(14,B=>{for(let Z=1;Z<6;Z++){let dt=a(B,bt(Z*2)*.06,Z*.26-.02,0);e(dt,.52,.52,.05,"#ffd23f",0,0,0,18);let I=n(dt,.3,"#ffd23f",0,.03);I.scale.y=.24,e(dt,.31,.31,.07,"#ff7a55",0,.03)}}),T=U(12,B=>{e(B,.5,.5,.05,"#7ec850"),[["#ff5a45",0,.2,0],["#ffd23f",.2,.16,.1],["#8f5ad0",-.2,.16,.08],["#ff8a2f",.05,.18,.22],["#2fae60",-.05,.38,.02]].forEach(([Z,dt,I,st])=>n(B,.16,Z,dt,I,st))}),L=U(18,B=>{e(B,.45,.45,.04,"#ffffff"),e(B,.36,.36,.3,"#ff9be0",0,.04),e(B,.37,.37,.08,"#fffdf2",0,.32),[-.18,0,.18].forEach(Z=>{e(B,.025,.025,.2,"#7df3ff",Z,.4),n(B,.04,"#ffb52e",Z,.64,0,1)})}),P=b.map((B,Z)=>B.o>=15?Z:-1).filter(B=>B>=0),N=P.map((B,Z)=>U(B,dt=>{if(Z%3==0)e(dt,.36,.28,.4,"#8fa3b0",0,-.02),o(dt,.36,.025,"#d9e2e4",0,.02).rotation.x=Wt/2;else if(Z%3==1){let I=t(dt,.75,.05,.55,"#ff5a45",0,.08);I.rotation.z=.35;let st=t(dt,.75,.05,.55,"#ff5a45",0,.08);st.rotation.z=-.35}else{s(dt,.36,.28,.34,"#2f9a57",0,.08,0);for(let I=0;I<5;I++)t(dt,.04,.2,.7,"#1f7a42",-.24+I*.12,.12)}})),F=i.cat(d,-8.4,0,-.4,1.25),j=l(F.h,0,.24,0);j.add(i.hat()),j.scale.setScalar(1.05);let k=p(F.g,0,1.75,0,.22),tt=h(d,{bun:1,c:"#7a4ad0",sk:"#5b2fa8",k:1.2,x:-11,z:-.75}),V=l(tt.h,0,.32,0);V.add(i.hat()),V.scale.setScalar(1.15);let J=p(tt.g,0,2.35,0,.23),it=p(d,0,3.3,-1.2,.28),Q=v.map((B,Z)=>{let dt=-6.3+Z*2.1,I=a(d,dt,0,.35);return t(I,1.9,.36,.9,"#0f7f78"),t(I,1.96,.06,.96,"#ffd23f",0,.34),c(I),{k:B,x:dt,g:I,s:f(I,B,1.84,.33,0,.18,.46,"#10201f","#ffffff",384)}}),et=(B,Z,dt)=>{let I=a(d,B,0,-.2);[-.8,.8].forEach(zt=>e(I,.12,.14,2.7,dt,zt,0,0,14));let st=o(I,.8,.13,dt,0,2.7,0,Wt);c(I);let _t=i.pic(I,1.45,2.6,0,1.35,0,(zt,kt,qt)=>{let mt=zt.createRadialGradient(kt/2,qt/2,5,kt/2,qt/2,qt*.5);mt.addColorStop(0,"#ffffff"),mt.addColorStop(.5,dt+"cc"),mt.addColorStop(1,dt+"33"),zt.fillStyle=mt,zt.fillRect(0,0,kt,qt)},64,{transparent:!0,opacity:.75});return{g:I,sw:_t,s:f(I,Z,1.9,.4,0,3.75,.05,"#10201f",dt,384)}},K=et(-9.3,"last year","#b98cff"),X=et(9.3,"next year","#35d6c0"),ft=a(d,-7.75,0,-.1);e(ft,.05,.05,1.1,"#7a4c2a");let Y=r(ft,.28,.6,"#ff5a45",.1,1,0,16);Y.rotation.z=Wt/2,c(ft);let lt=-11,nt=["last year","now","next year"];return{b:[-10.2,10.2,0,2.7],start:[0,2.1],cam:[4.4,10],look:1.9,lz:-2,edge:4,follow:.75,bg:"#7fc8ee",fog:[34,80],hint:"Choose a box to stand on, or walk through a time gate.",items:[...v.map((B,Z)=>({k:"r"+B,x:-6.3+Z*2.1,z:.3,y:.95,sz:1.15,w:1.9,h:.9,do:dt=>[(dt.rule==B?"\u2713 ":"")+(i.data.name(B,+dt.when)||"had better"),"v","rule",B]})),{k:"back",x:-9.3,z:-.2,y:4.35,sz:.6,w:2,h:3.6,do:B=>["Go to "+nt[+B.when-1],"v","when",+B.when-1]},{k:"fwd",x:9.3,z:-.2,y:4.35,sz:.6,w:2,h:3.6,do:B=>["Go to "+nt[+B.when+1],"v","when",+B.when+1]},{k:"head",x:-7.75,z:-.1,y:1.75,sz:.7,w:.8,h:1.6,do:B=>[B.head?"Goodbye, Ms Head Teacher":"Call the head teacher!","r","head"]}],hide:(B,Z)=>B=="back"&&+Z.when==0||B=="fwd"&&+Z.when==2,old:B=>+B.when==0,tick:(B,Z,dt)=>{let I=+B.when,st=i.data.R[B.rule],_t=[st[5],st[4],st[6]][I],zt=[st[2],st[1],st[3]][I],kt=B.head&&zt,qt=B.rule=="should"&&(I==0||kt),mt=B.rule=="better"&&I==1;x.forEach((At,jt)=>At.visible=jt==I),m.set("Sports Day "+(2025+I)),K.g.visible=I>0,X.g.visible=I<2,K.s.set(nt[I-1]||""),X.s.set(nt[I+1]||""),Q.forEach(At=>{let jt=i.data.name(At.k,I);At.t=jt||"had better";let Tt=B.rule==At.k;At.s.set(jt||"\u2014",Tt?"#ffd23f":jt?"#10201f":"#5a3a3a",Tt?"#10201f":"#ffffff"),At.g.position.y=ne(At.g.position.y,Tt?.14:0,.2)}),b.forEach((At,jt)=>{let Tt=At.o<_t;At.e=ne(At.e,Tt?1:0,Math.min(1,dt*(5+on(jt)*5))),At.h.visible=At.e>.03,At.h.position.y=.3+(1-At.e)*3,At.h.rotation.y=(1-At.e)*8;let be=qt&&!Tt;At.p.red(be||mt&&!Tt);let Qt=kt&&B.rule=="supposed"&&P.includes(jt);At.p.mood(be||mt&&!Tt?"sad":Qt?"wow":kt&&jt==14&&B.rule=="dont"||(B.rule=="allowed"||B.rule=="dont")&&Tt?"joy":"ok"),At.p.act=kt&&B.rule=="dont"&&jt==14?"cheer":(jt+(Z/4|0))%7==0?"wave":"idle",(be||mt)&&(be||!Tt)&&i.every("sm"+jt,Z+on(jt),.7)&&i.emit("~","#fff1dc",At.p.g.position.x+(Math.random()-.5)*.4,At.p.g.position.y+1.9,At.p.g.position.z,{vy:.9,size:.4,life:1.4})}),C.visible=!!(kt&&B.rule=="dont"),C.visible&&(b[14].h.visible=!0,b[14].h.position.y=.3,C.rotation.z=bt(Z*2)*.07),T.visible=L.visible=!!(kt&&B.rule=="allowed"),T.visible&&(b[12].h.visible=b[18].h.visible=!1),N.forEach(At=>At.visible=!!(kt&&B.rule=="supposed"&&I<2));let Mt=kt&&B.rule=="mustnt";F.g.visible=!!Mt,F.tick(Z),F.g.position.set(-1.8,0,-.9),k.set(Mt?"I\u2019m not a student!":"","sun"),lt=ne(lt,kt?.8:-13,Math.min(1,dt*1.6)),tt.g.visible=lt>-12,tt.g.position.x=lt;let ie=_e(lt-(kt?.8:-13))>.3;tt.act=ie?"walk":"wave",tt.g.rotation.y=ie?kt?Wt/2:-Wt/2:0,V.visible=B.rule=="must",tt.mood(B.rule=="supposed"||B.rule=="should"?"cross":"joy");let ee=i.sen().replace(/[“”]/g,""),Ht=ee.split(" "),z=[""];Ht.forEach(At=>{(z[z.length-1]+" "+At).length>26?z.push(At):z[z.length-1]=(z[z.length-1]+" "+At).trim()}),J.set(kt&&!ie?z.join(`
`):""),it.set(kt&&{dont:"I love hats!",allowed:"Fruit hat? Cake hat? Allowed!",supposed:I<2?"A bucket, a book and a melon. Nice try!":"",should:I==0?"Twenty tomatoes!":"",better:"Hee hee! No hat?",must:"I must wear one too!"}[B.rule]||"",B.rule=="should"?"hot":"sun"),it.position.set(B.rule=="better"?4.6:.9,B.rule=="better"?5.2:4.95,-1.6),E.rotation.z=Z*.25;let Jt=ne(O.scale.x,mt&&kt?1.7:1,.08);O.scale.setScalar(Jt),S.visible=!0,S.rotation.z=mt&&kt?bt(Z*7)*.12:0,O.position.x=mt&&kt?6.5:9,O.position.y=mt&&kt?7.4:8.6,i.sun.color.set(I==0?"#ffc08a":mt?"#ffb45a":"#fff0cf"),i.sun.intensity=mt?2.8:2.1,w.forEach((At,jt)=>At.position.x+=dt*(.15+jt*.05)*(At.position.x>18?-240:1))},shot:B=>B.head&&i.data.R[B.rule][[2,1,3][+B.when]]?[.8,3.2,8.6,.9,2.1,-2]:null}};var Wl={};Ts(Wl,{copy:()=>B0,foster:()=>z0,literacy:()=>O0,regrets:()=>G0,upskill:()=>k0});var O0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,pic:p,bubble:h,person:u,st:d,world:v}=i;i.sky(v,["#1b2a6b","#6a4ab0","#ff9a7a"]),i.field(d,{g1:"#3f8f6a",g2:"#3a8562",path:"#8a76b8"}),i.school(d,-12,-13,.9,1),[[-7,-8],[8,-8],[12,-11],[-10,-6]].forEach(([et,K],X)=>i.tree(d,et,K,1.3+X%2*.4,"#2a7a58")),t(d,4.3,6.6,.5,"#10201f",0,.25,-3),t(d,2.4,.3,1.4,"#34405e",0,0,-2.8),[-5.4,5.4].forEach(et=>{e(d,.06,.06,3,"#10201f",et,0,-2),n(d,.24,"#ffe9a8",et,3.1,-2,1)});let x=["WIN A FREE PHONE!","You are our","lucky visitor.","Type your password","in 5 minutes!"],m="\u25CA\u0394\xA7\xA4\u2248\u0436#%\u03A9\u2202\u03C8\xBF",w="",O=p(v,3.9,5.9,0,3.6,-2.72,()=>{},420),E=(et,K)=>{let X=et.lit>=95,ft=[et.lit,et.med,et.send,X?0:K*2|0].join();ft!=w&&(w=ft,O.redraw((Y,lt,nt)=>{let B=et.send&&X&&et.med<=75,Z=et.send&&X&&et.med>75;if(Y.fillStyle=B?"#b3203c":Z?"#1f8f55":"#fffdf2",Y.fillRect(0,0,lt,nt),Y.fillStyle="#0f7f78",Y.fillRect(0,0,lt,nt*.13),Y.fillStyle="#fff",Y.textAlign="left",Y.font=`800 26px ${i.FONT}`,Y.fillText("\u25CF New message",22,nt*.085),Y.textAlign="center",B||Z){Y.beginPath(),Y.arc(lt/2,nt*.4,82,0,7),Y.fill(),Y.strokeStyle=B?"#b3203c":"#1f8f55",Y.lineWidth=22,Y.beginPath(),B?(Y.moveTo(lt/2-34,nt*.4-34),Y.lineTo(lt/2+34,nt*.4+34),Y.moveTo(lt/2+34,nt*.4-34),Y.lineTo(lt/2-34,nt*.4+34)):(Y.moveTo(lt/2-38,nt*.4),Y.lineTo(lt/2-8,nt*.4+30),Y.lineTo(lt/2+42,nt*.4-32)),Y.stroke(),Y.fillStyle="#fff",Y.font=`800 30px ${i.FONT}`,(B?["PASSWORD STOLEN","Your account:","0 baht"]:["MESSAGE DELETED","You are safe."]).forEach((dt,I)=>Y.fillText(dt,lt/2,nt*.65+I*48));return}x.forEach((dt,I)=>{let st=nt*(.25+I*.11),_t=[...dt].map((zt,kt)=>zt==" "||on(I*31+kt)*95<et.lit?zt:m[(kt*7+I*3+(K*2|0))%m.length]).join("");Y.fillStyle=I==0?"#d9431c":"#10201f",Y.font=`800 ${I==0?34:30}px ${i.FONT}`,Y.fillText(_t,lt/2,st),et.med>25+I*13&&X&&(I==0||I>2)&&(Y.strokeStyle="#d9431c",Y.lineWidth=5,Y.beginPath(),Y.ellipse(lt/2,st-10,lt*.45,30,0,0,7),Y.stroke())}),Y.fillStyle="#ff6a45",Y.fillRect(lt*.2,nt*.85,lt*.6,60),Y.fillStyle="#fff",Y.font=`800 28px ${i.FONT}`,Y.fillText(X?"OK":"\u25CA\u0394",lt/2,nt*.85+40)}))},S=a(v,-4.6,0,-1);for(let et=0;et<5;et++)i.book(S,bt(et*2)*.08,et*.14,0,["#ff7a55","#1fa39a","#ffd23f","#8f5ad0","#2c8fd8"][et],.9);c(S);let y=l(S,0,.72,0),g=i.bookIn();g.scale.setScalar(1.7),y.add(g);let b=l(v,4.6,1.5,-1),U=o(b,.5,.08,"#ffd23f",0,0,0);e(b,.06,.06,.8,"#7a4c2a",0,-1.35);let C=i.pic(b,.95,.95,0,0,0,(et,K)=>{et.fillStyle="#bff3ff",et.beginPath(),et.arc(K/2,K/2,K*.48,0,7),et.fill()},64,{transparent:!0,opacity:.45});e(v,.4,.5,.25,"#34405e",4.6,0,-1);let T=i.post(v,2.6,-.9,"#34405e",.7),L=l(T,0,.78,0);e(L,.26,.26,.14,"#ff3b30"),c(T);let P=i.thief(v,6,-1),N=l(P.g,-.3,.9,-.3);n(N,.36,"#c9a26a"),f(N,"\u0E3F",.36,.36,0,0,.37,"#c9a26a","#5b3420",64);let F=h(P.g,0,2.1,0,.24),j=h(v,0,2.35,1,.24),k=a(v,60,0,0);i.sky(k,["#ffb27a","#ffe0b8"]);let tt=a(k);for(let et=0;et<12;et++)t(tt,2,.1,20,et%2?"#d9b070":"#e2bd80",-12+et*2,-.1,-6);i.school(tt,0,-8,1.2);for(let et=0;et<19;et++)t(tt,.08,1.8,.08,"#34405e",-7+et*.78,0,-2);[.5,1.5].forEach(et=>t(tt,14.4,.08,.08,"#34405e",0,et,-2)),c(tt),f(k,`NO SCHOOL TODAY
Teachers\u2019 day out`,4.4,1.4,.8,1.9,-1.85,"#ffd23f","#10201f");let V=u(k,{x:-2.2,z:.2,mood:"sad"}),J=i.cat(k,2.4,0,.1),it=h(V.g,0,2.15,0,.24),Q=6;return{b:[-6.6,6.6,.2,2.6],start:[0,1.9],cam:[3.6,9.6],look:2.4,edge:4,follow:.45,bg:"#6a4ab0",hint:"A strange message! Can you read it?",items:[{k:"lit",x:-4.6,z:-1,y:1.75,sz:.4,do:et=>et.lit<95?["Learn to read more","s","lit",Math.min(100,et.lit+25)]:["Forget how to read","s","lit",20]},{k:"med",x:4.6,z:-1,y:2.6,sz:.4,do:et=>et.med<=75?["Learn the tricks of the media","s","med",Math.min(100,et.med+40)]:["Forget the tricks","s","med",0]},{k:"send",x:2.6,z:-.9,y:1.5,sz:.4,w:1,h:1.2,do:et=>[et.send?"Go back":"What happens next?","r","send"]}],meMood:et=>et.send?et.lit>=95&&et.med>75?"joy":"sad":et.lit<95?"wow":et.med>75?"ok":"joy",meAct:et=>et.send?et.lit>=95&&et.med>75?"cheer":"shiver":"",shot:et=>et.send&&et.lit<95?[60,2.8,8.6,60.2,1.7,-1]:et.send?[1.2,3.1,10.4,1.2,2.6,-1.4]:null,tick:(et,K,X)=>{E(et,K);let ft=et.lit>=95,Y=et.send&&ft&&et.med<=75,lt=et.send&&ft&&et.med>75;g.position.y=.12+bt(K*2)*.05,y.rotation.y=bt(K)*.3,b.rotation.y=bt(K*1.3)*.4,b.position.y=1.6+bt(K*1.8)*.08,L.scale.y=et.send?.4:1,P.g.visible=Y||lt,et.send||(Q=1.9),Y?(Q+=X*.55,Q>6&&(Q=3),P.act="walk",P.g.rotation.y=Wt/2,P.mood("joy"),i.every("m",K,.25)&&i.emit("\u0E3F","#ffe27a",Q-.4,1.6,-.4,{vy:1.2,vx:-.8,g:1.5,size:.42})):(Q=4,P.act="shiver",P.mood("sad"),P.g.rotation.y=-.4),P.g.position.x=Q,N.visible=!!Y,F.set(Y?"Thank you!":lt?"Oh no! She can see me!":"",Y?"hot":"say"),lt&&i.every("c",K,1.2)&&i.burst(0,5,-1.5,12),J.tick(K),k.visible=!!(et.send&&!ft),it.set(k.visible?`Last night\u2019s message:
\u25CA\u0394 \xA7\xA4\u2248\u0436#% \xA4\u0394\u0436\u25CA\xA7!`:""),j.set("")}}},B0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,pic:p,bubble:h,person:u,st:d,world:v}=i;i.room(d,{w:20,d:4,h:6.3,wall:"#8fd0cf",low:"#2c5f8c",floor:["#a5683a","#b9764c"]});for(let Y of[-8.6,8.6]){t(d,1.8,4,.6,"#7a4c2a",Y,0,-3.6);for(let lt=0;lt<4;lt++)for(let nt=0;nt<7;nt++)t(d,.18,.62+on(nt+lt*9)*.16,.3,["#ff7a55","#ffd23f","#1fa39a","#8f5ad0","#2c8fd8"][(nt*3+lt)%5],Y-.68+nt*.225,.15+lt*.95,-3.2)}for(let Y=0;Y<5;Y++){let lt=-1.5+Y*.75;for(let nt=-2;nt<3;nt++){let B=e(d,.03,.05,.9,"#7a4c2a",lt+nt*.09,0,-3.6,6);B.rotation.z=nt*.28}n(d,.42,["#2f9a57","#4fb255"][Y%2],lt,1.05,-3.6)}let x=["Mangrove roots","slow down the","waves and protect","the coast from","erosion."],m=["Mangroves make","waves weaker, so","less land is washed","away into the sea.",""],w=(Y,lt,nt)=>{Y.fillStyle="#fffdf2",Y.fillRect(0,0,lt,nt),Y.fillStyle="#2c3f8c",Y.fillRect(0,0,lt,nt*.2),Y.textAlign="left",Y.fillStyle="#fff",Y.font=`800 34px ${i.FONT}`,Y.fillText("Coast Watch",24,nt*.09),Y.font=`700 24px ${i.FONT}`,Y.fillStyle="#b9c6ff",Y.fillText("(example website)",24,nt*.16),Y.fillStyle="#10201f",Y.font=`700 32px ${i.FONT}`,x.forEach((B,Z)=>Y.fillText(B,30,nt*(.33+Z*.12)))};t(d,4,4.1,.2,"#10201f",-4.7,.95,-3.4),p(v,3.7,3.8,-4.7,3,-3.28,w,480),t(d,4,4.1,.2,"#7a4c2a",4.7,.95,-3.4);let O="",E=p(v,3.7,3.8,4.7,3,-3.28,()=>{},480),S=f(v,"",3.7,.6,4.7,5.25,-3.2,"#2fae60","#ffffff"),y=Y=>{let lt=[Y.how,Y.src,Y.quo,Y.hand].join();if(lt==O)return;O=lt;let nt=Y.how=="paste",B=Y.src&&(!nt||Y.quo);E.redraw((Z,dt,I)=>{Z.fillStyle="#fffdf2",Z.fillRect(0,0,dt,I),Z.fillStyle="#10201f",Z.textAlign="center",Z.font=`800 34px ${i.FONT}`,Z.fillText("Mint\u2019s report",dt/2,I*.1),Z.textAlign="left",Z.font=`700 32px ${i.FONT}`,(nt?x:m).forEach((_t,zt)=>{let kt=I*(.27+zt*.12);Y.hand&&_t&&(Z.fillStyle=B?"#2fae6055":"#ff5a4566",Z.fillRect(20,kt-34,dt-40,46)),Z.fillStyle="#10201f",Z.fillText(_t,34,kt)}),Y.quo&&(Z.fillStyle="#d9431c",Z.font="900 110px Georgia,serif",Z.fillText("\u201C",4,I*.31),Z.fillText("\u201D",dt-62,I*(nt?.86:.74))),Y.src&&(Z.fillStyle="#0f7f78",Z.font=`800 28px ${i.FONT}`,Z.fillText("(Coast Watch, 2026)",60,I*.95))})},g=u(v,{x:0,z:-1.9,k:1.15}),b=h(g.g,0,-.05,.5,.18).set("Mint","tag"),U=l(g.g,0,.95,.42);t(U,.5,.02,.6,"#fffdf2"),c(U);let C=u(v,{man:1,x:7.6,z:-1.6,ry:-.35,k:1.15}),T=h(C.g,0,-.05,.5,.18).set("T.Chris","tag"),L=h(C.g,0,2.15,0,.24),P=a(v,-5.6,0,-.9);t(P,1.3,.7,.8,"#8fa3b0"),t(P,1.1,.25,.6,"#34405e",0,.7),c(P);let N=f(P,"PASTE",1.1,.34,0,.4,.41,"#ff7a55","#10201f",256),F=l(P,0,.98,0);t(F,.55,.02,.75,"#fffdf2");let j=a(v,-2.3,0,-.8);t(j,1.1,.5,.6,"#0f7f78"),c(j);let k=f(j,"\u201C \u201D",1.1,.9,0,1.05,0,"#10201f","#ffd23f",256),tt=a(v,2.3,0,-.8);e(tt,.32,.4,.5,"#0f7f78"),c(tt);let V=l(tt,0,.55,0);e(V,.3,.3,.14,"#7a4c2a"),e(V,.09,.12,.5,"#a5683a",0,.14),n(V,.16,"#a5683a",0,.72);let J=f(tt,"SOURCE",.95,.27,0,.25,.42,"#ffd23f","#10201f",256),it=i.post(v,5.6,-.8,"#d9431c",.7);c(it),f(it,"HAND IN",.88,.3,0,.4,.36,"#fffdf2","#c1272d",256);let Q=l(v,4.7,3.1,-3.1),et=f(Q,"SEE ME!",3,.95,0,0,0,"#fffdf2","#c1272d"),K=0,X=i.pic(v,8,.34,0,3.3,-3.1,(Y,lt,nt)=>{Y.fillStyle="#ff5a45",Y.fillRect(0,0,lt,nt)},16,{transparent:!0,opacity:0}),ft=Y=>Y.src&&(Y.how!="paste"||Y.quo);return{b:[-7,7.6,.2,2.6],start:[.2,1.8],cam:[3.9,9.6],look:2.3,edge:4.2,follow:.5,hint:"Help Mint with her report. Is it honest?",items:[{k:"how",x:-5.6,z:-.9,y:1.75,sz:.4,do:Y=>Y.how=="paste"?["Use her own words","v","how","own"]:["Paste the words","v","how","paste"]},{k:"quo",x:-2.3,z:-.8,y:2.05,sz:.4,w:1.2,do:Y=>[Y.quo?"Take away the quotation marks":"Add quotation marks","t","quo"]},{k:"src",x:2.3,z:-.8,y:1.75,sz:.4,w:1.2,do:Y=>[Y.src?"Take the source away":"Name the source","t","src"]},{k:"hand",x:5.6,z:-.8,y:1.35,sz:.4,do:Y=>[Y.hand?"Take it back":"Hand it in!","r","hand"]}],shot:Y=>Y.hand?[4.4,3.6,6.6,4.6,2.9,-3,1]:null,tick:(Y,lt,nt)=>{y(Y);let B=ft(Y);S.set(B?"ACADEMIC INTEGRITY":"PLAGIARISM!",B?"#2fae60":"#d9431c"),K=ne(K,Y.hand?1:0,Math.min(1,nt*(Y.hand?7:12))),Q.visible=K>.02,Q.scale.setScalar(2.4-1.4*K),Q.rotation.z=.16,et.set(B?"WELL DONE":"SEE ME!","#fffdf2",B?"#1f8f55":"#c1272d"),g.act=Y.hand?B?"cheer":"shiver":"read",g.mood(Y.hand?B?"joy":"sad":"ok"),U.visible=!Y.hand,C.mood(Y.hand?B?"joy":"cross":"ok"),C.act=Y.hand?B?"cheer":"point":"idle",L.set(Y.hand?B?`Every idea has
a name on it!`:`I found this website
in ten seconds.`:""),N.set(Y.how=="paste"?"PASTE":"OWN WORDS",Y.how=="paste"?"#ff7a55":"#a5f08a"),F.position.y=.98+_e(bt(lt*2))*.12,k.position.y=1.05+bt(lt*2)*.05,V.position.y=.5+(Y.src?0:_e(bt(lt*2.2))*.25),X.material.opacity=Y.hand&&!B?.35+bt(lt*12)*.2:0,X.position.y=3+bt(lt*1.5)*1.2,Y.how=="paste"&&!Y.hand&&i.every("l",lt,.22)&&i.emit("abcdefgmnorstw"[Math.random()*14|0],"#ffd23f",-2.8,3+Math.random()*2-1,-2.9,{vx:2.8,vy:.3,life:1.9,size:.38}),Y.hand&&B&&i.every("w",lt,1)&&i.burst(4.7,4.6,-2.6,12)}}},z0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,bubble:p,person:h,st:u,world:d}=i;i.sky(d,["#5fc8f5","#dff7ff"]),i.field(u,{path:"#e2bd80"}),[[-9,-8],[9,-8],[-13,-10],[13,-11]].forEach(([nt,B],Z)=>i.tree(u,nt,B,1.5)),t(u,12,.12,5,"#c98a55",0,0,-3),[-5.8,5.8].forEach(nt=>[-5.3,-.8].forEach(B=>e(u,.08,.08,4.2,"#ffffff",nt,.1,B))),[-5.3].forEach(nt=>t(u,11.8,.12,.12,"#ffffff",0,4.2,nt)),i.bunting(u,-5.6,5.6,4.2,-5.2);let v=f(d,"MAKER CLUB",4.4,.75,0,4.75,-5.2,"#ffd23f","#10201f");e(u,1.15,.8,1,"#e07f4a",0,.12,-3,22),e(u,1.2,1.2,.16,"#c9633a",0,1.05,-3,22),f(d,"CREATIVITY",1.5,.36,0,.62,-1.95,"#fff8ea","#10201f",256);let x=l(d,0,1.15,-3),m=l(x,0,0,0);e(m,.09,.13,1,"#2f9a57");let w=[...Array(12)].map((nt,B)=>{let Z=l(x,0,0,0),dt=s(Z,.46,.07,.2,B%2?"#4fb255":"#7fc24a",.45,0,0);return Z.rotation.y=B*2.4,Z.rotation.z=.35,Z}),O=[...Array(7)].map((nt,B)=>{let Z=l(x,0,0,0);return Z.add(i.shared("fl"+B%4,dt=>{for(let I=0;I<6;I++)n(dt,.13,["#ff7a55","#ff9be0","#7df3ff","#ffd23f"][B%4],Be(I*1.047)*.19,bt(I*1.047)*.19,0);n(dt,.12,"#fff8ea",0,0,.06)})),Z}),E=[...Array(12)].map((nt,B)=>{let Z=l(d,-4.4+B*.8,3.6,-5),dt=r(Z,.14,.24,"#4fc3f7",0,.05,0,10,1);return n(Z,.14,"#4fc3f7",0,.04,0,1,10),Z}),S=[-2.6,-1.9,2,2.7].map((nt,B)=>h(d,{x:nt,y:.12,z:-2.6+B%2*.6,ry:nt>0?-.6:.6})),y=a(d,3.9,0,-.8);e(y,.05,.05,1.1,"#7a4c2a"),c(y);let g=f(y,"WEEK 2",1.3,.9,0,1.45,.05,"#fffdf2","#c1272d",256),b=l(d,-3.9,.75,-.8);e(b,.24,.28,.42,"#2c8fd8");let U=e(b,.05,.08,.5,"#2c8fd8",.36,.12,0,10);U.rotation.z=-.9,o(b,.2,.035,"#2c8fd8",-.25,.25);let C=i.post(d,-3.9,-.8,"#0f7f78",.55);c(C);let T=i.post(d,1.5,-.6,"#8f5ad0",.5);c(T);let L=l(T,0,.6,0);t(L,.6,.5,.5,"#ff9be0"),t(L,.64,.1,.54,"#ffd23f",0,.5);let P=[60,90,120].map(nt=>a(d,nt,0,0)),N=a(P[0]);i.room(N,{w:14,d:4,h:4.6,wall:"#5a5470",low:"#3d3854",trim:"#4a4560",floor:["#3a2c3c","#443448"]}),t(N,3.2,2.7,2.2,"#b98a5a",0,0,-1.6),t(N,.7,2.72,2.22,"#e8cf9a",0,0,-1.6),c(N),f(P[0],`ROBOT KIT
open me!`,2,.9,0,1.5,-.47,"#d0a06c","#10201f"),f(P[0],"since week 1",1.9,.42,0,.35,-.45,"#5b3420","#ffffff",256);let F=i.pic(P[0],1.2,1.2,-1,2.1,-.44,(nt,B)=>{nt.strokeStyle="#ffffff",nt.lineWidth=3;for(let Z=1;Z<6;Z++)nt.beginPath(),nt.arc(0,0,Z*B/6,0,1.6),nt.stroke();for(let Z=0;Z<5;Z++)nt.beginPath(),nt.moveTo(0,0),nt.lineTo(Be(Z*.39)*B,bt(Z*.39)*B),nt.stroke()},128,{transparent:!0}),j=l(P[0],1,2.6,-.2);e(j,.012,.012,2,"#ffffff",0,.1),n(j,.17,"#10201f"),[-1,1].forEach(nt=>[0,1,2].forEach(B=>{let Z=t(j,.3,.03,.03,"#10201f",nt*.22,.06-B*.06,0);Z.rotation.z=nt*(.5-B*.4)})),[-1,1].forEach(nt=>n(j,.035,"#ff5a45",nt*.06,.03,.15,1));let k=a(P[1]);i.room(k,{w:14,d:4,h:4.6,wall:"#a8e6dc",low:"#0f7f78",floor:["#c98a55","#d99a62"]}),i.bunting(k,-6.5,6.5,4.4,-3.6),t(k,1.6,1.1,1.2,"#a5683a",0,0,-1.4),c(k);let tt=i.cat(P[1],0,1.1,-1.4,1.25),V=l(tt.h,0,.22,0);r(V,.3,.55,"#ff7a55",0,0,0,16),n(V,.09,"#ffffff",0,.6),o(V,.22,.04,"#ffd23f",0,.14).rotation.x=Wt/2;let J=p(tt.g,0,1.95,0,.24);[-2.4,2.4].forEach((nt,B)=>{let Z=h(P[1],{x:nt,z:-.8,mood:"joy",ry:B?-.4:.4});Z.act="cheer"});let it=a(P[2]);i.room(it,{w:16,d:4.4,h:5.6,wall:"#9fe4f0",low:"#0f7f78",floor:["#d99a62","#e6ab73"]}),i.bunting(it,-7.5,7.5,5.4,-4),c(it);let Q=i.robot(P[2],0,0,-2,2.1);Q.mood("joy");let et=l(Q.h,0,.66,0);e(et,.03,.03,.5,"#2f9a57");let K=l(et,0,.62,0);for(let nt=0;nt<7;nt++)n(K,.13,"#ff7a55",Be(nt*.9)*.2,bt(nt*.9)*.2,0);n(K,.13,"#ffd23f",0,0,.06);let X=l(Q.g,.75,1.75,.2);e(X,.12,.14,.22,"#17a095");let ft=e(X,.025,.04,.28,"#17a095",-.2,.06,0,8);ft.rotation.z=.9,e(X,.035,.035,.9,"#8fa3b0",.1,-.9,0,8),[-3.2,-2.3,2.3,3.2].forEach((nt,B)=>{let Z=h(P[2],{x:nt,z:-.8,mood:"joy",ry:nt>0?-.4:.4});Z.act=B%2?"cheer":"dance"});let Y=.2,lt=nt=>nt.way=="once"?nt.wk<4?.5:Math.max(.12,.5-(nt.wk-3)*.06):.08+nt.wk/12*.92;return{b:[-5.4,5.4,.2,2.6],start:[-2,1.9],cam:[3.6,9.4],look:2.1,edge:4,follow:.5,bg:"#9fdcf5",hint:"How will you help creativity to grow?",items:[{k:"way",x:-3.9,z:-.8,y:1.75,sz:.4,do:nt=>nt.way=="once"?["Water it a little every week","v","way","week"]:["Try one big day only","v","way","once"]},{k:"grow",x:1.5,z:-.6,y:1.7,sz:.55,w:1,h:1.3,do:nt=>[nt.grow?"Back to the plant":"Show what grew!","r","grow"]},{k:"wk",x:3.9,z:-.8,y:2.35,sz:.4,do:nt=>nt.wk<12?["Two weeks later","s","wk",Math.min(12,nt.wk+2)]:["Back to the start","s","wk",0]}],shot:nt=>nt.grow?nt.way=="once"?[60,2.1,5.6,60,1.6,-1]:nt.wk<8?[90,2.5,6.6,90,1.9,-1.2]:[120,3,8.4,120,2.3,-2]:null,tick:(nt,B,Z)=>{Y=ne(Y,lt(nt),Math.min(1,Z*3));let dt=nt.way=="once"&&nt.wk>=4,I=.25+Y*2.6;m.scale.y=I,x.rotation.z=bt(B)*.02+(dt?.16:0),w.forEach((_t,zt)=>{let kt=(zt+1)/12*I;_t.position.y=kt;let qt=zt<Y*13;_t.scale.setScalar(ne(_t.scale.x,qt?1:.001,.15)),_t.rotation.z=(dt?-.7:.3)+bt(B*1.5+zt)*.06}),O.forEach((_t,zt)=>{let kt=!dt&&(Y-.35)*11>zt,qt=zt*2.4;_t.position.set(Be(qt)*.55,I*(.62+zt*.07),bt(qt)*.4+.2),_t.scale.setScalar(ne(_t.scale.x,kt?1.15:.001,.12)),_t.rotation.z=B*.4+zt});let st=nt.way=="once"?1:nt.wk;E.forEach((_t,zt)=>{_t.visible=zt<st,_t.position.y=3.6+bt(B*2+zt)*.06}),S.forEach((_t,zt)=>{_t.g.visible=nt.way=="once"?nt.wk<4||zt==0:zt<1+nt.wk/3.5,_t.mood(dt?"sad":"joy"),_t.act=dt||(zt+(B/3|0))%3?"idle":"cheer"}),g.set("WEEK "+nt.wk),b.rotation.z=nt.way=="week"?-.35+bt(B*3)*.12:0,L.position.y=.6+_e(bt(B*2.4))*.1,P.forEach((_t,zt)=>_t.visible=!!nt.grow&&zt==(nt.way=="once"?0:nt.wk<8?1:2)),P[0].visible&&(j.position.y=2.1+bt(B*.9)*.5),tt.tick(B),J.set(P[1].visible?"It\u2019s... a hat.":""),P[2].visible&&(Q.g.position.y=_e(bt(B*3))*.12,K.rotation.z=B,i.every("d",B,.2)&&i.emit("\u2022","#4fc3f7",120+.95,4.35,-1.3,{vx:-.6,vy:.2,g:2.4,size:.5,life:.9}),i.every("i",B,1.1)&&(i.emit("!","#ffd23f",118+Math.random()*4,2.2,-.4,{size:.6}),i.burst(120,4,-1,12)))}}},k0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,bubble:p,person:h,st:u,world:d}=i;i.room(u,{w:18,d:5,h:4.8,wall:"#ffcfa8",low:"#8f5ad0",trim:"#ffd23f",floor:["#a5683a","#b9764c"],win:[-6.6]}),i.sky(d,["#5fc8f5","#c9efff"],24,9,-8,3),i.tree(u,-7,-7,1.2);let v=[["ai","AI workshop","#7df3ff",-4.6],["code","Coding course","#a5f08a",-1.4],["aid","First aid","#ff9be0",1.8]],x=v.map(([T,L,P,N])=>{let F=a(d,N,0,-1.3);[-.85,.85].forEach(tt=>t(F,.16,2.4,.5,P,tt)),t(F,1.86,.5,.5,P,0,2.4),c(F),f(F,L,1.7,.4,0,2.65,.26,"#10201f",P,256);let j=l(F,-.76,0,0);t(j,1.52,2.36,.08,"#fff8ea",.76);let k=l(j,.76,1.35,.06);return T=="ai"?(t(k,.6,.5,.06,"#7df3ff"),[-.13,.13].forEach(tt=>n(k,.07,"#10201f",tt,.28,.05))):T=="code"?f(k,"</>",.8,.5,0,.2,.03,"#10201f","#a5f08a",128):(t(k,.56,.18,.06,"#e5393f",0,.12),t(k,.18,.56,.06,"#e5393f",0,-.07)),c(j),{k:T,d:j}}),m=h(d,{bun:1,c:"#1fa39a",sk:"#0f6f68",x:4.6,z:-1.9,k:1.2}),w=p(m.g,0,-.04,.5,.18).set("Ms Nok","tag"),O=p(m.g,0,2.3,0,.26),E=[["#7df3ff","AI"],["#a5f08a","</>"],["#e5393f","+"]].map(([T,L],P)=>{let N=l(m.g,0,1.2,0);return e(N,.24,.24,.06,T,0,-.03,0,20).rotation.x=Wt/2,f(N,L,.34,.22,0,0,.05,T,P==2?"#ffffff":"#10201f",128),N}),S=a(d,4.6,0,-1);t(S,2.1,.95,.9,"#7a4c2a"),t(S,2.3,.08,1.1,"#a5683a",0,.95),c(S);let y=i.table(u,4.6,-3.9,3,1,.9);t(u,2.4,1.6,.1,"#17544f",4.6,2.3,-4.9);let g=f(d,"",2.3,1.5,4.6,3.1,-4.8,"#17544f","#ffd23f"),b=i.robot(d,7,0,-1.6,1.15),U=p(b.g,0,2.15,0,.24),C=l(b.b,.18,.2,.24);return t(C,.26,.12,.03,"#fff0c9"),t(C,.1,.03,.04,"#e5393f",0,.045),t(C,.03,.1,.04,"#e5393f",0,.01),{b:[-6.8,7.4,.2,2.6],start:[2.4,1.9],cam:[3.6,9.6],look:1.9,edge:4.1,follow:.6,hint:"Which course does Ms Nok need?",items:[...v.map(([T,L,P,N])=>({k:T,x:N,z:-1.3,y:3.35,sz:.3,w:1.8,h:3,do:F=>[F[T]?"Leave the "+({aid:"first-aid course",code:"coding course"}[T]||L):"Send her to the "+({aid:"first-aid course",code:"coding course"}[T]||L),"t",T]})),{k:"sos",x:7,z:-1.6,y:3.05,sz:.3,do:T=>[T.sos?"Back to the courses":"Oh no, the robot!","r","sos"]}],shot:T=>T.sos?[5.4,2.9,6.6,5.4,1.6,-1.6,1]:null,tick:(T,L,P)=>{let N=T.ai+T.code+T.aid;x.forEach(tt=>tt.d.rotation.y=ne(tt.d.rotation.y,T[tt.k]?-1.9:0,Math.min(1,P*5))),E.forEach((tt,V)=>{tt.visible=[T.ai,T.code,T.aid][V];let J=L*1.3+V*2.1;tt.position.set(Be(J)*.85,1.5+bt(L*2+V)*.1,bt(J)*.6)});let F=T.sos&&!N,j=T.sos&&N&&N<3,k=T.sos&&N==3;m.y0=ne(m.y0,F?-.95:0,.12),m.g.position.x=ne(m.g.position.x,k?6:4.6,.08),m.g.position.z=ne(m.g.position.z,k?-.9:-1.9,.08),S.position.x=ne(S.position.x,k?3.4:4.6,.08),m.mood(F?"wow":j?"sad":N==3?"joy":"ok"),m.act=F?"shiver":k?"cheer":N==3?"wave":"idle",O.set(F?"HELP!":j?"I can fix some of this...":"",F?"hot":"say"),b.mood(F?"mad":k?"joy":j?"mad":"ok"),b.g.position.x=F?6.6+bt(L*3.3)*1.6:7.2,b.g.rotation.y=F?bt(L*7)*.8:0,b.g.rotation.z=F?bt(L*17)*.12:j?.16:0,b.g.position.y=F?_e(bt(L*9))*.25:k?_e(bt(L*4))*.12:0,b.arms[0].rotation.z=F?-2+bt(L*20)*.6:k?-2.4:-.3,b.arms[1].rotation.z=F?2+bt(L*18)*.6:k?2.4:.3,C.visible=k,U.set(F?"BZZZT!":k?"Thank you!":j?"Bzz... knee...":"",F?"hot":"cyan"),F&&i.every("p",L,.12)&&i.emit("\u25A4","#fffdf2",2+Math.random()*7,3.2+Math.random(),-1.5+Math.random()*2,{vx:Math.random()*3-1.5,vy:.6,g:1.6,size:.55,life:2}),k&&i.every("h",L,.4)&&i.emit("\u2665","#ff5a7a",7+Math.random()-.5,2.3,-1,{size:.45}),g.set(k?`knee: fixed
code: fixed`:j?(T.code||T.ai?"code: fixed":"code: ???")+`
`+(T.aid?"knee: fixed":"knee: ???"):"skills: "+N+" of 3")}}},G0=i=>{let{box:t,cyl:e,ball:n,egg:s,cone:r,tor:o,grp:a,joint:l,bake:c,sign:f,pic:p,bubble:h,person:u,st:d,world:v}=i;for(let mt=0;mt<20;mt++)for(let Mt=0;Mt<4;Mt++)t(d,1,.1,1,(mt+Mt)%2?"#5a2f3f":"#663648",-9.5+mt,-.1,.1+Mt);t(d,13,1,4.6,"#a5683a",0,0,-2.9),t(d,13.1,.12,.1,"#ffd23f",0,.9,-.58),t(d,20,6.4,.2,"#0f5f5a",0,0,-5.3);for(let mt=0;mt<7;mt++)[-1,1].forEach(Mt=>e(d,.34,.4,6,mt%2?"#a5203c":"#c12a48",Mt*(6.1+mt*.55),0,-2.2-mt%2*.25,12));for(let mt=0;mt<13;mt++)s(d,.62,.5,.3,mt%2?"#a5203c":"#c12a48",-6+mt,6,-1.9);t(d,20,.5,.6,"#7a4c2a",0,6.1,-2.1),t(d,5.3,3.3,.12,"#10201f",.6,1.7,-5.1);let x="",m=p(v,5,3,.6,3.35,-5,()=>{},640),w=(mt,Mt)=>{let ie=mt.talk?mt.tk:"",ee=[mt.back,ie,ie=="back"?Mt*8|0:0].join();ee!=x&&(x=ee,m.redraw((Ht,z,Jt)=>{if(Ht.textAlign="center",ie=="back"){Ht.fillStyle="#ffeebb",Ht.fillRect(0,0,z,Jt);let At=bt(Mt*5)*10;Ht.fillStyle="#3a3040",Ht.beginPath(),Ht.ellipse(z/2,Jt*.68,95,80,0,0,7),Ht.ellipse(z/2-42,Jt*.33,22,85,-.25+At*.01,0,7),Ht.fill(),Ht.beginPath(),Ht.ellipse(z/2+42,Jt*.33,22,85,.25-At*.01,0,7),Ht.fill(),Ht.fillStyle="#ffeebb",Ht.beginPath(),Ht.arc(z/2-30,Jt*.62,9,0,7),Ht.arc(z/2+30,Jt*.62,9,0,7),Ht.fill()}else mt.back?(Ht.fillStyle="#1f7a94",Ht.fillRect(0,0,z,Jt),Ht.fillStyle="#ffd23f",Ht.font=`800 50px ${i.FONT}`,Ht.fillText("Schools of tomorrow",z/2,Jt*.24),[["#ff7a55",.5],["#a5f08a",.75],["#7df3ff",.95]].forEach(([At,jt],Tt)=>{Ht.fillStyle=At,Ht.fillRect(z*(.24+Tt*.2),Jt*.88-jt*Jt*.5,z*.13,jt*Jt*.5)})):(Ht.fillStyle="#050a0c",Ht.fillRect(0,0,z,Jt),Ht.fillStyle="#ff6a5a",Ht.font=`800 58px ${i.FONT}`,Ht.fillText("NO SLIDES",z/2,Jt/2),Ht.fillStyle="#7a8a8c",Ht.font=`700 28px ${i.FONT}`,Ht.fillText("laptop crashed",z/2,Jt*.68))}))},O=u(v,{x:-1.1,y:1,z:-2.2,k:1.2}),E=h(O.g,0,2.2,0,.24),S=h(O.g,0,0,.55,.17).set("Ploy","tag"),y=l(O.g,.42,1.35,.12);e(y,.025,.025,1.1,"#fff8ea",0,-.35),r(y,.95,.5,"#ff6a45",0,.55,0,12);let g=l(O.g,-.38,.55,.15);r(g,.12,.9,"#ff6a45",0,-.1).rotation.x=Wt,e(g,.02,.02,.3,"#7a4c2a",0,.75);let b=a(d,-.3,1,-1.7);e(b,.03,.03,1.3,"#d9e2e4"),e(b,.25,.25,.05,"#34405e"),n(b,.1,"#10201f",0,1.35);let U=u(v,{x:2.6,y:1,z:-2,k:1.15}),C=h(U.g,0,2.3,0,.24),T=l(U.h,0,-.05,0);t(T,.95,.8,.7,"#8fa3b0",0,-.32),t(T,.72,.42,.04,"#10201f",0,-.15,.36),[-.17,.17].forEach(mt=>n(T,.08,"#7df3ff",mt,.06,.38,1)),e(T,.03,.03,.25,"#10201f",0,.48),n(T,.08,"#ff6a45",0,.75,0,1);let L=i.robot(v,1.6,1,-1.5,.95),P=h(L.g,0,2.15,0,.24);L.mood("joy");let N=i.pic(v,3.4,5,-1.1,3.4,-1.9,(mt,Mt,ie)=>{let ee=mt.createLinearGradient(0,0,0,ie);ee.addColorStop(0,"rgba(255,245,200,.55)"),ee.addColorStop(1,"rgba(255,245,200,.05)"),mt.fillStyle=ee,mt.beginPath(),mt.moveTo(Mt*.42,0),mt.lineTo(Mt*.58,0),mt.lineTo(Mt,ie),mt.lineTo(0,ie),mt.fill()},128,{transparent:!0,depthWrite:!1}),F=[...Array(11)].map((mt,Mt)=>{let ie=l(v,-7.5+Mt*1.5,-.95+on(Mt)*.15,3.7);return ie.add(i.shared("aud"+Mt%2,ee=>{n(ee,.42,"#2b1a1e",0,1.3),s(ee,.45,.6,.35,Mt%2?"#4a3a5a":"#54406a",0,.5);let Ht=r(ee,.13,.22,"#ffffff",.2,1.66,0,8);Ht.rotation.z=-.9})),ie}),j={back:-6.6,late:-4.4,umb:4.2,reh:6.4},k={};Object.entries(j).forEach(([mt,Mt])=>{let ie=i.post(v,Mt,.1,mt=="reh"?"#8f5ad0":"#0f7f78",.55);c(ie),k[mt]=l(ie,0,.65,0)}),t(k.back,.5,.18,.24,"#2c8fd8"),t(k.back,.2,.12,.16,"#d9e2e4",.33,.03);let tt=e(k.late,.3,.3,.1,"#fff8ea",0,.2,0,20);tt.rotation.x=Wt/2;let V=l(k.late,0,.25,.07);t(V,.03,.2,.02,"#10201f");let J=l(k.late,0,.25,.07);t(J,.03,.14,.02,"#d9431c"),r(k.umb,.48,.28,"#ff6a45",0,.32,0,12),e(k.umb,.02,.02,.4,"#7a4c2a",0,-.02),t(k.reh,.5,.34,.06,"#ffd23f",0,.1);let it=r(k.reh,.08,.16,"#ffd23f",-.1,-.04,0,4);it.rotation.x=Wt;let Q=a(v,-1.6,0,.1);e(Q,.3,.38,.5,"#d9431c"),c(Q);let et=l(Q,0,.55,0);e(et,.05,.07,.3,"#10201f"),n(et,.13,"#8fa3b0",0,.38);let K=a(v,1.6,0,.1);e(K,.3,.38,.5,"#5b2fa8"),c(K);let X=f(K,"<<",.6,.4,0,.85,0,"#10201f","#ffd23f",128),ft=a(v,60,0,0),Y=a(ft);i.room(Y,{w:13,d:4,h:4.6,wall:"#4a4a8c",low:"#34346e",trim:"#6a6ab8",floor:["#3a3060","#443a6c"],win:[2.6],ww:1.2}),i.sky(ft,["#0a1238","#27346f"],16,8,-6,3),n(ft,.6,"#fff6cf",2.3,3,-5.6,1),t(Y,3,.5,1.9,"#8f6ad0",4,.3,-1.7),t(Y,3.1,.3,2,"#7a4c2a",4,0,-1.7),t(Y,.14,1.5,2,"#7a4c2a",5.6,0,-1.7),t(Y,.7,.2,1.1,"#fff8ea",5,.8,-1.7),i.table(Y,-2.4,-1.9,2.6,1.1,.95),t(Y,1.3,.05,.8,"#34405e",-2.7,.95,-1.8);let lt=t(Y,1.3,.9,.06,"#10201f",-2.7,1,-2.2);c(Y);let nt=f(ft,"",1.2,.8,-2.7,1.46,-2.15,"#10201f","#a5f08a",256),B=f(ft,"2:00 am",2,.7,-2.6,3.6,-3.9,"#10201f","#ff8262",256),Z=f(ft,"",2.9,1.3,-5.1,2.4,-3.88,"#fffdf2","#10201f",384),dt=u(ft,{x:-1,z:-1.2,ry:-.2,k:1.1}),I=i.phone();I.position.set(0,1.05,.44),I.rotation.x=-.4,dt.g.add(I);let st=u(ft,{x:.5,z:-.8,ry:-.5,k:1.1}),_t=h(dt.g,0,2.1,0,.22),zt=l(ft,2.2,0,-.2);t(zt,.6,.6,.35,"#ff6a45");let kt=l(ft,2.75,0,-.2);r(kt,.13,1,"#0f7f78",0,.1).rotation.x=Wt,e(kt,.02,.02,.4,"#7a4c2a",0,1);let qt=h(kt,0,1.7,0,.2).set("umbrella","sun");return{b:[-7.6,7.6,.75,2.3],start:[0,1.8],cam:[3.5,9.3],look:2.3,lz:-2,edge:4.2,follow:.45,bg:"#241226",fog:[30,70],hint:"Change her Thursday, and watch her Friday.",items:[{k:"back",x:j.back,z:.1,y:1.6,sz:.9,do:mt=>[mt.back?"She didn\u2019t back up her slides":"She backed up her slides","t","back"]},{k:"late",x:j.late,z:.1,y:1.85,sz:.9,do:mt=>[mt.late?"She went to bed early":"She stayed up until two","t","late"]},{k:"talk",x:-1.6,z:.1,y:1.55,sz:.9,w:1,do:mt=>[mt.talk?"Stop the talk":"Start her talk!","r","talk"]},{k:"rew",x:1.6,z:.1,y:1.6,sz:.9,w:1,do:mt=>[mt.rew?"Back to Friday morning":"Rewind to Thursday night","r","rew"]},{k:"umb",x:j.umb,z:.1,y:1.75,sz:.9,do:mt=>[mt.umb?"She left the umbrella at home":"She took an umbrella","t","umb"]},{k:"reh",x:j.reh,z:.1,y:1.65,sz:.9,do:mt=>[mt.reh?"She didn\u2019t rehearse":"She rehearsed with Mint","t","reh"]}],shot:(mt,Mt)=>mt.rew?[60,2.8,7.6,60,1.9,-2]:mt.talk?[mt.tk=="reh"||mt.tk=="ok"?.6:-.2,mt.tk=="umb"?4:3.3,mt.tk=="umb"?7.2:5.4,mt.tk=="reh"||mt.tk=="ok"?.6:-.3,mt.tk=="umb"?3.3:2.6,-2.6]:null,old:mt=>0,tick:(mt,Mt,ie)=>{w(mt,Mt);let ee=mt.talk?mt.tk:"",Ht=!mt.back+mt.late+mt.umb+!mt.reh;O.mood(ee=="late"?"sleep":ee?ee=="reh"?"wow":"joy":mt.late?"sleep":Ht?mt.back?"ok":"sad":"joy"),O.act=ee=="late"?"sleep":ee=="back"||ee=="umb"?"wave":ee=="ok"?"cheer":mt.late?"sleep":mt.umb?"idle":"wave";let z=ee=="umb";if(O.y0=ne(O.y0,z?2.6+bt(Mt*1.6)*.35:1,Math.min(1,ie*1.8)),O.g.position.x=ne(O.g.position.x,z?-.6+bt(Mt*.8)*1.1:-1.1,.06),O.g.rotation.z=z?bt(Mt*1.6)*.15:0,y.visible=z,g.visible=mt.umb&&!z,E.set({back:`This is a rabbit.
I mean, a school.`,umb:"It isn\u2019t even raining!",reh:"Mint?!"}[ee]||""),U.g.visible=ee=="reh"||!ee&&mt.reh,T.visible=ee=="reh",U.mood("joy"),U.act=ee=="reh"?"wave":"idle",C.set(ee=="reh"?"Beep! Wrong day?":"","cyan"),L.g.visible=ee=="ok",L.arms[1].rotation.z=2.4,L.g.position.y=1+_e(bt(Mt*4))*.1,P.set(ee=="ok"?`Can I have
your autograph?`:"","cyan"),ee=="late"&&i.every("z",Mt,.45)&&i.emit("Z","#bff3ff",O.g.position.x+.4,3.2,-1.6,{vx:.5,vy:.8,size:.45+Math.random()*.5,life:2.4}),ee=="ok"&&i.every("f",Mt,.18)&&i.emit("\u273F",["#ff9be0","#ffd23f","#ff7a55"][Math.random()*3|0],-4+Math.random()*7,1,2.6,{vy:4.4,vz:-2,g:4,size:.5,life:2}),F.forEach((Jt,At)=>Jt.position.y=-.95+(ee=="ok"?_e(bt(Mt*6+At))*.35:ee?_e(bt(Mt*2+At))*.06:0)),V.rotation.z=-Mt*2,J.rotation.z=mt.late?-1.05:2.1,Object.entries(k).forEach(([Jt,At])=>At.rotation.y=bt(Mt*1.2)*.4),k.back.position.y=.75+bt(Mt*2)*.05,X.rotation.z=0,i.hemi.intensity=mt.rew?1.7:1.75,i.sun.intensity=mt.rew?1.1:1.9,ft.visible=!!mt.rew,mt.rew){B.set(mt.late?"2:00 am":"10:00 pm","#10201f",mt.late?"#ff8262":"#7df3ff"),nt.set(mt.back?`BACKUP
100%`:`BACKUP
later...`,"#10201f",mt.back?"#a5f08a":"#ff8262"),Z.set(mt.reh?`Mint: Want to rehearse?
Ploy: Yes! Come over.`:`Mint: Want to rehearse?
(no answer)`);let Jt=!mt.late&&!mt.reh;dt.g.position.set(Jt?2.3:-1,Jt?.8:0,Jt?-.9:-1.2),dt.act=mt.reh?"wave":mt.late?"phone":"cheer",dt.mood(mt.reh?"joy":"ok"),I.visible=mt.late&&!mt.reh,_t.set(mt.reh?"Good morning, everyone!":mt.late?"Just one more video...":"Good night!"),st.g.visible=!!mt.reh,st.mood("joy"),st.act="cheer",kt.visible=!!mt.umb}}}};var ql={};Ts(ql,{jib1:()=>H0,jib2:()=>W0,jib3:()=>X0,jib4:()=>q0,jib5:()=>Y0,jib6:()=>Z0});var V0="#ffd23f",di=(i,t,e={})=>{let n=i.person(t,{bow:V0,k:1.15,...e});return n.tag=i.bubble(n.g,0,-.05,.5,.18).set("Jib","sun"),n},va=(i,t,e)=>i.person(t,{bun:1,c:"#7a4ad0",sk:"#5b2fa8",k:1.15,...e}),Xl=(i,t,e)=>i.person(t,{man:1,c:"#f0dcb0",k:1.2,...e}),Tn=(i,t,e)=>n=>[(n[i]==t[0]?"\u2713 ":"")+t[1],"v",i,t[0]],H0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.sky(u,["#3fb4f0","#c9efff"]),i.field(h,{path:"#e2bd80"}),i.school(h,0,-12,1.25),[[-11,-8],[11,-8],[-14,-11],[14,-11]].forEach(([T,L])=>i.tree(h,T,L,1.6)),[[-6,9,-20,1.5],[8,10,-20,2]].forEach(T=>i.cloud(u,...T)),i.bunting(h,-8,8,5.4,-4.6),[-8,8].forEach(T=>e(h,.07,.07,5.4,"#7a4c2a",T,0,-4.6)),c(u,"OPEN DAY",3.4,.75,0,4.75,-4.5,"#ffd23f","#10201f");let d=(T,L,P)=>{for(let N=0;N<6;N++)t(h,.62,.12,1.5,N%2?L:"#fffdf2",T-1.55+N*.62,2.75,-2.9);[-1.75,1.75].forEach(N=>e(h,.05,.05,2.8,"#ffffff",T+N,0,-2.3)),c(u,P,2.9,.5,T,3.2,-2.2,"#10201f",L)};d(-5,"#7df3ff","ROBOT CLUB"),d(0,"#ff7a55","CANTEEN"),d(5,"#a5f08a","MATHS"),i.table(h,0,-2.4,2.4,.8,.9),e(h,.55,.4,.08,"#ffffff",0,.9,-2.4);for(let T=0;T<7;T++)t(h,.2,.16,.2,T%2?"#ffb52e":"#ffc94f",-.35+T*.12,.98+T%2*.1,-2.4+(T%3-1)*.14);t(h,2.6,1.7,.1,"#17544f",5,1,-3.2);let v=c(u,"",2.5,1.6,5,1.85,-3.1,"#17544f","#ffd23f"),x=i.robot(u,-5,0,-2.6,1.35),m=f(x.g,0,2.05,0,.2),w=[4,6.4].map(T=>p(u,{x:T,z:-2,k:.95})),O=f(u,6.2,2.5,-2,.3),E=di(i,u,{x:-5,z:-1.3}),S=f(E.g,0,2.15,0,.24),y=va(i,u,{x:-2.6,z:-1.2,ry:.3}),g=Xl(i,u,{x:1.95,z:-1.2,ry:-.3}),b=o(u,7.9,0,-.5);e(b,.05,.05,1.5,"#7a4c2a"),l(b);let U=a(b,0,1.5,0);s(U,.3,.45,"#ffd23f",0,-.4),n(U,.09,"#ff5a45",0,-.42);let C={robot:-3.8,food:-.95,class:3.4};return{b:[-8,8,.2,2.6],start:[1.5,1.9],cam:[3.8,9.8],look:2.1,edge:4.3,follow:.6,bg:"#9fdcf5",fog:[34,80],hint:"Show Jib round the school.",items:[["robot","To the robot club",-5],["food","To the canteen",0],["class","To a maths lesson",5]].map(([T,L,P])=>({k:T,x:P,z:-1.8,y:4,sz:.4,h:3,w:2.4,do:Tn("see",[T,L])})).concat({k:"go",x:7.9,z:-.5,y:2.1,sz:.7,w:1,do:T=>[T.go?"Go back":"Does she like it?","r","go"]}),shot:T=>T.go?{robot:[-4.6,2.5,5.4,-4.9,1.75,-2],food:[.2,2.3,4.4,-.2,1.6,-2],class:[4.6,2.6,5,4.6,1.7,-2]}[T.see].concat(1):null,tick:(T,L,P)=>{let N=T.go,F=N&&T.see=="robot",j=N&&T.see=="food",k=N&&T.see=="class",tt=F?-5:C[T.see],V=_e(E.g.position.x-tt)>.1;E.g.position.x+=Le(tt-E.g.position.x,-P*4,P*4),E.g.position.z=ne(E.g.position.z,F?-1.75:-1.3,.1),E.act=V?"walk":j?"shiver":N?"cheer":T.see=="food"?"idle":"wave",E.g.rotation.y=V?Math.sign(tt-E.g.position.x)*Wt/2:ne(E.g.rotation.y,.1,.2),E.mood(j?"wow":N?"joy":"ok"),E.red(j),S.set(j?"HOT! HOT! HOT!":k?"27!":"","hot"),j&&i.every("f",L,.09)&&i.emit("\u25CF",["#ff8a2f","#ffd23f","#ff5a45"][Math.random()*3|0],E.g.position.x+.3,1.62,-.85,{vx:2+Math.random(),vy:.3+Math.random()*.7,size:.35+Math.random()*.4,life:.8}),x.mood(F?"joy":"ok"),x.g.scale.setScalar(ne(x.g.scale.x,F?1.75:1.35,.1)),x.arms.forEach((J,it)=>{J.rotation.x=ne(J.rotation.x,F?-1.25:0,.1),J.rotation.z=(it?1:-1)*(F?-.18:.3+bt(L*3)*.15),J.scale.y=F?1.9:1}),m.position.set(F?.95:0,F?1.75:2.05,F?.4:0),m.set(F?`HUG MODE:
cannot stop!`:"","cyan"),F&&i.every("h",L,.3)&&i.emit("\u2665","#ff5a7a",-5+Math.random()*1.6-.6,2.9,-1.6,{size:.45}),v.set(k?"3, 6, 11, 18, 27":`What comes next?
3, 6, 11, 18, ?`),w.forEach(J=>{J.mood(k?"wow":"ok"),J.act=k?"shiver":"idle"}),O.set(k?"?!":"","sun"),k&&i.every("c",L,.9)&&i.burst(5,3.4,-2.6,10),[y,g].forEach(J=>{J.mood(j?"wow":N?"joy":"ok"),J.act=N&&!j?"wave":"idle"}),U.rotation.z=bt(L*(N?12:2))*(N?.5:.08)}}},W0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,pic:f,bubble:p,person:h,st:u,world:d}=i;i.room(u,{w:18,d:5,h:5.4,wall:"#ffe0b0",low:"#2c3f8c",floor:["#c98a55","#d99a62"],win:[-6.2],ww:1.3}),i.sky(d,["#5fc8f5","#dff7ff"],22,9,-9,3),i.tree(u,-6.5,-8,1.2),i.table(u,-5.4,-2.4,2,.9,.9),["#ff7a55","#1fa39a","#ffd23f"].forEach((V,J)=>i.book(u,-6,.9+J*.13,-2.4,V,.6));let v=c(d,`\u2713 \u2713 \u2713 \u2713
\u2713 \u2713 \u2713 \u2713
\u2713 \u2713 \u2713 \u2713`,1.5,1.1,-3.7,2.6,-4.85,"#fffdf2","#2fae60",256);t(u,2.6,.5,1.1,"#8f5ad0",5.4,.1,-2.6),t(u,2.6,1.1,.3,"#7a4ab8",5.4,.4,-3.1),[-1.25,1.25].forEach(V=>t(u,.28,.8,1.1,"#7a4ab8",5.4+V,.1,-2.6)),t(u,1.5,1,.12,"#10201f",7.6,1,-1.6);let x=c(d,`episode
12 of 90`,1.35,.85,7.6,1.5,-1.52,"#2c8fd8","#ffffff",256);i.table(u,1.5,-2.2,2,.9,.9);let m=o(u,2.2,.9,-2.3);e(m,.03,.03,.7,"#34405e"),s(m,.3,.3,"#ffd23f",0,.6);let w=c(d,"",1.7,.6,1.5,4.4,-4.85,"#10201f","#ff8262",256),O=o(u,1,.9,-2.1);for(let V=0;V<3;V++)e(O,.11,.09,.2,["#ff7a55","#7df3ff","#fffdf2"][V],V*.26-.3,0,.1,12);let E=c(d,"",3.1,3.9,-1.3,2.9,-4.8,"#fffdf2","#10201f",420),S="",y=["Ann","Bam","Ing","Kaew","Lek","Mai","Tan"],g=V=>{let J=V.go+V.stu;J!=S&&(S=J,E.redraw((it,Q,et)=>{if(it.fillStyle="#fffdf2",it.fillRect(0,0,Q,et),it.fillStyle="#2c3f8c",it.fillRect(0,0,Q,et*.14),it.textAlign="center",it.fillStyle="#fff",it.font=`800 36px ${i.FONT}`,it.fillText("NEW STUDENTS",Q/2,et*.095),!V.go||V.stu=="all"){it.fillStyle="#7a6a5a",it.font=`700 34px ${i.FONT}`,it.fillText("results soon",Q/2,et*.55);return}let K=V.stu=="plan"?["JIB",...y]:[...y,"JIB"];it.textAlign="left",K.forEach((X,ft)=>{let Y=et*(.235+ft*.098);X=="JIB"&&(it.fillStyle="#ffd23f",it.fillRect(16,Y-33,Q-32,44)),it.fillStyle="#10201f",it.font=`${X=="JIB"?800:600} 33px ${i.FONT}`,it.fillText(`${ft+1}.  ${X}`,44,Y)})}))},b=di(i,d,{x:-5.4,z:-3}),U=p(b.g,0,2.15,0,.24),C=i.bookIn();C.position.set(0,.92,.44),b.g.add(C);let T=va(i,d,{x:1.6,z:-3.6,k:1.1}),L=Xl(i,d,{x:2.9,z:-3.5}),P=p(L.g,0,2.15,0,.24),N=o(d,60,0,0),F=o(N);i.room(F,{w:14,d:4.6,h:4.8,wall:"#4a4a8c",low:"#34346e",trim:"#6a6ab8",floor:["#5a4a78","#665488"]}),[-4.4,-2.7,0,2.7,4.4].forEach((V,J)=>{i.table(F,V,J==2?-.6:-2,1.5,.7,.85)}),l(F),c(N,`EXAM: Question 1
What is your name?`,3.8,1.3,0,3.1,-4.45,"#fffdf2","#10201f"),[-4.4,-2.7,2.7,4.4].forEach(V=>{let J=h(N,{x:V,z:-2.55});J.sit=1,J.act="read"});let j=di(i,N,{x:0,z:-1.2,mood:"sleep"});j.act="sleep",j.tag.set("");let k=i.post(d,3.9,-.6,"#d9431c",.6);l(k);let tt=a(k,0,.68,0);return e(tt,.26,.26,.14,"#ffd23f"),{b:[-7.4,7.4,.2,2.6],start:[-1,1.9],cam:[3.6,9.6],look:2.1,edge:4.1,follow:.65,hint:"Help Jib to get ready for the exam.",items:[["plan","Study a little every day",-5.4],["tv","\u201CI\u2019ll start tomorrow\u201D",5.6],["all","Study all night",1.5]].map(([V,J,it])=>({k:V,x:it,z:-2.2,y:2.7,sz:.4,h:2.2,w:2,do:Tn("stu",[V,J])})).concat({k:"go",x:3.9,z:-.6,y:1.4,sz:.6,w:.9,do:V=>[V.go?"Go back":"Show the result!","r","go"]}),shot:V=>V.go?V.stu=="all"?[60,2.4,4.6,60,1.5,-1.4,1]:[.3,2.9,4.9,.2,2.2,-4,1]:null,tick:(V,J,it)=>{g(V);let Q=V.go&&V.stu!="all";N.visible=!!(V.go&&V.stu=="all");let et=Q?[-3.5,-3.3]:{plan:[-5.4,-3],tv:[5.4,-2.55],all:[1.5,-2.8]}[V.stu];b.g.position.set(et[0],0,et[1]),b.y0=!Q&&V.stu=="tv"?.2:0,b.sit=!Q&&V.stu=="tv",b.g.rotation.y=!Q&&V.stu=="tv"?.4:0,C.visible=!Q&&V.stu!="tv",b.act=Q?"cheer":V.stu=="tv"?"idle":"read",b.mood(Q?"joy":V.stu=="all"?"sad":V.stu=="tv"?"joy":"ok"),U.set(Q?V.stu=="tv"?`Phew! Number
eight of eight!`:"Yes!":V.stu=="tv"?"I\u2019ll start tomorrow.":""),[T,L].forEach(K=>{K.g.visible=!!Q||V.stu!="all",K.mood(Q?"joy":"ok"),K.act=Q?"cheer":"idle"}),P.set(Q&&V.stu=="plan"?`I knew it!
Inevitable!`:""),w.set(V.stu=="all"?"3:00 am":"4:30 pm","#10201f",V.stu=="all"?"#ff8262":"#7df3ff"),i.sun.intensity=V.stu=="all"&&!Q?.7:2,v.visible=V.stu=="plan",Q&&i.every("c",J,.7)&&i.burst(-1.3,4.6,-4,12,1.2),N.visible&&i.every("z",J,.5)&&i.emit("Z","#bff3ff",60.4,1.9,-.7,{vx:.4,vy:.8,size:.4+Math.random()*.4}),tt.scale.y=V.go?.4:1}}},X0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.room(h,{w:18,d:5,h:5,wall:"#bfe8e0",low:"#1fa39a",floor:["#d9a066","#e6b27a"],win:[5.6],ww:1.4}),i.sky(u,["#5fc8f5","#dff7ff"],22,9,-9,3),i.tree(h,5.6,-8,1.3);let d=-2.6;t(h,3,.45,1.7,"#fffdf2",d,.35,-2.2),t(h,3.1,.3,1.8,"#8fa3b0",d,.05,-2.2),t(h,.14,1.6,1.8,"#8fa3b0",d-1.55,0,-2.2),t(h,1.9,.16,1.74,"#ff9be0",d+.55,.78,-2.2);let v=di(i,u,{x:d-.75,z:-2.2,y:.55,ry:.5});v.sit=1;let x=a(u,d+.35,1.02,-1.9),m=e(x,.17,.17,1,"#ffffff",0,-.5,0,14);x.rotation.z=Wt/2,n(x,.19,"#ffffff",0,-.5),i.table(h,.6,-2.9,1.3,.8,.8);let w=a(u,.6,.8,-2.9);t(w,1.5,1,.12,"#10201f"),l(w);let O=c(w,"",1.35,.85,0,.5,.08,"#2c8fd8","#ffffff",256),E=p(u,{x:-5.4,z:-1.9,ry:.7}),S=f(E.g,0,2,0,.22),y=i.bookIn("#2fae60");y.position.set(0,.95,.42),E.g.add(y);let g=i.cat(u,1.9,0,-1.7,1.05),b=f(g.g,0,1.8,0,.22);c(u,"2 weeks in bed",2.6,.5,-2.6,3.6,-4.85,"#fffdf2","#c1272d");let U=o(u,60,0,0),C=o(U);i.room(C,{w:15,d:4.4,h:5,wall:"#a8e6dc",low:"#0f7f78",floor:["#c98a55","#d99a62"]}),l(C);let T=c(U,"",5,1.8,-.6,3.4,-4.2,"#17544f","#ffd23f");[-4.6,-3.4].forEach(it=>{let Q=p(U,{x:it,z:-1.6});Q.act="read";let et=i.bookIn();et.position.set(0,.86,.45),Q.g.add(et)});let L=di(i,U,{x:-.8,z:-.9}),P=a(L.g,.11,.05,.05);e(P,.13,.14,.4,"#ffffff");let N=a(L.g,.5,0,.1);e(N,.03,.03,1,"#7a4c2a"),t(N,.3,.05,.08,"#7a4c2a",0,1);let F=[...Array(15)].map((it,Q)=>{let et=a(U,1.7+bt(Q*2.3)*.09,Q*.24,-1.3);return i.box(et,1.15,.22,.8,["#ff7a55","#1fa39a","#ffd23f","#2c3f8c","#2fae60"][Q%5]),i.box(et,1.1,.15,.04,"#fffdf2",0,.035,.4),l(et),et}),j=c(U,"",2,.4,1.7,.25,-.6,"#8c2a2a","#ffffff",384),k=i.cat(U,3.7,0,-1,1.2),tt=a(k.g,.1,1.75,.1);{let it=i.shared("star",Q=>{for(let et=0;et<5;et++){let K=s(Q,.13,.36,"#ffd23f",0,0,0,4,1);K.position.set(Be(et*1.257+Wt/2)*.18,bt(et*1.257+Wt/2)*.18,0),K.rotation.z=et*1.257,K.scale.z=.4}n(Q,.17,"#ffd23f",0,0,0,1).scale.z=.07});tt.add(it)}let V=i.post(u,4.2,-.6,"#ff7a55",.6);l(V);let J=c(V,"SCHOOL >",.95,.32,0,.95,0,"#ffd23f","#10201f",256);return{b:[-6.8,6.6,.2,2.6],start:[1.6,1.9],cam:[3.5,9.4],look:1.8,edge:4,follow:.6,hint:"Jib has two weeks in bed. What does she do?",items:[{k:"notes",x:-5.4,z:-1.9,y:2.75,sz:.3,do:Tn("hos",["notes","Read Ploy\u2019s notes"])},{k:"tv",x:.6,z:-2.9,y:2.2,sz:.3,do:Tn("hos",["tv","Watch a series"])},{k:"cat",x:1.9,z:-1.7,y:2.1,sz:.3,sx:2.1,w:1,do:Tn("hos",["cat","Teach the cat to sit"])},{k:"go",x:4.2,z:-.6,y:1.75,sz:.6,do:it=>[it.go?"Go back":"Back to school!","r","go"]}],shot:it=>it.go?[60,3,8,60,2.1,-1.6]:null,tick:(it,Q,et)=>{let K=it.go,X=it.hos;if(U.visible=!!K,v.act=X=="notes"?"read":X=="cat"?"point":"idle",v.mood(X=="tv"?"joy":"ok"),O.set(X=="tv"?`episode
${1+(Q*2|0)%90} of 90`:"off",X=="tv"?"#2c8fd8":"#1c2428",X=="tv"?"#ffffff":"#5a6a6c"),E.act=X=="notes"?"carry":"idle",E.mood(X=="notes"?"joy":"ok"),y.visible=X=="notes",S.set(X=="notes"&&!K?"Here are my notes!":""),g.tick(Q),g.g.position.y=(X=="cat",0),g.g.rotation.z=(X=="cat",0),g.sleep(X!="cat"),b.set(X=="cat"&&!K?"Sit! Good!":"","sun"),K){let ft=X=="tv"?15:X=="cat"?6:3;F.forEach((Y,lt)=>{Y.visible=lt<ft,Y.rotation.y=bt(lt*1.7)*.2+bt(Q*1.5)*lt*.004}),T.set(X=="tv"?`Today: page 90
Jib: page 2`:X=="cat"?`Today: page 90
Jib\u2019s science: page 30`:`Today: page 90
Jib\u2019s maths: page 60`),j.set(X=="tv"?"to read: everything":X=="cat"?"to read: science":"to read: maths"),L.mood(X=="notes"?"ok":"sad"),L.act="idle",k.g.visible=X=="cat",k.tick(Q),tt.rotation.y=Q*2,tt.position.y=1.75+bt(Q*3)*.08,X=="cat"&&i.every("s",Q,1)&&i.burst(63.7,2.6,-1,8,.7)}}}},q0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.sky(u,["#4a5ac8","#c9a5e8","#ffd9b8"]),i.field(h,{path:"#cdb9a0"}),i.school(h,10,-13,1),[[-10,-8],[12,-7],[4,-10],[-14,-11]].forEach(([Q,et],K)=>i.tree(h,Q,et,1.5)),t(h,2.9,3.3,.7,"#a9b2ba",-4.8,0,-2.4);let d=e(h,1.45,1.45,.7,"#a9b2ba",-4.8,2.95,-2.4,30);d.rotation.x=Wt/2,t(h,3.4,.4,1.1,"#8a949c",-4.8,0,-2.4);let v=c(u,"MATHS",1.7,.42,-4.8,3.5,-2.03,"#a9b2ba","#5a646c",256),x=c(u,"1.0",2.1,1.3,-4.8,2.2,-2.03,"#a9b2ba","#3a444c",256),m=a(u,-3.6,1.7,-1.35);e(m,.05,.05,.8,"#7a4c2a",0,-.4),t(m,.5,.26,.26,"#5a646c",0,.36);let w=p(u,{bun:1,c:"#7a4ad0",sk:"#5b2fa8",x:-7.3,z:-1.8,ry:.6,k:1.15,mood:"cross"}),O=f(w.g,0,2.2,0,.24);e(h,.75,.55,.8,"#c9633a",0,0,-2.2,18),e(h,.8,.8,.14,"#a84f2c",0,.76,-2.2,18),e(h,.68,.68,.04,"#5b3420",0,.88,-2.2,18);let E=a(u,0,.9,-2.2),S=a(E,0,0,0);e(S,.07,.09,1,"#2f9a57");let y=a(E,0,1,0);for(let Q=0;Q<10;Q++){let et=n(y,.3,"#ff7a55",Be(Q*.628)*.72,bt(Q*.628)*.72,0);et.scale.z=.12}e(y,.6,.6,.14,"#ffd23f",0,-.07,0,22).rotation.x=Wt/2,l(y);let g=c(y,"1.0",.95,.6,0,0,.1,"#fffdf2","#d9211c",256),b=a(u,0,1.1,-2),U=c(b,"1.0",.6,.45,0,.1,0,"#fffdf2","#d9211c",128);b.rotation.z=.3;let C=[1.8,2.7].map(Q=>p(u,{x:Q,z:-2,ry:-.6})),T=f(C[0].g,.4,2,0,.24),L=va(i,u,{x:6.1,z:-1.8,ry:-.4}),P=f(L.g,0,2.2,0,.24),N=a(u,4.2,2.2,-2.9),F=c(N,"",2.5,3.2,0,.3,0,"#fffdf2","#d9211c",420),j="",k=a(u,5.6,1.9,-2.5);e(k,.07,.07,.9,"#ffd23f");let tt=s(k,.07,.2,"#10201f",0,-.2);tt.rotation.x=Wt,k.rotation.z=-.6;let V=di(i,u,{x:-3.2,z:-1.1}),J=f(V.g,0,2.15,0,.24),it=i.post(u,7.6,-.5,"#d9431c",.6);return l(it),c(it,"NEXT",.8,.34,0,.95,0,"#ffd23f","#10201f",128),{b:[-7,7.8,.2,2.6],start:[1.4,1.9],cam:[3.7,9.6],look:2.1,edge:4.2,follow:.6,bg:"#b9a5e0",fog:[30,80],hint:"Jib gets 1.0. What should she do?",items:[{k:"stone",x:-4.8,z:-2.2,y:4.85,sz:.3,w:2.6,h:4,do:Tn("say",["stone","Give up"])},{k:"hide",x:0,z:-2.2,y:2.3,sz:.3,do:Tn("say",["hide","Hide the test"])},{k:"mum",x:5.4,z:-2,y:3.6,sz:.3,sx:5,h:3.4,w:2.6,do:Tn("say",["mum","Show it to her mum"])},{k:"go",x:7.6,z:-.5,y:1.8,sz:.7,w:1,do:Q=>[Q.go?"Go back":"What happens next?","r","go"]}],shot:Q=>Q.go?{stone:[-5,2.7,5.4,-5,2,-2],hide:[.7,2.6,6.4,.7,2.3,-2],mum:[4.6,2.6,5.4,4.7,2.1,-2.4]}[Q.say].concat(1):null,tick:(Q,et,K)=>{let X=Q.go,ft=X&&Q.say=="stone",Y=X&&Q.say=="hide",lt=X&&Q.say=="mum",nt={stone:-3.2,hide:-1.5,mum:2.5}[Q.say],B=_e(V.g.position.x-nt)>.1;V.g.position.x+=Le(nt-V.g.position.x,-K*4.5,K*4.5),V.act=B?"walk":ft?"point":lt?"cheer":"idle",V.g.rotation.y=B?Math.sign(nt-V.g.position.x)*Wt/2:ft?-2.5:.1,V.mood(lt?"joy":Y?"wow":"sad"),J.set(!X&&Q.say=="stone"?"I\u2019m bad at maths.":!X&&Q.say=="hide"?"Nobody will see it.":""),x.visible=!!ft,m.visible=Q.say=="stone",m.rotation.z=ft?bt(et*9)*.7+.4:.2,ft&&i.every("k",et,.35)&&i.emit("\u25AA","#e6ebef",-4.4+Math.random(),2.1,-1.8,{vx:Math.random()*2-1,vy:1.5,g:6,size:.3,life:.9}),w.g.visible=!!ft,w.act="point",O.set(ft?`Jib! Not on
our wall!`:"");let Z=Y?2.5:.05;S.scale.y=ne(S.scale.y,Z,Math.min(1,K*2.5)),y.position.y=S.scale.y+.5;let dt=ne(y.scale.x,Y?1.1:.001,.07);y.scale.setScalar(dt),y.rotation.z=bt(et*2)*.08,b.visible=Q.say=="hide"&&!X,C.forEach((st,_t)=>{st.g.visible=!!Y,st.act="point",st.mood("joy")}),T.set(Y?"Look at that!":""),L.mood(Q.say=="mum"?"joy":"ok"),L.act=lt?"point":"idle",P.set(Q.say=="mum"&&!X?`Nothing is
set in stone.`:""),N.visible=Q.say=="mum",k.visible=!!lt,k.position.x=5+bt(et*5)*.35;let I=""+lt;I!=j&&(j=I,F.redraw((st,_t,zt)=>{st.fillStyle="#fffdf2",st.fillRect(0,0,_t,zt),st.fillStyle="#10201f",st.textAlign="left",st.font=`700 30px ${i.FONT}`,st.fillText("Maths test",30,60),st.fillText("Name: Jib",30,106),st.textAlign="center",st.fillStyle="#d9211c",st.font=`800 130px ${i.FONT}`,st.fillText("1.0",_t/2,zt*.56),lt&&(st.fillStyle="#2c3f8c",st.font=`800 58px ${i.FONT}`,st.fillText("... so far!",_t/2,zt*.8))}))}}},Y0=i=>{let{box:t,cyl:e,ball:n,cone:s,grp:r,joint:o,bake:a,sign:l,bubble:c,person:f,st:p,world:h}=i;i.room(p,{w:18,d:5.4,h:5,wall:"#a8e6dc",low:"#0f7f78",floor:["#c98a55","#d99a62"],win:[-6.4,6.4],ww:1.2}),i.sky(h,["#5fc8f5","#dff7ff"],22,9,-9,3),[[-6.4,-8],[6.6,-8]].forEach(([L,P])=>i.tree(p,L,P,1.2)),t(p,5.2,2.3,.12,"#7a4c2a",0,2.1,-5.3);let u=l(h,"",5,2.1,0,3.25,-5.2,"#17544f","#ffd23f"),d=f(h,{man:1,x:-4.2,z:-3.4,ry:.3,k:1.2}),v=c(d.g,0,-.05,.5,.18).set("T.Chris","tag"),x=c(d.g,0,2.15,0,.24),m=o(h,-4.2,0,-3.5);t(m,.8,.1,.7,"#a5683a",0,.42),t(m,.8,.9,.1,"#a5683a",0,.5,-.32),[-.33,.33].forEach(L=>[-.28,.28].forEach(P=>t(m,.07,.42,.07,"#7a4c2a",L,0,P))),a(m);let O=[[-1.6,-2.6],[1.6,-2.6],[3.2,-2.6],[-1.6,-1.2],[1.6,-1.2],[3.2,-1.2],[4.8,-2.6]].map(([L,P])=>{i.table(p,L,P+.55,1.2,.5,.72);let N=f(h,{x:L,z:P,k:.95});return N.sit=1,N.y0=.1,N});i.table(p,0,-1.35,1.2,.5,.72);let E=di(i,h,{x:0,z:-1.95,y:.1}),S=c(E.g,0,2.6,0,.3),y=i.post(h,3.4,.05,"#2fae60",.5),g=i.post(h,-3.4,.05,"#8fa3b0",.5),b=i.post(h,6.4,-.4,"#d9431c",.6);[y,g,b].forEach(a);let U=l(y,"?+",.8,.6,0,.95,0,"#a5f08a","#10201f",128);l(g,"?-",.8,.6,0,.95,0,"#d9e2e4","#10201f",128),l(b,"TEST",.85,.36,0,1,0,"#ffd23f","#10201f",128);let C=o(h,0,.02,.55),T=[...Array(10)].map((L,P)=>n(C,.12,"#ffd23f",-1.8+P*.4,.08,0,1));return{b:[-6.8,6.8,.75,2.6],start:[1.3,2],cam:[3.7,9.6],look:2,edge:4.1,follow:.6,hint:"Give Jib some questions to ask.",items:[{k:"dn",x:-3.4,z:.05,y:1.65,sz:.95,do:L=>["Ask fewer questions","s","ask",Math.max(0,L.ask-3)]},{k:"up",x:3.4,z:.05,y:1.65,sz:.95,do:L=>["Ask more questions","s","ask",Math.min(10,L.ask+3)]},{k:"go",x:6.4,z:-.4,y:1.75,sz:.8,do:L=>[L.go?"Go back":"Give her another test!","r","go"]}],hide:(L,P)=>L=="dn"&&P.ask<1||L=="up"&&P.ask>9,shot:L=>L.go?[-.3,3.1,6.6,-.4,2.2,-3.4,1]:null,tick:(L,P,N)=>{let F=L.ask,j=L.go;u.set(j?F<1?"1.0":F<5?"2.5":"3.5":"Questions: "+F,"#17544f",j&&F<1?"#ff8a7a":"#ffd23f"),T.forEach((tt,V)=>{tt.visible=V<F,tt.position.y=.1+_e(bt(P*4-V*.4))*.12}),E.act=j?F<1?"idle":"cheer":F<1?"sleep":F<5?P%3<1.5?"hands":"idle":"hands",E.mood(F<1?"sad":j||F>4?"joy":"ok"),E.sit=!j,O.forEach((tt,V)=>{let J=V<F*.75;tt.act=J&&(P*.7+V*.37)%2<1.1?"hands":"read",tt.mood(J?"joy":"ok")}),F>0&&i.every("q",P,1.6/(F+1))&&i.emit("?",["#ffd23f","#ff7a55","#7df3ff","#ff9be0"][Math.random()*4|0],(Math.random()-.5)*(1+F*.8),2.2,-1.6,{vx:Math.random()-.5,vy:1,size:.4+Math.random()*.3});let k=F>8;m.visible=F>4,d.sit=j&&k||k&&!j,d.y0=(d.sit,0),d.mood(k?"wow":F>0?"joy":"ok"),d.act=k?"shiver":F>4?"wave":"idle",x.set(k?"One more? OK...":F<1?"Any questions?":""),S.set(F>0&&!j?"?":"","sun"),j&&F>4&&i.every("c",P,.8)&&i.burst(0,3.8,-4.6,12)}}},Z0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.sky(u,["#ff8a6a","#ffc48a","#ffe9b8"]),i.field(h,{g1:"#6fae52",g2:"#66a44c",path:"#e8c08a"}),i.school(h,0,-11,1.35,1),[[-11,-8],[11,-8],[-15,-11],[15,-11]].forEach(([T,L])=>i.tree(h,T,L,1.7,"#5a9a48")),i.bunting(h,-8,8,5.6,-5),[-8,8].forEach(T=>e(h,.07,.07,5.6,"#7a4c2a",T,0,-5)),c(u,"GRADE FOR THE YEAR: 4.0",5.4,.75,0,4.9,-4.9,"#ffd23f","#1f8f55",640),e(h,2.1,2.2,.5,"#b9c4ca",0,0,-2.6,32);let d=a(u,0,0,-2.6);e(d,1.85,1.85,.06,"#3ab8f0",0,.48,0,30,1);let v=a(u,0,.4,-2.9);e(v,.16,.24,1.2,"#b9c4ca"),e(v,.55,.3,.18,"#b9c4ca",0,1.2);let x=i.robot(u,-5.4,0,-2.2,1.35),m=f(x.g,0,2.05,0,.22);x.mood("joy");let w=va(i,u,{x:4.6,z:-2.2,ry:-.3}),O=Xl(i,u,{x:6,z:-2.2,ry:-.3}),E=[-2.4,2.6].map(T=>p(u,{x:T,z:-3.6,mood:"joy"})),S=di(i,u,{x:-1.4,z:-.9}),y=a(u,1,2,-1.8),g=c(y,"4.0",1,.75,0,0,0,"#fffdf2","#1f8f55",256),b=i.post(u,7.7,-.3,"#d9431c",.6);l(b),c(b,"PARTY!",.9,.34,0,.98,0,"#ffd23f","#10201f",192);let U=a(u,3.4,.02,-1.3),C=e(U,1.9,1.9,.02,"#7fd4f5",0,0,0,28,1);return{b:[-7.4,8,.2,2.6],start:[2,1.9],cam:[3.7,9.6],look:2.1,edge:4.2,follow:.6,bg:"#ffc48a",fog:[34,80],hint:"Jib has a 4.0! How will she celebrate?",items:[{k:"robot",x:-5.4,z:-2,y:3.2,sz:.3,h:3,do:Tn("how",["robot","Dance with the robot"])},{k:"jump",x:0,z:-2.4,y:2.7,sz:.3,w:3,h:1.6,do:Tn("how",["jump","Jump in the fountain"])},{k:"mum",x:5.3,z:-2,y:3.1,sz:.3,w:2.4,h:2.8,do:Tn("how",["mum","Thank her mum and dad"])},{k:"go",x:7.7,z:-.3,y:1.8,sz:.7,w:1,do:T=>[T.go?"Go back":"Celebrate!","r","go"]}],shot:T=>T.go?{jump:[.2,2.9,5,.1,1.6,-2.4],robot:[-4.6,2.6,5,-4.6,1.6,-2],mum:[4.2,2.5,5.2,4.2,1.6,-2]}[T.how].concat(1):null,tick:(T,L,P)=>{let N=T.go,F=T.how,j=N&&F=="jump",k=N&&F=="robot",tt=N&&F=="mum",V=j?[0,-2.1]:k?[-3.6,-1.9]:tt?[3.4,-1.7]:{jump:[-2.6,-.8],robot:[-3.6,-1.2],mum:[3.2,-1.2]}[F];if(S.g.position.x=ne(S.g.position.x,V[0],Math.min(1,P*4)),S.g.position.z=ne(S.g.position.z,V[1],Math.min(1,P*4)),S.y0=ne(S.y0,j?.35:0,.2),S.act=j||tt?"cheer":k?"dance":"wave",S.mood(tt?"tears":"joy"),y.visible=!tt,y.position.set(S.g.position.x+.85,2.05+bt(L*3)*.08,S.g.position.z+.1),y.rotation.z=.25+bt(L*2)*.1,i.every("w",L,j?.05:.16)){let J=Math.random()*6.3;i.emit("\u2022","#bff0ff",Be(J)*.3,j?1.2:2,-2.7+bt(J)*.2,{vx:Be(J)*(j?2.4:1),vz:bt(J)*(j?2:.8),vy:j?3.4:1.4,g:6,size:j?.6:.4,life:.9})}x.g.position.y=k?_e(bt(L*1.2))*.06:0,x.h.rotation.z=k?bt(L*1.2)*.12:0,x.arms.forEach((J,it)=>J.rotation.z=(it?1:-1)*(k?1+bt(L*1.1+it)*.7:.3)),m.set(k?"loading step 2...":"","tag"),k&&i.every("n",L,.4)&&i.emit("\u266A","#8f3aa0",-4.6+Math.random()*2-1,2.4,-1.4,{size:.45}),[w,O,...E].forEach((J,it)=>{J.mood(tt?"tears":"joy"),J.act=tt?it<2?"cheer":"wave":N?"cheer":"idle"}),tt&&i.every("t",L,.14)&&i.emit("\u2022","#6fd6ff",[3.4,4.6,6][Math.random()*3|0]+Math.random()*.3-.15,1.75,-1.2,{vx:Math.random()-.5,vy:.5,g:5,size:.35,life:.8}),U.visible=!!tt,U.scale.setScalar(tt?1+bt(L*2)*.02:1),N&&i.every("c",L,.9)&&i.burst(S.g.position.x,3.6,-2,12,1.2),tt&&i.every("h",L,.6)&&i.emit("\u2665","#ff5a7a",4.4+Math.random()*1.6-.8,2.6,-1.4,{size:.45})}}};var Yl={};Ts(Yl,{behind:()=>K0,bridge:()=>eg,cafe:()=>ng,engage:()=>J0,prospect:()=>$0,stone:()=>Q0,tide:()=>j0,wall:()=>tg});var Ne=(i,t,e,n,s,r="#ffd23f")=>{let o=i.post(i.world,t,e,n,.55);return i.bake(o),i.sign(o,s,.92,.4,0,.92,0,r,"#10201f",192)},J0=i=>{let{box:t,cyl:e,ball:n,cone:s,grp:r,joint:o,bake:a,sign:l,bubble:c,person:f,st:p,world:h}=i;i.room(p,{w:18,d:6,h:5,wall:"#d6e8f0",low:"#2c5f8c",floor:["#8fa3b0","#9db0bc"],win:[-6.4,6.4],ww:1.2}),i.sky(h,["#5fc8f5","#dff7ff"],22,9,-10,3);let u=l(h,"",4.6,1.5,0,3.9,-5.9,"#17544f","#ffd23f"),d=[];for(let U=0;U<12;U++){let C=(U%6-2.5)*1.7+(U%6>2?1.1:-1.1),T=-1.7-(U/6|0)*1.8,L=(U/6|0)*.35;t(p,1.5,L+.01,1.5,"#7f93a0",C,0,T),t(p,1.3,.08,.5,"#d9a066",C,L+.68,T+.55),[-.55,.55].forEach(F=>t(p,.07,.68,.4,"#5a6a74",C+F,L,T+.55));let P=f(h,{x:C,y:L+.1,z:T,k:.95});P.sit=1;let N=i.bookIn();N.position.set(0,.84,.45),P.g.add(N),d.push({p:P,b:N,x:C,z:T,y:L,out:0})}i.table(p,0,-2.6,1.9,1.2,.75);let v=o(h,0,.75,-2.6),x=e(v,.16,.75,1.1,"#7a4c2a",0,0,0,16);e(v,.17,.17,.05,"#ff5a45",0,1.08,0,14,1),a(v);let m=o(h,0,.75,-2.6);t(m,1.7,1.05,.1,"#10201f"),a(m);let w=l(m,"",1.55,.9,0,.53,.06,"#2c1030","#ff8a2f",256),O=Ne(i,-6.6,-.2,"#8fa3b0","copy","#d9e2e4"),E=Ne(i,-4.2,-.2,"#2c8fd8","watch","#7df3ff"),S=Ne(i,4.2,-.2,"#2fae60","build","#a5f08a"),y=r(h,6.8,0,-.3);e(y,.05,.05,1.5,"#7a4c2a"),a(y);let g=o(y,0,1.5,0);s(g,.3,.45,"#ffd23f",0,-.4);let b=c(h,0,2.75,-2.2,.3);return{b:[-7.2,7.4,.6,2.6],start:[1.5,2],cam:[3.8,9.8],look:1.9,edge:4.2,follow:.5,hint:"Choose a lesson about volcanoes.",items:[["read","Copy page 40",-6.6],["watch","Watch a video",-4.2],["make","Build a volcano",4.2]].map(([U,C,T])=>({k:U,x:T,z:-.2,y:1.75,sz:.75,do:L=>[(L.les==U?"\u2713 ":"")+C,"v","les",U]})).concat({k:"bell",x:6.8,z:-.3,y:2.1,sz:.75,do:U=>[U.bell?"Start again":"Ring the bell!","r","bell"]}),tick:(U,C,T)=>{let L={read:1,watch:5,make:12}[U.les],P=U.bell,N=U.les=="make"?12:U.les=="watch"?5:0;d.forEach((F,j)=>{let k=j*5%12<L,tt=P&&j*5%12>=N;F.out=Le(F.out+(tt?T*.8:-T*3),0,1),F.p.sit=F.out<.02,F.p.g.position.x=F.x+Math.sign(F.x)*F.out*11,F.p.g.position.z=F.z+(F.out>0,0),F.p.g.rotation.y=F.out>0?Math.sign(F.x)*Wt/2:0,F.p.act=F.out>0?"walk":k?"hands":"read",F.p.mood(k?"joy":U.les=="read"?"sleep":"ok"),F.b.visible=!k&&F.out==0,F.p.g.visible=F.out<.98}),v.visible=U.les=="make",m.visible=U.les=="watch",w.set(U.les=="watch"?"VOLCANOES":""),u.set(U.les=="read"?"Copy page 40.":U.les=="watch"?"Volcanoes: the film":"Make it erupt!"),U.les=="make"&&i.every("e",C,.09)&&i.emit("\u25CF",["#ff5a45","#ff8a2f","#ffd23f"][Math.random()*3|0],(Math.random()-.5)*.2,1.9,-2.6,{vx:Math.random()*3-1.5,vz:Math.random()*2-1,vy:3+Math.random()*1.5,g:6,size:.35+Math.random()*.3,life:1.1}),U.les=="make"&&i.every("c",C,2)&&i.burst(0,2.2,-2.6,14),g.rotation.z=bt(C*(P?16:2))*(P?.55:.06),b.set(P?{read:"",watch:"How hot is lava?",make:"Can we do it again?"}[U.les]:"")}}},$0=i=>{let{box:t,cyl:e,ball:n,grp:s,joint:r,bake:o,sign:a,bubble:l,person:c,st:f,world:p}=i;i.sky(p,["#3fb4f0","#c9efff"]),i.field(f,{path:"#e2bd80"}),i.school(f,0,-9,1.05),[[-12,-8],[12,-8],[-8,-10],[8,-10]].forEach(([y,g])=>i.tree(f,y,g,1.6)),[-3.4,3.4].forEach((y,g)=>{[-1,1].forEach(b=>{t(f,.4,3,.4,"#c9633a",y,0,-1.6+b*1.2),n(f,.26,"#ffd23f",y,3.2,-1.6+b*1.2)}),a(p,g?"EXIT":"ENTRANCE",2,.45,y,3.75,-.6,"#10201f","#ffd23f",256)});for(let y=0;y<9;y++)[-1,1].forEach(g=>{});for(let y=-3.1;y<3.2;y+=.62)t(f,.08,1,.08,"#ffffff",y,0,-3);t(f,6.6,.08,.08,"#ffffff",0,.8,-3);let h=c(p,{bow:"#ffd23f",k:.92,z:-1.6}),u=c(p,{bow:"#ffd23f",k:1.15,z:-1.6}),d=c(p,{bun:1,c:"#ff7a55",sk:"#34405e",k:1.2,z:-1.6}),v=[h,u,d],x=l(p,0,3,-1.2,.3),m=a(p,"2026",2.6,1,0,4.9,-3.6,"#fffdf2","#c1272d",256),w=c(p,{bun:1,c:"#7a4ad0",sk:"#5b2fa8",k:1.15,x:-6.1,z:-2.2}),O=c(p,{man:1,c:"#f0dcb0",k:1.2,x:-7.2,z:-2.2}),E=r(d.g,-.4,.35,.1);t(E,.5,.36,.14,"#7a4c2a"),o(E),Ne(i,-7,-.3,"#8f5ad0","<<"),Ne(i,7,-.3,"#2fae60",">>");let S=-4.9;return{b:[-7.6,7.6,.2,2.6],start:[0,1.9],cam:[3.8,9.8],look:2.2,edge:4.3,follow:.4,bg:"#9fdcf5",fog:[34,80],hint:"Send Jib through the years.",items:[{k:"bk",x:-7,z:-.3,y:1.75,sz:.65,do:y=>["One year back","s","yr",Math.max(0,y.yr-1)]},{k:"fw",x:7,z:-.3,y:1.75,sz:.65,do:y=>["One year later","s","yr",Math.min(8,y.yr+1)]}],hide:(y,g)=>y=="bk"&&g.yr<1||y=="fw"&&g.yr>7,tick:(y,g,b)=>{let U=y.yr<2?0:y.yr<8?1:2,C=y.yr<2?-4.9+y.yr*.7:y.yr<8?-2.4+(y.yr-2)*.96:4.9,T=_e(S-C)>.06;S+=Le(C-S,-b*4,b*4),v.forEach((L,P)=>{L.g.visible=P==U,L.g.position.x=S,L.act=T?"walk":"wave",L.g.rotation.y=T?Math.sign(C-S)*Wt/2:0,L.mood("joy")}),U==1&&u.g.scale.setScalar(.95+y.yr*.035),[w,O].forEach(L=>{L.g.visible=U==0,L.act="wave"}),x.position.set(S,2.55,-1.5),x.set(["prospective student","student","former student"][U],["cyan","ok","sun"][U]),m.set(""+(2026+y.yr))}}},j0=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,bubble:f,person:p,st:h,world:u}=i;i.sky(u,["#3fb4f0","#d6f6ff","#ffeec9"]);for(let J=0;J<14;J++)t(h,3,.1,12,J%2?"#f2d79a":"#efd08d",-19.5+J*3,-.1,-1);let d=a(u,0,0,-14),v=[0,1,2].map(J=>{let it=t(d,60,.24,12,["#2aa7d8","#3cbce8","#8fe0f5"][J],0,-.1+J*.03,J*-.2+(2-J)*0);return it.receiveShadow=!0,it}),x=t(d,60,.28,.35,"#ffffff",0,-.1,6);[[-9,-4],[10,-3.4]].forEach(([J,it])=>{for(let Q=0;Q<7;Q++)e(h,.13,.15,.6,"#a5683a",J+Q*.12*Math.sign(-J),Q*.55,it,8);for(let Q=0;Q<7;Q++){let et=i.egg(h,1.1,.1,.28,"#2f9a57",J+.8*Math.sign(-J)+Be(Q*.9)*.9,4+bt(Q*2)*.1,it+bt(Q*.9)*.9);et.rotation.y=-Q*.9,et.rotation.z=-.25}}),e(h,.06,.06,2.4,"#ffffff",5.6,0,-2.2),s(h,1.5,.7,"#ff7a55",5.6,2.2,-2.2,14);let m=a(u,0,0,-2.2),w="#e0b25e";t(m,2.2,.9,1.6,w),[[-1.1,.8],[1.1,.8],[-1.1,-.8],[1.1,-.8]].forEach(([J,it])=>{e(m,.36,.42,1.4,w,J,0,it,12),s(m,.42,.5,"#d49f49",J,1.4,it,12)}),e(m,.45,.5,1.9,w,0,0,0,14),s(m,.55,.7,"#d49f49",0,1.9,0,14),t(m,.5,.6,.1,"#8a5a2a",0,0,.8);let O=a(m,0,2.6,0);e(O,.02,.02,.6,"#7a4c2a"),t(O,.4,.24,.02,"#ff5a45",.2,.34),l(m);let E=a(u,0,0,-4.1);for(let J=0;J<9;J++)t(E,.7,1.05,.45,J%2?"#d9a85a":"#cf9b4c",-2.8+J*.7);l(E);let S=a(u,0,.02,-5.2),y=e(S,1.9,1.9,.02,"#a87a3a",0,0,0,28);y.scale.z=.35;let g=e(S,1.7,1.7,.03,"#3cbce8",0,.01,0,28);g.scale.z=.32;let b=p(u,{x:-2.6,z:-1.2,ry:.7}),U=p(u,{x:2.7,z:-1.2,ry:-.7}),C=i.egg(u,1.6,.32,1.1,"#dcb263",0,0,-2.2),T=Ne(i,-5.2,-.2,"#d99a3a","wall"),L=Ne(i,-3.1,-0,"#a87a3a","dig"),P=Ne(i,3.4,-0,"#2c8fd8","TIME","#7df3ff"),N=Ne(i,5.6,-.2,"#8f5ad0","<<"),F=c(u,"",3,.7,0,5.2,-7,"#10201f","#7df3ff",384),j=0,k=0,tt=0,V=1;return{b:[-6,6.4,.5,2.6],start:[1.4,2],cam:[4.2,9.6],look:1.5,lz:-2.4,edge:3.8,follow:.5,bg:"#bfe9f5",fog:[34,80],hint:"The tide is coming in. Save the castle!",items:[{k:"wall",x:-5.2,z:-.2,y:1.75,sz:.75,do:J=>[J.wall?"Take the wall away":"Build a wall","t","wall"]},{k:"dig",x:-3.1,z:0,y:1.75,sz:.8,do:J=>[J.dig?"Fill the hole":"Dig a hole for the water","t","dig"]},{k:"tide",x:3.4,z:0,y:1.75,sz:.8,do:J=>["Wait one hour","s","tide",Math.min(6,J.tide+1)]},{k:"low",x:5.6,z:-.2,y:1.75,sz:.75,do:J=>["Go back to low tide","s","tide",0]}],hide:(J,it)=>J=="low"&&!it.tide||J=="tide"&&it.tide>5,tick:(J,it,Q)=>{let et=2+J.wall+J.dig,K=J.tide>et+.9,X=-9.5+J.tide*(K?1.5:1);j=ne(j,X,Math.min(1,Q*2)),d.position.z=j-6+bt(it*1.2)*.25,v.forEach((ft,Y)=>ft.position.y=.02+Y*.012+bt(it*1.5+Y)*.02),k=ne(k,J.wall?1:0,.12),E.scale.y=Math.max(.01,k)*(K?.35:1),E.visible=k>.02,tt=ne(tt,J.dig?1:0,.12),S.scale.setScalar(Math.max(.01,tt)),S.visible=tt>.02,g.visible=J.tide>1,V=ne(V,K?0:1,Math.min(1,Q*2.4)),m.scale.set(1+(1-V)*.3,Math.max(.02,V),1+(1-V)*.3),m.visible=V>.03,O.rotation.y=bt(it*3)*.4,[b,U].forEach((ft,Y)=>{ft.mood(K||J.tide>2?"wow":"joy"),ft.act=K?"shiver":J.tide?"cheer":Y?"wave":"idle"}),F.set(K?"HIGH TIDE":J.tide==0?"LOW TIDE":"+"+J.tide+" hours"),K&&i.every("s",it,.3)&&i.emit("\u2022","#ffffff",Math.random()*5-2.5,.6,-1.8,{vy:1.6,g:5,size:.6,life:.8})}}},Q0=i=>{let{box:t,cyl:e,ball:n,cone:s,grp:r,joint:o,bake:a,sign:l,bubble:c,person:f,st:p,world:h}=i;i.sky(h,["#5fc8f5","#dff7ff"]),i.field(p,{path:"#d9c0a0"}),i.school(p,-9,-12,1),[[8,-8],[12,-10],[4,-10],[-14,-9]].forEach(([T,L])=>i.tree(p,T,L,1.6));let u=["ROBOT CLUB","MAKER CLUB","NIGHT OWLS"],d=r(h,0,0,-2.4),v=r(d);[-1.6,1.6].forEach(T=>t(v,.12,3.4,.12,"#7a4c2a",T)),t(v,4.4,2.5,.1,"#a5683a",0,1.2),a(v);let x=l(d,u[0],4.1,2.2,0,2.45,.07,"#fffdf2","#5a646c"),m=r(h,0,0,-2.4),w=r(m);t(w,4.6,3.3,.8,"#a9b2ba"),t(w,5.2,.4,1.2,"#8a949c"),t(w,4.9,.3,1,"#8a949c",0,3.3),a(w);let O=l(m,u[0],4,1.6,0,1.95,.41,"#a9b2ba","#3a444c"),E=o(h,2.4,2.2,-1.8);e(E,.12,.12,1.5,"#ffd23f",0,0);let S=s(E,.12,.3,"#10201f",0,-.3);S.rotation.x=Wt,e(E,.12,.12,.2,"#ff9be0",0,1.5),a(E),E.rotation.z=-.7;let y=o(h,2.5,2.1,-1.5);e(y,.06,.06,1.2,"#7a4c2a",0,-.6),t(y,.7,.36,.36,"#5a646c",0,.5),a(y);let g=f(h,{x:3.4,z:-1.6,ry:-.8,k:1.1}),b=c(g.g,0,2.2,0,.24);Ne(i,-4,-.3,"#8f5ad0","pencil"),Ne(i,1,-.1,"#d9431c","CHANGE");let U=0,C=0;return{b:[-5.4,5.4,.4,2.6],start:[-1.4,1.9],cam:[3.6,9.2],look:2.1,edge:4,follow:.45,bg:"#9fdcf5",fog:[34,80],hint:"Can you change the name of the club?",items:[{k:"mat",x:-4,z:-.3,y:1.75,sz:.65,do:T=>T.mat=="pencil"?["Cut it into stone","v","mat","stone"]:["Write it in pencil","v","mat","pencil"]},{k:"chg",x:1,z:-.1,y:1.75,sz:.75,do:T=>["Change the name","q","#chg"]}],tick:(T,L,P)=>{let N=T.mat=="stone";d.visible=!N,m.visible=N,x.set(u[T.nm]),O.set(u[T.nm],"#a9b2ba","#3a444c"),E.visible=!N,y.visible=N;let F=N?T.hit:T.nm+1;F!==U&&(U&&L>.3&&(C=1),U=F),C=Math.max(0,C-P*1.1),E.position.x=2.4-bt(C*Wt)*3.4,E.rotation.x=bt(L*30)*.2*(C>0),y.rotation.z=C>0?bt(C*14)*.8:.3,m.position.x=C>0?bt(L*50)*.03*C:0,N&&C>0&&i.every("c",L,.05)&&i.emit("\u25AA","#e6ebef",1.4+Math.random(),2.2,-1.7,{vx:Math.random()*3-1.5,vy:2,g:7,size:.32,life:.9}),g.act=C>0?"point":N&&T.hit?"shiver":"idle",g.mood(N&&T.hit?"sad":"joy"),b.set(N&&T.hit?"It won\u2019t change!":"")}}},K0=i=>{let{box:t,cyl:e,ball:n,grp:s,joint:r,bake:o,sign:a,bubble:l,person:c,st:f,world:p}=i;i.sky(p,["#3fb4f0","#c9efff"]),i.field(f,{path:"#e2bd80"}),[[-12,-8],[12,-8],[-6,-10],[6,-11]].forEach(([S,y])=>i.tree(f,S,y,1.6)),t(f,15.6,.06,3,"#d9764a",0,0,-2.4),[-3.9,-2.4,-.9].forEach(S=>t(f,15.6,.07,.07,"#ffffff",0,0,S));let h=S=>-6.8+S*.136;for(let S=0;S<11;S++)t(f,.07,.07,3,"#ffffffff".slice(0,7),h(S*10),0,-2.4),a(p,""+S*10,.7,.34,h(S*10),.25,-.75,"#fffdf2","#10201f",96);a(p,"PAGE 100",2.6,.7,6.8,3.7,-4,"#ffd23f","#10201f",256),[5.5,8.1].forEach(S=>e(f,.07,.07,3.8,"#7a4c2a",S,0,-4));let u=[0,1,2,3].map(S=>{let y=c(p,{x:h(100)-S*.75,z:-3.2-S%2*.25,k:1}),g=i.bookIn(["#2fae60","#2c8fd8","#ff6a45","#8f5ad0"][S]);return g.position.set(0,.95,.45),y.g.add(g),y.act="read",y}),d=c(p,{x:h(100),z:-1.6,k:1.15}),v=l(d.g,0,-.05,.5,.18).set("Ploy","sun"),x=l(d.g,0,2.15,0,.26),m=i.phone();m.position.set(0,1.05,.44),m.rotation.x=-.4,d.g.add(m);let w=i.bookIn();w.position.set(0,.95,.45),d.g.add(w);let O=l(p,h(94),2.3,-3,.24).set("the class: page 100","tag");Ne(i,-3,-0,"#2c8fd8","phone","#7df3ff"),Ne(i,1.6,-0,"#2fae60","book","#a5f08a");let E=h(100);return{b:[-7,7.6,.5,2.6],start:[-.6,2],cam:[3.9,9.8],look:1.8,edge:4.3,follow:.6,bg:"#9fdcf5",fog:[34,80],hint:"Phone or book? Choose for Ploy.",items:[{k:"ph",x:-3,z:0,y:1.75,sz:.8,do:S=>["Two evenings on her phone","s","miss",Math.min(8,S.miss+2)]},{k:"bk",x:1.6,z:0,y:1.75,sz:.8,do:S=>["Two evenings with her book","s","miss",Math.max(0,S.miss-2)]}],hide:(S,y)=>S=="ph"&&y.miss>7||S=="bk"&&y.miss<1,tick:(S,y,g)=>{let b=100-S.miss*10,U=h(b),C=_e(U-E)>.05;E+=Le(U-E,-g*3.5,g*3.5),d.g.position.x=E;let T=U>E;d.g.rotation.y=C?T?Wt/2:-Wt/2:0,d.act=C?"walk":S.miss?"phone":"read",d.mood(S.miss>4?"wow":S.miss?"ok":"joy"),m.visible=!C&&S.miss>0,w.visible=!C&&!S.miss,x.set(C?"":"page "+b),u.forEach((L,P)=>{L.mood("joy"),L.act=!S.miss&&S.fell&&y%3<1.5?"cheer":"read"}),!S.miss&&S.fell&&!C&&i.every("c",y,1.5)&&i.burst(E,2.4,-1.6,12)}}},tg=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,pic:f,bubble:p,person:h,st:u,world:d}=i,v=I=>-7.5+(I-12)*2.5,x=[["hadn\u2019t started","were painting","had finished"],["are going to paint","are painting","have finished"],["won\u2019t have started","will be painting","will have finished"]],m=i.sky(d,["#ff9a7a","#ffd9a0","#ffeec9"]);m.position.z-=.1;let w=i.sky(d,["#3fb4f0","#c9efff"]);w.material.transparent=!0,i.field(u,{path:"#d9c0a0",w:52}),[[-13,-9],[13,-9]].forEach(([I,st])=>i.tree(u,I,st,1.7)),t(u,15.4,5,.5,"#efe3c4",0,0,-4.2),t(u,15.8,.25,.7,"#c9633a",0,5,-4.2);let O=(I,st,_t,zt)=>{I.fillStyle="#efe3c4",I.fillRect(0,0,st,_t),I.strokeStyle="#d9c9a0",I.lineWidth=2;for(let Mt=0;Mt<_t;Mt+=26){I.beginPath(),I.moveTo(0,Mt),I.lineTo(st,Mt),I.stroke();for(let ie=Mt/26%2*32;ie<st;ie+=64)I.beginPath(),I.moveTo(ie,Mt),I.lineTo(ie,Mt+26),I.stroke()}if(zt<=0)return;I.save(),I.beginPath();let kt=zt*st;I.moveTo(0,0);for(let Mt=0;Mt<=_t;Mt+=12)I.lineTo(zt>=1?st:kt+bt(Mt*.09)*12+bt(Mt*.31)*6,Mt);I.lineTo(0,_t),I.clip();let qt=I.createLinearGradient(0,0,0,_t);qt.addColorStop(0,"#1b2a6b"),qt.addColorStop(.6,"#1f8fa8"),qt.addColorStop(1,"#7fd8c0"),I.fillStyle=qt,I.fillRect(0,0,st,_t),I.fillStyle="#fff6cf";for(let Mt=0;Mt<70;Mt++)I.fillRect(Mt*137%st,Mt*61%(_t*.55),4,4);I.fillStyle="#2fae60",I.beginPath(),I.moveTo(0,_t);for(let Mt=0;Mt<=st;Mt+=10)I.lineTo(Mt,_t*.76+bt(Mt*.012)*_t*.09);I.lineTo(st,_t),I.fill();let mt=st*.4;I.fillStyle="#fffdf2",I.fillRect(mt-120,_t*.42,240,_t*.42),I.fillStyle="#ff6a45",I.beginPath(),I.moveTo(mt-150,_t*.42),I.lineTo(mt,_t*.26),I.lineTo(mt+150,_t*.42),I.fill(),I.fillStyle="#2c8fd8";for(let Mt=0;Mt<8;Mt++)I.fillRect(mt-98+Mt%4*54,_t*(.48+(Mt>3)*.15),34,36);I.fillStyle="#ffd23f",I.beginPath(),I.arc(st*.8,_t*.3,66,0,7),I.fill();for(let Mt=0;Mt<12;Mt++)I.save(),I.translate(st*.8,_t*.3),I.rotate(Mt*.524),I.fillRect(80,-7,34,14),I.restore();[["#ff7a55",.1,.3],["#7df3ff",.2,.2],["#ff9be0",.62,.18],["#ffd23f",.27,.42]].forEach(([Mt,ie,ee])=>{I.fillStyle=Mt,I.beginPath(),I.ellipse(st*ie-15,_t*ee,18,12,.5,0,7),I.ellipse(st*ie+15,_t*ee,18,12,-.5,0,7),I.fill()});for(let Mt=0;Mt<16;Mt++)I.fillStyle=["#ff9be0","#ffd23f","#ff7a55","#fff"][Mt%4],I.beginPath(),I.arc(Mt*73%st,_t*.93+bt(Mt*3)*12,11,0,7),I.fill();I.restore()},E=-1,S=f(d,15,4.7,0,2.45,-3.93,()=>{},1280),y=a(d,0,0,-3.8);for(let I=0;I<22;I++)e(y,.38,.4,4.9,I%2?"#a5203c":"#c12a48",-7.4+I*.705,0,0,10);e(y,.09,.09,15.8,"#ffd23f",0,0).rotation.z=Wt/2,y.children[22].position.set(0,5,0),l(y);let g=c(y,"?",1.6,1.9,0,2.8,.45,"#c12a48","#ffd23f",256);t(u,15.4,.04,1.5,"#10201f",0,0,1.9);let b=t(u,7.5,.05,1.5,"#ff7a55",v(14.5),0,1.9);for(let I=12;I<=18;I++){t(u,.07,.07,1.5,"#ffffff",v(I),0,1.9);let st=c(d,I==12?"noon":I-12+" pm",1.15,.42,v(I),.03,3,"#10201f","#ffffff",192);st.rotation.x=-Wt/2.6,st.position.y=.2}c(d,"the girls paint",2.4,.36,v(14.5),.25,1.12,"#ff7a55","#10201f",256);let U=a(d,-7.5,0,1);e(U,.06,.06,2.1,"#7a4c2a");let C=e(U,.46,.46,.12,"#fffdf2",0,2.3,0,26);C.rotation.x=Wt/2,r(U,.46,.06,"#ff5a45",0,2.36,.02),l(U);let T=a(U,0,2.36,.09);t(T,.06,.26,.02,"#10201f");let L=a(U,0,2.36,.09);t(L,.04,.36,.02,"#10201f");let P=p(U,0,3,0,.24).set("NOW","hot"),N=p(d,0,2.35,1.8,.26).set("LOOK","sun"),F=[0,1,2].map(I=>{let st=h(d,{x:-4+I,z:-2.9,k:1.05}),_t=a(st.arms[1],0,-.5,0);return e(_t,.03,.03,.5,"#7a4c2a",0,-.3),t(_t,.14,.18,.08,["#ff7a55","#ffd23f","#7df3ff"][I],0,-.44),l(_t),{p:st,b:_t}}),j=[0,1,2].map(I=>{let st=a(d,-6.4+I*.6,0,-2.4);return e(st,.22,.19,.4,"#d9e2e4",0,0,0,14),e(st,.2,.2,.03,["#ff7a55","#ffd23f","#7df3ff"][I],0,.38,0,14),l(st),st}),k=a(d,2.6,0,-2.3);t(k,1.7,.28,1.1,"#d9e2e4"),t(k,1.5,.06,.9,"#ff7a55",0,.26),l(k);let tt=i.cat(k,0,.2,0,1.05),V=p(tt.g,0,1.75,0,.22);[["#7df3ff",.2,.5,.28],["#2fae60",-.24,.62,.18],["#ffd23f",.05,.3,.33]].forEach(([I,st,_t,zt])=>i.ball(tt.g,.1,I,st,_t,zt));let J=[...Array(36)].map((I,st)=>{let _t=i.egg(d,.2+on(st)*.35,.2+on(st+9)*.35,.05,["#ff7a55","#ffd23f","#7df3ff","#ff9be0","#2fae60"][st%5],0,0,0);return _t.castShadow=!1,_t}),it=p(d,0,3.6,-2,.32),Q=h(d,{man:1,x:1,z:-2.6,k:1.2}),et=p(Q.g,0,2.2,0,.26),K=[...Array(9)].map((I,st)=>i.ball(Q.g,.085,["#ff9be0","#ffd23f","#ff7a55","#7df3ff"][st%4],bt(st*2.1)*.16,.66+st*.045,.19)),X=c(d,"WET PAINT",1.7,.45,4.8,1.2,-3.6,"#d9431c","#ffffff",256),ft=Ne(i,-9.6,-.2,"#8f5ad0","NOW <"),Y=Ne(i,9.6,-.2,"#8f5ad0","NOW >");Ne(i,-5.2,-.7,"#d9431c","OOPS!"),Ne(i,5.2,-.7,"#c12a48","hide");let lt=[0,1,2].map(I=>Ne(i,-3+I*3,-.7,"#0f7f78","?","#a5f08a"));lt.forEach(I=>I.scale.set(2,1.5,1));let nt=14.5,B=0,Z=-7.5,dt=I=>`${I>12.9?Math.floor(I-12):12}${I%1?".30":""}`;return{b:[-10,10,.15,2.3],start:[v(14.5),1.9],cam:[4.4,10.4],look:1.9,lz:-1.4,edge:4.8,follow:.7,fit:1.3,bg:"#9fdcf5",fog:[34,80],hint:"The floor is a clock. Walk along it and watch the wall.",lane:{get:I=>I.look,x:v,v:I=>Le(Math.round((I+7.5)/2.5*2)/2+12,12,18),z:1.9,min:1.15},items:[{k:"n-",x:-9.6,z:-.2,y:1.75,sz:.6,do:I=>["Move NOW back one hour","s","now",Math.max(12,I.now-1)]},{k:"n+",x:9.6,z:-.2,y:1.75,sz:.6,do:I=>["Move NOW on one hour","s","now",Math.min(18,I.now+1)]},{k:"oops",x:-5.2,z:-.7,y:1.75,sz:.3,do:I=>[I.oops?"Clean it up":"What goes wrong?","r","oops"]},{k:"hide",x:5.2,z:-.7,y:1.75,sz:.3,do:I=>[I.hide?"Show the wall":"Cover the wall and let me guess","r","hide"]},...[0,1,2].map(I=>({k:"g"+I,x:-3+I*3,z:-.7,y:1.75,sz:.3,do:st=>["The girls "+x[Math.sign(st.look-st.now)+1][I]+"...","q","[data-g]:nth-child("+(I+1)+")"]}))],hide:(I,st)=>I=="lane"?st.hide:I[0]=="g"?!st.hide:I=="n-"&&(st.now<=12||st.hide)||I=="n+"&&(st.now>=18||st.hide)||I=="oops"&&st.hide,shot:I=>{if(!I.oops||I.hide)return;let st=I.look<13?0:I.look<16?1:2,_t=Le(-7+(I.look-13)/3*14,-4.5,4.5);return st==0?[2.3,2,3,2.6,1.1,-2.4,1]:st==1?[_t,2.9,4.6,_t,2.1,-3,1]:[1.4,2.7,3.6,1.6,1.9,-3,1]},tick:(I,st,_t)=>{nt=ne(nt,I.look,Math.min(1,_t*3)),_e(nt-I.look)<.02&&(nt=I.look);let zt=Le((nt-13)/3,0,1),kt=I.look<13?0:I.look<16?1:2,qt=I.oops&&!I.hide,mt=Math.round(zt*70);mt!=E&&(E=mt,S.redraw((Ht,z,Jt)=>O(Ht,z,Jt,mt/70))),B=ne(B,I.hide?1:0,Math.min(1,_t*3)),y.scale.y=Math.max(.01,B),y.position.y=(1-B)*5,y.visible=B>.02,w.material.opacity=Le(1-(nt-15.5)/2.5,0,1),i.sun.color.set("#fff0d0").lerp(new i.Color("#ffa868"),Le((nt-15)/3,0,1)),Z=ne(Z,v(I.now),Math.min(1,_t*3)),U.position.x=Z,T.rotation.z=-(I.now%12)/12*2*Wt,L.rotation.z=-(I.now%1)*2*Wt,P.set("NOW: "+dt(I.now),"hot"),N.position.x=ne(N.position.x,v(I.look),.2),N.position.y=2.5+(_e(I.look-I.now)<.6?.9:0),N.visible=!qt;let Mt=v(I.now)-v(I.look);N.set("LOOK: "+dt(I.look)+(_e(Mt)>5.4||I.hide&&Mt?Mt>0?`
NOW: ${dt(I.now)} \u2192`:`
\u2190 NOW: ${dt(I.now)}`:""),"sun");let ie=-7.3+zt*14.6;F.forEach(({p:Ht,b:z},Jt)=>{Ht.g.visible=!I.hide;let At=kt==0?-4+Jt*1.1:kt==1?Le(ie-.2-Jt*1.05,-7,7):-5.6+Jt*1.1,jt=_e(Ht.g.position.x-At)>.08;Ht.g.position.x+=Le(At-Ht.g.position.x,-_t*5,_t*5),Ht.g.rotation.y=jt?Math.sign(At-Ht.g.position.x)*Wt/2:kt==1?Wt-.35:.2,Ht.act=jt?"walk":kt==1?"wave":kt==2?"cheer":"idle",Ht.mood(qt&&kt==0?"wow":kt==2?"joy":"ok"),z.visible=kt==1,j[Jt].visible=!I.hide,j[Jt].position.x=kt==1?Le(ie-.7-Jt*1.05,-7,7):-6.8+Jt*.55}),k.visible=!I.hide&&(kt<2||qt),tt.g.visible=!!(qt&&kt==0),tt.sleep(!0),tt.h.rotation.x=.25+bt(st*1.5)*.05,V.set(tt.g.visible?"Do not disturb":""),tt.g.visible&&i.every("z",st,.7)&&i.emit("Z","#10201f",3,1.6,-2,{vx:.3,size:.35});let ee=Le(ie,-5,5);J.forEach((Ht,z)=>{Ht.visible=!!(qt&&kt==1),Ht.position.set(ee+(on(z+3)-.5)*5,.5+on(z+20)*4,-3.88+z*.002)}),it.position.set(ee,3.7,-2.2),it.set(qt&&kt==1?"ATCHOO!":"","hot"),qt&&kt==1&&(F[0].p.act="shiver",F[0].p.mood("wow"),F[0].p.g.rotation.y=.2,i.every("s",st,.1)&&i.emit("\u25CF",["#ff7a55","#ffd23f","#7df3ff","#ff9be0"][Math.random()*4|0],F[0].p.g.position.x,1.6,-2.5,{vx:Math.random()*4-2,vy:2.4,vz:1,g:4,size:.5,life:1.2})),Q.g.visible=!!(qt&&kt==2),K.forEach(Ht=>Ht.visible=!0),Q.mood("sad"),Q.act="shiver",et.set(Q.g.visible?"My favourite shirt!":""),X.visible=!!(qt&&kt==2),lt.forEach((Ht,z)=>{Ht.parent.visible=!!I.hide,Ht.set(x[Math.sign(I.look-I.now)+1][z].replace(/ (?=[^ ]*$)/,`
`),"#a5f08a","#10201f")})}}},eg=i=>{let{box:t,cyl:e,ball:n,cone:s,grp:r,joint:o,bake:a,sign:l,bubble:c,person:f,st:p,world:h}=i;i.sky(h,["#4a2f8a","#ff9a7a","#ffd9a0"]),[[-16,5,"#6b4a9a"],[-7,6.5,"#7a55a8"],[6,6,"#6b4a9a"],[16,7,"#7a55a8"]].forEach(([it,Q,et])=>s(p,Q,Q*1.3,et,it,-1,-17,6)),t(p,44,.4,4.4,"#5dae4a",0,-.4,2.1),t(p,44,3.4,.3,"#8a5a3a",0,-3.7,0),[-1,1].forEach(it=>{t(p,14,4.6,6,"#8a5a3a",it*13.4,-3.6,-3.4),t(p,14,.3,6,"#5dae4a",it*13.4,1,-3.4)}),t(p,60,.4,12,"#5dae4a",0,-3.9,-13);let u=o(h,0,-2.5,-4);t(u,14,.1,8,"#1f8fc0"),a(u),[[-9,-5.4],[9.6,-5.6],[12,-4]].forEach(([it,Q])=>{let et=r(p,it,1.3,Q);e(et,.12,.16,1,"#7a4c2a"),n(et,.8,"#2f9a57",0,1.6,0)});let d=[...Array(5)].map((it,Q)=>{let et=o(h,-4.6+Q*2.3,-3.6,-3.2);return t(et,.5,4.4,1.6,"#b9764c"),t(et,.9,.25,2,"#d9a066",0,4.3),a(et),et}),v=[...Array(13)].map((it,Q)=>{let et=o(h,-6+Q,1.14,-3.2);return t(et,.94,.16,2.4,"#a5683a"),[-1.1,1.1].forEach(K=>{t(et,.08,.8,.08,"#ffd23f",0,.16,K),t(et,1,.07,.07,"#ffd23f",0,.9,K)}),a(et),et}),x=o(h,-9,1.32,-3.2),m=o(x,0,0,0);t(m,2.6,1.5,1.5,"#ff6a45",-.3,.4),a(m);let w=l(x,"CLAIM",2.3,1,-.3,1.15,.76,"#ff6a45","#ffffff",384),O=o(x,1.45,0,0);t(O,.9,1.1,1.4,"#2c5fc0",0,.35),t(O,.5,.45,1.42,"#bfe8ff",.12,.85),[-2,-.4].forEach(()=>{}),a(O);let E=[-1.1,.3,1.5].map(it=>{let Q=o(x,it,.3,0);return[-.7,.7].forEach(et=>{let K=e(Q,.32,.32,.2,"#10201f",0,-.1,et,14);K.rotation.x=Wt/2,K.position.y=0;let X=e(Q,.13,.13,.22,"#d9e2e4",0,-.1,et,10);X.rotation.x=Wt/2,X.position.y=0}),a(Q),Q}),S=o(h,1,-6,-1.6);n(S,.55,"#ff9a3a").scale.set(.9,.5,.3);let g=s(S,.4,.6,"#ff9a3a",-1,-.3,0,4);g.rotation.z=-Wt/2,g.scale.z=.3,n(S,.1,"#ffffff",.5,.12,.25),n(S,.05,"#10201f",.55,.12,.34),a(S);let b=l(S,"ALWAYS",.9,.3,1.1,0,.1,"#d9431c","#ffffff",192),U=c(h,0,3.5,-2.6,.5),C=c(h,0,2.8,-2.4,.32),T=l(h,"",8.6,.75,0,4.95,-6,"#10201f","#ffd23f",900);Ne(i,-6.6,.5,"#2fae60","ask +","#a5f08a"),Ne(i,-4.6,.5,"#8fa3b0","ask -","#d9e2e4");let L=[["1","might help"],["3","tends to help"],["4","is very likely to help"],["9","will always help"]];L.map(([it,Q],et)=>Ne(i,-1.2+et*2.35,.5,["#1fa39a","#2c8fd8","#d99a3a","#c1272d"][et],Q.replace("very likely",`very
likely`).replace("will always",`will
always`),"#fffdf2")).forEach(it=>it.scale.set(1.75,1.3,1));let N=-9,F=0,j=1,k=-1,tt="",V=[..."11111"].map(()=>0),J=["","one friend said so","one class, a small survey","five schools: usually true","fifty schools: almost everywhere","fifty schools, tested for three years"];return{b:[-7.4,7.4,1.3,3.2],start:[-2.8,2.4],cam:[4.9,10.8],look:1.4,lz:-2,edge:4.2,follow:.45,bg:"#c98aa0",fog:[30,70],hint:"Is your evidence strong enough for your claim?",items:[{k:"e+",x:-6.6,z:.5,y:1.75,sz:1.45,w:1.2,do:it=>["Ask more people","s","ev",Math.min(5,it.ev+1)]},{k:"e-",x:-4.6,z:.5,y:1.75,sz:1.45,w:1.2,do:it=>["Take some evidence away","s","ev",Math.max(1,it.ev-1)]},...L.map(([it,Q],et)=>({k:"c"+it,x:-1.2+et*2.35,z:.5,y:1.85,sz:1.45,w:1.8,do:K=>[(K.cl==it?"\u2713 ":"")+"... "+Q,"v","cl",it]}))],shot:(it,Q)=>Q>2&&k<3.2&&+it.cl>+it.ev?[.4,3.4,7.4,.3,.9,-3.2,1]:null,hide:(it,Q)=>it=="e+"&&Q.ev>4||it=="e-"&&Q.ev<2,tick:(it,Q,et)=>{let K=+it.ev,X=+it.cl,ft=X>K,Y=K-X>=3,lt=K+"|"+X;lt!=tt&&(tt=lt,N=-9,F=0,k=0);let nt={1:.62,3:.95,4:1.25,9:1.75}[X];k+=et,!F&&N<(ft?-.2:9)?N+=et*(ft?4:3.4):ft?F||(F=.001):k>7.5&&(N=-9,k=0),F&&(F+=et);let Z=ft&&F?Math.min(1,F*1.3):0;x.scale.setScalar(nt),x.position.set(N,1.32-Z*Z*3.4+(Z?0:_e(bt(Q*14))*.02),-3.2),x.rotation.z=-Z*.5,E.forEach(I=>I.rotation.z=Z?0:-N*2.4),w.set(X==9?`CLAIM:
ALWAYS!`:"CLAIM",X==9?"#c1272d":"#ff6a45"),d.forEach((I,st)=>{let _t=[[2],[1,3],[0,2,4],[0,1,3,4],[0,1,2,3,4]][K-1].includes(st);V[st]=ne(V[st],_t?1:0,Math.min(1,et*6)),I.scale.y=Math.max(.01,V[st]),I.visible=V[st]>.03,I.rotation.z=Z&&_e(st-2)<2?Z*(st-2||.6)*.3:0}),v.forEach((I,st)=>{let _t=Z&&_e(st-6)<4?1:0;I.position.y=1.14-(_t?Z*Z*(3.2-_e(st-6)*.5):0),I.rotation.z=_t?Z*(st<6?-.7:.7):0}),S.visible=!!Z&&F>.7;let dt=(F-.7)*.7%2;S.position.set(1.2+dt*1.6,-2.4+bt(Math.min(1,dt)*Wt)*5.2,-1.4),S.rotation.z=.8-dt*1.6,b.visible=X==9,U.set(Z>.3?"CRASH!":"","hot"),C.set(Y&&!ft?"Is that all?":K==X&&N>-3?"Just right!":"",Y?"say":"ok"),C.position.set(x.position.x,1.5+nt*2.5,-2.4),T.set("Evidence: "+J[K]),Z>.6&&F<2.4&&i.every("w",Q,.07)&&i.emit("\u2022","#bff0ff",Math.random()*4-2,-2.2,-2.6,{vx:Math.random()*4-2,vy:5,g:8,size:.7,life:1.2})}}},ng=i=>{let{box:t,cyl:e,ball:n,cone:s,tor:r,grp:o,joint:a,bake:l,sign:c,pic:f,bubble:p,person:h,st:u,world:d}=i;i.sky(d,["#122a5a","#8a4a8a","#ff9a8a"]);for(let B=0;B<22;B++)for(let Z=0;Z<5;Z++)t(u,2,.1,2.4,(B+Z)%2?"#5a4a6e":"#655478",-21+B*2,-.1,-6.8+Z*2.4);[[-13,-9,7,"#3a2f5a"],[-8.4,-9.6,5,"#463a68"],[9,-9.4,6,"#3a2f5a"],[14,-9,8,"#463a68"]].forEach(([B,Z,dt,I],st)=>{t(u,4.2,dt,3,I,B,0,Z);for(let _t=0;_t<3;_t++)for(let zt=0;zt<dt-1.6;zt+=1.3)(_t+zt*3+st|0)%3&&t(u,.6,.7,.1,"#ffd98a",B-1.2+_t*1.2,1+zt,Z+1.5,1)}),t(u,.8,4.4,2.4,"#f0a040",-2.7,0,-3.6),t(u,.8,4.4,2.4,"#f0a040",2.7,0,-3.6),t(u,6.2,.9,2.4,"#f0a040",0,3.9,-3.6),t(u,4.6,.8,.7,"#d98a30",0,0,-2.7),t(u,4.8,.1,1,"#fff8ea",0,.8,-2.6),t(u,4.6,3.2,.1,"#ffe9b0",0,.8,-4.7,1);for(let B=0;B<10;B++)t(u,.7,.12,1.6,B%2?"#ff6a45":"#fffdf2",-3.15+B*.7,3.86,-1.9).rotation.x=.35;c(d,"ROBOT CAF\xC9",5.6,.8,0,5,-2.36,"#d9431c","#ffffff");let v=o(u,1.6,.9,-2.6);e(v,.16,.12,.26,"#ff6a45");let x=i.robot(d,-.1,.62,-3.9,1.45),m=1,w=p(x.g,0,2.05,.6,.2),O=a(d,0,2,-3.6);[-.25,.25].forEach(B=>n(O,.11,"#7df3ff",B,0,0,1));let E=t(d,4.5,3,.05,"#1c1326",0,.85,-3.3),S=a(d,0,3.95,-2.75);for(let B=0;B<10;B++)t(S,4.6,.29,.1,B%2?"#1fa39a":"#17877f",0,-.32*(B+1)+.02);l(S);let y=c(d,"CLOSED",1.7,.55,0,2.4,-2.66,"#fffdf2","#c1272d",256),g=f(d,3.6,2.4,0,2.3,-2.62,(B,Z,dt)=>{B.fillStyle="#7fd0ef",B.fillRect(0,0,Z,dt),B.fillStyle="#ffd23f",B.beginPath(),B.arc(Z*.15,dt*.2,34,0,7),B.fill(),B.fillStyle="#2aa7d8",B.fillRect(0,dt*.5,Z,dt*.24),B.fillStyle="#f2d79a",B.fillRect(0,dt*.74,Z,dt);let I=Z*.6,st=dt*.44;B.fillStyle="#7fe6f5",B.fillRect(I-62,st-56,124,84),B.fillStyle="#10201f",B.fillRect(I-48,st-36,96,44),B.fillStyle="#ffd23f",B.fillRect(I-44,st-32,38,34),B.fillRect(I+6,st-32,38,34),B.strokeStyle="#ff5a45",B.lineWidth=26,B.beginPath(),B.ellipse(I,st+56,84,26,0,0,7),B.stroke(),B.fillStyle="#10201f",B.font=`800 30px ${i.FONT}`,B.textAlign="center",B.fillText("Gone swimming. Back on Tuesday!",Z/2,dt*.93)},640),b=[-5.2,-4.2,4.2,5.2].map((B,Z)=>h(d,{x:B,z:-2.1-Z%2*.6,ry:B>0?-.5:.5})),U=[-3.4,-2.5,2.5,3.4,-1.5,1.5].map((B,Z)=>h(d,{x:B,z:-1.3-Z%2*.3,ry:Wt*.96})),C=o(d,4.1,0,-3.4);t(C,.9,2.6,.5,"#5b3420"),s(C,.8,.6,"#7a4c2a",0,2.6,0,4);let T=e(C,.36,.36,.06,"#fffdf2",0,1.7,.28,24);T.rotation.x=Wt/2,T.position.y=1.8,l(C);let L=a(C,0,1.8,.33);t(L,.04,.22,.02,"#10201f"),L.rotation.z=Wt/2;let P=a(C,0,1.8,.33);t(P,.03,.31,.02,"#10201f");let N=a(C,0,2.55,.2);n(N,.17,"#ffd23f");let F=s(N,.07,.2,"#ff7a55",0,0,.2,8);F.rotation.x=Wt/2,[-1,1].forEach(B=>n(N,.03,"#10201f",B*.08,.05,.14)),l(N);let j=p(C,0,3.6,0,.24),k=a(x.g,0,.8,.36);[-1,1].forEach(B=>{let Z=s(k,.16,.26,"#ffd23f",B*.14,0,0,4);Z.position.y=0,Z.rotation.z=B*Wt/2}),n(k,.07,"#ff5a45"),l(k);let tt=a(d,0,1.6,-1.6),V=t(tt,2.6,.16,.04,"#ff5a45",-1.3),J=t(tt,2.6,.16,.04,"#ff5a45",1.3),it=[["due","DUE",`a fixed
day and time`],["set","SET",`an announced
plan`],["likely","LIKELY",`good
signs`],["bound","BOUND",`every reason
to be sure`],["about","ABOUT",`the door
is moving`]],Q={due:0,set:0,likely:.15,bound:.3,about:.6},et=[];it.forEach(([B,Z,dt],I)=>{let st=Ne(i,-6.4+I*2.5,.1,["#8f5ad0","#2c8fd8","#d99a3a","#2fae60","#d9431c"][I],dt,"#fffdf2");st.scale.set(1.9,1.35,1),et.push(st.parent)});let K=o(d,6.5,0,-.2);e(K,.38,.46,.6,"#34405e"),l(K);let X=a(K,0,.65,0);e(X,.34,.34,.5,"#ffd23f"),[-1,1].forEach(B=>n(X,.15,"#ff5a45",B*.24,.56)),l(X);let ft=c(d,"",5,.62,0,3.15,-1.95,"#10201f","#ffd23f",640),Y=0,lt=0,nt=0;return{b:[-7,7.2,.75,2.7],start:[1.2,2.1],cam:[3.8,10],look:2.3,edge:4.2,follow:.45,bg:"#8a4a8a",fog:[30,70],hint:"What do you know about the caf\xE9? Choose a sign.",items:[...it.map(([B,Z,dt],I)=>({k:B,x:-6.4+I*2.5,z:.1,y:1.85,sz:1,w:1.9,do:st=>[(st.c==B?"\u2713 ":"")+"I know: "+dt.replace(`
`," "),"v","c",B]})),{k:"wait",x:6.5,z:-.2,y:2,sz:.85,do:B=>[B.wait?"Go back in time":"Wait and see!","r","wait"]}],shot:B=>B.wait?[.6,2.9,6.4,.6,2.3,-3,1]:null,tick:(B,Z,dt)=>{let I=B.wait,st=I&&B.ok!==!1,_t=B.c,zt=I?st?1:0:Q[_t];nt=I&&_t=="about"?nt+dt:0,Y=ne(Y,zt,Math.min(1,dt*(I?3:5))),S.position.y=3.95+Y*3+(nt?nt*nt*7:0),S.scale.y=nt?1:Math.max(.06,1-Y),nt||(S.position.y=3.95),S.visible=!(nt>2),!I&&_t=="about"?S.position.x=bt(Z*40)*.02:S.position.x=0,y.visible=Y<.12&&!I,et.forEach(Mt=>Mt.visible=!I),g.visible=!!(I&&!st),nt&&nt<2&&i.every("r",Z,.05)&&i.emit("\u25CF",["#ff8a2f","#ffd23f","#ff5a45"][Math.random()*3|0],Math.random()*4-2,Math.min(8,1+S.position.y-3),-2.6,{vy:-2,size:.6,life:.6});let kt=st&&_t=="bound";E.visible=!!kt,x.g.visible=!kt,O.visible=!!kt,O.scale.y=Z%3<.12?.1:1,x.mood(I?"joy":"ok"),x.g.position.y=.62+(st?_e(bt(Z*4))*.08:0),x.arms[1].rotation.z=2.2+bt(Z*6)*.3,w.set(""),ft.visible=!!I,ft.set(kt?"Too many people! I\u2019m hiding.":I?st?{due:"Welcome! Coffee?",set:"Oh no! He cut his bow tie too.",likely:"It opened! Phew.",about:"3, 2, 1... that door was fast!"}[_t]||"":"Bad luck!":""),ft.position.y=4.25,b.forEach((Mt,ie)=>{Mt.act=st?"cheer":I?"idle":(ie+(Z/3|0))%3==0?"wave":"idle",Mt.mood(st?"joy":I?"sad":"ok")}),U.forEach((Mt,ie)=>{Mt.g.visible=!!kt,Mt.act="cheer"}),lt=ne(lt,st&&_t=="due"?.4+bt(Z*8)*.25:0,.2),N.position.z=.2+lt,N.visible=lt>.03,j.set(st&&_t=="due"?"9:00 am! Cuckoo!":"","sun"),P.rotation.z=st&&_t=="due"?0:-Z*.5;let qt=st&&_t=="set";tt.visible=qt||!I&&_t=="set";let mt=qt?1:0;V.rotation.z=ne(V.rotation.z,mt*-1.1,.1),J.rotation.z=ne(J.rotation.z,mt*1.1,.1),V.position.y=J.position.y=.08-_e(V.rotation.z)*.9,k.visible=!qt,qt&&i.every("b",Z,1.3)&&i.emit("\u2702","#ffffff",.2,2.2,-1.4,{size:.7,vy:.3}),st&&i.every("c",Z,.8)&&i.burst(0,4.2,-2,14,1.2),X.rotation.z=bt(Z*(I?30:3))*(I?.12:.04)}}};var $h={...Hl,...Wl,...ql,...Yl},ig=i=>!!$h[i],sg=(i,t)=>Jh(i,t,$h);return ef(rg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
