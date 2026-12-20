const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-B0-NIdGA.js","./index-GY-Xwjhv.js","./index-D9NuRrXS.css","./three-vrm.module-DDHnd7C1.js"])))=>i.map(i=>d[i]);
import{_ as tc,s as Rh}from"./index-GY-Xwjhv.js";const El="180",Ch=0,ec=1,Ph=2,Of=1,Dh=2,ni=3,bi=0,He=1,Ae=2,ai=0,Mi=1,On=2,nc=3,ic=4,Ih=5,Vi=100,Lh=101,Uh=102,Nh=103,Fh=104,Oh=200,Bh=201,zh=202,kh=203,Pa=204,Da=205,Vh=206,Hh=207,Gh=208,Wh=209,Xh=210,qh=211,Yh=212,jh=213,Zh=214,Ia=0,La=1,Ua=2,Ar=3,Na=4,Fa=5,Oa=6,Ba=7,Bf=0,$h=1,Kh=2,Si=0,Jh=1,Qh=2,tu=3,eu=4,nu=5,iu=6,ru=7,rc="attached",su="detached",zf=300,Rr=301,Cr=302,za=303,ka=304,wo=306,ps=1e3,Xi=1001,Va=1002,hn=1003,ou=1004,Ts=1005,Ln=1006,No=1007,yi=1008,Bn=1009,kf=1010,Vf=1011,ms=1012,wl=1013,Ei=1014,Un=1015,Nr=1016,Tl=1017,Al=1018,gs=1020,Hf=35902,Gf=35899,Wf=1021,Xf=1022,xn=1023,_s=1026,vs=1027,Rl=1028,Cl=1029,qf=1030,Pl=1031,Dl=1033,lo=33776,co=33777,fo=33778,ho=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,ja=37496,Za=37808,$a=37809,Ka=37810,Ja=37811,Qa=37812,tl=37813,el=37814,nl=37815,il=37816,rl=37817,sl=37818,ol=37819,al=37820,ll=37821,cl=36492,fl=36494,hl=36495,ul=36283,dl=36284,pl=36285,ml=36286,mo=2300,gl=2301,Fo=2302,sc=2400,oc=2401,ac=2402,au=2500,q_=0,Y_=1,j_=2,lu=3200,cu=3201,Yf=0,fu=1,si="",Ve="srgb",Pr="srgb-linear",go="linear",ue="srgb",$i=7680,lc=519,hu=512,uu=513,du=514,jf=515,pu=516,mu=517,gu=518,_u=519,_l=35044,Dr=35048,cc="300 es",Xn=2e3,_o=2001;class Fr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const us=Math.PI/180,Ir=180/Math.PI;function Fn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Il(i,t){return(i%t+t)%t}function vu(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function xu(i,t,e){return i!==t?(e-i)/(t-i):0}function ds(i,t,e){return(1-e)*i+e*t}function yu(i,t,e,n){return ds(i,t,1-Math.exp(-e*n))}function Mu(i,t=1){return t-Math.abs(Il(i,t*2)-t)}function Su(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Eu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wu(i,t){return i+Math.random()*(t-i)}function Tu(i){return i*(.5-Math.random())}function Au(i){i!==void 0&&(fc=i);let t=fc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ru(i){return i*us}function Cu(i){return i*Ir}function Pu(i){return(i&i-1)===0&&i!==0}function Du(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Iu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Lu(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),f=s((t-n)/2),u=o((t-n)/2),m=s((n-t)/2),v=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*f,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*f,a*l);break;case"ZXZ":i.set(c*f,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*v,c*m,a*l);break;case"YXY":i.set(c*m,a*h,c*v,a*l);break;case"ZYZ":i.set(c*v,c*m,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hi={DEG2RAD:us,RAD2DEG:Ir,generateUUID:Fn,clamp:Jt,euclideanModulo:Il,mapLinear:vu,inverseLerp:xu,lerp:ds,damp:yu,pingpong:Mu,smoothstep:Su,smootherstep:bu,randInt:Eu,randFloat:wu,randFloatSpread:Tu,seededRandom:Au,degToRad:Ru,radToDeg:Cu,isPowerOfTwo:Pu,ceilPowerOfTwo:Du,floorPowerOfTwo:Iu,setQuaternionFromProperEuler:Lu,normalize:ce,denormalize:Dn};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ti{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],f=n[r+3];const u=s[o+0],m=s[o+1],v=s[o+2],g=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=v,t[e+3]=g;return}if(f!==g||c!==u||l!==m||h!==v){let d=1-a;const p=c*u+l*m+h*v+f*g,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const y=Math.sqrt(x),E=Math.atan2(y,p*M);d=Math.sin(d*E)/y,a=Math.sin(a*E)/y}const _=a*M;if(c=c*d+u*_,l=l*d+m*_,h=h*d+v*_,f=f*d+g*_,d===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=y,l*=y,h*=y,f*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],f=s[o],u=s[o+1],m=s[o+2],v=s[o+3];return t[e]=a*v+h*f+c*m-l*u,t[e+1]=c*v+h*u+l*f-a*m,t[e+2]=l*v+h*m+a*u-c*f,t[e+3]=h*v-a*f-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),f=a(s/2),u=c(n/2),m=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"YZX":this._x=u*h*f+l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f-u*m*v;break;case"XZY":this._x=u*h*f-l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>a&&n>f){const m=2*Math.sqrt(1+n-a-f);this._w=(h-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(a>f){const m=2*Math.sqrt(1+a-n-f);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*f+this._w*u,this._x=n*f+this._x*u,this._y=r*f+this._y*u,this._z=s*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(t=0,e=0,n=0){j.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new j,hc=new Ti;class jt{constructor(t,e,n,r,s,o,a,c,l){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],g=r[0],d=r[3],p=r[6],M=r[1],x=r[4],_=r[7],y=r[2],E=r[5],D=r[8];return s[0]=o*g+a*M+c*y,s[3]=o*d+a*x+c*E,s[6]=o*p+a*_+c*D,s[1]=l*g+h*M+f*y,s[4]=l*d+h*x+f*E,s[7]=l*p+h*_+f*D,s[2]=u*g+m*M+v*y,s[5]=u*d+m*x+v*E,s[8]=u*p+m*_+v*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,u=a*c-h*s,m=l*s-o*c,v=e*f+n*u+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/v;return t[0]=f*g,t[1]=(r*l-h*n)*g,t[2]=(a*n-r*o)*g,t[3]=u*g,t[4]=(h*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=m*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Bo.makeScale(t,e)),this}rotate(t){return this.premultiply(Bo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Bo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Bo=new jt;function Zf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uu(){const i=xs("canvas");return i.style.display="block",i}const uc={};function ys(i){i in uc||(uc[i]=!0,console.warn(i))}function Nu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const dc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const i={enabled:!0,workingColorSpace:Pr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=br(r.r),r.g=br(r.g),r.b=br(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?go:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Pr]:{primaries:t,whitePoint:n,transfer:go,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:dc,fromXYZ:pc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const re=Fu();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class Ou{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=xs("canvas")),Ki.width=t.width,Ki.height=t.height;const r=Ki.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=xs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Bu=0;class Ll{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=Fn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zo(r[o].image)):s.push(zo(r[o]))}else s=zo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function zo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ou.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zu=0;const ko=new j;class Ne extends Fr{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Xi,r=Xi,s=Ln,o=yi,a=xn,c=Bn,l=Ne.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Fn(),this.name="",this.source=new Ll(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ko).x}get height(){return this.source.getSize(ko).y}get depth(){return this.source.getSize(ko).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=zf;Ne.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,r=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],v=c[9],g=c[2],d=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(v-d)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(v+d)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(m+1)/2,y=(p+1)/2,E=(h+u)/4,D=(f+g)/4,I=(v+d)/4;return x>_&&x>y?x<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(x),r=E/n,s=D/n):_>y?_<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),n=E/r,s=I/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=D/s,r=I/s),this.set(n,r,s,e),this}let M=Math.sqrt((d-v)*(d-v)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(d-v)/M,this.y=(f-g)/M,this.z=(u-h)/M,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ku extends Fr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ne(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ll(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends ku{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class $f extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vu extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(t=new j(1/0,1/0,1/0),e=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(s,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),As.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),As.copy(n.boundingBox)),As.applyMatrix4(t.matrixWorld),this.union(As)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),Rs.subVectors(this.max,Gr),Ji.subVectors(t.a,Gr),Qi.subVectors(t.b,Gr),tr.subVectors(t.c,Gr),ui.subVectors(Qi,Ji),di.subVectors(tr,Qi),Di.subVectors(Ji,tr);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Di.z,Di.y,ui.z,0,-ui.x,di.z,0,-di.x,Di.z,0,-Di.x,-ui.y,ui.x,0,-di.y,di.x,0,-Di.y,Di.x,0];return!Vo(e,Ji,Qi,tr,Rs)||(e=[1,0,0,0,1,0,0,0,1],!Vo(e,Ji,Qi,tr,Rs))?!1:(Cs.crossVectors(ui,di),e=[Cs.x,Cs.y,Cs.z],Vo(e,Ji,Qi,tr,Rs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new j,new j,new j,new j,new j,new j,new j,new j],En=new j,As=new Ai,Ji=new j,Qi=new j,tr=new j,ui=new j,di=new j,Di=new j,Gr=new j,Rs=new j,Cs=new j,Ii=new j;function Vo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ii.fromArray(i,s);const a=r.x*Math.abs(Ii.x)+r.y*Math.abs(Ii.y)+r.z*Math.abs(Ii.z),c=t.dot(Ii),l=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Hu=new Ai,Wr=new j,Ho=new j;class fi{constructor(t=new j,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Wr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Ho)),this.expandByPoint(Wr.copy(t.center).sub(Ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const jn=new j,Go=new j,Ps=new j,pi=new j,Wo=new j,Ds=new j,Xo=new j;class To{constructor(t=new j,e=new j(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jn.copy(this.origin).addScaledVector(this.direction,e),jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Go.copy(t).add(e).multiplyScalar(.5),Ps.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Go);const s=t.distanceTo(e)*.5,o=-this.direction.dot(Ps),a=pi.dot(this.direction),c=-pi.dot(Ps),l=pi.lengthSq(),h=Math.abs(1-o*o);let f,u,m,v;if(h>0)if(f=o*c-a,u=o*a-c,v=s*h,f>=0)if(u>=-v)if(u<=v){const g=1/h;f*=g,u*=g,m=f*(f+o*u+2*a)+u*(o*f+u+2*c)+l}else u=s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u=-s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;else u<=-v?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+u*(u+2*c)+l):u<=v?(f=0,u=Math.min(Math.max(-s,-c),s),m=u*(u+2*c)+l):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+u*(u+2*c)+l);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Go).addScaledVector(Ps,u),m}intersectSphere(t,e){jn.subVectors(t.center,this.origin);const n=jn.dot(this.direction),r=jn.dot(jn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,jn)!==null}intersectTriangle(t,e,n,r,s){Wo.subVectors(e,t),Ds.subVectors(n,t),Xo.crossVectors(Wo,Ds);let o=this.direction.dot(Xo),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);const c=a*this.direction.dot(Ds.crossVectors(pi,Ds));if(c<0)return null;const l=a*this.direction.dot(Wo.cross(pi));if(l<0||c+l>o)return null;const h=-a*pi.dot(Xo);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,r,s,o,a,c,l,h,f,u,m,v,g,d){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,f,u,m,v,g,d)}set(t,e,n,r,s,o,a,c,l,h,f,u,m,v,g,d){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=g,p[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/er.setFromMatrixColumn(t,0).length(),s=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const u=o*h,m=o*f,v=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=m+v*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=v+m*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,m=c*f,v=l*h,g=l*f;e[0]=u+g*a,e[4]=v*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=m*a-v,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,m=c*f,v=l*h,g=l*f;e[0]=u-g*a,e[4]=-o*f,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*h,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,m=o*f,v=a*h,g=a*f;e[0]=c*h,e[4]=v*l-m,e[8]=u*l+g,e[1]=c*f,e[5]=g*l+u,e[9]=m*l-v,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,m=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=g-u*f,e[8]=v*f+m,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*f+v,e[10]=u-g*f}else if(t.order==="XZY"){const u=o*c,m=o*l,v=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+g,e[5]=o*h,e[9]=m*f-v,e[2]=v*f-m,e[6]=a*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gu,t,Wu)}lookAt(t,e,n){const r=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),mi.crossVectors(n,rn),mi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),mi.crossVectors(n,rn)),mi.normalize(),Is.crossVectors(rn,mi),r[0]=mi.x,r[4]=Is.x,r[8]=rn.x,r[1]=mi.y,r[5]=Is.y,r[9]=rn.y,r[2]=mi.z,r[6]=Is.z,r[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],g=n[6],d=n[10],p=n[14],M=n[3],x=n[7],_=n[11],y=n[15],E=r[0],D=r[4],I=r[8],b=r[12],w=r[1],P=r[5],A=r[9],C=r[13],z=r[2],N=r[6],F=r[10],k=r[14],R=r[3],G=r[7],q=r[11],K=r[15];return s[0]=o*E+a*w+c*z+l*R,s[4]=o*D+a*P+c*N+l*G,s[8]=o*I+a*A+c*F+l*q,s[12]=o*b+a*C+c*k+l*K,s[1]=h*E+f*w+u*z+m*R,s[5]=h*D+f*P+u*N+m*G,s[9]=h*I+f*A+u*F+m*q,s[13]=h*b+f*C+u*k+m*K,s[2]=v*E+g*w+d*z+p*R,s[6]=v*D+g*P+d*N+p*G,s[10]=v*I+g*A+d*F+p*q,s[14]=v*b+g*C+d*k+p*K,s[3]=M*E+x*w+_*z+y*R,s[7]=M*D+x*P+_*N+y*G,s[11]=M*I+x*A+_*F+y*q,s[15]=M*b+x*C+_*k+y*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],m=t[14],v=t[3],g=t[7],d=t[11],p=t[15];return v*(+s*c*f-r*l*f-s*a*u+n*l*u+r*a*m-n*c*m)+g*(+e*c*m-e*l*u+s*o*u-r*o*m+r*l*h-s*c*h)+d*(+e*l*f-e*a*m-s*o*f+n*o*m+s*a*h-n*l*h)+p*(-r*a*h-e*c*f+e*a*u+r*o*f-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],m=t[11],v=t[12],g=t[13],d=t[14],p=t[15],M=f*d*l-g*u*l+g*c*m-a*d*m-f*c*p+a*u*p,x=v*u*l-h*d*l-v*c*m+o*d*m+h*c*p-o*u*p,_=h*g*l-v*f*l+v*a*m-o*g*m-h*a*p+o*f*p,y=v*f*c-h*g*c-v*a*u+o*g*u+h*a*d-o*f*d,E=e*M+n*x+r*_+s*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/E;return t[0]=M*D,t[1]=(g*u*s-f*d*s-g*r*m+n*d*m+f*r*p-n*u*p)*D,t[2]=(a*d*s-g*c*s+g*r*l-n*d*l-a*r*p+n*c*p)*D,t[3]=(f*c*s-a*u*s-f*r*l+n*u*l+a*r*m-n*c*m)*D,t[4]=x*D,t[5]=(h*d*s-v*u*s+v*r*m-e*d*m-h*r*p+e*u*p)*D,t[6]=(v*c*s-o*d*s-v*r*l+e*d*l+o*r*p-e*c*p)*D,t[7]=(o*u*s-h*c*s+h*r*l-e*u*l-o*r*m+e*c*m)*D,t[8]=_*D,t[9]=(v*f*s-h*g*s-v*n*m+e*g*m+h*n*p-e*f*p)*D,t[10]=(o*g*s-v*a*s+v*n*l-e*g*l-o*n*p+e*a*p)*D,t[11]=(h*a*s-o*f*s-h*n*l+e*f*l+o*n*m-e*a*m)*D,t[12]=y*D,t[13]=(h*g*r-v*f*r+v*n*u-e*g*u-h*n*d+e*f*d)*D,t[14]=(v*a*r-o*g*r-v*n*c+e*g*c+o*n*d-e*a*d)*D,t[15]=(o*f*r-h*a*r+h*n*c-e*f*c-o*n*u+e*a*u)*D,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,f=a+a,u=s*l,m=s*h,v=s*f,g=o*h,d=o*f,p=a*f,M=c*l,x=c*h,_=c*f,y=n.x,E=n.y,D=n.z;return r[0]=(1-(g+p))*y,r[1]=(m+_)*y,r[2]=(v-x)*y,r[3]=0,r[4]=(m-_)*E,r[5]=(1-(u+p))*E,r[6]=(d+M)*E,r[7]=0,r[8]=(v+x)*D,r[9]=(d-M)*D,r[10]=(1-(u+g))*D,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=er.set(r[0],r[1],r[2]).length();const o=er.set(r[4],r[5],r[6]).length(),a=er.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],wn.copy(this);const l=1/s,h=1/o,f=1/a;return wn.elements[0]*=l,wn.elements[1]*=l,wn.elements[2]*=l,wn.elements[4]*=h,wn.elements[5]*=h,wn.elements[6]*=h,wn.elements[8]*=f,wn.elements[9]*=f,wn.elements[10]*=f,e.setFromRotationMatrix(wn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Xn,c=!1){const l=this.elements,h=2*s/(e-t),f=2*s/(n-r),u=(e+t)/(e-t),m=(n+r)/(n-r);let v,g;if(c)v=s/(o-s),g=o*s/(o-s);else if(a===Xn)v=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===_o)v=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Xn,c=!1){const l=this.elements,h=2/(e-t),f=2/(n-r),u=-(e+t)/(e-t),m=-(n+r)/(n-r);let v,g;if(c)v=1/(o-s),g=o/(o-s);else if(a===Xn)v=-2/(o-s),g=-(o+s)/(o-s);else if(a===_o)v=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new j,wn=new Yt,Gu=new j(0,0,0),Wu=new j(1,1,1),mi=new j,Is=new j,rn=new j,mc=new Yt,gc=new Ti;class zn{constructor(t=0,e=0,n=0,r=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],u=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Kf{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xu=0;const _c=new j,nr=new Ti,Zn=new Yt,Ls=new j,Xr=new j,qu=new j,Yu=new Ti,vc=new j(1,0,0),xc=new j(0,1,0),yc=new j(0,0,1),Mc={type:"added"},ju={type:"removed"},ir={type:"childadded",child:null},qo={type:"childremoved",child:null};class Se extends Fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xu++}),this.uuid=Fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new j,e=new zn,n=new Ti,r=new j(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Yt},normalMatrix:{value:new jt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(vc,t)}rotateY(t){return this.rotateOnAxis(xc,t)}rotateZ(t){return this.rotateOnAxis(yc,t)}translateOnAxis(t,e){return _c.copy(t).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vc,t)}translateY(t){return this.translateOnAxis(xc,t)}translateZ(t){return this.translateOnAxis(yc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ls.copy(t):Ls.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Xr,Ls,this.up):Zn.lookAt(Ls,Xr,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),nr.setFromRotationMatrix(Zn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mc),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ju),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mc),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,qu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Se.DEFAULT_UP=new j(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Tn=new j,$n=new j,Yo=new j,Kn=new j,rr=new j,sr=new j,Sc=new j,jo=new j,Zo=new j,$o=new j,Ko=new se,Jo=new se,Qo=new se;class vn{constructor(t=new j,e=new j,n=new j){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Tn.subVectors(t,e),r.cross(Tn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Tn.subVectors(r,e),$n.subVectors(n,e),Yo.subVectors(t,e);const o=Tn.dot(Tn),a=Tn.dot($n),c=Tn.dot(Yo),l=$n.dot($n),h=$n.dot(Yo),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;const u=1/f,m=(l*c-a*h)*u,v=(o*h-a*c)*u;return s.set(1-m-v,v,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Ko.setScalar(0),Jo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Ko,s.x),o.addScaledVector(Jo,s.y),o.addScaledVector(Qo,s.z),o}static isFrontFacing(t,e,n,r){return Tn.subVectors(n,e),$n.subVectors(t,e),Tn.cross($n).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;rr.subVectors(r,n),sr.subVectors(s,n),jo.subVectors(t,n);const c=rr.dot(jo),l=sr.dot(jo);if(c<=0&&l<=0)return e.copy(n);Zo.subVectors(t,r);const h=rr.dot(Zo),f=sr.dot(Zo);if(h>=0&&f<=h)return e.copy(r);const u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(rr,o);$o.subVectors(t,s);const m=rr.dot($o),v=sr.dot($o);if(v>=0&&m<=v)return e.copy(s);const g=m*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector(sr,a);const d=h*v-m*f;if(d<=0&&f-h>=0&&m-v>=0)return Sc.subVectors(s,r),a=(f-h)/(f-h+(m-v)),e.copy(r).addScaledVector(Sc,a);const p=1/(d+g+u);return o=g*p,a=u*p,e.copy(n).addScaledVector(rr,o).addScaledVector(sr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Us={h:0,s:0,l:0};function ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=re.workingColorSpace){if(t=Il(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ta(o,s,t+1/3),this.g=ta(o,s,t),this.b=ta(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=Ve){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Jf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return re.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Be.copy(this),e);const n=Be.r,r=Be.g,s=Be.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ve){re.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,r=Be.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Us);const n=ds(gi.h,Us.h,e),r=ds(gi.s,Us.s,e),s=ds(gi.l,Us.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Ot;Ot.NAMES=Jf;let Zu=0;class Ri extends Fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Fn(),this.name="",this.type="Material",this.blending=Mi,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pa,this.blendDst=Da,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Pa&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class un extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new j,Ns=new Ht;let $u=0;class Ge{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$u++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ns.fromBufferAttribute(this,e),Ns.applyMatrix3(t),this.setXY(e,Ns.x,Ns.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class Ul extends Ge{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Qf extends Ge{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends Ge{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ku=0;const mn=new Yt,ea=new Se,or=new j,sn=new Ai,qr=new Ai,Ie=new j;class ye extends Fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zf(t)?Qf:Ul)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mn.makeRotationFromQuaternion(t),this.applyMatrix4(mn),this}rotateX(t){return mn.makeRotationX(t),this.applyMatrix4(mn),this}rotateY(t){return mn.makeRotationY(t),this.applyMatrix4(mn),this}rotateZ(t){return mn.makeRotationZ(t),this.applyMatrix4(mn),this}translate(t,e,n){return mn.makeTranslation(t,e,n),this.applyMatrix4(mn),this}scale(t,e,n){return mn.makeScale(t,e,n),this.applyMatrix4(mn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(sn.min,qr.min),sn.expandByPoint(Ie),Ie.addVectors(sn.max,qr.max),sn.expandByPoint(Ie)):(sn.expandByPoint(qr.min),sn.expandByPoint(qr.max))}sn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Ie.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ie));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ie.fromBufferAttribute(a,l),c&&(or.fromBufferAttribute(t,l),Ie.add(or)),r=Math.max(r,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new j,c[I]=new j;const l=new j,h=new j,f=new j,u=new Ht,m=new Ht,v=new Ht,g=new j,d=new j;function p(I,b,w){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,w),u.fromBufferAttribute(s,I),m.fromBufferAttribute(s,b),v.fromBufferAttribute(s,w),h.sub(l),f.sub(l),m.sub(u),v.sub(u);const P=1/(m.x*v.y-v.x*m.y);isFinite(P)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(P),d.copy(f).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(P),a[I].add(g),a[b].add(g),a[w].add(g),c[I].add(d),c[b].add(d),c[w].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,b=M.length;I<b;++I){const w=M[I],P=w.start,A=w.count;for(let C=P,z=P+A;C<z;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}const x=new j,_=new j,y=new j,E=new j;function D(I){y.fromBufferAttribute(r,I),E.copy(y);const b=a[I];x.copy(b),x.sub(y.multiplyScalar(y.dot(b))).normalize(),_.crossVectors(E,b);const P=_.dot(c[I])<0?-1:1;o.setXYZW(I,x.x,x.y,x.z,P)}for(let I=0,b=M.length;I<b;++I){const w=M[I],P=w.start,A=w.count;for(let C=P,z=P+A;C<z;C+=3)D(t.getX(C+0)),D(t.getX(C+1)),D(t.getX(C+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const r=new j,s=new j,o=new j,a=new j,c=new j,l=new j,h=new j,f=new j;if(t)for(let u=0,m=t.count;u<m;u+=3){const v=t.getX(u+0),g=t.getX(u+1),d=t.getX(u+2);r.fromBufferAttribute(e,v),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,d),a.add(h),c.add(h),l.add(h),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,u=new l.constructor(c.length*h);let m=0,v=0;for(let g=0,d=c.length;g<d;g++){a.isInterleavedBufferAttribute?m=c[g]*a.data.stride+a.offset:m=c[g]*h;for(let p=0;p<h;p++)u[v++]=l[m++]}return new Ge(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){const u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){const m=l[f];h.push(m.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(e))}const s=t.morphAttributes;for(const l in s){const h=[],f=s[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const bc=new Yt,Li=new To,Fs=new fi,Ec=new j,Os=new j,Bs=new j,zs=new j,na=new j,ks=new j,wc=new j,Vs=new j;class pe extends Se{constructor(t=new ye,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){ks.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=a[c],f=s[c];h!==0&&(na.fromBufferAttribute(f,t),o?ks.addScaledVector(na,h):ks.addScaledVector(na.sub(e),h))}e.add(ks)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fs.copy(n.boundingSphere),Fs.applyMatrix4(s),Li.copy(t.ray).recast(t.near),!(Fs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Fs,Ec)===null||Li.origin.distanceToSquared(Ec)>(t.far-t.near)**2))&&(bc.copy(s).invert(),Li.copy(t.ray).applyMatrix4(bc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const d=u[v],p=o[d.materialIndex],M=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let _=M,y=x;_<y;_+=3){const E=a.getX(_),D=a.getX(_+1),I=a.getX(_+2);r=Hs(this,p,t,n,l,h,f,E,D,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const v=Math.max(0,m.start),g=Math.min(a.count,m.start+m.count);for(let d=v,p=g;d<p;d+=3){const M=a.getX(d),x=a.getX(d+1),_=a.getX(d+2);r=Hs(this,o,t,n,l,h,f,M,x,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=u.length;v<g;v++){const d=u[v],p=o[d.materialIndex],M=Math.max(d.start,m.start),x=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let _=M,y=x;_<y;_+=3){const E=_,D=_+1,I=_+2;r=Hs(this,p,t,n,l,h,f,E,D,I),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const v=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let d=v,p=g;d<p;d+=3){const M=d,x=d+1,_=d+2;r=Hs(this,o,t,n,l,h,f,M,x,_),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function Ju(i,t,e,n,r,s,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===bi,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Vs);return l<e.near||l>e.far?null:{distance:l,point:Vs.clone(),object:i}}function Hs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Os),i.getVertexPosition(c,Bs),i.getVertexPosition(l,zs);const h=Ju(i,t,e,n,Os,Bs,zs,wc);if(h){const f=new j;vn.getBarycoord(wc,Os,Bs,zs,f),r&&(h.uv=vn.getInterpolatedAttribute(r,a,c,l,f,new Ht)),s&&(h.uv1=vn.getInterpolatedAttribute(s,a,c,l,f,new Ht)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,c,l,f,new j),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new j,materialIndex:0};vn.getNormal(Os,Bs,zs,u.normal),h.face=u,h.barycoord=f}return h}class Ci extends ye{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],h=[],f=[];let u=0,m=0;v("z","y","x",-1,-1,n,e,t,o,s,0),v("z","y","x",1,-1,n,e,-t,o,s,1),v("x","z","y",1,1,t,n,e,r,o,2),v("x","z","y",1,-1,t,n,-e,r,o,3),v("x","y","z",1,-1,t,e,n,r,s,4),v("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function v(g,d,p,M,x,_,y,E,D,I,b){const w=_/D,P=y/I,A=_/2,C=y/2,z=E/2,N=D+1,F=I+1;let k=0,R=0;const G=new j;for(let q=0;q<F;q++){const K=q*P-C;for(let ft=0;ft<N;ft++){const ut=ft*w-A;G[g]=ut*M,G[d]=K*x,G[p]=z,l.push(G.x,G.y,G.z),G[g]=0,G[d]=0,G[p]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(ft/D),f.push(1-q/I),k+=1}}for(let q=0;q<I;q++)for(let K=0;K<D;K++){const ft=u+K+N*q,ut=u+K+N*(q+1),pt=u+(K+1)+N*(q+1),ot=u+(K+1)+N*q;c.push(ft,ut,ot),c.push(ut,pt,ot),R+=6}a.addGroup(m,R,b),m+=R,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Lr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=Lr(i[e]);for(const r in n)t[r]=n[r]}return t}function Qu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function th(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const td={clone:Lr,merge:Ye};var ed=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Fe extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ed,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=Qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class eh extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new j,Tc=new Ht,Ac=new Ht;class Ze extends eh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ir*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ir*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Ac),e.subVectors(Ac,Tc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(us*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,lr=1;class id extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ze(ar,lr,t,e);r.layers=this.layers,this.add(r);const s=new Ze(ar,lr,t,e);s.layers=this.layers,this.add(s);const o=new Ze(ar,lr,t,e);o.layers=this.layers,this.add(o);const a=new Ze(ar,lr,t,e);a.layers=this.layers,this.add(a);const c=new Ze(ar,lr,t,e);c.layers=this.layers,this.add(c);const l=new Ze(ar,lr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===_o)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,h),t.setRenderTarget(f,u,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class nh extends Ne{constructor(t=[],e=Rr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rd extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new nh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ci(5,5,5),s=new Fe({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:ai});s.uniforms.tEquirect.value=e;const o=new pe(r,s),a=e.minFilter;return e.minFilter===yi&&(e.minFilter=Ln),new id(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class yn extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sd={type:"move"};class ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,n),p=this._getHandJoint(l,g);d!==null&&(p.matrix.fromArray(d.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=d.radius),p.visible=d!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sd)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ot(t),this.density=e}clone(){return new Nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ih extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class od{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=Fn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new j;class vo{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rh extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cr;const Yr=new j,fr=new j,hr=new j,ur=new Ht,jr=new Ht,sh=new Yt,Gs=new j,Zr=new j,Ws=new j,Rc=new Ht,ra=new Ht,Cc=new Ht;class ad extends Se{constructor(t=new rh){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new od(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new vo(n,3,0,!1)),cr.setAttribute("uv",new vo(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new Ht(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),sh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-hr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Xs(Gs.set(-.5,-.5,0),hr,o,fr,r,s),Xs(Zr.set(.5,-.5,0),hr,o,fr,r,s),Xs(Ws.set(.5,.5,0),hr,o,fr,r,s),Rc.set(0,0),ra.set(1,0),Cc.set(1,1);let a=t.ray.intersectTriangle(Gs,Zr,Ws,!1,Yr);if(a===null&&(Xs(Zr.set(-.5,.5,0),hr,o,fr,r,s),ra.set(0,1),a=t.ray.intersectTriangle(Gs,Ws,Zr,!1,Yr),a===null))return;const c=t.ray.origin.distanceTo(Yr);c<t.near||c>t.far||e.push({distance:c,point:Yr.clone(),uv:vn.getInterpolation(Yr,Gs,Zr,Ws,Rc,ra,Cc,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xs(i,t,e,n,r,s){ur.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(jr.x=s*ur.x-r*ur.y,jr.y=r*ur.x+s*ur.y):jr.copy(ur),i.copy(t),i.x+=jr.x,i.y+=jr.y,i.applyMatrix4(sh)}const Pc=new j,Dc=new se,Ic=new se,ld=new j,Lc=new Yt,qs=new j,sa=new fi,Uc=new Yt,oa=new To;class cd extends pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=rc,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qs),this.boundingBox.expandByPoint(qs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,qs),this.boundingSphere.expandByPoint(qs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sa.copy(this.boundingSphere),sa.applyMatrix4(r),t.ray.intersectsSphere(sa)!==!1&&(Uc.copy(r).invert(),oa.copy(t.ray).applyMatrix4(Uc),!(this.boundingBox!==null&&oa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,oa)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===rc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===su?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,r=this.geometry;Dc.fromBufferAttribute(r.attributes.skinIndex,t),Ic.fromBufferAttribute(r.attributes.skinWeight,t),Pc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=Ic.getComponent(s);if(o!==0){const a=Dc.getComponent(s);Lc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(ld.copy(Pc).applyMatrix4(Lc),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class oh extends Se{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fl extends Ne{constructor(t=null,e=1,n=1,r,s,o,a,c,l=hn,h=hn,f,u){super(null,o,a,c,l,h,r,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Nc=new Yt,fd=new Yt;class Ol{constructor(t=[],e=[]){this.uuid=Fn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:fd;Nc.multiplyMatrices(a,e[s]),Nc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Ol(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Fl(e,t,t,xn,Un);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new oh),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){const o=e[r];t.bones.push(o.uuid);const a=n[r];t.boneInverses.push(a.toArray())}return t}}class Fc extends Ge{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const dr=new Yt,Oc=new Yt,Ys=[],Bc=new Ai,hd=new Yt,$r=new pe,Kr=new fi;class ud extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,hd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Bc.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(Bc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),Kr.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if($r.geometry=this.geometry,$r.material=this.material,$r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,dr),Oc.multiplyMatrices(n,dr),$r.matrixWorld=Oc,$r.raycast(t,Ys);for(let o=0,a=Ys.length;o<a;o++){const c=Ys[o];c.instanceId=s,c.object=this,e.push(c)}Ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fl(new Float32Array(r*this.count),r,this.count,Rl,Un));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const aa=new j,dd=new j,pd=new jt;class zi{constructor(t=new j(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=aa.subVectors(n,e).cross(dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(aa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||pd.getNormalMatrix(t),r=this.coplanarPoint(aa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new fi,md=new Ht(.5,.5),js=new j;class Bl{constructor(t=new zi,e=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],u=s[6],m=s[7],v=s[8],g=s[9],d=s[10],p=s[11],M=s[12],x=s[13],_=s[14],y=s[15];if(r[0].setComponents(l-o,m-h,p-v,y-M).normalize(),r[1].setComponents(l+o,m+h,p+v,y+M).normalize(),r[2].setComponents(l+a,m+f,p+g,y+x).normalize(),r[3].setComponents(l-a,m-f,p-g,y-x).normalize(),n)r[4].setComponents(c,u,d,_).normalize(),r[5].setComponents(l-c,m-u,p-d,y-_).normalize();else if(r[4].setComponents(l-c,m-u,p-d,y-_).normalize(),e===Xn)r[5].setComponents(l+c,m+u,p+d,y+_).normalize();else if(e===_o)r[5].setComponents(c,u,d,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=md.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(js.x=r.normal.x>0?t.max.x:t.min.x,js.y=r.normal.y>0?t.max.y:t.min.y,js.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(js)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zl extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const xo=new j,yo=new j,zc=new Yt,Jr=new To,Zs=new fi,la=new j,kc=new j;class ah extends Se{constructor(t=new ye,e=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)xo.fromBufferAttribute(e,r-1),yo.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=xo.distanceTo(yo);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(r),Zs.radius+=s,t.ray.intersectsSphere(Zs)===!1)return;zc.copy(r).invert(),Jr.copy(t.ray).applyMatrix4(zc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=m,d=v-1;g<d;g+=l){const p=h.getX(g),M=h.getX(g+1),x=$s(this,t,Jr,c,p,M,g);x&&e.push(x)}if(this.isLineLoop){const g=h.getX(v-1),d=h.getX(m),p=$s(this,t,Jr,c,g,d,v-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let g=m,d=v-1;g<d;g+=l){const p=$s(this,t,Jr,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=$s(this,t,Jr,c,v-1,m,v-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $s(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(xo.fromBufferAttribute(a,r),yo.fromBufferAttribute(a,s),e.distanceSqToSegment(xo,yo,la,kc)>n)return;la.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(la);if(!(l<t.near||l>t.far))return{distance:l,point:kc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Vc=new j,Hc=new j;class kl extends ah{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Vc.fromBufferAttribute(e,r),Hc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Vc.distanceTo(Hc);t.setAttribute("lineDistance",new Zt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Z_ extends ah{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class gd extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Gc=new Yt,vl=new To,Ks=new fi,Js=new j;class _d extends Se{constructor(t=new ye,e=new gd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ks.copy(n.boundingSphere),Ks.applyMatrix4(r),Ks.radius+=s,t.ray.intersectsSphere(Ks)===!1)return;Gc.copy(r).invert(),vl.copy(t.ray).applyMatrix4(Gc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let v=u,g=m;v<g;v++){const d=l.getX(v);Js.fromBufferAttribute(f,d),Wc(Js,d,c,r,t,e,this)}}else{const u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=u,g=m;v<g;v++)Js.fromBufferAttribute(f,v),Wc(Js,v,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wc(i,t,e,n,r,s,o){const a=vl.distanceSqToPoint(i);if(a<e){const c=new j;vl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ss extends Ne{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vl extends Ne{constructor(t,e,n=Ei,r,s,o,a=hn,c=hn,l,h=_s,f=1){if(h!==_s&&h!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:f};super(u,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ll(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class lh extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Mo extends ye{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],f=[],u=[],m=[];let v=0;const g=[],d=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(m,2));function M(){const _=new j,y=new j;let E=0;const D=(e-t)/n;for(let I=0;I<=s;I++){const b=[],w=I/s,P=w*(e-t)+t;for(let A=0;A<=r;A++){const C=A/r,z=C*c+a,N=Math.sin(z),F=Math.cos(z);y.x=P*N,y.y=-w*n+d,y.z=P*F,f.push(y.x,y.y,y.z),_.set(N,D,F).normalize(),u.push(_.x,_.y,_.z),m.push(C,1-w),b.push(v++)}g.push(b)}for(let I=0;I<r;I++)for(let b=0;b<s;b++){const w=g[b][I],P=g[b+1][I],A=g[b+1][I+1],C=g[b][I+1];(t>0||b!==0)&&(h.push(w,P,C),E+=3),(e>0||b!==s-1)&&(h.push(P,A,C),E+=3)}l.addGroup(p,E,0),p+=E}function x(_){const y=v,E=new Ht,D=new j;let I=0;const b=_===!0?t:e,w=_===!0?1:-1;for(let A=1;A<=r;A++)f.push(0,d*w,0),u.push(0,w,0),m.push(.5,.5),v++;const P=v;for(let A=0;A<=r;A++){const z=A/r*c+a,N=Math.cos(z),F=Math.sin(z);D.x=b*F,D.y=d*w,D.z=b*N,f.push(D.x,D.y,D.z),u.push(0,w,0),E.x=N*.5+.5,E.y=F*.5*w+.5,m.push(E.x,E.y),v++}for(let A=0;A<r;A++){const C=y+A,z=P+A;_===!0?h.push(z,z+1,C):h.push(z+1,z,C),I+=3}l.addGroup(p,I,_===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hl extends ye{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(s.slice(),3)),this.setAttribute("uv",new Zt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new j,_=new j,y=new j;for(let E=0;E<e.length;E+=3)m(e[E+0],x),m(e[E+1],_),m(e[E+2],y),c(x,_,y,M)}function c(M,x,_,y){const E=y+1,D=[];for(let I=0;I<=E;I++){D[I]=[];const b=M.clone().lerp(_,I/E),w=x.clone().lerp(_,I/E),P=E-I;for(let A=0;A<=P;A++)A===0&&I===E?D[I][A]=b:D[I][A]=b.clone().lerp(w,A/P)}for(let I=0;I<E;I++)for(let b=0;b<2*(E-I)-1;b++){const w=Math.floor(b/2);b%2===0?(u(D[I][w+1]),u(D[I+1][w]),u(D[I][w])):(u(D[I][w+1]),u(D[I+1][w+1]),u(D[I+1][w]))}}function l(M){const x=new j;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(M),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function h(){const M=new j;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const _=d(M)/2/Math.PI+.5,y=p(M)/Math.PI+.5;o.push(_,1-y)}v(),f()}function f(){for(let M=0;M<o.length;M+=6){const x=o[M+0],_=o[M+2],y=o[M+4],E=Math.max(x,_,y),D=Math.min(x,_,y);E>.9&&D<.1&&(x<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),y<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function m(M,x){const _=M*3;x.x=t[_+0],x.y=t[_+1],x.z=t[_+2]}function v(){const M=new j,x=new j,_=new j,y=new j,E=new Ht,D=new Ht,I=new Ht;for(let b=0,w=0;b<s.length;b+=9,w+=6){M.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),_.set(s[b+6],s[b+7],s[b+8]),E.set(o[w+0],o[w+1]),D.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),y.copy(M).add(x).add(_).divideScalar(3);const P=d(y);g(E,w+0,M,P),g(D,w+2,x,P),g(I,w+4,_,P)}}function g(M,x,_,y){y<0&&M.x===1&&(o[x]=M.x-1),_.x===0&&_.z===0&&(o[x]=y/2/Math.PI+.5)}function d(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hl(t.vertices,t.indices,t.radius,t.details)}}class vd{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const h=n[r],u=n[r+1]-h,m=(o-h)/u;return(r+m)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new Ht:new j);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new j,r=[],s=[],o=[],a=new j,c=new Yt;for(let m=0;m<=t;m++){const v=m/t;r[m]=this.getTangentAt(v,new j)}s[0]=new j,o[0]=new j;let l=Number.MAX_VALUE;const h=Math.abs(r[0].x),f=Math.abs(r[0].y),u=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=t;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Jt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(a,v))}o[m].crossVectors(r[m],s[m])}if(e===!0){let m=Math.acos(Jt(s[0].dot(s[t]),-1,1));m/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(m=-m);for(let v=1;v<=t;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],m*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Gl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let u=(o-s)/l-(a-s)/(l+h)+(a-o)/h,m=(a-o)/h-(c-o)/(h+f)+(c-a)/f;u*=h,m*=h,r(o,a,u,m)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const Qs=new j,ca=new Gl,fa=new Gl,ha=new Gl;class xd extends vd{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new j){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Qs.subVectors(r[0],r[1]).add(r[0]),l=Qs);const f=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Qs.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Qs),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(h),m);g<1e-4&&(g=1),v<1e-4&&(v=g),d<1e-4&&(d=g),ca.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,v,g,d),fa.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,v,g,d),ha.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,v,g,d)}else this.curveType==="catmullrom"&&(ca.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),fa.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),ha.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(ca.calc(c),fa.calc(c),ha.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new j().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Wl extends Hl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wl(t.radius,t.detail)}}class wi extends ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,f=t/a,u=e/c,m=[],v=[],g=[],d=[];for(let p=0;p<h;p++){const M=p*u-o;for(let x=0;x<l;x++){const _=x*f-s;v.push(_,-M,0),g.push(0,0,1),d.push(x/a),d.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){const x=M+l*p,_=M+l*(p+1),y=M+1+l*(p+1),E=M+1+l*p;m.push(x,_,E),m.push(_,y,E)}this.setIndex(m),this.setAttribute("position",new Zt(v,3)),this.setAttribute("normal",new Zt(g,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wi(t.width,t.height,t.widthSegments,t.heightSegments)}}class So extends ye{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],h=[];let f=t;const u=(e-t)/r,m=new j,v=new Ht;for(let g=0;g<=r;g++){for(let d=0;d<=n;d++){const p=s+d/n*o;m.x=f*Math.cos(p),m.y=f*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,h.push(v.x,v.y)}f+=u}for(let g=0;g<r;g++){const d=g*(n+1);for(let p=0;p<n;p++){const M=p+d,x=M,_=M+n+1,y=M+n+2,E=M+1;a.push(x,_,E),a.push(_,y,E)}}this.setIndex(a),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class yd extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yf,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class $_ extends yd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Md extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sd extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function to(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ed(i){function t(r,s){return i[r]-i[s]}const e=i.length,n=new Array(e);for(let r=0;r!==e;++r)n[r]=r;return n.sort(t),n}function Xc(i,t,e){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)r[o++]=i[a+c]}return r}function ch(i,t,e,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=i[r++];while(s!==void 0)}class Ao{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class wd extends Ao{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sc,endingEnd:sc}}intervalChanged_(t,e,n){const r=this.parameterPositions;let s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case oc:s=t,a=2*e-n;break;case ac:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:o=t,c=2*n-e;break;case ac:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}const l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-e)/(r-e),g=v*v,d=g*v,p=-u*d+2*u*g-u*v,M=(1+u)*d+(-1.5-2*u)*g+(-.5+u)*v+1,x=(-1-m)*d+(1.5+m)*g+.5*v,_=m*d-m*g;for(let y=0;y!==a;++y)s[y]=p*o[h+y]+M*o[l+y]+x*o[c+y]+_*o[f+y];return s}}class Td extends Ao{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[l+u]*f+o[c+u]*h;return s}}class Ad extends Ao{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class kn{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=to(e,this.TimeBufferType),this.values=to(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:to(t.times,Array),values:to(t.values,Array)};const r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ad(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Td(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wd(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case gl:e=this.InterpolantFactoryMethodLinear;break;case Fo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return gl;case this.InterpolantFactoryMethodSmooth:return Fo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&bd(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fo,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{const f=a*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){const g=e[f+v];if(g!==e[u+v]||g!==e[m+v]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const f=a*n,u=o*n;for(let m=0;m!==n;++m)e[u+m]=e[f+m]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=gl;class Or extends kn{constructor(t,e,n){super(t,e,n)}}Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=mo;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class fh extends kn{constructor(t,e,n,r){super(t,e,n,r)}}fh.prototype.ValueTypeName="color";class bo extends kn{constructor(t,e,n,r){super(t,e,n,r)}}bo.prototype.ValueTypeName="number";class Rd extends Ao{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e);let l=t*a;for(let h=l+a;l!==h;l+=4)Ti.slerpFlat(s,0,o,l-a,o,l,c);return s}}class Ro extends kn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new Rd(this.times,this.values,this.getValueSize(),t)}}Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class Br extends kn{constructor(t,e,n){super(t,e,n)}}Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=mo;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;class Eo extends kn{constructor(t,e,n,r){super(t,e,n,r)}}Eo.prototype.ValueTypeName="vector";class K_{constructor(t="",e=-1,n=[],r=au){this.name=t,this.tracks=n,this.duration=e,this.blendMode=r,this.uuid=Fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,r=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Pd(n[o]).scale(r));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(kn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(t,e,n,r){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const h=Ed(c);c=Xc(c,1,h),l=Xc(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new bo(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const r=t;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===e)return n[r];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],h=l.name.match(s);if(h&&h.length>1){const f=h[1];let u=r[f];u||(r[f]=u=[]),u.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(f,u,m,v,g){if(m.length!==0){const d=[],p=[];ch(m,d,p,v),d.length!==0&&g.push(new f(u,d,p))}},r=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let f=0;f<l.length;f++){const u=l[f].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const m={};let v;for(v=0;v<u.length;v++)if(u[v].morphTargets)for(let g=0;g<u[v].morphTargets.length;g++)m[u[v].morphTargets[g]]=-1;for(const g in m){const d=[],p=[];for(let M=0;M!==u[v].morphTargets.length;++M){const x=u[v];d.push(x.time),p.push(x.morphTarget===g?1:0)}r.push(new bo(".morphTargetInfluence["+g+"]",d,p))}c=m.length*o}else{const m=".bones["+e[f].name+"]";n(Eo,m+".position",u,"pos",r),n(Ro,m+".quaternion",u,"rot",r),n(Eo,m+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,r=t.length;n!==r;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function Cd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bo;case"vector":case"vector2":case"vector3":case"vector4":return Eo;case"color":return fh;case"quaternion":return Ro;case"bool":case"boolean":return Or;case"string":return Br}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Pd(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Cd(i.type);if(i.times===void 0){const e=[],n=[];ch(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const oi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hh{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){const m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Dd=new hh;class bs{constructor(t){this.manager=t!==void 0?t:Dd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jn={};class Id extends Error{constructor(t,e){super(t),this.response=e}}class J_ extends bs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=oi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Jn[t]!==void 0){Jn[t].push({onLoad:e,onProgress:n,onError:r});return}Jn[t]=[],Jn[t].push({onLoad:e,onProgress:n,onError:r});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Jn[t],f=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),m=u?parseInt(u):0,v=m!==0;let g=0;const d=new ReadableStream({start(p){M();function M(){f.read().then(({done:x,value:_})=>{if(x)p.close();else{g+=_.byteLength;const y=new ProgressEvent("progress",{lengthComputable:v,loaded:g,total:m});for(let E=0,D=h.length;E<D;E++){const I=h[E];I.onProgress&&I.onProgress(y)}p.enqueue(_),M()}},x=>{p.error(x)})}}});return new Response(d)}else throw new Id(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,m=new TextDecoder(u);return l.arrayBuffer().then(v=>m.decode(v))}}}).then(l=>{oi.add(`file:${t}`,l);const h=Jn[t];delete Jn[t];for(let f=0,u=h.length;f<u;f++){const m=h[f];m.onLoad&&m.onLoad(l)}}).catch(l=>{const h=Jn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Jn[t];for(let f=0,u=h.length;f<u;f++){const m=h[f];m.onError&&m.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const pr=new WeakMap;class Ld extends bs{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=oi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=pr.get(o);f===void 0&&(f=[],pr.set(o,f)),f.push({onLoad:e,onError:r})}return o}const a=xs("img");function c(){h(),e&&e(this);const f=pr.get(this)||[];for(let u=0;u<f.length;u++){const m=f[u];m.onLoad&&m.onLoad(this)}pr.delete(this),s.manager.itemEnd(t)}function l(f){h(),r&&r(f),oi.remove(`image:${t}`);const u=pr.get(this)||[];for(let m=0;m<u.length;m++){const v=u[m];v.onError&&v.onError(f)}pr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class Q_ extends bs{constructor(t){super(t)}load(t,e,n,r){const s=new Ne,o=new Ld(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class Co extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ud extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ua=new Yt,qc=new j,Yc=new j;class Xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bl,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qc.setFromMatrixPosition(t.matrixWorld),e.position.copy(qc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),ua.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Nd extends Xl{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Ir*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class tv extends Co{constructor(t,e,n=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Nd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const jc=new Yt,Qr=new j,da=new j;class Fd extends Xl{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new j(1,0,0),new j(-1,0,0),new j(0,0,1),new j(0,0,-1),new j(0,1,0),new j(0,-1,0)],this._cubeUps=[new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,1,0),new j(0,0,1),new j(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Qr),da.copy(n.position),da.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(da),n.updateMatrixWorld(),r.makeTranslation(-Qr.x,-Qr.y,-Qr.z),jc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,n.coordinateSystem,n.reversedDepth)}}class ev extends Co{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ql extends eh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Od extends Xl{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zc extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new Od}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class nv{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const pa=new WeakMap;class iv extends bs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=oi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{if(pa.has(o)===!0)r&&r(pa.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){r&&r(l),pa.set(c,l),oi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});oi.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Bd extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Yl="\\[\\]\\.:\\/",zd=new RegExp("["+Yl+"]","g"),jl="[^"+Yl+"]",kd="[^"+Yl.replace("\\.","")+"]",Vd=/((?:WC+[\/:])*)/.source.replace("WC",jl),Hd=/(WCOD+)?/.source.replace("WCOD",kd),Gd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jl),Wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jl),Xd=new RegExp("^"+Vd+Hd+Gd+Wd+"$"),qd=["material","materials","bones","map"];class Yd{constructor(t,e,n){const r=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class de{constructor(t,e,n){this.path=e,this.parsedPath=n||de.parseTrackName(e),this.node=de.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new de.Composite(t,e,n):new de(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zd,"")}static parseTrackName(t){const e=Xd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);qd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,r=e.propertyName;let s=e.propertyIndex;if(t||(t=de.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[r];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}de.Composite=Yd;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class rv{constructor(t,e,n,r,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=r,this.count=s,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}class sv extends kl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new ye;r.setAttribute("position",new Zt(e,3)),r.setAttribute("color",new Zt(n,3));const s=new zl({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(t,e,n){const r=new Ot,s=this.geometry.attributes.color.array;return r.set(t),r.toArray(s,0),r.toArray(s,3),r.set(e),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function $c(i,t,e,n){const r=jd(n);switch(e){case Wf:return i*t;case Rl:return i*t/r.components*r.byteLength;case Cl:return i*t/r.components*r.byteLength;case qf:return i*t*2/r.components*r.byteLength;case Pl:return i*t*2/r.components*r.byteLength;case Xf:return i*t*3/r.components*r.byteLength;case xn:return i*t*4/r.components*r.byteLength;case Dl:return i*t*4/r.components*r.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case ho:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cl:case fl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ul:case dl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pl:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jd(i){switch(i){case Bn:case kf:return{byteLength:1,components:1};case ms:case Vf:case Nr:return{byteLength:2,components:1};case Tl:case Al:return{byteLength:2,components:4};case Ei:case wl:case Un:return{byteLength:4,components:1};case Hf:case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:El}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=El);function uh(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Zd(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)m=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,h);else{f.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<f.length;m++){const v=f[u],g=f[m];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,v=f.length;m<v;m++){const g=f[m];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var $d=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kd=`#ifdef USE_ALPHAHASH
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
#endif`,Jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rp=`#ifdef USE_BATCHING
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
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,jp=`struct PhysicalMaterial {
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
}`,Zp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,bm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:$d,alphahash_pars_fragment:Kd,alphamap_fragment:Jd,alphamap_pars_fragment:Qd,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:rp,batching_vertex:sp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:fp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:_p,color_vertex:vp,common:xp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:bp,emissivemap_fragment:Ep,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Rp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Pp,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Hp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:kp,lights_pars_begin:Vp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:jp,lights_fragment_begin:Zp,lights_fragment_maps:$p,lights_fragment_end:Kp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:r0,map_particle_pars_fragment:s0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:f0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:d0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:b0,packing:E0,premultiplied_alpha_fragment:w0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:I0,shadowmap_vertex:L0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:V0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:j0,background_vert:Z0,background_frag:$0,backgroundCube_vert:K0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:rm,equirect_vert:sm,equirect_frag:om,linedashed_vert:am,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:fm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:_m,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:bm,points_frag:Em,shadow_vert:wm,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Rm},At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Wn={basic:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ye([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ye([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ye([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ye([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ye([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ye([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ye([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ye([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ye([At.common,At.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ye([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Wn.physical={uniforms:Ye([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};const eo={r:0,b:0,g:0},Ni=new zn,Cm=new Yt;function Pm(i,t,e,n,r,s,o){const a=new Ot(0);let c=s===!0?0:1,l,h,f=null,u=0,m=null;function v(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function g(x){let _=!1;const y=v(x);y===null?p(a,c):y&&y.isColor&&(p(y,1),_=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(x,_){const y=v(_);y&&(y.isCubeTexture||y.mapping===wo)?(h===void 0&&(h=new pe(new Ci(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:Lr(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ni.copy(_.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(Ni)),h.material.toneMapped=re.getTransfer(y.colorSpace)!==ue,(f!==y||u!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pe(new wi(2,2),new Fe({name:"BackgroundMaterial",uniforms:Lr(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=re.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,u=y.version,m=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(eo,th(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,_,o)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:g,addToRenderList:d,dispose:M}}function Dm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(w,P,A,C,z){let N=!1;const F=f(C,A,P);s!==F&&(s=F,l(s.object)),N=m(w,C,A,z),N&&v(w,C,A,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(w,P,A,C),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function f(w,P,A){const C=A.wireframe===!0;let z=n[w.id];z===void 0&&(z={},n[w.id]=z);let N=z[P.id];N===void 0&&(N={},z[P.id]=N);let F=N[C];return F===void 0&&(F=u(c()),N[C]=F),F}function u(w){const P=[],A=[],C=[];for(let z=0;z<e;z++)P[z]=0,A[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:A,attributeDivisors:C,object:w,attributes:{},index:null}}function m(w,P,A,C){const z=s.attributes,N=P.attributes;let F=0;const k=A.getAttributes();for(const R in k)if(k[R].location>=0){const q=z[R];let K=N[R];if(K===void 0&&(R==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),R==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function v(w,P,A,C){const z={},N=P.attributes;let F=0;const k=A.getAttributes();for(const R in k)if(k[R].location>=0){let q=N[R];q===void 0&&(R==="instanceMatrix"&&w.instanceMatrix&&(q=w.instanceMatrix),R==="instanceColor"&&w.instanceColor&&(q=w.instanceColor));const K={};K.attribute=q,q&&q.data&&(K.data=q.data),z[R]=K,F++}s.attributes=z,s.attributesNum=F,s.index=C}function g(){const w=s.newAttributes;for(let P=0,A=w.length;P<A;P++)w[P]=0}function d(w){p(w,0)}function p(w,P){const A=s.newAttributes,C=s.enabledAttributes,z=s.attributeDivisors;A[w]=1,C[w]===0&&(i.enableVertexAttribArray(w),C[w]=1),z[w]!==P&&(i.vertexAttribDivisor(w,P),z[w]=P)}function M(){const w=s.newAttributes,P=s.enabledAttributes;for(let A=0,C=P.length;A<C;A++)P[A]!==w[A]&&(i.disableVertexAttribArray(A),P[A]=0)}function x(w,P,A,C,z,N,F){F===!0?i.vertexAttribIPointer(w,P,A,z,N):i.vertexAttribPointer(w,P,A,C,z,N)}function _(w,P,A,C){g();const z=C.attributes,N=A.getAttributes(),F=P.defaultAttributeValues;for(const k in N){const R=N[k];if(R.location>=0){let G=z[k];if(G===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),G!==void 0){const q=G.normalized,K=G.itemSize,ft=t.get(G);if(ft===void 0)continue;const ut=ft.buffer,pt=ft.type,ot=ft.bytesPerElement,Q=pt===i.INT||pt===i.UNSIGNED_INT||G.gpuType===wl;if(G.isInterleavedBufferAttribute){const rt=G.data,dt=rt.stride,W=G.offset;if(rt.isInstancedInterleavedBuffer){for(let B=0;B<R.locationSize;B++)p(R.location+B,rt.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let B=0;B<R.locationSize;B++)d(R.location+B);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let B=0;B<R.locationSize;B++)x(R.location+B,K/R.locationSize,pt,q,dt*ot,(W+K/R.locationSize*B)*ot,Q)}else{if(G.isInstancedBufferAttribute){for(let rt=0;rt<R.locationSize;rt++)p(R.location+rt,G.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let rt=0;rt<R.locationSize;rt++)d(R.location+rt);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let rt=0;rt<R.locationSize;rt++)x(R.location+rt,K/R.locationSize,pt,q,K*ot,K/R.locationSize*rt*ot,Q)}}else if(F!==void 0){const q=F[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(R.location,q);break;case 3:i.vertexAttrib3fv(R.location,q);break;case 4:i.vertexAttrib4fv(R.location,q);break;default:i.vertexAttrib1fv(R.location,q)}}}}M()}function y(){I();for(const w in n){const P=n[w];for(const A in P){const C=P[A];for(const z in C)h(C[z].object),delete C[z];delete P[A]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;const P=n[w.id];for(const A in P){const C=P[A];for(const z in C)h(C[z].object),delete C[z];delete P[A]}delete n[w.id]}function D(w){for(const P in n){const A=n[P];if(A[w.id]===void 0)continue;const C=A[w.id];for(const z in C)h(C[z].object),delete C[z];delete A[w.id]}}function I(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:b,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:D,initAttributes:g,enableAttribute:d,disableUnusedAttributes:M}}function Im(i,t,e){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let m=0;for(let v=0;v<f;v++)m+=h[v];e.update(m,n,1)}function c(l,h,f,u){if(f===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<l.length;v++)o(l[v],h[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*u[g];e.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Lm(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==xn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const I=D===Nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Bn&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Un&&!I)}function c(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:d,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:y,maxSamples:E}}function Um(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new zi,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){const m=f.length!==0||u||n!==0||r;return r=u,n=f.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,m){const v=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,p=i.get(f);if(!r||v===null||v.length===0||s&&!d)s?h(null):l();else{const M=s?0:n,x=M*4;let _=p.clippingState||null;c.value=_,_=h(v,u,x,m);for(let y=0;y!==x;++y)_[y]=e[y];p.clippingState=_,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,m,v){const g=f!==null?f.length:0;let d=null;if(g!==0){if(d=c.value,v!==!0||d===null){const p=m+g*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(d===null||d.length<p)&&(d=new Float32Array(p));for(let x=0,_=m;x!==g;++x,_+=4)o.copy(f[x]).applyMatrix4(M,a),o.normal.toArray(d,_),d[_+3]=o.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function Nm(i){let t=new WeakMap;function e(o,a){return a===za?o.mapping=Rr:a===ka&&(o.mapping=Cr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===za||a===ka)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new rd(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Mr=4,Kc=[.125,.215,.35,.446,.526,.582],Gi=20,ma=new ql,Jc=new Ot;let ga=null,_a=0,va=0,xa=!1;const ki=(1+Math.sqrt(5))/2,mr=1/ki,Qc=[new j(-ki,mr,0),new j(ki,mr,0),new j(-mr,0,ki),new j(mr,0,ki),new j(0,ki,-mr),new j(0,ki,mr),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)],Fm=new j;class tf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=Fm}=s;ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ga,_a,va),this._renderer.xr.enabled=xa,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Cr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ga=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),va=this._renderer.getActiveMipmapLevel(),xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Nr,format:xn,colorSpace:Pr,depthBuffer:!1},r=ef(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ef(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Om(s)),this._blurMaterial=Bm(s,t,e)}return r}_compileMaterial(t){const e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,ma)}_sceneToCubeUV(t,e,n,r,s){const c=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,m=f.toneMapping;f.getClearColor(Jc),f.toneMapping=Si,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const g=new un({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),d=new pe(new Ci,g);let p=!1;const M=t.background;M?M.isColor&&(g.color.copy(M),t.background=null,p=!0):(g.color.copy(Jc),p=!0);for(let x=0;x<6;x++){const _=x%3;_===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):_===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));const y=this._cubeSize;no(r,_*y,x>2?y:0,y,y),f.setRenderTarget(r),p&&f.render(d,c),f.render(t,c)}d.geometry.dispose(),d.material.dispose(),f.toneMapping=m,f.autoClear=u,t.background=M}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Rr||t.mapping===Cr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nf());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;no(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ma)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Qc[(r-s-1)%Qc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new pe(this._lodPlanes[r],l),u=l.uniforms,m=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Gi-1),g=s/v,d=isFinite(s)?1+Math.floor(h*g):Gi;d>Gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Gi}`);const p=[];let M=0;for(let D=0;D<Gi;++D){const I=D/g,b=Math.exp(-I*I/2);p.push(b),D===0?M+=b:D<d&&(M+=2*b)}for(let D=0;D<p.length;D++)p[D]=p[D]/M;u.envMap.value=t.texture,u.samples.value=d,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:x}=this;u.dTheta.value=v,u.mipInt.value=x-n;const _=this._sizeLods[r],y=3*_*(r>x-Mr?r-x+Mr:0),E=4*(this._cubeSize-_);no(e,y,E,3*_,2*_),c.setRenderTarget(e),c.render(f,ma)}}function Om(i){const t=[],e=[],n=[];let r=i;const s=i-Mr+1+Kc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-Mr?c=Kc[o-i+Mr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],m=6,v=6,g=3,d=2,p=1,M=new Float32Array(g*v*m),x=new Float32Array(d*v*m),_=new Float32Array(p*v*m);for(let E=0;E<m;E++){const D=E%3*2/3-1,I=E>2?0:-1,b=[D,I,0,D+2/3,I,0,D+2/3,I+1,0,D,I,0,D+2/3,I+1,0,D,I+1,0];M.set(b,g*v*E),x.set(u,d*v*E);const w=[E,E,E,E,E,E];_.set(w,p*v*E)}const y=new ye;y.setAttribute("position",new Ge(M,g)),y.setAttribute("uv",new Ge(x,d)),y.setAttribute("faceIndex",new Ge(_,p)),t.push(y),r>Mr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ef(i,t,e){const n=new ci(i,t,e);return n.texture.mapping=wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function Bm(i,t,e){const n=new Float32Array(Gi),r=new j(0,1,0);return new Fe({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function nf(){return new Fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function rf(){return new Fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Zl(){return`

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
	`}function zm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===za||c===ka,h=c===Rr||c===Cr;if(l||h){let f=t.get(a);const u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new tf(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const m=a.image;return l&&m&&m.height>0||h&&m&&r(m)?(e===null&&(e=new tf(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function km(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&ys("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Vm(i,t,e,n){const r={},s=new WeakMap;function o(f){const u=f.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete r[u.id];const m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(f){const u=f.attributes;for(const m in u)t.update(u[m],i.ARRAY_BUFFER)}function l(f){const u=[],m=f.index,v=f.attributes.position;let g=0;if(m!==null){const M=m.array;g=m.version;for(let x=0,_=M.length;x<_;x+=3){const y=M[x+0],E=M[x+1],D=M[x+2];u.push(y,E,E,D,D,y)}}else if(v!==void 0){const M=v.array;g=v.version;for(let x=0,_=M.length/3-1;x<_;x+=3){const y=x+0,E=x+1,D=x+2;u.push(y,E,E,D,D,y)}}else return;const d=new(Zf(u)?Qf:Ul)(u,1);d.version=g;const p=s.get(f);p&&t.remove(p),s.set(f,d)}function h(f){const u=s.get(f);if(u){const m=f.index;m!==null&&u.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Hm(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,m){i.drawElements(n,m,s,u*o),e.update(m,n,1)}function l(u,m,v){v!==0&&(i.drawElementsInstanced(n,m,s,u*o,v),e.update(m,n,v))}function h(u,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,u,0,v);let d=0;for(let p=0;p<v;p++)d+=m[p];e.update(d,n,1)}function f(u,m,v,g){if(v===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<u.length;p++)l(u[p]/o,m[p],g[p]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,s,u,0,g,0,v);let p=0;for(let M=0;M<v;M++)p+=m[M]*g[M];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Gm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function Wm(i,t,e){const n=new WeakMap,r=new se;function s(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==f){let b=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let _=a.attributes.position.count*x,y=1;_>t.maxTextureSize&&(y=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const E=new Float32Array(_*y*4*f),D=new $f(E,_,y,f);D.type=Un,D.needsUpdate=!0;const I=x*4;for(let w=0;w<f;w++){const P=d[w],A=p[w],C=M[w],z=_*y*4*w;for(let N=0;N<P.count;N++){const F=N*I;m===!0&&(r.fromBufferAttribute(P,N),E[z+F+0]=r.x,E[z+F+1]=r.y,E[z+F+2]=r.z,E[z+F+3]=0),v===!0&&(r.fromBufferAttribute(A,N),E[z+F+4]=r.x,E[z+F+5]=r.y,E[z+F+6]=r.z,E[z+F+7]=0),g===!0&&(r.fromBufferAttribute(C,N),E[z+F+8]=r.x,E[z+F+9]=r.y,E[z+F+10]=r.z,E[z+F+11]=C.itemSize===4?r.w:1)}}u={count:f,texture:D,size:new Ht(_,y)},n.set(a,u),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const v=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function Xm(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return f}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const dh=new Ne,sf=new Vl(1,1),ph=new $f,mh=new Vu,gh=new nh,of=[],af=[],lf=new Float32Array(16),cf=new Float32Array(9),ff=new Float32Array(4);function zr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=of[r];if(s===void 0&&(s=new Float32Array(r),of[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Po(i,t){let e=af[t];e===void 0&&(e=new Int32Array(t),af[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;ff.set(n),i.uniformMatrix2fv(this.addr,!1,ff),De(e,n)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;cf.set(n),i.uniformMatrix3fv(this.addr,!1,cf),De(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Pe(e,n))return;lf.set(n),i.uniformMatrix4fv(this.addr,!1,lf),De(e,n)}}function Qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function ig(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function og(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function ag(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(sf.compareFunction=jf,s=sf):s=dh,e.setTexture2D(t||s,r)}function lg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||mh,r)}function cg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||gh,r)}function fg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||ph,r)}function hg(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return jm;case 35666:return Zm;case 35674:return $m;case 35675:return Km;case 35676:return Jm;case 5124:case 35670:return Qm;case 35667:case 35671:return tg;case 35668:case 35672:return eg;case 35669:case 35673:return ng;case 5125:return ig;case 36294:return rg;case 36295:return sg;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return fg}}function ug(i,t){i.uniform1fv(this.addr,t)}function dg(i,t){const e=zr(t,this.size,2);i.uniform2fv(this.addr,e)}function pg(i,t){const e=zr(t,this.size,3);i.uniform3fv(this.addr,e)}function mg(i,t){const e=zr(t,this.size,4);i.uniform4fv(this.addr,e)}function gg(i,t){const e=zr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function _g(i,t){const e=zr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vg(i,t){const e=zr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xg(i,t){i.uniform1iv(this.addr,t)}function yg(i,t){i.uniform2iv(this.addr,t)}function Mg(i,t){i.uniform3iv(this.addr,t)}function Sg(i,t){i.uniform4iv(this.addr,t)}function bg(i,t){i.uniform1uiv(this.addr,t)}function Eg(i,t){i.uniform2uiv(this.addr,t)}function wg(i,t){i.uniform3uiv(this.addr,t)}function Tg(i,t){i.uniform4uiv(this.addr,t)}function Ag(i,t,e){const n=this.cache,r=t.length,s=Po(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||dh,s[o])}function Rg(i,t,e){const n=this.cache,r=t.length,s=Po(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||mh,s[o])}function Cg(i,t,e){const n=this.cache,r=t.length,s=Po(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||gh,s[o])}function Pg(i,t,e){const n=this.cache,r=t.length,s=Po(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||ph,s[o])}function Dg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return _g;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return Mg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Eg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dg(e.type)}}class Ug{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const ya=/(\w+)(\])?(\[|\.)?/g;function hf(i,t){i.seq.push(t),i.map[t.id]=t}function Ng(i,t,e){const n=i.name,r=n.length;for(ya.lastIndex=0;;){const s=ya.exec(n),o=ya.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){hf(e,l===void 0?new Ig(a,i,t):new Lg(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Ug(a),hf(e,f)),e=f}}}class uo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Ng(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function uf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Fg=37297;let Og=0;function Bg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const df=new jt;function zg(i){re._getMatrix(df,re.workingColorSpace,i);const t=`mat3( ${df.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Bg(i.getShaderSource(t),a)}else return s}function kg(i,t){const e=zg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Vg(i,t){let e;switch(t){case Jh:e="Linear";break;case Qh:e="Reinhard";break;case tu:e="Cineon";break;case eu:e="ACESFilmic";break;case iu:e="AgX";break;case ru:e="Neutral";break;case nu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new j;function Hg(){re.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cs).join(`
`)}function Wg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function cs(i){return i!==""}function mf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(i){return i.replace(qg,jg)}const Yg=new Map;function jg(i,t){let e=$t[t];if(e===void 0){const n=Yg.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}const Zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(Zg,$g)}function $g(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function vf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Kg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Of?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Rr:case Cr:t="ENVMAP_TYPE_CUBE";break;case wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Cr:t="ENVMAP_MODE_REFRACTION";break}return t}function t1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bf:t="ENVMAP_BLENDING_MULTIPLY";break;case $h:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function e1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function n1(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Kg(e),l=Jg(e),h=Qg(e),f=t1(e),u=e1(e),m=Gg(e),v=Wg(s),g=r.createProgram();let d,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(cs).join(`
`),d.length>0&&(d+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(cs).join(`
`),p.length>0&&(p+=`
`)):(d=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cs).join(`
`),p=[vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?$t.tonemapping_pars_fragment:"",e.toneMapping!==Si?Vg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,kg("linearToOutputTexel",e.outputColorSpace),Hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cs).join(`
`)),o=xl(o),o=mf(o,e),o=gf(o,e),a=xl(a),a=mf(a,e),a=gf(a,e),o=_f(o),a=_f(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,p=["#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+d+o,_=M+p+a,y=uf(r,r.VERTEX_SHADER,x),E=uf(r,r.FRAGMENT_SHADER,_);r.attachShader(g,y),r.attachShader(g,E),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function D(P){if(i.debug.checkShaderErrors){const A=r.getProgramInfoLog(g)||"",C=r.getShaderInfoLog(y)||"",z=r.getShaderInfoLog(E)||"",N=A.trim(),F=C.trim(),k=z.trim();let R=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(R=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,y,E);else{const q=pf(r,y,"vertex"),K=pf(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+q+`
`+K)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(F===""||k==="")&&(G=!1);G&&(P.diagnostics={runnable:R,programLog:N,vertexShader:{log:F,prefix:d},fragmentShader:{log:k,prefix:p}})}r.deleteShader(y),r.deleteShader(E),I=new uo(r,g),b=Xg(r,g)}let I;this.getUniforms=function(){return I===void 0&&D(this),I};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(g,Fg)),w},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Og++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}let i1=0;class r1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s1(t),e.set(t,n)),n}}class s1{constructor(t){this.id=i1++,this.code=t,this.usedTimes=0}}function o1(i,t,e,n,r,s,o){const a=new Kf,c=new r1,l=new Set,h=[],f=r.logarithmicDepthBuffer,u=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function d(b,w,P,A,C){const z=A.fog,N=C.geometry,F=b.isMeshStandardMaterial?A.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||F),R=k&&k.mapping===wo?k.image.height:null,G=v[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=q!==void 0?q.length:0;let ft=0;N.morphAttributes.position!==void 0&&(ft=1),N.morphAttributes.normal!==void 0&&(ft=2),N.morphAttributes.color!==void 0&&(ft=3);let ut,pt,ot,Q;if(G){const ee=Wn[G];ut=ee.vertexShader,pt=ee.fragmentShader}else ut=b.vertexShader,pt=b.fragmentShader,c.update(b),ot=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);const rt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),W=C.isInstancedMesh===!0,B=C.isBatchedMesh===!0,O=!!b.map,st=!!b.matcap,S=!!k,H=!!b.aoMap,X=!!b.lightMap,$=!!b.bumpMap,et=!!b.normalMap,vt=!!b.displacementMap,ht=!!b.emissiveMap,at=!!b.metalnessMap,xt=!!b.roughnessMap,Ct=b.anisotropy>0,U=b.clearcoat>0,T=b.dispersion>0,J=b.iridescence>0,V=b.sheen>0,Y=b.transmission>0,tt=Ct&&!!b.anisotropyMap,mt=U&&!!b.clearcoatMap,_t=U&&!!b.clearcoatNormalMap,Pt=U&&!!b.clearcoatRoughnessMap,Nt=J&&!!b.iridescenceMap,Mt=J&&!!b.iridescenceThicknessMap,Et=V&&!!b.sheenColorMap,kt=V&&!!b.sheenRoughnessMap,Ft=!!b.specularMap,Tt=!!b.specularColorMap,qt=!!b.specularIntensityMap,Z=Y&&!!b.transmissionMap,St=Y&&!!b.thicknessMap,wt=!!b.gradientMap,Dt=!!b.alphaMap,yt=b.alphaTest>0,gt=!!b.alphaHash,It=!!b.extensions;let Xt=Si;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const fe={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:pt,defines:b.defines,customVertexShaderID:ot,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:B,batchingColor:B&&C._colorsTexture!==null,instancing:W,instancingColor:W&&C.instanceColor!==null,instancingMorph:W&&C.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Pr,alphaToCoverage:!!b.alphaToCoverage,map:O,matcap:st,envMap:S,envMapMode:S&&k.mapping,envMapCubeUVHeight:R,aoMap:H,lightMap:X,bumpMap:$,normalMap:et,displacementMap:u&&vt,emissiveMap:ht,normalMapObjectSpace:et&&b.normalMapType===fu,normalMapTangentSpace:et&&b.normalMapType===Yf,metalnessMap:at,roughnessMap:xt,anisotropy:Ct,anisotropyMap:tt,clearcoat:U,clearcoatMap:mt,clearcoatNormalMap:_t,clearcoatRoughnessMap:Pt,dispersion:T,iridescence:J,iridescenceMap:Nt,iridescenceThicknessMap:Mt,sheen:V,sheenColorMap:Et,sheenRoughnessMap:kt,specularMap:Ft,specularColorMap:Tt,specularIntensityMap:qt,transmission:Y,transmissionMap:Z,thicknessMap:St,gradientMap:wt,opaque:b.transparent===!1&&b.blending===Mi&&b.alphaToCoverage===!1,alphaMap:Dt,alphaTest:yt,alphaHash:gt,combine:b.combine,mapUv:O&&g(b.map.channel),aoMapUv:H&&g(b.aoMap.channel),lightMapUv:X&&g(b.lightMap.channel),bumpMapUv:$&&g(b.bumpMap.channel),normalMapUv:et&&g(b.normalMap.channel),displacementMapUv:vt&&g(b.displacementMap.channel),emissiveMapUv:ht&&g(b.emissiveMap.channel),metalnessMapUv:at&&g(b.metalnessMap.channel),roughnessMapUv:xt&&g(b.roughnessMap.channel),anisotropyMapUv:tt&&g(b.anisotropyMap.channel),clearcoatMapUv:mt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:_t&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:kt&&g(b.sheenRoughnessMap.channel),specularMapUv:Ft&&g(b.specularMap.channel),specularColorMapUv:Tt&&g(b.specularColorMap.channel),specularIntensityMapUv:qt&&g(b.specularIntensityMap.channel),transmissionMapUv:Z&&g(b.transmissionMap.channel),thicknessMapUv:St&&g(b.thicknessMap.channel),alphaMapUv:Dt&&g(b.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(et||Ct),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(O||Dt),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:dt,skinning:C.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:ft,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:O&&b.map.isVideoTexture===!0&&re.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:ht&&b.emissiveMap.isVideoTexture===!0&&re.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ae,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)w.push(P),w.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(M(w,b),x(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function M(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function x(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const w=v[b.type];let P;if(w){const A=Wn[w];P=td.clone(A.uniforms)}else P=b.uniforms;return P}function y(b,w){let P;for(let A=0,C=h.length;A<C;A++){const z=h[A];if(z.cacheKey===w){P=z,++P.usedTimes;break}}return P===void 0&&(P=new n1(i,w,b,s),h.push(P)),P}function E(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function D(b){c.remove(b)}function I(){c.dispose()}return{getParameters:d,getProgramCacheKey:p,getUniforms:_,acquireProgram:y,releaseProgram:E,releaseShaderCache:D,programs:h,dispose:I}}function a1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function l1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yf(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,u,m,v,g,d){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:m,groupOrder:v,renderOrder:f.renderOrder,z:g,group:d},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=m,p.groupOrder=v,p.renderOrder=f.renderOrder,p.z=g,p.group=d),t++,p}function a(f,u,m,v,g,d){const p=o(f,u,m,v,g,d);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):e.push(p)}function c(f,u,m,v,g,d){const p=o(f,u,m,v,g,d);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||l1),n.length>1&&n.sort(u||xf),r.length>1&&r.sort(u||xf)}function h(){for(let f=t,u=i.length;f<u;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function c1(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new yf,i.set(n,[o])):r>=s.length?(o=new yf,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function f1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new j,color:new Ot};break;case"SpotLight":e={position:new j,direction:new j,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new j,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new j,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new j,halfWidth:new j,halfHeight:new j};break}return i[t.id]=e,e}}}function h1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let u1=0;function d1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function p1(i){const t=new f1,e=h1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new j);const r=new j,s=new Yt,o=new Yt;function a(l){let h=0,f=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,v=0,g=0,d=0,p=0,M=0,x=0,_=0,y=0,E=0,D=0;l.sort(d1);for(let b=0,w=l.length;b<w;b++){const P=l[b],A=P.color,C=P.intensity,z=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=A.r*C,f+=A.g*C,u+=A.b*C;else if(P.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(P.sh.coefficients[F],C);D++}else if(P.isDirectionalLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const k=P.shadow,R=e.get(P);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.directionalShadow[m]=R,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=P.shadow.matrix,M++}n.directional[m]=F,m++}else if(P.isSpotLight){const F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(A).multiplyScalar(C),F.distance=z,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,n.spot[g]=F;const k=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,k.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[g]=k.matrix,P.castShadow){const R=e.get(P);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,n.spotShadow[g]=R,n.spotShadowMap[g]=N,_++}g++}else if(P.isRectAreaLight){const F=t.get(P);F.color.copy(A).multiplyScalar(C),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),n.rectArea[d]=F,d++}else if(P.isPointLight){const F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const k=P.shadow,R=e.get(P);R.shadowIntensity=k.intensity,R.shadowBias=k.bias,R.shadowNormalBias=k.normalBias,R.shadowRadius=k.radius,R.shadowMapSize=k.mapSize,R.shadowCameraNear=k.camera.near,R.shadowCameraFar=k.camera.far,n.pointShadow[v]=R,n.pointShadowMap[v]=N,n.pointShadowMatrix[v]=P.shadow.matrix,x++}n.point[v]=F,v++}else if(P.isHemisphereLight){const F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(C),F.groundColor.copy(P.groundColor).multiplyScalar(C),n.hemi[p]=F,p++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;const I=n.hash;(I.directionalLength!==m||I.pointLength!==v||I.spotLength!==g||I.rectAreaLength!==d||I.hemiLength!==p||I.numDirectionalShadows!==M||I.numPointShadows!==x||I.numSpotShadows!==_||I.numSpotMaps!==y||I.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=g,n.rectArea.length=d,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+y-E,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=D,I.directionalLength=m,I.pointLength=v,I.spotLength=g,I.rectAreaLength=d,I.hemiLength=p,I.numDirectionalShadows=M,I.numPointShadows=x,I.numSpotShadows=_,I.numSpotMaps=y,I.numLightProbes=D,n.version=u1++)}function c(l,h){let f=0,u=0,m=0,v=0,g=0;const d=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[f];_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),f++}else if(x.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),_.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(d),m++}else if(x.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),o.identity(),s.copy(x.matrixWorld),s.premultiply(d),o.extractRotation(s),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){const _=n.point[u];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(d),u++}else if(x.isHemisphereLight){const _=n.hemi[g];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(d),g++}}}return{setup:a,setupView:c,state:n}}function Mf(i){const t=new p1(i),e=[],n=[];function r(h){l.camera=h,e.length=0,n.length=0}function s(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function m1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Mf(i),t.set(r,[a])):s>=o.length?(a=new Mf(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const g1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_1=`uniform sampler2D shadow_pass;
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
}`;function v1(i,t,e){let n=new Bl;const r=new Ht,s=new Ht,o=new se,a=new Md({depthPacking:cu}),c=new Sd,l={},h=e.maxTextureSize,f={[bi]:He,[He]:bi,[Ae]:Ae},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:g1,fragmentShader:_1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new ye;v.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new pe(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(E,D,I){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||E.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),A=i.state;A.setBlending(ai),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);const C=p!==ni&&this.type===ni,z=p===ni&&this.type!==ni;for(let N=0,F=E.length;N<F;N++){const k=E[N],R=k.shadow;if(R===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;r.copy(R.mapSize);const G=R.getFrameExtents();if(r.multiply(G),s.copy(R.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,R.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,R.mapSize.y=s.y)),R.map===null||C===!0||z===!0){const K=this.type!==ni?{minFilter:hn,magFilter:hn}:{};R.map!==null&&R.map.dispose(),R.map=new ci(r.x,r.y,K),R.map.texture.name=k.name+".shadowMap",R.camera.updateProjectionMatrix()}i.setRenderTarget(R.map),i.clear();const q=R.getViewportCount();for(let K=0;K<q;K++){const ft=R.getViewport(K);o.set(s.x*ft.x,s.y*ft.y,s.x*ft.z,s.y*ft.w),A.viewport(o),R.updateMatrices(k,K),n=R.getFrustum(),_(D,I,R.camera,k,this.type)}R.isPointLightShadow!==!0&&this.type===ni&&M(R,I),R.needsUpdate=!1}p=this.type,d.needsUpdate=!1,i.setRenderTarget(b,w,P)};function M(E,D){const I=t.update(g);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ci(r.x,r.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(D,null,I,u,g,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(D,null,I,m,g,null)}function x(E,D,I,b){let w=null;const P=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)w=P;else if(w=I.isPointLight===!0?c:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){const A=w.uuid,C=D.uuid;let z=l[A];z===void 0&&(z={},l[A]=z);let N=z[C];N===void 0&&(N=w.clone(),z[C]=N,D.addEventListener("dispose",y)),w=N}if(w.visible=D.visible,w.wireframe=D.wireframe,b===ni?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:f[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const A=i.properties.get(w);A.light=I}return w}function _(E,D,I,b,w){if(E.visible===!1)return;if(E.layers.test(D.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);const C=t.update(E),z=E.material;if(Array.isArray(z)){const N=C.groups;for(let F=0,k=N.length;F<k;F++){const R=N[F],G=z[R.materialIndex];if(G&&G.visible){const q=x(E,G,b,w);E.onBeforeShadow(i,E,D,I,C,q,R),i.renderBufferDirect(I,null,C,q,E,R),E.onAfterShadow(i,E,D,I,C,q,R)}}}else if(z.visible){const N=x(E,z,b,w);E.onBeforeShadow(i,E,D,I,C,N,null),i.renderBufferDirect(I,null,C,N,E,null),E.onAfterShadow(i,E,D,I,C,N,null)}}const A=E.children;for(let C=0,z=A.length;C<z;C++)_(A[C],D,I,b,w)}function y(E){E.target.removeEventListener("dispose",y);for(const I in l){const b=l[I],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const x1={[Ia]:La,[Ua]:Oa,[Na]:Ba,[Ar]:Fa,[La]:Ia,[Oa]:Ua,[Ba]:Na,[Fa]:Ar};function y1(i,t){function e(){let Z=!1;const St=new se;let wt=null;const Dt=new se(0,0,0,0);return{setMask:function(yt){wt!==yt&&!Z&&(i.colorMask(yt,yt,yt,yt),wt=yt)},setLocked:function(yt){Z=yt},setClear:function(yt,gt,It,Xt,fe){fe===!0&&(yt*=Xt,gt*=Xt,It*=Xt),St.set(yt,gt,It,Xt),Dt.equals(St)===!1&&(i.clearColor(yt,gt,It,Xt),Dt.copy(St))},reset:function(){Z=!1,wt=null,Dt.set(-1,0,0,0)}}}function n(){let Z=!1,St=!1,wt=null,Dt=null,yt=null;return{setReversed:function(gt){if(St!==gt){const It=t.get("EXT_clip_control");gt?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),St=gt;const Xt=yt;yt=null,this.setClear(Xt)}},getReversed:function(){return St},setTest:function(gt){gt?rt(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(gt){wt!==gt&&!Z&&(i.depthMask(gt),wt=gt)},setFunc:function(gt){if(St&&(gt=x1[gt]),Dt!==gt){switch(gt){case Ia:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Ua:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Dt=gt}},setLocked:function(gt){Z=gt},setClear:function(gt){yt!==gt&&(St&&(gt=1-gt),i.clearDepth(gt),yt=gt)},reset:function(){Z=!1,wt=null,Dt=null,yt=null,St=!1}}}function r(){let Z=!1,St=null,wt=null,Dt=null,yt=null,gt=null,It=null,Xt=null,fe=null;return{setTest:function(ee){Z||(ee?rt(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(ee){St!==ee&&!Z&&(i.stencilMask(ee),St=ee)},setFunc:function(ee,Sn,tn){(wt!==ee||Dt!==Sn||yt!==tn)&&(i.stencilFunc(ee,Sn,tn),wt=ee,Dt=Sn,yt=tn)},setOp:function(ee,Sn,tn){(gt!==ee||It!==Sn||Xt!==tn)&&(i.stencilOp(ee,Sn,tn),gt=ee,It=Sn,Xt=tn)},setLocked:function(ee){Z=ee},setClear:function(ee){fe!==ee&&(i.clearStencil(ee),fe=ee)},reset:function(){Z=!1,St=null,wt=null,Dt=null,yt=null,gt=null,It=null,Xt=null,fe=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let h={},f={},u=new WeakMap,m=[],v=null,g=!1,d=null,p=null,M=null,x=null,_=null,y=null,E=null,D=new Ot(0,0,0),I=0,b=!1,w=null,P=null,A=null,C=null,z=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,k=0;const R=i.getParameter(i.VERSION);R.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(R)[1]),F=k>=1):R.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),F=k>=2);let G=null,q={};const K=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),ut=new se().fromArray(K),pt=new se().fromArray(ft);function ot(Z,St,wt,Dt){const yt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(Z,gt),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<wt;It++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Dt,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(St+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return gt}const Q={};Q[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Ar),$(!1),et(ec),rt(i.CULL_FACE),H(ai);function rt(Z){h[Z]!==!0&&(i.enable(Z),h[Z]=!0)}function dt(Z){h[Z]!==!1&&(i.disable(Z),h[Z]=!1)}function W(Z,St){return f[Z]!==St?(i.bindFramebuffer(Z,St),f[Z]=St,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=St),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=St),!0):!1}function B(Z,St){let wt=m,Dt=!1;if(Z){wt=u.get(St),wt===void 0&&(wt=[],u.set(St,wt));const yt=Z.textures;if(wt.length!==yt.length||wt[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,It=yt.length;gt<It;gt++)wt[gt]=i.COLOR_ATTACHMENT0+gt;wt.length=yt.length,Dt=!0}}else wt[0]!==i.BACK&&(wt[0]=i.BACK,Dt=!0);Dt&&i.drawBuffers(wt)}function O(Z){return v!==Z?(i.useProgram(Z),v=Z,!0):!1}const st={[Vi]:i.FUNC_ADD,[Lh]:i.FUNC_SUBTRACT,[Uh]:i.FUNC_REVERSE_SUBTRACT};st[Nh]=i.MIN,st[Fh]=i.MAX;const S={[Oh]:i.ZERO,[Bh]:i.ONE,[zh]:i.SRC_COLOR,[Pa]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Hh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Zh]:i.ONE_MINUS_CONSTANT_ALPHA};function H(Z,St,wt,Dt,yt,gt,It,Xt,fe,ee){if(Z===ai){g===!0&&(dt(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),Z!==Ih){if(Z!==d||ee!==b){if((p!==Vi||_!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,_=Vi),ee)switch(Z){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case On:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}M=null,x=null,y=null,E=null,D.set(0,0,0),I=0,d=Z,b=ee}return}yt=yt||St,gt=gt||wt,It=It||Dt,(St!==p||yt!==_)&&(i.blendEquationSeparate(st[St],st[yt]),p=St,_=yt),(wt!==M||Dt!==x||gt!==y||It!==E)&&(i.blendFuncSeparate(S[wt],S[Dt],S[gt],S[It]),M=wt,x=Dt,y=gt,E=It),(Xt.equals(D)===!1||fe!==I)&&(i.blendColor(Xt.r,Xt.g,Xt.b,fe),D.copy(Xt),I=fe),d=Z,b=!1}function X(Z,St){Z.side===Ae?dt(i.CULL_FACE):rt(i.CULL_FACE);let wt=Z.side===He;St&&(wt=!wt),$(wt),Z.blending===Mi&&Z.transparent===!1?H(ai):H(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),s.setMask(Z.colorWrite);const Dt=Z.stencilWrite;a.setTest(Dt),Dt&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),ht(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(Z){w!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),w=Z)}function et(Z){Z!==Ch?(rt(i.CULL_FACE),Z!==P&&(Z===ec?i.cullFace(i.BACK):Z===Ph?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),P=Z}function vt(Z){Z!==A&&(F&&i.lineWidth(Z),A=Z)}function ht(Z,St,wt){Z?(rt(i.POLYGON_OFFSET_FILL),(C!==St||z!==wt)&&(i.polygonOffset(St,wt),C=St,z=wt)):dt(i.POLYGON_OFFSET_FILL)}function at(Z){Z?rt(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function xt(Z){Z===void 0&&(Z=i.TEXTURE0+N-1),G!==Z&&(i.activeTexture(Z),G=Z)}function Ct(Z,St,wt){wt===void 0&&(G===null?wt=i.TEXTURE0+N-1:wt=G);let Dt=q[wt];Dt===void 0&&(Dt={type:void 0,texture:void 0},q[wt]=Dt),(Dt.type!==Z||Dt.texture!==St)&&(G!==wt&&(i.activeTexture(wt),G=wt),i.bindTexture(Z,St||Q[Z]),Dt.type=Z,Dt.texture=St)}function U(){const Z=q[G];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function J(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function V(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Y(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function tt(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function mt(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function _t(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Pt(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Nt(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Mt(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Et(Z){ut.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),ut.copy(Z))}function kt(Z){pt.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),pt.copy(Z))}function Ft(Z,St){let wt=l.get(St);wt===void 0&&(wt=new WeakMap,l.set(St,wt));let Dt=wt.get(Z);Dt===void 0&&(Dt=i.getUniformBlockIndex(St,Z.name),wt.set(Z,Dt))}function Tt(Z,St){const Dt=l.get(St).get(Z);c.get(St)!==Dt&&(i.uniformBlockBinding(St,Dt,Z.__bindingPointIndex),c.set(St,Dt))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,q={},f={},u=new WeakMap,m=[],v=null,g=!1,d=null,p=null,M=null,x=null,_=null,y=null,E=null,D=new Ot(0,0,0),I=0,b=!1,w=null,P=null,A=null,C=null,z=null,ut.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:rt,disable:dt,bindFramebuffer:W,drawBuffers:B,useProgram:O,setBlending:H,setMaterial:X,setFlipSided:$,setCullFace:et,setLineWidth:vt,setPolygonOffset:ht,setScissorTest:at,activeTexture:xt,bindTexture:Ct,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:J,texImage2D:Nt,texImage3D:Mt,updateUBOMapping:Ft,uniformBlockBinding:Tt,texStorage2D:_t,texStorage3D:Pt,texSubImage2D:V,texSubImage3D:Y,compressedTexSubImage2D:tt,compressedTexSubImage3D:mt,scissor:Et,viewport:kt,reset:qt}}function M1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,h=new WeakMap;let f;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,T){return m?new OffscreenCanvas(U,T):xs("canvas")}function g(U,T,J){let V=1;const Y=Ct(U);if((Y.width>J||Y.height>J)&&(V=J/Math.max(Y.width,Y.height)),V<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const tt=Math.floor(V*Y.width),mt=Math.floor(V*Y.height);f===void 0&&(f=v(tt,mt));const _t=T?v(tt,mt):f;return _t.width=tt,_t.height=mt,_t.getContext("2d").drawImage(U,0,0,tt,mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+tt+"x"+mt+")."),_t}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),U;return U}function d(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function M(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(U,T,J,V,Y=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let tt=T;if(T===i.RED&&(J===i.FLOAT&&(tt=i.R32F),J===i.HALF_FLOAT&&(tt=i.R16F),J===i.UNSIGNED_BYTE&&(tt=i.R8)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(tt=i.R8UI),J===i.UNSIGNED_SHORT&&(tt=i.R16UI),J===i.UNSIGNED_INT&&(tt=i.R32UI),J===i.BYTE&&(tt=i.R8I),J===i.SHORT&&(tt=i.R16I),J===i.INT&&(tt=i.R32I)),T===i.RG&&(J===i.FLOAT&&(tt=i.RG32F),J===i.HALF_FLOAT&&(tt=i.RG16F),J===i.UNSIGNED_BYTE&&(tt=i.RG8)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(tt=i.RG8UI),J===i.UNSIGNED_SHORT&&(tt=i.RG16UI),J===i.UNSIGNED_INT&&(tt=i.RG32UI),J===i.BYTE&&(tt=i.RG8I),J===i.SHORT&&(tt=i.RG16I),J===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),J===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),J===i.UNSIGNED_INT&&(tt=i.RGB32UI),J===i.BYTE&&(tt=i.RGB8I),J===i.SHORT&&(tt=i.RGB16I),J===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),J===i.UNSIGNED_INT&&(tt=i.RGBA32UI),J===i.BYTE&&(tt=i.RGBA8I),J===i.SHORT&&(tt=i.RGBA16I),J===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){const mt=Y?go:re.getTransfer(V);J===i.FLOAT&&(tt=i.RGBA32F),J===i.HALF_FLOAT&&(tt=i.RGBA16F),J===i.UNSIGNED_BYTE&&(tt=mt===ue?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(U,T){let J;return U?T===null||T===Ei||T===gs?J=i.DEPTH24_STENCIL8:T===Un?J=i.DEPTH32F_STENCIL8:T===ms&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===gs?J=i.DEPTH_COMPONENT24:T===Un?J=i.DEPTH_COMPONENT32F:T===ms&&(J=i.DEPTH_COMPONENT16),J}function y(U,T){return d(U)===!0||U.isFramebufferTexture&&U.minFilter!==hn&&U.minFilter!==Ln?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function E(U){const T=U.target;T.removeEventListener("dispose",E),I(T),T.isVideoTexture&&h.delete(T)}function D(U){const T=U.target;T.removeEventListener("dispose",D),w(T)}function I(U){const T=n.get(U);if(T.__webglInit===void 0)return;const J=U.source,V=u.get(J);if(V){const Y=V[T.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&b(U),Object.keys(V).length===0&&u.delete(J)}n.remove(U)}function b(U){const T=n.get(U);i.deleteTexture(T.__webglTexture);const J=U.source,V=u.get(J);delete V[T.__cacheKey],o.memory.textures--}function w(U){const T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(T.__webglFramebuffer[V]))for(let Y=0;Y<T.__webglFramebuffer[V].length;Y++)i.deleteFramebuffer(T.__webglFramebuffer[V][Y]);else i.deleteFramebuffer(T.__webglFramebuffer[V]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[V])}else{if(Array.isArray(T.__webglFramebuffer))for(let V=0;V<T.__webglFramebuffer.length;V++)i.deleteFramebuffer(T.__webglFramebuffer[V]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let V=0;V<T.__webglColorRenderbuffer.length;V++)T.__webglColorRenderbuffer[V]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[V]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const J=U.textures;for(let V=0,Y=J.length;V<Y;V++){const tt=n.get(J[V]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),o.memory.textures--),n.remove(J[V])}n.remove(U)}let P=0;function A(){P=0}function C(){const U=P;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),P+=1,U}function z(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function N(U,T){const J=n.get(U);if(U.isVideoTexture&&at(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&J.__version!==U.version){const V=U.image;if(V===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(V.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(J,U,T);return}}else U.isExternalTexture&&(J.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function F(U,T){const J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Q(J,U,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function k(U,T){const J=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){Q(J,U,T);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function R(U,T){const J=n.get(U);if(U.version>0&&J.__version!==U.version){rt(J,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}const G={[ps]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Va]:i.MIRRORED_REPEAT},q={[hn]:i.NEAREST,[ou]:i.NEAREST_MIPMAP_NEAREST,[Ts]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[No]:i.LINEAR_MIPMAP_NEAREST,[yi]:i.LINEAR_MIPMAP_LINEAR},K={[hu]:i.NEVER,[_u]:i.ALWAYS,[uu]:i.LESS,[jf]:i.LEQUAL,[du]:i.EQUAL,[gu]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function ft(U,T){if(T.type===Un&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ln||T.magFilter===No||T.magFilter===Ts||T.magFilter===yi||T.minFilter===Ln||T.minFilter===No||T.minFilter===Ts||T.minFilter===yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,q[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,q[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,K[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Ts&&T.minFilter!==yi||T.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ut(U,T){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",E));const V=T.source;let Y=u.get(V);Y===void 0&&(Y={},u.set(V,Y));const tt=z(T);if(tt!==U.__cacheKey){Y[tt]===void 0&&(Y[tt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),Y[tt].usedTimes++;const mt=Y[U.__cacheKey];mt!==void 0&&(Y[U.__cacheKey].usedTimes--,mt.usedTimes===0&&b(T)),U.__cacheKey=tt,U.__webglTexture=Y[tt].texture}return J}function pt(U,T,J){return Math.floor(Math.floor(U/J)/T)}function ot(U,T,J,V){const tt=U.updateRanges;if(tt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,V,T.data);else{tt.sort((Mt,Et)=>Mt.start-Et.start);let mt=0;for(let Mt=1;Mt<tt.length;Mt++){const Et=tt[mt],kt=tt[Mt],Ft=Et.start+Et.count,Tt=pt(kt.start,T.width,4),qt=pt(Et.start,T.width,4);kt.start<=Ft+1&&Tt===qt&&pt(kt.start+kt.count-1,T.width,4)===Tt?Et.count=Math.max(Et.count,kt.start+kt.count-Et.start):(++mt,tt[mt]=kt)}tt.length=mt+1;const _t=i.getParameter(i.UNPACK_ROW_LENGTH),Pt=i.getParameter(i.UNPACK_SKIP_PIXELS),Nt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Mt=0,Et=tt.length;Mt<Et;Mt++){const kt=tt[Mt],Ft=Math.floor(kt.start/4),Tt=Math.ceil(kt.count/4),qt=Ft%T.width,Z=Math.floor(Ft/T.width),St=Tt,wt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),e.texSubImage2D(i.TEXTURE_2D,0,qt,Z,St,wt,J,V,T.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,_t),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function Q(U,T,J){let V=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(V=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(V=i.TEXTURE_3D);const Y=ut(U,T),tt=T.source;e.bindTexture(V,U.__webglTexture,i.TEXTURE0+J);const mt=n.get(tt);if(tt.version!==mt.__version||Y===!0){e.activeTexture(i.TEXTURE0+J);const _t=re.getPrimaries(re.workingColorSpace),Pt=T.colorSpace===si?null:re.getPrimaries(T.colorSpace),Nt=T.colorSpace===si||_t===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let Mt=g(T.image,!1,r.maxTextureSize);Mt=xt(T,Mt);const Et=s.convert(T.format,T.colorSpace),kt=s.convert(T.type);let Ft=x(T.internalFormat,Et,kt,T.colorSpace,T.isVideoTexture);ft(V,T);let Tt;const qt=T.mipmaps,Z=T.isVideoTexture!==!0,St=mt.__version===void 0||Y===!0,wt=tt.dataReady,Dt=y(T,Mt);if(T.isDepthTexture)Ft=_(T.format===vs,T.type),St&&(Z?e.texStorage2D(i.TEXTURE_2D,1,Ft,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Et,kt,null));else if(T.isDataTexture)if(qt.length>0){Z&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,qt[0].width,qt[0].height);for(let yt=0,gt=qt.length;yt<gt;yt++)Tt=qt[yt],Z?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Ft,Tt.width,Tt.height,0,Et,kt,Tt.data);T.generateMipmaps=!1}else Z?(St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,Mt.width,Mt.height),wt&&ot(T,Mt,Et,kt)):e.texImage2D(i.TEXTURE_2D,0,Ft,Mt.width,Mt.height,0,Et,kt,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Z&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ft,qt[0].width,qt[0].height,Mt.depth);for(let yt=0,gt=qt.length;yt<gt;yt++)if(Tt=qt[yt],T.format!==xn)if(Et!==null)if(Z){if(wt)if(T.layerUpdates.size>0){const It=$c(Tt.width,Tt.height,T.format,T.type);for(const Xt of T.layerUpdates){const fe=Tt.data.subarray(Xt*It/Tt.data.BYTES_PER_ELEMENT,(Xt+1)*It/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Xt,Tt.width,Tt.height,1,Et,fe)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,Mt.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,Ft,Tt.width,Tt.height,Mt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?wt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,Tt.width,Tt.height,Mt.depth,Et,kt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,Ft,Tt.width,Tt.height,Mt.depth,0,Et,kt,Tt.data)}else{Z&&St&&e.texStorage2D(i.TEXTURE_2D,Dt,Ft,qt[0].width,qt[0].height);for(let yt=0,gt=qt.length;yt<gt;yt++)Tt=qt[yt],T.format!==xn?Et!==null?Z?wt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,Ft,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,yt,Ft,Tt.width,Tt.height,0,Et,kt,Tt.data)}else if(T.isDataArrayTexture)if(Z){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,Ft,Mt.width,Mt.height,Mt.depth),wt)if(T.layerUpdates.size>0){const yt=$c(Mt.width,Mt.height,T.format,T.type);for(const gt of T.layerUpdates){const It=Mt.data.subarray(gt*yt/Mt.data.BYTES_PER_ELEMENT,(gt+1)*yt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,gt,Mt.width,Mt.height,1,Et,kt,It)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,kt,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,Mt.width,Mt.height,Mt.depth,0,Et,kt,Mt.data);else if(T.isData3DTexture)Z?(St&&e.texStorage3D(i.TEXTURE_3D,Dt,Ft,Mt.width,Mt.height,Mt.depth),wt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,kt,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,Mt.width,Mt.height,Mt.depth,0,Et,kt,Mt.data);else if(T.isFramebufferTexture){if(St)if(Z)e.texStorage2D(i.TEXTURE_2D,Dt,Ft,Mt.width,Mt.height);else{let yt=Mt.width,gt=Mt.height;for(let It=0;It<Dt;It++)e.texImage2D(i.TEXTURE_2D,It,Ft,yt,gt,0,Et,kt,null),yt>>=1,gt>>=1}}else if(qt.length>0){if(Z&&St){const yt=Ct(qt[0]);e.texStorage2D(i.TEXTURE_2D,Dt,Ft,yt.width,yt.height)}for(let yt=0,gt=qt.length;yt<gt;yt++)Tt=qt[yt],Z?wt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Et,kt,Tt):e.texImage2D(i.TEXTURE_2D,yt,Ft,Et,kt,Tt);T.generateMipmaps=!1}else if(Z){if(St){const yt=Ct(Mt);e.texStorage2D(i.TEXTURE_2D,Dt,Ft,yt.width,yt.height)}wt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,Mt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,Et,kt,Mt);d(T)&&p(V),mt.__version=tt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function rt(U,T,J){if(T.image.length!==6)return;const V=ut(U,T),Y=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);const tt=n.get(Y);if(Y.version!==tt.__version||V===!0){e.activeTexture(i.TEXTURE0+J);const mt=re.getPrimaries(re.workingColorSpace),_t=T.colorSpace===si?null:re.getPrimaries(T.colorSpace),Pt=T.colorSpace===si||mt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Et=[];for(let gt=0;gt<6;gt++)!Nt&&!Mt?Et[gt]=g(T.image[gt],!0,r.maxCubemapSize):Et[gt]=Mt?T.image[gt].image:T.image[gt],Et[gt]=xt(T,Et[gt]);const kt=Et[0],Ft=s.convert(T.format,T.colorSpace),Tt=s.convert(T.type),qt=x(T.internalFormat,Ft,Tt,T.colorSpace),Z=T.isVideoTexture!==!0,St=tt.__version===void 0||V===!0,wt=Y.dataReady;let Dt=y(T,kt);ft(i.TEXTURE_CUBE_MAP,T);let yt;if(Nt){Z&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,qt,kt.width,kt.height);for(let gt=0;gt<6;gt++){yt=Et[gt].mipmaps;for(let It=0;It<yt.length;It++){const Xt=yt[It];T.format!==xn?Ft!==null?Z?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,0,0,Xt.width,Xt.height,Ft,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,qt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,0,0,Xt.width,Xt.height,Ft,Tt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It,qt,Xt.width,Xt.height,0,Ft,Tt,Xt.data)}}}else{if(yt=T.mipmaps,Z&&St){yt.length>0&&Dt++;const gt=Ct(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Dt,qt,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(Mt){Z?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Et[gt].width,Et[gt].height,Ft,Tt,Et[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,qt,Et[gt].width,Et[gt].height,0,Ft,Tt,Et[gt].data);for(let It=0;It<yt.length;It++){const fe=yt[It].image[gt].image;Z?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,0,0,fe.width,fe.height,Ft,Tt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,qt,fe.width,fe.height,0,Ft,Tt,fe.data)}}else{Z?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,Ft,Tt,Et[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,qt,Ft,Tt,Et[gt]);for(let It=0;It<yt.length;It++){const Xt=yt[It];Z?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,0,0,Ft,Tt,Xt.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,It+1,qt,Ft,Tt,Xt.image[gt])}}}d(T)&&p(i.TEXTURE_CUBE_MAP),tt.__version=Y.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function dt(U,T,J,V,Y,tt){const mt=s.convert(J.format,J.colorSpace),_t=s.convert(J.type),Pt=x(J.internalFormat,mt,_t,J.colorSpace),Nt=n.get(T),Mt=n.get(J);if(Mt.__renderTarget=T,!Nt.__hasExternalTextures){const Et=Math.max(1,T.width>>tt),kt=Math.max(1,T.height>>tt);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,tt,Pt,Et,kt,T.depth,0,mt,_t,null):e.texImage2D(Y,tt,Pt,Et,kt,0,mt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,V,Y,Mt.__webglTexture,0,vt(T)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,V,Y,Mt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(U,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){const V=T.depthTexture,Y=V&&V.isDepthTexture?V.type:null,tt=_(T.stencilBuffer,Y),mt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=vt(T);ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,tt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,tt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,tt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,U)}else{const V=T.textures;for(let Y=0;Y<V.length;Y++){const tt=V[Y],mt=s.convert(tt.format,tt.colorSpace),_t=s.convert(tt.type),Pt=x(tt.internalFormat,mt,_t,tt.colorSpace),Nt=vt(T);J&&ht(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Pt,T.width,T.height):ht(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const V=n.get(T.depthTexture);V.__renderTarget=T,(!V.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),N(T.depthTexture,0);const Y=V.__webglTexture,tt=vt(T);if(T.depthTexture.format===_s)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Y,0);else if(T.depthTexture.format===vs)ht(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function O(U){const T=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const V=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),V){const Y=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,V.removeEventListener("dispose",Y)};V.addEventListener("dispose",Y),T.__depthDisposeCallback=Y}T.__boundDepthTexture=V}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");const V=U.texture.mipmaps;V&&V.length>0?B(T.__webglFramebuffer[0],U):B(T.__webglFramebuffer,U)}else if(J){T.__webglDepthbuffer=[];for(let V=0;V<6;V++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[V]),T.__webglDepthbuffer[V]===void 0)T.__webglDepthbuffer[V]=i.createRenderbuffer(),W(T.__webglDepthbuffer[V],U,!1);else{const Y=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer[V];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,tt)}}else{const V=U.texture.mipmaps;if(V&&V.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),W(T.__webglDepthbuffer,U,!1);else{const Y=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,tt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(U,T,J){const V=n.get(U);T!==void 0&&dt(V.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&O(U)}function S(U){const T=U.texture,J=n.get(U),V=n.get(T);U.addEventListener("dispose",D);const Y=U.textures,tt=U.isWebGLCubeRenderTarget===!0,mt=Y.length>1;if(mt||(V.__webglTexture===void 0&&(V.__webglTexture=i.createTexture()),V.__version=T.version,o.memory.textures++),tt){J.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[_t]=[];for(let Pt=0;Pt<T.mipmaps.length;Pt++)J.__webglFramebuffer[_t][Pt]=i.createFramebuffer()}else J.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let _t=0;_t<T.mipmaps.length;_t++)J.__webglFramebuffer[_t]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(mt)for(let _t=0,Pt=Y.length;_t<Pt;_t++){const Nt=n.get(Y[_t]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ht(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let _t=0;_t<Y.length;_t++){const Pt=Y[_t];J.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[_t]);const Nt=s.convert(Pt.format,Pt.colorSpace),Mt=s.convert(Pt.type),Et=x(Pt.internalFormat,Nt,Mt,Pt.colorSpace,U.isXRRenderTarget===!0),kt=vt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Et,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,J.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),W(J.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture),ft(i.TEXTURE_CUBE_MAP,T);for(let _t=0;_t<6;_t++)if(T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)dt(J.__webglFramebuffer[_t][Pt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Pt);else dt(J.__webglFramebuffer[_t],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);d(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(mt){for(let _t=0,Pt=Y.length;_t<Pt;_t++){const Nt=Y[_t],Mt=n.get(Nt);let Et=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Et=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,Mt.__webglTexture),ft(Et,Nt),dt(J.__webglFramebuffer,U,Nt,i.COLOR_ATTACHMENT0+_t,Et,0),d(Nt)&&p(Et)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,V.__webglTexture),ft(_t,T),T.mipmaps&&T.mipmaps.length>0)for(let Pt=0;Pt<T.mipmaps.length;Pt++)dt(J.__webglFramebuffer[Pt],U,T,i.COLOR_ATTACHMENT0,_t,Pt);else dt(J.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,_t,0);d(T)&&p(_t),e.unbindTexture()}U.depthBuffer&&O(U)}function H(U){const T=U.textures;for(let J=0,V=T.length;J<V;J++){const Y=T[J];if(d(Y)){const tt=M(U),mt=n.get(Y).__webglTexture;e.bindTexture(tt,mt),p(tt),e.unbindTexture()}}}const X=[],$=[];function et(U){if(U.samples>0){if(ht(U)===!1){const T=U.textures,J=U.width,V=U.height;let Y=i.COLOR_BUFFER_BIT;const tt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(U),_t=T.length>1;if(_t)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer);const Pt=U.texture.mipmaps;Pt&&Pt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Nt]);const Mt=n.get(T[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,J,V,0,0,J,V,Y,i.NEAREST),c===!0&&(X.length=0,$.length=0,X.push(i.COLOR_ATTACHMENT0+Nt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(X.push(tt),$.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,mt.__webglColorRenderbuffer[Nt]);const Mt=n.get(T[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function vt(U){return Math.min(r.maxSamples,U.samples)}function ht(U){const T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(U){const T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function xt(U,T){const J=U.colorSpace,V=U.format,Y=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==Pr&&J!==si&&(re.getTransfer(J)===ue?(V!==xn||Y!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Ct(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=A,this.setTexture2D=N,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=R,this.rebindTextures=st,this.setupRenderTarget=S,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=et,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=ht}function S1(i,t){function e(n,r=si){let s;const o=re.getTransfer(r);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kf)return i.BYTE;if(n===Vf)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===wl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Nr)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===xn)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Rl)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===qf)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Dl)return i.RGBA_INTEGER;if(n===lo||n===co||n===fo||n===ho)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ha)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===qa||n===Ya)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===$a||n===Ka||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il||n===rl||n===sl||n===ol||n===al||n===ll)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Za)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===el)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===al)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cl||n===fl||n===hl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===cl)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ul||n===dl||n===pl||n===ml)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===ul)return s.COMPRESSED_RED_RGTC1_EXT;if(n===dl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const b1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E1=`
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

}`;class w1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new lh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Fe({vertexShader:b1,fragmentShader:E1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T1 extends Fr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,v=null;const g=typeof XRWebGLBinding<"u",d=new w1,p={},M=e.getContextAttributes();let x=null,_=null;const y=[],E=[],D=new Ht;let I=null;const b=new Ze;b.viewport=new se;const w=new Ze;w.viewport=new se;const P=[b,w],A=new Bd;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let rt=y[Q];return rt===void 0&&(rt=new ia,y[Q]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let rt=y[Q];return rt===void 0&&(rt=new ia,y[Q]=rt),rt.getGripSpace()},this.getHand=function(Q){let rt=y[Q];return rt===void 0&&(rt=new ia,y[Q]=rt),rt.getHandSpace()};function N(Q){const rt=E.indexOf(Q.inputSource);if(rt===-1)return;const dt=y[rt];dt!==void 0&&(dt.update(Q.inputSource,Q.frame,l||o),dt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",k);for(let Q=0;Q<y.length;Q++){const rt=E[Q];rt!==null&&(E[Q]=null,y[Q].disconnect(rt))}C=null,z=null,d.reset();for(const Q in p)delete p[Q];t.setRenderTarget(x),m=null,u=null,f=null,r=null,_=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&g&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(x=t.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",F),r.addEventListener("inputsourceschange",k),M.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(D),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,W=null,B=null;M.depth&&(B=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=M.stencil?vs:_s,W=M.stencil?gs:Ei);const O={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(O),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new ci(u.textureWidth,u.textureHeight,{format:xn,type:Bn,depthTexture:new Vl(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const dt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,dt),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new ci(m.framebufferWidth,m.framebufferHeight,{format:xn,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ot.setContext(r),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function k(Q){for(let rt=0;rt<Q.removed.length;rt++){const dt=Q.removed[rt],W=E.indexOf(dt);W>=0&&(E[W]=null,y[W].disconnect(dt))}for(let rt=0;rt<Q.added.length;rt++){const dt=Q.added[rt];let W=E.indexOf(dt);if(W===-1){for(let O=0;O<y.length;O++)if(O>=E.length){E.push(dt),W=O;break}else if(E[O]===null){E[O]=dt,W=O;break}if(W===-1)break}const B=y[W];B&&B.connect(dt)}}const R=new j,G=new j;function q(Q,rt,dt){R.setFromMatrixPosition(rt.matrixWorld),G.setFromMatrixPosition(dt.matrixWorld);const W=R.distanceTo(G),B=rt.projectionMatrix.elements,O=dt.projectionMatrix.elements,st=B[14]/(B[10]-1),S=B[14]/(B[10]+1),H=(B[9]+1)/B[5],X=(B[9]-1)/B[5],$=(B[8]-1)/B[0],et=(O[8]+1)/O[0],vt=st*$,ht=st*et,at=W/(-$+et),xt=at*-$;if(rt.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(xt),Q.translateZ(at),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),B[10]===-1)Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{const Ct=st+at,U=S+at,T=vt-xt,J=ht+(W-xt),V=H*S/U*Ct,Y=X*S/U*Ct;Q.projectionMatrix.makePerspective(T,J,V,Y,Ct,U),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function K(Q,rt){rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let rt=Q.near,dt=Q.far;d.texture!==null&&(d.depthNear>0&&(rt=d.depthNear),d.depthFar>0&&(dt=d.depthFar)),A.near=w.near=b.near=rt,A.far=w.far=b.far=dt,(C!==A.near||z!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),C=A.near,z=A.far),A.layers.mask=Q.layers.mask|6,b.layers.mask=A.layers.mask&3,w.layers.mask=A.layers.mask&5;const W=Q.parent,B=A.cameras;K(A,W);for(let O=0;O<B.length;O++)K(B[O],W);B.length===2?q(A,b,w):A.projectionMatrix.copy(b.projectionMatrix),ft(Q,A,W)};function ft(Q,rt,dt){dt===null?Q.matrix.copy(rt.matrixWorld):(Q.matrix.copy(dt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(rt.projectionMatrix),Q.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ir*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(A)},this.getCameraTexture=function(Q){return p[Q]};let ut=null;function pt(Q,rt){if(h=rt.getViewerPose(l||o),v=rt,h!==null){const dt=h.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let W=!1;dt.length!==A.cameras.length&&(A.cameras.length=0,W=!0);for(let S=0;S<dt.length;S++){const H=dt[S];let X=null;if(m!==null)X=m.getViewport(H);else{const et=f.getViewSubImage(u,H);X=et.viewport,S===0&&(t.setRenderTargetTextures(_,et.colorTexture,et.depthStencilTexture),t.setRenderTarget(_))}let $=P[S];$===void 0&&($=new Ze,$.layers.enable(S),$.viewport=new se,P[S]=$),$.matrix.fromArray(H.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(H.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(X.x,X.y,X.width,X.height),S===0&&(A.matrix.copy($.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),W===!0&&A.cameras.push($)}const B=r.enabledFeatures;if(B&&B.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){f=n.getBinding();const S=f.getDepthInformation(dt[0]);S&&S.isValid&&S.texture&&d.init(S,r.renderState)}if(B&&B.includes("camera-access")&&g){t.state.unbindTexture(),f=n.getBinding();for(let S=0;S<dt.length;S++){const H=dt[S].camera;if(H){let X=p[H];X||(X=new lh,p[H]=X);const $=f.getCameraImage(H);X.sourceTexture=$}}}}for(let dt=0;dt<y.length;dt++){const W=E[dt],B=y[dt];W!==null&&B!==void 0&&B.update(W,rt,l||o)}ut&&ut(Q,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),v=null}const ot=new uh;ot.setAnimationLoop(pt),this.setAnimationLoop=function(Q){ut=Q},this.dispose=function(){}}}const Fi=new zn,A1=new Yt;function R1(i,t){function e(d,p){d.matrixAutoUpdate===!0&&d.updateMatrix(),p.value.copy(d.matrix)}function n(d,p){p.color.getRGB(d.fogColor.value,th(i)),p.isFog?(d.fogNear.value=p.near,d.fogFar.value=p.far):p.isFogExp2&&(d.fogDensity.value=p.density)}function r(d,p,M,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(d,p):p.isMeshToonMaterial?(s(d,p),f(d,p)):p.isMeshPhongMaterial?(s(d,p),h(d,p)):p.isMeshStandardMaterial?(s(d,p),u(d,p),p.isMeshPhysicalMaterial&&m(d,p,_)):p.isMeshMatcapMaterial?(s(d,p),v(d,p)):p.isMeshDepthMaterial?s(d,p):p.isMeshDistanceMaterial?(s(d,p),g(d,p)):p.isMeshNormalMaterial?s(d,p):p.isLineBasicMaterial?(o(d,p),p.isLineDashedMaterial&&a(d,p)):p.isPointsMaterial?c(d,p,M,x):p.isSpriteMaterial?l(d,p):p.isShadowMaterial?(d.color.value.copy(p.color),d.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(d,p){d.opacity.value=p.opacity,p.color&&d.diffuse.value.copy(p.color),p.emissive&&d.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.bumpMap&&(d.bumpMap.value=p.bumpMap,e(p.bumpMap,d.bumpMapTransform),d.bumpScale.value=p.bumpScale,p.side===He&&(d.bumpScale.value*=-1)),p.normalMap&&(d.normalMap.value=p.normalMap,e(p.normalMap,d.normalMapTransform),d.normalScale.value.copy(p.normalScale),p.side===He&&d.normalScale.value.negate()),p.displacementMap&&(d.displacementMap.value=p.displacementMap,e(p.displacementMap,d.displacementMapTransform),d.displacementScale.value=p.displacementScale,d.displacementBias.value=p.displacementBias),p.emissiveMap&&(d.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,d.emissiveMapTransform)),p.specularMap&&(d.specularMap.value=p.specularMap,e(p.specularMap,d.specularMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,_=M.envMapRotation;x&&(d.envMap.value=x,Fi.copy(_),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),d.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Fi)),d.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=p.reflectivity,d.ior.value=p.ior,d.refractionRatio.value=p.refractionRatio),p.lightMap&&(d.lightMap.value=p.lightMap,d.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,d.lightMapTransform)),p.aoMap&&(d.aoMap.value=p.aoMap,d.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,d.aoMapTransform))}function o(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform))}function a(d,p){d.dashSize.value=p.dashSize,d.totalSize.value=p.dashSize+p.gapSize,d.scale.value=p.scale}function c(d,p,M,x){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.size.value=p.size*M,d.scale.value=x*.5,p.map&&(d.map.value=p.map,e(p.map,d.uvTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function l(d,p){d.diffuse.value.copy(p.color),d.opacity.value=p.opacity,d.rotation.value=p.rotation,p.map&&(d.map.value=p.map,e(p.map,d.mapTransform)),p.alphaMap&&(d.alphaMap.value=p.alphaMap,e(p.alphaMap,d.alphaMapTransform)),p.alphaTest>0&&(d.alphaTest.value=p.alphaTest)}function h(d,p){d.specular.value.copy(p.specular),d.shininess.value=Math.max(p.shininess,1e-4)}function f(d,p){p.gradientMap&&(d.gradientMap.value=p.gradientMap)}function u(d,p){d.metalness.value=p.metalness,p.metalnessMap&&(d.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,d.metalnessMapTransform)),d.roughness.value=p.roughness,p.roughnessMap&&(d.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,d.roughnessMapTransform)),p.envMap&&(d.envMapIntensity.value=p.envMapIntensity)}function m(d,p,M){d.ior.value=p.ior,p.sheen>0&&(d.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),d.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(d.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,d.sheenColorMapTransform)),p.sheenRoughnessMap&&(d.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,d.sheenRoughnessMapTransform))),p.clearcoat>0&&(d.clearcoat.value=p.clearcoat,d.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(d.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,d.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(d.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&d.clearcoatNormalScale.value.negate())),p.dispersion>0&&(d.dispersion.value=p.dispersion),p.iridescence>0&&(d.iridescence.value=p.iridescence,d.iridescenceIOR.value=p.iridescenceIOR,d.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(d.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,d.iridescenceMapTransform)),p.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),p.transmission>0&&(d.transmission.value=p.transmission,d.transmissionSamplerMap.value=M.texture,d.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(d.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,d.transmissionMapTransform)),d.thickness.value=p.thickness,p.thicknessMap&&(d.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=p.attenuationDistance,d.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(d.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(d.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=p.specularIntensity,d.specularColor.value.copy(p.specularColor),p.specularColorMap&&(d.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,d.specularColorMapTransform)),p.specularIntensityMap&&(d.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,p){p.matcap&&(d.matcap.value=p.matcap)}function g(d,p){const M=t.get(p).light;d.referencePosition.value.setFromMatrixPosition(M.matrixWorld),d.nearDistance.value=M.shadow.camera.near,d.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function C1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const _=x.program;n.uniformBlockBinding(M,_)}function l(M,x){let _=r[M.id];_===void 0&&(v(M),_=h(M),r[M.id]=_,M.addEventListener("dispose",d));const y=x.program;n.updateUBOMapping(M,y);const E=t.render.frame;s[M.id]!==E&&(u(M),s[M.id]=E)}function h(M){const x=f();M.__bindingPointIndex=x;const _=i.createBuffer(),y=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,_),_}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const x=r[M.id],_=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,D=_.length;E<D;E++){const I=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,w=I.length;b<w;b++){const P=I[b];if(m(P,E,b,y)===!0){const A=P.__offset,C=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let N=0;N<C.length;N++){const F=C[N],k=g(F);typeof F=="number"||typeof F=="boolean"?(P.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,A+z,P.__data)):F.isMatrix3?(P.__data[0]=F.elements[0],P.__data[1]=F.elements[1],P.__data[2]=F.elements[2],P.__data[3]=0,P.__data[4]=F.elements[3],P.__data[5]=F.elements[4],P.__data[6]=F.elements[5],P.__data[7]=0,P.__data[8]=F.elements[6],P.__data[9]=F.elements[7],P.__data[10]=F.elements[8],P.__data[11]=0):(F.toArray(P.__data,z),z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,x,_,y){const E=M.value,D=x+"_"+_;if(y[D]===void 0)return typeof E=="number"||typeof E=="boolean"?y[D]=E:y[D]=E.clone(),!0;{const I=y[D];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return y[D]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function v(M){const x=M.uniforms;let _=0;const y=16;for(let D=0,I=x.length;D<I;D++){const b=Array.isArray(x[D])?x[D]:[x[D]];for(let w=0,P=b.length;w<P;w++){const A=b[w],C=Array.isArray(A.value)?A.value:[A.value];for(let z=0,N=C.length;z<N;z++){const F=C[z],k=g(F),R=_%y,G=R%k.boundary,q=R+G;_+=G,q!==0&&y-q<k.storage&&(_+=y-q),A.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=_,_+=k.storage}}}const E=_%y;return E>0&&(_+=y-E),M.__size=_,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function d(M){const x=M.target;x.removeEventListener("dispose",d);const _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class P1{constructor(t={}){const{canvas:e=Uu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),g=new Int32Array(4);let d=null,p=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let y=!1;this._outputColorSpace=Ve;let E=0,D=0,I=null,b=-1,w=null;const P=new se,A=new se;let C=null;const z=new Ot(0);let N=0,F=e.width,k=e.height,R=1,G=null,q=null;const K=new se(0,0,F,k),ft=new se(0,0,F,k);let ut=!1;const pt=new Bl;let ot=!1,Q=!1;const rt=new Yt,dt=new j,W=new se,B={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function st(){return I===null?R:1}let S=n;function H(L,nt){return e.getContext(L,nt)}try{const L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${El}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),S===null){const nt="webgl2";if(S=H(nt,L),S===null)throw H(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let X,$,et,vt,ht,at,xt,Ct,U,T,J,V,Y,tt,mt,_t,Pt,Nt,Mt,Et,kt,Ft,Tt,qt;function Z(){X=new km(S),X.init(),Ft=new S1(S,X),$=new Lm(S,X,t,Ft),et=new y1(S,X),$.reversedDepthBuffer&&u&&et.buffers.depth.setReversed(!0),vt=new Gm(S),ht=new a1,at=new M1(S,X,et,ht,$,Ft,vt),xt=new Nm(_),Ct=new zm(_),U=new Zd(S),Tt=new Dm(S,U),T=new Vm(S,U,vt,Tt),J=new Xm(S,T,U,vt),Mt=new Wm(S,$,at),_t=new Um(ht),V=new o1(_,xt,Ct,X,$,Tt,_t),Y=new R1(_,ht),tt=new c1,mt=new m1(X),Nt=new Pm(_,xt,Ct,et,J,m,c),Pt=new v1(_,J,$),qt=new C1(S,vt,$,et),Et=new Im(S,X,vt),kt=new Hm(S,X,vt),vt.programs=V.programs,_.capabilities=$,_.extensions=X,_.properties=ht,_.renderLists=tt,_.shadowMap=Pt,_.state=et,_.info=vt}Z();const St=new T1(_,S);this.xr=St,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const L=X.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=X.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return R},this.setPixelRatio=function(L){L!==void 0&&(R=L,this.setSize(F,k,!1))},this.getSize=function(L){return L.set(F,k)},this.setSize=function(L,nt,lt=!0){if(St.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,k=nt,e.width=Math.floor(L*R),e.height=Math.floor(nt*R),lt===!0&&(e.style.width=L+"px",e.style.height=nt+"px"),this.setViewport(0,0,L,nt)},this.getDrawingBufferSize=function(L){return L.set(F*R,k*R).floor()},this.setDrawingBufferSize=function(L,nt,lt){F=L,k=nt,R=lt,e.width=Math.floor(L*lt),e.height=Math.floor(nt*lt),this.setViewport(0,0,L,nt)},this.getCurrentViewport=function(L){return L.copy(P)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,nt,lt,ct){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,nt,lt,ct),et.viewport(P.copy(K).multiplyScalar(R).round())},this.getScissor=function(L){return L.copy(ft)},this.setScissor=function(L,nt,lt,ct){L.isVector4?ft.set(L.x,L.y,L.z,L.w):ft.set(L,nt,lt,ct),et.scissor(A.copy(ft).multiplyScalar(R).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(L){et.setScissorTest(ut=L)},this.setOpaqueSort=function(L){G=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor(...arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha(...arguments)},this.clear=function(L=!0,nt=!0,lt=!0){let ct=0;if(L){let it=!1;if(I!==null){const bt=I.texture.format;it=bt===Dl||bt===Pl||bt===Cl}if(it){const bt=I.texture.type,Rt=bt===Bn||bt===Ei||bt===ms||bt===gs||bt===Tl||bt===Al,Ut=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Vt=Ut.r,Gt=Ut.g,Bt=Ut.b;Rt?(v[0]=Vt,v[1]=Gt,v[2]=Bt,v[3]=Lt,S.clearBufferuiv(S.COLOR,0,v)):(g[0]=Vt,g[1]=Gt,g[2]=Bt,g[3]=Lt,S.clearBufferiv(S.COLOR,0,g))}else ct|=S.COLOR_BUFFER_BIT}nt&&(ct|=S.DEPTH_BUFFER_BIT),lt&&(ct|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Nt.dispose(),tt.dispose(),mt.dispose(),ht.dispose(),xt.dispose(),Ct.dispose(),J.dispose(),Tt.dispose(),qt.dispose(),V.dispose(),St.dispose(),St.removeEventListener("sessionstart",tn),St.removeEventListener("sessionend",Es),bn.stop()};function wt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Dt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const L=vt.autoReset,nt=Pt.enabled,lt=Pt.autoUpdate,ct=Pt.needsUpdate,it=Pt.type;Z(),vt.autoReset=L,Pt.enabled=nt,Pt.autoUpdate=lt,Pt.needsUpdate=ct,Pt.type=it}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function gt(L){const nt=L.target;nt.removeEventListener("dispose",gt),It(nt)}function It(L){Xt(L),ht.remove(L)}function Xt(L){const nt=ht.get(L).programs;nt!==void 0&&(nt.forEach(function(lt){V.releaseProgram(lt)}),L.isShaderMaterial&&V.releaseShaderCache(L))}this.renderBufferDirect=function(L,nt,lt,ct,it,bt){nt===null&&(nt=B);const Rt=it.isMesh&&it.matrixWorld.determinant()<0,Ut=qn(L,nt,lt,ct,it);et.setMaterial(ct,Rt);let Lt=lt.index,Vt=1;if(ct.wireframe===!0){if(Lt=T.getWireframeAttribute(lt),Lt===void 0)return;Vt=2}const Gt=lt.drawRange,Bt=lt.attributes.position;let Qt=Gt.start*Vt,he=(Gt.start+Gt.count)*Vt;bt!==null&&(Qt=Math.max(Qt,bt.start*Vt),he=Math.min(he,(bt.start+bt.count)*Vt)),Lt!==null?(Qt=Math.max(Qt,0),he=Math.min(he,Lt.count)):Bt!=null&&(Qt=Math.max(Qt,0),he=Math.min(he,Bt.count));const we=he-Qt;if(we<0||we===1/0)return;Tt.setup(it,ct,Ut,lt,Lt);let xe,ge=Et;if(Lt!==null&&(xe=U.get(Lt),ge=kt,ge.setIndex(xe)),it.isMesh)ct.wireframe===!0?(et.setLineWidth(ct.wireframeLinewidth*st()),ge.setMode(S.LINES)):ge.setMode(S.TRIANGLES);else if(it.isLine){let zt=ct.linewidth;zt===void 0&&(zt=1),et.setLineWidth(zt*st()),it.isLineSegments?ge.setMode(S.LINES):it.isLineLoop?ge.setMode(S.LINE_LOOP):ge.setMode(S.LINE_STRIP)}else it.isPoints?ge.setMode(S.POINTS):it.isSprite&&ge.setMode(S.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ge.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))ge.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const zt=it._multiDrawStarts,be=it._multiDrawCounts,ne=it._multiDrawCount,en=Lt?U.get(Lt).bytesPerElement:1,Zi=ht.get(ct).currentProgram.getUniforms();for(let nn=0;nn<ne;nn++)Zi.setValue(S,"_gl_DrawID",nn),ge.render(zt[nn]/en,be[nn])}else if(it.isInstancedMesh)ge.renderInstances(Qt,we,it.count);else if(lt.isInstancedBufferGeometry){const zt=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,be=Math.min(lt.instanceCount,zt);ge.renderInstances(Qt,we,be)}else ge.render(Qt,we)};function fe(L,nt,lt){L.transparent===!0&&L.side===Ae&&L.forceSinglePass===!1?(L.side=He,L.needsUpdate=!0,Vn(L,nt,lt),L.side=bi,L.needsUpdate=!0,Vn(L,nt,lt),L.side=Ae):Vn(L,nt,lt)}this.compile=function(L,nt,lt=null){lt===null&&(lt=L),p=mt.get(lt),p.init(nt),x.push(p),lt.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),L!==lt&&L.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),p.setupLights();const ct=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const bt=it.material;if(bt)if(Array.isArray(bt))for(let Rt=0;Rt<bt.length;Rt++){const Ut=bt[Rt];fe(Ut,lt,it),ct.add(Ut)}else fe(bt,lt,it),ct.add(bt)}),p=x.pop(),ct},this.compileAsync=function(L,nt,lt=null){const ct=this.compile(L,nt,lt);return new Promise(it=>{function bt(){if(ct.forEach(function(Rt){ht.get(Rt).currentProgram.isReady()&&ct.delete(Rt)}),ct.size===0){it(L);return}setTimeout(bt,10)}X.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let ee=null;function Sn(L){ee&&ee(L)}function tn(){bn.stop()}function Es(){bn.start()}const bn=new uh;bn.setAnimationLoop(Sn),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(L){ee=L,St.setAnimationLoop(L),L===null?bn.stop():bn.start()},St.addEventListener("sessionstart",tn),St.addEventListener("sessionend",Es),this.render=function(L,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(St.cameraAutoUpdate===!0&&St.updateCamera(nt),nt=St.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,nt,I),p=mt.get(L,x.length),p.init(nt),x.push(p),rt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),pt.setFromProjectionMatrix(rt,Xn,nt.reversedDepth),Q=this.localClippingEnabled,ot=_t.init(this.clippingPlanes,Q),d=tt.get(L,M.length),d.init(),M.push(d),St.enabled===!0&&St.isPresenting===!0){const bt=_.xr.getDepthSensingMesh();bt!==null&&kr(bt,nt,-1/0,_.sortObjects)}kr(L,nt,0,_.sortObjects),d.finish(),_.sortObjects===!0&&d.sort(G,q),O=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,O&&Nt.addToRenderList(d,L),this.info.render.frame++,ot===!0&&_t.beginShadows();const lt=p.state.shadowsArray;Pt.render(lt,L,nt),ot===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=d.opaque,it=d.transmissive;if(p.setupLights(),nt.isArrayCamera){const bt=nt.cameras;if(it.length>0)for(let Rt=0,Ut=bt.length;Rt<Ut;Rt++){const Lt=bt[Rt];Kt(ct,it,L,Lt)}O&&Nt.render(L);for(let Rt=0,Ut=bt.length;Rt<Ut;Rt++){const Lt=bt[Rt];ws(d,L,Lt,Lt.viewport)}}else it.length>0&&Kt(ct,it,L,nt),O&&Nt.render(L),ws(d,L,nt);I!==null&&D===0&&(at.updateMultisampleRenderTarget(I),at.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(_,L,nt),Tt.resetDefaultState(),b=-1,w=null,x.pop(),x.length>0?(p=x[x.length-1],ot===!0&&_t.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?d=M[M.length-1]:d=null};function kr(L,nt,lt,ct){if(L.visible===!1)return;if(L.layers.test(nt.layers)){if(L.isGroup)lt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(nt);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||pt.intersectsSprite(L)){ct&&W.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);const Rt=J.update(L),Ut=L.material;Ut.visible&&d.push(L,Rt,Ut,lt,W.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||pt.intersectsObject(L))){const Rt=J.update(L),Ut=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),W.copy(L.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),W.copy(Rt.boundingSphere.center)),W.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(Ut)){const Lt=Rt.groups;for(let Vt=0,Gt=Lt.length;Vt<Gt;Vt++){const Bt=Lt[Vt],Qt=Ut[Bt.materialIndex];Qt&&Qt.visible&&d.push(L,Rt,Qt,lt,W.z,Bt)}}else Ut.visible&&d.push(L,Rt,Ut,lt,W.z,null)}}const bt=L.children;for(let Rt=0,Ut=bt.length;Rt<Ut;Rt++)kr(bt[Rt],nt,lt,ct)}function ws(L,nt,lt,ct){const it=L.opaque,bt=L.transmissive,Rt=L.transparent;p.setupLightsView(lt),ot===!0&&_t.setGlobalState(_.clippingPlanes,lt),ct&&et.viewport(P.copy(ct)),it.length>0&&me(it,nt,lt),bt.length>0&&me(bt,nt,lt),Rt.length>0&&me(Rt,nt,lt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Kt(L,nt,lt,ct){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ct.id]===void 0&&(p.state.transmissionRenderTarget[ct.id]=new ci(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Nr:Bn,minFilter:yi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const bt=p.state.transmissionRenderTarget[ct.id],Rt=ct.viewport||P;bt.setSize(Rt.z*_.transmissionResolutionScale,Rt.w*_.transmissionResolutionScale);const Ut=_.getRenderTarget(),Lt=_.getActiveCubeFace(),Vt=_.getActiveMipmapLevel();_.setRenderTarget(bt),_.getClearColor(z),N=_.getClearAlpha(),N<1&&_.setClearColor(16777215,.5),_.clear(),O&&Nt.render(lt);const Gt=_.toneMapping;_.toneMapping=Si;const Bt=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),p.setupLightsView(ct),ot===!0&&_t.setGlobalState(_.clippingPlanes,ct),me(L,lt,ct),at.updateMultisampleRenderTarget(bt),at.updateRenderTargetMipmap(bt),X.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let he=0,we=nt.length;he<we;he++){const xe=nt[he],ge=xe.object,zt=xe.geometry,be=xe.material,ne=xe.group;if(be.side===Ae&&ge.layers.test(ct.layers)){const en=be.side;be.side=He,be.needsUpdate=!0,Ke(ge,lt,ct,zt,be,ne),be.side=en,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(at.updateMultisampleRenderTarget(bt),at.updateRenderTargetMipmap(bt))}_.setRenderTarget(Ut,Lt,Vt),_.setClearColor(z,N),Bt!==void 0&&(ct.viewport=Bt),_.toneMapping=Gt}function me(L,nt,lt){const ct=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,bt=L.length;it<bt;it++){const Rt=L[it],Ut=Rt.object,Lt=Rt.geometry,Vt=Rt.group;let Gt=Rt.material;Gt.allowOverride===!0&&ct!==null&&(Gt=ct),Ut.layers.test(lt.layers)&&Ke(Ut,nt,lt,Lt,Gt,Vt)}}function Ke(L,nt,lt,ct,it,bt){L.onBeforeRender(_,nt,lt,ct,it,bt),L.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(_,nt,lt,ct,L,bt),it.transparent===!0&&it.side===Ae&&it.forceSinglePass===!1?(it.side=He,it.needsUpdate=!0,_.renderBufferDirect(lt,nt,ct,it,L,bt),it.side=bi,it.needsUpdate=!0,_.renderBufferDirect(lt,nt,ct,it,L,bt),it.side=Ae):_.renderBufferDirect(lt,nt,ct,it,L,bt),L.onAfterRender(_,nt,lt,ct,it,bt)}function Vn(L,nt,lt){nt.isScene!==!0&&(nt=B);const ct=ht.get(L),it=p.state.lights,bt=p.state.shadowsArray,Rt=it.state.version,Ut=V.getParameters(L,it.state,bt,nt,lt),Lt=V.getProgramCacheKey(Ut);let Vt=ct.programs;ct.environment=L.isMeshStandardMaterial?nt.environment:null,ct.fog=nt.fog,ct.envMap=(L.isMeshStandardMaterial?Ct:xt).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?nt.environmentRotation:L.envMapRotation,Vt===void 0&&(L.addEventListener("dispose",gt),Vt=new Map,ct.programs=Vt);let Gt=Vt.get(Lt);if(Gt!==void 0){if(ct.currentProgram===Gt&&ct.lightsStateVersion===Rt)return Hn(L,Ut),Gt}else Ut.uniforms=V.getUniforms(L),L.onBeforeCompile(Ut,_),Gt=V.acquireProgram(Ut,Lt),Vt.set(Lt,Gt),ct.uniforms=Ut.uniforms;const Bt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Bt.clippingPlanes=_t.uniform),Hn(L,Ut),ct.needsLights=hi(L),ct.lightsStateVersion=Rt,ct.needsLights&&(Bt.ambientLightColor.value=it.state.ambient,Bt.lightProbe.value=it.state.probe,Bt.directionalLights.value=it.state.directional,Bt.directionalLightShadows.value=it.state.directionalShadow,Bt.spotLights.value=it.state.spot,Bt.spotLightShadows.value=it.state.spotShadow,Bt.rectAreaLights.value=it.state.rectArea,Bt.ltc_1.value=it.state.rectAreaLTC1,Bt.ltc_2.value=it.state.rectAreaLTC2,Bt.pointLights.value=it.state.point,Bt.pointLightShadows.value=it.state.pointShadow,Bt.hemisphereLights.value=it.state.hemi,Bt.directionalShadowMap.value=it.state.directionalShadowMap,Bt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Bt.spotShadowMap.value=it.state.spotShadowMap,Bt.spotLightMatrix.value=it.state.spotLightMatrix,Bt.spotLightMap.value=it.state.spotLightMap,Bt.pointShadowMap.value=it.state.pointShadowMap,Bt.pointShadowMatrix.value=it.state.pointShadowMatrix),ct.currentProgram=Gt,ct.uniformsList=null,Gt}function Vr(L){if(L.uniformsList===null){const nt=L.currentProgram.getUniforms();L.uniformsList=uo.seqWithValue(nt.seq,L.uniforms)}return L.uniformsList}function Hn(L,nt){const lt=ht.get(L);lt.outputColorSpace=nt.outputColorSpace,lt.batching=nt.batching,lt.batchingColor=nt.batchingColor,lt.instancing=nt.instancing,lt.instancingColor=nt.instancingColor,lt.instancingMorph=nt.instancingMorph,lt.skinning=nt.skinning,lt.morphTargets=nt.morphTargets,lt.morphNormals=nt.morphNormals,lt.morphColors=nt.morphColors,lt.morphTargetsCount=nt.morphTargetsCount,lt.numClippingPlanes=nt.numClippingPlanes,lt.numIntersection=nt.numClipIntersection,lt.vertexAlphas=nt.vertexAlphas,lt.vertexTangents=nt.vertexTangents,lt.toneMapping=nt.toneMapping}function qn(L,nt,lt,ct,it){nt.isScene!==!0&&(nt=B),at.resetTextureUnits();const bt=nt.fog,Rt=ct.isMeshStandardMaterial?nt.environment:null,Ut=I===null?_.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pr,Lt=(ct.isMeshStandardMaterial?Ct:xt).get(ct.envMap||Rt),Vt=ct.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Gt=!!lt.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Bt=!!lt.morphAttributes.position,Qt=!!lt.morphAttributes.normal,he=!!lt.morphAttributes.color;let we=Si;ct.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(we=_.toneMapping);const xe=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ge=xe!==void 0?xe.length:0,zt=ht.get(ct),be=p.state.lights;if(ot===!0&&(Q===!0||L!==w)){const We=L===w&&ct.id===b;_t.setState(ct,L,We)}let ne=!1;ct.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==be.state.version||zt.outputColorSpace!==Ut||it.isBatchedMesh&&zt.batching===!1||!it.isBatchedMesh&&zt.batching===!0||it.isBatchedMesh&&zt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&zt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&zt.instancing===!1||!it.isInstancedMesh&&zt.instancing===!0||it.isSkinnedMesh&&zt.skinning===!1||!it.isSkinnedMesh&&zt.skinning===!0||it.isInstancedMesh&&zt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&zt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&zt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&zt.instancingMorph===!1&&it.morphTexture!==null||zt.envMap!==Lt||ct.fog===!0&&zt.fog!==bt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==_t.numPlanes||zt.numIntersection!==_t.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==Gt||zt.morphTargets!==Bt||zt.morphNormals!==Qt||zt.morphColors!==he||zt.toneMapping!==we||zt.morphTargetsCount!==ge)&&(ne=!0):(ne=!0,zt.__version=ct.version);let en=zt.currentProgram;ne===!0&&(en=Vn(ct,nt,it));let Zi=!1,nn=!1,Hr=!1;const Ee=en.getUniforms(),dn=zt.uniforms;if(et.useProgram(en.program)&&(Zi=!0,nn=!0,Hr=!0),ct.id!==b&&(b=ct.id,nn=!0),Zi||w!==L){et.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ee.setValue(S,"projectionMatrix",L.projectionMatrix),Ee.setValue(S,"viewMatrix",L.matrixWorldInverse);const Je=Ee.map.cameraPosition;Je!==void 0&&Je.setValue(S,dt.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&Ee.setValue(S,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ee.setValue(S,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,nn=!0,Hr=!0)}if(it.isSkinnedMesh){Ee.setOptional(S,it,"bindMatrix"),Ee.setOptional(S,it,"bindMatrixInverse");const We=it.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Ee.setValue(S,"boneTexture",We.boneTexture,at))}it.isBatchedMesh&&(Ee.setOptional(S,it,"batchingTexture"),Ee.setValue(S,"batchingTexture",it._matricesTexture,at),Ee.setOptional(S,it,"batchingIdTexture"),Ee.setValue(S,"batchingIdTexture",it._indirectTexture,at),Ee.setOptional(S,it,"batchingColorTexture"),it._colorsTexture!==null&&Ee.setValue(S,"batchingColorTexture",it._colorsTexture,at));const pn=lt.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Mt.update(it,lt,en),(nn||zt.receiveShadow!==it.receiveShadow)&&(zt.receiveShadow=it.receiveShadow,Ee.setValue(S,"receiveShadow",it.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(dn.envMap.value=Lt,dn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&nt.environment!==null&&(dn.envMapIntensity.value=nt.environmentIntensity),nn&&(Ee.setValue(S,"toneMappingExposure",_.toneMappingExposure),zt.needsLights&&ji(dn,Hr),bt&&ct.fog===!0&&Y.refreshFogUniforms(dn,bt),Y.refreshMaterialUniforms(dn,ct,R,k,p.state.transmissionRenderTarget[L.id]),uo.upload(S,Vr(zt),dn,at)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(uo.upload(S,Vr(zt),dn,at),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ee.setValue(S,"center",it.center),Ee.setValue(S,"modelViewMatrix",it.modelViewMatrix),Ee.setValue(S,"normalMatrix",it.normalMatrix),Ee.setValue(S,"modelMatrix",it.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const We=ct.uniformsGroups;for(let Je=0,Uo=We.length;Je<Uo;Je++){const Pi=We[Je];qt.update(Pi,en),qt.bind(Pi,en)}}return en}function ji(L,nt){L.ambientLightColor.needsUpdate=nt,L.lightProbe.needsUpdate=nt,L.directionalLights.needsUpdate=nt,L.directionalLightShadows.needsUpdate=nt,L.pointLights.needsUpdate=nt,L.pointLightShadows.needsUpdate=nt,L.spotLights.needsUpdate=nt,L.spotLightShadows.needsUpdate=nt,L.rectAreaLights.needsUpdate=nt,L.hemisphereLights.needsUpdate=nt}function hi(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,nt,lt){const ct=ht.get(L);ct.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ct.__autoAllocateDepthBuffer===!1&&(ct.__useRenderToTexture=!1),ht.get(L.texture).__webglTexture=nt,ht.get(L.depthTexture).__webglTexture=ct.__autoAllocateDepthBuffer?void 0:lt,ct.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,nt){const lt=ht.get(L);lt.__webglFramebuffer=nt,lt.__useDefaultFramebuffer=nt===void 0};const Io=S.createFramebuffer();this.setRenderTarget=function(L,nt=0,lt=0){I=L,E=nt,D=lt;let ct=!0,it=null,bt=!1,Rt=!1;if(L){const Lt=ht.get(L);if(Lt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(S.FRAMEBUFFER,null),ct=!1;else if(Lt.__webglFramebuffer===void 0)at.setupRenderTarget(L);else if(Lt.__hasExternalTextures)at.rebindTextures(L,ht.get(L.texture).__webglTexture,ht.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Bt=L.depthTexture;if(Lt.__boundDepthTexture!==Bt){if(Bt!==null&&ht.has(Bt)&&(L.width!==Bt.image.width||L.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(L)}}const Vt=L.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Rt=!0);const Gt=ht.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Gt[nt])?it=Gt[nt][lt]:it=Gt[nt],bt=!0):L.samples>0&&at.useMultisampledRTT(L)===!1?it=ht.get(L).__webglMultisampledFramebuffer:Array.isArray(Gt)?it=Gt[lt]:it=Gt,P.copy(L.viewport),A.copy(L.scissor),C=L.scissorTest}else P.copy(K).multiplyScalar(R).floor(),A.copy(ft).multiplyScalar(R).floor(),C=ut;if(lt!==0&&(it=Io),et.bindFramebuffer(S.FRAMEBUFFER,it)&&ct&&et.drawBuffers(L,it),et.viewport(P),et.scissor(A),et.setScissorTest(C),bt){const Lt=ht.get(L.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt.__webglTexture,lt)}else if(Rt){const Lt=nt;for(let Vt=0;Vt<L.textures.length;Vt++){const Gt=ht.get(L.textures[Vt]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+Vt,Gt.__webglTexture,lt,Lt)}}else if(L!==null&&lt!==0){const Lt=ht.get(L.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Lt.__webglTexture,lt)}b=-1},this.readRenderTargetPixels=function(L,nt,lt,ct,it,bt,Rt,Ut=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt){et.bindFramebuffer(S.FRAMEBUFFER,Lt);try{const Vt=L.textures[Ut],Gt=Vt.format,Bt=Vt.type;if(!$.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=L.width-ct&&lt>=0&&lt<=L.height-it&&(L.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ut),S.readPixels(nt,lt,ct,it,Ft.convert(Gt),Ft.convert(Bt),bt))}finally{const Vt=I!==null?ht.get(I).__webglFramebuffer:null;et.bindFramebuffer(S.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(L,nt,lt,ct,it,bt,Rt,Ut=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Rt!==void 0&&(Lt=Lt[Rt]),Lt)if(nt>=0&&nt<=L.width-ct&&lt>=0&&lt<=L.height-it){et.bindFramebuffer(S.FRAMEBUFFER,Lt);const Vt=L.textures[Ut],Gt=Vt.format,Bt=Vt.type;if(!$.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Qt),S.bufferData(S.PIXEL_PACK_BUFFER,bt.byteLength,S.STREAM_READ),L.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+Ut),S.readPixels(nt,lt,ct,it,Ft.convert(Gt),Ft.convert(Bt),0);const he=I!==null?ht.get(I).__webglFramebuffer:null;et.bindFramebuffer(S.FRAMEBUFFER,he);const we=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Nu(S,we,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Qt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,bt),S.deleteBuffer(Qt),S.deleteSync(we),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,nt=null,lt=0){const ct=Math.pow(2,-lt),it=Math.floor(L.image.width*ct),bt=Math.floor(L.image.height*ct),Rt=nt!==null?nt.x:0,Ut=nt!==null?nt.y:0;at.setTexture2D(L,0),S.copyTexSubImage2D(S.TEXTURE_2D,lt,0,0,Rt,Ut,it,bt),et.unbindTexture()};const Lo=S.createFramebuffer(),Ah=S.createFramebuffer();this.copyTextureToTexture=function(L,nt,lt=null,ct=null,it=0,bt=null){bt===null&&(it!==0?(ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),bt=it,it=0):bt=0);let Rt,Ut,Lt,Vt,Gt,Bt,Qt,he,we;const xe=L.isCompressedTexture?L.mipmaps[bt]:L.image;if(lt!==null)Rt=lt.max.x-lt.min.x,Ut=lt.max.y-lt.min.y,Lt=lt.isBox3?lt.max.z-lt.min.z:1,Vt=lt.min.x,Gt=lt.min.y,Bt=lt.isBox3?lt.min.z:0;else{const pn=Math.pow(2,-it);Rt=Math.floor(xe.width*pn),Ut=Math.floor(xe.height*pn),L.isDataArrayTexture?Lt=xe.depth:L.isData3DTexture?Lt=Math.floor(xe.depth*pn):Lt=1,Vt=0,Gt=0,Bt=0}ct!==null?(Qt=ct.x,he=ct.y,we=ct.z):(Qt=0,he=0,we=0);const ge=Ft.convert(nt.format),zt=Ft.convert(nt.type);let be;nt.isData3DTexture?(at.setTexture3D(nt,0),be=S.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(at.setTexture2DArray(nt,0),be=S.TEXTURE_2D_ARRAY):(at.setTexture2D(nt,0),be=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,nt.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,nt.unpackAlignment);const ne=S.getParameter(S.UNPACK_ROW_LENGTH),en=S.getParameter(S.UNPACK_IMAGE_HEIGHT),Zi=S.getParameter(S.UNPACK_SKIP_PIXELS),nn=S.getParameter(S.UNPACK_SKIP_ROWS),Hr=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,xe.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,xe.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Vt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Gt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Bt);const Ee=L.isDataArrayTexture||L.isData3DTexture,dn=nt.isDataArrayTexture||nt.isData3DTexture;if(L.isDepthTexture){const pn=ht.get(L),We=ht.get(nt),Je=ht.get(pn.__renderTarget),Uo=ht.get(We.__renderTarget);et.bindFramebuffer(S.READ_FRAMEBUFFER,Je.__webglFramebuffer),et.bindFramebuffer(S.DRAW_FRAMEBUFFER,Uo.__webglFramebuffer);for(let Pi=0;Pi<Lt;Pi++)Ee&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ht.get(L).__webglTexture,it,Bt+Pi),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ht.get(nt).__webglTexture,bt,we+Pi)),S.blitFramebuffer(Vt,Gt,Rt,Ut,Qt,he,Rt,Ut,S.DEPTH_BUFFER_BIT,S.NEAREST);et.bindFramebuffer(S.READ_FRAMEBUFFER,null),et.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(it!==0||L.isRenderTargetTexture||ht.has(L)){const pn=ht.get(L),We=ht.get(nt);et.bindFramebuffer(S.READ_FRAMEBUFFER,Lo),et.bindFramebuffer(S.DRAW_FRAMEBUFFER,Ah);for(let Je=0;Je<Lt;Je++)Ee?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,pn.__webglTexture,it,Bt+Je):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,pn.__webglTexture,it),dn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,We.__webglTexture,bt,we+Je):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,We.__webglTexture,bt),it!==0?S.blitFramebuffer(Vt,Gt,Rt,Ut,Qt,he,Rt,Ut,S.COLOR_BUFFER_BIT,S.NEAREST):dn?S.copyTexSubImage3D(be,bt,Qt,he,we+Je,Vt,Gt,Rt,Ut):S.copyTexSubImage2D(be,bt,Qt,he,Vt,Gt,Rt,Ut);et.bindFramebuffer(S.READ_FRAMEBUFFER,null),et.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else dn?L.isDataTexture||L.isData3DTexture?S.texSubImage3D(be,bt,Qt,he,we,Rt,Ut,Lt,ge,zt,xe.data):nt.isCompressedArrayTexture?S.compressedTexSubImage3D(be,bt,Qt,he,we,Rt,Ut,Lt,ge,xe.data):S.texSubImage3D(be,bt,Qt,he,we,Rt,Ut,Lt,ge,zt,xe):L.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,bt,Qt,he,Rt,Ut,ge,zt,xe.data):L.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,bt,Qt,he,xe.width,xe.height,ge,xe.data):S.texSubImage2D(S.TEXTURE_2D,bt,Qt,he,Rt,Ut,ge,zt,xe);S.pixelStorei(S.UNPACK_ROW_LENGTH,ne),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,en),S.pixelStorei(S.UNPACK_SKIP_PIXELS,Zi),S.pixelStorei(S.UNPACK_SKIP_ROWS,nn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Hr),bt===0&&nt.generateMipmaps&&S.generateMipmap(be),et.unbindTexture()},this.initRenderTarget=function(L){ht.get(L).__webglFramebuffer===void 0&&at.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?at.setTextureCube(L,0):L.isData3DTexture?at.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?at.setTexture2DArray(L,0):at.setTexture2D(L,0),et.unbindTexture()},this.resetState=function(){E=0,D=0,I=null,et.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const{sin:Wt,cos:Me,PI:ve}=Math,{lerp:on,clamp:xi,smoothstep:$l}=Hi,Mn=(i=0,t=0,e=0)=>new j(i,t,e),te=(i=0,t=0,e=0)=>new Ti().setFromEuler(new zn(i,t,e,"YXZ")),D1=Mn(0,1,0),Le=16719934,Cn=10487590,Kl=16729663,_e=789016,Er=1907244,vi=2828606,Qn=4670552,Oi=12634073,ri=16776191,Pn=16697484;function I1(){return new Fe({vertexColors:!0,side:Ae,vertexShader:`
      varying vec3 N,V,C,P;
      void main() {
        vec4 p = modelViewMatrix * vec4(position,1.);
        V = -p.xyz;
        N = normalMatrix * normal;
        C = color;
        P = position;
        gl_Position = projectionMatrix * p;
      }`,fragmentShader:`
      varying vec3 N,V,C,P;
      void main() {
        vec3 n = normalize(N);
        if (!gl_FrontFacing) n = -n;
        float light = dot(n,vec3(-.56,.78,.29));
        vec3 fill = mix(vec3(.40,.46,.68),vec3(.89,.9,1.),smoothstep(-.15,.05,light));
        fill += vec3(.2,.17,.12)*smoothstep(.68,.76,light);
        vec3 eye = normalize(V);
        float rim = pow(1.-clamp(dot(n,eye),0.,1.),3.);
        vec3 edge = mix(vec3(.22,.66,1.),vec3(1.,.025,.07),smoothstep(-.25,.25,n.x));
        vec3 col = C*fill + edge*rim*.54;
        col.r += max(0.,C.r-C.b)*.45;
        // Hair sheen and cool glints from the wet fabric and brass trim.
        float hair = smoothstep(.51,.80,C.b)*smoothstep(.42,.77,C.r);
        float shine = dot(n,normalize(eye+vec3(-.44,.8,.33)));
        float wet = pow(max(shine,0.),32.);
        float satin = pow(max(shine,0.),9.);
        float band = 1.-smoothstep(.025,.14,abs(n.y-.37+P.x*.4));
        col += vec3(.15,.23,.39)*(wet*.35+satin*.095)*(1.-hair);
        col += hair*(vec3(.19,.16,.14)*band+vec3(.1,.14,.25)*satin);
        col += vec3(.86,.52,.19)*wet*smoothstep(.13,.36,C.g-C.b);
        col += edge*.13*smoothstep(.49,.82,rim);
        gl_FragColor = vec4(col,1.);
        #include <colorspace_fragment>
      }`})}class je{p=[];c=[];i=[];add(t,e,n,r){this.p.push(t,e,n);const s=new Ot(r);this.c.push(s.r,s.g,s.b)}grid(t,e,n){const r=this.p.length/3;for(let s=0;s<=e;s++)for(let o=0;o<=t;o++){const a=r+s*(t+1)+o;n(o/t,s/e,o,s),o<t&&s<e&&this.i.push(a,a+1,a+t+1,a+1,a+t+2,a+t+1)}}shape(t,e,n=14){this.grid(n,e.length-1,(r,s,o,a)=>{const[c,l,h=l,f=0,u=t,m=0]=e[a];this.add(m+l*Wt(2*ve*r),c,f+h*Me(2*ve*r),u)})}line(t,e,n,r){const s=Mn(...t),o=Mn(...e).sub(s),a=Mn(0,0,1).cross(o);a.lengthSq()<1e-9&&a.set(1,0,0),a.normalize().multiplyScalar(n);const c=a.clone().cross(o).normalize().multiplyScalar(n);this.grid(6,1,(l,h)=>{const f=s.clone().addScaledVector(o,h).addScaledVector(a,Wt(2*ve*l)).addScaledVector(c,Me(2*ve*l));this.add(f.x,f.y,f.z,r)})}block(t,e,n,r,s,o,a,c=0){const l=new Ci(r,s,o).rotateZ(c).translate(t,e,n),h=this.p.length/3;for(let f=0;f<l.attributes.position.count;f++)this.add(...Mn().fromBufferAttribute(l.attributes.position,f).toArray(),a);for(const f of l.index.array)this.i.push(h+f);l.dispose()}mount(t,e){const n=new ye;n.setAttribute("position",new Zt(this.p,3)),n.setAttribute("color",new Zt(this.c,3)),n.setIndex(this.i),n.computeVertexNormals();const r=new pe(n,e);return r.castShadow=!0,t.add(r),r}}function L1(){const i=new je;i.shape(16768972,[[-.133,.018,.03,-.048],[-.11,.058,.066,-.035],[-.055,.096,.097,-.02],[.015,.111,.11,-.01],[.111,.091,.097],[.145,.015]]),i.shape(Er,[[-.14,.031,.048,-.046],[-.096,.086,.096,-.024,_e],[-.054,.103,.117,-.016],[-.046,.104,.113,-.016,_e]]);for(const t of[-1,1]){for(let e=0;e<2;e++)i.line([t*(.042+.016*e),-.097,-.109+.011*e],[t*(.057+.016*e),-.066,-.111+.011*e],.003,Le);i.grid(9,2,(e,n)=>{const r=.013+.071*e;i.add(r*t,-.017+.021*e+(.024*n-.017)*Wt(ve*e),-.129+.019*e*e,n===1?14147838:ri)});for(const[e,n,r]of[[.013,-.131,5244961],[.0105,-.132,Kl],[.0055,-.133,_e]])i.grid(14,1,(s,o)=>i.add(t*.042+e*Wt(ve*2*s)*o,-.011+e*Me(ve*2*s)*o,n,r));i.block(t*.036,-.006,-.134,.006,.006,.001,ri),i.line([t*.014,-.012,-.131],[t*.044,.002,-.133],.003,_e),i.line([t*.044,.002,-.133],[t*.087,.011,-.117],.005,_e),i.line([t*.076,.009,-.119],[t*.098,.019,-.1],.003,_e),i.line([t*.018,.016,-.121],[t*.077,.03,-.105],.003,_e)}i.hairStart=i.p.length/3,i.shape(14082028,[[.04,.132,.134,.01],[.108,.116,.121,.009],[.153,.074,.079],[.168,0]],28);for(let t=0;t<28;t++){const e=(t-14)*ve/14,n=Math.abs(e)>2.14,r=Math.abs(e)>1.22,s=(n?.034:r?-.153:-.135)+.026*Wt(t*4.85),o=[16185599,14476799,ri,12766697][t%4];i.grid(4,9,(a,c)=>{const l=1-c,h=e+(a-.5)*.38*Math.min(c*4+.015,1)+.14*l*l+.08*Wt(t*4)*l,f=Math.sin(Math.min(l*2.76,1.56))*(.137+.012*Wt(ve*a)+.004*Wt(t*2))+l**6*(n?0:.025),u=.167+(s-.167)*(1-Me(ve*.5*l)),m=c<.15?8359862:c<.25?12306146:c>.45&&c<.65?ri:o;i.add(f*Wt(h),u,.008+f*1.07*Me(h),m)})}for(const t of[-1,1])for(let e=0;e<4;e++)i.grid(3,9,(n,r)=>{const s=.062+e*.013+r*(.018+e*.004)+.019*Wt(r*ve),o=(n-.5)*.043*Wt(r*ve)**.73;i.add(t*(s+o),.136-r*(.237-.016*e),-.132+.018*e+.05*(r-.44)**2+.016*o+.096*(1-r)**3,n===0?10136009:r>.8?12831973:ri)});for(let t=0;t<12;t++){const e=t%2?1:-1;i.grid(2,10,(n,r)=>{const s=.73+1.05*r+.19*Wt(t*1.47),o=(n-.5)*.046*(.005+Wt(r*ve)),a=.15*Wt(s)+.015*Me(t*3.3)+r**3*(e<0?.071:.025),c=.15-.26*r+.035*Wt(t*5.11)*r,l=.116*Me(s)+.046*Me(t*.89)+.077*r;i.add(e*(a+o*.47),c+o*.38,l+o*(1-.48*r),n===.5?ri:12239583)})}for(let t=0;t<2;t++)i.line([.134,.039+.026*t,-.079],[.153,.018+.023*t,.029],.008,t?_e:Pn);return i}function U1(i,t){for(let e=0;e<12;e++){const n=e*ve/6;i.grid(2,4,(r,s)=>{const o=.004+.037*s,a=(r-.5)*.012*Wt(ve*s),c=t*.92+(Me(n)*o-Wt(n)*a)/.079,l=-.053+Wt(n)*o+Me(n)*a,h=l<-.057?.08+.12*(l+.057):.08+.14*(l+.057);i.add(Wt(c)*h,l,Me(c)*h,r===.5?15054712:8804156)})}}function N1(){const i=new yn,t={},e=I1();function n(d,p,M,x,_=0){const y=new yn;return y.name=d,p.add(y),y.position.set(M,x,_),t[d]=y}const r=n("hips",i,0,.969),s=n("spine",r,0,.074),o=n("chest",s,0,.17),a=n("head",o,0,.421,-.013),c=L1(),l=c.mount(a,e).geometry.attributes.position,h=l.array.slice(),f=c.hairStart;l.setUsage(Dr);function u(d,p,M){for(let x=f;x<l.count;x++){const _=h[x*3],y=h[x*3+1],E=h[x*3+2],D=xi((.104-y)*4.4,0,1)**2,I=Wt(d*5+_*14+E*8);l.setXYZ(x,_+D*(.015*I-.024*p-.057*M),y+D*(.026*p+.008*I+.034*Math.abs(M)),E+D*(.032*p+.018*I))}l.needsUpdate=!0}const m=new je;m.shape(Er,[[-.067,.119,.083],[-.015,.173,.115],[.07,.157,.103],[.155,.12,.084]]),m.shape(_e,[[.032,.174,.12],[.084,.165,.116],[.091,.154,.105,0,Qn]]),m.block(0,.056,-.119,.076,.04,.014,Oi),m.block(.108,.019,.101,.086,.089,.052,_e),m.block(.108,.041,.13,.084,.025,.01,Qn),m.block(.108,.021,.137,.019,.02,.01,Le);for(const d of[-1,1])m.block(.06*d,.058,.116,.012,.067,.015,Cn);m.mount(r,e);const v=new je;v.shape(_e,[[-.071,.141,.101],[.012,.121,.085],[.203,.16,.11]]),v.shape(vi,[[.026,.148,.101,0,_e],[.035,.148,.105,0,Le],[.049,.159,.112,0,_e],[.065,.169,.118],[.093,.15,.111],[.166,.147,.103],[.24,.129,.084]]),v.mount(s,e);const g=new je;g.shape(vi,[[-.1,.143,.108],[-.027,.16,.114],[.057,.189,.139,-.013],[.123,.208,.132,-.009],[.195,.215,.103],[.226,.167,.094],[.26,.1,.071]]),g.shape(_e,[[.188,.166,.116],[.232,.139,.123],[.287,.128,.117],[.293,.115,.107,0,Qn]]),g.shape(Cn,[[.199,.11,.119],[.23,.148,.145,0,Le],[.251,.156,.136],[.277,.143,.135,0,Le],[.3,.14,.136,0,Kl],[.316,.097,.102,0,Cn],[.325,.065,.071]]),g.line([0,-.08,-.116],[0,.065,-.152],.006,Oi),g.line([0,.065,-.152],[0,.213,-.11],.006,Oi),g.grid(32,1,(d,p)=>{const M=2*ve*(.87*d+.08),x=.057+.011*p;g.add(Wt(M)*x,.083+Me(M)*x,.13,Le)});for(let d=-1;d<2;d++)g.line([-.037+.023*d,.025,.137],[.037+.023*d,.14,.136],.005,d===0?ri:Oi);for(const d of[-1,1]){g.line([d*.087,.197,.094],[d*.205,.193,.059],.012,Le),g.line([d*.147,.17,.079],[d*.072,-.053,.101],.008,_e),g.line([d*.14,.18,.082],[d*.068,-.061,.106],.003,Pn),g.line([d*.057,-.01,.112],[d*.172,.018,.065],.0035,Cn);for(let p=0;p<3;p++)g.block(d*(.13+p*.019),.174,.081-p*.012,.012,.018,.012,Pn,.26*d);g.line([d*.142,.162,-.091],[d*.094,.059,-.145],.011,_e),g.line([d*.088,.037,-.148],[d*.043,-.03,-.121],.004,Pn),g.line([d*.113,.148,.097],[d*.114,.044,.104],.005,Qn),g.line([d*.119,.121,-.113],[d*.061,.042,-.148],.007,Cn)}g.mount(o,e);for(const d of[-1,1]){const p=d===1?"right":"left",M=n(p+"UpperLeg",r,d*.092,-.009),x=n(p+"LowerLeg",M,0,-.425),_=n(p+"Foot",x,0,-.432),y=n(p+"UpperArm",o,d*.21,.174),E=n(p+"LowerArm",y,0,-.291),D=n(p+"Hand",E,0,-.262),I=new je;I.shape(Er,[[-.462,0],[-.429,.061,.066],[-.361,.069,.078],[-.319,.082,.081],[-.303,.072,.084],[-.175,.088,.1],[-.072,.089,.107],[0,.085,.091],[.028,.034]]);for(const z of[-.235,-.117])I.shape(_e,[[z,.09,.105],[z+.029,.092,.107]]);I.block(d*.09,-.159,.02,.051,.139,.109,vi),I.block(d*.112,-.115,.02,.015,.042,.104,_e),I.block(d*.112,-.158,.078,.02,.054,.008,d===1?Le:Oi),I.line([.067*d,-.293,.045],[.056*d,-.403,.037],.006,Cn),I.mount(M,e);const b=new je;b.shape(_e,[[-.461,.048],[-.394,.051,.058],[-.361,.055,.057,0,Qn],[-.343,.049,.057],[-.244,.059,.073,.009],[-.142,.071,.079,.008,vi],[-.057,.063,.072],[0,.06,.067],[.038,.035]]),b.shape(Qn,[[-.157,.077,.089,.006],[-.127,.077,.09,.006],[-.118,.072,.083,.006,_e]]),b.line([0,-.321,.063],[0,-.131,.099],.009,Le),b.block(0,-.026,-.071,.09,.11,.024,vi),b.mount(x,e);const w=new je;w.shape(_e,[[-.102,.061,.129,-.052],[-.089,.067,.134,-.052,Cn],[-.078,.067,.135,-.052],[-.04,.067,.125,-.052,vi],[.007,.057,.073,-.011],[.063,.055,.056]]),w.block(0,-.052,.071,.082,.021,.012,Le),w.mount(_,e);const P=new je;P.shape(vi,[[-.325,.049],[-.294,.056,.069],[-.268,.074,.072],[-.243,.066,.067],[-.217,.071,.076],[-.138,.061,.065],[-.057,.076,.076],[.004,.083,.077],[.045,.066,.062],[.066,.033],[.07,0]]),P.shape(d===1?_e:Cn,[[-.181,.069,.073],[-.124,.068,.072]]),P.line([d*.019,.033,.074],[d*.022,-.134,.064],.006,Le),P.block(d*.069,-.151,0,.014,.024,.055,Oi),U1(P,d),P.mount(y,e);const A=new je;A.shape(_e,[[-.276,.037],[-.225,.047,.045],[-.194,.042],[-.142,.055,.05],[-.085,.059,.063,0,Qn],[-.036,.068],[.015,.047]]),A.shape(d===1?Le:Qn,[[-.239,.045,.046],[-.22,.049,.049]]),A.line([d*.034,-.187,.032],[d*.043,-.063,.051],.008,d===1?Le:Oi),A.mount(E,e);const C=new je;C.shape(Er,[[-.106,.027,.031],[-.087,.043,.051],[-.036,.043,.056],[.016,.033,.035]],9);for(let z=0;z<3;z++)C.block(d*.039,-.071+z*.019,-.002,.009,.009,.059,Qn);C.mount(D,e)}return{body:i,b:t,clothMat:e,flutter:u}}function F1(i,t){const e=new yn;i.add(e);const n=new je;n.shape(_e,[[-.225,0],[-.223,.024,.024,0,Pn],[-.197,.023],[-.186,.021],[.082,.021],[.094,.024,.024,0,Pn],[.104,.024]]);for(let c=0;c<11;c++){const l=-.194+.024*c;for(const h of[-1,1])n.grid(12,1,(f,u)=>{const m=f*2*ve;n.add(.023*Wt(m),l+.013*Wt(2*m)*h+.006*u,.023*Me(m),h===1?Le:9777729)})}n.shape(Er,[[.1,.034],[.109,.097,.088],[.115,.105,.095,0,Pn],[.126,.105,.095,0,Pn],[.132,.097,.088],[.137,.035,.029,0,_e],[.178,.033,.022,0,Pn]],24);for(let c=0;c<12;c++){const l=c*ve/6;n.line([.041*Me(l),.137,.033*Wt(l)],[.089*Me(l),.135,.078*Wt(l)],.005,Pn)}n.mount(e,t);const r=(c,l,h)=>{const f=new je;for(const m of[-1,1])f.grid(7,28,(v,g,d,p)=>{const M=.155+1.305*g,x=(.074-.021*g)*(1-$l(g,.93,1)),_=-.071*M*M+(v-.5)*x*c+.002*Wt(g*31)*(d===5),y=[6230566,16740472,10684195,16258361,16722228,16752271,ri,16774084][d];f.add(_,M,m*.015*c*Wt(v*ve)*(p===28?0:1),l||y)});const u=f.mount(e,h);u.castShadow=!l},s=new un({vertexColors:!0,side:Ae,toneMapped:!1});r(1,null,s);const o=e.children.at(-1).geometry.attributes.color,a=o.array.slice();o.setUsage(Dr);for(const c of[1.8,3.2])r(c,Le,new un({vertexColors:!0,side:Ae,toneMapped:!1,transparent:!0,opacity:.32/c,blending:On,depthWrite:!1,forceSinglePass:!0}));return e.userData.shine=(c,l)=>{const h=c*.48%1.54-.23;for(let f=0;f<o.count;f++){const u=Math.floor(f/8)%29/28,m=xi(1-Math.abs(h-u-.006*(f%8))*12,0,1)**2+.56*l;o.setXYZ(f,a[f*3]+m,a[f*3+1]+.92*m,a[f*3+2]+.88*m)}o.needsUpdate=!0,e.children.at(-1).material.opacity=.095+.24*l},e}function O1(i,t){const e=new je,n=[13935717,_e,vi,2367544,Er,_e,Cn,Le];for(let c=0;c<2;c++)e.grid(7,10,(l,h,f,u)=>{e.add(0,0,0,u===9?Cn:u===10?Pn:n[f])});const r=e.mount(i,t);r.frustumCulled=!1;const s=r.geometry,o=s.attributes.position;o.setUsage(Dr);const a=Mn();return(c,l,h,f,u)=>{for(let m=0;m<2;m++)for(let v=0;v<=10;v++){const g=m?1:-1,d=v*.1,p=Wt(l*5+d*6+g*.83);for(let M=0;M<8;M++){const x=[0,.027,.23,.48,.73,.9,.95,1][M],_=d*(.27+.125*(1-x)+.075*(1-m)),y=g*(.014+.161*x+d*(.04+.055*x+p*.024))+.24*f*d,E=.128-.086*x*x+_*(.33+.14*p+.71*h+.43*Math.abs(f)),D=.064-_*(.98-.36*h-.3*Math.abs(f))-.013*Wt(x*8+d*3);a.set(y,D,E).applyQuaternion(c.quaternion).add(c.position),o.setXYZ(m*88+v*8+M,a.x,Math.max(u+.013,a.y),a.z)}}o.needsUpdate=!0,s.computeVertexNormals()}}function B1(i,t,e){const n=new je,r=24;n.grid(4,r,(c,l,h)=>n.add(0,0,0,[Cn,Le,Kl,Le,15140647][h]));const s=n.mount(i,t);s.frustumCulled=!1;const o=s.geometry,a=o.attributes.position;return a.setUsage(Dr),(c,l,h,f,u,m)=>{for(let v=0;v<=r;v++){const g=v/r,d=l*4.7-g*6+(e?1.8:0),p=g*(e?.76:1.12),M=Wt(d)*.73-.48,x=Wt(d*.67)*.16+Wt(d*1.3)*.12;for(let _=0;_<=4;_++){const y=(_-2)*(e?.023:.039)*(1-.36*g),E=p+(_-2)*.022*g**9,D=c.x+E*((e?-.58:-.88)+x+.38*h+.18*f),I=c.y+E*(.17*Wt(d)+.08*Me(d*.65)-.49*g+.52*h+(e?-.12:.08)+.27*f),b=c.z+E*(.53+.65*h+.11*Me(d*.8)+.21*f),w=Wt(m*.5)*(2.74-2.13*g),P=D-c.x+y*Wt(M),A=b-c.z+y*Wt(M)+.016*Wt(_*ve/4),C=$l(u,.22,.78);a.setXYZ(v*5+_,c.x+P*Me(w)+A*Wt(w),Math.max(u+.014+.004*_,I+y*Me(M)),c.z+A*Me(w)-P*Wt(w)+C*y)}}a.needsUpdate=!0,o.computeVertexNormals()}}function z1(i){const r=new je,s=[.32,.81,1.32,1.46].map(u=>({height:u,curve:new xd(Array.from({length:9},()=>Mn()),!1,"catmullrom",.5)}));r.grid(3,32,(u,m)=>r.add(0,0,0,ri));const o=r.mount(i,new un({vertexColors:!0,transparent:!0,toneMapped:!1,depthWrite:!1,side:Ae,blending:On,forceSinglePass:!0}));o.frustumCulled=!1,o.visible=!1;const a=o.geometry.attributes.position,c=new Ge(new Float32Array(a.count*4),4);o.geometry.setAttribute("color",c);const l=Mn(),h=[0,.065,.48,.78];let f=!1;return(u,m,v)=>{if(!m){f=!1,o.material.opacity*=Math.exp(-v*26),o.material.opacity<.035&&(o.visible=!1);return}o.material.opacity=1,o.visible=!0;for(let g=0;g<4;g++){const{height:d,curve:p}=s[g],M=p.points,x=M.pop();if(x.set(-.071*d*d,d,0).applyQuaternion(u.quaternion).add(u.position),!f)for(const _ of M)_.copy(x);M.unshift(x);for(let _=0;_<=32;_++){const y=_/32,E=_*4+g;p.getPoint(y,l),a.setXYZ(E,l.x,l.y,l.z);const D=h[g]*(1-y)**1.4*Math.exp(-y*v*58);c.setXYZW(E,1,g===3?.67:.028,g===3?.57:.13,D)}}f=!0,a.needsUpdate=c.needsUpdate=!0}}async function k1(i){if(!i||!/\.vrm$/i.test(i.name))throw Error("VRoid Studio から書き出した .vrm を選択してください。");if(i.size>100*1024*1024)throw Error("100 MB 以下の VRM を選択してください。");const t=await i.arrayBuffer(),e=new DataView(t);if(t.byteLength<20||e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2||e.getUint32(8,!0)!==t.byteLength||e.getUint32(16,!0)!==1313821514)throw Error("有効な VRM ファイルを選択してください。");let n;try{n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,e.getUint32(12,!0))))}catch{throw Error("VRM ファイルのヘッダーを確認できません。")}if(!n.extensions?.VRM&&!n.extensions?.VRMC_vrm)throw Error("VRM 0.x または 1.0 のモデルが必要です。");if([...n.buffers||[],...n.images||[]].some(x=>x.uri&&!x.uri.startsWith("data:")))throw Error("外部の素材を参照しているモデルは読み込めません。");const[{GLTFLoader:r},{VRMLoaderPlugin:s,VRMUtils:o}]=await Promise.all([tc(()=>import("./GLTFLoader-B0-NIdGA.js"),__vite__mapDeps([0,1,2]),import.meta.url),tc(()=>import("./three-vrm.module-DDHnd7C1.js"),__vite__mapDeps([3,1,2]),import.meta.url)]),a=new hh;a.setURLModifier(x=>{if(!/^(blob:|data:)/.test(x))throw Error("外部ファイルは読み込めません。");return x});const c=new r(a);c.register(x=>new s(x));let l;try{l=await c.parseAsync(t,"")}catch{throw Error("VRM を読み込めません。書き出し設定を確認してください。")}const h=l.userData.vrm;if(!h?.humanoid)throw o.deepDispose(l.scene),Error("人型のボーンが見つかりません。");const f=h.scene,u=x=>h.humanoid.getNormalizedBoneNode(x),m=["hips","spine","chest","head"];for(const x of["left","right"])for(const _ of["UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot"])m.push(x+_);const v=Object.fromEntries(m.map(x=>[x,u(x)])),g=()=>{f.removeFromParent(),o.deepDispose(f)};if(m.some(x=>!v[x]&&x!=="chest"))throw g(),Error("アバターに必要な関節が不足しています。");const d=v.head.getWorldPosition(Mn()).y;if(!Number.isFinite(d)||d<.01)throw g(),Error("モデルの高さを取得できません。");const p=1.634/d,M=h.meta.metaVersion!=="0";M&&(f.rotation.y=ve),f.scale.setScalar(p),f.traverse(x=>{x.isMesh&&(x.frustumCulled=!1,x.castShadow=!0)});for(const x of["Index","Middle","Ring","Little"])for(const _ of["Proximal","Intermediate","Distal"]){const y=u("right"+x+_);y&&(y.rotation.z=M?1.06:-1.06)}return{body:f,b:v,vrm:h,scale:p,flip:M,dispose:g}}function V1(){const i=new yn,t=N1();i.add(t.body);const e=[!1,!0].map(_=>B1(t.body,t.clothMat,_)),n=O1(t.body,t.clothMat),r=F1(i,t.clothMat),s=z1(i),o=te(0,0,-ve/2),a=te(0,0,ve/2);let c=t,l=0,h=0,f=0,u=0,m=!0,v=te();const g=(_,y=0,E=0,D=0)=>i.worldToLocal(_.localToWorld(Mn(y,E,D)));function d(_=0,y={}){if(y.frozen&&!m)return;_=xi(_,0,.08),l+=_;const{action:E="idle",phase:D=0,combo:I=0,air:b=!1}=y,{b:w,body:P,vrm:A,flip:C}=c,z=xi(y.speed||0,0,1);f=on(f,z,m?1:1-Math.exp(-_*15)),h+=_*(8+7*f);const N=xi(D,0,1),F=E==="slash",k=E==="launch",R=F||k,G=F&&I%3===2,q=F&&I%3===1,K=E==="fall",ft=E==="down",ut=E==="rise",pt=K||ft||ut,ot=(Kt,me)=>$l(N,Kt,me),Q=(Kt,me,Ke)=>ot(Kt,me)*(1-ot(me,Ke)),rt=Wt(l*2.7),dt=Wt(h),W=E==="dash"?Wt(ve*N)**.49:0,B=E==="hurt"?Q(0,.16,.81):0,O=E==="hurt"?Q(.24,.65,1):0,st=G?.45:.32,S=ot(0,.145),H=R?(q?.91+.09*S:S)*(1-(k||q||G?1:.09)*ot(.68,1)):0,X=ot(st-.18,st+.18),$=R?Q(st-.17,st,st+.27):0,et=R?Q(0,st-.17,st+.01):0,vt=R?Q(st,st+.26,1):0,ht=(1-2*X)*(q?-1:1),at=G?ve*2*(1.055*ot(.035,.48)-.055*ot(.48,.86)):0,xt=on(.18-.2*dt*f,k?-.72+1.18*X:G?-.71+.92*X:-.92*ht,H)+.54*B,Ct=-.05-.3*f-.39*W+.028*rt+.56*B-.48*O-(k?.54*et-.27*vt:.16*et+.38*$+.27*vt)-.14*Number(G)*H,U=K?ot(0,.12):ft?1:ut?1-ot(.66,1):0,T=K?xi(N/.68,0,1):1,J=ut?ot(.04,.62):0,V=K?Q(.05,.4,.77):0,Y=K?Q(.68,.78,.98):0,tt=ut?Q(0,.44,.88):0,mt=ut?Q(.28,.64,1):0,_t=1.55*(.14*T+.86*T*T)*(1-J)-.045*Y,Pt=K&&N<.68?.165*Wt(ve*T):0,Nt=.29*(1-J),Mt=m||R||pt||E==="hurt"?1:1-Math.exp(-_*25);function Et(Kt,me,Ke){if(w[Kt]){if(Ke&&U>0&&me.slerp(Ke,U),A){const Vn=Kt.startsWith("right")?o:a;Kt.endsWith("UpperArm")?me.multiply(Vn):(Kt.endsWith("LowerArm")||Kt.endsWith("Hand"))&&me.premultiply(Vn.clone().invert()).multiply(Vn),C&&(me.x*=-1,me.z*=-1)}w[Kt].quaternion.slerp(me,Mt)}}const kt=te(_t,Nt,.05*V).premultiply(te(0,0,-.09*(1-J))),Ft=.055*f*dt-.17*ht*H-.21*B+.14*O;Et("hips",te(0,at+.38*xt+.15*dt*f,.018*rt+.036*f*dt),kt);const Tt=te(.64*Ct,.32*xt,Ft),qt=te(.36*Ct,.3*xt,.06*B),Z=te(.19*V-.05*Y-.48*tt-.36*mt,.16*V,-.075*tt),St=te(.022*rt-.06*Y-.38*tt-.18*mt,-.2*tt,.08*V);w.chest||(Tt.multiply(qt),Z.multiply(St)),Et("spine",Tt,Z),Et("chest",qt,St),Et("head",te(-.67*Ct+.018*rt+.23*B,-.76*xt,.032*Wt(l*1.5)+.33*B),te(-.07+.26*V-.26*Y-.42*tt+.44*mt,.46-.55*J,.13*(1-J)));for(const Kt of[-1,1]){const me=Kt===1?"right":"left",Ke=Math.max(0,-Kt*Me(h)),Vn=Kt*dt,Vr=(q?-Kt:Kt)===1;let Hn=on(.14-Kt*.19,.27+.79*Vn,f),qn=on(-.27,-.33-.95*Ke,f);const ji=k?.99*et+.21*$:G?.77*H:.42*H+.45*$;Hn=on(Hn,Vr?.33+ji:-.11+.17*ji,H),qn=on(qn,Vr?-.63-.58*ji:-.3-.35*ji,H),Hn=on(Hn,Kt===1?.98:-.31,W),qn=on(qn,Kt===1?-1.26:-.31,W),b&&(Hn=Kt===1?-.07+.29*H:1.02,qn=Kt===1?-.68:-1.25);const hi=Kt===1,Io=(hi?.53:.17)+(hi?.64:.31)*V+.14*Y+(hi?.72:1.08)*tt+.44*mt,Lo=(hi?-1.02:-.31)-.31*V-.22*Y-(hi?.78:1.46)*tt-.43*mt;Et(me+"UpperLeg",te(Hn+.23*B+.21*O,-Kt*(.08+.24*H),Kt*(.155-.095*f+.16*H)),te(Io,-Kt*.17,Kt*(hi?.33:.2))),Et(me+"LowerLeg",te(qn-.31*B-.45*O),te(Lo)),Et(me+"Foot",te(-(Hn+qn)*.81+f*(.11-.67*Ke)-(b?.27:0),0,-Kt*.075),te(-.09+.47*mt+.22*tt,0,-Kt*.18))}Et("leftUpperArm",te(on(-.17+f*(.67*dt-.29),-.61-.34*ht,H)-.42*W+.49*B,-.16*H,-.21-.13*f-(G?1.11:.55)*H-.94*B),te(.24+.85*V+.08*Y-.74*tt+.7*mt,-.13,-.73-.56*V+.4*mt)),Et("leftLowerArm",te(.39+f*(.68+.23*dt)+.41*H+.52*W+.88*O),te(.43+.54*V+.37*tt)),Et("leftHand",te(.19,0,-.16),te(.05+.79*mt));const wt=te(-.29-f*(.22+.22*dt)-.41*W+.58*B,0,.29+.14*f+.96*B),Dt=te(.47+.16*f+.45*O,-.05,.059),yt=k?.48-.72*X:G?1.38-1.24*ot(.11,.53):.93*ht+.19,gt=k?.39+2.27*X:G?1.27+.18*$:q?.8+1.5*S-1.68*X:1.46+.66*(1-2*X);wt.slerp(te(gt-.22,-yt,.11),H),Dt.slerp(te(.28+.64*et+.27*vt,.13-.34*ht,-.11),H),Et("rightUpperArm",wt,te(.12+.54*V+.15*Y+.13*mt,.05,1.17+.36*V-.41*mt)),Et("rightLowerArm",Dt,te(.06+.39*V+.21*mt,-.1,.14)),Et("rightHand",te(.1-.23*$,0,.03-.27*et),te(.1,0,-.18)),P.position.set(.07*H*ht-.09*B,0,.1*B-.16*$+.08*et+.12*U);let It=1/0;for(const Kt of[w.leftFoot,w.rightFoot])for(const me of[-.16,.056]){const Ke=A?g(Kt).y-.092:g(Kt,0,-.102,me).y;It=Math.min(It,Ke)}if(pt)for(const[Kt,me]of[["head",.167],["hips",.125],["chest",.137],["leftUpperArm",.08],["rightUpperArm",.08],["leftLowerArm",.07],["rightLowerArm",.07],["leftHand",.076],["rightHand",.096]])w[Kt]&&(It=Math.min(It,g(w[Kt]).y-me));P.position.y=b&&!pt?-.08:xi(-It,-1.25,.14)+Pt,A?.update(_);const Xt=A?g(w.rightHand,C?-.063:.063,0,0):g(w.rightHand,0,-.059,0);r.position.copy(Xt);const fe=k?.79-1.6*X:G?1.87-1.63*ot(.04,.4)-1.22*vt:1.78*ht,ee=k?-.57+1.62*X+.59*ot(.32,.56):G?-.11+.25*X:q?-.79+1.73*S-1.88*X:.79*(1-2*X),Sn=2.19+.26*f+.22*W,tn=on(on(Sn,fe,H)-at,.84+.83*V+.43*tt,U),Es=on(on(-.39+.02*rt+.16*f+.34*W+.65*B,ee,H),-.18+.72*V+.12*Y-.21*mt,U),bn=Math.max(Es,Math.asin(xi((.13-.1*U-Xt.y)/1.46,-.93,.12))),kr=Mn(Wt(tn)*Me(bn),Wt(bn),-Me(tn)*Me(bn)),ws=new Ti().setFromUnitVectors(D1,kr).multiply(te(0,.27+.82*H-.9*U));if(v.slerp(ws,Mt),r.quaternion.copy(v),r.userData.shine(l,$),s(r,R&&N>(G?.16:.1)&&N<(G?.7:.55),_),!A){const Kt=P.worldToLocal(w.chest.localToWorld(Mn(-.023,.25,.116))),me=G?Wt(at*.5):H*ht*.63;n(w.hips,l,f,me,-P.position.y),t.flutter(l,f,me);for(const Ke of e)Ke(Kt,l,f,Math.max(W,H,V),-P.position.y,at)}m=!1}function p(_){c.dispose?.(),t.body.visible=_===t,c=_,_!==t&&i.add(_.body),m=!0,f=0,d(0)}async function M(_){const y=++u,E=await k1(_);if(y!==u){E.dispose();return}p(E)}function x(){++u,p(t)}return d(0),{root:i,update:d,loadVRM:M,reset:x}}const _n=8,oe=384,ti=768,H1=16,_h=["#ff3b51","#32edff","#ff2740","#ff872e","#5dafff","#f52b62","#f73132","#1cc9ff"],G1=["朱雀堂","月光電機","赤鬼横丁","鳥ノ屋","東都薬局","夜光劇場","鬼火飯店","青葉通り"],W1=["御守","月光","百鬼夜行","やきとり","薬局","夜光座","中華","青葉"],Sf=[["#222948","#150e27","#442439","#ff4238","#ff582b","rain",_h],["#143455","#050f2b","#13668a","#64edff","#4acbff","rain",["#43f7ff","#357fff","#86ffee","#9b98ff","#008fff","#99ecff","#5cc9ff","#2d81ff"]],["#513548","#291a39","#a75230","#ffbf59","#ffa045","dust",["#ffaf30","#ffa26e","#ffd688","#ff6a22","#efab68","#e25466","#ffe5ae","#f9945b"]],["#332357","#0e0d39","#582b81","#d394ff","#e685ff","petals",["#bd66ff","#ff6de0","#a184fa","#e9ccff","#816fff","#ea8dff","#687fff","#e457fe"]],["#103f3e","#061c30","#126253","#75ffbd","#73fa82","mist",["#61e992","#54ffbe","#e8e77d","#57d3a7","#78ffe7","#85db49","#32cb95","#dbff96"]],["#395b7e","#142348","#5691b7","#dcfaff","#d9f7ff","snow",["#9ad9ff","#defcff","#92aaff","#afd8fe","#6eabff","#c1fbff","#80bbfc","#6b9be7"]],["#4c2058","#200933","#842374","#ff63ce","#fc3ba7","rain",["#ff2489","#00ecff","#ff1caa","#ff74f8","#2ee5ff","#ff48bd","#c84ae1","#ff4790"]],["#502436","#250f1d","#912e14","#ff660e","#ff6f12","fire",["#ff4a16","#ff751e","#ff3913","#f4aa36","#f85d2b","#ff3034","#ffb33c","#ff5322"]],["#332b2b","#080910","#5b3916","#ffcb79","#ffcf75","eclipse",["#f5b646","#b88056","#ffd481","#cc9246","#dacfa7","#ffb735","#b28650","#ffdf99"]]].map(([i,t,e,n,r,s,o],a)=>({index:a,mist:i,night:t,horizon:e,moon:n,ember:r,weather:s,tints:o})),Jl=i=>Sf[i?.theme]||Sf[0],vh=i=>1-Math.abs(i.x)/5.55,An="#10162a",fs='"Yu Gothic", "Hiragino Sans", "Noto Sans CJK JP", sans-serif',Wi='"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';function wr(i,t,e,n=!1){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d",{willReadFrequently:!0}),i,t);const s=new Ss(r);return s.colorSpace=Ve,n&&(s.wrapS=s.wrapT=ps),s}function Sr(i,t,e,n,r,s=1){const o=i.createRadialGradient(e,n,0,e,n,r);o.addColorStop(0,t),o.addColorStop(.25,t+"61"),o.addColorStop(1,t+"00"),i.globalCompositeOperation="lighter",i.globalAlpha=s,i.fillStyle=o,i.fillRect(e-r,n-r,2*r,2*r),i.globalCompositeOperation="source-over",i.globalAlpha=1}function xh(i,t=Jl(),e=!0){const n=t.tints,r=wr(_n*oe,ti,a=>{const c=(l,h,f,u,m)=>{a.fillStyle=l,a.fillRect(h,f,u,m)};for(let l=0;l<_n;l++){const h=n[l],f=t.index?[t.ember,h,t.moon,t.horizon]:["#58b2da","#f1b188","#7ae1fd","#315d97"];a.save(),a.translate(l*oe,0),a.beginPath(),a.rect(0,0,oe,ti),a.clip(),c(["#1f2741","#182136","#222441","#142137"][l%4],0,0,oe,ti);for(let g=0;g<ti;g+=11)c("#06091c62",0,g,oe,1);for(let g=0;g<oe;g+=32)c("#05081f44",g,0,1,ti);const u=l%3+3,m=(oe-32)/u;for(let g=0;g<4;g++){const d=g*144+22;for(let p=0;p<u;p++){const M=24+p*m,x=m-16,_=61+8*(l%3),y=i()<.35;c("#090d1a",M-5,d-6,x+10,_+14),c("#374660",M-3,d-2,x+6,_+6);const E=a.createLinearGradient(0,d,0,d+_);E.addColorStop(0,y?f[Math.floor(i()*4)]:"#1d2946"),E.addColorStop(1,y?"#202a4a":"#0d1326"),c(E,M,d,x,_);const D=i()*_*.62;c("#070e24bf",M,d,x,D);for(let I=D;I<_;I+=6)c("#0206194d",M,d+I,x,2);if(y&&c("#bdffff9a",M+7,d+D+3,x-17,3),c(An,M+x*.5-2,d,4,_),c(An,M,d+_*.7,x,3),(g+l)%3===1){c(An,M-6,d+_-26,x+12,4);for(let I=M-6;I<M+x+8;I+=11)c(An,I,d+_-26,2,33)}}c("#354362",0,d+100,oe,3),c("#0b1122",0,d+103,oe,9)}for(let g=0;g<12e3;g++)c(g%2?"#10112f3a":"#5260ad15",i()*oe,i()*ti,1+i()*3,i()*6);c("#070b1b",0,559,oe,209),c("#11162b",10,621,oe-20,130);for(let g=0;g<5;g++){const d=g*66+25;if(l%3===0&&g<3){c("#323a50",d,620,66,120);for(let p=622;p<738;p+=5)c("#161a30",d,p,66,2);c("#111828",d,732,66,7)}else{const p=a.createLinearGradient(0,620,0,719);p.addColorStop(0,h+"8a"),p.addColorStop(1,"#0d1326"),c(p,d,620,60,106);for(let M=0;M<3;M++){for(let x=0;x<6;x++)c(i()>.5?"#ece9ce4f":"#090f1f9f",d+1+10*x,647+23*M,8,-4-i()*13);c(An,d,647+23*M,60,4)}c("#0e1326",d+26,618,5,108),c("#a2b7ce",d+10,668,2,20)}}c(h,14,565,oe-28,50),c(l%2?"#0b1022":"#2c0b1e",17,568,oe-34,44),a.fillStyle=l%2?h:"#fff8de",a.font="900 35px "+(l%2?fs:Wi),a.textAlign="center",a.shadowColor=h,a.shadowBlur=10,a.fillText(G1[l].split("").join(" "),oe/2,603),a.shadowBlur=0,c("#0d1427",5,615,oe-10,5);for(let g=18;g<oe;g+=89)Sr(a,h,g,598,160,.13);if(c("#091227",0,741,oe,27),l===4){c("#a3adc6",oe-90,644,60,96),c("#152c46",oe-87,648,54,45);for(let g=0;g<3;g++)for(let d=0;d<6;d++)c([h,"#effaff","#61c6de"][Math.floor(i()*3)],oe-85+d*8,650+g*14,5,9),c("#cfffff",oe-86,660+g*14,50,2);c("#db3546",oe-87,695,54,8),c(An,oe-75,721,34,10),Sr(a,"#54ceff",oe-60,665,140,.32)}c("#0608199d",17,620,oe-34,9),c("#0a0c1cc4",12,729,oe-24,14);const v=a.createLinearGradient(0,645,0,741);v.addColorStop(0,"#0b122200"),v.addColorStop(1,"#030719b2"),c(v,2,645,oe-4,97);for(let g=0;g<38;g++){const d=i()*oe;c("#03071638",d,618,1+i()*3,6+i()*89)}for(let g=0;g<5;g++){if((l+2*g)%4===1||(l+g)%3===2)continue;const d=33+64*g,p=684+(g+l)%4*5;c("#172332",d,p,32,27),c(g%2?"#998e86":"#732337",d+1,p+1,30,25);for(let M=0;M<4;M++)c(g%2?"#242e40":"#c6aa8e",d+5,p+5+M*5,21-M%3*3,2)}l%3===0&&(a.save(),a.translate(127,677),a.rotate(-.18),c("#b1a489",-39,-13,78,25),a.fillStyle="#642136",a.font="bold 17px "+fs,a.fillText("一時閉鎖",0,6),a.restore());for(let g=0;g<2;g++){const d=g?oe-16:10,p=510-g*144;c("#0a0d20",d-5,0,12,ti),c("#3e4561",d-4,0,6,ti);for(let x=8;x<ti;x+=60)c(An,d-5,x,10,5);const M=g?d-80:d+12;c("#070d23",M-3,p,70,41),c("#384363",M,p-5,63,36);for(let x=0;x<8;x++)c("#141d3a",M+3,p+x*3,29,2);a.fillStyle=An,a.beginPath(),a.arc(M+46,p+13,13,0,2*Math.PI),a.fill();for(let x=0;x<6;x++)c("#475068",M+36+x*4,p+2,1,23)}a.restore()}},!0);r.anisotropy=4;const s=wr(160*_n,576,a=>{for(let c=0;c<_n;c++){a.save(),a.translate(c*160,0);const l=n[c],h=Array.from(W1[c]);a.fillStyle=An,a.fillRect(0,0,160,576),a.fillStyle=l,a.fillRect(3,3,154,570),a.fillStyle=c%3===0?"#2b091b":c%3===1?"#051d32":"#240a1b",a.fillRect(7,8,146,560),a.shadowColor=l,a.shadowBlur=20,a.strokeStyle=l,a.lineWidth=4,a.strokeRect(15,20,130,536),a.lineWidth=2,a.fillStyle=l,a.fillRect(29,34,102,30),a.fillRect(29,510,102,30),a.textAlign="center",a.textBaseline="middle",a.font="900 17px "+fs,a.fillStyle=An,a.fillText("第  "+(c+1)+"  区",80,50),a.fillText(["奉納","修理受付","東都","炭火焼","処方箋","上映中","本店","商店街"][c],80,525);const f=420/h.length;a.font="900 "+Math.min(105,f-5)+"px "+(c%2?fs:Wi),a.fillStyle=c%3===0?"#fff4cc":c%3===1?"#beffff":"#ffd1cb",h.forEach((u,m)=>a.fillText(u,80,74+f*(m+.5))),a.restore()}});if(!e)return{fronts:r,signs:s};const o=wr(2048,512,(a,c,l)=>{a.drawImage(r.image,0,0,c,l);for(let f=0;f<_n;f++){const u=(f+.5)*c/_n;a.drawImage(s.image,f*160,0,160,576,u-27,245,54,157),Sr(a,n[f],u,397,160,.86),Sr(a,n[f],u,320,114,.58)}const h=document.createElement("canvas");h.width=c,h.height=l,h.getContext("2d",{willReadFrequently:!0}).drawImage(a.canvas,0,0),a.filter="blur(4px)",a.drawImage(h,0,0)},!0);return{fronts:r,signs:s,reflection:o}}function X1(i){const e=new Uint8Array(262144),n=Float32Array.from({length:256*256},i),r=(a,c,l)=>n[a%l*256+c%l];function s(a,c,l){const h=a*l/256,f=c*l/256,u=h|0,m=f|0,v=h-u,g=f-m;return((1-v)*r(u,m,l)+v*r(u+1,m,l))*(1-g)+((1-v)*r(u,m+1,l)+v*r(u+1,m+1,l))*g}for(let a=0;a<256;a++)for(let c=0;c<256;c++){const l=4*(a*256+c);e[l]=255*i(),e[l+1]=255*(.57*s(a,c,64)+.43*s(a,c,128)),e[l+2]=255*(.4*s(a,c,8)+.35*s(a,c,16)+.25*s(a,c,32)),e[l+3]=255}const o=new Fl(e,256,256);return o.wrapS=o.wrapT=ps,o.magFilter=Ln,o.minFilter=yi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function q1(i,t){const e=new pe(new Ci(2,2,2),new Fe({uniforms:t,side:He,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float alert, clock, districtId;
      uniform vec3 moonColor, highSky, lowSky;
      varying vec3 vDir;
      float hash(float x){return fract(sin(x*53.27)*1933.123);}
      void main(){
        vec3 dir=normalize(vDir);
        vec2 uv=dir.xy;
        vec2 p=uv-vec2(.003,.153);
        float r=length(p);
        vec3 cloud=texture2D(grain,uv*vec2(.9,6.)+vec2(clock*.0017,0.)).rgb;
        float vapor=cloud.b*.64+cloud.g*.28+cloud.r*.08;
        vec3 color=mix(vec3(.042,.065,.148),vec3(.002,.003,.025),smoothstep(.035,.34,uv.y));
        if(districtId>.5)color=mix(lowSky,highSky,smoothstep(-.03,.42,uv.y));
        vec3 red=vec3(1.,.028,.037);
        vec3 light=districtId<.5?red:mix(moonColor,red,alert*.75);
        color*=.55+vapor;
        color+=light*(.48+.22*alert)*exp(-max(0.,r-.078)*14.)*(.18+.92*vapor);
        color+=red*.18*alert;
        vec3 rock=texture2D(grain,p*4.).rgb;
        float crater=rock.b*.6+rock.g*.31+rock.r*.09;
        vec3 disk=mix(vec3(.39,.002,.008),vec3(1.24,.052,.025),crater+smoothstep(.057,.086,r)*.42);
        if(districtId>.5)disk=light*(.55+crater*.77+smoothstep(.054,.086,r)*.58);
        if(districtId>7.5){
          // Thin backlit corona and dark occulting disk above the ninth gate.
          float rays=.61+.39*sin(atan(p.y,p.x)*64.+rock.g*5.);
          color+=light*exp(-abs(r-.081)*35.)*(.18+rays*.46);
          disk=mix(vec3(.004,.003,.008),light*2.1,smoothstep(.073,.079,r));
        }
        color=mix(color,disk,1.-smoothstep(.080,.081,r));
        color*=1.-.57*smoothstep(.56,.77,vapor);
        for(int i=0;i<2;i++){
          float k=float(i);
          vec2 cell=uv*vec2(47.-11.*k,143.-30.*k)+17.*k;
          float b=floor(cell.x);
          float h=(.032+.058*hash(b))*(1.13-.32*k);
          float x=fract(cell.x);
          if(uv.y<h){
            color=vec3(.023,.026,.068)*(1.-.45*k);
            if(fract(cell.y)<.4 && fract(x*5.)<.37 && hash(floor(cell.y)*13.+b+floor(x*5.))<.25)color+=vec3(.022,.07,.124);
          }else if(abs(x-.55)<.02 && uv.y<h+.024 && hash(b)>.52){
            color=uv.y>h+.021?red:vec3(.023,.026,.068);
          }
        }
        // The distant keep is a silhouette of staggered, swept eaves.
        float dx=abs(uv.x+.018);
        for(int layer=0;layer<4;layer++){
          float j=float(layer);
          float y=uv.y-.063-j*.012;
          float w=.036-.005*j;
          float q=dx/w;
          if(q<.65 && y>-.027 && y<.002) {
            color=vec3(.022,.021,.047);
            if(y<-.002 && y>-.007 && fract(q*6.)<.55)color=vec3(.34,.058,.02);
          }
          if(q<1. && y>-.002 && y<.002+.016*pow(1.-q,3.)+.004*q*q*q)
            color=vec3(.012,.014,.03);
        }
        if(dx<.0011 && uv.y<.122 && uv.y>.104)color=vec3(.015,.015,.032);
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));e.frustumCulled=!1,e.renderOrder=100,i.add(e)}function Y1(i){const t=wr(768,2048,(e,n,r)=>{e.fillStyle="#808080",e.fillRect(0,0,n,r);for(let s=0;s<65;s++){let o=i()*n,a=i()*r;const c=i()*Math.PI*2;e.beginPath(),e.moveTo(o,a);for(let l=0;l<14;l++)o+=Math.cos(c)*5+i()*11-5.5,a+=Math.sin(c)*6+i()*11-5.5,e.lineTo(o,a);e.lineWidth=3,e.strokeStyle="#37373755",e.stroke(),e.lineWidth=.95,e.strokeStyle="#181818d0",e.stroke()}for(let s=0;s<6;s++){const o=s%2===0?214:552,a=110+320*s;e.save(),e.translate(o,a);for(const[c,l]of[[26,"#161616"],[25,"#a2a2a2"],[23,"#373737"],[21,"#6b6b6b"],[19,"#303030"]])e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fillStyle=l,e.fill();for(let c=0;c<16;c++)e.rotate(Math.PI/8),e.fillStyle="#929292",e.fillRect(-1,11,2,6),e.fillStyle="#777",e.fillRect(0,5,1.5,4);e.restore()}for(let s=57;s<r;s+=289)for(const o of[33,n-51]){e.fillStyle="#131313",e.fillRect(o,s,18,42),e.fillStyle="#777";for(let a=0;a<10;a++)e.fillRect(o,s+2+a*4,18,1.5)}e.fillStyle="#d3d3d3",e.font="900 68px sans-serif",e.save(),e.translate(220,646),e.scale(1,1.8),e.fillText("30",-38,0),e.restore();for(let s of[266,319])e.beginPath(),e.moveTo(501,s),e.lineTo(548,s-22),e.lineTo(595,s),e.strokeStyle="#d7d7d7",e.lineWidth=13,e.stroke()},!0);return t.colorSpace=si,t}function j1(i,t){const e=new pe(new wi(12,380),new Fe({uniforms:t,vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D grain, reflection, paving;
      uniform vec3 impact;
      uniform float floorHeight;
      uniform float clock, alert;
      uniform vec3 mist, moonColor;
      uniform float districtId, goal;
      varying vec3 world;
      float line(float x,float center,float width){
        float t=abs(x-center)-width;
        return 1.-smoothstep(-.014,.014,t);
      }
      // A jittered rain impact in each square. Derive a signed normal
      // perturbation from the expanding crest and the trailing ring.
      vec3 rainRing(vec2 q,float t){
        q=mat2(.843,.538,-.538,.843)*q;
        vec2 key=floor(q);
        vec3 seed=fract(key.xyx*vec3(.1031,.1030,.0973));
        seed+=dot(seed,seed.yxz+33.33);
        seed=fract((seed.xxy+seed.yzz)*seed.zyx);
        float life=t*(.64+seed.y*.58)+seed.z*5.72;
        vec2 shift=fract(seed.xy+floor(life)*vec2(.35,.62));
        vec2 d=fract(q)-.5-(shift-.5)*.48;
        float phase=fract(life);
        float radius=length(d);
        float edge=radius-phase*(.18+seed.x*.125);
        float f=(1.-phase)*(1.-smoothstep(.15,.253,radius))*smoothstep(.13,.36,seed.z);
        float ring=(1.-smoothstep(.003,.024,abs(edge)))*f;
        float tail=(1.-smoothstep(.004,.016,abs(edge+.058)))*f;
        return vec3(d*(ring-tail)/max(radius,.02),ring+.57*tail);
      }
      void main(){
        vec3 ray=world-cameraPosition;
        float dist=length(ray);
        vec2 p=world.xz;
        vec3 grit=texture2D(grain,p*.27).rgb;
        vec3 puddle=texture2D(grain,p*vec2(.069,.125)).rgb;
        vec3 noise=texture2D(grain,p*vec2(.049,.23)+clock*.013).rgb;
        vec3 micro=texture2D(grain,p*.653).rgb;
        float wet=smoothstep(.404,.585,.76*puddle.b+.24*grit.b);
        float rough=(.71-wet*.55)*(.31+.69*smoothstep(2.,12.,dist));
        vec3 ripple=rainRing(p*1.65,clock)*(1.-smoothstep(6.,16.,dist))*(.27+wet*.84);
        float dx=ray.x+(grit.g-.5)*(.14+rough*.55)+(puddle.b-.5)*.14+ripple.x*.46;
        float side=sign(dx);
        float k=clamp((7.38-side*p.x)/max(abs(dx),.01),0.,24.);
        vec2 uv=vec2((side*(p.y+ray.z*k)+(side>0.?-4.:0.))/64.,-ray.y*k/16.);
        uv+=rough*vec2((grit.r-.5)*.08+(noise.g-.5)*.07,(puddle.r-.5)*.28+(grit.g-.5)*.63+(noise.b-.5)*.28);
        uv+=ripple.xy*vec2(.025,.126);
        vec3 reflected=texture2D(reflection,vec2(uv.x,clamp(uv.y,.01,.99)),-1.1).rgb;
        reflected*=1.-smoothstep(.58,1.1,uv.y);
        vec3 road=vec3(.004,.009,.019)*(.61+grit.r*.47+puddle.b*.56);
        float x=abs(p.x);
        float wheel=1.-smoothstep(.08,.24,abs(abs(x-2.52)-.82)+(noise.b-.5)*.18);
        float stripe=line(x,4.98,.068)+line(x,5.42,.033);
        float crossing=(1.-step(.46,fract((p.x+.18)/1.04)))*line(mod(p.y+3.,40.),.9,.9)*step(x,4.76);
        float stopLine=line(mod(p.y+3.,40.),2.64,.105)*step(x,4.76);
        float paint=clamp(stripe+crossing+stopLine,0.,1.)*smoothstep(.25,.59,.5*grit.r+.5*puddle.g);
        road+=vec3(.17,.213,.24)*paint*(.53+.47*grit.g);
        float middle=line(x,0.,.05)*step(.48,fract((p.y+1.2)/6.))*step(4.,mod(p.y+3.,40.));
        road+=middle*vec3(.21,.126,.045)*grit.r;
        float center=exp(-abs(dx*3./dist+.018+(grit.g-.5)*.16)*5.);
        float hot=exp(-abs(x-4.62)*1.45);
        float cone=exp(-abs(mod(p.y+.92-(p.x>0.?4.:0.),16.)-8.)*.37);
        vec3 red=vec3(1.,.012,.018);
        vec3 light=districtId<.5?red:moonColor;
        float fresnel=.37+.63*pow(clamp(1.-abs(ray.y)/dist,0.,1.),2.);
        road+=reflected*(.17+wet*.71+grit.r*.45)*(.86-paint*.28)*(.52+fresnel);
        road*=1.-wheel*.18;
        road+=vec3(.055,.091,.155)*ripple.z*(.43+wet);
        road+=vec3(.06,.102,.146)*smoothstep(.86,.99,micro.r)*(1.-wet)*hot;
        road+=light*center*(.073+.13*wet)*(.18+grit.r*.82)*smoothstep(2.,15.,dist);
        road+=vec3(.072,.19,.26)*hot*cone*(.5+wet);
        road+=red*.19*exp(-abs(p.y+goal)*.24);
        // Mirrored lamp heads. At grazing angles their image breaks into
        // horizontal glints on rough ground and converges on smooth pools.
        float projection=1.+5.04/cameraPosition.y;
        vec2 lamp=world.xz+ray.xz*(projection-1.);
        float lampZ=mod(lamp.y+(lamp.x>0.?-11.08:-7.08)+8.,16.)-8.;
        vec2 delta=vec2(abs(lamp.x)-4.62,lampZ);
        delta+=vec2(.45,1.75)*(noise.rg-.5)*(1.+rough*4.)+ripple.xy*.62;
        float strip=exp(-abs(delta.x)*2.6-abs(delta.y)*.49);
        road+=vec3(.28,.69,.99)*strip*(.3+wet*.72+micro.r*.41);
        float dim=texture2D(paving,vec2((p.x+6.)/12.,p.y/32.)).r;
        road*=smoothstep(.04,.51,dim)*.83+.17;
        road+=vec3(.23,.246,.24)*max(0.,dim-.505)*(.43+grit.g);
        vec2 hit=p-impact.xy;
        vec2 mirror=world.xz+ray.xz*(1./cameraPosition.y)-impact.xy;
        float hotSpot=exp(-dot(hit,hit)*.35)*.27+exp(-abs(mirror.x)*2.1-abs(mirror.y)*.8)*1.6;
        road+=(impact.z/(1.+floorHeight*floorHeight*.21))*vec3(1.,.77,.42)*hotSpot*(.36+wet*.72+micro.g*.34);
        // Grounding shadows along the kerb, under the guard rail and lamp posts.
        road*=1.-.64*smoothstep(5.13,5.67,x);
        road*=1.-.51*smoothstep(4.43,5.61,x)*exp(-abs(mod(p.y+.92-(p.x>0.?4.:0.),16.)-8.)*1.8);
        road=mix(road,road*vec3(1.3,.38,.48)+red*(.045+.15*hot+.11*center)*(.52+grit.g),alert);
        float fog=1.-exp(-.00081*dist*dist);
        gl_FragColor=vec4(mix(road,mist,fog),1.);
        #include <colorspace_fragment>
      }`}));e.renderOrder=5,e.rotation.x=-Math.PI/2,e.position.z=-166,i.add(e)}function yh(){return wr(2048,512,i=>{for(let t=0;t<8;t++){i.save(),i.translate(t*256,0);const e=(r,s,o,a,c)=>{i.fillStyle=r,i.fillRect(s,o,a,c)},n=(r,s,o,a,c,l=fs)=>{i.fillStyle=s,i.font="900 "+c+"px "+l,i.textAlign="center",i.fillText(r,o,a)};if(e("#151726",0,0,256,512),t===0){e("#dbcdb1",4,5,248,502),e("#961023",13,15,230,78),n("警 告","#fff4d1",128,75,55);for(let r=0;r<4;r++)n("立入禁止"[r],"#391520",128,197+79*r,81,Wi);e("#941926",23,466,210,8)}else if(t===1){e("#832437",0,0,256,512),e("#d8dfed",9,13,238,251);for(let r=0;r<3;r++){e("#102841",16,26+75*r,224,58);for(let s=0;s<8;s++){const o=20+28*s,a=32+75*r;e(_h[(s*3+r)%8],o,a+12,18,35),e("#fff6eb",o,a+24,18,8),e("#c7eafa",o+4,a+6,10,6),e("#14ceff",o,a+54,16,4)}e("#e9ffff",14,26+75*r,228,5)}e("#1c1f2e",135,270,106,77),e("#55ffd6",151,286,60,11),e("#575675",179,319,45,10),e("#61102a",23,379,210,71),e("#131824",27,389,202,49),n("冷たい","#ffe3e0",69,315,27),Sr(i,"#61ccfb",128,115,191,.42)}else if(t===2)e("#080b18",3,6,250,500),e("#c89a52",18,17,220,478),e("#181323",24,23,208,466),n("鬼","#ffe7a9",127,219,171,Wi),n("門","#ffe7a9",127,413,171,Wi);else if(t===3){e("#d49824",0,0,256,512);for(let r=-1;r<4;r++)i.beginPath(),i.moveTo(86*r,0),i.lineTo(86*r+46,0),i.lineTo(86*r+90,512),i.lineTo(86*r+44,512),i.fillStyle="#201824",i.fill()}else if(t===4){e("#074259",8,6,240,500),e("#92dacf",17,20,221,2),e("#92dacf",17,488,221,2),n("東 都 市","#ddfef5",128,72,36);for(let r=0;r<3;r++)n("百鬼町"[r],"#ebfff7",128,184+85*r,80);n("1–07","#ebfff7",128,451,64)}else if(t===5){const r=i.createLinearGradient(0,0,256,0);r.addColorStop(0,"#88112b"),r.addColorStop(.52,"#ff9546"),r.addColorStop(1,"#88112b"),e(r,0,0,256,512);for(let s=6;s<512;s+=18)e("#380a182e",0,s,256,5);n("酒","#2e101d",128,225,137,Wi),n("処","#2e101d",128,384,137,Wi)}else if(t===6){e("#233153",7,8,242,496),e("#0c172b",26,122,204,208),n("捜 索 中","#ffd9cf",128,91,48),n("？","#db4564",128,265,143);for(let r=0;r<7;r++)e("#8291a6",28,353+16*r,200-r%3*15,5)}else{e("#101322",7,8,242,496);for(let r=0;r<4;r++)e("#34374f",20,12+r*124,215,118),n(["一階","二階","三階","四階"][r],"#f1cda7",128,71+r*124,42),n(["喫茶","雀荘","診療所","美容室"][r],"#8bbcda",128,107+r*124,26)}i.restore()}})}function Z1(i){return new Fe({uniforms:i,vertexShader:`
      varying vec3 tint, wp, face;
      void main(){
        tint=instanceColor;
        vec4 world=instanceMatrix*vec4(position,1.);
        face=normalize(mat3(instanceMatrix)*normal);
        wp=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec3 tint, wp, face;
      uniform float alert,clock;
      uniform sampler2D grain, reflection;
      uniform vec3 impact,mist;
      uniform float floorHeight;
      void main(){
        vec3 n=normalize(face);
        vec3 view=normalize(cameraPosition-wp);
        float fresnel=pow(1.-clamp(dot(n,view),0.,1.),3.);
        float distanceTo=length(wp-cameraPosition);
        float side=sign(wp.x);
        float sx=abs(wp.x);
        float lampZ=mod(wp.z+.92-(side>0.?4.:0.),16.)-8.;
        vec3 toLamp=vec3(4.62*side-wp.x,5.04-wp.y,-lampZ);
        vec3 L=normalize(toLamp);
        float proximity=6./(3.6+dot(toLamp,toLamp));
        float spec=pow(max(0.,dot(n,normalize(view+L))),28.);
        float ao=.51+.49*smoothstep(.02,.47,wp.y);
        float speck=texture2D(grain,(wp.xz+wp.y*vec2(.27,.61))*.37).g;
        float lum=max(max(tint.r,tint.g),tint.b);
        float lit=smoothstep(.27,.7,lum);
        vec3 col=tint*(.56+.22*n.y+.36*n.z+.17*speck);
        vec3 cool=vec3(.28,.64,.98);
        vec3 cherry=vec3(1.,.02,.086);
        col+=cool*proximity*(max(dot(L,n),0.)*(.092+tint*.54)+.44*spec);
        col+=fresnel*mix(cool,cherry,.48+alert*.48)*(.015+.025*speck);
        col+=cherry*(alert*.079+.035)*exp(-abs(lampZ)*.62);
        col=mix(col,tint*(.8+.35*max(0.,n.y)+.25*n.z),lit);
        if(wp.y<.18 && sx>5.76){
          vec2 uv=vec2((side*wp.z+(side>0.?-4.:0.))/64.,(7.8-sx)*.15);
          vec3 mirror=texture2D(reflection,uv+vec2(0.,.045*speck)).rgb;
          col+=mirror*(.21+.21*speck);
          vec2 tiled=fract(wp.xz*2.);
          col*=.53+.47*smoothstep(.012,.033,min(tiled.x,tiled.y));
          if(abs(sx-6.76)<.16){
            float tactile=length(fract(wp.xz*15.)-.5);
            col+=vec3(.19,.091,.012)*(.54+.55*smoothstep(.18,.36,tactile));
          }
        }
        vec3 toFlash=vec3(impact.x-wp.x,1.25+floorHeight-wp.y,impact.y-wp.z);
        col+=vec3(1.,.78,.48)*impact.z*(.13+.6*max(0.,dot(n,normalize(toFlash))))/(1.+.14*dot(toFlash,toFlash));
        float fog=1.-exp(-distanceTo*distanceTo*.00082);
        gl_FragColor=vec4(mix(col*ao,mist,fog),1.);
        #include <colorspace_fragment>
      }`})}function $1(i,t,e,n,r,s){const o=s.tints,a=n.goal.value,c=r?.at(a)||{x:0,y:0},l=W=>r?.at(Math.max(0,Math.min(a,-W))).y||0,h=Math.ceil((a+40)/8),f=h*8+8,u=12-f*.5,m=[],v=[],g=[],d=[],p=[],M=[],x=[],_=[],y=[],E=[],D=[],I=[];function b(W,B,O,st,S,H,X="#ffffff",$=1){_.push([W-st/2,O,W+st/2,O,B-S/2,B+S/2,(H+.012)/8,(H+.988)/8,X,$])}const w=new Ot,P=new Se,A=(W,B,O,st,S,H,X,$=0,et=0,vt=0)=>m.push([W,B,O,st,S,H,X,$,et,vt]),C=(W,B,O,st,S,H)=>v.push([W,B,O,st,S,st,H,0,0,0]),z=(W,B,O,st,S,H,X=1)=>d.push([W-st/2,O,W+st/2,O,B-S/2,B+S/2,0,1,H,X]),N=(W,B,O)=>p.push([W-1.3,O,W+1.3,O,B-1.6,B+1.6,0,1,"#ff173d",1]),F=(W,B,O,st,S,H,X)=>{for(let $=0;$<10;$++)for(let et=$;et<$+2;et++){const vt=et/10;g.push(W+vt*(st-W),B+vt*(S-B)-4*vt*(1-vt)*X,O+vt*(H-O))}},k="#090f1e",R="#29344c",G="#596581",q="#cc102e";for(const W of[-1,1]){const B=W>0?4:0,O=(st,...S)=>A(W*st,...S);O(7.05,.005,u,2.84,.27,f,"#161d34"),O(5.68,.1,u,.16,.15,f,"#3d4961"),O(5.85,.147,u,.17,.015,f,k);for(let st=0;st<h;st++){const S=B+8-8*st,H=(W*(S-B)/8+(W<0?0:-1)+_n*8)%_n,X=o[H],$=7.73+e()*.43,et=H1+(e()-.67)*5,vt=W<0?S:S-8,ht=W<0?S-8:S,at=S-4;if(l(at)>6||l(at-12)>10||l(at+12)>10){if(O($+2.5,et,at,5.14,.16,8.05,R),O($+.05,et+.31,at,.125,.64,8,G),O($+.05,et+.64,at,.14,.053,8,X),st%3===1)for(const tt of[1.06,-1.06]){const mt=W*($+2.33);C(mt,et+1.45,at+tt,.84,2.28,"#35445b");for(const _t of[.64,1.45,2.51])C(mt,et+_t,at+tt,.866,.078,G);C(mt,et+2.73,at+tt,.22,.32,R)}else O($+2.62,et+1.44,at,3.77,2.91,4.32,"#1c2941"),O($+2.59,et+2.934,at,4,.113,4.43,G),O($+.72,et+1.99,at,.071,.42,3.48,X),C(W*($+1.55),et+5.28,at,.041,4.72,R),C(W*($+1.55),et+7.62,at,.079,.164,X),z(W*($+1.55),et+7.62,at+.1,1,1,X,.63);const V=16+(st*3+H)%7,Y=21+(st*7+3*H)%16;O(V,Y*.5,at,4.6,Y,7.95,"#101627");for(let tt=16;tt<Y-1;tt+=2.2)O(V-2.34,tt,at,.114,.375,7.45,(st+tt|0)%3===0?X:R),O(V,tt,at+4.02,4.07,.375,.078,(st+tt|0)%4===0?X:R);O(V,Y,at,4.82,.114,8,X)}O($+2.55,et*.5,at,5,et,7.95,"#131a31"),x.push([W*$,vt,W*$,ht,.07,et,H/_n,(H+1)/_n,"#e0e5f3",1]),O($-.045,1.84,S,.31,3.65,.24,R);for(let V=0;V<3;V++){const Y=et*(.278+V*.187);O($-.15,Y,at,.52,.095,8.02,k),O($-.25,Y-.08,at,.32,.052,8.02,R)}if(O($-.38,et*.196,at,1,.185,7.4,An),O($-.88,et*.196-.062,at,.033,.037,7.35,X),O($-.88,et*.196+.079,at,.033,.032,7.35,G),H%4===2){O(7.22,4.18,at,.95,.112,6.81,"#121a2c");for(let V=0;V<7;V++)O(6.77,4.69,at+1*(V-3),.037,1,.04,k);O(6.77,5.19,at,.068,.052,6.81,R),O(6.77,4.6,at,.038,.036,6.81,k)}const xt=$-.18;O(xt,1.42,S-7.5,.23,2.8,.22,"#0d1629"),O(xt,1.42,S-5.74,.23,2.8,.22,"#131827"),O(xt-.13,.18,S-6.6,.63,.12,1.92,R),O(xt-.44,.214,S-6.6,.057,.023,1.71,"#ab9968"),O(xt-.32,2.76,S-6.6,.36,.058,1.24,"#aef6fe"),C(W*xt,4.52,S-.41,.048,8.74,G);for(const V of[2.02,4.68])O(xt,V,S-.41,.166,.066,.19,k);if(H%2===1){O(xt-.22,4.74,S-1.4,.49,.66,1.15,"#465370"),O(xt-.47,4.74,S-1.4,.026,.5,.95,k);for(let V=0;V<5;V++)O(xt-.49,4.57+.084*V,S-1.4,.03,.035,.91,R);O(xt-.47,4.3,S-1.4,.84,.075,1.46,k)}if(H===0||H===3||H===5)for(let V=0;V<6;V++){const Y=S-1.3-V*.83;O($-.8,2.43,Y,.043,.79+e()*.11,.794,H===3?"#8c2029":"#1b3151",0,0,.033*e()),O($-.84,2.132,Y,.025,.026,.77,"#e5c7a5")}if(H===1||H===7){const V=W*($-.72);A(V,1.05,at-1.78,1.03,1.82,.74,"#6a2035"),A(V,1.97,at-1.78,1.06,.058,.81,"#364056"),b(V,1.05,at-1.395,1,1.793,1),z(V,1.52,at-1.36,2.28,1.93,"#61d4ff",.57)}if(H%2===0){const V=W*($-.67);A(V,1.27,at+1.4,.61,1.42,.26,k),b(V,1.27,at+1.541,.58,1.39,H===2?6:7,"#e5eaff")}for(let V=0;V<11;V++){const Y=e(),tt=3.75+Y*1.83,mt=["#9c715e","#51344c","#b6b4ac","#651641","#a65335","#393236"][V%6],_t=V===1?.167:.021+.061*e();D.push([W*tt,.009+e()*.008,S-8*e(),_t,_t*.68,1,mt,-.04*e(),Math.PI*e(),-Math.PI/2])}if(H===1||H===2||H===6)for(let V=0;V<4;V++){const Y=W*(6.3+.49*e()),tt=at+2.2+.38*V,mt=.18+.16*e();y.push([Y,.13+mt*.63,tt,mt,mt*.87,mt*.84,V===2?"#4d4761":"#18243f",0,e()*2,e()*.16]),O(W*Y,.15+mt*1.43,tt,.093,.12,.122,"#253453",.16)}if(H===0||H===2||H===5){const V=W*6.47,Y=at+.67;A(V,.99,Y,.57,1.17,.086,k),b(V,1,Y+.056,.55,1.14,0,"#ffe9d3");for(const tt of[-1,1])A(V+tt*.227,.41,Y-.04,.058,.74,.083,R,0,0,.27);for(const tt of[-1,1]){const mt=W*5.56,_t=at+2.26*tt;A(mt,.046,_t,.47,.07,.47,k),E.push([mt,.416,_t,.198,.702,.198,"#dd2023",0,0,0]),C(mt,.48,_t,.112,.094,"#ffe5ca"),C(mt,.659,_t,.07,.066,"#ffd7b5")}for(let tt=0;tt<7;tt++){const mt=at-2.23+tt*.637,_t=mt+.637;_.push([W*5.562,W>0?mt:_t,W*5.562,W>0?_t:mt,.447,.562,3.01/8,3.99/8,"#ffd99a",1])}}const Ct=5.24+e()*1.68,U=$-1.05,T=1.02+e()*.38,J=3.4+e()*1.47;for(let V of[-1,1])O(U+.2,Ct+V*J*.345,at,1.85,.105,.19,R);if(O(U,Ct,at,T+.12,J+.12,.37,k),O(U-T*.5-.056,Ct,at,.014,J-.06,.19,X),M.push([W*U-T*.5,at+.19,W*U+T*.5,at+.19,Ct-J*.5,Ct+J*.5,(H+.005)/_n,(H+.995)/_n,"#ffffff",1]),z(W*U,Ct,at+.23,T*3.75,J*1.73,X,.45),z(W*($-.97),2,at+.6,3,4,X,.25),H%3===0||H===5)for(const V of[-2.4,2.4]){const Y=W*($-.87),tt=et*.196-.49,mt=at+V;C(Y,tt,mt,.177,.56,"#ff2537"),C(Y,tt,mt,.182,.43,"#ff513b"),C(Y,tt,mt,.184,.29,"#ff8a5f");for(const _t of[-.302,.302])C(Y,tt+_t,mt,.124,.074,k);C(Y,tt+.377,mt,.013,.184,k),b(Y,tt,mt+.19,.224,.455,5),z(Y,tt,mt+.19,2.14,2.73,"#ff2016",.84)}if(H%3!==0){O(5.93,.795,at,.12,.17,5.8,"#353c52"),O(5.93,.884,at,.084,.02,5.8,"#8198a6"),O(5.93,.536,at,.065,.058,5.77,R);for(let V of[-2.69,0,2.69])O(5.93,.511,at+V,.15,.81,.15,R),O(5.845,.784,at+V,.024,.11,.23,"#ff7840")}else for(let V=0;V<3;V++){const Y=at+2.3-V*2.3;C(W*5.84,.52,Y,.073,.91,"#a42332"),C(W*5.84,.831,Y,.078,.104,"#ffe2b8")}if(st%6===4&&at>-a+1&&l(at-.5)<.8){const V=at-.5;C(W*5.99,2.53,V,.077,5.06,R),O(4.87,4.74,V,2.27,.084,.12,R),O(3.83,4.63,V,1.27,.45,.21,"#091123");for(let Y=0;Y<3;Y++){const tt=3.41+Y*.408;O(tt,4.64,V+.13,.307,.29,.092,"#162039"),O(tt,4.66,V+.2,.208,.211,.06,Y===2?"#ff3043":"#192138"),O(tt,4.79,V+.23,.325,.038,.26,k)}z(W*4.226,4.65,V+.28,1.73,1.48,"#ff1732",.84)}if(st%2===0){const V=S-.92;C(W*6.27,4.7,V,.104,9.4,R),C(W*6.27,1.14,V,.147,2.2,k);for(let Y=0;Y<4;Y++)C(W*6.27,.42+.39*Y,V,.15,.14,"#e1a538");for(const Y of[7.38,8.78]){O(6.27,Y,V,1.86,.079,.11,k);for(const tt of[5.53,5.93,6.65,7.02])C(W*tt,Y+.11,V,.054,.22,G),F(W*tt,Y+.2,V,W*tt,Y+.2,V-16,.98+e()*.47)}if(st%4===0&&V>-a+5&&Math.max(l(V),l(V-W*4))<.5)for(let Y=0;Y<2;Y++)F(W*6.27,7.5+Y*.21,V,-W*6.27,7.5+Y*.21,V-W*4,1.1+e()*.84);if(b(W*6.27,1.67,V+.158,.205,.47,4),O(6.24,3.68,V,.54,.78,.5,"#171d2b"),V>-a+1&&l(V)<.65){for(let Y=0;Y<3;Y++){const tt=W*(5.28+Y*.21);A(tt,3.04,V,.18,.16,.19,k),C(tt,3.14,V,.07,.13,Y===0?"#cc2340":"#26445c")}O(5.57,3.28,V,1.47,.09,.112,R),O(5.11,3.33,V,.29,.26,.44,"#515a77",0,.28*W,-.29),O(5.11,3.3,V+.204,.24,.175,.061,k,0,.28*W,-.29),O(5.09,3.29,V+.252,.044,.044,.044,"#ff6043"),z(W*5.09,3.29,V+.29,.52,.44,"#ff2834",.84),I.push([4.62*W,V+.1,1]),I.push([4.99*W,V+4.3,0]),O(6.24,3.68,V+.259,.4,.6,.022,R),O(5.45,5.13,V,1.7,.084,.119,k),O(4.62,5.12,V,1.18,.17,.42,R),O(4.62,5.04,V+.042,1.06,.085,.37,"#d3fbff"),z(W*4.62,5.03,V+.32,4.3,2.76,s.index?X:"#50bfff",.71)}O(5.96,2.35,V,.54,.39,.45,k),O(5.96,2.35,V+.248,.34,.17,.045,"#ff5254"),N(W*5.96,2.35,V+.3),z(W*5.96,2.35,V+.3,2.4,1.82,"#ff202c",.49)}}}const K={boxes:m.length,poles:v.length,halos:d.length,plates:_.length,wires:g.length};for(let W=0;W<5;W++){const B=-a-W*6;for(const O of[-1,1]){const st=O*5.55;C(st,3.58,B,.32,7.12,q),C(st,.68,B,.415,1.36,k),C(st,1.36,B,.426,.122,"#cc8a40"),C(st,6.71,B,.465,.17,k),C(st,6.87,B,.498,.125,"#dfac59"),A(st-O*.215,3.94,B+.24,.083,5,.095,"#ff5c39"),A(O*6.63,7.14,B,3.62,.54,.98,q,O*.17),A(O*6.63,7.45,B,3.95,.17,1.34,k,O*.17),A(O*6.63,6.934,B,3.62,.068,1.01,"#ff7846",O*.17),z(st,3,B+.64,4.3,9,"#ff202c",.35);for(const S of[1,2]){const H=st-O*S*.87;C(H,4.92,B,.016,1.04,k),C(H,4.19,B,.218,.81,"#ff6646"),C(H,4.19,B,.224,.63,"#ffc774"),C(H,4.625,B,.195,.084,k),C(H,3.748,B,.195,.084,k),z(H,4.19,B+.27,2.5,3.1,"#ff4b1d",.83)}}A(0,6.84,B,10.12,.58,1.02,q),A(0,7.14,B,10.3,.18,1.37,k),A(0,6.6,B,10.12,.058,1.07,"#ff7846"),A(0,5.68,B,14,.34,.48,q),A(0,5.52,B,14,.05,.52,"#ff663d"),A(0,6.23,B,.92,1.49,.78,"#f3be6a"),A(0,6.23,B+.05,.82,1.38,.8,k),b(0,6.23,B+.46,.8,1.33,2);for(let O=-1;O<2;O++)F(-5.6,5.43+O*.025,B,5.6,5.43+O*.025,B,.61);for(let O=-4;O<5;O++){const st=4.82+.61*(O/5.6)**2;A(O,st-.133,B,.14,.29,.033,"#ffefdb",-.46),A(O+.061,st-.335,B,.14,.235,.033,"#ffefdb",.46)}}const ft=vh(c),ut=W=>W*ft+c.x;for(const[W,B]of[[m,K.boxes],[v,K.poles]])for(let O=B;O<W.length;O++)W[O][0]=ut(W[O][0]),W[O][1]+=c.y,W[O][3]*=ft,W===v&&(W[O][5]*=ft);for(const[W,B]of[[d,K.halos],[_,K.plates]])for(let O=B;O<W.length;O++)W[O][0]=ut(W[O][0]),W[O][2]=ut(W[O][2]),W[O][4]+=c.y,W[O][5]+=c.y;for(let W=K.wires;W<g.length;W+=3)g[W]=ut(g[W]),g[W+1]+=c.y;const pt=Z1(n);function ot(W,B){const O=new ud(W,pt,B.length);B.forEach(([st,S,H,X,$,et,vt,ht,at,xt],Ct)=>{P.position.set(st,S,H),P.scale.set(X,$,et),P.rotation.set(xt,at,ht),P.updateMatrix(),O.setMatrixAt(Ct,P.matrix),O.setColorAt(Ct,w.set(vt))}),i.add(O)}ot(new Ci,m),ot(new Mo(.21,1,1,9),E),ot(new Wl(1,0),y),ot(new wi,D),K1(i,I,n),ot(new Mo(1,1,1,10),v);const Q=new ye;Q.setAttribute("position",new Zt(g,3)),i.add(new kl(Q,new zl({color:"#060b19"})));const rt=wr(128,128,W=>Sr(W,"#ffffff",64,64,64));function dt(W,B,O=!1){const st=[],S=[],H=[],X=[];W.forEach(([vt,ht,at,xt,Ct,U,T,J,V,Y],tt)=>{st.push(vt,Ct,ht,at,Ct,xt,at,U,xt,vt,U,ht),S.push(T,0,J,0,J,1,T,1),w.set(V).multiplyScalar(Y);for(let _t=0;_t<4;_t++)H.push(w.r,w.g,w.b);const mt=tt*4;X.push(mt,mt+1,mt+2,mt,mt+2,mt+3)});const $=new ye;$.setAttribute("position",new Zt(st,3)),$.setAttribute("uv",new Zt(S,2)),$.setAttribute("color",new Zt(H,3)),$.setIndex(X);const et=new un({map:B,vertexColors:!0,toneMapped:!1,transparent:O,depthWrite:!O,blending:O?On:Mi});return O&&(et.onBeforeCompile=vt=>{vt.fragmentShader=vt.fragmentShader.replace("#include <fog_fragment>","gl_FragColor.a *= 1. - smoothstep(12.,42.,vFogDepth);")}),i.add(new pe($,et)),et}return dt(x,t.fronts),dt(M,t.signs),dt(_,yh()),dt(d,rt,!0),dt(p,rt,!0)}function K1(i,t,e){const n=[],r=[],s=[],o=[];for(let l=0;l<t.length;l++){const[h,f,u]=t[l],m=l*4,v=u?.03:.07,g=u?5.02:1.8,d=u?2.3:4.68,p=u?.43:3.82;n.push(h-d,v,f,h+d,v,f,h+p,g,f,h-p,g,f),r.push(0,0,1,0,1,1,0,1),s.push(u,u,u,u),o.push(m,m+1,m+2,m,m+2,m+3)}const a=new ye;a.setAttribute("position",new Zt(n,3)),a.setAttribute("uv",new Zt(r,2)),a.setAttribute("mode",new Zt(s,1)),a.setIndex(o);const c=new Fe({uniforms:e,transparent:!0,depthWrite:!1,blending:On,vertexShader:`
      attribute float mode;
      varying vec3 sampleUV;
      varying vec3 world;
      void main(){
        world=position;
        sampleUV=vec3(uv,mode);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float clock,alert,districtId;
      uniform vec3 moonColor;
      varying vec3 sampleUV;
      varying vec3 world;
      void main(){
        vec2 uv=sampleUV.xy;
        float d=cameraPosition.z-world.z;
        float amount=smoothstep(2.,7.,d)*(1.-smoothstep(16.,41.,d));
        float w=1.-smoothstep(.04,.5,abs(uv.x-.5));
        vec2 flow=world.xy*vec2(.083,.164)+vec2(world.z*.16-clock*.043,-clock*.025);
        vec3 fog=texture2D(grain,flow).rgb;
        float turbulence=.15+.85*smoothstep(.18,.78,fog.b*.67+fog.g*.33);
        if(sampleUV.z>.5){
          amount*=w*w*(.052+.29*uv.y*uv.y)*smoothstep(0.,.24,uv.y)*(.4+.6*turbulence);
        }else{
          float haze=1.-smoothstep(.05,.91,abs(uv.y-.12)*1.1);
          amount*=w*haze*turbulence*.31;
        }
        vec3 color=mix(districtId<.5?vec3(.16,.41,.78):moonColor,vec3(1.,.095,.16),alert);
        gl_FragColor=vec4(color,amount);
        #include <colorspace_fragment>
      }`});i.add(new pe(a,c))}function J1(i,t,e,n){const{weather:r}=n,s=r==="rain"||r==="mist",o=r==="snow",a=o||r==="petals",c=o?1100:r==="fire"?560:r==="mist"?380:224;for(const l of s?[!0,!1]:[!1]){const h=[],f=[];for(let g=0;g<(l?1300:c);g++){const d=t()*19-9.5,p=t()*12,M=t()*36;h.push(d,p,M),l?(h.push(d,p,M),f.push(0,1)):f.push(t())}const u=new ye;u.setAttribute("position",new Zt(h,3)),u.setAttribute("tip",new Zt(f,1));const m=new Fe({uniforms:e,transparent:!0,blending:On,depthWrite:!1,vertexShader:`
        uniform float clock, progress, altitude;
        attribute float tip;
        varying float power;
        void main(){
          vec3 p=position;
          p.z=mod(p.z+progress,36.)-progress-31.;
          float seed=fract(position.x*2.+position.y*9.);
          ${l?`
            p.y=mod(p.y-clock*(9.+seed*5.),12.);
            p.y+=tip*(seed*.18+.15);
            p.x-=p.y*.16;
            power=(1.-tip)*(.16+seed*.26);
          `:`
            p.y=mod(p.y+clock*(.36+seed*.53)*${a?"-2.6":r==="fire"?"3.3":"1."},12.);
            p.x+=sin(clock*.75+p.z)*${a?"1.45":".67"};
            power=.55+.45*sin(seed*40.+clock*2.);
          `}
          p.y+=altitude;
          vec4 mv=viewMatrix*vec4(p,1.);
          float z=-mv.z;
          power*=smoothstep(1.,4.,z)*(1.-smoothstep(13.,33.,z));
          gl_PointSize=clamp((12.+39.*tip)/max(1.,z),1.,6.)*${a?"1.52":"1."};
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`
        varying float power;
        uniform float alert,districtId;
        uniform vec3 particleColor;
        void main(){
          ${l?`
            gl_FragColor=vec4(mix(vec3(.19,.33,.64),vec3(.61,.19,.27),alert),power);
          `:`
            float glow=clamp(1.-2.*distance(gl_PointCoord,vec2(.5)),0.,1.);
            gl_FragColor=vec4(districtId<.5?vec3(1.,.092,.008):particleColor,power*glow);
          `}
          #include <colorspace_fragment>
        }`}),v=l?new kl(u,m):new _d(u,m);v.frustumCulled=!1,i.add(v)}}function Q1(i,t){const e=Jl(t);let n=749;function r(){return n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296}const s=new Ot(e.mist),o=new Ot("#561c35");i.background=s.clone(),i.fog=new Nl(s,.0285);const a=xh(r,e),c={grain:{value:X1(r)},reflection:{value:a.reflection},impact:{value:new j},paving:{value:Y1(r)},goal:{value:t?.goal??160},districtId:{value:e.index},floorHeight:{value:0},altitude:{value:0},moonColor:{value:new Ot(e.moon)},particleColor:{value:new Ot(e.ember)},lowSky:{value:new Ot(e.horizon)},highSky:{value:new Ot(e.night)},mist:{value:i.fog.color},alert:{value:0},clock:{value:0},progress:{value:0}};q1(i,c),j1(i,c);const l=$1(i,a,r,c,t,e);return J1(i,r,c,e),(h,f,u,m=0,v)=>{c.impact.value.set(v?.x||0,-(v?.s??u),v?.power||0),c.clock.value=f,c.progress.value=u,c.floorHeight.value=t?.at(u).y||0,c.altitude.value=Math.max(0,c.floorHeight.value-1),c.alert.value=m,i.fog.color.copy(s).lerp(o,m),l.opacity=.14+.74*m+.12*Math.sin(f*10)}}const t_=`
attribute vec3 tint;
attribute vec4 style;
attribute vec4 travel;
uniform float belt;
varying vec3 world, ink;
varying vec2 p;
varying vec3 spec;
varying float overrun;
void main(){
  world=position; ink=tint; p=uv; spec=style.xyz; overrun=0.;
  if(style.w>0.){
    // One spare tread projects into the bottom landing. At either end, clip
    // the tread to the fixed comb plate, keeping its top completely level.
    float d=fract(belt*style.z/style.w)*style.w;
    float clipped=clamp(d,travel.z,travel.w);
    world+=vec3(clipped*travel.x,d*travel.y,-clipped);
    overrun=abs(d-clipped);
  }
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,e_=`
uniform vec3 haze, accent, flash;
uniform float alarm, belt, clock, runner;
uniform sampler2D labels;
varying vec3 world, ink;
varying vec2 p;
varying vec3 spec;
varying float overrun;
float grain(vec2 q){
  vec3 v=fract(vec3(q.xyx)*vec3(.1031,.11369,.13787));
  v+=dot(v,v.yzx+19.19);
  return fract((v.x+v.y)*v.z);
}
float band(float dist,float halfWidth,float aa){
  return 1.-smoothstep(halfWidth-aa,halfWidth+aa,abs(dist));
}
float grooves(float x,float pitch){
  float aa=fwidth(x)/pitch;
  return (1.-smoothstep(.25,1.,aa)) * band(fract(x/pitch)-.5,.16,.04+aa*.5);
}
void main(){
  vec3 ray=world-cameraPosition;
  float dist=length(ray);
  int mode=int(spec.x+.5);
  vec3 c=ink;
  float alpha=1.;
  float side=spec.y-abs(p.x);
  float u=p.y-belt*spec.z;
  vec3 white=vec3(.81,.89,1.);
  float edge=.005+fwidth(p.x)*.5;
  // Modes 1-4 are the walking surfaces. Mechanical treads use physical
  // geometry for their silhouette; the fragment detail only flutes the metal.
  if(mode>=1 && mode<=4){
    float fleck=grain(floor(world.xz*180.));
    float light=sin(p.x*1.9+world.z*.1)+.15*sin(p.x*8.3);
    float wash=exp(-abs(side-.4)*1.67);
    float glint=exp(-abs(abs(ray.x)-2.17+.3*light+fleck*.12)*3.);
    float glow=.7+.3*sin(world.z*.89);
    c*=.72+.16*light+fleck*.24;
    if(mode==2 || mode==3){
      if(mode==3 && overrun>.0001) discard;
      c*=1.-grooves(p.x,.044)*.72;
      c+=vec3(.012,.017,.031)*grooves(p.x-.018,.044);
      float mark=band(p.y,mode==2?.034:.018,.004+.35*fwidth(p.y));
      mark=max(mark,band(side,.082,edge));
      if(mode==3)c*=.69-.42*smoothstep(0.,.15,p.y);
      c=mix(c,vec3(.86,.435,.016),mark*.87);
      c+=ink*glow*glint*.78;
    }else{
      float joint=band(mod(p.y+.9,1.8)-.9,.013,.005+fwidth(p.y)*.43);
      float longitudinal=band(mod(p.x+.9,1.8)-.9,.011,edge);
      c*=1.-max(joint,longitudinal)*.78;
      c+=white*band(mod(p.y+.924,1.8)-.9,.008,.003+fwidth(p.y)*.29)*.066;
      float grating=band(side-.35,.13,edge);
      c*=1.-grating*(.43+.42*grooves(p.y,.09));
      c+=accent*band(side-.19,.021,edge)*.86;
      c+=accent*band(abs(p.x)-.034,.019,edge)*step(.72,fract(p.y*.26))*.25;
      c+=vec3(.045,.066,.075)*(glint*.72+.22*light)*glow;
      if(mode==4){
        float v=mod(u*sign(spec.z)+abs(p.x)*.45,3.6);
        float m=band(v-1.,.105,.025)+band(v-1.52,.105,.025);
        m*=smoothstep(.36,.87,side);
        c+=ink*exp(-abs(v-1.26)*1.76)*.49+accent*m*1.56;
      }
    }
    c+=accent*wash*glow*.113+vec3(.09,.008,.018)*glint*.78;
    c*=.55+.45*smoothstep(.0,.21,side);
    vec2 delta=world.xz-flash.xy;
    c+=vec3(.94,.57,.32)*flash.z*exp(-dot(delta,delta)*.51);
  }else if(mode==5){
    // Inlaid markers travel at the measured conveyor speed.
    float dash=mod(u,1.77);
    c=ink*(.68+1.31*band(dash-.48,.29,.025));
  }else if(mode==6){
    c=mix(vec3(.008,.013,.021),ink,smoothstep(.45,.55,fract((p.x-p.y*.69)*1.94)));
  }else if(mode==7){
    c*=.76+.21*cos(p.x*1.77);
    c+=accent*.073*exp(-.72*abs(p.x-2.));
    c*=1.-.72*band(mod(p.y+.75,1.5)-.75,.021,.009);
    c*=1.-.64*band(mod(p.x+.75,1.5)-.75,.02,.009);
  }else if(mode==8){
    c*=.38+1.94*pow(.5+.5*sin(clock*6.+world.z),3.);
  }else if(mode==9){
    c=texture2D(labels,p).rgb*1.43;
  }else if(mode==10){
    // A barricade points to the free lane, or to both sides on a median.
    float d=spec.z==0.?abs(p.x):p.x*spec.z;
    float m=band(fract((d+.88*abs(p.y))*1.71)-.5,.175,.044);
    c=mix(vec3(.036,.014,.018),ink*1.39,m);
  }else if(mode==11){
    float top=smoothstep(.4,.93,p.x);
    c=mix(vec3(.024,.045,.083),ink*.45,top);
    c+=ink*.27*band(fract((p.y+.45*p.x)*.5)-.5,.018,.012);
    alpha=.33+top*.18;
  }
  // Trackside signs should never obscure a passing camera.
  if((mode==9 || mode==12) && -world.z<runner-1.25)discard;
  c=mix(c,c*vec3(1.16,.48,.51)+vec3(.03,.001,.008),alarm*.76);
  float fog=1.-exp(-.00081*dist*dist);
  gl_FragColor=vec4(mix(c,haze,fog),alpha);
  #include <colorspace_fragment>
}`,hs={dark:"#0a1020",base:"#18213a",side:"#344364",rim:"#8294aa",tread:"#444f63",amber:"#ffaf21",pale:"#d2faff",red:"#ff2c35",jade:"#82ff98"};function n_(){const i=document.createElement("canvas");i.width=512,i.height=1024;const t=i.getContext("2d"),e=["ASCENT","DESCENT","EXPRESS","REVERSE","STAIRS","BOOST","TUNNEL","SKYWAY"];for(const[r,s]of e.entries()){const o=r*128,a=r===3?hs.red:r===2?hs.jade:r===4?hs.amber:hs.pale;t.fillStyle="#0b1220",t.fillRect(0,o,512,128),t.fillStyle=a,t.fillRect(4,o+4,504,6),t.fillRect(4,o+118,504,6),t.save(),t.translate(68,o+64),(r===3||r===1)&&t.rotate(Math.PI),t.beginPath(),t.moveTo(-12,39),t.lineTo(-12,-4),t.lineTo(-38,4),t.lineTo(0,-43),t.lineTo(38,4),t.lineTo(12,-4),t.lineTo(12,39),t.fill(),t.restore(),t.font="bold 66px sans-serif",t.fillStyle="#fffcf1",t.fillText(s,125,o+86,364)}const n=new Ss(i);return n.colorSpace=Ve,n}function bf(){const i=[],t=[],e=[],n=[],r=[],s=[],o=new Map;function a(l,h,f=0,u=0,m=null,v=0,g=null){const d=i.length/3;o.has(h)||o.set(h,new Ot(h));const p=o.get(h);for(const[M,[x,_,y]]of l.entries()){const[E=0,D=0,I=0]=m?.[M]||[];i.push(x,_,-y),t.push(p.r,p.g,p.b),e.push(E,D),n.push(f,I,u,v),r.push(...g?.[M]||[0,0,0,0])}s.push(d,d+1,d+2,d,d+2,d+3)}function c(l,h,f=!1){if(!s.length)return;const u=new ye;for(const[v,g,d]of[["position",i,3],["tint",t,3],["uv",e,2],["style",n,4],["travel",r,4]])u.setAttribute(v,new Zt(g,d));u.setIndex(s);const m=new Fe({uniforms:h,vertexShader:t_,fragmentShader:e_,side:Ae,transparent:f,depthWrite:!f,forceSinglePass:!0});l.add(new pe(u,m))}return{quad:a,add:c}}function i_(i,t){if(t.id===1)return{update(){},dispose(){}};const e=new yn,n=bf(),r=bf(),{quad:s}=n,o=hs,a=t.accent||"#68efff",c=n_(),l={belt:{value:0},clock:{value:0},alarm:{value:0},runner:{value:0},haze:{value:i.fog?.color||new Ot("#202841")},accent:{value:new Ot(a)},flash:{value:new j},labels:{value:c}};function h(d,p,M,x=M){for(let _=0;_<4;_++){const y=(_+1)%4;s([d[_],d[y],p[y],p[_]],_===2?x:M)}s(d,M),s(p,M)}function f(d,p,M,x,_,y,E,D=E){const I=b=>[[d-x/2,p-_/2,b],[d+x/2,p-_/2,b],[d+x/2,p+_/2,b],[d-x/2,p+_/2,b]];h(I(M-y/2),I(M+y/2),E,D)}function u(d,p,M,x,_,y,E=0,D=0,I){s([[d-x/2,p-_/2,M],[d+x/2,p-_/2,M],[d+x/2,p+_/2,M],[d-x/2,p+_/2,M]],y,E,D,I||[[-x/2,-_/2],[x/2,-_/2],[x/2,_/2],[-x/2,_/2]])}function m(d,p,M,x,_){f(d,p-.69,M,.064,1.46,.059,o.side,o.rim);const y=d-_*.18;u(y,p,M,1.52,.43,o.dark,12);const E=1-(x+.985)/8,D=1-(x+.015)/8;u(y,p,M-.059,1.48,.371,o.pale,9,0,[[0,E],[1,E],[1,D],[0,D]])}function v(d,p=!1){const{x0:M,x1:x,w0:_,w1:y,y0:E,y1:D,start:I,end:b,kind:w}=d,P=b-I,A=(D-E)/P,C=d.speed||0,z=w==="escalator",N=z||w==="stairs",F=w==="tunnel",k=w==="boost",R=z?C<0?o.red:o.jade:a,G=(x-M)/P,q=(y-_)*.5/P,K=B=>M+G*B,ft=B=>E+A*B,ut=B=>_*.5+q*B,pt=(B,O,st=0,S=0)=>[K(B)+O*(ut(B)+st),ft(B)+S,I+B],ot=(B,O,st)=>[K(B)+O,ft(B)+st,I+B],Q=w==="road"&&E===0&&D===0,rt=(B,O)=>[B(-1),B(1),O(1),O(-1)],dt=(B,O,st,S)=>rt(H=>[H*ut(B),st,ut(B)],H=>[H*ut(O),S,ut(O)]);if(!Q&&!N){const B=O=>st=>pt(O,st,0,.013);s(rt(B(0),B(P)),k?"#29354e":w==="bridge"?"#23304a":"#303a50",k?4:1,k?C||4:0,dt(0,P,0,P))}if(N){const B=Math.max(1,Math.round(P/(z?.38:.32))),O=P/B,st=z?O:0,S=(X,$)=>[G+$*q,A,-X,P-X],H=(X,$)=>rt(et=>S(X,et),et=>S($,et));for(let X=z?-1:0;X<B;X++){const $=X*O,et=$+O,vt=ft(($+et)*.5)+.012,ht=T=>J=>[K(T)+J*ut(T),vt,I+T],at=A>=0?dt($,et,0,O):dt($,et,O,0);s(rt(ht($),ht(et)),o.tread,2,C,at,st,H($,et));const xt=A>=0?$:et,Ct=Math.abs(O*A)+.01;s(rt(T=>[K(xt)+T*ut(xt),vt-Ct,I+xt],ht(xt)),o.tread,3,C,dt(xt,xt,Ct,0),st,H(xt,xt))}}if(!Q){const B=O=>[pt(O,-1,.19,-.46),pt(O,1,.19,-.46),pt(O,1,.19,-.19),pt(O,-1,.19,-.19)];h(B(0),B(P),o.dark,o.side);for(let O=4;O<P;O+=8)if(ft(O)>1.62){f(K(O),ft(O)-.68,I+O,ut(O)*2+.19,.43,.73,o.side,o.rim);for(const st of[-1,1])f(K(O)+st*(ut(O)-.6),ft(O)*.5-.4,I+O,.53,ft(O)-.8,.53,o.base)}}const W=Math.max(1,Math.round(P/(N?2.45:3.65)));for(const B of[-1,1]){let O=function(H,X,$,et,vt,ht=vt){const at=xt=>[pt(xt,B,H-$/2,X-et/2),pt(xt,B,H+$/2,X-et/2),pt(xt,B,H+$/2,X+et/2),pt(xt,B,H-$/2,X+et/2)];h(at(0),at(P),vt,ht)},st=function(H,X,$,et,vt,ht,at=0,xt=!1){const Ct=[pt(H,B,$,et),pt(H,B,$,et+vt),pt(X,B,$,et+vt),pt(X,B,$,et)],U=[[0,I+H],[1,I+H],[1,I+X],[0,I+X]];xt?r.quad(Ct,ht,11,0,U):s(Ct,ht,at?5:0,at,U)};if(Q&&_===10&&y===10)continue;const S=N?1.03:Q?.53:.87;if(O(.09,-.085,.225,.43,o.base,o.rim),O(.074,.145,.178,.096,o.side,o.rim),O(.085,S,.162,.112,o.dark,o.side),st(0,P,-.026,.07,.034,R),st(0,P,-.002,S-.036,.039,R,C),N){O(.09,.211,.145,.061,o.side,o.rim),st(.073,P-.073,.048,.238,S-.28,R,0,!0),s([pt(0,B,0,S+.059),pt(0,B,.17,S+.059),pt(P,B,.17,S+.059),pt(P,B,0,S+.059)],C?R:o.rim,C?5:0,C,[[0,I],[1,I],[1,b],[0,b]]);for(const H of[0,P]){const[X,$,et]=pt(H,B,.093);f(X,$+.53,et,.243,1.082,.371,o.base,o.side),f(X,$+.914,et,.249,.11,.38,R),f(X,$+.48,et,.258,.04,.39,o.rim)}}else Q||(O(.082,.475,.065,.073,o.side,o.rim),st(.072,P-.072,.083,.17,.29,R,0,!0));for(let H=0;H<W;H++){const X=H*P/W,[$,et,vt]=pt(X,B,.09);f($,et+S*.51,vt,.144,S,.128,o.side,o.rim),N||(f($,et+S+.083,vt,.085,.054,.168,a),st(X+.23,X+.65,-.032,.02,.09,o.pale))}if(!Q&&!p){const H=N?z?C<0?3:2:4:F?6:k?5:A?+(A<0):7;if(N||k||F||B===1){const[X,$,et]=pt(.64,B,.126);m(X,$+1.77,et,H,B)}}}if(F){const B=(S,H,X,$=0)=>{const et=ut(S),vt=Math.min(et*.57,1.49),ht=et+.47;return X===0?ot(S,H*(ht-$),0):X===1?ot(S,H*(ht-$),4.94-$*.5):ot(S,H*(ht-vt-$*.4),6.58-$)},O=(S,H,X,$,et,vt=0,ht=0)=>{const at=[B(S,$,X,ht),B(S,$,X+1,ht),B(H,$,X+1,ht),B(H,$,X,ht)];X===2&&(at[1]=B(S,-$,X,ht),at[2]=B(H,-$,X,ht)),s(at,et,vt,0,[[0,S],[5,S],[5,H],[0,H]])},st=Math.max(2,Math.round(P/4));for(const S of[-1,1]){for(let H=0;H<=(S===1?2:1);H++){O(0,P,H,S,H===1?o.side:o.base,7);for(let X=0;X<=st;X++){const $=P*X/st;O($-.132,$+.132,H,S,o.dark,7,.13),O($-.138,$-.092,H,S,H===0?a:H===2?o.pale:o.rim,7,.147)}}for(const H of[1.24,3.81])s([pt(0,S,.296,H),pt(0,S,.296,H+.071),pt(P,S,.296,H+.071),pt(P,S,.296,H)],H<2?a:o.pale)}for(let S=0;S<st;S++){const H=P*(S+.5)/st;f(K(H),ft(H)+6.365,I+H,ut(H)*.81,.161,.43,o.dark),f(K(H),ft(H)+6.27,I+H,ut(H)*.75,.073,.29,o.pale)}}}for(const d of t.segments)v(d);const g=t.at(t.goal);if(g.y>0){const d={kind:"bridge",x0:g.x,x1:g.x,w0:g.width,w1:11.7,y0:g.y,y1:g.y};v({...d,start:t.goal,end:t.goal+3},!0),v({...d,start:t.goal+3,end:t.goal+27,w0:11.7},!0)}for(const{x:d,y:p,s:M,width:x,depth:_,gate:y}of t.blocks){const E=y==="left"?1:y==="right"?-1:0;f(d,p+.45,M,x-.05,1,_-.06,o.base,o.rim);const D=M-_*.5;u(d,p+.53,D,x-.08,.34,"#ff5a29",10,E);for(const I of[.22,.835])u(d,p+I,D,x-.073,.138,o.amber,6);for(const I of[-1,1]){const b=d+I*(x*.5-.11);f(b,p+.42,M,.19,1.12,_,o.dark,o.side),f(b,p+.058,M,.255,.38,_+.12,o.base,o.side),f(b,p+1.004,M,.23,.115,.235,o.side,o.rim),f(b,p+1.12,M,.154,.161,.154,o.red),u(b,p+1.125,M-.079,.153,.154,o.red,8)}}return n.add(e,l),r.add(e,l,!0),i.add(e),{update(d){l.belt.value=d.beltTime,l.clock.value=d.time,l.runner.value=d.p.s,l.alarm.value=d.warning,l.flash.value.set(d.p.x,-d.p.s,d.impact)},dispose(){e.removeFromParent();for(const d of e.children)d.geometry.dispose(),d.material.dispose();c.dispose()}}}const{PI:Do,sin:le,cos:Nn,pow:r_}=Math,{smoothstep:ln,lerp:ze}=Hi,Yi=Do*2,ie=723222,ae=2169139,gn=3486541,xr=6185597,Qe=16717377,ke=10224419,In=13502508,cn=16773078,$e=15112531;let ts,es,Ef;function s_(){if(ts)return ts;const i=document.createElement("canvas");i.width=i.height=768;const t=i.getContext("2d");t.scale(3,3),t.translate(128,128);const e=(l,h)=>{t.fillStyle=l,t.fill(new Path2D(h))},n=t.createLinearGradient(0,-118,0,124);for(const[l,h]of[[0,"#888296"],[.18,"#fff9ea"],[.39,"#e6cec6"],[.61,"#fff7e6"],[1,"#a39aab"]])n.addColorStop(l,h);t.fillStyle=n,t.fillRect(-128,-128,256,256);const r="#100b1b",s="#bc0628",o="#735469",a="#fff9df";for(const l of[-1,1]){t.save(),t.scale(l,1),e(r,"M49 -113L99 -118 105 -14 83 -15 92 -50Q50 -44 49 -113"),e(s,"M54 -101Q41 -69 60 -59Q39 -63 41 -81Q36 -64 47 -52Q18 -60 36 -102Z"),e(o,"M25 -100L22 -81 29 -63 19 -44 25 -62 21 -66 14 -59 20 -68 18 -79Z"),e(s,"M0 -120L13 -93 7 -65 16 -75 0 -31Z"),e(r,"M0 -102L5 -87 0 -60Z"),e("#ffdf87","M0 -99L2 -89 0 -77Z"),e(o,"M5 -44Q5 -27 21 -32Q53 -56 81 -51Q56 -42 72 -14L51 5 13 18 4 -12Z"),e(a,"M2 -45Q17 -8 39 -36Q55 -43 71 -40L15 -18 3 -10Z"),e(r,"M7 -35Q19 -14 43 -34Q80 -54 91 -44Q72 -43 78 -38L89 -40 70 -28Q58 8 21 5L12 11 19 -1Q4 -6 7 -35"),e(s,"M15 -21Q22 -10 48 -24L75 -35 67 -23Q52 7 24 1L38 -2Q15 -4 15 -21"),e("#ff1530","M20 -16L61 -28Q46 2 20 -11"),e("#ffeb9e","M25 -14L55 -25Q46 -4 25 -14"),e("#ffffff","M31 -14L51 -22Q43 -9 31 -14"),e("#48112e","M37 -21L42 -16 40 -8 37 -12Z"),e(a,"M20 -33Q35 -59 74 -52Q41 -51 20 -33"),e(o,"M78 -27L69 -6 33 10Q63 4 78 -11L65 6 86 -2 92 -21 106 21 61 51 47 42 31 47 30 27 49 14 74 6 78 -4 88 -27Z"),e(a,"M70 -7Q71 3 28 17Q37 26 84 3L62 8Z"),e(s,"M95 -9Q93 12 65 15L75 20 46 28 62 26 52 41Q76 29 75 24L85 28Q104 16 95 -9"),e(r,"M6 17Q16 4 26 16L28 27Q27 35 11 27L2 30 16 23Q31 25 20 17Z"),e(o,"M1 -19L10 -7 7 7 16 12 0 18 3 6Z"),e(a,"M0 -18L4 1 1 12 0 18Z"),e(s,"M2 32Q39 35 37 21Q45 46 83 32Q62 46 68 62L49 93 51 108 32 91 -1 100Z"),e(r,"M-1 40Q9 27 25 37Q46 46 74 36Q61 43 59 58L45 91 21 88 -1 95Z"),e("#700f2a","M0 64Q37 59 49 69L35 86 0 91Z"),e(r,"M56 47Q70 55 79 46L68 64 54 73 61 63Z"),e(r,"M3 103L19 95 35 100 49 94 40 105 55 107 24 112 6 124 15 108Z"),e(s,"M0 102L8 111 0 122Z");for(let h=0;h<3;h++){const f=1+h*10,u=39+h*1.2;e("#fff2d6",`M${f} ${u}l9 1 -3 14 -5 2Z`),e("#ddc2b1",`M${f} ${88-2*h}l9 -2 -5 -13Z`)}t.restore()}t.fillStyle="#292031",t.fillRect(102,-124,25,248);const c=t.createLinearGradient(104,0,124,0);for(const[l,h]of[[0,"#03061a"],[.12,"#3e3756"],[.18,"#77728a"],[.28,"#29263c"],[.8,"#151223"],[1,"#000411"]])c.addColorStop(l,h);for(let l=0;l<15;l++){t.save(),t.translate(0,-120+16*l),t.fillStyle=c,t.fillRect(104,.42,20,15.16),t.fillStyle="#b78a58",t.fillRect(105,0,.65,16);for(const h of[4,12])t.fillStyle="#100819",t.beginPath(),t.arc(118,h,2.25,0,Yi),t.fill(),t.fillStyle="#efb981",t.beginPath(),t.arc(118,h,1.38,0,Yi),t.fill();t.lineWidth=1.6,t.strokeStyle="#cb1639",t.stroke(new Path2D("M110 0L115 4 110 8 115 12 110 16M115 0L110 4 115 8 110 12 115 16")),t.restore()}t.fillStyle="#bdbbd2",t.fillRect(-127,-94,25,218),t.fillStyle="#777896",t.strokeStyle="#eff2ff",t.lineWidth=.51;for(let l=0;l<13;l++)t.save(),t.translate(-125,-90+16*l),t.fill(new Path2D("M0 0L10 8 0 16M20 0L10 8 20 16")),t.stroke(new Path2D("M0 0L20 16M0 16L20 0M10 0L10 16M0 8L20 8")),t.restore();return t.fillStyle="#fff",t.fillRect(-128,-128,28,28),ts=new Ss(i),ts.colorSpace=Ve,ts}function o_(){if(es)return es;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fffbd6"),e.addColorStop(.11,"#ff1935"),e.addColorStop(.36,"#ff001868"),e.addColorStop(1,"#cd002000"),t.fillStyle=e,t.fillRect(0,0,128,128),es=new Ss(i),es.colorSpace=Ve,es}class Ql{p=[];uv=[];col=[];ids=[];tris=[];joint=0;x=0;y=0;z=0;at(t,e=0,n=0,r=0){this.joint=t,this.x=e,this.y=n,this.z=r}point(t,e,n,r,s=1,o=.04,a=.96){const c=new Ot(r);this.p.push(this.x+t,this.y+e,this.z+n),this.uv.push(o,a),this.col.push(c.r*s,c.g*s,c.b*s),this.ids.push(this.joint,0,0,0)}grid(t,e,n){for(let r=0;r<=e;r++)for(let s=0;s<=t;s++){const o=this.p.length/3,a=o+t+1;n(s/t,r),s<t&&r<e&&this.tris.push(o,a,o+1,o+1,a,a+1)}}rings(t,e=10,n=0,r=""){this.grid(e,t.length-1,(s,o)=>{const[a,c,l,h,f,u]=t[o],m=s*Yi,v=1+n*le(m*5+o*.7),g=r_(Math.abs(le(m)),6),d=(.78-.22*le(m)+g*.65)*(v>1?.8:1),p=o/(t.length-1);r==="plate"?this.point(a+le(m)*h*v,c,l+Nn(m)*f*v,u,d*1.43,(232+p*20)/256,(248-s*240)/256):r==="silk"?this.point(a+le(m)*h*v,c,l+Nn(m)*f*v,u,d*1.4,(3+p*20)/256,(218-s*208)/256):this.point(a+le(m)*h*v,c,l+Nn(m)*f*v,u,d)})}strand(t,e=8){const n=t.map(o=>new j(...o.slice(0,3)));let r=new j(0,0,1);const s=t.map((o,a)=>{const c=n[Math.min(a+1,n.length-1)].clone().sub(n[Math.max(0,a-1)]).normalize();Math.abs(c.dot(r))>.99&&(r=new j(1,0,0));const l=c.clone().cross(r).normalize();return r=l.clone().cross(c),[l,r]});this.grid(e,t.length-1,(o,a)=>{const[c,l,h,f,u]=t[a],m=o*Yi,v=s[a][0].clone().multiplyScalar(le(m)).addScaledVector(s[a][1],Nn(m));this.point(c+v.x*f,l+v.y*f,h+v.z*f,u,.64+.28*v.z-.24*v.x+.1*v.y)})}geometry(t=!1){const e=new ye;if(e.setAttribute("position",new Zt(this.p,3)),e.setAttribute("color",new Zt(this.col,3)),e.setAttribute("uv",new Zt(this.uv,2)),t){const n=new Float32Array(this.ids.length);for(let r=0;r<n.length;r+=4)n[r]=1;e.setAttribute("skinIndex",new Ul(this.ids,4)),e.setAttribute("skinWeight",new Zt(n,4))}return e.setIndex(this.tris),e}}function Mh(i,t,e){const n=[[1.13,.02,.07],[1.08,.43,.33],[.93,.76,.54],[.68,.9,.68],[.41,.98,.72],[.2,.93,.75],[0,.96,.76],[-.17,1,.82],[-.32,.88,.81],[-.46,.74,.78],[-.63,.69,.78],[-.85,.6,.75],[-1.06,.54,.68],[-1.17,.39,.58],[-1.22,.19,.52],[-1.235,.02,.45]],r=e?64:27;i.grid(e?48:22,r,(s,o)=>{const a=ze(1.13,-1.235,o/r),c=n.findIndex(([E])=>E<=a),l=n[Math.max(c-1,0)],h=n[c<0?n.length-1:c],f=c===0?0:(a-l[0])/(h[0]-l[0]),u=s*2-1,m=u*ze(l[1],h[1],f),v=Math.abs(m),g=ze(l[2],h[2],f)*Math.sqrt(1-u*u),d=(E,D)=>Math.exp(-((E/D)**2)),p=d(a-.22-v*.33,.12)*d(v-.41,.4),M=d(a-.13-v*.13,.16)*d(v-.41,.27),x=d(v,.2)*d(a+.11,.35),_=g+.16*p-.113*M+.26*x+.12*d(a+.1,.13)*d(v-.6,.25),y=1-.55*u*u-.25*M+.3*x-.24*u+.24*p;i.point(m*t,a*t,_*t,16777215,y,.5+m/2.56,.5+a/2.56)});for(const s of[-1,1]){const o=(a,c=8)=>i.strand(a.map(([l,h,f,u,m])=>[s*l*t,h*t,f*t,u*t,m]),c);o([[.51,.63,.2,.32,ie],[.7,.84,.31,.27,ae],[.77,.91,.36,.27,$e],[.8,.96,.37,.25,ke],[.87,1.04,.39,.22,cn],[1.04,1.22,.43,.164,cn],[1.16,1.46,.46,.1,cn],[1.21,1.72,.52,.05,16775658],[1.205,1.98,.61,.001,cn]],e?13:7),o([[.88,.03,.01,.24,ae],[1.08,.09,.03,.22,ke],[1.38,.46,-.09,.001,cn]]),o([[.42,-.415,.57,.08,10650752],[.425,-.469,.68,.095,cn],[.437,-.64,.78,.06,cn],[.4,-.88,.85,0,cn]]),o([[.3,-.89,.66,.073,11374726],[.3,-.836,.72,.068,cn],[.31,-.7,.79,.043,cn],[.28,-.56,.81,0,cn]]),e&&(o([[.41,-.79,.55,.13,ie],[.43,-1,.38,.113,ae],[.25,-1.14,.35,.07,$e],[0,-1.17,.37,.06,ae]]),o([[1,.05,.07,.092,$e],[1.02,-.2,.07,.04,In],[1.01,-.29,.066,.091,$e],[1,-.4,.068,.044,In],[1.02,-.67,.053,.084,Qe],[1.06,-.94,-.07,0,ke]]))}}function Sh(i=!0){return new un({vertexColors:!0,map:s_(),side:Ae,fog:i,toneMapped:!1})}function yl(i){const t=new ad(new rh({map:o_(),transparent:!0,blending:On,depthWrite:!1,fog:!1,toneMapped:!1}));return t.position.set(i*.39,.163,.83),t.scale.set(1.1,.8,1),t}function a_(i){const t=new Ql,e=26,n=12;for(let a=0;a<e;a++)t.grid(2,n,(c,l)=>{const h=a%6===1?c===.5?Qe:ke:c===.5?ie:a%3===0?xr:ae;t.point(0,0,0,h,1-l/n*.65)});const r=t.geometry(),s=r.attributes.position,o=new pe(r,new un({vertexColors:!0,side:Ae,fog:!1,toneMapped:!1}));return o.frustumCulled=!1,i.add(o),(a,c)=>{for(let l=0;l<e;l++){const h=l%2?1:-1,f=.5*l,u=le(f*7)*.35+.65,m=a*3.2+f*2.5;for(let v=0;v<=n;v++){const g=v/n,d=(1-g*g)*(l%6===1?.066:.14),p=h*(.92*u+g*(.57+c*.33)*u+.23*g*le(4*g+m)),M=.54+.19*Nn(f)-g*(1.62+u*.49+.52*le(f*4))+g*g*(.42*le(m+4*g)+c*.55),x=-.25-.11*le(f)-.45*g+.38*le(m+g*6)*g,_=(l*(n+1)+v)*3;s.setXYZ(_,p-d,M,x),s.setXYZ(_+1,p,M,x+.065*(1-g)),s.setXYZ(_+2,p+d,M,x+.03)}}s.needsUpdate=!0}}function l_(){const i=new yn,t=new Ql;Mh(t,1,!0),t.rings([[0,1.26,-.21,.02,.02,ae],[0,1.15,-.26,.6,.58,gn],[0,.8,-.26,.93,.82,ae],[0,.4,-.27,1.09,.91,ie],[0,.03,-.29,1.04,.9,ie],[0,-.39,-.29,.9,.77,ae],[0,-.93,-.25,.71,.61,ie],[0,-1.17,-.17,.44,.53,ie],[0,-1.19,-.17,0,0,ie]],30,.06);for(let l=0;l<28;l++){const h=Yi*l/28,f=le(h),u=Nn(h),m=le(4*h),v=l%3===0?gn:ae;t.strand([[.12*f,1.15,-.16+.16*u,.155,ae],[.56*f,1.02,-.2+.5*u,.22,v],[.85*f,.75,-.25+u*.75,.154,ae],[1.03*f,.4,-.28+.83*u,.085,v],[1.13*f,.02+.22*m,-.31+.85*u,.001,ie]],5)}for(const l of[-1,1]){const h=[];for(let f=0;f<=30;f++){const u=f/30*1.77;h.push([l*1.14*le(u),-.12+.38*u+.038*le(u*31),-.31-.995*Nn(u),.065,f%2?Qe:In])}t.strand(h,7),t.strand([[0,-.09,-1.33,.085,$e],[.39*l,-.36,-1.26,.065,Qe],[.5*l,-.61,-1.14,.082,In],[.35*l,-.67,-1.12,.072,Qe],[0,-.12,-1.36,.06,$e]]),t.strand([[0,-.14,-1.32,.056,Qe],[l*.23,-.9,-1.06,.04,In],[l*.24,-.96,-1,.061,$e],[l*.26,-1.07,-.98,.036,In],[l*.32,-1.28,-.92,.078,Qe],[l*.36,-1.5,-.79,0,ke]])}for(const l of[.36,.43]){const h=[];for(let f=0;f<=36;f++){const u=f/36*Yi;h.push([l*le(u),.46+l*Nn(u),-1.32+.05*Nn(u),l>.4?.015:.035,l>.4?$e:In])}t.strand(h,5)}for(const l of[-1,1])t.strand([[0,.75,-1.34,.009,$e],[l*.14,.46,-1.34,.088,Qe],[0,.17,-1.34,.009,$e]]);const e=new pe(t.geometry(),Sh(!1));i.add(e);const n=a_(e),r=[yl(-1),yl(1)];e.add(...r);let s=0,o=0,a=!1;function c(l,h,f,u){const m=u?1:ln(f,.36,1);u&&!a&&(o=1),a=u,s=m>=s?m:Math.max(m,s-l*3.45),o=Math.max(0,o-l*2.8),e.rotation.order="YXZ",e.rotation.y=(1-s)*Do+.05*le(h*2)*(1-s),e.rotation.z=.065*le(h*1.7)+.23*o**2,e.rotation.x=.1+.08*le(h*2.1)+.16*s,e.position.y=-.45+.12*le(h*2.1)-o*.24,e.position.z=s*.51+o*.65,e.scale.setScalar(1.34+.125*s+.22*o);for(const v of r)v.material.opacity=(.93+.07*le(10*h))*ln(s,.78,1),v.scale.x=1.16+o*2.3;n(h,s)}return c(0,0,0,!1),{root:i,update:c}}function c_(){const i=new Ql,t=[];function e(l,h,f,u){const m=t.push({parent:l,x:h,y:f,z:u})-1;return i.at(m,h,f,u),m}const n=e(-1,0,.91,0);i.rings([[0,-.31,-.08,.34,.22,ae],[0,-.285,-.07,.34,.22,gn],[0,-.14,-.04,.29,.206,ae],[0,.03,0,.209,.173,ie]],16,.12,"silk");const r=e(n,0,1.005,0);i.y=.91,i.rings([[0,-.03,0,.221,.173,ie],[0,.17,0,.194,.168,ae],[0,.4,.01,.302,.174,gn],[0,.54,.01,.32,.15,ae],[0,.65,.015,.13,.105,ie]],16,.07,"silk");for(let l=0;l<3;l++){const h=.36-l*.081,f=.265-l*.028;i.rings([[0,h+.043,.004,f-.019,.164,9474221],[0,h+.005,.005,f,.183,15657727],[0,h-.054,.007,f+.016,.191,16777215]],14,0,"plate")}i.rings([[0,-.041,0,.226,.179,ie],[0,0,0,.227,.183,ke],[0,.054,0,.219,.181,In],[0,.069,0,.219,.181,$e],[0,.074,0,.206,.171,ie]],12);for(const l of[-1,1])i.strand([[l*.26,.51,.079,.048,xr],[l*.16,.37,.175,.031,ae],[0,.21,.19,.034,gn],[-l*.16,.05,.135,.022,xr]],5),i.strand([[l*.251,.53,.074,.023,In],[l*.166,.37,.205,.013,Qe],[0,.21,.222,.015,ke]],5),i.strand([[0,.235,.238,.009,$e],[l*.06,.31,.244,.016,cn],[0,.399,.222,.009,$e]],5);i.strand([[0,.25,.225,.008,ke],[0,.31,.24,.038,Qe],[0,.378,.219,.004,Qe]],5),i.rings([[0,.456,.032,.243,.213,ie],[0,.506,.031,.28,.25,ke],[0,.56,.01,.27,.22,In],[0,.62,.008,.22,.174,ie]],12,.085,"silk");const s=e(r,0,1.387,-.129);i.y=.91,i.z=0;for(const l of[-1,1])for(let h=0;h<4;h++){const f=Do*(h+.5)/4,u=l*le(f),m=Nn(f);i.strand([[u*.22,.44,m*.09-.09,.122,ae],[u*.31,.18,m*.16-.17,.112,ie],[u*.33,-.12,m*.16-.24,.107,h%2===1?ae:gn],[u*.43,-.33,m*.18-.33,.083,h===0?In:ae],[u*.5,-.61-.09*le(h*5),m*.17-.51,.001,h%2===1?ie:ke]],5)}const o=e(r,0,1.654,.131);i.rings([[0,-.215,-.077,.23,.19,ie],[0,-.109,-.051,.197,.158,ae],[0,.072,-.046,.204,.166,ie],[0,.178,-.056,.16,.143,gn],[0,.215,-.081,.097,.122,ae],[0,.241,-.138,.001,.001,gn]],12,.027,"silk"),i.z+=.083,Mh(i,.151,!1);const a=[],c=[];for(const l of[-1,1]){const h=e(r,l*.303,1.411,0);i.rings([[0,.102,0,.035,.035,xr],[0,.035,0,.151,.157,gn],[l*.025,-.081,0,.166,.16,ae],[l*.027,-.101,0,.164,.16,ke],[l*.03,-.144,0,.16,.153,ie],[0,-.289,0,.085,.087,ae],[0,-.342,0,.083,.08,ie]],9,.04,"silk");for(let v=0;v<2;v++){const g=.103-v*.104,d=.165-.015*v;i.rings([[l*.035,g,0,d-.065,d-.076,13156542],[l*.047,g-.05,0,d,d,15131125],[l*.061,g-.108,0,d+.027,d+.005,16777215]],12,0,"plate")}i.strand([[l*.089,.021,0,.063,ie],[l*.18,.078,0,.036,ke],[l*.233,.16,-.015,.001,$e]],5);const f=e(h,l*.303,1.073,0);i.rings([[0,.06,0,.064,.065,ie],[0,0,0,.084,.09,xr],[0,-.042,0,.097,.096,ae],[0,-.16,0,.079,.079,gn],[0,-.202,0,.067,.07,ke],[0,-.23,0,.067,.067,$e],[0,-.29,0,.068,.068,ie],[0,-.365,.02,.08,.078,ae],[0,-.412,.05,.059,.06,ie]],9),i.rings([[0,-.022,0,.099,.097,9802402],[0,-.081,0,.112,.104,16119295],[0,-.2,0,.076,.073,16777215]],10,0,"plate"),i.strand([[l*.078,.085,0,.01,Qe],[l*.131,-.075,0,.043,ke],[l*.095,-.21,0,.011,Qe]],5);for(let v=-1;v<=1;v++){const g=.048*v,d=.67+.091*(1-Math.abs(v));i.strand([[g,-.355,.07,.032,ke],[g*1.52,-.458,.097,.032,Qe],[g*1.96,-.59,.131,.017,16750187],[g*2.25,-d,.213,.001,cn]],5)}c.push({s:l,upper:h,lower:f});const u=e(n,l*.125,.91,0);i.rings([[0,.038,0,.08,.08,ie],[0,-.14,0,.146,.129,ae],[0,-.31,0,.114,.112,gn],[0,-.39,0,.082,.088,ie]],9,.07,"silk");const m=e(u,l*.125,.522,0);i.rings([[0,.073,0,.079,.076,ae],[0,.013,.016,.099,.094,gn],[0,-.092,0,.091,.087,ae],[0,-.111,0,.092,.086,ke],[0,-.142,0,.094,.088,ie],[0,-.26,0,.071,.076,ae],[0,-.363,.006,.07,.075,ie],[0,-.387,.011,.077,.077,xr],[0,-.432,.049,.097,.143,ie],[0,-.488,.066,.103,.166,ae],[0,-.492,.066,0,0,ie]],9),a.push({s:l,thigh:u,shin:m})}return{geometry:i.geometry(!0),joints:t,arms:c,legs:a,hips:n,body:r,head:o,cape:s}}function f_(){Ef??=c_();const{geometry:i,joints:t,hips:e,body:n,head:r,cape:s,arms:o,legs:a}=Ef,c=new yn,l=Sh(),h=new cd(i,l),f=t.map(()=>new oh);t.forEach(({parent:M,x,y:_,z:y},E)=>{const D=f[E];D.position.set(x,_,y),M===-1?h.add(D):(f[M].add(D),D.position.sub(t[M]))}),c.add(h),h.bind(new Ol(f)),h.frustumCulled=!1;const u=yl(0);u.position.set(0,.023,.208),u.scale.set(.47,.11,1),f[r].add(u);const m=Math.random()*Yi,v=new j;let g=0,d=0;function p(M,x,{speed:_=0,attack:y=0,strike:E=0,hit:D=0,air:I=!1,dying:b=0}){const w=[.67,.54,.66][E]??.67,P=ln(y,0,w*.58),A=1-ln(y,w+.125,1),C=P*A,z=E===2?C:0,N=ln(y,w-.16,w+.14),F=ln(y,w,w+.13),k=E===0?-1:1,R=z*Math.sin(Do*ln(y,.205,.665)),G=z*ln(y,.48,.706),q=C*ln(y,w-.2,w+.06),K=ln(b,.16,.84),ft=ln(b,.58,1),ut=Math.max(D,b>0?1-ln(b,.12,.54):0),pt=le(m)>0?1:-1;d=ze(d,_,1-Math.exp(-M*21));const ot=I?0:d*(1-C)*(1-ut);g+=M*(2.3+ot*9.5);const Q=g+m,rt=le(x*3+m),dt=f[n],W=f[e],B=f[r],O=(C-z)*ze(-.76,.92,N)+ut*pt*.55+.13*le(Q)*ot,st=.18+.16*ot+C*.06+q*.18-.89*R+.62*G-.92*ut,S=(C-z)*k*ze(.26,-.21,N)+pt*(.37*ut+.96*K);W.position.z=.32*q-.19*ut-.37*K,W.position.x=k*(C-z)*.1+.22*pt*K,W.rotation.set(.028,.2*O,.03*rt+.35*pt*K,"YXZ"),dt.rotation.set(st-.3*K,.8*O,S,"YXZ"),B.rotation.set(-.19-.52*st+.056*rt+.36*K,-.79*O,-.5*S,"YXZ"),f[s].rotation.set(-st*.64+.32*ot+.37*q+.071*rt,.65*O,-.26*S,"YXZ");for(const{s:X,upper:$,lower:et}of o){const vt=le(Q)*X*ot,ht=-.17-.65*vt,at=-X*.22,xt=X*(.36+.09*rt);let Ct,U,T,J;if(E===2){const Y=ln(y,.105,.374);Ct=ze(-.51,-2.92,Y)+1.52*G,U=X*.18,T=X*(.3+.36*(1-Y)),J=-.84+.51*Y+.28*G}else X===k?(Ct=E===0?ze(-1.81,-1.27,N):ze(-.87,-2.18,N),U=E===0?ze(-.71,.66,N):ze(-.77,.97,N),T=X*.08,J=-.85*(1-N)-.08-.43*F):(Ct=.25-.51*N,U=X*(.58+.33*N),T=X*(.58+.45*N),J=-1.32+.69*N);const V=ut+(I?.42:0);f[$].rotation.set(ze(ht,Ct,C)+.47*V-.4*K,ze(at,U,C)+.37*X*V,ze(xt,T,C)+X*(.76*V+.36*K),"YXZ"),f[et].rotation.set(ze(-.67-.34*vt,J,C)+.34*V,0,-X*.11)}let H=0;for(const{s:X,thigh:$,shin:et}of a){const vt=le(Q)*X*ot,ht=C*(.48-.13*X*k)+G*.76+R*(.62+X*.34),at=(I?.64+.26*X:.28+.72*Math.max(0,-X*Nn(Q))*ot)+ht+1.17*K,xt=X*k*(.43*q-.21*C);if(f[$].rotation.set(-.54*at-.69*vt-xt-(I?.36*X:0)-.43*ut-.72*K,X*.09,X*(.18+.19*C+.18*K)),f[et].rotation.x=at,!I)for(const Ct of[-.08,.221])v.set(0,-.488,Ct).applyQuaternion(f[et].quaternion).add(f[et].position).applyQuaternion(f[$].quaternion).add(f[$].position).applyQuaternion(W.quaternion),H=Math.min(H,v.y)}W.position.y=ze(I?.89:-H+.005*rt,.205,K)+.54*R,h.scale.setScalar(1-.85*ft),l.transparent=b>0,l.opacity=1-ft,l.color.setRGB(1+D*26+C*.77+5*ft,1+D*15-.65*ft,1+D*18-.42*ft),u.material.opacity=(.52+.07*rt+.4*C)*(1-K),u.scale.x=.47+.31*C}return p(0,0,{}),{root:c,update:p}}const h_=new Yt,an=(i,t)=>i-t*Math.floor(i/t);let Ma;function ro(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function fn(i,t,e,n,r,s){const o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,r),o.addColorStop(.3,r+"70"),o.addColorStop(1,r+"00"),i.fillStyle=o;const a=i.globalAlpha;i.globalAlpha=a*s,i.fillRect(t-n,e-n,n*2,n*2),i.globalAlpha=a}function u_(i){const t=i.tints;let e=749;const n=()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296,r=xh(n,i,!1),s=r.fronts.image,o=r.signs.image,a=ro(512,2048),c=a.getContext("2d",{willReadFrequently:!0});c.fillStyle="#0e152a",c.fillRect(0,0,512,2048),c.globalCompositeOperation="lighter";for(const x of[-1,1])for(let _=-1;_<10;_++){const y=_*256+(x===1?0:128),E=an(x===1?-_-1:_,8);fn(c,256+x*104,y,173,t[E],.31),fn(c,256+x*122,y,88,t[E],.39),fn(c,256+x*51,y+66,85,"#39aaee",.09);for(let D=0;D<11;D++){const I=256+x*(74+n()*91);c.fillStyle=t[E],c.globalAlpha=.07+n()*.235,c.fillRect(I,y-105-n()*65,n()*6+2,157+n()*150)}c.globalAlpha=.35,c.drawImage(o,E*160,0,160,576,256+x*109-17,y-92,34,175),c.globalAlpha=1,fn(c,256+x*151,y+89,128,"#7fdbff",.38)}for(let x=0;x<2400;x+=276)fn(c,256,x,170,i.index?i.moon:"#ff2651",.092);c.globalCompositeOperation="source-over",c.fillStyle="#c9cbd073";for(let x=0;x<2;x++){for(let _=-4;_<=4;_++)c.fillRect(248+32*_,1024*x+38,16,55);c.fillRect(104,1024*x+6,304,7)}for(let x=125;x<2048;x+=171)c.fillRect(254,x,4,66);for(const x of[96,414])c.fillRect(x,0,3,2048);c.fillStyle="#191d36";for(const x of[0,438])c.fillRect(x,0,74,2048);c.fillStyle="#50576c";for(const x of[72,438])c.fillRect(x,0,4,2048);c.fillStyle="#6f502c";for(const x of[39,473])c.fillRect(x,0,7,2048);c.fillStyle="#0a0b19";for(let x=10;x<2048;x+=24)c.fillRect(0,x,74,1),c.fillRect(438,x,74,1);for(let x=90;x<2048;x+=230){c.fillRect(80,x,8,18),c.fillRect(424,x,8,18);const _=x%4===0?332:172;c.save(),c.fillStyle="#313348",c.beginPath(),c.arc(_,x,12,0,Math.PI*2),c.fill(),c.strokeStyle="#737f92",c.lineWidth=1,c.stroke(),c.strokeStyle="#10182f",c.lineWidth=1.5,c.beginPath(),c.arc(_,x,9,0,Math.PI*2),c.stroke(),c.fillStyle="#171929";for(let y=0;y<5;y++)c.fillRect(_-6,x-6+y*3,12,1);c.restore()}for(let x=0;x<45;x++){let _=n()*353+79,y=n()*2048;c.beginPath(),c.moveTo(_,y);for(let E=0;E<18;E++)_+=n()*6-2,y+=n()*5-2,c.lineTo(_,y);c.strokeStyle="#06071970",c.stroke()}const l=c.getImageData(0,0,512,2048).data,h=new Uint32Array(512*2048);for(let x=0;x<2048;x++){const _=(n()-.5)*5;for(let y=0;y<512;y++){const E=.71+n()*.42,D=y>76&&y<435&&Math.abs(y-256)<151?Math.round((_+(n()-.5)*4.1)*.66):0,I=(x*512+y+D)*4;h[x*512+y]=Math.min(255,l[I]*E)|Math.min(255,l[I+1]*E)<<8|Math.min(255,l[I+2]*E)<<16}}const f=ro(512,512),u=f.getContext("2d");fn(u,256,256,256,i.index?i.moon:"#ff2038",.83);const m=u.createRadialGradient(259,206,0,256,256,121);m.addColorStop(0,i.index?i.horizon:"#aa1321"),m.addColorStop(1,i.moon),u.fillStyle=m,u.beginPath(),u.arc(256,256,117,0,Math.PI*2),u.fill(),u.clip();for(let x=0;x<2600;x++)u.fillStyle=x%3?"#240c2511":"#ffe48214",u.fillRect(126+n()*254,126+n()*254,n()*14,n()*7);i.weather==="eclipse"&&(u.fillStyle="#0b0a11",u.beginPath(),u.arc(256,256,109,0,Math.PI*2),u.fill());const v=ro(1024,256),g=v.getContext("2d");for(let x=0;x<2;x++)for(let _=-12;_<1024;){const y=7+Math.floor(n()*18),E=13+x*22+Math.floor(n()*35);g.fillStyle=x?"#0e152a":"#1a2239",g.fillRect(_,E,y,256-E),n()<.26&&(g.fillRect(_+4,E-9,1,10),g.fillStyle=i.ember,g.fillRect(_+4,E-10,1,1)),g.fillStyle=n()<.45?i.ember+"79":"#5686b682";for(let D=E+3;D<158;D+=5)for(let I=2;I<y-2;I+=4)n()<.29&&g.fillRect(_+I,D,2,2);_+=y}const d=new Uint32Array(65);for(let x=0;x<65;x++)d[x]=Math.round(255*Math.exp(-x*x*88e-5))<<24;const p=new Uint32Array(s.getContext("2d").getImageData(0,0,3072,768).data.buffer),M=ro(1,1);return{palette:i,moon:f,skyline:v,signs:o,wet:h,shops:p,fog:d,raster:M,props:yh().image,ctx:M.getContext("2d"),frame:null,last:[]}}function d_(i,t,e){const n=i.canvas.width,r=i.canvas.height,s=Math.min(.74,Math.sqrt(36e4/(n*r))),o=Math.max(1,Math.round(n*s)),a=Math.max(1,Math.round(r*s)),{raster:c,shops:l,wet:h,fog:f}=e,u=t.matrixWorld.elements,m=t.projectionMatrix.elements,v=u[12],g=u[13],d=u[14],p=[o,a,v,g,d,u[8],u[9],m[0],m[5]];if(p.some((M,x)=>Math.abs(M-e.last[x])>2e-5||e.last[x]===void 0)){e.last=p,(c.width!==o||c.height!==a||!e.frame)&&(c.width=o,c.height=a,e.frame=e.ctx.createImageData(o,a));const M=new Uint32Array(e.frame.data.buffer),x=u[0]*2/(o*m[0]),_=u[2]*2/(o*m[0]);let y=0;for(let E=0;E<a;E++){const D=(1-(2*E+1)/a)/m[5];let I=u[4]*D-u[8]-u[0]/m[0],b=u[6]*D-u[10]-u[2]/m[0];const w=u[5]*D-u[9],P=w<0?Math.min(64,-g/w):64,A=f[P|0];for(let C=0;C<o;C++,y++,I+=x,b+=_){const z=v+P*I;if(z<-7.82||z>7.82){const N=z<0?-1:1,F=(N*7.82-v)/I,k=(((d+F*b)*N-(N>0?4:0)+1024)*48|0)%3072,R=g+F*w,G=14.7+(k/384|0)%4;if(R>=G){M[y]=0;continue}const q=767-(R*768/G|0);M[y]=l[q*3072+k]&16777215|f[F|0]}else if(P===64)M[y]=0;else{const N=(-(d+P*b)*32|0)&2047;M[y]=h[(N<<9)+((z+8)*32|0)]|A}}}e.ctx.putImageData(e.frame,0,0)}i.drawImage(c,0,0,n,r)}function p_(i,t,e,n,r=0,s,o){const a=Jl(o),{tints:c,weather:l}=a;Ma?.palette!==a&&(Ma=u_(a));const h=Ma,f=o?.goal??160,u=o?.at(f)||{x:0,y:0},m=R=>o?.at(Math.max(0,Math.min(f,-R))).y||0,v=vh(u);let g=!1;const d=i.canvas.width,p=i.canvas.height,M=p*.5*t.projectionMatrix.elements[5],x=h_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).elements;function _(R,G,q){g&&(R=R*v+u.x,G+=u.y);const K=Math.max(.6,x[3]*R+x[7]*G+x[11]*q+x[15]);return[(.5+.5*(x[0]*R+x[4]*G+x[8]*q+x[12])/K)*d,(.5-.5*(x[1]*R+x[5]*G+x[9]*q+x[13])/K)*p,M/K]}const[y,E,D]=_(t.position.x,t.position.y+15.5,t.position.z-100),I=i.createLinearGradient(0,0,0,p*.38);I.addColorStop(0,a.night),I.addColorStop(.6,a.horizon),I.addColorStop(1,a.index?a.mist:"#1f2845"),i.fillStyle=I,i.fillRect(0,0,d,p),i.drawImage(h.moon,y-17.3*D,E-17.3*D,34.6*D,34.6*D);const b=E+7*D;if(i.globalAlpha=.52,i.drawImage(h.skyline,y-64*D,b,128*D,32*D),i.fillStyle="#0e152a",i.fillRect(y-64*D,b+32*D,128*D,Math.max(0,p-b-32*D)),i.globalAlpha=1,t.position.y>8){for(let R=Math.floor((t.position.z-55)/8);R<Math.ceil(t.position.z/8);R++)for(const G of[-1,1]){const q=R*8,K=t.position.z-q;if(K<2||K>55)continue;const ft=20+an(R*7+3*G,14),[ut,pt,ot]=_((17+an(R*5,4))*G,ft,q);if(!(ut<-4*ot||ut>d+4*ot)){i.globalAlpha=Math.exp(-78e-5*K*K),i.fillStyle="#101627",i.fillRect(ut-3.2*ot,pt,6.4*ot,ft*ot),i.fillStyle=a.ember,i.fillRect(ut-3.2*ot,pt,6.4*ot,.12*ot);for(let Q=1;Q<ft;Q+=1.8)i.fillStyle=an(R+Math.floor(Q),4)?"#344060":c[an(R+G+Math.floor(Q),8)],i.fillRect(ut-2.8*ot,pt+Q*ot,5.6*ot,.31*ot)}}i.globalAlpha=1}if(d_(i,t,h),i.strokeStyle="#c3e9ff40",i.lineWidth=.71,l==="rain"||l==="mist")for(let R=0;R<64;R++){const G=an(R*.920175+Math.sin(R*.7)*.41,1),q=an(e*(.53+G*.65)+R*.385,1),K=G*10.24-5.12,ft=an(R*.75343*12+n,12)-n-10,ut=_(K,0,ft),pt=(.03+q*.124)*ut[2];ut[0]<0||ut[0]>d||ut[1]>p||(i.globalAlpha=(1-q)*.75,i.beginPath(),i.ellipse(ut[0],ut[1],pt,pt*Math.min(.71,ut[2]*3.3/M),0,0,Math.PI*2),i.stroke())}if(i.globalAlpha=1,s?.power){const[R,G,q]=_(s.x,0,-s.s);i.save(),i.translate(R,G),i.scale(1,.57),i.globalCompositeOperation="lighter",fn(i,0,0,q*2.87,"#ffda9e",s.power*.78/(1+.21*m(-s.s)**2)),i.restore()}function w(R,G,q,K,ft,ut){const[pt,ot,Q]=_(G,q,K);i.drawImage(h.props,R*256,0,256,512,pt-ft*Q*.5,ot-ut*Q*.5,ft*Q,ut*Q)}function P(R,G,q,K){i.strokeStyle=q,i.lineWidth=Math.max(.65,K),i.beginPath(),i.moveTo(R[0],R[1]),i.lineTo(G[0],G[1]),i.stroke()}function A(R,G,q,K,ft,ut){const pt=_(R,q,G),ot=_(R,K,G);P(pt,ot,ft,ut*pt[2])}function C(R,G,q,K="#090918"){i.strokeStyle=K,i.lineWidth=Math.max(.68,p*.0013),i.beginPath(),i.moveTo(R[0],R[1]),i.quadraticCurveTo((R[0]+G[0])/2,(R[1]+G[1])/2+q,G[0],G[1]),i.stroke()}const z=t.position.z;for(let R=Math.floor((z-1)/8);R>=Math.floor((z-48)/8);R--){const G=R*8-1;if(z-G>3)for(const q of[-1,1]){const K=_(q*6.06,7.28,G);for(const ft of[7.28,7.56,8.36])C(_(q*6.06,ft,G),_(q*6.06,ft,G-8),K[2]*.62);R%4===0&&G>-f+1&&m(G)<.5&&(C(K,_(-q*6.06,7.3,G),K[2]*2.31),C(_(q*6.1,7.61,G),_(-q*6.13,7.46,G),K[2]*1.97))}}const N=[];for(let R=Math.floor((z-54)/8);R<=Math.ceil(z/8);R++)for(const G of[-1,1]){const q=R*8+(G===1?4:0);N.push({z:q-4,i:R,s:G})}for(let R=-f-24;R<=-f;R+=6)z-R<54&&N.push({z:R,torii:!0});N.sort((R,G)=>R.z-G.z);for(const{z:R,i:G,s:q,torii:K}of N){const ft=z-R;if(ft<1.15||ft>52)continue;if(i.globalAlpha=Math.exp(-.00119*ft*ft),g=!!K,K){const st=_(0,4,R)[2];for(const S of[-1,1]){const H=S*5.57;A(H,R,0,7,"#c11529",.63),A(H-.18*S,R,0,7,"#fa4530",.088),A(H,R,0,1.25,"#111323",.78),A(H,R,1.25,1.37,"#f0ad52",.82);for(let X=0;X<2;X++){const $=H-S*(1+X*.91);A($,R,4.45,5.5,"#131327",.04),A($,R,3.66,4.45,"#ffb963",.42);const et=_($,4,R);fn(i,et[0],et[1],st*1.25,"#ff3f20",.64)}P(_(0,6.82,R),_(S*5,6.82,R),"#c71131",st*.53),P(_(S*5,6.82,R),_(S*8,7.41,R),"#c71131",st*.53),P(_(S*5,7.15,R),_(S*8,7.74,R),"#0c1323",st*.18)}P(_(-5,7.15,R),_(5,7.15,R),"#0c1323",st*.18),P(_(-7,5.56,R),_(7,5.56,R),"#d81730",st*.39),A(0,R,5.47,6.83,"#ffbf72",.84),A(0,R,5.53,6.76,"#121225",.75),w(2,0,6.13,R,.81,1.32),C(_(-5.56,5.41,R),_(5.56,5.41,R),st*1.3,"#f5d2b2");for(let S=-4;S<=4;S++)A(S,R,4.35+.021*S*S,4.8+.021*S*S,"#ffefd9",.11);continue}const ut=an(G*q+(q>0?-1:0),8),pt=c[ut],[ot,Q,rt]=_(6.77*q,5.59+ut%3*.34,R);if(ot<-3*rt||ot>d+3*rt)continue;const dt=1.22*rt,W=(3.8+ut%3*.23)*rt,B=_(7.33*q,3.13,R-3.75),O=_(7.33*q,3.13,R+3.75);if(P(B,O,"#0d0e1b",rt*.21),P(B,O,pt,rt*.027),i.fillStyle="#090d20",i.fillRect(ot-dt*.55,Q-W*.516,dt*1.1,W*1.032),i.drawImage(h.signs,ut*160,0,160,576,ot-dt*.5,Q-W*.5,dt,W),fn(i,ot,Q,rt*2.24,pt,.28),ut%2===1)for(const st of[-2.5,2.5]){const S=R+st,H=6.92*q;A(H,S,2.24,3.1,"#141327",.044),A(H,S,2.25,2.86,"#ff3c25",.357),A(H,S,2.37,2.76,"#ff9869",.372),w(5,H,2.55,S,.29,.51);const X=_(H,2.55,S);fn(i,X[0],X[1],X[2]*1.1,"#ff352d",.54)}if(ut===1||ut===7){w(1,7.07*q,1.05,R-1.32,1.04,1.81);const[st,S,H]=_(7.07*q,1.52,R-1.32);fn(i,st,S,H*1.21,"#60cfff",.41)}if(ut===0||ut===2||ut===5){A(6.37*q,R+.46,.19,.7,"#17243b",.1),w(0,6.37*q,1,R+.46,.56,1.15);for(const st of[-2.2,2.2]){const[S,H,X]=_(5.56*q,0,R+st);i.fillStyle="#0e1221",i.fillRect(S-.24*X,H-.087*X,X*.48,X*.12),i.fillStyle="#bd1532",i.beginPath(),i.moveTo(S-.19*X,H-.08*X),i.lineTo(S+.19*X,H-.08*X),i.lineTo(S+.04*X,H-.73*X),i.lineTo(S-.04*X,H-.73*X),i.fill(),i.fillStyle="#f1d6ad",i.fillRect(S-.102*X,H-.5*X,.204*X,.093*X)}P(_(5.56*q,.52,R-2.2),_(5.56*q,.52,R+2.2),"#ce9530",.058*rt)}for(const st of[-2.86,0,2.86])A(5.94*q,R+st,.1,.91,"#323b55",.14),A(5.94*q,R+st,.77,.9,"#ff6b39",.15);if(P(_(5.94*q,.88,R-2.86),_(5.94*q,.88,R+2.86),"#465168",.081*rt),P(_(5.94*q,.56,R-2.86),_(5.94*q,.56,R+2.86),"#2c354b",.059*rt),G%2===0){const st=6.14*q,S=R+2.89;A(st,S,.07,9.32,"#141b2d",.19),A(st,S,.07,2.2,"#101523",.25);for(let X=0;X<4;X++)A(st,S,.29+X*.41,.44+X*.41,"#e3a539",.264);const H=_(st,2.36,S);if(S>-f+1&&m(S)<.65){const X=_(4.58*q,5.12,S);P(X,_(st,5.12,S),"#111527",.133*X[2]),P(_(4.03*q,5.1,S),_(5.12*q,5.1,S),"#d5faff",X[2]*.09),fn(i,X[0],X[1],X[2]*1.37,a.index?pt:"#4dbbff",.57)}i.fillStyle="#0c1223",i.fillRect(H[0]-H[2]*.31,H[1]-H[2]*.16,.62*H[2],H[2]*.32),i.fillStyle="#ff3041",i.fillRect(H[0]-H[2]*.16,H[1]-H[2]*.06,.32*H[2],H[2]*.12),fn(i,H[0],H[1],H[2]*(1+r),"#ff1834",.52+.44*r)}}if(i.globalAlpha=1,r>0){const R=i.createLinearGradient(0,0,0,p);R.addColorStop(0,"#ae1226"),R.addColorStop(.42,"#ff1c26"),R.addColorStop(1,"#650819"),i.fillStyle=R,i.globalAlpha=r*.3,i.fillRect(0,0,d,p),i.globalAlpha=1}if(i.strokeStyle="#b4dbff52",i.lineWidth=Math.max(.64,p*.001),i.beginPath(),l==="rain"||l==="mist")for(let R=0;R<172;R++){const G=an(R*.618033-e*.056,1)*d,q=an(R*.3717+e*(.76+R%7*.087)+n*.005,1)*p,K=p*.008*(1+R%3);i.moveTo(G,q),i.lineTo(G-K*.19,q+K)}i.stroke(),i.fillStyle=a.ember+"ba";const F=l==="snow"||l==="petals",k=l==="snow"?188:l==="fire"?97:39;for(let R=0;R<k;R++){const G=an(R*.7221+Math.sin(R+e)*.025,1)*d,q=an(R*.3417+e*(F?.06:l==="fire"?-.081:-.02)*(1+R%5*.11),1)*p,K=1+R%3*.58;i.fillRect(G,q,K,F?K:K*1.25)}}const m_=new Yt,ns=(i,t)=>i-t*Math.floor(i/t),Sa=(i,t,e)=>i+(t-i)*e,gr=[-1,1],ba=new Map;let is;function g_(i){if(ba.has(i))return ba.get(i);const t=document.createElement("canvas");t.width=512,t.height=256;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,512,0);for(const[a,c]of[[0,"#111627"],[.1,"#343f5a"],[.29,"#192034"],[.55,"#30374e"],[.72,"#191f34"],[.88,"#414758"],[1,"#0c1223"]])n.addColorStop(a,c);e.fillStyle=n,e.fillRect(0,0,512,256);let r=13;const s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;for(let a=0;a<4e3;a++){const c=s()*512,l=s()*256;e.fillStyle=a%3?"#0d16251a":"#becdff17",e.fillRect(c,l,s()*11+1,.35+s())}for(const a of[45,467]){const c=e.createRadialGradient(a,115,1,a,115,133);c.addColorStop(0,i+"96"),c.addColorStop(1,i+"00"),e.fillStyle=c,e.fillRect(0,0,512,256);for(let l=0;l<19;l++)e.fillStyle=i+"23",e.fillRect(a+s()*72-36,s()*78,s()*4+.8,s()*99+73)}for(const a of[2,26,131,381,486,509]){e.fillStyle="#070f21",e.fillRect(a,0,2,256),e.fillStyle="#8593b66a",e.fillRect(a+2,0,1,256);for(const c of[6,121,135,250])e.fillStyle="#131627",e.fillRect(a+6,c-2,3,3),e.fillStyle="#b1c9d5a5",e.fillRect(a+6,c+1,3,1)}for(const a of[0,128]){e.fillStyle="#090e1e",e.fillRect(0,a,512,2),e.fillStyle="#b7c5e455",e.fillRect(0,a+2,512,1);for(const c of[10,490])for(let l=0;l<19;l++)e.fillStyle="#0c1322",e.fillRect(c,a+8+l*6,12,3)}for(const a of[30,477]){e.fillStyle=i,e.fillRect(a,18,5,157),e.fillStyle="#ffffffcf",e.fillRect(a+1,18,2,157);for(let c=0;c<4;c++)e.fillRect(a,197+c*12,5,5)}const o=new Uint32Array(e.getImageData(0,0,512,256).data.buffer);return ba.set(i,o),o}function __(i,t,e,n,r,s,o){const a=i.canvas.width,c=i.canvas.height,l=Math.min(.8,Math.sqrt(35e4/(a*c))),h=Math.ceil(a*l),f=Math.ceil(c*l),u=Math.max(0,Math.floor(Math.min(...s.map(S=>S[0]))*h/a)),m=Math.max(0,Math.floor(Math.min(...s.map(S=>S[1]))*f/c)),v=Math.min(h,Math.ceil(Math.max(...s.map(S=>S[0]))*h/a)),g=Math.min(f,Math.ceil(Math.max(...s.map(S=>S[1]))*f/c));if(v<=u||g<=m)return;if(!is||is.w!==h||is.h!==f){const S=document.createElement("canvas");S.width=h,S.height=f;const H=S.getContext("2d"),X=H.createImageData(h,f);is={canvas:S,pen:H,rgba:X,pixels:new Uint32Array(X.data.buffer),w:h,h:f}}const{canvas:d,pen:p,rgba:M,pixels:x}=is,_=g_(o),{x0:y,x1:E,w0:D,w1:I,y0:b,y1:w,length:P,start:A}=e,C=(E-y)/P,z=(w-b)/P,N=(I-D)/P,F=t.matrixWorld.elements,k=t.projectionMatrix.elements,R=-F[14],G=R-A,q=F[13]-b-z*G,K=F[12]-y-C*G,ft=D+N*G,ut=2/(h*k[0]),pt=F[0]*ut,ot=F[2]*ut,Q=-F[1]*ut-z*ot,rt=R*Q-q*ot,dt=K*Q+q*(pt+C*ot),W=ft*Q-q*N*ot,B=(u+.5)*ut-1/k[0];for(let S=m;S<g;S++){const H=(1-(2*S+1)/f)/k[5],X=F[0]*B+F[4]*H-F[8],$=F[1]*B+F[5]*H-F[9],et=F[2]*B+F[6]*H-F[10];let vt=-$-z*et,ht=R*vt-q*et,at=K*vt+q*(X+C*et),xt=ft*vt-q*N*et,Ct=S*h+u;for(let U=u;U<v;U++,Ct++,ht+=rt,vt+=Q,at+=dt,xt+=W)x[Ct]=ht>=n*vt&&ht<r*vt&&Math.abs(at)*2<=xt?_[(((ht*64/vt|0)&255)<<9)+Math.min(511,256+512*at/xt|0)]:0}const O=v-u,st=g-m;p.putImageData(M,0,0,u,m,O,st),i.drawImage(d,u,m,O,st,u*a/h,m*c/f,O*a/h,st*c/f)}function v_(i,t,e){const n=e.course;if(!n)return;const{segments:r,blocks:s,accent:o}=n,a=-t.position.z+.61,c=e.p.s+54,l=i.canvas.width,h=i.canvas.height,f=m_.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).elements,u=h*.5*t.projectionMatrix.elements[5];function m(_,y,E){const D=Math.max(.44,f[3]*_+f[7]*y-f[11]*E+f[15]);return[(.5+.5*(f[0]*_+f[4]*y-f[8]*E+f[12])/D)*l,(.5-.5*(f[1]*_+f[5]*y-f[9]*E+f[13])/D)*h,u/D]}function v(_,...y){i.fillStyle=_,i.beginPath(),i.moveTo(y[0][0],y[0][1]);for(let E=1;E<y.length;E++)i.lineTo(y[E][0],y[E][1]);i.closePath(),i.fill()}function g(_,y,E,D){i.lineWidth=Math.max(.64,(_[2]+y[2])*.5*D),i.strokeStyle=E,i.beginPath(),i.moveTo(_[0],_[1]),i.lineTo(y[0],y[1]),i.stroke()}function d([_,y,E],D,I){if(I*=E,_<-I||_>l+I||y<-I||y>h+I)return;const b=i.createRadialGradient(_,y,0,_,y,I);b.addColorStop(0,D),b.addColorStop(.3,D+"6e"),b.addColorStop(1,D+"00"),i.fillStyle=b,i.fillRect(_-I,y-I,2*I,2*I)}function p(_){const y=_.x-_.width*.5,E=_.y,D=_.s-_.depth*.5,I=(A,C,z=0)=>m(y+A,E+C,D+z),b=_.width;v("#0e1528",I(0,0),I(b,0),I(b,.95),I(0,.95)),v("#5d4951",I(0,.95),I(b,.95),I(b,.95,_.depth),I(0,.95,_.depth)),g(I(0,.84),I(b,.84),"#fb3139",.08),g(I(0,.82),I(b,.82),"#ffd7bf",.02),g(I(0,.12),I(b,.12),"#e23e39",.055);const w=Math.max(2,Math.floor(b/.49)),P=(b-.22)/w;for(let A=0;A<w;A++){const C=.11+(A+.5)*P,N=(_.gate==="center"?C<b*.5?-1:1:_.gate==="left"?1:-1)*P*.42;v("#ffb84e",I(C-N,.21),I(C,.21),I(C+N,.47),I(C,.73),I(C-N,.73),I(C,.47))}for(const A of[.15,b-.15])g(I(A,0),I(A,1.21),"#303140",.15),d(I(A,1.1),"#ff273d",.43),g(I(A,1),I(A,1.21),"#fff2a8",.06)}i.save(),i.lineJoin="round";function M(_){const y=Math.max(_.start,a),E=Math.min(_.end,c);if(y>=E)return;const{kind:D,y0:I,y1:b,x0:w,x1:P,w0:A,w1:C,speed:z}=_,N=D==="escalator",F=D==="stairs"||N,k=D==="tunnel",R=D==="boost",q=D==="road"&&(I===0&&b===0),K=N?z<0?"#ff3c51":"#43ffb6":R?"#59f7ff":o,ft=e.beltTime*(N?z:R?4:0),ut=1/_.length,pt=W=>Sa(I,b,(W-_.start)*ut);function ot(W,B,O=0,st=0){const S=(W-_.start)*ut;return m(Sa(w,P,S)+(Sa(A,C,S)*.5-st)*B,pt(W)+O,W)}const Q=A<9.99||C<9.99,rt=Math.min(1,Math.max(.11,(c-y)/26));if(i.globalAlpha=rt,!q){const W=ot(y,-1),B=ot(y,1),O=ot(E,1),st=ot(E,-1);v("#222a3b",W,B,O,st);for(const H of gr)v("#101424",ot(y,H),ot(E,H),ot(E,H,-.48),ot(y,H,-.48));if(F){const H=_.length/Math.round(_.length/(N?.38:.32));let X=E,$;for(let et=E-ns(E-_.start-ft,H);X>y;et-=H){const vt=Math.max(y,et);if(X-vt<1e-6){X=vt;continue}const ht=pt((vt+X)*.5),at=(V,Y)=>ot(V,Y,ht-pt(V),.08),xt=at(vt,-1),Ct=at(vt,1),U=at(X,-1),T=at(X,1);$&&v("#0b1021",U,T,$[1],$[0]);const J=N&&ns((et-ft-_.start)/H+.02,6)<1;if(v(J?"#546377":N?"#323e55":"#43506a",xt,Ct,T,U),g(U,T,"#141a2b",.038),g(xt,Ct,N?"#efbd5c":"#adbad9",.029),X<e.p.s+11)for(const V of gr)g(ot(vt,V,ht-pt(vt),.13),ot(X,V,ht-pt(X),.13),N?"#ffd470":"#bbcdee",.052);$=[xt,Ct],X=vt}}else t.position.y>pt(-t.position.z)&&__(i,t,_,y,E,[W,B,O,st],K);const S=R?1.8:N?3.7:5.45;if(!F||N)for(let H=E-ns(E-_.start-ft,S);H>=y+.94;H-=S){const X=N&&z<0?-1:1,$=X>0?H-.15:H-.79,et=R?.54:N?.25:.11,vt=X*(R?.67:N?.43:.19),ht=X*(R?.27:N?.17:.09);$>_.end-.05||$<_.start+.05||v(R||N?K:"#88a2c479",ot($,0,.04),ot($-vt,et,.04),ot($-vt-ht,et,.04),ot($-ht,0,.04),ot($-vt-ht,-et,.04),ot($-vt,-et,.04))}e.warning>0&&v("rgba(230,14,42,"+e.warning*.22+")",W,B,O,st)}if(!q||Q)for(const W of gr){const B=(et,vt=0)=>ot(et,W,vt),O=N?1.02:.82,st=B(y),S=B(E),H=B(E,O),X=B(y,O);v(N?"#477a9a79":"#13254365",st,S,H,X),v("#151b2e",st,S,B(E,.16),B(y,.16)),v(N?"#201928":"#435674",H,X,B(y,O-.105),B(E,O-.105)),v(K,st,S,B(E,.054),B(y,.054)),v(K,H,X,B(y,O-.065),B(E,O-.065)),v("#bde8f2b5",B(y,O-.11),B(E,O-.11),B(E,O-.14),B(y,O-.14));const $=N?1.77:3.1;for(let et=E-ns(E-_.start-ft,$);et>=y;et-=$)N?g(B(et,O),B(Math.max(y,et-.42),O),"#fffcd7",.065):(g(B(et),B(et,.88),"#171c2b",.121),g(B(et,.56),B(et,.82),K,.073)),d(B(et,O),K,.19)}if(k){const W=Math.max(y,e.p.s-.8);if(W>E)return;for(const B of gr){v("#111527",ot(W,B,1),ot(E,B,1),ot(E,B,4.9),ot(W,B,4.9)),v("#293449",ot(W,B,4.9),ot(E,B,4.9),ot(E,B,6.6,1.7),ot(W,B,6.6,1.7));for(const O of[1.28,3.9,4.04])g(ot(W,B,O),ot(E,B,O),K,.04)}v("#101322",ot(W,-1,6.6,1.7),ot(E,-1,6.6,1.7),ot(E,1,6.6,1.7),ot(W,1,6.6,1.7));for(let B=E-ns(E-_.start,4);B>=W;B-=4){for(const O of gr){const st=ot(B,O,.03),S=ot(B,O,4.9),H=ot(B,O,6.6,1.7);g(st,S,"#485873",.24),g(S,H,"#526588",.22),g(S,H,"#b6eef9",.09),g(ot(B,O,4.7),ot(B,O,3.5),K,.086),d(S,K,.72)}g(ot(B,-1,6.6,1.7),ot(B,1,6.6,1.7),"#cceffb",.105)}}const dt=_.start+.64;if(!q&&_.start<n.goal&&dt>e.p.s-1.2&&dt<e.p.s+23){const W=N?z<0?"REVERSE":"EXPRESS":F?"STAIRS":R?"BOOST":k?"TUNNEL":I===b?"SKYWAY":b>I?"ASCENT":"DESCENT";for(const B of gr){if(B<0&&!F&&!R&&!k)continue;const[O,st,S]=ot(dt,B,1.77,.08);g(ot(dt,B,.16,.08),ot(dt,B,1.73,.08),"#1d2846",.094),i.fillStyle="#0b1022",i.fillRect(O-.7*S,st-.191*S,1.4*S,.382*S),i.fillStyle=K,i.fillRect(O-.68*S,st-.177*S,1.36*S,.018*S),i.fillRect(O-.68*S,st+.141*S,1.36*S,.021*S),i.textAlign="center",i.textBaseline="middle",i.font="700 "+Math.max(6,Math.round(S*.206))+"px sans-serif",i.fillText(W,O,st,S*1.18)}}for(const W of s)W.s>=Math.max(y,e.p.s-1.25)&&W.s<E&&p(W)}const x=r.at(-1);c>n.goal&&x.y1>0&&M({start:n.goal,end:n.goal+27,length:27,kind:"bridge",w0:x.w1,w1:11.7,x0:x.x1,x1:x.x1,y0:x.y1,y1:x.y1});for(let _=r.length-1;_>=0;_--)M(r[_]);if(e.impact>0){const _=n.at(e.p.s);if(_.y>0||_.segment.kind!=="road"){const[y,E,D]=m(e.p.x,_.y,e.p.s);i.translate(y,E),i.scale(1,.48),i.globalAlpha=e.impact*.72,i.globalCompositeOperation="lighter",d([0,0,D],"#ffce7b",2.45)}}i.restore()}const wf=new WeakMap,Ea=new WeakMap,Tf=new WeakMap,Ur=new Yt,Af=new Yt,bh=new Float32Array(4097);for(let i=0;i<=4096;i++){const t=i/4096;bh[i]=255*(t<.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055)}function wa(i){return i>1?255*Math.sqrt(i):bh[Math.max(0,Math.round(i*4096))]}function x_(i){const t=i?.image;if(!t?.width||!t.height)return null;if(Ea.has(t))return Ea.get(t);let e=null;try{const n=Math.min(1,1024/Math.max(t.width,t.height)),r=document.createElement("canvas"),s=r.width=Math.max(1,Math.round(t.width*n)),o=r.height=Math.max(1,Math.round(t.height*n)),a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,s,o),e={w:s,h:o,rgba:a.getImageData(0,0,s,o).data}}catch{}return Ea.set(t,e),e}function y_(i){let t=wf.get(i);if(t)return t;const e=i.index?.array,n=e?Uint32Array.from(new Set(e)):Uint32Array.from({length:i.attributes.position.count},(s,o)=>o);let r=n;if(e){const s=new Map;for(let o=0;o<n.length;o++)s.set(n[o],o);r=Uint32Array.from(e,o=>s.get(o))}return t={order:n,tris:r,p:new Float32Array(n.length*9)},wf.set(i,t),t}let Ml=0;function M_(i){const t=i.skeleton;let e=Tf.get(t);if(e||(e={pass:0,matrices:new Float32Array(t.bones.length*16)},Tf.set(t,e)),e.pass!==Ml||!e.bind.equals(i.bindMatrix)){t.update(),e.pass=Ml,e.bind=i.bindMatrix,Ur.multiply(i.bindMatrixInverse);for(let n=0;n<t.bones.length;n++)Af.fromArray(t.boneMatrices,n*16).premultiply(Ur).multiply(i.bindMatrix),Af.toArray(e.matrices,n*16)}return e.matrices}function S_(i,t,e,n){const{order:r,p:s,tris:o}=y_(i.geometry),{position:a,normal:c,color:l,uv:h,skinIndex:f,skinWeight:u}=i.geometry.attributes,m=e.projectionMatrix.elements;Ur.multiplyMatrices(e.matrixWorldInverse,i.matrixWorld);const v=i.isSkinnedMesh&&f&&u,g=v?M_(i):Ur.elements,d=t.color?.r??1,p=t.color?.g??1,M=t.color?.b??1,x=c&&!t.isMeshBasicMaterial&&!t.isMToonMaterial,_=h&&x_(t.map),y=t.vertexColors&&l,E=y&&!x&&!_,D=n.hw*m[0],I=n.hh*m[5],b=n.hw*(1-m[8]),w=n.hh*(1+m[9]),P=_?.w??0,A=_?.h??0;let C=1/0,z=1/0,N=-1/0,F=-1/0;for(let R=0;R<r.length;R++){const G=r[R],q=R*9,K=a.getX(G),ft=a.getY(G),ut=a.getZ(G);let pt=0,ot=0,Q=0,rt=0,dt=0,W=0;const B=c?.getX(G)??0,O=c?.getY(G)??0,st=c?.getZ(G)??0;for(let ht=0;ht<(v?4:1);ht++){const at=v?u.getComponent(G,ht):1;if(!at)continue;const xt=v?f.getComponent(G,ht)*16:0;pt+=(g[xt]*K+g[xt+4]*ft+g[xt+8]*ut+g[xt+12])*at,ot+=(g[xt+1]*K+g[xt+5]*ft+g[xt+9]*ut+g[xt+13])*at,Q-=(g[xt+2]*K+g[xt+6]*ft+g[xt+10]*ut+g[xt+14])*at,c&&!E&&(rt+=(g[xt]*B+g[xt+4]*O+g[xt+8]*st)*at,dt+=(g[xt+1]*B+g[xt+5]*O+g[xt+9]*st)*at,W+=(g[xt+2]*B+g[xt+6]*O+g[xt+10]*st)*at)}if(!(Q>=e.near&&Q<=e.far)){s[q+2]=0;continue}const S=1/Q,H=b+pt*S*D,X=w-ot*S*I;s[q]=H,s[q+1]=X,s[q+2]=S,H<C&&(C=H),H>N&&(N=H),X<z&&(z=X),X>F&&(F=X);let $=d,et=p,vt=M;if(y&&($*=l.getX(G),et*=l.getY(G),vt*=l.getZ(G)),c&&!E){const ht=(W<0?-1:1)/(Math.sqrt(rt*rt+dt*dt+W*W)||1);rt*=ht,dt*=ht,W*=ht;const at=-.56*rt+.78*dt+.29*W;if(x){const xt=at<-.07?.46:at>.69?1.1:.9,Ct=(1-W)**3*.55;$=$*xt+.46*Math.max(0,$-vt)+Ct*(rt>0?1:.2),et=et*xt+Ct*(rt>0?.03:.65),vt=vt*(xt+.14)+Ct*(rt>0?.07:1)}else{const xt=at<-.13?.62:at>.68?1.12:.94;$*=xt,et*=xt,vt*=xt+.06}}s[q+3]=wa($),s[q+4]=wa(et),s[q+5]=wa(vt),s[q+6]=(y&&l.itemSize===4?l.getW(G):1)*t.opacity,_&&(s[q+7]=h.getX(G)*P,s[q+8]=(t.map.flipY?1-h.getY(G):h.getY(G))*A)}if(N<0||C>=2*n.hw||F<0||z>=2*n.hh||N<C)return;n.x0=Math.min(n.x0,C),n.x1=Math.max(n.x1,N),n.y0=Math.min(n.y0,z),n.y1=Math.max(n.y1,F);const k=t.blending===On;(k?n.effects:n.solid).push({tris:o,p:s,tex:_,add:k,alpha:t.alphaTest||.12})}const Rf=new WeakMap;let Ms=new Float32Array(0),Rn,Tr;function b_(i,t,e){if(!i.canvas||i.canvas.width<t||i.canvas.height<e){const n=i.canvas=document.createElement("canvas");n.width=Math.ceil(Math.max(t,i.pixels?.width||0)/32)*32,n.height=Math.ceil(Math.max(e,i.pixels?.height||0)/32)*32,i.target=n.getContext("2d",{willReadFrequently:!0}),i.pixels=i.target.createImageData(n.width,n.height)}Tr=i.canvas.width,Rn=i.pixels.data,Ms.length<Tr*e&&(Ms=new Float32Array(Tr*i.canvas.height))}function Cf({tris:i,p:t,tex:e,add:n,alpha:r},s,o,a,c,l){const h=e?.rgba,f=e?.w,u=e?.h;for(let m=0;m<i.length-2;m+=3){const v=i[m]*9,g=i[m+1]*9,d=i[m+2]*9;if(!t[v+2]||!t[g+2]||!t[d+2])continue;const p=(t[v]-s)*a-.5,M=(t[v+1]-o)*a-.5,x=(t[g]-s)*a-.5,_=(t[g+1]-o)*a-.5,y=(t[d]-s)*a-.5,E=(t[d+1]-o)*a-.5,D=Math.max(0,Math.ceil(Math.min(p,x,y))),I=Math.min(c-1,Math.floor(Math.max(p,x,y)));if(I<D)continue;const b=Math.max(0,Math.ceil(Math.min(M,_,E))),w=Math.min(l-1,Math.floor(Math.max(M,_,E)));if(w<b)continue;const P=(x-p)*(E-M)-(_-M)*(y-p);if(Math.abs(P)<.012)continue;const A=(E-M)/P,C=(M-_)/P,z=(p-y)/P,N=(x-p)/P;for(let F=b;F<=w;F++){let k=(D-p)*A+(F-M)*z,R=(D-p)*C+(F-M)*N;for(let G=D;G<=I;G++,k+=A,R+=C){if(k<-1e-5||R<-1e-5||k+R>1.00001)continue;const q=F*Tr+G,K=1-k-R,ft=K*t[v+2]+k*t[g+2]+R*t[d+2];if(ft<Ms[q])continue;let ut=K*t[v+3]+k*t[g+3]+R*t[d+3],pt=K*t[v+4]+k*t[g+4]+R*t[d+4],ot=K*t[v+5]+k*t[g+5]+R*t[d+5],Q=K*t[v+6]+k*t[g+6]+R*t[d+6];if(h){const dt=K*t[v+7]+k*t[g+7]+R*t[d+7]|0,W=K*t[v+8]+k*t[g+8]+R*t[d+8]|0,B=((dt<0?0:dt>=f?f-1:dt)+(W<0?0:W>=u?u-1:W)*f)*4;if(Q*=h[B+3]/255,Q<r)continue;ut*=h[B]/255,pt*=h[B+1]/255,ot*=h[B+2]/255}const rt=q*4;n&&Rn[rt+3]?(Rn[rt]+=ut*Q,Rn[rt+1]+=pt*Q,Rn[rt+2]+=ot*Q,Rn[rt+3]+=Q*255):(n||(Ms[q]=ft),Rn[rt]=ut,Rn[rt+1]=pt,Rn[rt+2]=ot,Rn[rt+3]=255*Q)}}}}function Pf(i,t,e){if(!t.visible)return;const n=i.canvas.width,r=i.canvas.height,s={hw:n*.5,hh:r*.5,x0:n,y0:r,x1:0,y1:0,solid:[],effects:[],sprites:[]};t.updateMatrixWorld(!0);let o=Rf.get(t);o||(o={},Rf.set(t,o));const a=e.projectionMatrix.elements,c=Ur.multiplyMatrices(e.matrixWorldInverse,t.matrixWorld).elements,l=-s.hh*a[5]/c[14],h=s.hw-s.hw*a[0]*c[12]/c[14],f=s.hh-l*c[13],u=t.children[0],m=u?.isSkinnedMesh,v=performance.now(),g=t.rotation.y+(u?.rotation.y||0),d=u?.material?.color?.r??0,p=m?l<42?115:63:64,M=l/o.ppm;if(u?.isMesh&&u.material?.map?.isCanvasTexture&&l>0&&l<(m?86:51)&&o.whole&&v-o.time<p&&Math.abs(g-o.turn)<.09&&Math.abs(d-o.tint)<.08&&Math.abs(1-M)<.16){i.drawImage(o.canvas,0,0,o.w,o.h,h+o.dx*M,f+o.dy*M,o.rw*M,o.rh*M),Df(i,e,s,o.sprites);return}Ml++,t.traverseVisible(w=>{if(w.isSprite){s.sprites.push(w);return}if(!w.isMesh||!w.geometry.attributes.position)return;const P=Array.isArray(w.material)?w.material[0]:w.material;P?.visible&&P.opacity>0&&P.side!==He&&S_(w,P,e,s)});const x=Math.max(0,Math.floor(s.x0)-1),_=Math.max(0,Math.floor(s.y0)-1),y=Math.min(n,Math.ceil(s.x1)+1)-x,E=Math.min(r,Math.ceil(s.y1)+1)-_;if(!(y>0&&E>0))return;const D=Math.min(e.fov<40?1.35:1,540/Math.max(y,E)),I=Math.ceil(y*D),b=Math.ceil(E*D);b_(o,I,b),Rn.fill(0,0,Tr*b*4),Ms.fill(0,0,Tr*b);for(const w of s.solid)Cf(w,x,_,D,I,b);for(const w of s.effects)Cf(w,x,_,D,I,b);o.target.putImageData(o.pixels,0,0,0,0,I,b),i.drawImage(o.canvas,0,0,I,b,x,_,y,E),Object.assign(o,{w:I,h:b,rw:y,rh:E,dx:x-h,dy:_-f,ppm:l,time:v,turn:g,tint:d,sprites:s.sprites,whole:x>0&&_>0&&x+y<n&&_+E<r}),Df(i,e,s,s.sprites)}function Df(i,t,e,n){const r=t.projectionMatrix.elements;for(const s of n){const o=s.material;if(!o.map?.image||o.opacity<=0)continue;const a=Ur.multiplyMatrices(t.matrixWorldInverse,s.matrixWorld).elements;if(-a[14]<t.near)continue;const c=-e.hw*r[0]/a[14],l=-e.hh*r[5]/a[14],h=e.hw+c*a[12],f=e.hh-l*a[13],u=Math.hypot(a[0],a[1],a[2])*c,m=Math.hypot(a[4],a[5],a[6])*l;i.save(),i.globalCompositeOperation="lighter",i.globalAlpha*=o.opacity,i.drawImage(o.map.image,h-u*.5,f-m*.5,u,m),i.restore()}}function E_(i){const t=i.getContext("2d");if(!t)throw Error("Canvas unavailable");const e=new j,n=new j;function r(h,f){i.width=Math.floor(h),i.height=Math.floor(f)}function s(h,f){return h.project(f),h.x=(1+h.x)*i.width/2,h.y=(1-h.y)*i.height/2,h}function o(h,f){return i.height*f.projectionMatrix.elements[5]/(2*Math.max(.2,-e.copy(h).applyMatrix4(f.matrixWorldInverse).z))}function a(h,f){t.clearRect(0,0,i.width,i.height),h.updateMatrixWorld(!0),Pf(t,f,h)}function c(h,f,u){if(!f)return-1/0;const{x:m,y:v,z:g}=h.position,d=u.s+g;let p=-1/0;function M(x,_,y,E){const D=(x+g)/d;D>0&&D<1&&Math.abs(m+(u.x-m)*D-_)<=y*.5&&(p=Math.max(p,v+(E-v)/D))}for(const x of f.segments){if(x.end>=u.s)break;M(x.end,x.x1,x.w1,x.y1)}for(const x of f.blocks)M(x.s,x.x,x.width,x.y+.95);return p}function l(h,f,u,m,v,g,d){h.updateMatrixWorld(!0);const p=f.course,M=_=>p?p.at(_).y:0;t.save(),p_(t,h,f.time,f.p.s,f.warning,{x:f.p.x,s:f.p.s,power:f.impact},p),t.restore(),v_(t,h,f);const x=[m,u];t.save();for(let _=-1;_<v.length;_++){const y=_===-1?f.p:f.enemies[_];if(!y||y.dying>=1||y.s<f.p.s-3.9)continue;const E=_===-1?u:v[_].shade,D=M(y.s);if(_!==-1){const b=c(h,p,y);if(b>D+y.y+2.25||(x.push({root:E.root,hpBar:v[_].hpBar,clip:b>D?s(n.set(y.x,b,-y.s),h).y:null}),b>D))continue}const I=o(n.set(y.x,D,-y.s),h);t.fillStyle="rgba(2,4,16,.49)",t.beginPath();for(let b=0;b<16;b++){const w=b*Math.PI/8,P=y.s+.48*Math.sin(w);s(n.set(y.x+.72*Math.cos(w),M(P)+.015,-P),h),b?t.lineTo(n.x,n.y):t.moveTo(n.x,n.y)}if(t.fill(),_>=0&&v[_].danger.visible){const b=v[_].danger;for(const w of[b,...b.children]){t.strokeStyle=w.material.color.getStyle(),t.globalAlpha=w.material.opacity,t.beginPath();const P=b.scale.x*(w===b?1:w.scale.x);t.lineWidth=Math.max(1.4,I*(w===b?.042:.074));for(let A=0;A<=48;A++){const C=A*Math.PI/24,z=y.s-P*Math.sin(C);s(n.set(y.x+P*Math.cos(C),M(z)+.05,-z),h),A?t.lineTo(n.x,n.y):t.moveTo(n.x,n.y)}t.stroke(),t.globalAlpha=1}}}t.restore(),x.sort((_,y)=>_.root.position.z-y.root.position.z);for(const{root:_,clip:y}of x)_.visible&&(t.save(),y!=null&&(t.beginPath(),t.rect(0,0,i.width,y),t.clip()),Pf(t,_,h),t.restore());for(const{hpBar:_}of x){if(!_?.visible)continue;const y=o(_.position,h);s(n.copy(_.position),h),t.fillStyle="#ff564d";for(const E of _.children)E.visible&&t.fillRect(n.x+y*(E.position.x-.13),n.y,.26*y,Math.max(1.5,y*.047))}g.paint(t,h),d.paint(t,h)}return{domElement:i,play:l,renderPortrait:a,setSize:r}}const{PI:yr,cos:qe,sin:Re,random:ii,pow:If,min:rs,max:Lf}=Math,so=yr*2,Bi=()=>ii()*2-1,ei=16774349,Gn=16756279,Ta=16716340,Aa=16728863,w_=1314080,oo=5365759,ao=16717439,Ra=new Map;function T_(i){return Ra.has(i)||Ra.set(i,{rgb:new Ot(i),css:"#"+i.toString(16).padStart(6,"0")}),Ra.get(i)}function Uf(i,t,e){const n=new ye,r=new Uint16Array(e*3);function s(g,d){const p=new Ge(new Float32Array(e*d),d).setUsage(Dr);return n.setAttribute(g,p),p}const o=s("position",3),a=s("color",4),c=new Ge(r,1).setUsage(Dr);n.setIndex(c);const l=new un({vertexColors:!0,side:Ae,transparent:!0,blending:t?Mi:On,depthWrite:!1,toneMapped:!1,fog:!1});l.forceSinglePass=!0;const h=new pe(n,l);h.visible=!1,h.frustumCulled=!1,h.renderOrder=t?5:6,i.add(h);let f=0,u=0;function m(g,d,p,M,x,_){if(!(f+2*d>e))for(let y=0;y<d;y++){const[E,D,I,b,w,P]=g[y];o.setXYZ(f,E+x*b,D+x*w,I+x*P),o.setXYZ(f+1,E+_*b,D+_*w,I+_*P),a.setXYZW(f,p.r,p.g,p.b,M),a.setXYZW(f+1,p.r,p.g,p.b,M),y&&(r[u++]=f-2,r[u++]=f-1,r[u++]=f,r[u++]=f,r[u++]=f-1,r[u++]=f+1),f+=2}}function v(){if(h.visible=u>0,u){n.setDrawRange(0,u);for(const g of[o,a,c])g.clearUpdateRanges(),g.addUpdateRange(0,g===c?u:f*g.itemSize),g.needsUpdate=!0}u=f=0}return{write:m,flush:v}}function A_(i,t=!1,e){const n=!t&&Uf(i,!1,24576),r=!t&&Uf(i,!0,8192),s=Array.from({length:80},()=>new Float32Array(6)),o=new j,a=[],c=[];let l,h;function f(A,C,z,N,F,k,R){const G=s[A];G[0]=C,G[1]=z,G[2]=N,G[3]=F,G[4]=k,G[5]=R}function u(A,C,z,N=-1,F=1,k=!1){if(z<.008)return;const R=T_(C);if(!t){(k?r:n).write(s,A,R.rgb,rs(z,1),N,F);return}const G=l.canvas.width/2,q=l.canvas.height/2;l.globalCompositeOperation=k?"source-over":"lighter",l.fillStyle=R.css,l.globalAlpha=rs(1,z),l.beginPath();for(let K=0;K<2*A;K++){const[ft,ut,pt,ot,Q,rt]=s[K<A?K:2*A-1-K],dt=K<A?N:F;if(o.set(ft+ot*dt,ut+Q*dt,pt+rt*dt).project(h),o.z>1||o.z<-1)return;l.lineTo((1+o.x)*G,(1-o.y)*q)}l.fill()}function m(A,C,z,N=0,F={}){a.push({kind:A,x:C.x,y:C.y+N,z:-C.s,yaw:C.face||0,t:0,life:z,...F})}function v(A,C,z,N=0){const F=z==="ink",k=z==="dust",R=z==="star",G=z==="burst",q=k||G;for(let K=0;K<C;K++){const ft=N+(K%3?0:yr)+Bi()*(K%4?.58:1.6),ut=ii()*so,pt=(R?3:G?17:k?6:F?4.5:9)*(.4+.8*ii()),ot=A.x+Bi()*(F?.26:.09),Q=-A.s+Bi()*(F?.16:.06),rt=A.y+(q?.08:1+Bi()*(F?.84:.1)),dt=qe(q||F?ut:ft)*pt,W=k?.4+ii()*1.9:F?Bi()*3+2:G?ii()*7:Re(ft)*pt+1,B=(q||F?Re(ut):Bi()*.51)*pt,O=F?K%4?w_:4596538:k?14461319:z==="pain"?K%3?Ta:ao:z==="evade"?oo:R||G?K%3?Gn:ei:[Gn,ei,Aa,Gn,Ta][K%5],st=(.55+.92*ii())*(F?.067:k?.045:R?.011:.017),S=(.55+.87*ii())*(F?.125:R?.122:k?.13:G?.36:.32),H=(.67+.67*ii())*(F?.72:k?.39:R?.22:G?.53:.35),X=q||F?0:.02+.015*ii();c.push({x:ot+dt*X,y:rt+W*X,z:Q+B*X,vx:dt,vy:W,vz:B,w:st,length:S,c:O,life:H,dark:F,dust:k,spin:Bi()*17,t:0})}c.length>380&&c.splice(0,c.length-380)}function g(A,C,z){const N={...z.p,y:z.p.y+z.course.at(z.p.s).y};if(C?.s!=null&&(C={...C,y:C.y+z.course.at(C.s).y}),A==="swing"){const F=C.skill==="launch",k=!F&&C.combo===2;m("cut",N,F?.32:k?.34:.255,1.13,{lift:F,fin:k,sign:C.combo===1?-1:1,r:F?2.29:k?2.96:2.48,col:C.burst?Gn:Ta}),C.burst&&(m("sun",N,.56,.85),m("wave",N,.62,.07,{r:7.65,col:Gn}),v(N,50,"burst"))}else if(["hit","kill","heavy","starhit","hurt","caught"].includes(A)){const F=A==="kill",k=A==="starhit",R=F||A==="heavy",G=A==="hurt"||A==="caught",q=G?N:C,K=G?-.77:k?1.09:N.act==="launch"?1.33:N.combo===1?-.44:.39;m("flare",q,k?.13:R?.23:.18,1,{angle:K,r:k?.57:R?1.65:1.17,col:G?ao:k?Gn:Aa}),v(q,k?10:R?28:18,G?"pain":k?"star":"slash",K),F&&v(q,26,"ink")}else if(A==="claw"){const F=C.strike===2;for(let k=-1;k<=1;k++)m("cut",C,.28,1.03+(F?0:k*.145),{claw:!0,tooth:k,slam:F,lift:F,sign:C.strike===1?-1:1,r:1.64-.085*k,col:ao,yaw:C.face+yr});if(F){const k={x:C.x+Re(C.face)*1.43,y:0,s:C.s-qe(C.face)*1.43};k.y=z.course.at(k.s).y,m("wave",k,.39,.055,{r:1.52,col:ao}),v(k,22,"dust")}}else if(A==="ground"){const F={x:N.x,y:z.course.at(N.s).y,s:N.s};m("wave",F,.44,.053,{r:1.85,col:14861222}),v(F,29,"dust")}else if(A==="evade"||A==="perfect"){const F=A==="evade",k=F?oo:Gn;m("wave",N,.43,.08,{r:2.21,col:k}),m("flare",N,.31,1.19,{r:1.12,angle:F?.12:1.38,col:k}),v(N,17,F?"evade":"star",F?.26:1.38)}else A==="dash"&&m("dash",N,.34,0,{next:0,dx:0,dy:0,dz:0})}function d(A,C){const{claw:z,lift:N,fin:F,slam:k,r:R,sign:G,col:q,yaw:K}=A,ft=F?62:39,ut=1-If(1-C,3),pt=C*C,ot=N?k?1.38:-.57:z?1.29:F?2.08:1.93,Q=N?k?-.6:1.77:z?-1.28:F?-3.67:-2.04,rt=.57+.43*rs(1,ut*1.43),dt=.03*ut+.97*pt,W=(1-C*C)*(z?.89:1),B=qe(K),O=Re(K);for(let st=0;st<ft;st++){const S=st/(ft-1),H=ot+(Q-ot)*(rt*S+dt*(1-S)),X=If(Re(S*yr),.64)*(.66+.45*S),$=(z?.172:F?.53:.455)*X*(1-.66*C),et=R*(.74+.28*S+.12*ut);let vt,ht,at;N?(vt=k?.11*A.tooth:.29-.56*S,ht=Re(H),at=-qe(H)):(vt=Re(H)*G,ht=(z?.39:F?.11:.365)*vt*G,at=-qe(H));const xt=B*vt+O*at,Ct=-O*vt+B*at,U=N?k?.49:.44:0;f(st,A.x+xt*et,A.y+ht*et,A.z+Ct*et,(xt+B*U)*$,ht*$+(N?0:.16*$),(Ct-O*U)*$)}u(ft,z?6619947:q===Gn?14508304:11798305,.61*W,-.87,.18,!0),u(ft,q,.16*W,-1.36,.52),u(ft,q,.43*W,-.66,.31),u(ft,q,.87*W,-.23,.222),u(ft,z?16749920:ei,.94*W,.025,.186),z||(u(ft,q,.76*W,.365,.42),u(ft,q,.39*W,-.97,-.905),u(ft,ei,.57*W,-.46,-.439))}function p(A,C){const N=.21+A.r*(1-(1-C)**3),F=(1-C)**1.38;for(let k=0;k<67;k++){const R=k/66*so,G=qe(R),q=Re(R),K=(.08+.023*Re(R*11)+.035*qe(R*19))*(1-C*.7);f(k,A.x+G*N,A.y,A.z+q*N,K*G,0,K*q)}u(67,A.col,.25*F,-4,1),u(67,A.col,.83*F,-1,.35),u(67,ei,.76*F,.12,.38)}function M(A,C){const z=1.12+6.51*(1-(1-C)**2.7);for(let N=0;N<3;N++){for(let F=0;F<27;F++){const k=F/26,R=(N+.97*k)*so/3+C*2.28,G=qe(R),q=Re(R),K=A.y+.36*Re(2*R+C*5)+.18*qe(R*3),ft=Re(yr*k)*(.32+.54*k)*(1-C*.65);f(F,A.x+G*z,K,A.z+q*z,ft*G,ft*.28,ft*q)}u(27,Aa,.36*(1-C),-1.6,.31),u(27,Gn,.85*(1-C),-.68,.21),u(27,ei,1-C,0,.19),u(27,Gn,.62*(1-C),.55,.63)}}function x(A,C,z,N,F,k,R,G,q,K=!1,ft=.43){const ut=F+.2*k,pt=R/(Math.hypot(N,ut)||1);f(0,A-N,C-F,z-k,0,0,0),f(1,A,C,z,-ut*pt,N*pt,0),f(2,A+N*ft,C+F*ft,z+k*ft,0,0,0),u(3,G,q,-1,1,K)}function _(A,C){const z=1-C,N=A.r*z,F=A.z+.23;for(let k=0;k<5;k++){const R=(.49-.084*k)*N;for(let G=0;G<17;G++){const q=G*so/16,K=qe(q)*R,ft=Re(q)*R;f(G,A.x,A.y,F,K,ft,0)}u(17,A.col,(.094+.045*k)*z,0,1)}for(let k=0;k<3;k++){const R=A.angle+k*yr/2+(k===2?.59:0),G=N*[.89,.57,.36][k],q=qe(R)*G,K=Re(R)*G;x(A.x,A.y,F,q,K,0,.084*N,A.col,.75*z,!1,1),x(A.x,A.y,F,q,K,0,.038*N,ei,z,!1,1)}}function y(A){const{x:C,y:z,z:N,w:F,dark:k,dust:R,vx:G,vy:q,vz:K,length:ft,c:ut}=A,pt=1-A.t/A.life;let ot,Q,rt;if(k||R)ot=qe(A.spin*A.t)*ft*pt,Q=Re(A.spin*A.t)*ft*pt,rt=0;else{const dt=ft*pt/(Math.hypot(G,q,K)||1);ot=G*dt,Q=q*dt,rt=K*dt,x(C,z,N,ot,Q,rt,F*3*pt,ut,.2*pt)}x(C,z,N,ot,Q,rt,F*pt,ut,R?.44*pt:rs(1,2.2*pt),k||R)}function E(){if(!e)return;const A=[],C=new j;let z=4800;e.updateMatrixWorld(!0),e.traverseVisible(N=>{if(!N.isMesh||N.material?.transparent||z<=0)return;const F=N.geometry.attributes.position?.count||0,k=Lf(1,Math.ceil(F/320));for(let R=0;R<F&&z>0;R+=k,z--){N.getVertexPosition(R,C).applyMatrix4(N.matrixWorld);const G=Math.round((C.y-e.position.y)*30);if(G<0||G>63)continue;const q=A[G]??={x:C.x,end:C.x,z:C.z};q.x=rs(q.x,C.x),q.end=Lf(q.end,C.x)}}),a.push({kind:"echo",life:.205,t:0,rows:A,y:e.position.y})}function D(A,C){const z=1-C*C;for(let N=0;N<18;N++){const F=N*2.4,k=.43+.03*N,R=.12+.18*(1+Re(N*3.4)),G=qe(F)*(.41+N*.024),q=A.x+G*qe(A.yaw)+A.dx*k,K=A.y+.87+Re(F)*.72+A.dy*k,ft=A.z-G*Re(A.yaw)+A.dz*k;x(q,K,ft,A.dx*R,A.dy*R,A.dz*R,(N%3?.013:.032)*z,N%3?oo:ei,.66*z)}}function I(){for(const A of a){const C=A.t/A.life;switch(A.kind){case"cut":d(A,C);break;case"wave":p(A,C);break;case"sun":M(A,C);break;case"flare":_(A,C);break;case"dash":D(A,C);break;case"echo":A.rows.forEach(({x:z,end:N,z:F},k)=>{const R=Re(k*2.71)*C*C*.23,G=A.y+k/30;f(0,z+R,G,F,0,.016,0),f(1,N+R,G,F,0,.016,0),u(2,k%9?oo:ei,(k%3?.38:.61)*(1-C))})}}for(const A of c)y(A)}function b(A,C){for(let N=a.length-1;N>=0;N--){const F=a[N];if(F.t+=A,F.t>=F.life){a.splice(N,1);continue}F.kind==="dash"&&C&&C.p.act==="dash"&&(F.dx=C.p.x-F.x,F.dy=C.p.y+C.course.at(C.p.s).y-F.y,F.dz=-C.p.s-F.z,F.t>=F.next&&(E(),F.next+=.06))}let z=0;for(const N of c){if(N.t+=A,N.t>=N.life)continue;const F=Math.exp(-(N.dark?2.3:4.3)*A);N.x+=N.vx*A,N.y+=N.vy*A,N.z+=N.vz*A,N.vx*=F,N.vz*=F,N.vy=N.vy*F-A*(N.dark?7:10);const k=C.course.at(-N.z).y+.03;N.y<k&&(N.y=k,N.vy*=-.32),c[z++]=N}c.length=z,t||(I(),r.flush(),n.flush())}function w(){a.length=c.length=0,t||(r.flush(),n.flush())}function P(A,C){t&&(l=A,h=C,l.save(),I(),l.restore())}return{event:g,update:b,clear:w,paint:P}}const Sl=2*Math.PI,qi=23,po=[[.07,.14],[.02,.27],[-.18,.46],[-.17,.23],[-.14,.12],[-.2,.06]],Ca=new j,R_=new j;function C_(){const i=[],t=[];function e(s,o,a,c){i.push(...s,...o,...a);const l=new Ot(c);for(let h=0;h<3;h++)t.push(l.r,l.g,l.b)}function n(s,o,a,c=0){return[s*Math.cos(a)-o*Math.sin(a),o*Math.cos(a)+s*Math.sin(a),c]}for(let s=0;s<4;s++){const o=s*Sl/4,a=po.map(([f,u])=>n(f,u,o)),c=n(-.064,.175,o,.038);for(let f=0;f<a.length;f++)e(a[f],a[(f+1)%a.length],c,[12746806,16774077,16762462,6632736,10245412,16764024][f]);e(a[2],a[3],n(-.13,.245,o,.02),16777215);const l=n(.08,.13,o),h=n(-.14,.12,o);e(l,h,[0,0,.05],16772534),e(n(.062,.086,o,.052),n(-.086,.062,o,.052),[0,0,.07],3416362),e(n(.03,.034,o,.076),n(-.034,.03,o,.076),[0,0,.08],16732701)}const r=new ye;return r.setAttribute("position",new Zt(i,3)),r.setAttribute("color",new Zt(t,3)),r}const P_=C_();function D_(){const i=new ye,t=new Ge(new Float32Array(qi*6),3),e=[],n=[];for(let o=0;o<qi;o++){e.push(o/(qi-1),0,o/(qi-1),1);const a=o*2;o>0&&n.push(a-2,a-1,a,a,a-1,a+1)}i.setIndex(n),i.setAttribute("position",t),i.setAttribute("uv",new Zt(e,2));const r=new Fe({transparent:!0,blending:On,depthWrite:!1,side:Ae,forceSinglePass:!0,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 coord;
      void main(){
        float across=abs(coord.y-.5)*2.;
        float edge=1.-smoothstep(.03,1.,across);
        float core=1.-smoothstep(.02,.19,across);
        float filament=1.-smoothstep(.01,.085,abs(across-.66));
        float f=pow(1.-coord.x,1.45);
        gl_FragColor=vec4(vec3(1.,.345,.032)*edge+vec3(1.7,1.35,.79)*core+vec3(1.,.62,.18)*filament,f);
        #include <colorspace_fragment>
      }`}),s=new pe(i,r);return s.frustumCulled=!1,s.renderOrder=4,s}function I_(i,t){const e=new un({vertexColors:!0,side:Ae}),n=[0,1,2].map(()=>{const o=new pe(P_,e),a=D_();return o.visible=a.visible=!1,t||i.add(o,a),{mesh:o,trail:a,track:[],last:null}});function r(o){for(let a=0;a<3;a++){const c=o.stars.find(v=>v.j===a),{mesh:l,trail:h,track:f,last:u}=n[a];if(l.visible=h.visible=!!c,c!==u&&(f.length=0,n[a].last=c),!c)continue;for(l.position.set(c.x,c.y,-c.s),l.rotation.set(-.47+.3*Math.sin(c.a),.25*Math.cos(c.a),o.time*13+a,"YXZ"),l.scale.setScalar(Math.min(1,c.life*8)),(!f.length||o.time-f[0].t>.011)&&f.unshift({p:l.position.clone(),t:o.time});f.length>qi||o.time-f.at(-1).t>.29;)f.pop();const m=h.geometry.attributes.position;for(let v=0;v<qi;v++){const g=f[Math.min(v,f.length-1)].p,d=.135*(1-v/qi)*l.scale.x;for(let p=0;p<2;p++)m.setXYZ(v*2+p,g.x,g.y+d*(2*p-1),g.z)}m.needsUpdate=!0}}function s(o,a){o.save();const c=o.canvas.width/2,l=o.canvas.height/2,h=f=>(Ca.copy(f).project(a),[(1+Ca.x)*c,(1-Ca.y)*l]);for(const{mesh:f,track:u}of n){if(!f.visible)continue;o.globalCompositeOperation="lighter";const[m,v]=h(f.position),g=l*a.projectionMatrix.elements[5]*f.scale.x/Math.max(.1,-R_.copy(f.position).applyMatrix4(a.matrixWorldInverse).z);for(let d=1;d<u.length;d++){const p=1-d/u.length;o.beginPath(),o.moveTo(...h(u[d-1].p)),o.lineTo(...h(u[d].p)),o.lineWidth=g*p*.13,o.strokeStyle="rgba(255,121,20,"+p*.43+")",o.stroke(),o.lineWidth=Math.max(.8,g*p*.031),o.strokeStyle="rgba(255,225,134,"+p+")",o.stroke()}o.globalCompositeOperation="source-over",o.save(),o.translate(m,v),o.scale(g,g*.84),o.rotate(f.rotation.z),o.fillStyle="#ffe8a5",o.strokeStyle="#fcb33e",o.lineWidth=.022;for(let d=0;d<4;d++){o.beginPath(),o.moveTo(0,0);for(const p of po)o.lineTo(...p);o.closePath(),o.fill(),o.stroke(),o.fillStyle="#805a3a",o.beginPath(),o.moveTo(-.06,.16),o.lineTo(...po[2]),o.lineTo(...po[3]),o.fill(),o.fillStyle="#ffe8a5",o.rotate(Sl/4)}o.beginPath(),o.arc(0,0,.096,0,Sl),o.fillStyle="#5b241b",o.fill(),o.stroke(),o.restore()}o.restore()}return{update:r,paint:s}}const L_=new ql(-1,1,1,-1,0,1);class U_ extends ye{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}}const N_=new U_;class F_{constructor(t){this._mesh=new pe(N_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,L_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const O_=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,B_=`
  varying vec2 uv0;
  uniform sampler2D source;
  uniform vec2 stride;
  uniform bool extract;

  vec3 tap(vec2 d) {
    vec3 c = texture2D(source, uv0 + stride*d).rgb;
    if(!extract) return c;
    float hot = max(c.r, max(c.g, c.b));
    return c * smoothstep(.24, .94, hot) * (1. / (1. + .29*hot));
  }
  void main(){
    vec3 light = tap(vec2(-1.,-1.)) + tap(vec2(1.,-1.))
               + tap(vec2(-1., 1.)) + tap(vec2(1., 1.));
    if(!extract) light += tap(vec2(0.))*2.;
    gl_FragColor = vec4(light * (extract ? .25 : 1./6.), 1.);
  }
`,z_=`
  varying vec2 uv0;
  uniform sampler2D frame, zMap, nearGlow, wideGlow;
  uniform vec2 texel, clipPlanes;
  uniform float clock, alarm, strike, crush, speed, pain, blades;
  uniform bool detailed;

  float brightnessOf(vec3 c) { return dot(c, vec3(.25,.65,.10)); }
  float noise(vec2 p) {
    return fract(52.982 * fract(dot(p, vec2(.06711,.005837))));
  }
  float depthAt(vec2 uv) {
    float t = texture2D(zMap, uv).r;
    return clipPlanes.x / (1. - t * clipPlanes.y);
  }
  // Compare both sides of a pixel. Opposing slopes cancel on a smooth road.
  // A foreground object only shadows nearby surfaces, not the skyline.
  float horizon(vec2 uv, float z) {
    float dz = z - depthAt(uv);
    return clamp(dz*11., -1., 1.) * (1. - smoothstep(.16,.64,abs(dz)));
  }
  float pairAO(vec2 d, float z) {
    return max(0., horizon(uv0+d,z) + horizon(uv0-d,z) - .085);
  }
  float contact(){
    float z = depthAt(uv0);
    if(z>29.) return 1.;
    vec2 radius = vec2(texel.x/texel.y,1.) * min(.023,.058/z);
    float d = pairAO(vec2(radius.x,0.),z) + pairAO(vec2(0.,radius.y),z)
            + pairAO(radius*.41,z) + pairAO(radius*vec2(.41,-.41),z);
    return 1.-min(.33, d*.113)*(1.-smoothstep(15.,29.,z));
  }

  // Edge-aware reconstruction avoids the extra multisampled colour and depth
  // buffers that offscreen MSAA would require on mobile.
  vec3 soften(vec3 c){
    vec2 d = texel*.69;
    vec3 l = texture2D(frame, uv0-vec2(d.x,0.)).rgb;
    vec3 r = texture2D(frame, uv0+vec2(d.x,0.)).rgb;
    vec3 b = texture2D(frame, uv0-vec2(0.,d.y)).rgb;
    vec3 t = texture2D(frame, uv0+vec2(0.,d.y)).rgb;
    float y = brightnessOf(c);
    vec2 edge = abs(vec2(brightnessOf(l+r),brightnessOf(t+b)) - 2.*y);
    float contrast = max(edge.x,edge.y);
    vec3 along = edge.x>edge.y ? t+b : l+r;
    return mix(c, (along+l+r+t+b)/6., .38*smoothstep(.024,.24,contrast));
  }
  vec3 film(vec3 c){
    c = max(c,vec3(0.));
    // Split-tone: blue ambient shadows, warmer lamps. Roll off hot values
    // without turning the coloured signs or the moon into white patches.
    float mid = smoothstep(.018,.45,brightnessOf(c));
    c *= mix(vec3(.928,1.005,1.06),vec3(1.065,1.025,.992),mid);
    c *= mix(vec3(.87),vec3(1.11),smoothstep(.009,.23,c));
    vec3 crest = max(c-.69,vec3(0.));
    return min(c,vec3(.69)) + crest/(1.+crest*2.82);
  }
  void main(){
    vec2 ray = uv0 - vec2(.5,.46);
    vec2 radial = ray*vec2(clamp(texel.y/texel.x,.72,1.62),1.);
    float dist = length(radial);
    float rim = smoothstep(.205,.84,dist);
    vec3 c = texture2D(frame,uv0).rgb;
    if(detailed) c = soften(c) * contact();

    // The centre of the frame stays legible during a dash or an impact.
    float drive = max(speed, max(strike*.47,crush));
    if(drive+pain>.002) {
      vec2 delta = ray*rim*(.033*drive + .012*pain);
      vec3 a = texture2D(frame,uv0-delta).rgb;
      vec3 b = texture2D(frame,uv0-2.1*delta).rgb;
      vec3 d = texture2D(frame,uv0-3.2*delta).rgb;
      c = mix(c,(a*3.+b*2.+d)/6., min(.68,(drive+.36*pain)*rim));
      vec2 fringe = ray*(.008*pain + .004*crush + .002*speed)*rim;
      c.r = mix(c.r, texture2D(frame,uv0+fringe).r,.68*pain+.35*crush);
      c.b = mix(c.b, texture2D(frame,uv0-fringe).b,.65*pain+.38*crush);
    }
    vec3 glow = texture2D(nearGlow,uv0).rgb*.39 + texture2D(wideGlow,uv0).rgb*.61;
    c += (.227 + .12*strike + .09*blades)*glow;
    // Short hit pulse. Deepen the shadows and isolate bright contact colours.
    float ink = strike*.27 + crush*.45;
    c *= 1. + ink*(smoothstep(.025,.53,brightnessOf(c))*1.55-.60);
    c = mix(c,vec3(brightnessOf(c)),crush*.36);
    c *= 1.-(.22+.12*alarm+.24*pain+.22*crush)*rim;
    c += rim*rim*(vec3(.13,.001,.002)*pain + vec3(.0008,.014,.025)*blades);

    // Narrow, grouped rays sweep outwards only in peripheral vision.
    if(drive>.002 && rim>.001){
      float arc = atan(radial.y,radial.x);
      float facet = floor(arc * 104.);
      float line = noise(vec2(facet,7.));
      float band = fract(dist*1.45 + line*9. - clock*2.6);
      float accent = smoothstep(.76,.995,line) * band*band;
      vec3 tint = mix(vec3(.31,.76,1.),vec3(1.,.51,.26),strike);
      c += tint * accent * rim * drive * (.29+.22*crush);
    }
    gl_FragColor = vec4(film(c),1.);
    #include <colorspace_fragment>
    // Sub-LSB dithering, fixed in screen space so paused shots stay still.
    gl_FragColor.rgb += (noise(gl_FragCoord.xy)-.5)/255.;
  }
`;function Nf(i,t){return new Fe({uniforms:t,vertexShader:O_,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:ai,toneMapped:!1})}const Ue=i=>({value:i}),ss=i=>Math.max(0,Math.min(1,i||0));function k_(i){const e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float")?Nr:Bn,n=new Vl(1,1,Ei),r=new ci(1,1,{type:e,depthTexture:n}),s=[4,8,16,32].map(()=>new ci(1,1,{type:e,depthBuffer:!1})),o=Nf(B_,{source:Ue(null),stride:Ue(new Ht),extract:Ue(!1)}),a={frame:Ue(r.texture),zMap:Ue(n),nearGlow:Ue(null),wideGlow:Ue(null),texel:Ue(new Ht),clipPlanes:Ue(new Ht),clock:Ue(0),alarm:Ue(0),strike:Ue(0),crush:Ue(0),speed:Ue(0),pain:Ue(0),blades:Ue(0),detailed:Ue(!0)},c=Nf(z_,a),l=new F_(o);let h=!1;function f(u,m,v={}){if(h)return i.render(u,m);const{width:g,height:d}=i.domElement;if(!g||!d)return;const p=(v.quality??1)>.83,M=i.getRenderTarget(),x=i.autoClear;try{const _=r.width!==g||r.height!==d;if(r.setSize(g,d),i.setRenderTarget(r),_){const D=i.getContext();if(D.checkFramebufferStatus(D.FRAMEBUFFER)!==D.FRAMEBUFFER_COMPLETE)return h=!0,i.setRenderTarget(M),i.render(u,m)}i.render(u,m),i.autoClear=!1,l.material=o;let y=r;const E=p?4:2;for(let D=0;D<E;D++){const I=s[D],b=4<<D;I.setSize(Math.max(1,g/b|0),Math.max(1,d/b|0)),o.uniforms.source.value=y.texture,o.uniforms.extract.value=D===0,o.uniforms.stride.value.set(1/y.width,1/y.height),i.setRenderTarget(I),l.render(i),y=I}a.texel.value.set(1/g,1/d),a.clipPlanes.value.set(m.near,1-m.near/m.far),a.detailed.value=p,a.nearGlow.value=s[p?1:0].texture,a.wideGlow.value=y.texture,a.clock.value=v.time||0,a.alarm.value=v.watching?1:ss(v.warning),a.strike.value=ss(v.hit)*(v.calm?.18:1),a.crush.value=v.heavy&&!v.calm?a.strike.value:0,a.speed.value=v.calm?0:ss(v.dash),a.pain.value=ss(v.hurt)*(v.calm?.12:1),a.blades.value=ss(v.wheel),l.material=c,i.setRenderTarget(M),l.render(i)}finally{i.autoClear=x,i.getRenderTarget()!==M&&i.setRenderTarget(M)}}return f.dispose=()=>{h=!0;for(const u of[r,...s,o,c,l])u.dispose()},f}const os=(i,t,e)=>i+(t-i)*(1-Math.exp(-e)),Ff=()=>Math.random()-.5;function Eh(i){const t=new Zc(16773356,2.2),e=new Zc(16724559,2.8);t.position.set(-3,5,3),e.position.set(4,3,-4),i.add(t,e,new Ud(16185087,8685806,1.35))}function wh(i){const t={alpha:!0,antialias:i.id==="portrait",powerPreference:"high-performance"},e=i.getContext("webgl2",t);return e?new P1({canvas:i,context:e,...t}):E_(i)}function Th(i,t,e=1.4){const n=i.domElement,r=n.clientWidth||1,s=n.clientHeight||1,o=Math.min(devicePixelRatio,e,Math.sqrt((i.play?855e3:246e4)/r/s));(n.width!==Math.floor(r*o)||n.height!==Math.floor(s*o))&&(i.setSize(r*o,s*o,!1),t.aspect=r/s,t.updateProjectionMatrix())}const Ce=V1();let as,_r,vr,bl=Math.PI-.37;function V_(i,t=0){vr||(vr=wh(document.querySelector("#portrait")),as=new ih,Eh(as),_r=new Ze(33,1,.05,100),_r.position.set(0,1.03,3.58),_r.lookAt(0,.91,0)),Th(vr,_r,1.7),Ce.root.parent!==as&&as.add(Ce.root),Ce.root.position.set(0,0,0),bl+=t,Ce.root.visible=!0,Ce.root.rotation.y=bl,Ce.update(i,{action:"idle"}),vr.renderPortrait?vr.renderPortrait(_r,Ce.root):vr.render(as,_r)}async function H_(i){i?await Ce.loadVRM(i):Ce.reset(),bl=Math.PI-.37}function G_(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(1,2,13,.92)"),e.addColorStop(.45,"rgba(1,4,14,.66)"),e.addColorStop(1,"rgba(1,3,15,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new Ss(i)}let ls;function W_(){if(ls)return ls.reset(),ls;const i=wh(document.querySelector("#world")),t=new ih,e=new Ze(54,1,.09,250);Eh(t);const n=l_(),r=A_(t,!!i.play,Ce.root);let s,o,a,c=[];function l(P){if(i.play||a===P||P.id&&a?.id===P.id)return;const A=new Set;for(const z of c)z.removeFromParent(),z.traverse(N=>{N.geometry&&A.add(N.geometry),N.isInstancedMesh&&A.add(N);for(const F of[N.material].flat())if(F){A.add(F);for(const k of Object.values(F))k?.isTexture&&A.add(k);for(const k of Object.values(F.uniforms||{}))k.value?.isTexture&&A.add(k.value)}});for(const z of A)z.dispose();o?.dispose();const C=t.children.length;s=Q1(t,P),c=t.children.slice(C),o=i_(t,P),a=P}const h=I_(t,!!i.play),f=i.play?null:k_(i),u=new un({map:G_(),transparent:!0,depthWrite:!1}),m=()=>{const P=new pe(new wi(2.1,1.48),u);return P.rotation.x=-Math.PI/2,t.add(P),P},v=m(),g=new Ot(16777215);t.add(n.root);const d=Array.from({length:8},()=>{const P=f_(),A=m(),C=new pe(new So(.976,1,72),new un({color:16729636,transparent:!0,depthWrite:!1,side:Ae}));C.rotation.x=-Math.PI/2;const z=new pe(new So(.945,1,72),C.material.clone());C.add(z);const N=new yn;for(let F=0;F<3;F++){const k=new pe(new wi(.26,.047),new un({color:16736088}));k.position.x=(F-1)*.31,N.add(k)}return t.add(P.root,C,N),{shade:P,mark:A,danger:C,hpBar:N}}),p=matchMedia("(prefers-reduced-motion: reduce)").matches;let M=-1,x=0,_=0,y=0,E=i.play?1:1.38,D=0,I=0;function b(){t.add(Ce.root),Ce.root.visible=!0,Ce.root.rotation.y=0,r.clear(),e.position.set(0,3.3,5.4),e.fov=54,e.updateProjectionMatrix(),D=I=x=_=y=0,M=-1}function w(P,A){D++>7&&(I+=A,D===50&&(I>1.55?E=Math.max(.63,E*.77):I<.78&&(E=Math.min(1.38,E+.05)),D=0,I=0)),Th(i,e,E);const{p:C,course:z}=P;l(z);const N=z.at(C.s),F=N.y,k=(Ct,U,T,J,V)=>{Ct.position.set(U,J.y+V,-T),Ct.rotation.x=-Math.PI/2+Math.atan(J.slope)},R=["fall","down","rise"].includes(C.act),G=M!==P.motion||R&&!P.hitstop||P.result==="win",q=G?P.hitstop?Math.max(A,.038):A:0;M=P.motion,s?.(A,P.time,C.s,P.warning,{x:C.x,s:C.s,power:P.impact}),o?.update(P),Ce.root.position.set(C.x,C.y+F,-C.s);const K=C.face-Ce.root.rotation.y;Ce.root.rotation.y+=Math.atan2(Math.sin(K),Math.cos(K))*(1-Math.exp(-q*26)),Ce.root.visible=!0,Ce.update(q,{time:P.motion,speed:C.speed,action:C.act,phase:1-Math.max(0,C.left)/C.duration,combo:C.combo,air:C.y>.02,frozen:!G}),k(v,C.x,C.s,N,.065),v.scale.setScalar(1-C.y*.28+(R?.28:0));const ft=p?0:Math.sin(Math.PI*P.catchTime/.86)**2,ut=18-ft*15.4,pt=z.at(C.s+ut),ot=Math.max(pt.y,F+(z.at(C.s+5).y-F)*.74);n.root.position.set(C.x*.68+pt.x*.32+Math.sin(P.time*.53)*(1-ft)*1.6,4.22+ot-1.17*ft,-C.s-ut),n.update(A,P.time,P.warning,P.watching);for(const[Ct,{shade:U,mark:T,danger:J,hpBar:V}]of d.entries()){const Y=P.enemies[Ct];if(U.root.visible=T.visible=!!Y&&Y.dying<1,J.visible=!!Y?.wind&&!Y.spent&&Y.hp>0&&!P.result,V.visible=!1,!Y)continue;const tt=z.at(Y.s);if(U.root.position.set(Y.x+Y.hit*.035*Math.sin(P.motion*90),tt.y+Y.y,-Y.s),U.root.rotation.y=Y.face,U.update(q,P.motion,{speed:Y.speed,attack:Y.wind,hit:Y.hit,air:Y.y>.04,strike:Y.strike,dying:Y.dying}),k(T,Y.x,Y.s,tt,.061),T.scale.setScalar(1-Y.dying),J.visible){const mt=Rh[Y.strike],_t=Y.wind/mt.contact;k(J,Y.x,Y.s,tt,.124),J.scale.setScalar(mt.reach),J.material.color.set([16747046,16726323,16720785][Y.strike]),J.material.opacity=.46+_t*.48;const Pt=J.children[0];Pt.scale.setScalar(.14+.86*_t),Pt.material.color.copy(J.material.color).lerp(g,_t**4),Pt.material.opacity=.86}if(Math.abs(Y.s-C.s)<7&&Y.hp>0&&!P.result){const mt=Y.strike===2?.54*Math.sin(Math.PI*Hi.smoothstep(Y.wind,.205,.665))*Hi.smoothstep(Y.wind,0,.3828):0;V.visible=!0,V.position.set(Y.x,tt.y+Y.y+2.18+mt,-Y.s),V.children.forEach((_t,Pt)=>{_t.visible=Pt<Y.hp,_t.position.x=(Pt-(Y.hp-1)/2)*.31})}}r.update(P.hitstop>0?0:A,P),h.update(P);const Q=e.aspect<.91,rt=P.result==="win",dt=p?0:P.shake,W=C.act==="dash"&&!P.watching?1:0,B=p?0:Hi.smoothstep(P.finishTime,0,rt?1.1:1.65);x=os(x,p?0:R?C.act==="rise"?0:1:0,A*5),_=os(_,p?0:P.impact*P.impactSide*(P.heavy?1:.48),A*21),y=p?e.aspect<.7?.65:0:os(y,e.aspect<.7&&(P.wheel>0||P.watching&&!P.spent&&!P.seen)?1:0,A*6);const O=(Q?0:.42)+x*.86+B*(rt?-1.6:.96),st=5.4+(Q?.7:0)+y*2.22-Math.abs(_)*.19-B*1.35,S=z.at(C.s-st),H=z.at(C.s+4.2),X=(H.y-F)*.56,$=Math.max(-X,S.y-F-1.56+x*.9),et=N.x*.2+Hi.clamp(S.x-N.x,-1.1,1.1)*.55,vt=C.x*.8+et+O,ht=S.width/2-.24,at=z.id===1?vt:Hi.clamp(vt,S.x-ht,S.x+ht);e.position.set((A?os(e.position.x,at,A*11):at)+Ff()*dt+_*.025,F+$+3.3+y*.66+C.y*.44+Ff()*dt-x*1.05-(rt?.87:.24)*B,-C.s+st),e.lookAt(C.x*(.7+y*.3)+N.x*(.3-y*.3)+(H.x-N.x)*.42+_*.2,F+1.2-$*.65+C.y*.32-x*.63,-C.s-4.2+2.85*x+B*.94),e.rotateZ(_*.024+x*.037);const xt=os(e.fov,(Q?63:54)+y*6+(p?0:W*8-P.warning*2-Math.abs(_)*4-P.slow*9),A*10);Math.abs(xt-e.fov)>.01&&(e.fov=xt,e.updateProjectionMatrix()),i.play?i.play(e,P,Ce,n,d,r,h):f(t,e,{time:P.time,warning:P.warning,watching:P.watching,hit:P.impact,heavy:P.heavy,dash:W,hurt:P.flash,wheel:Math.min(1,P.wheel*4),calm:p,quality:E})}return ls={draw:w,reset:b,event:r.event},b(),ls}const ov=Object.freeze(Object.defineProperty({__proto__:null,avatar:H_,prepare:W_,preview:V_},Symbol.toStringTag,{value:"Module"}));export{oh as $,cd as A,Ge as B,Ot as C,Zc as D,pe as E,J_ as F,kl as G,ah as H,ud as I,Z_ as J,_d as K,bs as L,$_ as M,Ts as N,Se as O,ev as P,Ti as Q,ps as R,Ve as S,q_ as T,yn as U,Ht as V,Ze as W,Hi as X,ql as Y,Ol as Z,K_ as _,j_ as a,mo as a0,gl as a1,vo as a2,Ne as a3,Eo as a4,bo as a5,Ro as a6,re as a7,bi as a8,Ao as a9,Ai as aa,fi as ab,Fe as ac,Yf as ad,td as ae,At as af,jt as ag,He as ah,rv as ai,sv as aj,zn as ak,Dr as al,El as am,Ld as an,ov as ao,Y_ as b,nv as c,Pr as d,tv as e,Yt as f,j as g,Fc as h,Q_ as i,iv as j,od as k,yi as l,No as m,ou as n,Ln as o,hn as p,Va as q,Xi as r,gd as s,Ri as t,zl as u,yd as v,Ae as w,un as x,de as y,ye as z};
