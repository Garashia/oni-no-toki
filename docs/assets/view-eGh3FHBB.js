const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-BRTMhCzE.js","./index-B1Hvfu3O.js","./index-Cjl31PvV.css","./three-vrm.module-hD4hh-Wy.js"])))=>i.map(i=>d[i]);
import{_ as Zl,s as vf}from"./index-B1Hvfu3O.js";const xl="180",xf=0,jl=1,Mf=2,Rh=1,yf=2,ei=3,bi=0,ke=1,Ce=2,ai=0,yi=1,Fn=2,$l=3,Kl=4,Sf=5,Vi=100,bf=101,Ef=102,Tf=103,wf=104,Af=200,Rf=201,Cf=202,Pf=203,Ta=204,wa=205,Lf=206,Df=207,If=208,Uf=209,Nf=210,Ff=211,Of=212,Bf=213,zf=214,Aa=0,Ra=1,Ca=2,wr=3,Pa=4,La=5,Da=6,Ia=7,Ch=0,kf=1,Vf=2,Si=0,Hf=1,Gf=2,Wf=3,Xf=4,qf=5,Yf=6,Zf=7,Jl="attached",jf="detached",Ph=300,Ar=301,Rr=302,Ua=303,Na=304,yo=306,fs=1e3,Wi=1001,Fa=1002,hn=1003,$f=1004,Ss=1005,Ln=1006,Do=1007,Mi=1008,On=1009,Lh=1010,Dh=1011,us=1012,Ml=1013,Ei=1014,Dn=1015,Ur=1016,yl=1017,Sl=1018,ds=1020,Ih=35902,Uh=35899,Nh=1021,Fh=1022,vn=1023,ps=1026,ms=1027,bl=1028,El=1029,Oh=1030,Tl=1031,wl=1033,io=33776,ro=33777,so=33778,oo=33779,Oa=35840,Ba=35841,za=35842,ka=35843,Va=36196,Ha=37492,Ga=37496,Wa=37808,Xa=37809,qa=37810,Ya=37811,Za=37812,ja=37813,$a=37814,Ka=37815,Ja=37816,Qa=37817,tl=37818,el=37819,nl=37820,il=37821,rl=36492,sl=36494,ol=36495,al=36283,ll=36284,cl=36285,hl=36286,ho=2300,fl=2301,Io=2302,Ql=2400,tc=2401,ec=2402,Kf=2500,C_=0,P_=1,L_=2,Jf=3200,Qf=3201,Bh=0,tu=1,si="",Ze="srgb",Cr="srgb-linear",fo="linear",ue="srgb",ji=7680,nc=519,eu=512,nu=513,iu=514,zh=515,ru=516,su=517,ou=518,au=519,ul=35044,Pr=35048,ic="300 es",Wn=2e3,uo=2001;class Nr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const r=n[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rc=1234567;const ls=Math.PI/180,Lr=180/Math.PI;function Nn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function Al(i,t){return(i%t+t)%t}function lu(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function cu(i,t,e){return i!==t?(e-i)/(t-i):0}function cs(i,t,e){return(1-e)*i+e*t}function hu(i,t,e,n){return cs(i,t,1-Math.exp(-e*n))}function fu(i,t=1){return t-Math.abs(Al(i,t*2)-t)}function uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function du(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mu(i,t){return i+Math.random()*(t-i)}function gu(i){return i*(.5-Math.random())}function _u(i){i!==void 0&&(rc=i);let t=rc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vu(i){return i*ls}function xu(i){return i*Lr}function Mu(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,t,e,n,r){const s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),f=o((t+n)/2),h=s((t-n)/2),u=o((t-n)/2),d=s((n-t)/2),_=o((n-t)/2);switch(r){case"XYX":i.set(a*f,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*f,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*f,a*l);break;case"XZX":i.set(a*f,c*_,c*d,a*l);break;case"YXY":i.set(c*d,a*f,c*_,a*l);break;case"ZYZ":i.set(c*_,c*d,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ce(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const hs={DEG2RAD:ls,RAD2DEG:Lr,generateUUID:Nn,clamp:Jt,euclideanModulo:Al,mapLinear:lu,inverseLerp:cu,lerp:cs,damp:hu,pingpong:fu,smoothstep:uu,smootherstep:du,randInt:pu,randFloat:mu,randFloatSpread:gu,seededRandom:_u,degToRad:vu,radToDeg:xu,isPowerOfTwo:Mu,ceilPowerOfTwo:yu,floorPowerOfTwo:Su,setQuaternionFromProperEuler:bu,normalize:ce,denormalize:Cn};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],f=n[r+2],h=n[r+3];const u=s[o+0],d=s[o+1],_=s[o+2],g=s[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=_,t[e+3]=g;return}if(h!==g||c!==u||l!==d||f!==_){let m=1-a;const p=c*u+l*d+f*_+h*g,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const A=Math.sqrt(y),M=Math.atan2(A,p*S);m=Math.sin(m*M)/A,a=Math.sin(a*M)/A}const v=a*S;if(c=c*m+u*v,l=l*m+d*v,f=f*m+_*v,h=h*m+g*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+f*f+h*h);c*=A,l*=A,f*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,r,s,o){const a=n[r],c=n[r+1],l=n[r+2],f=n[r+3],h=s[o],u=s[o+1],d=s[o+2],_=s[o+3];return t[e]=a*_+f*h+c*d-l*u,t[e+1]=c*_+f*u+l*h-a*d,t[e+2]=l*_+f*d+a*u-c*h,t[e+3]=f*_-a*h-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),f=a(r/2),h=a(s/2),u=c(n/2),d=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=u*f*h+l*d*_,this._y=l*d*h-u*f*_,this._z=l*f*_+u*d*h,this._w=l*f*h-u*d*_;break;case"YXZ":this._x=u*f*h+l*d*_,this._y=l*d*h-u*f*_,this._z=l*f*_-u*d*h,this._w=l*f*h+u*d*_;break;case"ZXY":this._x=u*f*h-l*d*_,this._y=l*d*h+u*f*_,this._z=l*f*_+u*d*h,this._w=l*f*h-u*d*_;break;case"ZYX":this._x=u*f*h-l*d*_,this._y=l*d*h+u*f*_,this._z=l*f*_-u*d*h,this._w=l*f*h+u*d*_;break;case"YZX":this._x=u*f*h+l*d*_,this._y=l*d*h+u*f*_,this._z=l*f*_-u*d*h,this._w=l*f*h-u*d*_;break;case"XZY":this._x=u*f*h-l*d*_,this._y=l*d*h-u*f*_,this._z=l*f*_+u*d*h,this._w=l*f*h+u*d*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],f=e[6],h=e[10],u=n+a+h;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(f-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+f)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,f=e._w;return this._x=n*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-n*l,this._z=s*f+o*l+n*c-r*a,this._w=o*f-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*r+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),f=Math.atan2(l,a),h=Math.sin((1-e)*f)/l,u=Math.sin(e*f)/l;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=r*h+this._y*u,this._z=s*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class V{constructor(t=0,e=0,n=0){V.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),f=2*(a*e-s*r),h=2*(s*n-o*e);return this.x=e+c*l+o*h-a*f,this.y=n+c*f+a*l-s*h,this.z=r+c*h+s*f-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new V,sc=new wi;class qt{constructor(t,e,n,r,s,o,a,c,l){qt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){const f=this.elements;return f[0]=t,f[1]=r,f[2]=a,f[3]=e,f[4]=s,f[5]=c,f[6]=n,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],f=n[4],h=n[7],u=n[2],d=n[5],_=n[8],g=r[0],m=r[3],p=r[6],S=r[1],y=r[4],v=r[7],A=r[2],M=r[5],E=r[8];return s[0]=o*g+a*S+c*A,s[3]=o*m+a*y+c*M,s[6]=o*p+a*v+c*E,s[1]=l*g+f*S+h*A,s[4]=l*m+f*y+h*M,s[7]=l*p+f*v+h*E,s[2]=u*g+d*S+_*A,s[5]=u*m+d*y+_*M,s[8]=u*p+d*v+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8];return e*o*f-e*a*l-n*s*f+n*a*c+r*s*l-r*o*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=f*o-a*l,u=a*c-f*s,d=l*s-o*c,_=e*h+n*u+r*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(r*l-f*n)*g,t[2]=(a*n-r*o)*g,t[3]=u*g,t[4]=(f*e-r*c)*g,t[5]=(r*s-a*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const No=new qt;function kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Eu(){const i=gs("canvas");return i.style.display="block",i}const oc={};function _s(i){i in oc||(oc[i]=!0,console.warn(i))}function Tu(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const ac=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){const i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ue&&(r.r=li(r.r),r.g=li(r.g),r.b=li(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ue&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===si?fo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return _s("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return _s("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:fo,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:ac,fromXYZ:lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}const re=wu();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let $i;class Au{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{$i===void 0&&($i=gs("canvas")),$i.width=t.width,$i.height=t.height;const r=$i.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=gs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=li(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ru=0;class Rl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Fo(r[o].image)):s.push(Fo(r[o]))}else s=Fo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Au.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cu=0;const Oo=new V;class Ne extends Nr{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=Wi,r=Wi,s=Ln,o=Mi,a=vn,c=On,l=Ne.DEFAULT_ANISOTROPY,f=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Nn(),this.name="",this.source=new Rl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Oo).x}get height(){return this.source.getSize(Oo).y}get depth(){return this.source.getSize(Oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ph)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Wi:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Wi:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=Ph;Ne.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,r=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],f=c[4],h=c[8],u=c[1],d=c[5],_=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(f-u)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,A=(p+1)/2,M=(f+u)/4,E=(h+g)/4,w=(_+m)/4;return y>v&&y>A?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=M/n,s=E/n):v>A?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=M/r,s=w/r):A<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),n=E/s,r=w/s),this.set(n,r,s,e),this}let S=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(m-_)/S,this.y=(h-g)/S,this.z=(u-f)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pu extends Nr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const r={width:t,height:e,depth:n.depth},s=new Ne(r);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const r=Object.assign({},t.textures[e].image);this.textures[e].source=new Rl(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ci extends Pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vh extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lu extends Ne{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ai{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Sn):Sn.fromBufferAttribute(s,o),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(t.matrixWorld),this.union(bs)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Es.subVectors(this.max,Hr),Ki.subVectors(t.a,Hr),Ji.subVectors(t.b,Hr),Qi.subVectors(t.c,Hr),ui.subVectors(Ji,Ki),di.subVectors(Qi,Ji),Li.subVectors(Ki,Qi);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Li.z,Li.y,ui.z,0,-ui.x,di.z,0,-di.x,Li.z,0,-Li.x,-ui.y,ui.x,0,-di.y,di.x,0,-Li.y,Li.x,0];return!Bo(e,Ki,Ji,Qi,Es)||(e=[1,0,0,0,1,0,0,0,1],!Bo(e,Ki,Ji,Qi,Es))?!1:(Ts.crossVectors(ui,di),e=[Ts.x,Ts.y,Ts.z],Bo(e,Ki,Ji,Qi,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const qn=[new V,new V,new V,new V,new V,new V,new V,new V],Sn=new V,bs=new Ai,Ki=new V,Ji=new V,Qi=new V,ui=new V,di=new V,Li=new V,Hr=new V,Es=new V,Ts=new V,Di=new V;function Bo(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Di.fromArray(i,s);const a=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),f=n.dot(Di);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}const Du=new Ai,Gr=new V,zo=new V;class hi{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Du.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Gr.subVectors(t,this.center);const e=Gr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Gr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Gr.copy(t.center).add(zo)),this.expandByPoint(Gr.copy(t.center).sub(zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Yn=new V,ko=new V,ws=new V,pi=new V,Vo=new V,As=new V,Ho=new V;class So{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){ko.copy(t).add(e).multiplyScalar(.5),ws.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(ko);const s=t.distanceTo(e)*.5,o=-this.direction.dot(ws),a=pi.dot(this.direction),c=-pi.dot(ws),l=pi.lengthSq(),f=Math.abs(1-o*o);let h,u,d,_;if(f>0)if(h=o*c-a,u=o*a-c,_=s*f,h>=0)if(u>=-_)if(u<=_){const g=1/f;h*=g,u*=g,d=h*(h+o*u+2*a)+u*(o*h+u+2*c)+l}else u=s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;else u<=-_?(h=Math.max(0,-(-o*s+a)),u=h>0?-s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l):u<=_?(h=0,u=Math.min(Math.max(-s,-c),s),d=u*(u+2*c)+l):(h=Math.max(0,-(o*s+a)),u=h>0?s:Math.min(Math.max(-s,-c),s),d=-h*h+u*(u+2*c)+l);else u=o>0?-s:s,h=Math.max(0,-(o*u+a)),d=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ko).addScaledVector(ws,u),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c;const l=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),f>=0?(s=(t.min.y-u.y)*f,o=(t.max.y-u.y)*f):(s=(t.max.y-u.y)*f,o=(t.min.y-u.y)*f),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,r,s){Vo.subVectors(e,t),As.subVectors(n,t),Ho.crossVectors(Vo,As);let o=this.direction.dot(Ho),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pi.subVectors(this.origin,t);const c=a*this.direction.dot(As.crossVectors(pi,As));if(c<0)return null;const l=a*this.direction.dot(Vo.cross(pi));if(l<0||c+l>o)return null;const f=-a*pi.dot(Ho);return f<0?null:this.at(f/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Yt{constructor(t,e,n,r,s,o,a,c,l,f,h,u,d,_,g,m){Yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,f,h,u,d,_,g,m)}set(t,e,n,r,s,o,a,c,l,f,h,u,d,_,g,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=h,p[14]=u,p[3]=d,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Yt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/tr.setFromMatrixColumn(t,0).length(),s=1/tr.setFromMatrixColumn(t,1).length(),o=1/tr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const u=o*f,d=o*h,_=a*f,g=a*h;e[0]=c*f,e[4]=-c*h,e[8]=l,e[1]=d+_*l,e[5]=u-g*l,e[9]=-a*c,e[2]=g-u*l,e[6]=_+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*f,d=c*h,_=l*f,g=l*h;e[0]=u+g*a,e[4]=_*a-d,e[8]=o*l,e[1]=o*h,e[5]=o*f,e[9]=-a,e[2]=d*a-_,e[6]=g+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*f,d=c*h,_=l*f,g=l*h;e[0]=u-g*a,e[4]=-o*h,e[8]=_+d*a,e[1]=d+_*a,e[5]=o*f,e[9]=g-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*f,d=o*h,_=a*f,g=a*h;e[0]=c*f,e[4]=_*l-d,e[8]=u*l+g,e[1]=c*h,e[5]=g*l+u,e[9]=d*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*f,e[4]=g-u*h,e[8]=_*h+d,e[1]=h,e[5]=o*f,e[9]=-a*f,e[2]=-l*f,e[6]=d*h+_,e[10]=u-g*h}else if(t.order==="XZY"){const u=o*c,d=o*l,_=a*c,g=a*l;e[0]=c*f,e[4]=-h,e[8]=l*f,e[1]=u*h+g,e[5]=o*f,e[9]=d*h-_,e[2]=_*h-d,e[6]=a*f,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Iu,t,Uu)}lookAt(t,e,n){const r=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),mi.crossVectors(n,rn),mi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),mi.crossVectors(n,rn)),mi.normalize(),Rs.crossVectors(rn,mi),r[0]=mi.x,r[4]=Rs.x,r[8]=rn.x,r[1]=mi.y,r[5]=Rs.y,r[9]=rn.y,r[2]=mi.z,r[6]=Rs.z,r[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],f=n[1],h=n[5],u=n[9],d=n[13],_=n[2],g=n[6],m=n[10],p=n[14],S=n[3],y=n[7],v=n[11],A=n[15],M=r[0],E=r[4],w=r[8],x=r[12],b=r[1],I=r[5],C=r[9],D=r[13],z=r[2],F=r[6],O=r[10],P=r[14],N=r[3],L=r[7],H=r[11],k=r[15];return s[0]=o*M+a*b+c*z+l*N,s[4]=o*E+a*I+c*F+l*L,s[8]=o*w+a*C+c*O+l*H,s[12]=o*x+a*D+c*P+l*k,s[1]=f*M+h*b+u*z+d*N,s[5]=f*E+h*I+u*F+d*L,s[9]=f*w+h*C+u*O+d*H,s[13]=f*x+h*D+u*P+d*k,s[2]=_*M+g*b+m*z+p*N,s[6]=_*E+g*I+m*F+p*L,s[10]=_*w+g*C+m*O+p*H,s[14]=_*x+g*D+m*P+p*k,s[3]=S*M+y*b+v*z+A*N,s[7]=S*E+y*I+v*F+A*L,s[11]=S*w+y*C+v*O+A*H,s[15]=S*x+y*D+v*P+A*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],f=t[2],h=t[6],u=t[10],d=t[14],_=t[3],g=t[7],m=t[11],p=t[15];return _*(+s*c*h-r*l*h-s*a*u+n*l*u+r*a*d-n*c*d)+g*(+e*c*d-e*l*u+s*o*u-r*o*d+r*l*f-s*c*f)+m*(+e*l*h-e*a*d-s*o*h+n*o*d+s*a*f-n*l*f)+p*(-r*a*f-e*c*h+e*a*u+r*o*h-n*o*u+n*c*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],f=t[8],h=t[9],u=t[10],d=t[11],_=t[12],g=t[13],m=t[14],p=t[15],S=h*m*l-g*u*l+g*c*d-a*m*d-h*c*p+a*u*p,y=_*u*l-f*m*l-_*c*d+o*m*d+f*c*p-o*u*p,v=f*g*l-_*h*l+_*a*d-o*g*d-f*a*p+o*h*p,A=_*h*c-f*g*c-_*a*u+o*g*u+f*a*m-o*h*m,M=e*S+n*y+r*v+s*A;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/M;return t[0]=S*E,t[1]=(g*u*s-h*m*s-g*r*d+n*m*d+h*r*p-n*u*p)*E,t[2]=(a*m*s-g*c*s+g*r*l-n*m*l-a*r*p+n*c*p)*E,t[3]=(h*c*s-a*u*s-h*r*l+n*u*l+a*r*d-n*c*d)*E,t[4]=y*E,t[5]=(f*m*s-_*u*s+_*r*d-e*m*d-f*r*p+e*u*p)*E,t[6]=(_*c*s-o*m*s-_*r*l+e*m*l+o*r*p-e*c*p)*E,t[7]=(o*u*s-f*c*s+f*r*l-e*u*l-o*r*d+e*c*d)*E,t[8]=v*E,t[9]=(_*h*s-f*g*s-_*n*d+e*g*d+f*n*p-e*h*p)*E,t[10]=(o*g*s-_*a*s+_*n*l-e*g*l-o*n*p+e*a*p)*E,t[11]=(f*a*s-o*h*s-f*n*l+e*h*l+o*n*d-e*a*d)*E,t[12]=A*E,t[13]=(f*g*r-_*h*r+_*n*u-e*g*u-f*n*m+e*h*m)*E,t[14]=(_*a*r-o*g*r-_*n*c+e*g*c+o*n*m-e*a*m)*E,t[15]=(o*h*r-f*a*r+f*n*c-e*h*c-o*n*u+e*a*u)*E,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,f=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+n,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,f=o+o,h=a+a,u=s*l,d=s*f,_=s*h,g=o*f,m=o*h,p=a*h,S=c*l,y=c*f,v=c*h,A=n.x,M=n.y,E=n.z;return r[0]=(1-(g+p))*A,r[1]=(d+v)*A,r[2]=(_-y)*A,r[3]=0,r[4]=(d-v)*M,r[5]=(1-(u+p))*M,r[6]=(m+S)*M,r[7]=0,r[8]=(_+y)*E,r[9]=(m-S)*E,r[10]=(1-(u+g))*E,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=tr.set(r[0],r[1],r[2]).length();const o=tr.set(r[4],r[5],r[6]).length(),a=tr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],bn.copy(this);const l=1/s,f=1/o,h=1/a;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=f,bn.elements[5]*=f,bn.elements[6]*=f,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,e.setFromRotationMatrix(bn),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Wn,c=!1){const l=this.elements,f=2*s/(e-t),h=2*s/(n-r),u=(e+t)/(e-t),d=(n+r)/(n-r);let _,g;if(c)_=s/(o-s),g=o*s/(o-s);else if(a===Wn)_=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===uo)_=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Wn,c=!1){const l=this.elements,f=2/(e-t),h=2/(n-r),u=-(e+t)/(e-t),d=-(n+r)/(n-r);let _,g;if(c)_=1/(o-s),g=o/(o-s);else if(a===Wn)_=-2/(o-s),g=-(o+s)/(o-s);else if(a===uo)_=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=_,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const tr=new V,bn=new Yt,Iu=new V(0,0,0),Uu=new V(1,1,1),mi=new V,Rs=new V,rn=new V,cc=new Yt,hc=new wi;class Bn{constructor(t=0,e=0,n=0,r=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],h=r[2],u=r[6],d=r[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class Hh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nu=0;const fc=new V,er=new wi,Zn=new Yt,Cs=new V,Wr=new V,Fu=new V,Ou=new wi,uc=new V(1,0,0),dc=new V(0,1,0),pc=new V(0,0,1),mc={type:"added"},Bu={type:"removed"},nr={type:"childadded",child:null},Go={type:"childremoved",child:null};class ye extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new V,e=new Bn,n=new wi,r=new V(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Yt},normalMatrix:{value:new qt}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.multiply(er),this}rotateOnWorldAxis(t,e){return er.setFromAxisAngle(t,e),this.quaternion.premultiply(er),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return fc.copy(t).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Wr,Cs,this.up):Zn.lookAt(Cs,Wr,this.up),this.quaternion.setFromRotationMatrix(Zn),r&&(Zn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(Zn),this.quaternion.premultiply(er.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mc),nr.child=t,this.dispatchEvent(nr),nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bu),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mc),nr.child=t,this.dispatchEvent(nr),nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,t,Fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wr,Ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),f=o(t.images),h=o(t.shapes),u=o(t.skeletons),d=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),f.length>0&&(n.images=f),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=r,n;function o(a){const c=[];for(const l in a){const f=a[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}ye.DEFAULT_UP=new V(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new V,jn=new V,Wo=new V,$n=new V,ir=new V,rr=new V,gc=new V,Xo=new V,qo=new V,Yo=new V,Zo=new se,jo=new se,$o=new se;class _n{constructor(t=new V,e=new V,n=new V){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),En.subVectors(t,e),r.cross(En);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){En.subVectors(r,e),jn.subVectors(n,e),Wo.subVectors(t,e);const o=En.dot(En),a=En.dot(jn),c=En.dot(Wo),l=jn.dot(jn),f=jn.dot(Wo),h=o*l-a*a;if(h===0)return s.set(0,0,0),null;const u=1/h,d=(l*c-a*f)*u,_=(o*f-a*c)*u;return s.set(1-d-_,_,d)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return Zo.setScalar(0),jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(Zo,s.x),o.addScaledVector(jo,s.y),o.addScaledVector($o,s.z),o}static isFrontFacing(t,e,n,r){return En.subVectors(n,e),jn.subVectors(t,e),En.cross(jn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),En.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let o,a;ir.subVectors(r,n),rr.subVectors(s,n),Xo.subVectors(t,n);const c=ir.dot(Xo),l=rr.dot(Xo);if(c<=0&&l<=0)return e.copy(n);qo.subVectors(t,r);const f=ir.dot(qo),h=rr.dot(qo);if(f>=0&&h<=f)return e.copy(r);const u=c*h-f*l;if(u<=0&&c>=0&&f<=0)return o=c/(c-f),e.copy(n).addScaledVector(ir,o);Yo.subVectors(t,s);const d=ir.dot(Yo),_=rr.dot(Yo);if(_>=0&&d<=_)return e.copy(s);const g=d*l-c*_;if(g<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(rr,a);const m=f*_-d*h;if(m<=0&&h-f>=0&&d-_>=0)return gc.subVectors(s,r),a=(h-f)/(h-f+(d-_)),e.copy(r).addScaledVector(gc,a);const p=1/(m+g+u);return o=g*p,a=u*p,e.copy(n).addScaledVector(ir,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Vt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=re.workingColorSpace){if(t=Al(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Ko(o,s,t+1/3),this.g=Ko(o,s,t),this.b=Ko(o,s,t-1/3)}return re.colorSpaceToWorking(this,r),this}setStyle(t,e=Ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){const n=Gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return re.workingToColorSpace(Oe.copy(this),t),Math.round(Jt(Oe.r*255,0,255))*65536+Math.round(Jt(Oe.g*255,0,255))*256+Math.round(Jt(Oe.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Oe.copy(this),e);const n=Oe.r,r=Oe.g,s=Oe.b,o=Math.max(n,r,s),a=Math.min(n,r,s);let c,l;const f=(a+o)/2;if(a===o)c=0,l=0;else{const h=o-a;switch(l=f<=.5?h/(o+a):h/(2-o-a),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ze){re.workingToColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,r=Oe.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ps);const n=cs(gi.h,Ps.h,e),r=cs(gi.s,Ps.s,e),s=cs(gi.l,Ps.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Vt;Vt.NAMES=Gh;let zu=0;class Ri extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=yi,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=wa,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==yi&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==wa&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const a in s){const c=s[a];delete c.metadata,o.push(c)}return o}if(e){const s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class fn extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Ch,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new V,Ls=new kt;let ku=0;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ku++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ul,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ls.fromBufferAttribute(this,e),Ls.applyMatrix3(t),this.setXY(e,Ls.x,Ls.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ul&&(t.usage=this.usage),t}}class Cl extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Wh extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class jt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vu=0;const pn=new Yt,Jo=new ye,sr=new V,sn=new Ai,Xr=new Ai,De=new V;class Se extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vu++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kh(t)?Wh:Cl)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new qt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{const n=Math.min(t.length,e.count);for(let r=0;r<n;r++){const s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];sn.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){const a=e[s];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(sn.min,Xr.min),sn.expandByPoint(De),De.addVectors(sn.max,Xr.max),sn.expandByPoint(De)):(sn.expandByPoint(Xr.min),sn.expandByPoint(Xr.max))}sn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)De.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(De));if(e)for(let s=0,o=e.length;s<o;s++){const a=e[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)De.fromBufferAttribute(a,l),c&&(sr.fromBufferAttribute(t,l),De.add(sr)),r=Math.max(r,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let w=0;w<n.count;w++)a[w]=new V,c[w]=new V;const l=new V,f=new V,h=new V,u=new kt,d=new kt,_=new kt,g=new V,m=new V;function p(w,x,b){l.fromBufferAttribute(n,w),f.fromBufferAttribute(n,x),h.fromBufferAttribute(n,b),u.fromBufferAttribute(s,w),d.fromBufferAttribute(s,x),_.fromBufferAttribute(s,b),f.sub(l),h.sub(l),d.sub(u),_.sub(u);const I=1/(d.x*_.y-_.x*d.y);isFinite(I)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(I),a[w].add(g),a[x].add(g),a[b].add(g),c[w].add(m),c[x].add(m),c[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,x=S.length;w<x;++w){const b=S[w],I=b.start,C=b.count;for(let D=I,z=I+C;D<z;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new V,v=new V,A=new V,M=new V;function E(w){A.fromBufferAttribute(r,w),M.copy(A);const x=a[w];y.copy(x),y.sub(A.multiplyScalar(A.dot(x))).normalize(),v.crossVectors(M,x);const I=v.dot(c[w])<0?-1:1;o.setXYZW(w,y.x,y.y,y.z,I)}for(let w=0,x=S.length;w<x;++w){const b=S[w],I=b.start,C=b.count;for(let D=I,z=I+C;D<z;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const r=new V,s=new V,o=new V,a=new V,c=new V,l=new V,f=new V,h=new V;if(t)for(let u=0,d=t.count;u<d;u+=3){const _=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),a.add(f),c.add(f),l.add(f),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)r.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),f.subVectors(o,s),h.subVectors(r,s),f.cross(h),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,f=a.itemSize,h=a.normalized,u=new l.constructor(c.length*f);let d=0,_=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?d=c[g]*a.data.stride+a.offset:d=c[g]*f;for(let p=0;p<f;p++)u[_++]=l[d++]}return new Ve(u,f,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Se,n=this.index.array,r=this.attributes;for(const a in r){const c=r[a],l=t(c,n);e.setAttribute(a,l)}const s=this.morphAttributes;for(const a in s){const c=[],l=s[a];for(let f=0,h=l.length;f<h;f++){const u=l[f],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],f=[];for(let h=0,u=l.length;h<u;h++){const d=l[h];f.push(d.toJSON(t.data))}f.length>0&&(r[c]=f,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const r=t.attributes;for(const l in r){const f=r[l];this.setAttribute(l,f.clone(e))}const s=t.morphAttributes;for(const l in s){const f=[],h=s[l];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[l]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,f=o.length;l<f;l++){const h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const _c=new Yt,Ii=new So,Ds=new hi,vc=new V,Is=new V,Us=new V,Ns=new V,Qo=new V,Fs=new V,xc=new V,Os=new V;class _e extends ye{constructor(t=new Se,e=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){Fs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const f=a[c],h=s[c];f!==0&&(Qo.fromBufferAttribute(h,t),o?Fs.addScaledVector(Qo,f):Fs.addScaledVector(Qo.sub(e),f))}e.add(Fs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(s),Ii.copy(t.ray).recast(t.near),!(Ds.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Ds,vc)===null||Ii.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(_c.copy(s).invert(),Ii.copy(t.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let r;const s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,h=s.attributes.normal,u=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=y;v<A;v+=3){const M=a.getX(v),E=a.getX(v+1),w=a.getX(v+2);r=Bs(this,p,t,n,l,f,h,M,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const S=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=Bs(this,o,t,n,l,f,h,S,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,g=u.length;_<g;_++){const m=u[_],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=S,A=y;v<A;v+=3){const M=v,E=v+1,w=v+2;r=Bs(this,p,t,n,l,f,h,M,E,w),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,e.push(r))}}else{const _=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=_,p=g;m<p;m+=3){const S=m,y=m+1,v=m+2;r=Bs(this,o,t,n,l,f,h,S,y,v),r&&(r.faceIndex=Math.floor(m/3),e.push(r))}}}}function Hu(i,t,e,n,r,s,o,a){let c;if(t.side===ke?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===bi,a),c===null)return null;Os.copy(a),Os.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Os);return l<e.near||l>e.far?null:{distance:l,point:Os.clone(),object:i}}function Bs(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,Is),i.getVertexPosition(c,Us),i.getVertexPosition(l,Ns);const f=Hu(i,t,e,n,Is,Us,Ns,xc);if(f){const h=new V;_n.getBarycoord(xc,Is,Us,Ns,h),r&&(f.uv=_n.getInterpolatedAttribute(r,a,c,l,h,new kt)),s&&(f.uv1=_n.getInterpolatedAttribute(s,a,c,l,h,new kt)),o&&(f.normal=_n.getInterpolatedAttribute(o,a,c,l,h,new V),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new V,materialIndex:0};_n.getNormal(Is,Us,Ns,u.normal),f.face=u,f.barycoord=h}return f}class Ci extends Se{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],l=[],f=[],h=[];let u=0,d=0;_("z","y","x",-1,-1,n,e,t,o,s,0),_("z","y","x",1,-1,n,e,-t,o,s,1),_("x","z","y",1,1,t,n,e,r,o,2),_("x","z","y",1,-1,t,n,-e,r,o,3),_("x","y","z",1,-1,t,e,n,r,s,4),_("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(f,3)),this.setAttribute("uv",new jt(h,2));function _(g,m,p,S,y,v,A,M,E,w,x){const b=v/E,I=A/w,C=v/2,D=A/2,z=M/2,F=E+1,O=w+1;let P=0,N=0;const L=new V;for(let H=0;H<O;H++){const k=H*I-D;for(let j=0;j<F;j++){const it=j*b-C;L[g]=it*S,L[m]=k*y,L[p]=z,l.push(L.x,L.y,L.z),L[g]=0,L[m]=0,L[p]=M>0?1:-1,f.push(L.x,L.y,L.z),h.push(j/E),h.push(1-H/w),P+=1}}for(let H=0;H<w;H++)for(let k=0;k<E;k++){const j=u+k+F*H,it=u+k+F*(H+1),ct=u+(k+1)+F*(H+1),ft=u+(k+1)+F*H;c.push(j,it,ft),c.push(it,ct,ft),N+=6}a.addGroup(d,N,x),d+=N,u+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ci(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Dr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function qe(i){const t={};for(let e=0;e<i.length;e++){const n=Dr(i[e]);for(const r in n)t[r]=n[r]}return t}function Gu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Xh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const Wu={clone:Dr,merge:qe};var Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Dr(t.uniforms),this.uniformsGroups=Gu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class qh extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new V,Mc=new kt,yc=new kt;class je extends qh{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Mc,yc),e.subVectors(yc,Mc)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ls*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,ar=1;class Yu extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new je(or,ar,t,e);r.layers=this.layers,this.add(r);const s=new je(or,ar,t,e);s.layers=this.layers,this.add(s);const o=new je(or,ar,t,e);o.layers=this.layers,this.add(o);const a=new je(or,ar,t,e);a.layers=this.layers,this.add(a);const c=new je(or,ar,t,e);c.layers=this.layers,this.add(c);const l=new je(or,ar,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(const l of e)this.remove(l);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,c,l,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,r),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yh extends Ne{constructor(t=[],e=Ar,n,r,s,o,a,c,l,f){super(t,e,n,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Zu extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Yh(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ci(5,5,5),s=new He({name:"CubemapFromEquirect",uniforms:Dr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:ai});s.uniforms.tEquirect.value=e;const o=new _e(r,s),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Ln),new Yu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}}class In extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ju={type:"move"};class ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const f=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,_=.005;l.inputState.pinching&&u>d+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ju)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new In;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Pl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new Pl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Zh extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class $u{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ul,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const We=new V;class po{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ce(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),n=ce(n,this.array),r=ce(r,this.array),s=ce(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new po(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jh extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let lr;const qr=new V,cr=new V,hr=new V,fr=new kt,Yr=new kt,$h=new Yt,zs=new V,Zr=new V,ks=new V,Sc=new kt,ea=new kt,bc=new kt;class Ku extends ye{constructor(t=new jh){if(super(),this.isSprite=!0,this.type="Sprite",lr===void 0){lr=new Se;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new $u(e,5);lr.setIndex([0,1,2,0,2,3]),lr.setAttribute("position",new po(n,3,0,!1)),lr.setAttribute("uv",new po(n,2,3,!1))}this.geometry=lr,this.material=t,this.center=new kt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),$h.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),hr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-hr.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;Vs(zs.set(-.5,-.5,0),hr,o,cr,r,s),Vs(Zr.set(.5,-.5,0),hr,o,cr,r,s),Vs(ks.set(.5,.5,0),hr,o,cr,r,s),Sc.set(0,0),ea.set(1,0),bc.set(1,1);let a=t.ray.intersectTriangle(zs,Zr,ks,!1,qr);if(a===null&&(Vs(Zr.set(-.5,.5,0),hr,o,cr,r,s),ea.set(0,1),a=t.ray.intersectTriangle(zs,ks,Zr,!1,qr),a===null))return;const c=t.ray.origin.distanceTo(qr);c<t.near||c>t.far||e.push({distance:c,point:qr.clone(),uv:_n.getInterpolation(qr,zs,Zr,ks,Sc,ea,bc,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Vs(i,t,e,n,r,s){fr.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Yr.x=s*fr.x-r*fr.y,Yr.y=r*fr.x+s*fr.y):Yr.copy(fr),i.copy(t),i.x+=Yr.x,i.y+=Yr.y,i.applyMatrix4($h)}const Ec=new V,Tc=new se,wc=new se,Ju=new V,Ac=new Yt,Hs=new V,na=new hi,Rc=new Yt,ia=new So;class Qu extends _e{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jl,this.bindMatrix=new Yt,this.bindMatrixInverse=new Yt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ai),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hs),this.boundingBox.expandByPoint(Hs)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new hi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Hs),this.boundingSphere.expandByPoint(Hs)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(r),t.ray.intersectsSphere(na)!==!1&&(Rc.copy(r).invert(),ia.copy(t.ray).applyMatrix4(Rc),!(this.boundingBox!==null&&ia.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ia)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new se,e=this.geometry.attributes.skinWeight;for(let n=0,r=e.count;n<r;n++){t.fromBufferAttribute(e,n);const s=1/t.manhattanLength();s!==1/0?t.multiplyScalar(s):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===jf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,r=this.geometry;Tc.fromBufferAttribute(r.attributes.skinIndex,t),wc.fromBufferAttribute(r.attributes.skinWeight,t),Ec.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let s=0;s<4;s++){const o=wc.getComponent(s);if(o!==0){const a=Tc.getComponent(s);Ac.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Ju.copy(Ec).applyMatrix4(Ac),o)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Kh extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ll extends Ne{constructor(t=null,e=1,n=1,r,s,o,a,c,l=hn,f=hn,h,u){super(null,o,a,c,l,f,r,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Cc=new Yt,td=new Yt;class Dl{constructor(t=[],e=[]){this.uuid=Nn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Yt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Yt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=t.length;s<o;s++){const a=t[s]?t[s].matrixWorld:td;Cc.multiplyMatrices(a,e[s]),Cc.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Dl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ll(e,t,t,vn,Dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const r=this.bones[e];if(r.name===t)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,r=t.bones.length;n<r;n++){const s=t.bones[n];let o=e[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Kh),this.bones.push(o),this.boneInverses.push(new Yt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let r=0,s=e.length;r<s;r++){const o=e[r];t.bones.push(o.uuid);const a=n[r];t.boneInverses.push(a.toArray())}return t}}class Pc extends Ve{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ur=new Yt,Lc=new Yt,Gs=[],Dc=new Ai,ed=new Yt,jr=new _e,$r=new hi;class nd extends _e{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,ed)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),Dc.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(Dc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ur),$r.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ur),Lc.multiplyMatrices(n,ur),jr.matrixWorld=Lc,jr.raycast(t,Gs);for(let o=0,a=Gs.length;o<a;o++){const c=Gs[o];c.instanceId=s,c.object=this,e.push(c)}Gs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(r*this.count),r,this.count,bl,Dn));const s=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ra=new V,id=new V,rd=new qt;class zi{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=ra.subVectors(n,e).cross(id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ra),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||rd.getNormalMatrix(t),r=this.coplanarPoint(ra).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new hi,sd=new kt(.5,.5),Ws=new V;class Il{constructor(t=new zi,e=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){const r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],h=s[5],u=s[6],d=s[7],_=s[8],g=s[9],m=s[10],p=s[11],S=s[12],y=s[13],v=s[14],A=s[15];if(r[0].setComponents(l-o,d-f,p-_,A-S).normalize(),r[1].setComponents(l+o,d+f,p+_,A+S).normalize(),r[2].setComponents(l+a,d+h,p+g,A+y).normalize(),r[3].setComponents(l-a,d-h,p-g,A-y).normalize(),n)r[4].setComponents(c,u,m,v).normalize(),r[5].setComponents(l-c,d-u,p-m,A-v).normalize();else if(r[4].setComponents(l-c,d-u,p-m,A-v).normalize(),e===Wn)r[5].setComponents(l+c,d+u,p+m,A+v).normalize();else if(e===uo)r[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){Ui.center.set(0,0,0);const e=sd.distanceTo(t.center);return Ui.radius=.7071067811865476+e,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(Ws.x=r.normal.x>0?t.max.x:t.min.x,Ws.y=r.normal.y>0?t.max.y:t.min.y,Ws.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Ws)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ul extends Ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const mo=new V,go=new V,Ic=new Yt,Kr=new So,Xs=new hi,sa=new V,Uc=new V;class Jh extends ye{constructor(t=new Se,e=new Ul){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)mo.fromBufferAttribute(e,r-1),go.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=mo.distanceTo(go);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(r),Xs.radius+=s,t.ray.intersectsSphere(Xs)===!1)return;Ic.copy(r).invert(),Kr.copy(t.ray).applyMatrix4(Ic);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,f=n.index,u=n.attributes.position;if(f!==null){const d=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){const p=f.getX(g),S=f.getX(g+1),y=qs(this,t,Kr,c,p,S,g);y&&e.push(y)}if(this.isLineLoop){const g=f.getX(_-1),m=f.getX(d),p=qs(this,t,Kr,c,g,m,_-1);p&&e.push(p)}}else{const d=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=d,m=_-1;g<m;g+=l){const p=qs(this,t,Kr,c,g,g+1,g);p&&e.push(p)}if(this.isLineLoop){const g=qs(this,t,Kr,c,_-1,d,_-1);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function qs(i,t,e,n,r,s,o){const a=i.geometry.attributes.position;if(mo.fromBufferAttribute(a,r),go.fromBufferAttribute(a,s),e.distanceSqToSegment(mo,go,sa,Uc)>n)return;sa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(sa);if(!(l<t.near||l>t.far))return{distance:l,point:Uc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Nc=new V,Fc=new V;class Nl extends Jh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Nc.fromBufferAttribute(e,r),Fc.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Nc.distanceTo(Fc);t.setAttribute("lineDistance",new jt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class D_ extends Jh{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class od extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oc=new Yt,dl=new So,Ys=new hi,Zs=new V;class ad extends ye{constructor(t=new Se,e=new od){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(r),Ys.radius+=s,t.ray.intersectsSphere(Ys)===!1)return;Oc.copy(r).invert(),dl.copy(t.ray).applyMatrix4(Oc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let _=u,g=d;_<g;_++){const m=l.getX(_);Zs.fromBufferAttribute(h,m),Bc(Zs,m,c,r,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=u,g=d;_<g;_++)Zs.fromBufferAttribute(h,_),Bc(Zs,_,c,r,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Bc(i,t,e,n,r,s,o){const a=dl.distanceSqToPoint(i);if(a<e){const c=new V;dl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class bo extends Ne{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fl extends Ne{constructor(t,e,n=Ei,r,s,o,a=hn,c=hn,l,f=ps,h=1){if(f!==ps&&f!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:h};super(u,r,s,o,a,c,f,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qh extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class _o extends Se{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const f=[],h=[],u=[],d=[];let _=0;const g=[],m=n/2;let p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(u,3)),this.setAttribute("uv",new jt(d,2));function S(){const v=new V,A=new V;let M=0;const E=(e-t)/n;for(let w=0;w<=s;w++){const x=[],b=w/s,I=b*(e-t)+t;for(let C=0;C<=r;C++){const D=C/r,z=D*c+a,F=Math.sin(z),O=Math.cos(z);A.x=I*F,A.y=-b*n+m,A.z=I*O,h.push(A.x,A.y,A.z),v.set(F,E,O).normalize(),u.push(v.x,v.y,v.z),d.push(D,1-b),x.push(_++)}g.push(x)}for(let w=0;w<r;w++)for(let x=0;x<s;x++){const b=g[x][w],I=g[x+1][w],C=g[x+1][w+1],D=g[x][w+1];(t>0||x!==0)&&(f.push(b,I,D),M+=3),(e>0||x!==s-1)&&(f.push(I,C,D),M+=3)}l.addGroup(p,M,0),p+=M}function y(v){const A=_,M=new kt,E=new V;let w=0;const x=v===!0?t:e,b=v===!0?1:-1;for(let C=1;C<=r;C++)h.push(0,m*b,0),u.push(0,b,0),d.push(.5,.5),_++;const I=_;for(let C=0;C<=r;C++){const z=C/r*c+a,F=Math.cos(z),O=Math.sin(z);E.x=x*O,E.y=m*b,E.z=x*F,h.push(E.x,E.y,E.z),u.push(0,b,0),M.x=F*.5+.5,M.y=O*.5*b+.5,d.push(M.x,M.y),_++}for(let C=0;C<r;C++){const D=A+C,z=I+C;v===!0?f.push(z,z+1,D):f.push(z+1,z,D),w+=3}l.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ol extends Se{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],o=[];a(r),l(n),f(),this.setAttribute("position",new jt(s,3)),this.setAttribute("normal",new jt(s.slice(),3)),this.setAttribute("uv",new jt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new V,v=new V,A=new V;for(let M=0;M<e.length;M+=3)d(e[M+0],y),d(e[M+1],v),d(e[M+2],A),c(y,v,A,S)}function c(S,y,v,A){const M=A+1,E=[];for(let w=0;w<=M;w++){E[w]=[];const x=S.clone().lerp(v,w/M),b=y.clone().lerp(v,w/M),I=M-w;for(let C=0;C<=I;C++)C===0&&w===M?E[w][C]=x:E[w][C]=x.clone().lerp(b,C/I)}for(let w=0;w<M;w++)for(let x=0;x<2*(M-w)-1;x++){const b=Math.floor(x/2);x%2===0?(u(E[w][b+1]),u(E[w+1][b]),u(E[w][b])):(u(E[w][b+1]),u(E[w+1][b+1]),u(E[w+1][b]))}}function l(S){const y=new V;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(S),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function f(){const S=new V;for(let y=0;y<s.length;y+=3){S.x=s[y+0],S.y=s[y+1],S.z=s[y+2];const v=m(S)/2/Math.PI+.5,A=p(S)/Math.PI+.5;o.push(v,1-A)}_(),h()}function h(){for(let S=0;S<o.length;S+=6){const y=o[S+0],v=o[S+2],A=o[S+4],M=Math.max(y,v,A),E=Math.min(y,v,A);M>.9&&E<.1&&(y<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),A<.2&&(o[S+4]+=1))}}function u(S){s.push(S.x,S.y,S.z)}function d(S,y){const v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){const S=new V,y=new V,v=new V,A=new V,M=new kt,E=new kt,w=new kt;for(let x=0,b=0;x<s.length;x+=9,b+=6){S.set(s[x+0],s[x+1],s[x+2]),y.set(s[x+3],s[x+4],s[x+5]),v.set(s[x+6],s[x+7],s[x+8]),M.set(o[b+0],o[b+1]),E.set(o[b+2],o[b+3]),w.set(o[b+4],o[b+5]),A.copy(S).add(y).add(v).divideScalar(3);const I=m(A);g(M,b+0,S,I),g(E,b+2,y,I),g(w,b+4,v,I)}}function g(S,y,v,A){A<0&&S.x===1&&(o[y]=S.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.vertices,t.indices,t.radius,t.details)}}class ld{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let r=0;const s=n.length;let o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);const f=n[r],u=n[r+1]-f,d=(o-f)/u;return(r+d)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new kt:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new V,r=[],s=[],o=[],a=new V,c=new Yt;for(let d=0;d<=t;d++){const _=d/t;r[d]=this.getTangentAt(_,new V)}s[0]=new V,o[0]=new V;let l=Number.MAX_VALUE;const f=Math.abs(r[0].x),h=Math.abs(r[0].y),u=Math.abs(r[0].z);f<=l&&(l=f,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Jt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,_))}o[d].crossVectors(r[d],s[d])}if(e===!0){let d=Math.acos(Jt(s[0].dot(s[t]),-1,1));d/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(d=-d);for(let _=1;_<=t;_++)s[_].applyMatrix4(c.makeRotationAxis(r[_],d*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Bl(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,h){let u=(o-s)/l-(a-s)/(l+f)+(a-o)/f,d=(a-o)/f-(c-o)/(f+h)+(c-a)/h;u*=f,d*=f,r(o,a,u,d)},calc:function(s){const o=s*s,a=o*s;return i+t*s+e*o+n*a}}}const js=new V,oa=new Bl,aa=new Bl,la=new Bl;class cd extends ld{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new V){const n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(js.subVectors(r[0],r[1]).add(r[0]),l=js);const h=r[a%s],u=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(js.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=js),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let _=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),oa.initNonuniformCatmullRom(l.x,h.x,u.x,f.x,_,g,m),aa.initNonuniformCatmullRom(l.y,h.y,u.y,f.y,_,g,m),la.initNonuniformCatmullRom(l.z,h.z,u.z,f.z,_,g,m)}else this.curveType==="catmullrom"&&(oa.initCatmullRom(l.x,h.x,u.x,f.x,this.tension),aa.initCatmullRom(l.y,h.y,u.y,f.y,this.tension),la.initCatmullRom(l.z,h.z,u.z,f.z,this.tension));return n.set(oa.calc(c),aa.calc(c),la.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const r=t.points[e];this.points.push(new V().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class zl extends Ol{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new zl(t.radius,t.detail)}}class Ti extends Se{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,f=c+1,h=t/a,u=e/c,d=[],_=[],g=[],m=[];for(let p=0;p<f;p++){const S=p*u-o;for(let y=0;y<l;y++){const v=y*h-s;_.push(v,-S,0),g.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const y=S+l*p,v=S+l*(p+1),A=S+1+l*(p+1),M=S+1+l*p;d.push(y,v,M),d.push(v,A,M)}this.setIndex(d),this.setAttribute("position",new jt(_,3)),this.setAttribute("normal",new jt(g,3)),this.setAttribute("uv",new jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ti(t.width,t.height,t.widthSegments,t.heightSegments)}}class vo extends Se{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const a=[],c=[],l=[],f=[];let h=t;const u=(e-t)/r,d=new V,_=new kt;for(let g=0;g<=r;g++){for(let m=0;m<=n;m++){const p=s+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,f.push(_.x,_.y)}h+=u}for(let g=0;g<r;g++){const m=g*(n+1);for(let p=0;p<n;p++){const S=p+m,y=S,v=S+n+1,A=S+n+2,M=S+1;a.push(y,v,M),a.push(v,A,M)}}this.setIndex(a),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hd extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bh,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class I_ extends hd{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class fd extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ud extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function $s(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function pd(i){function t(r,s){return i[r]-i[s]}const e=i.length,n=new Array(e);for(let r=0;r!==e;++r)n[r]=r;return n.sort(t),n}function zc(i,t,e){const n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){const a=e[s]*t;for(let c=0;c!==t;++c)r[o++]=i[a+c]}return r}function tf(i,t,e,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(t.push(s.time),e.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(t.push(s.time),o.toArray(e,e.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(t.push(s.time),e.push(o)),s=i[r++];while(s!==void 0)}class Eo{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){const a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class md extends Eo{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ql,endingEnd:Ql}}intervalChanged_(t,e,n){const r=this.parameterPositions;let s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case tc:s=t,a=2*e-n;break;case ec:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case tc:o=t,c=2*n-e;break;case ec:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}const l=(n-e)*.5,f=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,_=(n-e)/(r-e),g=_*_,m=g*_,p=-u*m+2*u*g-u*_,S=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*_+1,y=(-1-d)*m+(1.5+d)*g+.5*_,v=d*m-d*g;for(let A=0;A!==a;++A)s[A]=p*o[f+A]+S*o[l+A]+y*o[c+A]+v*o[h+A];return s}}class gd extends Eo{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,f=(n-e)/(r-e),h=1-f;for(let u=0;u!==a;++u)s[u]=o[l+u]*h+o[c+u]*f;return s}}class _d extends Eo{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}}class zn{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};const r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _d(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new gd(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new md(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ho:e=this.InterpolantFactoryMethodDiscrete;break;case fl:e=this.InterpolantFactoryMethodLinear;break;case Io:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ho;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return Io}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){const n=this.times,r=n.length;let s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);const a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&dd(r))for(let a=0,c=r.length;a!==c;++a){const l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Io,s=t.length-1;let o=1;for(let a=1;a<s;++a){let c=!1;const l=t[a],f=t[a+1];if(l!==f&&(a!==1||l!==t[0]))if(r)c=!0;else{const h=a*n,u=h-n,d=h+n;for(let _=0;_!==n;++_){const g=e[h+_];if(g!==e[u+_]||g!==e[d+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const h=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=fl;class Fr extends zn{constructor(t,e,n){super(t,e,n)}}Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=ho;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class ef extends zn{constructor(t,e,n,r){super(t,e,n,r)}}ef.prototype.ValueTypeName="color";class xo extends zn{constructor(t,e,n,r){super(t,e,n,r)}}xo.prototype.ValueTypeName="number";class vd extends Eo{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){const s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e);let l=t*a;for(let f=l+a;l!==f;l+=4)wi.slerpFlat(s,0,o,l-a,o,l,c);return s}}class To extends zn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new vd(this.times,this.values,this.getValueSize(),t)}}To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;class Or extends zn{constructor(t,e,n){super(t,e,n)}}Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=ho;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;class Mo extends zn{constructor(t,e,n,r){super(t,e,n,r)}}Mo.prototype.ValueTypeName="vector";class U_{constructor(t="",e=-1,n=[],r=Kf){this.name=t,this.tracks=n,this.duration=e,this.blendMode=r,this.uuid=Nn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,r=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(Md(n[o]).scale(r));const s=new this(t.name,t.duration,e,t.blendMode);return s.uuid=t.uuid,s.userData=JSON.parse(t.userData||"{}"),s}static toJSON(t){const e=[],n=t.tracks,r={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let s=0,o=n.length;s!==o;++s)e.push(zn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(t,e,n,r){const s=e.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);const f=pd(c);c=zc(c,1,f),l=zc(l,1,f),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new xo(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const r=t;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===e)return n[r];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],f=l.name.match(s);if(f&&f.length>1){const h=f[1];let u=r[h];u||(r[h]=u=[]),u.push(l)}}const o=[];for(const a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],e,n));return o}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,d,_,g){if(d.length!==0){const m=[],p=[];tf(d,m,p,_),m.length!==0&&g.push(new h(u,m,p))}},r=[],s=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const d={};let _;for(_=0;_<u.length;_++)if(u[_].morphTargets)for(let g=0;g<u[_].morphTargets.length;g++)d[u[_].morphTargets[g]]=-1;for(const g in d){const m=[],p=[];for(let S=0;S!==u[_].morphTargets.length;++S){const y=u[_];m.push(y.time),p.push(y.morphTarget===g?1:0)}r.push(new xo(".morphTargetInfluence["+g+"]",m,p))}c=d.length*o}else{const d=".bones["+e[h].name+"]";n(Mo,d+".position",u,"pos",r),n(To,d+".quaternion",u,"rot",r),n(Mo,d+".scale",u,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,r=t.length;n!==r;++n){const s=this.tracks[n];e=Math.max(e,s.times[s.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());const e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}}function xd(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return xo;case"vector":case"vector2":case"vector3":case"vector4":return Mo;case"color":return ef;case"quaternion":return To;case"bool":case"boolean":return Fr;case"string":return Or}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Md(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=xd(i.type);if(i.times===void 0){const e=[],n=[];tf(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const oi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class nf{constructor(t,e,n){const r=this;let s=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,h){return l.push(f,h),this},this.removeHandler=function(f){const h=l.indexOf(f);return h!==-1&&l.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=l.length;h<u;h+=2){const d=l[h],_=l[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return _}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const yd=new nf;class xs{constructor(t){this.manager=t!==void 0?t:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}xs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Kn={};class Sd extends Error{constructor(t,e){super(t),this.response=e}}class N_ extends xs{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=oi.get(`file:${t}`);if(s!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(s),this.manager.itemEnd(t)},0),s;if(Kn[t]!==void 0){Kn[t].push({onLoad:e,onProgress:n,onError:r});return}Kn[t]=[],Kn[t].push({onLoad:e,onProgress:n,onError:r});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const f=Kn[t],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,_=d!==0;let g=0;const m=new ReadableStream({start(p){S();function S(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{g+=v.byteLength;const A=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:d});for(let M=0,E=f.length;M<E;M++){const w=f[M];w.onProgress&&w.onProgress(A)}p.enqueue(v),S()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Sd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,a));case"json":return l.json();default:if(a==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(_=>d.decode(_))}}}).then(l=>{oi.add(`file:${t}`,l);const f=Kn[t];delete Kn[t];for(let h=0,u=f.length;h<u;h++){const d=f[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const f=Kn[t];if(f===void 0)throw this.manager.itemError(t),l;delete Kn[t];for(let h=0,u=f.length;h<u;h++){const d=f[h];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const dr=new WeakMap;class bd extends xs{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=oi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let h=dr.get(o);h===void 0&&(h=[],dr.set(o,h)),h.push({onLoad:e,onError:r})}return o}const a=gs("img");function c(){f(),e&&e(this);const h=dr.get(this)||[];for(let u=0;u<h.length;u++){const d=h[u];d.onLoad&&d.onLoad(this)}dr.delete(this),s.manager.itemEnd(t)}function l(h){f(),r&&r(h),oi.remove(`image:${t}`);const u=dr.get(this)||[];for(let d=0;d<u.length;d++){const _=u[d];_.onError&&_.onError(h)}dr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function f(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),oi.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}}class F_ extends xs{constructor(t){super(t)}load(t,e,n,r){const s=new Ne,o=new bd(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}}class wo extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ed extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ca=new Yt,kc=new V,Vc=new V;class kl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;kc.setFromMatrixPosition(t.matrixWorld),e.position.copy(kc),Vc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vc),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Td extends kl{constructor(){super(new je(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){const e=this.camera,n=Lr*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(n!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class O_ extends wo{constructor(t,e,n=0,r=Math.PI/3,s=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Td}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Hc=new Yt,Jr=new V,ha=new V;class wd extends kl{constructor(){super(new je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Jr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Jr),ha.copy(n.position),ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ha),n.updateMatrixWorld(),r.makeTranslation(-Jr.x,-Jr.y,-Jr.z),Hc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc,n.coordinateSystem,n.reversedDepth)}}class B_ extends wo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Vl extends qh{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Ad extends kl{constructor(){super(new Vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gc extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new Ad}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class z_{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}const fa=new WeakMap;class k_ extends xs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,r){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,o=oi.get(`image-bitmap:${t}`);if(o!==void 0){if(s.manager.itemStart(t),o.then){o.then(l=>{if(fa.has(o)===!0)r&&r(fa.get(o)),s.manager.itemError(t),s.manager.itemEnd(t);else return e&&e(l),s.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return oi.add(`image-bitmap:${t}`,l),e&&e(l),s.manager.itemEnd(t),l}).catch(function(l){r&&r(l),fa.set(c,l),oi.remove(`image-bitmap:${t}`),s.manager.itemError(t),s.manager.itemEnd(t)});oi.add(`image-bitmap:${t}`,c),s.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class Rd extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Hl="\\[\\]\\.:\\/",Cd=new RegExp("["+Hl+"]","g"),Gl="[^"+Hl+"]",Pd="[^"+Hl.replace("\\.","")+"]",Ld=/((?:WC+[\/:])*)/.source.replace("WC",Gl),Dd=/(WCOD+)?/.source.replace("WCOD",Pd),Id=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gl),Ud=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gl),Nd=new RegExp("^"+Ld+Dd+Id+Ud+"$"),Fd=["material","materials","bones","map"];class Od{constructor(t,e,n){const r=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class de{constructor(t,e,n){this.path=e,this.parsedPath=n||de.parseTrackName(e),this.node=de.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new de.Composite(t,e,n):new de(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Cd,"")}static parseTrackName(t){const e=Nd.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const s=n.nodeName.substring(r+1);Fd.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(s){for(let o=0;o<s.length;o++){const a=s[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,r=e.propertyName;let s=e.propertyIndex;if(t||(t=de.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[r];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}de.Composite=Od;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class V_{constructor(t,e,n,r,s,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=r,this.count=s,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}class H_ extends Nl{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Se;r.setAttribute("position",new jt(e,3)),r.setAttribute("color",new jt(n,3));const s=new Ul({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(t,e,n){const r=new Vt,s=this.geometry.attributes.color.array;return r.set(t),r.toArray(s,0),r.toArray(s,3),r.set(e),r.toArray(s,6),r.toArray(s,9),r.set(n),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}function Wc(i,t,e,n){const r=Bd(n);switch(e){case Nh:return i*t;case bl:return i*t/r.components*r.byteLength;case El:return i*t/r.components*r.byteLength;case Oh:return i*t*2/r.components*r.byteLength;case Tl:return i*t*2/r.components*r.byteLength;case Fh:return i*t*3/r.components*r.byteLength;case vn:return i*t*4/r.components*r.byteLength;case wl:return i*t*4/r.components*r.byteLength;case io:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case so:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:case ka:return Math.max(i,16)*Math.max(t,8)/4;case Oa:case za:return Math.max(i,8)*Math.max(t,8)/2;case Va:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ja:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $a:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ka:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case el:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rl:case sl:case ol:return Math.ceil(i/4)*Math.ceil(t/4)*16;case al:case ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cl:case hl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Bd(i){switch(i){case On:case Lh:return{byteLength:1,components:1};case us:case Dh:case Ur:return{byteLength:2,components:1};case yl:case Sl:return{byteLength:2,components:4};case Ei:case Ml:case Dn:return{byteLength:4,components:1};case Ih:case Uh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);function rf(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function zd(i){const t=new WeakMap;function e(a,c){const l=a.array,f=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,f),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const f=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,f);else{h.sort((d,_)=>d.start-_.start);let u=0;for(let d=1;d<h.length;d++){const _=h[u],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,h[u]=g)}h.length=u+1;for(let d=0,_=h.length;d<_;d++){const g=h[d];i.bufferSubData(l,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zd=`#ifdef USE_BATCHING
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
#endif`,jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$d=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",_p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jp=`#if defined( USE_POINTS_UV )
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
#endif`,$p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,nm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,um=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xm=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define MATCAP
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
}`,r0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,a0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,u0=`#define TOON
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
}`,d0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:kd,alphahash_pars_fragment:Vd,alphamap_fragment:Hd,alphamap_pars_fragment:Gd,alphatest_fragment:Wd,alphatest_pars_fragment:Xd,aomap_fragment:qd,aomap_pars_fragment:Yd,batching_pars_vertex:Zd,batching_vertex:jd,begin_vertex:$d,beginnormal_vertex:Kd,bsdfs:Jd,iridescence_fragment:Qd,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:np,clipping_planes_pars_vertex:ip,clipping_planes_vertex:rp,color_fragment:sp,color_pars_fragment:op,color_pars_vertex:ap,color_vertex:lp,common:cp,cube_uv_reflection_fragment:hp,defaultnormal_vertex:fp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:mp,colorspace_fragment:gp,colorspace_pars_fragment:_p,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:Mp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Dp,envmap_vertex:Sp,fog_vertex:bp,fog_pars_vertex:Ep,fog_fragment:Tp,fog_pars_fragment:wp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Rp,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Up,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:zp,lights_fragment_maps:kp,lights_fragment_end:Vp,logdepthbuf_fragment:Hp,logdepthbuf_pars_fragment:Gp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:Xp,map_fragment:qp,map_pars_fragment:Yp,map_particle_fragment:Zp,map_particle_pars_fragment:jp,metalnessmap_fragment:$p,metalnessmap_pars_fragment:Kp,morphinstance_vertex:Jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:nm,normal_fragment_begin:im,normal_fragment_maps:rm,normal_pars_fragment:sm,normal_pars_vertex:om,normal_vertex:am,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:um,opaque_fragment:dm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:_m,dithering_pars_fragment:vm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:Mm,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:Em,skinbase_vertex:Tm,skinning_pars_vertex:wm,skinning_vertex:Am,skinnormal_vertex:Rm,specularmap_fragment:Cm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Im,transmission_pars_fragment:Um,uv_pars_fragment:Nm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:zm,background_frag:km,backgroundCube_vert:Vm,backgroundCube_frag:Hm,cube_vert:Gm,cube_frag:Wm,depth_vert:Xm,depth_frag:qm,distanceRGBA_vert:Ym,distanceRGBA_frag:Zm,equirect_vert:jm,equirect_frag:$m,linedashed_vert:Km,linedashed_frag:Jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:n0,meshmatcap_vert:i0,meshmatcap_frag:r0,meshnormal_vert:s0,meshnormal_frag:o0,meshphong_vert:a0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:f0,meshtoon_frag:u0,points_vert:d0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:_0,sprite_frag:v0},yt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},Gn={basic:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:qe([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:qe([yt.lights,yt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Gn.physical={uniforms:qe([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ks={r:0,b:0,g:0},Ni=new Bn,x0=new Yt;function M0(i,t,e,n,r,s,o){const a=new Vt(0);let c=s===!0?0:1,l,f,h=null,u=0,d=null;function _(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function g(y){let v=!1;const A=_(y);A===null?p(a,c):A&&A.isColor&&(p(A,1),v=!0);const M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const A=_(v);A&&(A.isCubeTexture||A.mapping===yo)?(f===void 0&&(f=new _e(new Ci(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Dr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Ni.copy(v.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),f.material.uniforms.envMap.value=A,f.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(Ni)),f.material.toneMapped=re.getTransfer(A.colorSpace)!==ue,(h!==A||u!==A.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new _e(new Ti(2,2),new He({name:"BackgroundMaterial",uniforms:Dr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(A.colorSpace)!==ue,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ks,Xh(i)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,v,o)}function S(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:g,addToRenderList:m,dispose:S}}function y0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=u(null);let s=r,o=!1;function a(b,I,C,D,z){let F=!1;const O=h(D,C,I);s!==O&&(s=O,l(s.object)),F=d(b,D,C,z),F&&_(b,D,C,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,v(b,I,C,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function h(b,I,C){const D=C.wireframe===!0;let z=n[b.id];z===void 0&&(z={},n[b.id]=z);let F=z[I.id];F===void 0&&(F={},z[I.id]=F);let O=F[D];return O===void 0&&(O=u(c()),F[D]=O),O}function u(b){const I=[],C=[],D=[];for(let z=0;z<e;z++)I[z]=0,C[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:D,object:b,attributes:{},index:null}}function d(b,I,C,D){const z=s.attributes,F=I.attributes;let O=0;const P=C.getAttributes();for(const N in P)if(P[N].location>=0){const H=z[N];let k=F[N];if(k===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(k=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(k=b.instanceColor)),H===void 0||H.attribute!==k||k&&H.data!==k.data)return!0;O++}return s.attributesNum!==O||s.index!==D}function _(b,I,C,D){const z={},F=I.attributes;let O=0;const P=C.getAttributes();for(const N in P)if(P[N].location>=0){let H=F[N];H===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(H=b.instanceColor));const k={};k.attribute=H,H&&H.data&&(k.data=H.data),z[N]=k,O++}s.attributes=z,s.attributesNum=O,s.index=D}function g(){const b=s.newAttributes;for(let I=0,C=b.length;I<C;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){const C=s.newAttributes,D=s.enabledAttributes,z=s.attributeDivisors;C[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),z[b]!==I&&(i.vertexAttribDivisor(b,I),z[b]=I)}function S(){const b=s.newAttributes,I=s.enabledAttributes;for(let C=0,D=I.length;C<D;C++)I[C]!==b[C]&&(i.disableVertexAttribArray(C),I[C]=0)}function y(b,I,C,D,z,F,O){O===!0?i.vertexAttribIPointer(b,I,C,z,F):i.vertexAttribPointer(b,I,C,D,z,F)}function v(b,I,C,D){g();const z=D.attributes,F=C.getAttributes(),O=I.defaultAttributeValues;for(const P in F){const N=F[P];if(N.location>=0){let L=z[P];if(L===void 0&&(P==="instanceMatrix"&&b.instanceMatrix&&(L=b.instanceMatrix),P==="instanceColor"&&b.instanceColor&&(L=b.instanceColor)),L!==void 0){const H=L.normalized,k=L.itemSize,j=t.get(L);if(j===void 0)continue;const it=j.buffer,ct=j.type,ft=j.bytesPerElement,X=ct===i.INT||ct===i.UNSIGNED_INT||L.gpuType===Ml;if(L.isInterleavedBufferAttribute){const W=L.data,J=W.stride,at=L.offset;if(W.isInstancedInterleavedBuffer){for(let lt=0;lt<N.locationSize;lt++)p(N.location+lt,W.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let lt=0;lt<N.locationSize;lt++)m(N.location+lt);i.bindBuffer(i.ARRAY_BUFFER,it);for(let lt=0;lt<N.locationSize;lt++)y(N.location+lt,k/N.locationSize,ct,H,J*ft,(at+k/N.locationSize*lt)*ft,X)}else{if(L.isInstancedBufferAttribute){for(let W=0;W<N.locationSize;W++)p(N.location+W,L.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=L.meshPerAttribute*L.count)}else for(let W=0;W<N.locationSize;W++)m(N.location+W);i.bindBuffer(i.ARRAY_BUFFER,it);for(let W=0;W<N.locationSize;W++)y(N.location+W,k/N.locationSize,ct,H,k*ft,k/N.locationSize*W*ft,X)}}else if(O!==void 0){const H=O[P];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(N.location,H);break;case 3:i.vertexAttrib3fv(N.location,H);break;case 4:i.vertexAttrib4fv(N.location,H);break;default:i.vertexAttrib1fv(N.location,H)}}}}S()}function A(){w();for(const b in n){const I=n[b];for(const C in I){const D=I[C];for(const z in D)f(D[z].object),delete D[z];delete I[C]}delete n[b]}}function M(b){if(n[b.id]===void 0)return;const I=n[b.id];for(const C in I){const D=I[C];for(const z in D)f(D[z].object),delete D[z];delete I[C]}delete n[b.id]}function E(b){for(const I in n){const C=n[I];if(C[b.id]===void 0)continue;const D=C[b.id];for(const z in D)f(D[z].object),delete D[z];delete C[b.id]}}function w(){x(),o=!0,s!==r&&(s=r,l(s.object))}function x(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:w,resetDefaultState:x,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:S}}function S0(i,t,e){let n;function r(l){n=l}function s(l,f){i.drawArrays(n,l,f),e.update(f,n,1)}function o(l,f,h){h!==0&&(i.drawArraysInstanced(n,l,f,h),e.update(f,n,h))}function a(l,f,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,f,0,h);let d=0;for(let _=0;_<h;_++)d+=f[_];e.update(d,n,1)}function c(l,f,h,u){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let _=0;_<l.length;_++)o(l[_],f[_],u[_]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,f,0,u,0,h);let _=0;for(let g=0;g<h;g++)_+=f[g]*u[g];e.update(_,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function b0(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==vn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const w=E===Ur&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==On&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Dn&&!w)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);const h=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=_>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:M}}function E0(i){const t=this;let e=null,n=0,r=!1,s=!1;const o=new zi,a=new qt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const d=h.length!==0||u||n!==0||r;return r=u,n=h.length,d},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!r||_===null||_.length===0||s&&!m)s?f(null):l();else{const S=s?0:n,y=S*4;let v=p.clippingState||null;c.value=v,v=f(_,u,y,d);for(let A=0;A!==y;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(h,u,d,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const p=d+g*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=d;y!==g;++y,v+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function T0(i){let t=new WeakMap;function e(o,a){return a===Ua?o.mapping=Ar:a===Na&&(o.mapping=Rr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ua||a===Na)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Zu(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",r),e(l.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const xr=4,Xc=[.125,.215,.35,.446,.526,.582],Hi=20,ua=new Vl,qc=new Vt;let da=null,pa=0,ma=0,ga=!1;const ki=(1+Math.sqrt(5))/2,pr=1/ki,Yc=[new V(-ki,pr,0),new V(ki,pr,0),new V(-pr,0,ki),new V(pr,0,ki),new V(0,ki,-pr),new V(0,ki,pr),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],w0=new V;class Zc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){const{size:o=256,position:a=w0}=s;da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,r,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,pa,ma),this._renderer.xr.enabled=ga,t.scissorTest=!1,Js(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ar||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),pa=this._renderer.getActiveCubeFace(),ma=this._renderer.getActiveMipmapLevel(),ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Ur,format:vn,colorSpace:Cr,depthBuffer:!1},r=jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=A0(s)),this._blurMaterial=R0(s,t,e)}return r}_compileMaterial(t){const e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,r,s){const c=new je(90,1,e,n),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(qc),h.toneMapping=Si,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const g=new fn({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),m=new _e(new Ci,g);let p=!1;const S=t.background;S?S.isColor&&(g.color.copy(S),t.background=null,p=!0):(g.color.copy(qc),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[y]));const A=this._cubeSize;Js(r,v*A,y>2?A:0,A,A),h.setRenderTarget(r),p&&h.render(m,c),h.render(t,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===Ar||t.mapping===Rr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$c());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;Js(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yc[(r-s-1)%Yc.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,h=new _e(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[n]-1,_=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Hi-1),g=s/_,m=isFinite(s)?1+Math.floor(f*g):Hi;m>Hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Hi}`);const p=[];let S=0;for(let E=0;E<Hi;++E){const w=E/g,x=Math.exp(-w*w/2);p.push(x),E===0?S+=x:E<m&&(S+=2*x)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=_,u.mipInt.value=y-n;const v=this._sizeLods[r],A=3*v*(r>y-xr?r-y+xr:0),M=4*(this._cubeSize-v);Js(e,A,M,3*v,2*v),c.setRenderTarget(e),c.render(h,ua)}}function A0(i){const t=[],e=[],n=[];let r=i;const s=i-xr+1+Xc.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);e.push(a);let c=1/a;o>i-xr?c=Xc[o-i+xr-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),f=-l,h=1+l,u=[f,f,h,f,h,h,f,f,h,h,f,h],d=6,_=6,g=3,m=2,p=1,S=new Float32Array(g*_*d),y=new Float32Array(m*_*d),v=new Float32Array(p*_*d);for(let M=0;M<d;M++){const E=M%3*2/3-1,w=M>2?0:-1,x=[E,w,0,E+2/3,w,0,E+2/3,w+1,0,E,w,0,E+2/3,w+1,0,E,w+1,0];S.set(x,g*_*M),y.set(u,m*_*M);const b=[M,M,M,M,M,M];v.set(b,p*_*M)}const A=new Se;A.setAttribute("position",new Ve(S,g)),A.setAttribute("uv",new Ve(y,m)),A.setAttribute("faceIndex",new Ve(v,p)),t.push(A),r>xr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jc(i,t,e){const n=new ci(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Js(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function R0(i,t,e){const n=new Float32Array(Hi),r=new V(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function $c(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Kc(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function C0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ua||c===Na,f=c===Ar||c===Rr;if(l||f){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Zc(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return l&&d&&d.height>0||f&&d&&r(d)?(e===null&&(e=new Zc(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let c=0;const l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){const c=a.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function P0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const r=e(n);return r===null&&_s("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function L0(i,t,e,n){const r={},s=new WeakMap;function o(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",o),delete r[u.id];const d=s.get(u);d&&(t.remove(d),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return r[u.id]===!0||(u.addEventListener("dispose",o),r[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(h){const u=[],d=h.index,_=h.attributes.position;let g=0;if(d!==null){const S=d.array;g=d.version;for(let y=0,v=S.length;y<v;y+=3){const A=S[y+0],M=S[y+1],E=S[y+2];u.push(A,M,M,E,E,A)}}else if(_!==void 0){const S=_.array;g=_.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const A=y+0,M=y+1,E=y+2;u.push(A,M,M,E,E,A)}}else return;const m=new(kh(u)?Wh:Cl)(u,1);m.version=g;const p=s.get(h);p&&t.remove(p),s.set(h,m)}function f(h){const u=s.get(h);if(u){const d=h.index;d!==null&&u.version<d.version&&l(h)}else l(h);return s.get(h)}return{get:a,update:c,getWireframeAttribute:f}}function D0(i,t,e){let n;function r(u){n=u}let s,o;function a(u){s=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,s,u*o),e.update(d,n,1)}function l(u,d,_){_!==0&&(i.drawElementsInstanced(n,d,s,u*o,_),e.update(d,n,_))}function f(u,d,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,u,0,_);let m=0;for(let p=0;p<_;p++)m+=d[p];e.update(m,n,1)}function h(u,d,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,u,0,g,0,_);let p=0;for(let S=0;S<_;S++)p+=d[S]*g[S];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=h}function I0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function U0(i,t,e){const n=new WeakMap,r=new se;function s(o,a,c){const l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=f!==void 0?f.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let x=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",x)};u!==void 0&&u.texture.dispose();const d=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;d===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let v=a.attributes.position.count*y,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const M=new Float32Array(v*A*4*h),E=new Vh(M,v,A,h);E.type=Dn,E.needsUpdate=!0;const w=y*4;for(let b=0;b<h;b++){const I=m[b],C=p[b],D=S[b],z=v*A*4*b;for(let F=0;F<I.count;F++){const O=F*w;d===!0&&(r.fromBufferAttribute(I,F),M[z+O+0]=r.x,M[z+O+1]=r.y,M[z+O+2]=r.z,M[z+O+3]=0),_===!0&&(r.fromBufferAttribute(C,F),M[z+O+4]=r.x,M[z+O+5]=r.y,M[z+O+6]=r.z,M[z+O+7]=0),g===!0&&(r.fromBufferAttribute(D,F),M[z+O+8]=r.x,M[z+O+9]=r.y,M[z+O+10]=r.z,M[z+O+11]=D.itemSize===4?r.w:1)}}u={count:h,texture:E,size:new kt(v,A)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];const _=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:s}}function N0(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h}function o(){r=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:o}}const sf=new Ne,Jc=new Fl(1,1),of=new Vh,af=new Lu,lf=new Yh,Qc=[],th=[],eh=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Br(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=Qc[r];if(s===void 0&&(s=new Float32Array(r),Qc[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ao(i,t){let e=th[t];e===void 0&&(e=new Int32Array(t),th[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function F0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function O0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function B0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function k0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Le(e,n)}}function V0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Le(e,n)}}function H0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Le(e,n)}}function G0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function Y0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Z0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function j0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function K0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jc.compareFunction=zh,s=Jc):s=sf,e.setTexture2D(t||s,r)}function J0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||af,r)}function Q0(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||lf,r)}function tg(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||of,r)}function eg(i){switch(i){case 5126:return F0;case 35664:return O0;case 35665:return B0;case 35666:return z0;case 35674:return k0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return j0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return tg}}function ng(i,t){i.uniform1fv(this.addr,t)}function ig(i,t){const e=Br(t,this.size,2);i.uniform2fv(this.addr,e)}function rg(i,t){const e=Br(t,this.size,3);i.uniform3fv(this.addr,e)}function sg(i,t){const e=Br(t,this.size,4);i.uniform4fv(this.addr,e)}function og(i,t){const e=Br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ag(i,t){const e=Br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function lg(i,t){const e=Br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function cg(i,t){i.uniform1iv(this.addr,t)}function hg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function ug(i,t){i.uniform4iv(this.addr,t)}function dg(i,t){i.uniform1uiv(this.addr,t)}function pg(i,t){i.uniform2uiv(this.addr,t)}function mg(i,t){i.uniform3uiv(this.addr,t)}function gg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){const n=this.cache,r=t.length,s=Ao(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||sf,s[o])}function vg(i,t,e){const n=this.cache,r=t.length,s=Ao(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||af,s[o])}function xg(i,t,e){const n=this.cache,r=t.length,s=Ao(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||lf,s[o])}function Mg(i,t,e){const n=this.cache,r=t.length,s=Ao(e,r);Pe(n,s)||(i.uniform1iv(this.addr,s),Le(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||of,s[o])}function yg(i){switch(i){case 5126:return ng;case 35664:return ig;case 35665:return rg;case 35666:return sg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return fg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Sg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eg(e.type)}}class bg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yg(e.type)}}class Eg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,e[a.id],n)}}}const _a=/(\w+)(\])?(\[|\.)?/g;function rh(i,t){i.seq.push(t),i.map[t.id]=t}function Tg(i,t,e){const n=i.name,r=n.length;for(_a.lastIndex=0;;){const s=_a.exec(n),o=_a.lastIndex;let a=s[1];const c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){rh(e,l===void 0?new Sg(a,i,t):new bg(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Eg(a),rh(e,h)),e=h}}}class ao{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);Tg(s,o,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in e&&n.push(o)}return n}}function sh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const wg=37297;let Ag=0;function Rg(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const oh=new qt;function Cg(i){re._getMatrix(oh,re.workingColorSpace,i);const t=`mat3( ${oh.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(i)){case fo:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ah(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Rg(i.getShaderSource(t),a)}else return s}function Pg(i,t){const e=Cg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lg(i,t){let e;switch(t){case Hf:e="Linear";break;case Gf:e="Reinhard";break;case Wf:e="Cineon";break;case Xf:e="ACESFilmic";break;case Yf:e="AgX";break;case Zf:e="Neutral";break;case qf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Qs=new V;function Dg(){re.getLuminanceCoefficients(Qs);const i=Qs.x.toFixed(4),t=Qs.y.toFixed(4),e=Qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(os).join(`
`)}function Ug(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),o=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function os(i){return i!==""}function lh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function pl(i){return i.replace(Fg,Bg)}const Og=new Map;function Bg(i,t){let e=Zt[t];if(e===void 0){const n=Og.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pl(e)}const zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(zg,kg)}function kg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Vg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ar:case Rr:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function Wg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ch:t="ENVMAP_BLENDING_MULTIPLY";break;case kf:t="ENVMAP_BLENDING_MIX";break;case Vf:t="ENVMAP_BLENDING_ADD";break}return t}function Xg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function qg(i,t,e,n){const r=i.getContext(),s=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Vg(e),l=Hg(e),f=Gg(e),h=Wg(e),u=Xg(e),d=Ig(e),_=Ug(s),g=r.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(os).join(`
`),p.length>0&&(p+=`
`)):(m=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),p=[fh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Si?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(os).join(`
`)),o=pl(o),o=lh(o,e),o=ch(o,e),a=pl(a),a=lh(a,e),a=ch(a,e),o=hh(o),a=hh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+m+o,v=S+p+a,A=sh(r,r.VERTEX_SHADER,y),M=sh(r,r.FRAGMENT_SHADER,v);r.attachShader(g,A),r.attachShader(g,M),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(I){if(i.debug.checkShaderErrors){const C=r.getProgramInfoLog(g)||"",D=r.getShaderInfoLog(A)||"",z=r.getShaderInfoLog(M)||"",F=C.trim(),O=D.trim(),P=z.trim();let N=!0,L=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,g,A,M);else{const H=ah(r,A,"vertex"),k=ah(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+H+`
`+k)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||P==="")&&(L=!1);L&&(I.diagnostics={runnable:N,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:P,prefix:p}})}r.deleteShader(A),r.deleteShader(M),w=new ao(r,g),x=Ng(r,g)}let w;this.getUniforms=function(){return w===void 0&&E(this),w};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,wg)),b},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ag++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=M,this}let Yg=0;class Zg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new jg(t),e.set(t,n)),n}}class jg{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}}function $g(i,t,e,n,r,s,o){const a=new Hh,c=new Zg,l=new Set,f=[],h=r.logarithmicDepthBuffer,u=r.vertexTextures;let d=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,b,I,C,D){const z=C.fog,F=D.geometry,O=x.isMeshStandardMaterial?C.environment:null,P=(x.isMeshStandardMaterial?e:t).get(x.envMap||O),N=P&&P.mapping===yo?P.image.height:null,L=_[x.type];x.precision!==null&&(d=r.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const H=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,k=H!==void 0?H.length:0;let j=0;F.morphAttributes.position!==void 0&&(j=1),F.morphAttributes.normal!==void 0&&(j=2),F.morphAttributes.color!==void 0&&(j=3);let it,ct,ft,X;if(L){const ee=Gn[L];it=ee.vertexShader,ct=ee.fragmentShader}else it=x.vertexShader,ct=x.fragmentShader,c.update(x),ft=c.getVertexShaderID(x),X=c.getFragmentShaderID(x);const W=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),at=D.isInstancedMesh===!0,lt=D.isBatchedMesh===!0,Tt=!!x.map,Ot=!!x.matcap,B=!!P,$=!!x.aoMap,K=!!x.lightMap,ht=!!x.bumpMap,rt=!!x.normalMap,Ct=!!x.displacementMap,gt=!!x.emissiveMap,Et=!!x.metalnessMap,Lt=!!x.roughnessMap,$t=x.anisotropy>0,U=x.clearcoat>0,T=x.dispersion>0,Z=x.iridescence>0,Q=x.sheen>0,st=x.transmission>0,nt=$t&&!!x.anisotropyMap,bt=U&&!!x.clearcoatMap,vt=U&&!!x.clearcoatNormalMap,Dt=U&&!!x.clearcoatRoughnessMap,It=Z&&!!x.iridescenceMap,dt=Z&&!!x.iridescenceThicknessMap,_t=Q&&!!x.sheenColorMap,Bt=Q&&!!x.sheenRoughnessMap,Ut=!!x.specularMap,Mt=!!x.specularColorMap,Xt=!!x.specularIntensityMap,G=st&&!!x.transmissionMap,pt=st&&!!x.thicknessMap,xt=!!x.gradientMap,wt=!!x.alphaMap,ut=x.alphaTest>0,ot=!!x.alphaHash,At=!!x.extensions;let Wt=Si;x.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Wt=i.toneMapping);const he={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:it,fragmentShader:ct,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:X,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:lt,batchingColor:lt&&D._colorsTexture!==null,instancing:at,instancingColor:at&&D.instanceColor!==null,instancingMorph:at&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Cr,alphaToCoverage:!!x.alphaToCoverage,map:Tt,matcap:Ot,envMap:B,envMapMode:B&&P.mapping,envMapCubeUVHeight:N,aoMap:$,lightMap:K,bumpMap:ht,normalMap:rt,displacementMap:u&&Ct,emissiveMap:gt,normalMapObjectSpace:rt&&x.normalMapType===tu,normalMapTangentSpace:rt&&x.normalMapType===Bh,metalnessMap:Et,roughnessMap:Lt,anisotropy:$t,anisotropyMap:nt,clearcoat:U,clearcoatMap:bt,clearcoatNormalMap:vt,clearcoatRoughnessMap:Dt,dispersion:T,iridescence:Z,iridescenceMap:It,iridescenceThicknessMap:dt,sheen:Q,sheenColorMap:_t,sheenRoughnessMap:Bt,specularMap:Ut,specularColorMap:Mt,specularIntensityMap:Xt,transmission:st,transmissionMap:G,thicknessMap:pt,gradientMap:xt,opaque:x.transparent===!1&&x.blending===yi&&x.alphaToCoverage===!1,alphaMap:wt,alphaTest:ut,alphaHash:ot,combine:x.combine,mapUv:Tt&&g(x.map.channel),aoMapUv:$&&g(x.aoMap.channel),lightMapUv:K&&g(x.lightMap.channel),bumpMapUv:ht&&g(x.bumpMap.channel),normalMapUv:rt&&g(x.normalMap.channel),displacementMapUv:Ct&&g(x.displacementMap.channel),emissiveMapUv:gt&&g(x.emissiveMap.channel),metalnessMapUv:Et&&g(x.metalnessMap.channel),roughnessMapUv:Lt&&g(x.roughnessMap.channel),anisotropyMapUv:nt&&g(x.anisotropyMap.channel),clearcoatMapUv:bt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:vt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Dt&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&g(x.sheenRoughnessMap.channel),specularMapUv:Ut&&g(x.specularMap.channel),specularColorMapUv:Mt&&g(x.specularColorMap.channel),specularIntensityMapUv:Xt&&g(x.specularIntensityMap.channel),transmissionMapUv:G&&g(x.transmissionMap.channel),thicknessMapUv:pt&&g(x.thicknessMap.channel),alphaMapUv:wt&&g(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(rt||$t),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Tt||wt),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.flatShading===!0&&x.wireframe===!1,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:J,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:j,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Wt,decodeVideoTexture:Tt&&x.map.isVideoTexture===!0&&re.getTransfer(x.map.colorSpace)===ue,decodeVideoTextureEmissive:gt&&x.emissiveMap.isVideoTexture===!0&&re.getTransfer(x.emissiveMap.colorSpace)===ue,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ce,flipSided:x.side===ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:At&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&x.extensions.multiDraw===!0||lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function p(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)b.push(I),b.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(S(b,x),y(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function S(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function y(x,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),x.push(a.mask)}function v(x){const b=_[x.type];let I;if(b){const C=Gn[b];I=Wu.clone(C.uniforms)}else I=x.uniforms;return I}function A(x,b){let I;for(let C=0,D=f.length;C<D;C++){const z=f[C];if(z.cacheKey===b){I=z,++I.usedTimes;break}}return I===void 0&&(I=new qg(i,b,x,s),f.push(I)),I}function M(x){if(--x.usedTimes===0){const b=f.indexOf(x);f[b]=f[f.length-1],f.pop(),x.destroy()}}function E(x){c.remove(x)}function w(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:f,dispose:w}}function Kg(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function Jg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function dh(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(h,u,d,_,g,m){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:u,material:d,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[t]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=d,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),t++,p}function a(h,u,d,_,g,m){const p=o(h,u,d,_,g,m);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):e.push(p)}function c(h,u,d,_,g,m){const p=o(h,u,d,_,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):e.unshift(p)}function l(h,u){e.length>1&&e.sort(h||Jg),n.length>1&&n.sort(u||uh),r.length>1&&r.sort(u||uh)}function f(){for(let h=t,u=i.length;h<u;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function Qg(){let i=new WeakMap;function t(n,r){const s=i.get(n);let o;return s===void 0?(o=new dh,i.set(n,[o])):r>=s.length?(o=new dh,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new V,color:new Vt};break;case"SpotLight":e={position:new V,direction:new V,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new V,halfWidth:new V,halfHeight:new V};break}return i[t.id]=e,e}}}function e1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let n1=0;function i1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r1(i){const t=new t1,e=e1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new V);const r=new V,s=new Yt,o=new Yt;function a(l){let f=0,h=0,u=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,_=0,g=0,m=0,p=0,S=0,y=0,v=0,A=0,M=0,E=0;l.sort(i1);for(let x=0,b=l.length;x<b;x++){const I=l[x],C=I.color,D=I.intensity,z=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=C.r*D,h+=C.g*D,u+=C.b*D;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],D);E++}else if(I.isDirectionalLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const P=I.shadow,N=e.get(I);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=O,d++}else if(I.isSpotLight){const O=t.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(C).multiplyScalar(D),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[g]=O;const P=I.shadow;if(I.map&&(n.spotLightMap[A]=I.map,A++,P.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[g]=P.matrix,I.castShadow){const N=e.get(I);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=F,v++}g++}else if(I.isRectAreaLight){const O=t.get(I);O.color.copy(C).multiplyScalar(D),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){const O=t.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){const P=I.shadow,N=e.get(I);N.shadowIntensity=P.intensity,N.shadowBias=P.bias,N.shadowNormalBias=P.normalBias,N.shadowRadius=P.radius,N.shadowMapSize=P.mapSize,N.shadowCameraNear=P.camera.near,N.shadowCameraFar=P.camera.far,n.pointShadow[_]=N,n.pointShadowMap[_]=F,n.pointShadowMatrix[_]=I.shadow.matrix,y++}n.point[_]=O,_++}else if(I.isHemisphereLight){const O=t.get(I);O.skyColor.copy(I.color).multiplyScalar(D),O.groundColor.copy(I.groundColor).multiplyScalar(D),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=h,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==d||w.pointLength!==_||w.spotLength!==g||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==y||w.numSpotShadows!==v||w.numSpotMaps!==A||w.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-M,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=E,w.directionalLength=d,w.pointLength=_,w.spotLength=g,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=y,w.numSpotShadows=v,w.numSpotMaps=A,w.numLightProbes=E,n.version=n1++)}function c(l,f){let h=0,u=0,d=0,_=0,g=0;const m=f.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(y.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:n}}function ph(i){const t=new r1(i),e=[],n=[];function r(f){l.camera=f,e.length=0,n.length=0}function s(f){e.push(f)}function o(f){n.push(f)}function a(){t.setup(e)}function c(f){t.setupView(e,f)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function s1(i){let t=new WeakMap;function e(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new ph(i),t.set(r,[a])):s>=o.length?(a=new ph(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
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
}`;function l1(i,t,e){let n=new Il;const r=new kt,s=new kt,o=new se,a=new fd({depthPacking:Qf}),c=new ud,l={},f=e.maxTextureSize,h={[bi]:ke,[ke]:bi,[Ce]:Ce},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const _=new Se;_.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new _e(_,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let p=this.type;this.render=function(M,E,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;const x=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ai),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);const D=p!==ei&&this.type===ei,z=p===ei&&this.type!==ei;for(let F=0,O=M.length;F<O;F++){const P=M[F],N=P.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const L=N.getFrameExtents();if(r.multiply(L),s.copy(N.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/L.x),r.x=s.x*L.x,N.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/L.y),r.y=s.y*L.y,N.mapSize.y=s.y)),N.map===null||D===!0||z===!0){const k=this.type!==ei?{minFilter:hn,magFilter:hn}:{};N.map!==null&&N.map.dispose(),N.map=new ci(r.x,r.y,k),N.map.texture.name=P.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const H=N.getViewportCount();for(let k=0;k<H;k++){const j=N.getViewport(k);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),C.viewport(o),N.updateMatrices(P,k),n=N.getFrustum(),v(E,w,N.camera,P,this.type)}N.isPointLightShadow!==!0&&this.type===ei&&S(N,w),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(x,b,I)};function S(M,E){const w=t.update(g);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new ci(r.x,r.y)),u.uniforms.shadow_pass.value=M.map.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,w,u,g,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,w,d,g,null)}function y(M,E,w,x){let b=null;const I=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)b=I;else if(b=w.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const C=b.uuid,D=E.uuid;let z=l[C];z===void 0&&(z={},l[C]=z);let F=z[D];F===void 0&&(F=b.clone(),z[D]=F,E.addEventListener("dispose",A)),b=F}if(b.visible=E.visible,b.wireframe=E.wireframe,x===ei?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:h[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const C=i.properties.get(b);C.light=w}return b}function v(M,E,w,x,b){if(M.visible===!1)return;if(M.layers.test(E.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&b===ei)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const D=t.update(M),z=M.material;if(Array.isArray(z)){const F=D.groups;for(let O=0,P=F.length;O<P;O++){const N=F[O],L=z[N.materialIndex];if(L&&L.visible){const H=y(M,L,x,b);M.onBeforeShadow(i,M,E,w,D,H,N),i.renderBufferDirect(w,null,D,H,M,N),M.onAfterShadow(i,M,E,w,D,H,N)}}}else if(z.visible){const F=y(M,z,x,b);M.onBeforeShadow(i,M,E,w,D,F,null),i.renderBufferDirect(w,null,D,F,M,null),M.onAfterShadow(i,M,E,w,D,F,null)}}const C=M.children;for(let D=0,z=C.length;D<z;D++)v(C[D],E,w,x,b)}function A(M){M.target.removeEventListener("dispose",A);for(const w in l){const x=l[w],b=M.target.uuid;b in x&&(x[b].dispose(),delete x[b])}}}const c1={[Aa]:Ra,[Ca]:Da,[Pa]:Ia,[wr]:La,[Ra]:Aa,[Da]:Ca,[Ia]:Pa,[La]:wr};function h1(i,t){function e(){let G=!1;const pt=new se;let xt=null;const wt=new se(0,0,0,0);return{setMask:function(ut){xt!==ut&&!G&&(i.colorMask(ut,ut,ut,ut),xt=ut)},setLocked:function(ut){G=ut},setClear:function(ut,ot,At,Wt,he){he===!0&&(ut*=Wt,ot*=Wt,At*=Wt),pt.set(ut,ot,At,Wt),wt.equals(pt)===!1&&(i.clearColor(ut,ot,At,Wt),wt.copy(pt))},reset:function(){G=!1,xt=null,wt.set(-1,0,0,0)}}}function n(){let G=!1,pt=!1,xt=null,wt=null,ut=null;return{setReversed:function(ot){if(pt!==ot){const At=t.get("EXT_clip_control");ot?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),pt=ot;const Wt=ut;ut=null,this.setClear(Wt)}},getReversed:function(){return pt},setTest:function(ot){ot?W(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(ot){xt!==ot&&!G&&(i.depthMask(ot),xt=ot)},setFunc:function(ot){if(pt&&(ot=c1[ot]),wt!==ot){switch(ot){case Aa:i.depthFunc(i.NEVER);break;case Ra:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Pa:i.depthFunc(i.EQUAL);break;case La:i.depthFunc(i.GEQUAL);break;case Da:i.depthFunc(i.GREATER);break;case Ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=ot}},setLocked:function(ot){G=ot},setClear:function(ot){ut!==ot&&(pt&&(ot=1-ot),i.clearDepth(ot),ut=ot)},reset:function(){G=!1,xt=null,wt=null,ut=null,pt=!1}}}function r(){let G=!1,pt=null,xt=null,wt=null,ut=null,ot=null,At=null,Wt=null,he=null;return{setTest:function(ee){G||(ee?W(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(ee){pt!==ee&&!G&&(i.stencilMask(ee),pt=ee)},setFunc:function(ee,Mn,tn){(xt!==ee||wt!==Mn||ut!==tn)&&(i.stencilFunc(ee,Mn,tn),xt=ee,wt=Mn,ut=tn)},setOp:function(ee,Mn,tn){(ot!==ee||At!==Mn||Wt!==tn)&&(i.stencilOp(ee,Mn,tn),ot=ee,At=Mn,Wt=tn)},setLocked:function(ee){G=ee},setClear:function(ee){he!==ee&&(i.clearStencil(ee),he=ee)},reset:function(){G=!1,pt=null,xt=null,wt=null,ut=null,ot=null,At=null,Wt=null,he=null}}}const s=new e,o=new n,a=new r,c=new WeakMap,l=new WeakMap;let f={},h={},u=new WeakMap,d=[],_=null,g=!1,m=null,p=null,S=null,y=null,v=null,A=null,M=null,E=new Vt(0,0,0),w=0,x=!1,b=null,I=null,C=null,D=null,z=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,P=0;const N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=P>=2);let L=null,H={};const k=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),it=new se().fromArray(k),ct=new se().fromArray(j);function ft(G,pt,xt,wt){const ut=new Uint8Array(4),ot=i.createTexture();i.bindTexture(G,ot),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<xt;At++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(pt+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return ot}const X={};X[i.TEXTURE_2D]=ft(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),W(i.DEPTH_TEST),o.setFunc(wr),ht(!1),rt(jl),W(i.CULL_FACE),$(ai);function W(G){f[G]!==!0&&(i.enable(G),f[G]=!0)}function J(G){f[G]!==!1&&(i.disable(G),f[G]=!1)}function at(G,pt){return h[G]!==pt?(i.bindFramebuffer(G,pt),h[G]=pt,G===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=pt),G===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function lt(G,pt){let xt=d,wt=!1;if(G){xt=u.get(pt),xt===void 0&&(xt=[],u.set(pt,xt));const ut=G.textures;if(xt.length!==ut.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,At=ut.length;ot<At;ot++)xt[ot]=i.COLOR_ATTACHMENT0+ot;xt.length=ut.length,wt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(xt)}function Tt(G){return _!==G?(i.useProgram(G),_=G,!0):!1}const Ot={[Vi]:i.FUNC_ADD,[bf]:i.FUNC_SUBTRACT,[Ef]:i.FUNC_REVERSE_SUBTRACT};Ot[Tf]=i.MIN,Ot[wf]=i.MAX;const B={[Af]:i.ZERO,[Rf]:i.ONE,[Cf]:i.SRC_COLOR,[Ta]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[If]:i.DST_COLOR,[Lf]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[wa]:i.ONE_MINUS_SRC_ALPHA,[Uf]:i.ONE_MINUS_DST_COLOR,[Df]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[zf]:i.ONE_MINUS_CONSTANT_ALPHA};function $(G,pt,xt,wt,ut,ot,At,Wt,he,ee){if(G===ai){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(W(i.BLEND),g=!0),G!==Sf){if(G!==m||ee!==x){if((p!==Vi||v!==Vi)&&(i.blendEquation(i.FUNC_ADD),p=Vi,v=Vi),ee)switch(G){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFunc(i.ONE,i.ONE);break;case $l:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $l:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,y=null,A=null,M=null,E.set(0,0,0),w=0,m=G,x=ee}return}ut=ut||pt,ot=ot||xt,At=At||wt,(pt!==p||ut!==v)&&(i.blendEquationSeparate(Ot[pt],Ot[ut]),p=pt,v=ut),(xt!==S||wt!==y||ot!==A||At!==M)&&(i.blendFuncSeparate(B[xt],B[wt],B[ot],B[At]),S=xt,y=wt,A=ot,M=At),(Wt.equals(E)===!1||he!==w)&&(i.blendColor(Wt.r,Wt.g,Wt.b,he),E.copy(Wt),w=he),m=G,x=!1}function K(G,pt){G.side===Ce?J(i.CULL_FACE):W(i.CULL_FACE);let xt=G.side===ke;pt&&(xt=!xt),ht(xt),G.blending===yi&&G.transparent===!1?$(ai):$(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);const wt=G.stencilWrite;a.setTest(wt),wt&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),gt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(G){b!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),b=G)}function rt(G){G!==xf?(W(i.CULL_FACE),G!==I&&(G===jl?i.cullFace(i.BACK):G===Mf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),I=G}function Ct(G){G!==C&&(O&&i.lineWidth(G),C=G)}function gt(G,pt,xt){G?(W(i.POLYGON_OFFSET_FILL),(D!==pt||z!==xt)&&(i.polygonOffset(pt,xt),D=pt,z=xt)):J(i.POLYGON_OFFSET_FILL)}function Et(G){G?W(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Lt(G){G===void 0&&(G=i.TEXTURE0+F-1),L!==G&&(i.activeTexture(G),L=G)}function $t(G,pt,xt){xt===void 0&&(L===null?xt=i.TEXTURE0+F-1:xt=L);let wt=H[xt];wt===void 0&&(wt={type:void 0,texture:void 0},H[xt]=wt),(wt.type!==G||wt.texture!==pt)&&(L!==xt&&(i.activeTexture(xt),L=xt),i.bindTexture(G,pt||X[G]),wt.type=G,wt.texture=pt)}function U(){const G=H[L];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function vt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function dt(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(G){it.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),it.copy(G))}function Bt(G){ct.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ct.copy(G))}function Ut(G,pt){let xt=l.get(pt);xt===void 0&&(xt=new WeakMap,l.set(pt,xt));let wt=xt.get(G);wt===void 0&&(wt=i.getUniformBlockIndex(pt,G.name),xt.set(G,wt))}function Mt(G,pt){const wt=l.get(pt).get(G);c.get(pt)!==wt&&(i.uniformBlockBinding(pt,wt,G.__bindingPointIndex),c.set(pt,wt))}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},L=null,H={},h={},u=new WeakMap,d=[],_=null,g=!1,m=null,p=null,S=null,y=null,v=null,A=null,M=null,E=new Vt(0,0,0),w=0,x=!1,b=null,I=null,C=null,D=null,z=null,it.set(0,0,i.canvas.width,i.canvas.height),ct.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:W,disable:J,bindFramebuffer:at,drawBuffers:lt,useProgram:Tt,setBlending:$,setMaterial:K,setFlipSided:ht,setCullFace:rt,setLineWidth:Ct,setPolygonOffset:gt,setScissorTest:Et,activeTexture:Lt,bindTexture:$t,unbindTexture:U,compressedTexImage2D:T,compressedTexImage3D:Z,texImage2D:It,texImage3D:dt,updateUBOMapping:Ut,uniformBlockBinding:Mt,texStorage2D:vt,texStorage3D:Dt,texSubImage2D:Q,texSubImage3D:st,compressedTexSubImage2D:nt,compressedTexSubImage3D:bt,scissor:_t,viewport:Bt,reset:Xt}}function f1(i,t,e,n,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,f=new WeakMap;let h;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(U,T){return d?new OffscreenCanvas(U,T):gs("canvas")}function g(U,T,Z){let Q=1;const st=$t(U);if((st.width>Z||st.height>Z)&&(Q=Z/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const nt=Math.floor(Q*st.width),bt=Math.floor(Q*st.height);h===void 0&&(h=_(nt,bt));const vt=T?_(nt,bt):h;return vt.width=nt,vt.height=bt,vt.getContext("2d").drawImage(U,0,0,nt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+nt+"x"+bt+")."),vt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function S(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,T,Z,Q,st=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let nt=T;if(T===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),T===i.RGBA){const bt=st?fo:re.getTransfer(Q);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=bt===ue?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(U,T){let Z;return U?T===null||T===Ei||T===ds?Z=i.DEPTH24_STENCIL8:T===Dn?Z=i.DEPTH32F_STENCIL8:T===us&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ei||T===ds?Z=i.DEPTH_COMPONENT24:T===Dn?Z=i.DEPTH_COMPONENT32F:T===us&&(Z=i.DEPTH_COMPONENT16),Z}function A(U,T){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==hn&&U.minFilter!==Ln?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function M(U){const T=U.target;T.removeEventListener("dispose",M),w(T),T.isVideoTexture&&f.delete(T)}function E(U){const T=U.target;T.removeEventListener("dispose",E),b(T)}function w(U){const T=n.get(U);if(T.__webglInit===void 0)return;const Z=U.source,Q=u.get(Z);if(Q){const st=Q[T.__cacheKey];st.usedTimes--,st.usedTimes===0&&x(U),Object.keys(Q).length===0&&u.delete(Z)}n.remove(U)}function x(U){const T=n.get(U);i.deleteTexture(T.__webglTexture);const Z=U.source,Q=u.get(Z);delete Q[T.__cacheKey],o.memory.textures--}function b(U){const T=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(T.__webglFramebuffer[Q]))for(let st=0;st<T.__webglFramebuffer[Q].length;st++)i.deleteFramebuffer(T.__webglFramebuffer[Q][st]);else i.deleteFramebuffer(T.__webglFramebuffer[Q]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[Q])}else{if(Array.isArray(T.__webglFramebuffer))for(let Q=0;Q<T.__webglFramebuffer.length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[Q]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Q=0;Q<T.__webglColorRenderbuffer.length;Q++)T.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[Q]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=U.textures;for(let Q=0,st=Z.length;Q<st;Q++){const nt=n.get(Z[Q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(Z[Q])}n.remove(U)}let I=0;function C(){I=0}function D(){const U=I;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),I+=1,U}function z(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function F(U,T){const Z=n.get(U);if(U.isVideoTexture&&Et(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){const Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(Z,U,T);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function O(U,T){const Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){X(Z,U,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function P(U,T){const Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){X(Z,U,T);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function N(U,T){const Z=n.get(U);if(U.version>0&&Z.__version!==U.version){W(Z,U,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}const L={[fs]:i.REPEAT,[Wi]:i.CLAMP_TO_EDGE,[Fa]:i.MIRRORED_REPEAT},H={[hn]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Ss]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Do]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},k={[eu]:i.NEVER,[au]:i.ALWAYS,[nu]:i.LESS,[zh]:i.LEQUAL,[iu]:i.EQUAL,[ou]:i.GEQUAL,[ru]:i.GREATER,[su]:i.NOTEQUAL};function j(U,T){if(T.type===Dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ln||T.magFilter===Do||T.magFilter===Ss||T.magFilter===Mi||T.minFilter===Ln||T.minFilter===Do||T.minFilter===Ss||T.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,L[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,L[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,L[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,k[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===hn||T.minFilter!==Ss&&T.minFilter!==Mi||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function it(U,T){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",M));const Q=T.source;let st=u.get(Q);st===void 0&&(st={},u.set(Q,st));const nt=z(T);if(nt!==U.__cacheKey){st[nt]===void 0&&(st[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),st[nt].usedTimes++;const bt=st[U.__cacheKey];bt!==void 0&&(st[U.__cacheKey].usedTimes--,bt.usedTimes===0&&x(T)),U.__cacheKey=nt,U.__webglTexture=st[nt].texture}return Z}function ct(U,T,Z){return Math.floor(Math.floor(U/Z)/T)}function ft(U,T,Z,Q){const nt=U.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,Q,T.data);else{nt.sort((dt,_t)=>dt.start-_t.start);let bt=0;for(let dt=1;dt<nt.length;dt++){const _t=nt[bt],Bt=nt[dt],Ut=_t.start+_t.count,Mt=ct(Bt.start,T.width,4),Xt=ct(_t.start,T.width,4);Bt.start<=Ut+1&&Mt===Xt&&ct(Bt.start+Bt.count-1,T.width,4)===Mt?_t.count=Math.max(_t.count,Bt.start+Bt.count-_t.start):(++bt,nt[bt]=Bt)}nt.length=bt+1;const vt=i.getParameter(i.UNPACK_ROW_LENGTH),Dt=i.getParameter(i.UNPACK_SKIP_PIXELS),It=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let dt=0,_t=nt.length;dt<_t;dt++){const Bt=nt[dt],Ut=Math.floor(Bt.start/4),Mt=Math.ceil(Bt.count/4),Xt=Ut%T.width,G=Math.floor(Ut/T.width),pt=Mt,xt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,G),e.texSubImage2D(i.TEXTURE_2D,0,Xt,G,pt,xt,Z,Q,T.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,vt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),i.pixelStorei(i.UNPACK_SKIP_ROWS,It)}}function X(U,T,Z){let Q=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Q=i.TEXTURE_3D);const st=it(U,T),nt=T.source;e.bindTexture(Q,U.__webglTexture,i.TEXTURE0+Z);const bt=n.get(nt);if(nt.version!==bt.__version||st===!0){e.activeTexture(i.TEXTURE0+Z);const vt=re.getPrimaries(re.workingColorSpace),Dt=T.colorSpace===si?null:re.getPrimaries(T.colorSpace),It=T.colorSpace===si||vt===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);let dt=g(T.image,!1,r.maxTextureSize);dt=Lt(T,dt);const _t=s.convert(T.format,T.colorSpace),Bt=s.convert(T.type);let Ut=y(T.internalFormat,_t,Bt,T.colorSpace,T.isVideoTexture);j(Q,T);let Mt;const Xt=T.mipmaps,G=T.isVideoTexture!==!0,pt=bt.__version===void 0||st===!0,xt=nt.dataReady,wt=A(T,dt);if(T.isDepthTexture)Ut=v(T.format===ms,T.type),pt&&(G?e.texStorage2D(i.TEXTURE_2D,1,Ut,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,_t,Bt,null));else if(T.isDataTexture)if(Xt.length>0){G&&pt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,Xt[0].width,Xt[0].height);for(let ut=0,ot=Xt.length;ut<ot;ut++)Mt=Xt[ut],G?xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,_t,Bt,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Ut,Mt.width,Mt.height,0,_t,Bt,Mt.data);T.generateMipmaps=!1}else G?(pt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,dt.width,dt.height),xt&&ft(T,dt,_t,Bt)):e.texImage2D(i.TEXTURE_2D,0,Ut,dt.width,dt.height,0,_t,Bt,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){G&&pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,Xt[0].width,Xt[0].height,dt.depth);for(let ut=0,ot=Xt.length;ut<ot;ut++)if(Mt=Xt[ut],T.format!==vn)if(_t!==null)if(G){if(xt)if(T.layerUpdates.size>0){const At=Wc(Mt.width,Mt.height,T.format,T.type);for(const Wt of T.layerUpdates){const he=Mt.data.subarray(Wt*At/Mt.data.BYTES_PER_ELEMENT,(Wt+1)*At/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Wt,Mt.width,Mt.height,1,_t,he)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,dt.depth,_t,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ut,Mt.width,Mt.height,dt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?xt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,dt.depth,_t,Bt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ut,Mt.width,Mt.height,dt.depth,0,_t,Bt,Mt.data)}else{G&&pt&&e.texStorage2D(i.TEXTURE_2D,wt,Ut,Xt[0].width,Xt[0].height);for(let ut=0,ot=Xt.length;ut<ot;ut++)Mt=Xt[ut],T.format!==vn?_t!==null?G?xt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,_t,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ut,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,_t,Bt,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Ut,Mt.width,Mt.height,0,_t,Bt,Mt.data)}else if(T.isDataArrayTexture)if(G){if(pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Ut,dt.width,dt.height,dt.depth),xt)if(T.layerUpdates.size>0){const ut=Wc(dt.width,dt.height,T.format,T.type);for(const ot of T.layerUpdates){const At=dt.data.subarray(ot*ut/dt.data.BYTES_PER_ELEMENT,(ot+1)*ut/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,dt.width,dt.height,1,_t,Bt,At)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,_t,Bt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,dt.width,dt.height,dt.depth,0,_t,Bt,dt.data);else if(T.isData3DTexture)G?(pt&&e.texStorage3D(i.TEXTURE_3D,wt,Ut,dt.width,dt.height,dt.depth),xt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,_t,Bt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,dt.width,dt.height,dt.depth,0,_t,Bt,dt.data);else if(T.isFramebufferTexture){if(pt)if(G)e.texStorage2D(i.TEXTURE_2D,wt,Ut,dt.width,dt.height);else{let ut=dt.width,ot=dt.height;for(let At=0;At<wt;At++)e.texImage2D(i.TEXTURE_2D,At,Ut,ut,ot,0,_t,Bt,null),ut>>=1,ot>>=1}}else if(Xt.length>0){if(G&&pt){const ut=$t(Xt[0]);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ut.width,ut.height)}for(let ut=0,ot=Xt.length;ut<ot;ut++)Mt=Xt[ut],G?xt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,_t,Bt,Mt):e.texImage2D(i.TEXTURE_2D,ut,Ut,_t,Bt,Mt);T.generateMipmaps=!1}else if(G){if(pt){const ut=$t(dt);e.texStorage2D(i.TEXTURE_2D,wt,Ut,ut.width,ut.height)}xt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Bt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,_t,Bt,dt);m(T)&&p(Q),bt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function W(U,T,Z){if(T.image.length!==6)return;const Q=it(U,T),st=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);const nt=n.get(st);if(st.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+Z);const bt=re.getPrimaries(re.workingColorSpace),vt=T.colorSpace===si?null:re.getPrimaries(T.colorSpace),Dt=T.colorSpace===si||bt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const It=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,_t=[];for(let ot=0;ot<6;ot++)!It&&!dt?_t[ot]=g(T.image[ot],!0,r.maxCubemapSize):_t[ot]=dt?T.image[ot].image:T.image[ot],_t[ot]=Lt(T,_t[ot]);const Bt=_t[0],Ut=s.convert(T.format,T.colorSpace),Mt=s.convert(T.type),Xt=y(T.internalFormat,Ut,Mt,T.colorSpace),G=T.isVideoTexture!==!0,pt=nt.__version===void 0||Q===!0,xt=st.dataReady;let wt=A(T,Bt);j(i.TEXTURE_CUBE_MAP,T);let ut;if(It){G&&pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Xt,Bt.width,Bt.height);for(let ot=0;ot<6;ot++){ut=_t[ot].mipmaps;for(let At=0;At<ut.length;At++){const Wt=ut[At];T.format!==vn?Ut!==null?G?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At,0,0,Wt.width,Wt.height,Ut,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At,Xt,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At,0,0,Wt.width,Wt.height,Ut,Mt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At,Xt,Wt.width,Wt.height,0,Ut,Mt,Wt.data)}}}else{if(ut=T.mipmaps,G&&pt){ut.length>0&&wt++;const ot=$t(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,Xt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(dt){G?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,_t[ot].width,_t[ot].height,Ut,Mt,_t[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Xt,_t[ot].width,_t[ot].height,0,Ut,Mt,_t[ot].data);for(let At=0;At<ut.length;At++){const he=ut[At].image[ot].image;G?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At+1,0,0,he.width,he.height,Ut,Mt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At+1,Xt,he.width,he.height,0,Ut,Mt,he.data)}}else{G?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ut,Mt,_t[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Xt,Ut,Mt,_t[ot]);for(let At=0;At<ut.length;At++){const Wt=ut[At];G?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At+1,0,0,Ut,Mt,Wt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,At+1,Xt,Ut,Mt,Wt.image[ot])}}}m(T)&&p(i.TEXTURE_CUBE_MAP),nt.__version=st.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function J(U,T,Z,Q,st,nt){const bt=s.convert(Z.format,Z.colorSpace),vt=s.convert(Z.type),Dt=y(Z.internalFormat,bt,vt,Z.colorSpace),It=n.get(T),dt=n.get(Z);if(dt.__renderTarget=T,!It.__hasExternalTextures){const _t=Math.max(1,T.width>>nt),Bt=Math.max(1,T.height>>nt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,nt,Dt,_t,Bt,T.depth,0,bt,vt,null):e.texImage2D(st,nt,Dt,_t,Bt,0,bt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,st,dt.__webglTexture,0,Ct(T)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,st,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(U,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){const Q=T.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,nt=v(T.stencilBuffer,st),bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Ct(T);gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,U)}else{const Q=T.textures;for(let st=0;st<Q.length;st++){const nt=Q[st],bt=s.convert(nt.format,nt.colorSpace),vt=s.convert(nt.type),Dt=y(nt.internalFormat,bt,vt,nt.colorSpace),It=Ct(T);Z&&gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Dt,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,Dt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Dt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function lt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(T.depthTexture);Q.__renderTarget=T,(!Q.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const st=Q.__webglTexture,nt=Ct(T);if(T.depthTexture.format===ps)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(T.depthTexture.format===ms)gt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Tt(U){const T=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const Q=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Q){const st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=Q}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");const Q=U.texture.mipmaps;Q&&Q.length>0?lt(T.__webglFramebuffer[0],U):lt(T.__webglFramebuffer,U)}else if(Z){T.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[Q]),T.__webglDepthbuffer[Q]===void 0)T.__webglDepthbuffer[Q]=i.createRenderbuffer(),at(T.__webglDepthbuffer[Q],U,!1);else{const st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,nt)}}else{const Q=U.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),at(T.__webglDepthbuffer,U,!1);else{const st=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(U,T,Z){const Q=n.get(U);T!==void 0&&J(Q.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Tt(U)}function B(U){const T=U.texture,Z=n.get(U),Q=n.get(T);U.addEventListener("dispose",E);const st=U.textures,nt=U.isWebGLCubeRenderTarget===!0,bt=st.length>1;if(bt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=T.version,o.memory.textures++),nt){Z.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[vt]=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)Z.__webglFramebuffer[vt][Dt]=i.createFramebuffer()}else Z.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)Z.__webglFramebuffer[vt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let vt=0,Dt=st.length;vt<Dt;vt++){const It=n.get(st[vt]);It.__webglTexture===void 0&&(It.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&gt(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let vt=0;vt<st.length;vt++){const Dt=st[vt];Z.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[vt]);const It=s.convert(Dt.format,Dt.colorSpace),dt=s.convert(Dt.type),_t=y(Dt.internalFormat,It,dt,Dt.colorSpace,U.isXRRenderTarget===!0),Bt=Ct(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,_t,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),at(Z.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),j(i.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)J(Z.__webglFramebuffer[vt][Dt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Dt);else J(Z.__webglFramebuffer[vt],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);m(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let vt=0,Dt=st.length;vt<Dt;vt++){const It=st[vt],dt=n.get(It);let _t=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(_t=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,dt.__webglTexture),j(_t,It),J(Z.__webglFramebuffer,U,It,i.COLOR_ATTACHMENT0+vt,_t,0),m(It)&&p(_t)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(vt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,Q.__webglTexture),j(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)J(Z.__webglFramebuffer[Dt],U,T,i.COLOR_ATTACHMENT0,vt,Dt);else J(Z.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,vt,0);m(T)&&p(vt),e.unbindTexture()}U.depthBuffer&&Tt(U)}function $(U){const T=U.textures;for(let Z=0,Q=T.length;Z<Q;Z++){const st=T[Z];if(m(st)){const nt=S(U),bt=n.get(st).__webglTexture;e.bindTexture(nt,bt),p(nt),e.unbindTexture()}}}const K=[],ht=[];function rt(U){if(U.samples>0){if(gt(U)===!1){const T=U.textures,Z=U.width,Q=U.height;let st=i.COLOR_BUFFER_BIT;const nt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(U),vt=T.length>1;if(vt)for(let It=0;It<T.length;It++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer);const Dt=U.texture.mipmaps;Dt&&Dt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[It]);const dt=n.get(T[It]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,Z,Q,0,0,Z,Q,st,i.NEAREST),c===!0&&(K.length=0,ht.length=0,K.push(i.COLOR_ATTACHMENT0+It),U.depthBuffer&&U.resolveDepthBuffer===!1&&(K.push(nt),ht.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let It=0;It<T.length;It++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,bt.__webglColorRenderbuffer[It]);const dt=n.get(T[It]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ct(U){return Math.min(r.maxSamples,U.samples)}function gt(U){const T=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Et(U){const T=o.render.frame;f.get(U)!==T&&(f.set(U,T),U.update())}function Lt(U,T){const Z=U.colorSpace,Q=U.format,st=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Cr&&Z!==si&&(re.getTransfer(Z)===ue?(Q!==vn||st!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function $t(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=P,this.setTextureCube=N,this.rebindTextures=Ot,this.setupRenderTarget=B,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=gt}function u1(i,t){function e(n,r=si){let s;const o=re.getTransfer(r);if(n===On)return i.UNSIGNED_BYTE;if(n===yl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===us)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===Ur)return i.HALF_FLOAT;if(n===Nh)return i.ALPHA;if(n===Fh)return i.RGB;if(n===vn)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===bl)return i.RED;if(n===El)return i.RED_INTEGER;if(n===Oh)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===wl)return i.RGBA_INTEGER;if(n===io||n===ro||n===so||n===oo)if(o===ue)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Oa||n===Ba||n===za||n===ka)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ba)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Va||n===Ha||n===Ga)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Va||n===Ha)return o===ue?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Ga)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===ja||n===$a||n===Ka||n===Ja||n===Qa||n===tl||n===el||n===nl||n===il)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ya)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$a)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ka)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qa)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===el)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return o===ue?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===sl||n===ol)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===rl)return o===ue?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ol)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===al||n===ll||n===cl||n===hl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===al)return s.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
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

}`;class m1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Qh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g1 extends Nr{constructor(t,e){super();const n=this;let r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,h=null,u=null,d=null,_=null;const g=typeof XRWebGLBinding<"u",m=new m1,p={},S=e.getContextAttributes();let y=null,v=null;const A=[],M=[],E=new kt;let w=null;const x=new je;x.viewport=new se;const b=new je;b.viewport=new se;const I=[x,b],C=new Rd;let D=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let W=A[X];return W===void 0&&(W=new ta,A[X]=W),W.getTargetRaySpace()},this.getControllerGrip=function(X){let W=A[X];return W===void 0&&(W=new ta,A[X]=W),W.getGripSpace()},this.getHand=function(X){let W=A[X];return W===void 0&&(W=new ta,A[X]=W),W.getHandSpace()};function F(X){const W=M.indexOf(X.inputSource);if(W===-1)return;const J=A[W];J!==void 0&&(J.update(X.inputSource,X.frame,l||o),J.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",P);for(let X=0;X<A.length;X++){const W=M[X];W!==null&&(M[X]=null,A[X].disconnect(W))}D=null,z=null,m.reset();for(const X in p)delete p[X];t.setRenderTarget(y),d=null,u=null,h=null,r=null,v=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=t.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",P),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,at=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=S.stencil?ms:ps,at=S.stencil?ds:Ei);const Tt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(Tt),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new ci(u.textureWidth,u.textureHeight,{format:vn,type:On,depthTexture:new Fl(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const J={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,e,J),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new ci(d.framebufferWidth,d.framebufferHeight,{format:vn,type:On,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ft.setContext(r),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P(X){for(let W=0;W<X.removed.length;W++){const J=X.removed[W],at=M.indexOf(J);at>=0&&(M[at]=null,A[at].disconnect(J))}for(let W=0;W<X.added.length;W++){const J=X.added[W];let at=M.indexOf(J);if(at===-1){for(let Tt=0;Tt<A.length;Tt++)if(Tt>=M.length){M.push(J),at=Tt;break}else if(M[Tt]===null){M[Tt]=J,at=Tt;break}if(at===-1)break}const lt=A[at];lt&&lt.connect(J)}}const N=new V,L=new V;function H(X,W,J){N.setFromMatrixPosition(W.matrixWorld),L.setFromMatrixPosition(J.matrixWorld);const at=N.distanceTo(L),lt=W.projectionMatrix.elements,Tt=J.projectionMatrix.elements,Ot=lt[14]/(lt[10]-1),B=lt[14]/(lt[10]+1),$=(lt[9]+1)/lt[5],K=(lt[9]-1)/lt[5],ht=(lt[8]-1)/lt[0],rt=(Tt[8]+1)/Tt[0],Ct=Ot*ht,gt=Ot*rt,Et=at/(-ht+rt),Lt=Et*-ht;if(W.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Lt),X.translateZ(Et),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),lt[10]===-1)X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const $t=Ot+Et,U=B+Et,T=Ct-Lt,Z=gt+(at-Lt),Q=$*B/U*$t,st=K*B/U*$t;X.projectionMatrix.makePerspective(T,Z,Q,st,$t,U),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function k(X,W){W===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(W.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let W=X.near,J=X.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(J=m.depthFar)),C.near=b.near=x.near=W,C.far=b.far=x.far=J,(D!==C.near||z!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),D=C.near,z=C.far),C.layers.mask=X.layers.mask|6,x.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;const at=X.parent,lt=C.cameras;k(C,at);for(let Tt=0;Tt<lt.length;Tt++)k(lt[Tt],at);lt.length===2?H(C,x,b):C.projectionMatrix.copy(x.projectionMatrix),j(X,C,at)};function j(X,W,J){J===null?X.matrix.copy(W.matrixWorld):(X.matrix.copy(J.matrixWorld),X.matrix.invert(),X.matrix.multiply(W.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(W.projectionMatrix),X.projectionMatrixInverse.copy(W.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Lr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(X){return p[X]};let it=null;function ct(X,W){if(f=W.getViewerPose(l||o),_=W,f!==null){const J=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;J.length!==C.cameras.length&&(C.cameras.length=0,at=!0);for(let B=0;B<J.length;B++){const $=J[B];let K=null;if(d!==null)K=d.getViewport($);else{const rt=h.getViewSubImage(u,$);K=rt.viewport,B===0&&(t.setRenderTargetTextures(v,rt.colorTexture,rt.depthStencilTexture),t.setRenderTarget(v))}let ht=I[B];ht===void 0&&(ht=new je,ht.layers.enable(B),ht.viewport=new se,I[B]=ht),ht.matrix.fromArray($.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray($.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(K.x,K.y,K.width,K.height),B===0&&(C.matrix.copy(ht.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),at===!0&&C.cameras.push(ht)}const lt=r.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=n.getBinding();const B=h.getDepthInformation(J[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(lt&&lt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let B=0;B<J.length;B++){const $=J[B].camera;if($){let K=p[$];K||(K=new Qh,p[$]=K);const ht=h.getCameraImage($);K.sourceTexture=ht}}}}for(let J=0;J<A.length;J++){const at=M[J],lt=A[J];at!==null&&lt!==void 0&&lt.update(at,W,l||o)}it&&it(X,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),_=null}const ft=new rf;ft.setAnimationLoop(ct),this.setAnimationLoop=function(X){it=X},this.dispose=function(){}}}const Fi=new Bn,_1=new Yt;function v1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Xh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),g(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,v=S.envMapRotation;y&&(m.envMap.value=y,Fi.copy(v),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),m.envMapRotation.value.setFromMatrix4(_1.makeRotationFromEuler(Fi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function x1(i,t,e,n){let r={},s={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function l(S,y){let v=r[S.id];v===void 0&&(_(S),v=f(S),r[S.id]=v,S.addEventListener("dispose",m));const A=y.program;n.updateUBOMapping(S,A);const M=t.render.frame;s[S.id]!==M&&(u(S),s[S.id]=M)}function f(S){const y=h();S.__bindingPointIndex=y;const v=i.createBuffer(),A=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const y=r[S.id],v=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,E=v.length;M<E;M++){const w=Array.isArray(v[M])?v[M]:[v[M]];for(let x=0,b=w.length;x<b;x++){const I=w[x];if(d(I,M,x,A)===!0){const C=I.__offset,D=Array.isArray(I.value)?I.value:[I.value];let z=0;for(let F=0;F<D.length;F++){const O=D[F],P=g(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,C+z,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,z),z+=P.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,v,A){const M=S.value,E=y+"_"+v;if(A[E]===void 0)return typeof M=="number"||typeof M=="boolean"?A[E]=M:A[E]=M.clone(),!0;{const w=A[E];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return A[E]=M,!0}else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function _(S){const y=S.uniforms;let v=0;const A=16;for(let E=0,w=y.length;E<w;E++){const x=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,I=x.length;b<I;b++){const C=x[b],D=Array.isArray(C.value)?C.value:[C.value];for(let z=0,F=D.length;z<F;z++){const O=D[z],P=g(O),N=v%A,L=N%P.boundary,H=N+L;v+=L,H!==0&&A-H<P.storage&&(v+=A-H),C.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=P.storage}}}const M=v%A;return M>0&&(v+=A-M),S.__size=v,S.__cache={},this}function g(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const S in r)i.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}class M1{constructor(t={}){const{canvas:e=Eu(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=Ze;let M=0,E=0,w=null,x=-1,b=null;const I=new se,C=new se;let D=null;const z=new Vt(0);let F=0,O=e.width,P=e.height,N=1,L=null,H=null;const k=new se(0,0,O,P),j=new se(0,0,O,P);let it=!1;const ct=new Il;let ft=!1,X=!1;const W=new Yt,J=new V,at=new se,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function Ot(){return w===null?N:1}let B=n;function $(R,q){return e.getContext(R,q)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),B===null){const q="webgl2";if(B=$(q,R),B===null)throw $(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let K,ht,rt,Ct,gt,Et,Lt,$t,U,T,Z,Q,st,nt,bt,vt,Dt,It,dt,_t,Bt,Ut,Mt,Xt;function G(){K=new P0(B),K.init(),Ut=new u1(B,K),ht=new b0(B,K,t,Ut),rt=new h1(B,K),ht.reversedDepthBuffer&&u&&rt.buffers.depth.setReversed(!0),Ct=new I0(B),gt=new Kg,Et=new f1(B,K,rt,gt,ht,Ut,Ct),Lt=new T0(v),$t=new C0(v),U=new zd(B),Mt=new y0(B,U),T=new L0(B,U,Ct,Mt),Z=new N0(B,T,U,Ct),dt=new U0(B,ht,Et),vt=new E0(gt),Q=new $g(v,Lt,$t,K,ht,Mt,vt),st=new v1(v,gt),nt=new Qg,bt=new s1(K),It=new M0(v,Lt,$t,rt,Z,d,c),Dt=new l1(v,Z,ht),Xt=new x1(B,Ct,ht,rt),_t=new S0(B,K,Ct),Bt=new D0(B,K,Ct),Ct.programs=Q.programs,v.capabilities=ht,v.extensions=K,v.properties=gt,v.renderLists=nt,v.shadowMap=Dt,v.state=rt,v.info=Ct}G();const pt=new g1(v,B);this.xr=pt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const R=K.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=K.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(O,P,!1))},this.getSize=function(R){return R.set(O,P)},this.setSize=function(R,q,tt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,P=q,e.width=Math.floor(R*N),e.height=Math.floor(q*N),tt===!0&&(e.style.width=R+"px",e.style.height=q+"px"),this.setViewport(0,0,R,q)},this.getDrawingBufferSize=function(R){return R.set(O*N,P*N).floor()},this.setDrawingBufferSize=function(R,q,tt){O=R,P=q,N=tt,e.width=Math.floor(R*tt),e.height=Math.floor(q*tt),this.setViewport(0,0,R,q)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(k)},this.setViewport=function(R,q,tt,et){R.isVector4?k.set(R.x,R.y,R.z,R.w):k.set(R,q,tt,et),rt.viewport(I.copy(k).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,q,tt,et){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,q,tt,et),rt.scissor(C.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(R){rt.setScissorTest(it=R)},this.setOpaqueSort=function(R){L=R},this.setTransparentSort=function(R){H=R},this.getClearColor=function(R){return R.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(R=!0,q=!0,tt=!0){let et=0;if(R){let Y=!1;if(w!==null){const mt=w.texture.format;Y=mt===wl||mt===Tl||mt===El}if(Y){const mt=w.texture.type,St=mt===On||mt===Ei||mt===us||mt===ds||mt===yl||mt===Sl,Pt=It.getClearColor(),Rt=It.getClearAlpha(),zt=Pt.r,Ht=Pt.g,Nt=Pt.b;St?(_[0]=zt,_[1]=Ht,_[2]=Nt,_[3]=Rt,B.clearBufferuiv(B.COLOR,0,_)):(g[0]=zt,g[1]=Ht,g[2]=Nt,g[3]=Rt,B.clearBufferiv(B.COLOR,0,g))}else et|=B.COLOR_BUFFER_BIT}q&&(et|=B.DEPTH_BUFFER_BIT),tt&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),It.dispose(),nt.dispose(),bt.dispose(),gt.dispose(),Lt.dispose(),$t.dispose(),Z.dispose(),Mt.dispose(),Xt.dispose(),Q.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",tn),pt.removeEventListener("sessionend",Ms),yn.stop()};function xt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const R=Ct.autoReset,q=Dt.enabled,tt=Dt.autoUpdate,et=Dt.needsUpdate,Y=Dt.type;G(),Ct.autoReset=R,Dt.enabled=q,Dt.autoUpdate=tt,Dt.needsUpdate=et,Dt.type=Y}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){const q=R.target;q.removeEventListener("dispose",ot),At(q)}function At(R){Wt(R),gt.remove(R)}function Wt(R){const q=gt.get(R).programs;q!==void 0&&(q.forEach(function(tt){Q.releaseProgram(tt)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,q,tt,et,Y,mt){q===null&&(q=lt);const St=Y.isMesh&&Y.matrixWorld.determinant()<0,Pt=Xn(R,q,tt,et,Y);rt.setMaterial(et,St);let Rt=tt.index,zt=1;if(et.wireframe===!0){if(Rt=T.getWireframeAttribute(tt),Rt===void 0)return;zt=2}const Ht=tt.drawRange,Nt=tt.attributes.position;let Qt=Ht.start*zt,fe=(Ht.start+Ht.count)*zt;mt!==null&&(Qt=Math.max(Qt,mt.start*zt),fe=Math.min(fe,(mt.start+mt.count)*zt)),Rt!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,Rt.count)):Nt!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Nt.count));const Te=fe-Qt;if(Te<0||Te===1/0)return;Mt.setup(Y,et,Pt,tt,Rt);let xe,me=_t;if(Rt!==null&&(xe=U.get(Rt),me=Bt,me.setIndex(xe)),Y.isMesh)et.wireframe===!0?(rt.setLineWidth(et.wireframeLinewidth*Ot()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(Y.isLine){let Ft=et.linewidth;Ft===void 0&&(Ft=1),rt.setLineWidth(Ft*Ot()),Y.isLineSegments?me.setMode(B.LINES):Y.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else Y.isPoints?me.setMode(B.POINTS):Y.isSprite&&me.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_s("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),me.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))me.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ft=Y._multiDrawStarts,be=Y._multiDrawCounts,ne=Y._multiDrawCount,en=Rt?U.get(Rt).bytesPerElement:1,Zi=gt.get(et).currentProgram.getUniforms();for(let nn=0;nn<ne;nn++)Zi.setValue(B,"_gl_DrawID",nn),me.render(Ft[nn]/en,be[nn])}else if(Y.isInstancedMesh)me.renderInstances(Qt,Te,Y.count);else if(tt.isInstancedBufferGeometry){const Ft=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,be=Math.min(tt.instanceCount,Ft);me.renderInstances(Qt,Te,be)}else me.render(Qt,Te)};function he(R,q,tt){R.transparent===!0&&R.side===Ce&&R.forceSinglePass===!1?(R.side=ke,R.needsUpdate=!0,kn(R,q,tt),R.side=bi,R.needsUpdate=!0,kn(R,q,tt),R.side=Ce):kn(R,q,tt)}this.compile=function(R,q,tt=null){tt===null&&(tt=R),p=bt.get(tt),p.init(q),y.push(p),tt.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),R!==tt&&R.traverseVisible(function(Y){Y.isLight&&Y.layers.test(q.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const et=new Set;return R.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const mt=Y.material;if(mt)if(Array.isArray(mt))for(let St=0;St<mt.length;St++){const Pt=mt[St];he(Pt,tt,Y),et.add(Pt)}else he(mt,tt,Y),et.add(mt)}),p=y.pop(),et},this.compileAsync=function(R,q,tt=null){const et=this.compile(R,q,tt);return new Promise(Y=>{function mt(){if(et.forEach(function(St){gt.get(St).currentProgram.isReady()&&et.delete(St)}),et.size===0){Y(R);return}setTimeout(mt,10)}K.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ee=null;function Mn(R){ee&&ee(R)}function tn(){yn.stop()}function Ms(){yn.start()}const yn=new rf;yn.setAnimationLoop(Mn),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(R){ee=R,pt.setAnimationLoop(R),R===null?yn.stop():yn.start()},pt.addEventListener("sessionstart",tn),pt.addEventListener("sessionend",Ms),this.render=function(R,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(q),q=pt.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,q,w),p=bt.get(R,y.length),p.init(q),y.push(p),W.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),ct.setFromProjectionMatrix(W,Wn,q.reversedDepth),X=this.localClippingEnabled,ft=vt.init(this.clippingPlanes,X),m=nt.get(R,S.length),m.init(),S.push(m),pt.enabled===!0&&pt.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&zr(mt,q,-1/0,v.sortObjects)}zr(R,q,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(L,H),Tt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,Tt&&It.addToRenderList(m,R),this.info.render.frame++,ft===!0&&vt.beginShadows();const tt=p.state.shadowsArray;Dt.render(tt,R,q),ft===!0&&vt.endShadows(),this.info.autoReset===!0&&this.info.reset();const et=m.opaque,Y=m.transmissive;if(p.setupLights(),q.isArrayCamera){const mt=q.cameras;if(Y.length>0)for(let St=0,Pt=mt.length;St<Pt;St++){const Rt=mt[St];Kt(et,Y,R,Rt)}Tt&&It.render(R);for(let St=0,Pt=mt.length;St<Pt;St++){const Rt=mt[St];ys(m,R,Rt,Rt.viewport)}}else Y.length>0&&Kt(et,Y,R,q),Tt&&It.render(R),ys(m,R,q);w!==null&&E===0&&(Et.updateMultisampleRenderTarget(w),Et.updateRenderTargetMipmap(w)),R.isScene===!0&&R.onAfterRender(v,R,q),Mt.resetDefaultState(),x=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ft===!0&&vt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function zr(R,q,tt,et){if(R.visible===!1)return;if(R.layers.test(q.layers)){if(R.isGroup)tt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(q);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||ct.intersectsSprite(R)){et&&at.setFromMatrixPosition(R.matrixWorld).applyMatrix4(W);const St=Z.update(R),Pt=R.material;Pt.visible&&m.push(R,St,Pt,tt,at.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||ct.intersectsObject(R))){const St=Z.update(R),Pt=R.material;if(et&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),at.copy(R.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),at.copy(St.boundingSphere.center)),at.applyMatrix4(R.matrixWorld).applyMatrix4(W)),Array.isArray(Pt)){const Rt=St.groups;for(let zt=0,Ht=Rt.length;zt<Ht;zt++){const Nt=Rt[zt],Qt=Pt[Nt.materialIndex];Qt&&Qt.visible&&m.push(R,St,Qt,tt,at.z,Nt)}}else Pt.visible&&m.push(R,St,Pt,tt,at.z,null)}}const mt=R.children;for(let St=0,Pt=mt.length;St<Pt;St++)zr(mt[St],q,tt,et)}function ys(R,q,tt,et){const Y=R.opaque,mt=R.transmissive,St=R.transparent;p.setupLightsView(tt),ft===!0&&vt.setGlobalState(v.clippingPlanes,tt),et&&rt.viewport(I.copy(et)),Y.length>0&&pe(Y,q,tt),mt.length>0&&pe(mt,q,tt),St.length>0&&pe(St,q,tt),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Kt(R,q,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new ci(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?Ur:On,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const mt=p.state.transmissionRenderTarget[et.id],St=et.viewport||I;mt.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);const Pt=v.getRenderTarget(),Rt=v.getActiveCubeFace(),zt=v.getActiveMipmapLevel();v.setRenderTarget(mt),v.getClearColor(z),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&It.render(tt);const Ht=v.toneMapping;v.toneMapping=Si;const Nt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ft===!0&&vt.setGlobalState(v.clippingPlanes,et),pe(R,tt,et),Et.updateMultisampleRenderTarget(mt),Et.updateRenderTargetMipmap(mt),K.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let fe=0,Te=q.length;fe<Te;fe++){const xe=q[fe],me=xe.object,Ft=xe.geometry,be=xe.material,ne=xe.group;if(be.side===Ce&&me.layers.test(et.layers)){const en=be.side;be.side=ke,be.needsUpdate=!0,Ke(me,tt,et,Ft,be,ne),be.side=en,be.needsUpdate=!0,Qt=!0}}Qt===!0&&(Et.updateMultisampleRenderTarget(mt),Et.updateRenderTargetMipmap(mt))}v.setRenderTarget(Pt,Rt,zt),v.setClearColor(z,F),Nt!==void 0&&(et.viewport=Nt),v.toneMapping=Ht}function pe(R,q,tt){const et=q.isScene===!0?q.overrideMaterial:null;for(let Y=0,mt=R.length;Y<mt;Y++){const St=R[Y],Pt=St.object,Rt=St.geometry,zt=St.group;let Ht=St.material;Ht.allowOverride===!0&&et!==null&&(Ht=et),Pt.layers.test(tt.layers)&&Ke(Pt,q,tt,Rt,Ht,zt)}}function Ke(R,q,tt,et,Y,mt){R.onBeforeRender(v,q,tt,et,Y,mt),R.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Y.onBeforeRender(v,q,tt,et,R,mt),Y.transparent===!0&&Y.side===Ce&&Y.forceSinglePass===!1?(Y.side=ke,Y.needsUpdate=!0,v.renderBufferDirect(tt,q,et,Y,R,mt),Y.side=bi,Y.needsUpdate=!0,v.renderBufferDirect(tt,q,et,Y,R,mt),Y.side=Ce):v.renderBufferDirect(tt,q,et,Y,R,mt),R.onAfterRender(v,q,tt,et,Y,mt)}function kn(R,q,tt){q.isScene!==!0&&(q=lt);const et=gt.get(R),Y=p.state.lights,mt=p.state.shadowsArray,St=Y.state.version,Pt=Q.getParameters(R,Y.state,mt,q,tt),Rt=Q.getProgramCacheKey(Pt);let zt=et.programs;et.environment=R.isMeshStandardMaterial?q.environment:null,et.fog=q.fog,et.envMap=(R.isMeshStandardMaterial?$t:Lt).get(R.envMap||et.environment),et.envMapRotation=et.environment!==null&&R.envMap===null?q.environmentRotation:R.envMapRotation,zt===void 0&&(R.addEventListener("dispose",ot),zt=new Map,et.programs=zt);let Ht=zt.get(Rt);if(Ht!==void 0){if(et.currentProgram===Ht&&et.lightsStateVersion===St)return Vn(R,Pt),Ht}else Pt.uniforms=Q.getUniforms(R),R.onBeforeCompile(Pt,v),Ht=Q.acquireProgram(Pt,Rt),zt.set(Rt,Ht),et.uniforms=Pt.uniforms;const Nt=et.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Nt.clippingPlanes=vt.uniform),Vn(R,Pt),et.needsLights=fi(R),et.lightsStateVersion=St,et.needsLights&&(Nt.ambientLightColor.value=Y.state.ambient,Nt.lightProbe.value=Y.state.probe,Nt.directionalLights.value=Y.state.directional,Nt.directionalLightShadows.value=Y.state.directionalShadow,Nt.spotLights.value=Y.state.spot,Nt.spotLightShadows.value=Y.state.spotShadow,Nt.rectAreaLights.value=Y.state.rectArea,Nt.ltc_1.value=Y.state.rectAreaLTC1,Nt.ltc_2.value=Y.state.rectAreaLTC2,Nt.pointLights.value=Y.state.point,Nt.pointLightShadows.value=Y.state.pointShadow,Nt.hemisphereLights.value=Y.state.hemi,Nt.directionalShadowMap.value=Y.state.directionalShadowMap,Nt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Nt.spotShadowMap.value=Y.state.spotShadowMap,Nt.spotLightMatrix.value=Y.state.spotLightMatrix,Nt.spotLightMap.value=Y.state.spotLightMap,Nt.pointShadowMap.value=Y.state.pointShadowMap,Nt.pointShadowMatrix.value=Y.state.pointShadowMatrix),et.currentProgram=Ht,et.uniformsList=null,Ht}function kr(R){if(R.uniformsList===null){const q=R.currentProgram.getUniforms();R.uniformsList=ao.seqWithValue(q.seq,R.uniforms)}return R.uniformsList}function Vn(R,q){const tt=gt.get(R);tt.outputColorSpace=q.outputColorSpace,tt.batching=q.batching,tt.batchingColor=q.batchingColor,tt.instancing=q.instancing,tt.instancingColor=q.instancingColor,tt.instancingMorph=q.instancingMorph,tt.skinning=q.skinning,tt.morphTargets=q.morphTargets,tt.morphNormals=q.morphNormals,tt.morphColors=q.morphColors,tt.morphTargetsCount=q.morphTargetsCount,tt.numClippingPlanes=q.numClippingPlanes,tt.numIntersection=q.numClipIntersection,tt.vertexAlphas=q.vertexAlphas,tt.vertexTangents=q.vertexTangents,tt.toneMapping=q.toneMapping}function Xn(R,q,tt,et,Y){q.isScene!==!0&&(q=lt),Et.resetTextureUnits();const mt=q.fog,St=et.isMeshStandardMaterial?q.environment:null,Pt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cr,Rt=(et.isMeshStandardMaterial?$t:Lt).get(et.envMap||St),zt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Ht=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Nt=!!tt.morphAttributes.position,Qt=!!tt.morphAttributes.normal,fe=!!tt.morphAttributes.color;let Te=Si;et.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Te=v.toneMapping);const xe=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,me=xe!==void 0?xe.length:0,Ft=gt.get(et),be=p.state.lights;if(ft===!0&&(X===!0||R!==b)){const Ge=R===b&&et.id===x;vt.setState(et,R,Ge)}let ne=!1;et.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==be.state.version||Ft.outputColorSpace!==Pt||Y.isBatchedMesh&&Ft.batching===!1||!Y.isBatchedMesh&&Ft.batching===!0||Y.isBatchedMesh&&Ft.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ft.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ft.instancing===!1||!Y.isInstancedMesh&&Ft.instancing===!0||Y.isSkinnedMesh&&Ft.skinning===!1||!Y.isSkinnedMesh&&Ft.skinning===!0||Y.isInstancedMesh&&Ft.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ft.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ft.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ft.instancingMorph===!1&&Y.morphTexture!==null||Ft.envMap!==Rt||et.fog===!0&&Ft.fog!==mt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==vt.numPlanes||Ft.numIntersection!==vt.numIntersection)||Ft.vertexAlphas!==zt||Ft.vertexTangents!==Ht||Ft.morphTargets!==Nt||Ft.morphNormals!==Qt||Ft.morphColors!==fe||Ft.toneMapping!==Te||Ft.morphTargetsCount!==me)&&(ne=!0):(ne=!0,Ft.__version=et.version);let en=Ft.currentProgram;ne===!0&&(en=kn(et,q,Y));let Zi=!1,nn=!1,Vr=!1;const Ee=en.getUniforms(),un=Ft.uniforms;if(rt.useProgram(en.program)&&(Zi=!0,nn=!0,Vr=!0),et.id!==x&&(x=et.id,nn=!0),Zi||b!==R){rt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Ee.setValue(B,"projectionMatrix",R.projectionMatrix),Ee.setValue(B,"viewMatrix",R.matrixWorldInverse);const Je=Ee.map.cameraPosition;Je!==void 0&&Je.setValue(B,J.setFromMatrixPosition(R.matrixWorld)),ht.logarithmicDepthBuffer&&Ee.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ee.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,nn=!0,Vr=!0)}if(Y.isSkinnedMesh){Ee.setOptional(B,Y,"bindMatrix"),Ee.setOptional(B,Y,"bindMatrixInverse");const Ge=Y.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ee.setValue(B,"boneTexture",Ge.boneTexture,Et))}Y.isBatchedMesh&&(Ee.setOptional(B,Y,"batchingTexture"),Ee.setValue(B,"batchingTexture",Y._matricesTexture,Et),Ee.setOptional(B,Y,"batchingIdTexture"),Ee.setValue(B,"batchingIdTexture",Y._indirectTexture,Et),Ee.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Ee.setValue(B,"batchingColorTexture",Y._colorsTexture,Et));const dn=tt.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&dt.update(Y,tt,en),(nn||Ft.receiveShadow!==Y.receiveShadow)&&(Ft.receiveShadow=Y.receiveShadow,Ee.setValue(B,"receiveShadow",Y.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(un.envMap.value=Rt,un.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&q.environment!==null&&(un.envMapIntensity.value=q.environmentIntensity),nn&&(Ee.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&Yi(un,Vr),mt&&et.fog===!0&&st.refreshFogUniforms(un,mt),st.refreshMaterialUniforms(un,et,N,P,p.state.transmissionRenderTarget[R.id]),ao.upload(B,kr(Ft),un,Et)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ao.upload(B,kr(Ft),un,Et),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ee.setValue(B,"center",Y.center),Ee.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Ee.setValue(B,"normalMatrix",Y.normalMatrix),Ee.setValue(B,"modelMatrix",Y.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){const Ge=et.uniformsGroups;for(let Je=0,Lo=Ge.length;Je<Lo;Je++){const Pi=Ge[Je];Xt.update(Pi,en),Xt.bind(Pi,en)}}return en}function Yi(R,q){R.ambientLightColor.needsUpdate=q,R.lightProbe.needsUpdate=q,R.directionalLights.needsUpdate=q,R.directionalLightShadows.needsUpdate=q,R.pointLights.needsUpdate=q,R.pointLightShadows.needsUpdate=q,R.spotLights.needsUpdate=q,R.spotLightShadows.needsUpdate=q,R.rectAreaLights.needsUpdate=q,R.hemisphereLights.needsUpdate=q}function fi(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(R,q,tt){const et=gt.get(R);et.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),gt.get(R.texture).__webglTexture=q,gt.get(R.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:tt,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,q){const tt=gt.get(R);tt.__webglFramebuffer=q,tt.__useDefaultFramebuffer=q===void 0};const Co=B.createFramebuffer();this.setRenderTarget=function(R,q=0,tt=0){w=R,M=q,E=tt;let et=!0,Y=null,mt=!1,St=!1;if(R){const Rt=gt.get(R);if(Rt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(B.FRAMEBUFFER,null),et=!1;else if(Rt.__webglFramebuffer===void 0)Et.setupRenderTarget(R);else if(Rt.__hasExternalTextures)Et.rebindTextures(R,gt.get(R.texture).__webglTexture,gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Nt=R.depthTexture;if(Rt.__boundDepthTexture!==Nt){if(Nt!==null&&gt.has(Nt)&&(R.width!==Nt.image.width||R.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Et.setupDepthRenderbuffer(R)}}const zt=R.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(St=!0);const Ht=gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ht[q])?Y=Ht[q][tt]:Y=Ht[q],mt=!0):R.samples>0&&Et.useMultisampledRTT(R)===!1?Y=gt.get(R).__webglMultisampledFramebuffer:Array.isArray(Ht)?Y=Ht[tt]:Y=Ht,I.copy(R.viewport),C.copy(R.scissor),D=R.scissorTest}else I.copy(k).multiplyScalar(N).floor(),C.copy(j).multiplyScalar(N).floor(),D=it;if(tt!==0&&(Y=Co),rt.bindFramebuffer(B.FRAMEBUFFER,Y)&&et&&rt.drawBuffers(R,Y),rt.viewport(I),rt.scissor(C),rt.setScissorTest(D),mt){const Rt=gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+q,Rt.__webglTexture,tt)}else if(St){const Rt=q;for(let zt=0;zt<R.textures.length;zt++){const Ht=gt.get(R.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,Ht.__webglTexture,tt,Rt)}}else if(R!==null&&tt!==0){const Rt=gt.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,tt)}x=-1},this.readRenderTargetPixels=function(R,q,tt,et,Y,mt,St,Pt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt){rt.bindFramebuffer(B.FRAMEBUFFER,Rt);try{const zt=R.textures[Pt],Ht=zt.format,Nt=zt.type;if(!ht.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=R.width-et&&tt>=0&&tt<=R.height-Y&&(R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(q,tt,et,Y,Ut.convert(Ht),Ut.convert(Nt),mt))}finally{const zt=w!==null?gt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(B.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(R,q,tt,et,Y,mt,St,Pt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt)if(q>=0&&q<=R.width-et&&tt>=0&&tt<=R.height-Y){rt.bindFramebuffer(B.FRAMEBUFFER,Rt);const zt=R.textures[Pt],Ht=zt.format,Nt=zt.type;if(!ht.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,mt.byteLength,B.STREAM_READ),R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Pt),B.readPixels(q,tt,et,Y,Ut.convert(Ht),Ut.convert(Nt),0);const fe=w!==null?gt.get(w).__webglFramebuffer:null;rt.bindFramebuffer(B.FRAMEBUFFER,fe);const Te=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Tu(B,Te,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,mt),B.deleteBuffer(Qt),B.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,q=null,tt=0){const et=Math.pow(2,-tt),Y=Math.floor(R.image.width*et),mt=Math.floor(R.image.height*et),St=q!==null?q.x:0,Pt=q!==null?q.y:0;Et.setTexture2D(R,0),B.copyTexSubImage2D(B.TEXTURE_2D,tt,0,0,St,Pt,Y,mt),rt.unbindTexture()};const Po=B.createFramebuffer(),_f=B.createFramebuffer();this.copyTextureToTexture=function(R,q,tt=null,et=null,Y=0,mt=null){mt===null&&(Y!==0?(_s("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=Y,Y=0):mt=0);let St,Pt,Rt,zt,Ht,Nt,Qt,fe,Te;const xe=R.isCompressedTexture?R.mipmaps[mt]:R.image;if(tt!==null)St=tt.max.x-tt.min.x,Pt=tt.max.y-tt.min.y,Rt=tt.isBox3?tt.max.z-tt.min.z:1,zt=tt.min.x,Ht=tt.min.y,Nt=tt.isBox3?tt.min.z:0;else{const dn=Math.pow(2,-Y);St=Math.floor(xe.width*dn),Pt=Math.floor(xe.height*dn),R.isDataArrayTexture?Rt=xe.depth:R.isData3DTexture?Rt=Math.floor(xe.depth*dn):Rt=1,zt=0,Ht=0,Nt=0}et!==null?(Qt=et.x,fe=et.y,Te=et.z):(Qt=0,fe=0,Te=0);const me=Ut.convert(q.format),Ft=Ut.convert(q.type);let be;q.isData3DTexture?(Et.setTexture3D(q,0),be=B.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Et.setTexture2DArray(q,0),be=B.TEXTURE_2D_ARRAY):(Et.setTexture2D(q,0),be=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,q.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,q.unpackAlignment);const ne=B.getParameter(B.UNPACK_ROW_LENGTH),en=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zi=B.getParameter(B.UNPACK_SKIP_PIXELS),nn=B.getParameter(B.UNPACK_SKIP_ROWS),Vr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,xe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,xe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,zt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Nt);const Ee=R.isDataArrayTexture||R.isData3DTexture,un=q.isDataArrayTexture||q.isData3DTexture;if(R.isDepthTexture){const dn=gt.get(R),Ge=gt.get(q),Je=gt.get(dn.__renderTarget),Lo=gt.get(Ge.__renderTarget);rt.bindFramebuffer(B.READ_FRAMEBUFFER,Je.__webglFramebuffer),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let Pi=0;Pi<Rt;Pi++)Ee&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.get(R).__webglTexture,Y,Nt+Pi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.get(q).__webglTexture,mt,Te+Pi)),B.blitFramebuffer(zt,Ht,St,Pt,Qt,fe,St,Pt,B.DEPTH_BUFFER_BIT,B.NEAREST);rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||R.isRenderTargetTexture||gt.has(R)){const dn=gt.get(R),Ge=gt.get(q);rt.bindFramebuffer(B.READ_FRAMEBUFFER,Po),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,_f);for(let Je=0;Je<Rt;Je++)Ee?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,Y,Nt+Je):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,Y),un?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,mt,Te+Je):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,mt),Y!==0?B.blitFramebuffer(zt,Ht,St,Pt,Qt,fe,St,Pt,B.COLOR_BUFFER_BIT,B.NEAREST):un?B.copyTexSubImage3D(be,mt,Qt,fe,Te+Je,zt,Ht,St,Pt):B.copyTexSubImage2D(be,mt,Qt,fe,zt,Ht,St,Pt);rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(be,mt,Qt,fe,Te,St,Pt,Rt,me,Ft,xe.data):q.isCompressedArrayTexture?B.compressedTexSubImage3D(be,mt,Qt,fe,Te,St,Pt,Rt,me,xe.data):B.texSubImage3D(be,mt,Qt,fe,Te,St,Pt,Rt,me,Ft,xe):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,mt,Qt,fe,St,Pt,me,Ft,xe.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,mt,Qt,fe,xe.width,xe.height,me,xe.data):B.texSubImage2D(B.TEXTURE_2D,mt,Qt,fe,St,Pt,me,Ft,xe);B.pixelStorei(B.UNPACK_ROW_LENGTH,ne),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,en),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zi),B.pixelStorei(B.UNPACK_SKIP_ROWS,nn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Vr),mt===0&&q.generateMipmaps&&B.generateMipmap(be),rt.unbindTexture()},this.initRenderTarget=function(R){gt.get(R).__webglFramebuffer===void 0&&Et.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Et.setTextureCube(R,0):R.isData3DTexture?Et.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Et.setTexture2DArray(R,0):Et.setTexture2D(R,0),rt.unbindTexture()},this.resetState=function(){M=0,E=0,w=null,rt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}const{sin:Gt,cos:Me,PI:ve}=Math,{lerp:on,clamp:xi,smoothstep:Xl}=hs,xn=(i=0,t=0,e=0)=>new V(i,t,e),te=(i=0,t=0,e=0)=>new wi().setFromEuler(new Bn(i,t,e,"YXZ")),y1=xn(0,1,0),Ie=16719934,An=10487590,ql=16729663,ge=789016,br=1907244,vi=2828606,Jn=4670552,Oi=12634073,ri=16776191,Rn=16697484;function S1(){return new He({vertexColors:!0,side:Ce,vertexShader:`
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
      }`})}class Ye{p=[];c=[];i=[];add(t,e,n,r){this.p.push(t,e,n);const s=new Vt(r);this.c.push(s.r,s.g,s.b)}grid(t,e,n){const r=this.p.length/3;for(let s=0;s<=e;s++)for(let o=0;o<=t;o++){const a=r+s*(t+1)+o;n(o/t,s/e,o,s),o<t&&s<e&&this.i.push(a,a+1,a+t+1,a+1,a+t+2,a+t+1)}}shape(t,e,n=14){this.grid(n,e.length-1,(r,s,o,a)=>{const[c,l,f=l,h=0,u=t,d=0]=e[a];this.add(d+l*Gt(2*ve*r),c,h+f*Me(2*ve*r),u)})}line(t,e,n,r){const s=xn(...t),o=xn(...e).sub(s),a=xn(0,0,1).cross(o);a.lengthSq()<1e-9&&a.set(1,0,0),a.normalize().multiplyScalar(n);const c=a.clone().cross(o).normalize().multiplyScalar(n);this.grid(6,1,(l,f)=>{const h=s.clone().addScaledVector(o,f).addScaledVector(a,Gt(2*ve*l)).addScaledVector(c,Me(2*ve*l));this.add(h.x,h.y,h.z,r)})}block(t,e,n,r,s,o,a,c=0){const l=new Ci(r,s,o).rotateZ(c).translate(t,e,n),f=this.p.length/3;for(let h=0;h<l.attributes.position.count;h++)this.add(...xn().fromBufferAttribute(l.attributes.position,h).toArray(),a);for(const h of l.index.array)this.i.push(f+h);l.dispose()}mount(t,e){const n=new Se;n.setAttribute("position",new jt(this.p,3)),n.setAttribute("color",new jt(this.c,3)),n.setIndex(this.i),n.computeVertexNormals();const r=new _e(n,e);return r.castShadow=!0,t.add(r),r}}function b1(){const i=new Ye;i.shape(16768972,[[-.133,.018,.03,-.048],[-.11,.058,.066,-.035],[-.055,.096,.097,-.02],[.015,.111,.11,-.01],[.111,.091,.097],[.145,.015]]),i.shape(br,[[-.14,.031,.048,-.046],[-.096,.086,.096,-.024,ge],[-.054,.103,.117,-.016],[-.046,.104,.113,-.016,ge]]);for(const t of[-1,1]){for(let e=0;e<2;e++)i.line([t*(.042+.016*e),-.097,-.109+.011*e],[t*(.057+.016*e),-.066,-.111+.011*e],.003,Ie);i.grid(9,2,(e,n)=>{const r=.013+.071*e;i.add(r*t,-.017+.021*e+(.024*n-.017)*Gt(ve*e),-.129+.019*e*e,n===1?14147838:ri)});for(const[e,n,r]of[[.013,-.131,5244961],[.0105,-.132,ql],[.0055,-.133,ge]])i.grid(14,1,(s,o)=>i.add(t*.042+e*Gt(ve*2*s)*o,-.011+e*Me(ve*2*s)*o,n,r));i.block(t*.036,-.006,-.134,.006,.006,.001,ri),i.line([t*.014,-.012,-.131],[t*.044,.002,-.133],.003,ge),i.line([t*.044,.002,-.133],[t*.087,.011,-.117],.005,ge),i.line([t*.076,.009,-.119],[t*.098,.019,-.1],.003,ge),i.line([t*.018,.016,-.121],[t*.077,.03,-.105],.003,ge)}i.hairStart=i.p.length/3,i.shape(14082028,[[.04,.132,.134,.01],[.108,.116,.121,.009],[.153,.074,.079],[.168,0]],28);for(let t=0;t<28;t++){const e=(t-14)*ve/14,n=Math.abs(e)>2.14,r=Math.abs(e)>1.22,s=(n?.034:r?-.153:-.135)+.026*Gt(t*4.85),o=[16185599,14476799,ri,12766697][t%4];i.grid(4,9,(a,c)=>{const l=1-c,f=e+(a-.5)*.38*Math.min(c*4+.015,1)+.14*l*l+.08*Gt(t*4)*l,h=Math.sin(Math.min(l*2.76,1.56))*(.137+.012*Gt(ve*a)+.004*Gt(t*2))+l**6*(n?0:.025),u=.167+(s-.167)*(1-Me(ve*.5*l)),d=c<.15?8359862:c<.25?12306146:c>.45&&c<.65?ri:o;i.add(h*Gt(f),u,.008+h*1.07*Me(f),d)})}for(const t of[-1,1])for(let e=0;e<4;e++)i.grid(3,9,(n,r)=>{const s=.062+e*.013+r*(.018+e*.004)+.019*Gt(r*ve),o=(n-.5)*.043*Gt(r*ve)**.73;i.add(t*(s+o),.136-r*(.237-.016*e),-.132+.018*e+.05*(r-.44)**2+.016*o+.096*(1-r)**3,n===0?10136009:r>.8?12831973:ri)});for(let t=0;t<12;t++){const e=t%2?1:-1;i.grid(2,10,(n,r)=>{const s=.73+1.05*r+.19*Gt(t*1.47),o=(n-.5)*.046*(.005+Gt(r*ve)),a=.15*Gt(s)+.015*Me(t*3.3)+r**3*(e<0?.071:.025),c=.15-.26*r+.035*Gt(t*5.11)*r,l=.116*Me(s)+.046*Me(t*.89)+.077*r;i.add(e*(a+o*.47),c+o*.38,l+o*(1-.48*r),n===.5?ri:12239583)})}for(let t=0;t<2;t++)i.line([.134,.039+.026*t,-.079],[.153,.018+.023*t,.029],.008,t?ge:Rn);return i}function E1(i,t){for(let e=0;e<12;e++){const n=e*ve/6;i.grid(2,4,(r,s)=>{const o=.004+.037*s,a=(r-.5)*.012*Gt(ve*s),c=t*.92+(Me(n)*o-Gt(n)*a)/.079,l=-.053+Gt(n)*o+Me(n)*a,f=l<-.057?.08+.12*(l+.057):.08+.14*(l+.057);i.add(Gt(c)*f,l,Me(c)*f,r===.5?15054712:8804156)})}}function T1(){const i=new In,t={},e=S1();function n(m,p,S,y,v=0){const A=new In;return A.name=m,p.add(A),A.position.set(S,y,v),t[m]=A}const r=n("hips",i,0,.969),s=n("spine",r,0,.074),o=n("chest",s,0,.17),a=n("head",o,0,.421,-.013),c=b1(),l=c.mount(a,e).geometry.attributes.position,f=l.array.slice(),h=c.hairStart;l.setUsage(Pr);function u(m,p,S){for(let y=h;y<l.count;y++){const v=f[y*3],A=f[y*3+1],M=f[y*3+2],E=xi((.104-A)*4.4,0,1)**2,w=Gt(m*5+v*14+M*8);l.setXYZ(y,v+E*(.015*w-.024*p-.057*S),A+E*(.026*p+.008*w+.034*Math.abs(S)),M+E*(.032*p+.018*w))}l.needsUpdate=!0}const d=new Ye;d.shape(br,[[-.067,.119,.083],[-.015,.173,.115],[.07,.157,.103],[.155,.12,.084]]),d.shape(ge,[[.032,.174,.12],[.084,.165,.116],[.091,.154,.105,0,Jn]]),d.block(0,.056,-.119,.076,.04,.014,Oi),d.block(.108,.019,.101,.086,.089,.052,ge),d.block(.108,.041,.13,.084,.025,.01,Jn),d.block(.108,.021,.137,.019,.02,.01,Ie);for(const m of[-1,1])d.block(.06*m,.058,.116,.012,.067,.015,An);d.mount(r,e);const _=new Ye;_.shape(ge,[[-.071,.141,.101],[.012,.121,.085],[.203,.16,.11]]),_.shape(vi,[[.026,.148,.101,0,ge],[.035,.148,.105,0,Ie],[.049,.159,.112,0,ge],[.065,.169,.118],[.093,.15,.111],[.166,.147,.103],[.24,.129,.084]]),_.mount(s,e);const g=new Ye;g.shape(vi,[[-.1,.143,.108],[-.027,.16,.114],[.057,.189,.139,-.013],[.123,.208,.132,-.009],[.195,.215,.103],[.226,.167,.094],[.26,.1,.071]]),g.shape(ge,[[.188,.166,.116],[.232,.139,.123],[.287,.128,.117],[.293,.115,.107,0,Jn]]),g.shape(An,[[.199,.11,.119],[.23,.148,.145,0,Ie],[.251,.156,.136],[.277,.143,.135,0,Ie],[.3,.14,.136,0,ql],[.316,.097,.102,0,An],[.325,.065,.071]]),g.line([0,-.08,-.116],[0,.065,-.152],.006,Oi),g.line([0,.065,-.152],[0,.213,-.11],.006,Oi),g.grid(32,1,(m,p)=>{const S=2*ve*(.87*m+.08),y=.057+.011*p;g.add(Gt(S)*y,.083+Me(S)*y,.13,Ie)});for(let m=-1;m<2;m++)g.line([-.037+.023*m,.025,.137],[.037+.023*m,.14,.136],.005,m===0?ri:Oi);for(const m of[-1,1]){g.line([m*.087,.197,.094],[m*.205,.193,.059],.012,Ie),g.line([m*.147,.17,.079],[m*.072,-.053,.101],.008,ge),g.line([m*.14,.18,.082],[m*.068,-.061,.106],.003,Rn),g.line([m*.057,-.01,.112],[m*.172,.018,.065],.0035,An);for(let p=0;p<3;p++)g.block(m*(.13+p*.019),.174,.081-p*.012,.012,.018,.012,Rn,.26*m);g.line([m*.142,.162,-.091],[m*.094,.059,-.145],.011,ge),g.line([m*.088,.037,-.148],[m*.043,-.03,-.121],.004,Rn),g.line([m*.113,.148,.097],[m*.114,.044,.104],.005,Jn),g.line([m*.119,.121,-.113],[m*.061,.042,-.148],.007,An)}g.mount(o,e);for(const m of[-1,1]){const p=m===1?"right":"left",S=n(p+"UpperLeg",r,m*.092,-.009),y=n(p+"LowerLeg",S,0,-.425),v=n(p+"Foot",y,0,-.432),A=n(p+"UpperArm",o,m*.21,.174),M=n(p+"LowerArm",A,0,-.291),E=n(p+"Hand",M,0,-.262),w=new Ye;w.shape(br,[[-.462,0],[-.429,.061,.066],[-.361,.069,.078],[-.319,.082,.081],[-.303,.072,.084],[-.175,.088,.1],[-.072,.089,.107],[0,.085,.091],[.028,.034]]);for(const z of[-.235,-.117])w.shape(ge,[[z,.09,.105],[z+.029,.092,.107]]);w.block(m*.09,-.159,.02,.051,.139,.109,vi),w.block(m*.112,-.115,.02,.015,.042,.104,ge),w.block(m*.112,-.158,.078,.02,.054,.008,m===1?Ie:Oi),w.line([.067*m,-.293,.045],[.056*m,-.403,.037],.006,An),w.mount(S,e);const x=new Ye;x.shape(ge,[[-.461,.048],[-.394,.051,.058],[-.361,.055,.057,0,Jn],[-.343,.049,.057],[-.244,.059,.073,.009],[-.142,.071,.079,.008,vi],[-.057,.063,.072],[0,.06,.067],[.038,.035]]),x.shape(Jn,[[-.157,.077,.089,.006],[-.127,.077,.09,.006],[-.118,.072,.083,.006,ge]]),x.line([0,-.321,.063],[0,-.131,.099],.009,Ie),x.block(0,-.026,-.071,.09,.11,.024,vi),x.mount(y,e);const b=new Ye;b.shape(ge,[[-.102,.061,.129,-.052],[-.089,.067,.134,-.052,An],[-.078,.067,.135,-.052],[-.04,.067,.125,-.052,vi],[.007,.057,.073,-.011],[.063,.055,.056]]),b.block(0,-.052,.071,.082,.021,.012,Ie),b.mount(v,e);const I=new Ye;I.shape(vi,[[-.325,.049],[-.294,.056,.069],[-.268,.074,.072],[-.243,.066,.067],[-.217,.071,.076],[-.138,.061,.065],[-.057,.076,.076],[.004,.083,.077],[.045,.066,.062],[.066,.033],[.07,0]]),I.shape(m===1?ge:An,[[-.181,.069,.073],[-.124,.068,.072]]),I.line([m*.019,.033,.074],[m*.022,-.134,.064],.006,Ie),I.block(m*.069,-.151,0,.014,.024,.055,Oi),E1(I,m),I.mount(A,e);const C=new Ye;C.shape(ge,[[-.276,.037],[-.225,.047,.045],[-.194,.042],[-.142,.055,.05],[-.085,.059,.063,0,Jn],[-.036,.068],[.015,.047]]),C.shape(m===1?Ie:Jn,[[-.239,.045,.046],[-.22,.049,.049]]),C.line([m*.034,-.187,.032],[m*.043,-.063,.051],.008,m===1?Ie:Oi),C.mount(M,e);const D=new Ye;D.shape(br,[[-.106,.027,.031],[-.087,.043,.051],[-.036,.043,.056],[.016,.033,.035]],9);for(let z=0;z<3;z++)D.block(m*.039,-.071+z*.019,-.002,.009,.009,.059,Jn);D.mount(E,e)}return{body:i,b:t,clothMat:e,flutter:u}}function w1(i,t){const e=new In;i.add(e);const n=new Ye;n.shape(ge,[[-.225,0],[-.223,.024,.024,0,Rn],[-.197,.023],[-.186,.021],[.082,.021],[.094,.024,.024,0,Rn],[.104,.024]]);for(let c=0;c<11;c++){const l=-.194+.024*c;for(const f of[-1,1])n.grid(12,1,(h,u)=>{const d=h*2*ve;n.add(.023*Gt(d),l+.013*Gt(2*d)*f+.006*u,.023*Me(d),f===1?Ie:9777729)})}n.shape(br,[[.1,.034],[.109,.097,.088],[.115,.105,.095,0,Rn],[.126,.105,.095,0,Rn],[.132,.097,.088],[.137,.035,.029,0,ge],[.178,.033,.022,0,Rn]],24);for(let c=0;c<12;c++){const l=c*ve/6;n.line([.041*Me(l),.137,.033*Gt(l)],[.089*Me(l),.135,.078*Gt(l)],.005,Rn)}n.mount(e,t);const r=(c,l,f)=>{const h=new Ye;for(const d of[-1,1])h.grid(7,28,(_,g,m,p)=>{const S=.155+1.305*g,y=(.074-.021*g)*(1-Xl(g,.93,1)),v=-.071*S*S+(_-.5)*y*c+.002*Gt(g*31)*(m===5),A=[6230566,16740472,10684195,16258361,16722228,16752271,ri,16774084][m];h.add(v,S,d*.015*c*Gt(_*ve)*(p===28?0:1),l||A)});const u=h.mount(e,f);u.castShadow=!l},s=new fn({vertexColors:!0,side:Ce,toneMapped:!1});r(1,null,s);const o=e.children.at(-1).geometry.attributes.color,a=o.array.slice();o.setUsage(Pr);for(const c of[1.8,3.2])r(c,Ie,new fn({vertexColors:!0,side:Ce,toneMapped:!1,transparent:!0,opacity:.32/c,blending:Fn,depthWrite:!1,forceSinglePass:!0}));return e.userData.shine=(c,l)=>{const f=c*.48%1.54-.23;for(let h=0;h<o.count;h++){const u=Math.floor(h/8)%29/28,d=xi(1-Math.abs(f-u-.006*(h%8))*12,0,1)**2+.56*l;o.setXYZ(h,a[h*3]+d,a[h*3+1]+.92*d,a[h*3+2]+.88*d)}o.needsUpdate=!0,e.children.at(-1).material.opacity=.095+.24*l},e}function A1(i,t){const e=new Ye,n=[13935717,ge,vi,2367544,br,ge,An,Ie];for(let c=0;c<2;c++)e.grid(7,10,(l,f,h,u)=>{e.add(0,0,0,u===9?An:u===10?Rn:n[h])});const r=e.mount(i,t);r.frustumCulled=!1;const s=r.geometry,o=s.attributes.position;o.setUsage(Pr);const a=xn();return(c,l,f,h,u)=>{for(let d=0;d<2;d++)for(let _=0;_<=10;_++){const g=d?1:-1,m=_*.1,p=Gt(l*5+m*6+g*.83);for(let S=0;S<8;S++){const y=[0,.027,.23,.48,.73,.9,.95,1][S],v=m*(.27+.125*(1-y)+.075*(1-d)),A=g*(.014+.161*y+m*(.04+.055*y+p*.024))+.24*h*m,M=.128-.086*y*y+v*(.33+.14*p+.71*f+.43*Math.abs(h)),E=.064-v*(.98-.36*f-.3*Math.abs(h))-.013*Gt(y*8+m*3);a.set(A,E,M).applyQuaternion(c.quaternion).add(c.position),o.setXYZ(d*88+_*8+S,a.x,Math.max(u+.013,a.y),a.z)}}o.needsUpdate=!0,s.computeVertexNormals()}}function R1(i,t,e){const n=new Ye,r=24;n.grid(4,r,(c,l,f)=>n.add(0,0,0,[An,Ie,ql,Ie,15140647][f]));const s=n.mount(i,t);s.frustumCulled=!1;const o=s.geometry,a=o.attributes.position;return a.setUsage(Pr),(c,l,f,h,u,d)=>{for(let _=0;_<=r;_++){const g=_/r,m=l*4.7-g*6+(e?1.8:0),p=g*(e?.76:1.12),S=Gt(m)*.73-.48,y=Gt(m*.67)*.16+Gt(m*1.3)*.12;for(let v=0;v<=4;v++){const A=(v-2)*(e?.023:.039)*(1-.36*g),M=p+(v-2)*.022*g**9,E=c.x+M*((e?-.58:-.88)+y+.38*f+.18*h),w=c.y+M*(.17*Gt(m)+.08*Me(m*.65)-.49*g+.52*f+(e?-.12:.08)+.27*h),x=c.z+M*(.53+.65*f+.11*Me(m*.8)+.21*h),b=Gt(d*.5)*(2.74-2.13*g),I=E-c.x+A*Gt(S),C=x-c.z+A*Gt(S)+.016*Gt(v*ve/4),D=Xl(u,.22,.78);a.setXYZ(_*5+v,c.x+I*Me(b)+C*Gt(b),Math.max(u+.014+.004*v,w+A*Me(S)),c.z+C*Me(b)-I*Gt(b)+D*A)}}a.needsUpdate=!0,o.computeVertexNormals()}}function C1(i){const r=new Ye,s=[.32,.81,1.32,1.46].map(u=>({height:u,curve:new cd(Array.from({length:9},()=>xn()),!1,"catmullrom",.5)}));r.grid(3,32,(u,d)=>r.add(0,0,0,ri));const o=r.mount(i,new fn({vertexColors:!0,transparent:!0,toneMapped:!1,depthWrite:!1,side:Ce,blending:Fn,forceSinglePass:!0}));o.frustumCulled=!1,o.visible=!1;const a=o.geometry.attributes.position,c=new Ve(new Float32Array(a.count*4),4);o.geometry.setAttribute("color",c);const l=xn(),f=[0,.065,.48,.78];let h=!1;return(u,d,_)=>{if(!d){h=!1,o.material.opacity*=Math.exp(-_*26),o.material.opacity<.035&&(o.visible=!1);return}o.material.opacity=1,o.visible=!0;for(let g=0;g<4;g++){const{height:m,curve:p}=s[g],S=p.points,y=S.pop();if(y.set(-.071*m*m,m,0).applyQuaternion(u.quaternion).add(u.position),!h)for(const v of S)v.copy(y);S.unshift(y);for(let v=0;v<=32;v++){const A=v/32,M=v*4+g;p.getPoint(A,l),a.setXYZ(M,l.x,l.y,l.z);const E=f[g]*(1-A)**1.4*Math.exp(-A*_*58);c.setXYZW(M,1,g===3?.67:.028,g===3?.57:.13,E)}}h=!0,a.needsUpdate=c.needsUpdate=!0}}async function P1(i){if(!i||!/\.vrm$/i.test(i.name))throw Error("VRoid Studio から書き出した .vrm を選択してください。");if(i.size>100*1024*1024)throw Error("100 MB 以下の VRM を選択してください。");const t=await i.arrayBuffer(),e=new DataView(t);if(t.byteLength<20||e.getUint32(0,!0)!==1179937895||e.getUint32(4,!0)!==2||e.getUint32(8,!0)!==t.byteLength||e.getUint32(16,!0)!==1313821514)throw Error("有効な VRM ファイルを選択してください。");let n;try{n=JSON.parse(new TextDecoder().decode(new Uint8Array(t,20,e.getUint32(12,!0))))}catch{throw Error("VRM ファイルのヘッダーを確認できません。")}if(!n.extensions?.VRM&&!n.extensions?.VRMC_vrm)throw Error("VRM 0.x または 1.0 のモデルが必要です。");if([...n.buffers||[],...n.images||[]].some(y=>y.uri&&!y.uri.startsWith("data:")))throw Error("外部の素材を参照しているモデルは読み込めません。");const[{GLTFLoader:r},{VRMLoaderPlugin:s,VRMUtils:o}]=await Promise.all([Zl(()=>import("./GLTFLoader-BRTMhCzE.js"),__vite__mapDeps([0,1,2]),import.meta.url),Zl(()=>import("./three-vrm.module-hD4hh-Wy.js"),__vite__mapDeps([3,1,2]),import.meta.url)]),a=new nf;a.setURLModifier(y=>{if(!/^(blob:|data:)/.test(y))throw Error("外部ファイルは読み込めません。");return y});const c=new r(a);c.register(y=>new s(y));let l;try{l=await c.parseAsync(t,"")}catch{throw Error("VRM を読み込めません。書き出し設定を確認してください。")}const f=l.userData.vrm;if(!f?.humanoid)throw o.deepDispose(l.scene),Error("人型のボーンが見つかりません。");const h=f.scene,u=y=>f.humanoid.getNormalizedBoneNode(y),d=["hips","spine","chest","head"];for(const y of["left","right"])for(const v of["UpperArm","LowerArm","Hand","UpperLeg","LowerLeg","Foot"])d.push(y+v);const _=Object.fromEntries(d.map(y=>[y,u(y)])),g=()=>{h.removeFromParent(),o.deepDispose(h)};if(d.some(y=>!_[y]&&y!=="chest"))throw g(),Error("アバターに必要な関節が不足しています。");const m=_.head.getWorldPosition(xn()).y;if(!Number.isFinite(m)||m<.01)throw g(),Error("モデルの高さを取得できません。");const p=1.634/m,S=f.meta.metaVersion!=="0";S&&(h.rotation.y=ve),h.scale.setScalar(p),h.traverse(y=>{y.isMesh&&(y.frustumCulled=!1,y.castShadow=!0)});for(const y of["Index","Middle","Ring","Little"])for(const v of["Proximal","Intermediate","Distal"]){const A=u("right"+y+v);A&&(A.rotation.z=S?1.06:-1.06)}return{body:h,b:_,vrm:f,scale:p,flip:S,dispose:g}}function L1(){const i=new In,t=T1();i.add(t.body);const e=[!1,!0].map(v=>R1(t.body,t.clothMat,v)),n=A1(t.body,t.clothMat),r=w1(i,t.clothMat),s=C1(i),o=te(0,0,-ve/2),a=te(0,0,ve/2);let c=t,l=0,f=0,h=0,u=0,d=!0,_=te();const g=(v,A=0,M=0,E=0)=>i.worldToLocal(v.localToWorld(xn(A,M,E)));function m(v=0,A={}){if(A.frozen&&!d)return;v=xi(v,0,.08),l+=v;const{action:M="idle",phase:E=0,combo:w=0,air:x=!1}=A,{b,body:I,vrm:C,flip:D}=c,z=xi(A.speed||0,0,1);h=on(h,z,d?1:1-Math.exp(-v*15)),f+=v*(8+7*h);const F=xi(E,0,1),O=M==="slash",P=M==="launch",N=O||P,L=O&&w%3===2,H=O&&w%3===1,k=M==="fall",j=M==="down",it=M==="rise",ct=k||j||it,ft=(Kt,pe)=>Xl(F,Kt,pe),X=(Kt,pe,Ke)=>ft(Kt,pe)*(1-ft(pe,Ke)),W=Gt(l*2.7),J=Gt(f),at=M==="dash"?Gt(ve*F)**.49:0,lt=M==="hurt"?X(0,.16,.81):0,Tt=M==="hurt"?X(.24,.65,1):0,Ot=L?.45:.32,B=ft(0,.145),$=N?(H?.91+.09*B:B)*(1-(P||H||L?1:.09)*ft(.68,1)):0,K=ft(Ot-.18,Ot+.18),ht=N?X(Ot-.17,Ot,Ot+.27):0,rt=N?X(0,Ot-.17,Ot+.01):0,Ct=N?X(Ot,Ot+.26,1):0,gt=(1-2*K)*(H?-1:1),Et=L?ve*2*(1.055*ft(.035,.48)-.055*ft(.48,.86)):0,Lt=on(.18-.2*J*h,P?-.72+1.18*K:L?-.71+.92*K:-.92*gt,$)+.54*lt,$t=-.05-.3*h-.39*at+.028*W+.56*lt-.48*Tt-(P?.54*rt-.27*Ct:.16*rt+.38*ht+.27*Ct)-.14*Number(L)*$,U=k?ft(0,.12):j?1:it?1-ft(.66,1):0,T=k?xi(F/.68,0,1):1,Z=it?ft(.04,.62):0,Q=k?X(.05,.4,.77):0,st=k?X(.68,.78,.98):0,nt=it?X(0,.44,.88):0,bt=it?X(.28,.64,1):0,vt=1.55*(.14*T+.86*T*T)*(1-Z)-.045*st,Dt=k&&F<.68?.165*Gt(ve*T):0,It=.29*(1-Z),dt=d||N||ct||M==="hurt"?1:1-Math.exp(-v*25);function _t(Kt,pe,Ke){if(b[Kt]){if(Ke&&U>0&&pe.slerp(Ke,U),C){const kn=Kt.startsWith("right")?o:a;Kt.endsWith("UpperArm")?pe.multiply(kn):(Kt.endsWith("LowerArm")||Kt.endsWith("Hand"))&&pe.premultiply(kn.clone().invert()).multiply(kn),D&&(pe.x*=-1,pe.z*=-1)}b[Kt].quaternion.slerp(pe,dt)}}const Bt=te(vt,It,.05*Q).premultiply(te(0,0,-.09*(1-Z))),Ut=.055*h*J-.17*gt*$-.21*lt+.14*Tt;_t("hips",te(0,Et+.38*Lt+.15*J*h,.018*W+.036*h*J),Bt);const Mt=te(.64*$t,.32*Lt,Ut),Xt=te(.36*$t,.3*Lt,.06*lt),G=te(.19*Q-.05*st-.48*nt-.36*bt,.16*Q,-.075*nt),pt=te(.022*W-.06*st-.38*nt-.18*bt,-.2*nt,.08*Q);b.chest||(Mt.multiply(Xt),G.multiply(pt)),_t("spine",Mt,G),_t("chest",Xt,pt),_t("head",te(-.67*$t+.018*W+.23*lt,-.76*Lt,.032*Gt(l*1.5)+.33*lt),te(-.07+.26*Q-.26*st-.42*nt+.44*bt,.46-.55*Z,.13*(1-Z)));for(const Kt of[-1,1]){const pe=Kt===1?"right":"left",Ke=Math.max(0,-Kt*Me(f)),kn=Kt*J,kr=(H?-Kt:Kt)===1;let Vn=on(.14-Kt*.19,.27+.79*kn,h),Xn=on(-.27,-.33-.95*Ke,h);const Yi=P?.99*rt+.21*ht:L?.77*$:.42*$+.45*ht;Vn=on(Vn,kr?.33+Yi:-.11+.17*Yi,$),Xn=on(Xn,kr?-.63-.58*Yi:-.3-.35*Yi,$),Vn=on(Vn,Kt===1?.98:-.31,at),Xn=on(Xn,Kt===1?-1.26:-.31,at),x&&(Vn=Kt===1?-.07+.29*$:1.02,Xn=Kt===1?-.68:-1.25);const fi=Kt===1,Co=(fi?.53:.17)+(fi?.64:.31)*Q+.14*st+(fi?.72:1.08)*nt+.44*bt,Po=(fi?-1.02:-.31)-.31*Q-.22*st-(fi?.78:1.46)*nt-.43*bt;_t(pe+"UpperLeg",te(Vn+.23*lt+.21*Tt,-Kt*(.08+.24*$),Kt*(.155-.095*h+.16*$)),te(Co,-Kt*.17,Kt*(fi?.33:.2))),_t(pe+"LowerLeg",te(Xn-.31*lt-.45*Tt),te(Po)),_t(pe+"Foot",te(-(Vn+Xn)*.81+h*(.11-.67*Ke)-(x?.27:0),0,-Kt*.075),te(-.09+.47*bt+.22*nt,0,-Kt*.18))}_t("leftUpperArm",te(on(-.17+h*(.67*J-.29),-.61-.34*gt,$)-.42*at+.49*lt,-.16*$,-.21-.13*h-(L?1.11:.55)*$-.94*lt),te(.24+.85*Q+.08*st-.74*nt+.7*bt,-.13,-.73-.56*Q+.4*bt)),_t("leftLowerArm",te(.39+h*(.68+.23*J)+.41*$+.52*at+.88*Tt),te(.43+.54*Q+.37*nt)),_t("leftHand",te(.19,0,-.16),te(.05+.79*bt));const xt=te(-.29-h*(.22+.22*J)-.41*at+.58*lt,0,.29+.14*h+.96*lt),wt=te(.47+.16*h+.45*Tt,-.05,.059),ut=P?.48-.72*K:L?1.38-1.24*ft(.11,.53):.93*gt+.19,ot=P?.39+2.27*K:L?1.27+.18*ht:H?.8+1.5*B-1.68*K:1.46+.66*(1-2*K);xt.slerp(te(ot-.22,-ut,.11),$),wt.slerp(te(.28+.64*rt+.27*Ct,.13-.34*gt,-.11),$),_t("rightUpperArm",xt,te(.12+.54*Q+.15*st+.13*bt,.05,1.17+.36*Q-.41*bt)),_t("rightLowerArm",wt,te(.06+.39*Q+.21*bt,-.1,.14)),_t("rightHand",te(.1-.23*ht,0,.03-.27*rt),te(.1,0,-.18)),I.position.set(.07*$*gt-.09*lt,0,.1*lt-.16*ht+.08*rt+.12*U);let At=1/0;for(const Kt of[b.leftFoot,b.rightFoot])for(const pe of[-.16,.056]){const Ke=C?g(Kt).y-.092:g(Kt,0,-.102,pe).y;At=Math.min(At,Ke)}if(ct)for(const[Kt,pe]of[["head",.167],["hips",.125],["chest",.137],["leftUpperArm",.08],["rightUpperArm",.08],["leftLowerArm",.07],["rightLowerArm",.07],["leftHand",.076],["rightHand",.096]])b[Kt]&&(At=Math.min(At,g(b[Kt]).y-pe));I.position.y=x&&!ct?-.08:xi(-At,-1.25,.14)+Dt,C?.update(v);const Wt=C?g(b.rightHand,D?-.063:.063,0,0):g(b.rightHand,0,-.059,0);r.position.copy(Wt);const he=P?.79-1.6*K:L?1.87-1.63*ft(.04,.4)-1.22*Ct:1.78*gt,ee=P?-.57+1.62*K+.59*ft(.32,.56):L?-.11+.25*K:H?-.79+1.73*B-1.88*K:.79*(1-2*K),Mn=2.19+.26*h+.22*at,tn=on(on(Mn,he,$)-Et,.84+.83*Q+.43*nt,U),Ms=on(on(-.39+.02*W+.16*h+.34*at+.65*lt,ee,$),-.18+.72*Q+.12*st-.21*bt,U),yn=Math.max(Ms,Math.asin(xi((.13-.1*U-Wt.y)/1.46,-.93,.12))),zr=xn(Gt(tn)*Me(yn),Gt(yn),-Me(tn)*Me(yn)),ys=new wi().setFromUnitVectors(y1,zr).multiply(te(0,.27+.82*$-.9*U));if(_.slerp(ys,dt),r.quaternion.copy(_),r.userData.shine(l,ht),s(r,N&&F>(L?.16:.1)&&F<(L?.7:.55),v),!C){const Kt=I.worldToLocal(b.chest.localToWorld(xn(-.023,.25,.116))),pe=L?Gt(Et*.5):$*gt*.63;n(b.hips,l,h,pe,-I.position.y),t.flutter(l,h,pe);for(const Ke of e)Ke(Kt,l,h,Math.max(at,$,Q),-I.position.y,Et)}d=!1}function p(v){c.dispose?.(),t.body.visible=v===t,c=v,v!==t&&i.add(v.body),d=!0,h=0,m(0)}async function S(v){const A=++u,M=await P1(v);if(A!==u){M.dispose();return}p(M)}function y(){++u,p(t)}return m(0),{root:i,update:m,loadVRM:S,reset:y}}const gn=8,oe=384,Qn=768,D1=16,Mr=["#ff3b51","#32edff","#ff2740","#ff872e","#5dafff","#f52b62","#f73132","#1cc9ff"],I1=["朱雀堂","月光電機","赤鬼横丁","鳥ノ屋","東都薬局","夜光劇場","鬼火飯店","青葉通り"],U1=["御守","月光","百鬼夜行","やきとり","薬局","夜光座","中華","青葉"],Tn="#10162a",as='"Yu Gothic", "Hiragino Sans", "Noto Sans CJK JP", sans-serif',Gi='"Yu Mincho", "Hiragino Mincho ProN", "Noto Serif CJK JP", serif';function Er(i,t,e,n=!1){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const s=new bo(r);return s.colorSpace=Ze,n&&(s.wrapS=s.wrapT=fs),s}function yr(i,t,e,n,r,s=1){const o=i.createRadialGradient(e,n,0,e,n,r);o.addColorStop(0,t),o.addColorStop(.25,t+"61"),o.addColorStop(1,t+"00"),i.globalCompositeOperation="lighter",i.globalAlpha=s,i.fillStyle=o,i.fillRect(e-r,n-r,2*r,2*r),i.globalCompositeOperation="source-over",i.globalAlpha=1}function cf(i){const t=Er(gn*oe,Qn,r=>{const s=(o,a,c,l,f)=>{r.fillStyle=o,r.fillRect(a,c,l,f)};for(let o=0;o<gn;o++){const a=Mr[o];r.save(),r.translate(o*oe,0),r.beginPath(),r.rect(0,0,oe,Qn),r.clip(),s(["#1f2741","#182136","#222441","#142137"][o%4],0,0,oe,Qn);for(let h=0;h<Qn;h+=11)s("#06091c62",0,h,oe,1);for(let h=0;h<oe;h+=32)s("#05081f44",h,0,1,Qn);const c=o%3+3,l=(oe-32)/c;for(let h=0;h<4;h++){const u=h*144+22;for(let d=0;d<c;d++){const _=24+d*l,g=l-16,m=61+8*(o%3),p=i()<.35;s("#090d1a",_-5,u-6,g+10,m+14),s("#374660",_-3,u-2,g+6,m+6);const S=r.createLinearGradient(0,u,0,u+m);S.addColorStop(0,p?["#58b2da","#f1b188","#7ae1fd","#315d97"][Math.floor(i()*4)]:"#1d2946"),S.addColorStop(1,p?"#202a4a":"#0d1326"),s(S,_,u,g,m);const y=i()*m*.62;s("#070e24bf",_,u,g,y);for(let v=y;v<m;v+=6)s("#0206194d",_,u+v,g,2);if(p&&s("#bdffff9a",_+7,u+y+3,g-17,3),s(Tn,_+g*.5-2,u,4,m),s(Tn,_,u+m*.7,g,3),(h+o)%3===1){s(Tn,_-6,u+m-26,g+12,4);for(let v=_-6;v<_+g+8;v+=11)s(Tn,v,u+m-26,2,33)}}s("#354362",0,u+100,oe,3),s("#0b1122",0,u+103,oe,9)}for(let h=0;h<12e3;h++)s(h%2?"#10112f3a":"#5260ad15",i()*oe,i()*Qn,1+i()*3,i()*6);s("#070b1b",0,559,oe,209),s("#11162b",10,621,oe-20,130);for(let h=0;h<5;h++){const u=h*66+25;if(o%3===0&&h<3){s("#323a50",u,620,66,120);for(let d=622;d<738;d+=5)s("#161a30",u,d,66,2);s("#111828",u,732,66,7)}else{const d=r.createLinearGradient(0,620,0,719);d.addColorStop(0,a+"8a"),d.addColorStop(1,"#0d1326"),s(d,u,620,60,106);for(let _=0;_<3;_++){for(let g=0;g<6;g++)s(i()>.5?"#ece9ce4f":"#090f1f9f",u+1+10*g,647+23*_,8,-4-i()*13);s(Tn,u,647+23*_,60,4)}s("#0e1326",u+26,618,5,108),s("#a2b7ce",u+10,668,2,20)}}s(a,14,565,oe-28,50),s(o%2?"#0b1022":"#2c0b1e",17,568,oe-34,44),r.fillStyle=o%2?a:"#fff8de",r.font="900 35px "+(o%2?as:Gi),r.textAlign="center",r.shadowColor=a,r.shadowBlur=10,r.fillText(I1[o].split("").join(" "),oe/2,603),r.shadowBlur=0,s("#0d1427",5,615,oe-10,5);for(let h=18;h<oe;h+=89)yr(r,a,h,598,160,.13);if(s("#091227",0,741,oe,27),o===4){s("#a3adc6",oe-90,644,60,96),s("#152c46",oe-87,648,54,45);for(let h=0;h<3;h++)for(let u=0;u<6;u++)s([a,"#effaff","#61c6de"][Math.floor(i()*3)],oe-85+u*8,650+h*14,5,9),s("#cfffff",oe-86,660+h*14,50,2);s("#db3546",oe-87,695,54,8),s(Tn,oe-75,721,34,10),yr(r,"#54ceff",oe-60,665,140,.32)}s("#0608199d",17,620,oe-34,9),s("#0a0c1cc4",12,729,oe-24,14);const f=r.createLinearGradient(0,645,0,741);f.addColorStop(0,"#0b122200"),f.addColorStop(1,"#030719b2"),s(f,2,645,oe-4,97);for(let h=0;h<38;h++){const u=i()*oe;s("#03071638",u,618,1+i()*3,6+i()*89)}for(let h=0;h<5;h++){if((o+2*h)%4===1||(o+h)%3===2)continue;const u=33+64*h,d=684+(h+o)%4*5;s("#172332",u,d,32,27),s(h%2?"#998e86":"#732337",u+1,d+1,30,25);for(let _=0;_<4;_++)s(h%2?"#242e40":"#c6aa8e",u+5,d+5+_*5,21-_%3*3,2)}o%3===0&&(r.save(),r.translate(127,677),r.rotate(-.18),s("#b1a489",-39,-13,78,25),r.fillStyle="#642136",r.font="bold 17px "+as,r.fillText("一時閉鎖",0,6),r.restore());for(let h=0;h<2;h++){const u=h?oe-16:10,d=510-h*144;s("#0a0d20",u-5,0,12,Qn),s("#3e4561",u-4,0,6,Qn);for(let g=8;g<Qn;g+=60)s(Tn,u-5,g,10,5);const _=h?u-80:u+12;s("#070d23",_-3,d,70,41),s("#384363",_,d-5,63,36);for(let g=0;g<8;g++)s("#141d3a",_+3,d+g*3,29,2);r.fillStyle=Tn,r.beginPath(),r.arc(_+46,d+13,13,0,2*Math.PI),r.fill();for(let g=0;g<6;g++)s("#475068",_+36+g*4,d+2,1,23)}r.restore()}},!0);t.anisotropy=4;const e=Er(160*gn,576,r=>{for(let s=0;s<gn;s++){r.save(),r.translate(s*160,0);const o=Mr[s],a=Array.from(U1[s]);r.fillStyle=Tn,r.fillRect(0,0,160,576),r.fillStyle=o,r.fillRect(3,3,154,570),r.fillStyle=s%3===0?"#2b091b":s%3===1?"#051d32":"#240a1b",r.fillRect(7,8,146,560),r.shadowColor=o,r.shadowBlur=20,r.strokeStyle=o,r.lineWidth=4,r.strokeRect(15,20,130,536),r.lineWidth=2,r.fillStyle=o,r.fillRect(29,34,102,30),r.fillRect(29,510,102,30),r.textAlign="center",r.textBaseline="middle",r.font="900 17px "+as,r.fillStyle=Tn,r.fillText("第  "+(s+1)+"  区",80,50),r.fillText(["奉納","修理受付","東都","炭火焼","処方箋","上映中","本店","商店街"][s],80,525);const c=420/a.length;r.font="900 "+Math.min(105,c-5)+"px "+(s%2?as:Gi),r.fillStyle=s%3===0?"#fff4cc":s%3===1?"#beffff":"#ffd1cb",a.forEach((l,f)=>r.fillText(l,80,74+c*(f+.5))),r.restore()}}),n=Er(2048,512,(r,s,o)=>{r.drawImage(t.image,0,0,s,o);for(let c=0;c<gn;c++){const l=(c+.5)*s/gn;r.drawImage(e.image,c*160,0,160,576,l-27,245,54,157),yr(r,Mr[c],l,397,160,.86),yr(r,Mr[c],l,320,114,.58)}const a=document.createElement("canvas");a.width=s,a.height=o,a.getContext("2d").drawImage(r.canvas,0,0),r.filter="blur(4px)",r.drawImage(a,0,0)},!0);return{fronts:t,signs:e,reflection:n}}function N1(i){const e=new Uint8Array(262144),n=Float32Array.from({length:256*256},i),r=(a,c,l)=>n[a%l*256+c%l];function s(a,c,l){const f=a*l/256,h=c*l/256,u=f|0,d=h|0,_=f-u,g=h-d;return((1-_)*r(u,d,l)+_*r(u+1,d,l))*(1-g)+((1-_)*r(u,d+1,l)+_*r(u+1,d+1,l))*g}for(let a=0;a<256;a++)for(let c=0;c<256;c++){const l=4*(a*256+c);e[l]=255*i(),e[l+1]=255*(.57*s(a,c,64)+.43*s(a,c,128)),e[l+2]=255*(.4*s(a,c,8)+.35*s(a,c,16)+.25*s(a,c,32)),e[l+3]=255}const o=new Ll(e,256,256);return o.wrapS=o.wrapT=fs,o.magFilter=Ln,o.minFilter=Mi,o.generateMipmaps=!0,o.needsUpdate=!0,o}function F1(i,t){const e=new _e(new Ci(2,2,2),new He({uniforms:t,side:ke,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main(){
        vDir=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float alert, clock;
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
        vec3 red=vec3(1.,.028,.037);
        color*=.55+vapor;
        color+=red*(.48+.22*alert)*exp(-max(0.,r-.078)*14.)*(.18+.92*vapor);
        color+=red*.18*alert;
        vec3 rock=texture2D(grain,p*4.).rgb;
        float crater=rock.b*.6+rock.g*.31+rock.r*.09;
        vec3 disk=mix(vec3(.39,.002,.008),vec3(1.24,.052,.025),crater+smoothstep(.057,.086,r)*.42);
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
      }`}));e.frustumCulled=!1,e.renderOrder=100,i.add(e)}function O1(i){const t=Er(768,2048,(e,n,r)=>{e.fillStyle="#808080",e.fillRect(0,0,n,r);for(let s=0;s<65;s++){let o=i()*n,a=i()*r;const c=i()*Math.PI*2;e.beginPath(),e.moveTo(o,a);for(let l=0;l<14;l++)o+=Math.cos(c)*5+i()*11-5.5,a+=Math.sin(c)*6+i()*11-5.5,e.lineTo(o,a);e.lineWidth=3,e.strokeStyle="#37373755",e.stroke(),e.lineWidth=.95,e.strokeStyle="#181818d0",e.stroke()}for(let s=0;s<6;s++){const o=s%2===0?214:552,a=110+320*s;e.save(),e.translate(o,a);for(const[c,l]of[[26,"#161616"],[25,"#a2a2a2"],[23,"#373737"],[21,"#6b6b6b"],[19,"#303030"]])e.beginPath(),e.arc(0,0,c,0,Math.PI*2),e.fillStyle=l,e.fill();for(let c=0;c<16;c++)e.rotate(Math.PI/8),e.fillStyle="#929292",e.fillRect(-1,11,2,6),e.fillStyle="#777",e.fillRect(0,5,1.5,4);e.restore()}for(let s=57;s<r;s+=289)for(const o of[33,n-51]){e.fillStyle="#131313",e.fillRect(o,s,18,42),e.fillStyle="#777";for(let a=0;a<10;a++)e.fillRect(o,s+2+a*4,18,1.5)}e.fillStyle="#d3d3d3",e.font="900 68px sans-serif",e.save(),e.translate(220,646),e.scale(1,1.8),e.fillText("30",-38,0),e.restore();for(let s of[266,319])e.beginPath(),e.moveTo(501,s),e.lineTo(548,s-22),e.lineTo(595,s),e.strokeStyle="#d7d7d7",e.lineWidth=13,e.stroke()},!0);return t.colorSpace=si,t}function B1(i,t){const e=new _e(new Ti(12,229),new He({uniforms:t,vertexShader:`
      varying vec3 world;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      uniform sampler2D grain, reflection, paving;
      uniform vec3 impact;
      uniform float clock, alert;
      uniform vec3 mist;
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
        float fresnel=.37+.63*pow(clamp(1.-abs(ray.y)/dist,0.,1.),2.);
        road+=reflected*(.17+wet*.71+grit.r*.45)*(.86-paint*.28)*(.52+fresnel);
        road*=1.-wheel*.18;
        road+=vec3(.055,.091,.155)*ripple.z*(.43+wet);
        road+=vec3(.06,.102,.146)*smoothstep(.86,.99,micro.r)*(1.-wet)*hot;
        road+=red*center*(.073+.13*wet)*(.18+grit.r*.82)*smoothstep(2.,15.,dist);
        road+=vec3(.072,.19,.26)*hot*cone*(.5+wet);
        road+=red*.19*exp(-abs(p.y+160.)*.24);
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
        road+=impact.z*vec3(1.,.77,.42)*hotSpot*(.36+wet*.72+micro.g*.34);
        // Grounding shadows along the kerb, under the guard rail and lamp posts.
        road*=1.-.64*smoothstep(5.13,5.67,x);
        road*=1.-.51*smoothstep(4.43,5.61,x)*exp(-abs(mod(p.y+.92-(p.x>0.?4.:0.),16.)-8.)*1.8);
        road=mix(road,road*vec3(1.3,.38,.48)+red*(.045+.15*hot+.11*center)*(.52+grit.g),alert);
        float fog=1.-exp(-.00081*dist*dist);
        gl_FragColor=vec4(mix(road,mist,fog),1.);
        #include <colorspace_fragment>
      }`}));e.renderOrder=5,e.rotation.x=-Math.PI/2,e.position.z=-94,i.add(e)}function hf(){return Er(2048,512,i=>{for(let t=0;t<8;t++){i.save(),i.translate(t*256,0);const e=(r,s,o,a,c)=>{i.fillStyle=r,i.fillRect(s,o,a,c)},n=(r,s,o,a,c,l=as)=>{i.fillStyle=s,i.font="900 "+c+"px "+l,i.textAlign="center",i.fillText(r,o,a)};if(e("#151726",0,0,256,512),t===0){e("#dbcdb1",4,5,248,502),e("#961023",13,15,230,78),n("警 告","#fff4d1",128,75,55);for(let r=0;r<4;r++)n("立入禁止"[r],"#391520",128,197+79*r,81,Gi);e("#941926",23,466,210,8)}else if(t===1){e("#832437",0,0,256,512),e("#d8dfed",9,13,238,251);for(let r=0;r<3;r++){e("#102841",16,26+75*r,224,58);for(let s=0;s<8;s++){const o=20+28*s,a=32+75*r;e(Mr[(s*3+r)%8],o,a+12,18,35),e("#fff6eb",o,a+24,18,8),e("#c7eafa",o+4,a+6,10,6),e("#14ceff",o,a+54,16,4)}e("#e9ffff",14,26+75*r,228,5)}e("#1c1f2e",135,270,106,77),e("#55ffd6",151,286,60,11),e("#575675",179,319,45,10),e("#61102a",23,379,210,71),e("#131824",27,389,202,49),n("冷たい","#ffe3e0",69,315,27),yr(i,"#61ccfb",128,115,191,.42)}else if(t===2)e("#080b18",3,6,250,500),e("#c89a52",18,17,220,478),e("#181323",24,23,208,466),n("鬼","#ffe7a9",127,219,171,Gi),n("門","#ffe7a9",127,413,171,Gi);else if(t===3){e("#d49824",0,0,256,512);for(let r=-1;r<4;r++)i.beginPath(),i.moveTo(86*r,0),i.lineTo(86*r+46,0),i.lineTo(86*r+90,512),i.lineTo(86*r+44,512),i.fillStyle="#201824",i.fill()}else if(t===4){e("#074259",8,6,240,500),e("#92dacf",17,20,221,2),e("#92dacf",17,488,221,2),n("東 都 市","#ddfef5",128,72,36);for(let r=0;r<3;r++)n("百鬼町"[r],"#ebfff7",128,184+85*r,80);n("1–07","#ebfff7",128,451,64)}else if(t===5){const r=i.createLinearGradient(0,0,256,0);r.addColorStop(0,"#88112b"),r.addColorStop(.52,"#ff9546"),r.addColorStop(1,"#88112b"),e(r,0,0,256,512);for(let s=6;s<512;s+=18)e("#380a182e",0,s,256,5);n("酒","#2e101d",128,225,137,Gi),n("処","#2e101d",128,384,137,Gi)}else if(t===6){e("#233153",7,8,242,496),e("#0c172b",26,122,204,208),n("捜 索 中","#ffd9cf",128,91,48),n("？","#db4564",128,265,143);for(let r=0;r<7;r++)e("#8291a6",28,353+16*r,200-r%3*15,5)}else{e("#101322",7,8,242,496);for(let r=0;r<4;r++)e("#34374f",20,12+r*124,215,118),n(["一階","二階","三階","四階"][r],"#f1cda7",128,71+r*124,42),n(["喫茶","雀荘","診療所","美容室"][r],"#8bbcda",128,107+r*124,26)}i.restore()}})}function z1(i){return new He({uniforms:i,vertexShader:`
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
        vec3 toFlash=vec3(impact.x-wp.x,1.25-wp.y,impact.y-wp.z);
        col+=vec3(1.,.78,.48)*impact.z*(.13+.6*max(0.,dot(n,normalize(toFlash))))/(1.+.14*dot(toFlash,toFlash));
        float fog=1.-exp(-distanceTo*distanceTo*.00082);
        gl_FragColor=vec4(mix(col*ao,mist,fog),1.);
        #include <colorspace_fragment>
      }`})}function k1(i,t,e,n){const r=[],s=[],o=[],a=[],c=[],l=[],f=[],h=[],u=[],d=[],_=[],g=[];function m(P,N,L,H,k,j,it="#ffffff",ct=1){h.push([P-H/2,L,P+H/2,L,N-k/2,N+k/2,(j+.012)/8,(j+.988)/8,it,ct])}const p=new Vt,S=new ye,y=(P,N,L,H,k,j,it,ct=0,ft=0,X=0)=>r.push([P,N,L,H,k,j,it,ct,ft,X]),v=(P,N,L,H,k,j)=>s.push([P,N,L,H,k,H,j,0,0,0]),A=(P,N,L,H,k,j,it=1)=>a.push([P-H/2,L,P+H/2,L,N-k/2,N+k/2,0,1,j,it]),M=(P,N,L)=>c.push([P-1.3,L,P+1.3,L,N-1.6,N+1.6,0,1,"#ff173d",1]),E=(P,N,L,H,k,j,it)=>{for(let ct=0;ct<10;ct++)for(let ft=ct;ft<ct+2;ft++){const X=ft/10;o.push(P+X*(H-P),N+X*(k-N)-4*X*(1-X)*it,L+X*(j-L))}},w="#090f1e",x="#29344c",b="#596581",I="#cc102e";for(const P of[-1,1]){const N=P>0?4:0,L=(H,...k)=>y(P*H,...k);L(7.05,.005,-89,2.84,.27,208,"#161d34"),L(5.68,.1,-89,.16,.15,208,"#3d4961"),L(5.85,.147,-89,.17,.015,208,w);for(let H=0;H<25;H++){const k=N+8-8*H,j=(P*(k-N)/8+(P<0?0:-1)+gn*4)%gn,it=Mr[j],ct=7.73+e()*.43,ft=D1+(e()-.67)*5,X=P<0?k:k-8,W=P<0?k-8:k,J=k-4;L(ct+2.55,ft*.5,J,5,ft,7.95,"#131a31"),f.push([P*ct,X,P*ct,W,.07,ft,j/gn,(j+1)/gn,"#e0e5f3",1]),L(ct-.045,1.84,k,.31,3.65,.24,x);for(let $=0;$<3;$++){const K=ft*(.278+$*.187);L(ct-.15,K,J,.52,.095,8.02,w),L(ct-.25,K-.08,J,.32,.052,8.02,x)}if(L(ct-.38,ft*.196,J,1,.185,7.4,Tn),L(ct-.88,ft*.196-.062,J,.033,.037,7.35,it),L(ct-.88,ft*.196+.079,J,.033,.032,7.35,b),j%4===2){L(7.22,4.18,J,.95,.112,6.81,"#121a2c");for(let $=0;$<7;$++)L(6.77,4.69,J+1*($-3),.037,1,.04,w);L(6.77,5.19,J,.068,.052,6.81,x),L(6.77,4.6,J,.038,.036,6.81,w)}const at=ct-.18;L(at,1.42,k-7.5,.23,2.8,.22,"#0d1629"),L(at,1.42,k-5.74,.23,2.8,.22,"#131827"),L(at-.13,.18,k-6.6,.63,.12,1.92,x),L(at-.44,.214,k-6.6,.057,.023,1.71,"#ab9968"),L(at-.32,2.76,k-6.6,.36,.058,1.24,"#aef6fe"),v(P*at,4.52,k-.41,.048,8.74,b);for(const $ of[2.02,4.68])L(at,$,k-.41,.166,.066,.19,w);if(j%2===1){L(at-.22,4.74,k-1.4,.49,.66,1.15,"#465370"),L(at-.47,4.74,k-1.4,.026,.5,.95,w);for(let $=0;$<5;$++)L(at-.49,4.57+.084*$,k-1.4,.03,.035,.91,x);L(at-.47,4.3,k-1.4,.84,.075,1.46,w)}if(j===0||j===3||j===5)for(let $=0;$<6;$++){const K=k-1.3-$*.83;L(ct-.8,2.43,K,.043,.79+e()*.11,.794,j===3?"#8c2029":"#1b3151",0,0,.033*e()),L(ct-.84,2.132,K,.025,.026,.77,"#e5c7a5")}if(j===1||j===7){const $=P*(ct-.72);y($,1.05,J-1.78,1.03,1.82,.74,"#6a2035"),y($,1.97,J-1.78,1.06,.058,.81,"#364056"),m($,1.05,J-1.395,1,1.793,1),A($,1.52,J-1.36,2.28,1.93,"#61d4ff",.57)}if(j%2===0){const $=P*(ct-.67);y($,1.27,J+1.4,.61,1.42,.26,w),m($,1.27,J+1.541,.58,1.39,j===2?6:7,"#e5eaff")}for(let $=0;$<11;$++){const K=e(),ht=3.75+K*1.83,rt=["#9c715e","#51344c","#b6b4ac","#651641","#a65335","#393236"][$%6],Ct=$===1?.167:.021+.061*e();_.push([P*ht,.009+e()*.008,k-8*e(),Ct,Ct*.68,1,rt,-.04*e(),Math.PI*e(),-Math.PI/2])}if(j===1||j===2||j===6)for(let $=0;$<4;$++){const K=P*(6.3+.49*e()),ht=J+2.2+.38*$,rt=.18+.16*e();u.push([K,.13+rt*.63,ht,rt,rt*.87,rt*.84,$===2?"#4d4761":"#18243f",0,e()*2,e()*.16]),L(P*K,.15+rt*1.43,ht,.093,.12,.122,"#253453",.16)}if(j===0||j===2||j===5){const $=P*6.47,K=J+.67;y($,.99,K,.57,1.17,.086,w),m($,1,K+.056,.55,1.14,0,"#ffe9d3");for(const ht of[-1,1])y($+ht*.227,.41,K-.04,.058,.74,.083,x,0,0,.27);for(const ht of[-1,1]){const rt=P*5.56,Ct=J+2.26*ht;y(rt,.046,Ct,.47,.07,.47,w),d.push([rt,.416,Ct,.198,.702,.198,"#dd2023",0,0,0]),v(rt,.48,Ct,.112,.094,"#ffe5ca"),v(rt,.659,Ct,.07,.066,"#ffd7b5")}for(let ht=0;ht<7;ht++){const rt=J-2.23+ht*.637,Ct=rt+.637;h.push([P*5.562,P>0?rt:Ct,P*5.562,P>0?Ct:rt,.447,.562,3.01/8,3.99/8,"#ffd99a",1])}}const lt=5.24+e()*1.68,Tt=ct-1.05,Ot=1.02+e()*.38,B=3.4+e()*1.47;for(let $ of[-1,1])L(Tt+.2,lt+$*B*.345,J,1.85,.105,.19,x);if(L(Tt,lt,J,Ot+.12,B+.12,.37,w),L(Tt-Ot*.5-.056,lt,J,.014,B-.06,.19,it),l.push([P*Tt-Ot*.5,J+.19,P*Tt+Ot*.5,J+.19,lt-B*.5,lt+B*.5,(j+.005)/gn,(j+.995)/gn,"#ffffff",1]),A(P*Tt,lt,J+.23,Ot*3.75,B*1.73,it,.45),A(P*(ct-.97),2,J+.6,3,4,it,.25),j%3===0||j===5)for(const $ of[-2.4,2.4]){const K=P*(ct-.87),ht=ft*.196-.49,rt=J+$;v(K,ht,rt,.177,.56,"#ff2537"),v(K,ht,rt,.182,.43,"#ff513b"),v(K,ht,rt,.184,.29,"#ff8a5f");for(const Ct of[-.302,.302])v(K,ht+Ct,rt,.124,.074,w);v(K,ht+.377,rt,.013,.184,w),m(K,ht,rt+.19,.224,.455,5),A(K,ht,rt+.19,2.14,2.73,"#ff2016",.84)}if(j%3!==0){L(5.93,.795,J,.12,.17,5.8,"#353c52"),L(5.93,.884,J,.084,.02,5.8,"#8198a6"),L(5.93,.536,J,.065,.058,5.77,x);for(let $ of[-2.69,0,2.69])L(5.93,.511,J+$,.15,.81,.15,x),L(5.845,.784,J+$,.024,.11,.23,"#ff7840")}else for(let $=0;$<3;$++){const K=J+2.3-$*2.3;v(P*5.84,.52,K,.073,.91,"#a42332"),v(P*5.84,.831,K,.078,.104,"#ffe2b8")}if(H%6===4){const $=J-.5;v(P*5.99,2.53,$,.077,5.06,x),L(4.87,4.74,$,2.27,.084,.12,x),L(3.83,4.63,$,1.27,.45,.21,"#091123");for(let K=0;K<3;K++){const ht=3.41+K*.408;L(ht,4.64,$+.13,.307,.29,.092,"#162039"),L(ht,4.66,$+.2,.208,.211,.06,K===2?"#ff3043":"#192138"),L(ht,4.79,$+.23,.325,.038,.26,w)}A(P*4.226,4.65,$+.28,1.73,1.48,"#ff1732",.84)}if(H%2===0){const $=k-.92;v(P*6.27,4.7,$,.104,9.4,x),v(P*6.27,1.14,$,.147,2.2,w);for(let K=0;K<4;K++)v(P*6.27,.42+.39*K,$,.15,.14,"#e1a538");for(const K of[7.38,8.78]){L(6.27,K,$,1.86,.079,.11,w);for(const ht of[5.53,5.93,6.65,7.02])v(P*ht,K+.11,$,.054,.22,b),E(P*ht,K+.2,$,P*ht,K+.2,$-16,.98+e()*.47)}if(H%4===0)for(let K=0;K<2;K++)E(P*6.27,7.5+K*.21,$,-P*6.27,7.5+K*.21,$-P*4,1.1+e()*.84);m(P*6.27,1.67,$+.158,.205,.47,4),L(6.24,3.68,$,.54,.78,.5,"#171d2b");for(let K=0;K<3;K++){const ht=P*(5.28+K*.21);y(ht,3.04,$,.18,.16,.19,w),v(ht,3.14,$,.07,.13,K===0?"#cc2340":"#26445c")}L(5.57,3.28,$,1.47,.09,.112,x),L(5.11,3.33,$,.29,.26,.44,"#515a77",0,.28*P,-.29),L(5.11,3.3,$+.204,.24,.175,.061,w,0,.28*P,-.29),L(5.09,3.29,$+.252,.044,.044,.044,"#ff6043"),A(P*5.09,3.29,$+.29,.52,.44,"#ff2834",.84),g.push([4.62*P,$+.1,1]),g.push([4.99*P,$+4.3,0]),L(6.24,3.68,$+.259,.4,.6,.022,x),L(5.45,5.13,$,1.7,.084,.119,w),L(4.62,5.12,$,1.18,.17,.42,x),L(4.62,5.04,$+.042,1.06,.085,.37,"#d3fbff"),A(P*4.62,5.03,$+.32,4.3,2.76,"#50bfff",.71),L(5.96,2.35,$,.54,.39,.45,w),L(5.96,2.35,$+.248,.34,.17,.045,"#ff5254"),M(P*5.96,2.35,$+.3),A(P*5.96,2.35,$+.3,2.4,1.82,"#ff202c",.49)}}}for(let P=0;P<5;P++){const N=-160-P*6;for(const L of[-1,1]){const H=L*5.55;v(H,3.58,N,.32,7.12,I),v(H,.68,N,.415,1.36,w),v(H,1.36,N,.426,.122,"#cc8a40"),v(H,6.71,N,.465,.17,w),v(H,6.87,N,.498,.125,"#dfac59"),y(H-L*.215,3.94,N+.24,.083,5,.095,"#ff5c39"),y(L*6.63,7.14,N,3.62,.54,.98,I,L*.17),y(L*6.63,7.45,N,3.95,.17,1.34,w,L*.17),y(L*6.63,6.934,N,3.62,.068,1.01,"#ff7846",L*.17),A(H,3,N+.64,4.3,9,"#ff202c",.35);for(const k of[1,2]){const j=H-L*k*.87;v(j,4.92,N,.016,1.04,w),v(j,4.19,N,.218,.81,"#ff6646"),v(j,4.19,N,.224,.63,"#ffc774"),v(j,4.625,N,.195,.084,w),v(j,3.748,N,.195,.084,w),A(j,4.19,N+.27,2.5,3.1,"#ff4b1d",.83)}}y(0,6.84,N,10.12,.58,1.02,I),y(0,7.14,N,10.3,.18,1.37,w),y(0,6.6,N,10.12,.058,1.07,"#ff7846"),y(0,5.68,N,14,.34,.48,I),y(0,5.52,N,14,.05,.52,"#ff663d"),y(0,6.23,N,.92,1.49,.78,"#f3be6a"),y(0,6.23,N+.05,.82,1.38,.8,w),m(0,6.23,N+.46,.8,1.33,2);for(let L=-1;L<2;L++)E(-5.6,5.43+L*.025,N,5.6,5.43+L*.025,N,.61);for(let L=-4;L<5;L++){const H=4.82+.61*(L/5.6)**2;y(L,H-.133,N,.14,.29,.033,"#ffefdb",-.46),y(L+.061,H-.335,N,.14,.235,.033,"#ffefdb",.46)}}const C=z1(n);function D(P,N){const L=new nd(P,C,N.length);N.forEach(([H,k,j,it,ct,ft,X,W,J,at],lt)=>{S.position.set(H,k,j),S.scale.set(it,ct,ft),S.rotation.set(at,J,W),S.updateMatrix(),L.setMatrixAt(lt,S.matrix),L.setColorAt(lt,p.set(X))}),i.add(L)}D(new Ci,r),D(new _o(.21,1,1,9),d),D(new zl(1,0),u),D(new Ti,_),V1(i,g,n),D(new _o(1,1,1,10),s);const z=new Se;z.setAttribute("position",new jt(o,3)),i.add(new Nl(z,new Ul({color:"#060b19"})));const F=Er(128,128,P=>yr(P,"#ffffff",64,64,64));function O(P,N,L=!1){const H=[],k=[],j=[],it=[];P.forEach(([X,W,J,at,lt,Tt,Ot,B,$,K],ht)=>{H.push(X,lt,W,J,lt,at,J,Tt,at,X,Tt,W),k.push(Ot,0,B,0,B,1,Ot,1),p.set($).multiplyScalar(K);for(let Ct=0;Ct<4;Ct++)j.push(p.r,p.g,p.b);const rt=ht*4;it.push(rt,rt+1,rt+2,rt,rt+2,rt+3)});const ct=new Se;ct.setAttribute("position",new jt(H,3)),ct.setAttribute("uv",new jt(k,2)),ct.setAttribute("color",new jt(j,3)),ct.setIndex(it);const ft=new fn({map:N,vertexColors:!0,toneMapped:!1,transparent:L,depthWrite:!L,blending:L?Fn:yi});return L&&(ft.onBeforeCompile=X=>{X.fragmentShader=X.fragmentShader.replace("#include <fog_fragment>","gl_FragColor.a *= 1. - smoothstep(12.,42.,vFogDepth);")}),i.add(new _e(ct,ft)),ft}return O(f,t.fronts),O(l,t.signs),O(h,hf()),O(a,F,!0),O(c,F,!0)}function V1(i,t,e){const n=[],r=[],s=[],o=[];for(let l=0;l<t.length;l++){const[f,h,u]=t[l],d=l*4,_=u?.03:.07,g=u?5.02:1.8,m=u?2.3:4.68,p=u?.43:3.82;n.push(f-m,_,h,f+m,_,h,f+p,g,h,f-p,g,h),r.push(0,0,1,0,1,1,0,1),s.push(u,u,u,u),o.push(d,d+1,d+2,d,d+2,d+3)}const a=new Se;a.setAttribute("position",new jt(n,3)),a.setAttribute("uv",new jt(r,2)),a.setAttribute("mode",new jt(s,1)),a.setIndex(o);const c=new He({uniforms:e,transparent:!0,depthWrite:!1,blending:Fn,vertexShader:`
      attribute float mode;
      varying vec3 sampleUV;
      varying vec3 world;
      void main(){
        world=position;
        sampleUV=vec3(uv,mode);
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D grain;
      uniform float clock,alert;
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
        vec3 color=mix(vec3(.16,.41,.78),vec3(1.,.095,.16),alert);
        gl_FragColor=vec4(color,amount);
        #include <colorspace_fragment>
      }`});i.add(new _e(a,c))}function H1(i,t,e){for(const n of[!0,!1]){const r=[],s=[];for(let l=0;l<(n?1300:224);l++){const f=t()*19-9.5,h=t()*12,u=t()*36;r.push(f,h,u),n?(r.push(f,h,u),s.push(0,1)):s.push(t())}const o=new Se;o.setAttribute("position",new jt(r,3)),o.setAttribute("tip",new jt(s,1));const a=new He({uniforms:e,transparent:!0,blending:Fn,depthWrite:!1,vertexShader:`
        uniform float clock, progress;
        attribute float tip;
        varying float power;
        void main(){
          vec3 p=position;
          p.z=mod(p.z+progress,36.)-progress-31.;
          float seed=fract(position.x*2.+position.y*9.);
          ${n?`
            p.y=mod(p.y-clock*(9.+seed*5.),12.);
            p.y+=tip*(seed*.18+.15);
            p.x-=p.y*.16;
            power=(1.-tip)*(.16+seed*.26);
          `:`
            p.y=mod(p.y+clock*(.36+seed*.53),12.);
            p.x+=sin(clock*.75+p.z)*.67;
            power=.55+.45*sin(seed*40.+clock*2.);
          `}
          vec4 mv=viewMatrix*vec4(p,1.);
          float z=-mv.z;
          power*=smoothstep(1.,4.,z)*(1.-smoothstep(13.,33.,z));
          gl_PointSize=clamp((12.+39.*tip)/max(1.,z),1.,6.);
          gl_Position=projectionMatrix*mv;
        }`,fragmentShader:`
        varying float power;
        uniform float alert;
        void main(){
          ${n?`
            gl_FragColor=vec4(mix(vec3(.19,.33,.64),vec3(.61,.19,.27),alert),power);
          `:`
            float glow=clamp(1.-2.*distance(gl_PointCoord,vec2(.5)),0.,1.);
            gl_FragColor=vec4(1.,.092,.008,power*glow);
          `}
          #include <colorspace_fragment>
        }`}),c=n?new Nl(o,a):new ad(o,a);c.frustumCulled=!1,i.add(c)}}function G1(i){let t=749;function e(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296}const n=new Vt("#222948"),r=new Vt("#561c35");i.background=n.clone(),i.fog=new Pl(n,.0285);const s=cf(e),o={grain:{value:N1(e)},reflection:{value:s.reflection},impact:{value:new V},paving:{value:O1(e)},mist:{value:i.fog.color},alert:{value:0},clock:{value:0},progress:{value:0}};F1(i,o),B1(i,o);const a=k1(i,s,e,o);return H1(i,e,o),(c,l,f,h=0,u)=>{o.impact.value.set(u?.x||0,-(u?.s??f),u?.power||0),o.clock.value=l,o.progress.value=f,o.alert.value=h,i.fog.color.copy(n).lerp(r,h),a.opacity=.14+.74*h+.12*Math.sin(l*10)}}const{PI:Ro,sin:le,cos:Un,pow:W1}=Math,{smoothstep:an,lerp:Be}=hs,qi=Ro*2,ie=723222,ae=2169139,mn=3486541,_r=6185597,Qe=16717377,ze=10224419,Pn=13502508,ln=16773078,$e=15112531;let Qr,ts,mh;function X1(){if(Qr)return Qr;const i=document.createElement("canvas");i.width=i.height=768;const t=i.getContext("2d");t.scale(3,3),t.translate(128,128);const e=(l,f)=>{t.fillStyle=l,t.fill(new Path2D(f))},n=t.createLinearGradient(0,-118,0,124);for(const[l,f]of[[0,"#888296"],[.18,"#fff9ea"],[.39,"#e6cec6"],[.61,"#fff7e6"],[1,"#a39aab"]])n.addColorStop(l,f);t.fillStyle=n,t.fillRect(-128,-128,256,256);const r="#100b1b",s="#bc0628",o="#735469",a="#fff9df";for(const l of[-1,1]){t.save(),t.scale(l,1),e(r,"M49 -113L99 -118 105 -14 83 -15 92 -50Q50 -44 49 -113"),e(s,"M54 -101Q41 -69 60 -59Q39 -63 41 -81Q36 -64 47 -52Q18 -60 36 -102Z"),e(o,"M25 -100L22 -81 29 -63 19 -44 25 -62 21 -66 14 -59 20 -68 18 -79Z"),e(s,"M0 -120L13 -93 7 -65 16 -75 0 -31Z"),e(r,"M0 -102L5 -87 0 -60Z"),e("#ffdf87","M0 -99L2 -89 0 -77Z"),e(o,"M5 -44Q5 -27 21 -32Q53 -56 81 -51Q56 -42 72 -14L51 5 13 18 4 -12Z"),e(a,"M2 -45Q17 -8 39 -36Q55 -43 71 -40L15 -18 3 -10Z"),e(r,"M7 -35Q19 -14 43 -34Q80 -54 91 -44Q72 -43 78 -38L89 -40 70 -28Q58 8 21 5L12 11 19 -1Q4 -6 7 -35"),e(s,"M15 -21Q22 -10 48 -24L75 -35 67 -23Q52 7 24 1L38 -2Q15 -4 15 -21"),e("#ff1530","M20 -16L61 -28Q46 2 20 -11"),e("#ffeb9e","M25 -14L55 -25Q46 -4 25 -14"),e("#ffffff","M31 -14L51 -22Q43 -9 31 -14"),e("#48112e","M37 -21L42 -16 40 -8 37 -12Z"),e(a,"M20 -33Q35 -59 74 -52Q41 -51 20 -33"),e(o,"M78 -27L69 -6 33 10Q63 4 78 -11L65 6 86 -2 92 -21 106 21 61 51 47 42 31 47 30 27 49 14 74 6 78 -4 88 -27Z"),e(a,"M70 -7Q71 3 28 17Q37 26 84 3L62 8Z"),e(s,"M95 -9Q93 12 65 15L75 20 46 28 62 26 52 41Q76 29 75 24L85 28Q104 16 95 -9"),e(r,"M6 17Q16 4 26 16L28 27Q27 35 11 27L2 30 16 23Q31 25 20 17Z"),e(o,"M1 -19L10 -7 7 7 16 12 0 18 3 6Z"),e(a,"M0 -18L4 1 1 12 0 18Z"),e(s,"M2 32Q39 35 37 21Q45 46 83 32Q62 46 68 62L49 93 51 108 32 91 -1 100Z"),e(r,"M-1 40Q9 27 25 37Q46 46 74 36Q61 43 59 58L45 91 21 88 -1 95Z"),e("#700f2a","M0 64Q37 59 49 69L35 86 0 91Z"),e(r,"M56 47Q70 55 79 46L68 64 54 73 61 63Z"),e(r,"M3 103L19 95 35 100 49 94 40 105 55 107 24 112 6 124 15 108Z"),e(s,"M0 102L8 111 0 122Z");for(let f=0;f<3;f++){const h=1+f*10,u=39+f*1.2;e("#fff2d6",`M${h} ${u}l9 1 -3 14 -5 2Z`),e("#ddc2b1",`M${h} ${88-2*f}l9 -2 -5 -13Z`)}t.restore()}t.fillStyle="#292031",t.fillRect(102,-124,25,248);const c=t.createLinearGradient(104,0,124,0);for(const[l,f]of[[0,"#03061a"],[.12,"#3e3756"],[.18,"#77728a"],[.28,"#29263c"],[.8,"#151223"],[1,"#000411"]])c.addColorStop(l,f);for(let l=0;l<15;l++){t.save(),t.translate(0,-120+16*l),t.fillStyle=c,t.fillRect(104,.42,20,15.16),t.fillStyle="#b78a58",t.fillRect(105,0,.65,16);for(const f of[4,12])t.fillStyle="#100819",t.beginPath(),t.arc(118,f,2.25,0,qi),t.fill(),t.fillStyle="#efb981",t.beginPath(),t.arc(118,f,1.38,0,qi),t.fill();t.lineWidth=1.6,t.strokeStyle="#cb1639",t.stroke(new Path2D("M110 0L115 4 110 8 115 12 110 16M115 0L110 4 115 8 110 12 115 16")),t.restore()}t.fillStyle="#bdbbd2",t.fillRect(-127,-94,25,218),t.fillStyle="#777896",t.strokeStyle="#eff2ff",t.lineWidth=.51;for(let l=0;l<13;l++)t.save(),t.translate(-125,-90+16*l),t.fill(new Path2D("M0 0L10 8 0 16M20 0L10 8 20 16")),t.stroke(new Path2D("M0 0L20 16M0 16L20 0M10 0L10 16M0 8L20 8")),t.restore();return t.fillStyle="#fff",t.fillRect(-128,-128,28,28),Qr=new bo(i),Qr.colorSpace=Ze,Qr}function q1(){if(ts)return ts;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"#fffbd6"),e.addColorStop(.11,"#ff1935"),e.addColorStop(.36,"#ff001868"),e.addColorStop(1,"#cd002000"),t.fillStyle=e,t.fillRect(0,0,128,128),ts=new bo(i),ts.colorSpace=Ze,ts}class Yl{p=[];uv=[];col=[];ids=[];tris=[];joint=0;x=0;y=0;z=0;at(t,e=0,n=0,r=0){this.joint=t,this.x=e,this.y=n,this.z=r}point(t,e,n,r,s=1,o=.04,a=.96){const c=new Vt(r);this.p.push(this.x+t,this.y+e,this.z+n),this.uv.push(o,a),this.col.push(c.r*s,c.g*s,c.b*s),this.ids.push(this.joint,0,0,0)}grid(t,e,n){for(let r=0;r<=e;r++)for(let s=0;s<=t;s++){const o=this.p.length/3,a=o+t+1;n(s/t,r),s<t&&r<e&&this.tris.push(o,a,o+1,o+1,a,a+1)}}rings(t,e=10,n=0,r=""){this.grid(e,t.length-1,(s,o)=>{const[a,c,l,f,h,u]=t[o],d=s*qi,_=1+n*le(d*5+o*.7),g=W1(Math.abs(le(d)),6),m=(.78-.22*le(d)+g*.65)*(_>1?.8:1),p=o/(t.length-1);r==="plate"?this.point(a+le(d)*f*_,c,l+Un(d)*h*_,u,m*1.43,(232+p*20)/256,(248-s*240)/256):r==="silk"?this.point(a+le(d)*f*_,c,l+Un(d)*h*_,u,m*1.4,(3+p*20)/256,(218-s*208)/256):this.point(a+le(d)*f*_,c,l+Un(d)*h*_,u,m)})}strand(t,e=8){const n=t.map(o=>new V(...o.slice(0,3)));let r=new V(0,0,1);const s=t.map((o,a)=>{const c=n[Math.min(a+1,n.length-1)].clone().sub(n[Math.max(0,a-1)]).normalize();Math.abs(c.dot(r))>.99&&(r=new V(1,0,0));const l=c.clone().cross(r).normalize();return r=l.clone().cross(c),[l,r]});this.grid(e,t.length-1,(o,a)=>{const[c,l,f,h,u]=t[a],d=o*qi,_=s[a][0].clone().multiplyScalar(le(d)).addScaledVector(s[a][1],Un(d));this.point(c+_.x*h,l+_.y*h,f+_.z*h,u,.64+.28*_.z-.24*_.x+.1*_.y)})}geometry(t=!1){const e=new Se;if(e.setAttribute("position",new jt(this.p,3)),e.setAttribute("color",new jt(this.col,3)),e.setAttribute("uv",new jt(this.uv,2)),t){const n=new Float32Array(this.ids.length);for(let r=0;r<n.length;r+=4)n[r]=1;e.setAttribute("skinIndex",new Cl(this.ids,4)),e.setAttribute("skinWeight",new jt(n,4))}return e.setIndex(this.tris),e}}function ff(i,t,e){const n=[[1.13,.02,.07],[1.08,.43,.33],[.93,.76,.54],[.68,.9,.68],[.41,.98,.72],[.2,.93,.75],[0,.96,.76],[-.17,1,.82],[-.32,.88,.81],[-.46,.74,.78],[-.63,.69,.78],[-.85,.6,.75],[-1.06,.54,.68],[-1.17,.39,.58],[-1.22,.19,.52],[-1.235,.02,.45]],r=e?64:27;i.grid(e?48:22,r,(s,o)=>{const a=Be(1.13,-1.235,o/r),c=n.findIndex(([M])=>M<=a),l=n[Math.max(c-1,0)],f=n[c<0?n.length-1:c],h=c===0?0:(a-l[0])/(f[0]-l[0]),u=s*2-1,d=u*Be(l[1],f[1],h),_=Math.abs(d),g=Be(l[2],f[2],h)*Math.sqrt(1-u*u),m=(M,E)=>Math.exp(-((M/E)**2)),p=m(a-.22-_*.33,.12)*m(_-.41,.4),S=m(a-.13-_*.13,.16)*m(_-.41,.27),y=m(_,.2)*m(a+.11,.35),v=g+.16*p-.113*S+.26*y+.12*m(a+.1,.13)*m(_-.6,.25),A=1-.55*u*u-.25*S+.3*y-.24*u+.24*p;i.point(d*t,a*t,v*t,16777215,A,.5+d/2.56,.5+a/2.56)});for(const s of[-1,1]){const o=(a,c=8)=>i.strand(a.map(([l,f,h,u,d])=>[s*l*t,f*t,h*t,u*t,d]),c);o([[.51,.63,.2,.32,ie],[.7,.84,.31,.27,ae],[.77,.91,.36,.27,$e],[.8,.96,.37,.25,ze],[.87,1.04,.39,.22,ln],[1.04,1.22,.43,.164,ln],[1.16,1.46,.46,.1,ln],[1.21,1.72,.52,.05,16775658],[1.205,1.98,.61,.001,ln]],e?13:7),o([[.88,.03,.01,.24,ae],[1.08,.09,.03,.22,ze],[1.38,.46,-.09,.001,ln]]),o([[.42,-.415,.57,.08,10650752],[.425,-.469,.68,.095,ln],[.437,-.64,.78,.06,ln],[.4,-.88,.85,0,ln]]),o([[.3,-.89,.66,.073,11374726],[.3,-.836,.72,.068,ln],[.31,-.7,.79,.043,ln],[.28,-.56,.81,0,ln]]),e&&(o([[.41,-.79,.55,.13,ie],[.43,-1,.38,.113,ae],[.25,-1.14,.35,.07,$e],[0,-1.17,.37,.06,ae]]),o([[1,.05,.07,.092,$e],[1.02,-.2,.07,.04,Pn],[1.01,-.29,.066,.091,$e],[1,-.4,.068,.044,Pn],[1.02,-.67,.053,.084,Qe],[1.06,-.94,-.07,0,ze]]))}}function uf(i=!0){return new fn({vertexColors:!0,map:X1(),side:Ce,fog:i,toneMapped:!1})}function ml(i){const t=new Ku(new jh({map:q1(),transparent:!0,blending:Fn,depthWrite:!1,fog:!1,toneMapped:!1}));return t.position.set(i*.39,.163,.83),t.scale.set(1.1,.8,1),t}function Y1(i){const t=new Yl,e=26,n=12;for(let a=0;a<e;a++)t.grid(2,n,(c,l)=>{const f=a%6===1?c===.5?Qe:ze:c===.5?ie:a%3===0?_r:ae;t.point(0,0,0,f,1-l/n*.65)});const r=t.geometry(),s=r.attributes.position,o=new _e(r,new fn({vertexColors:!0,side:Ce,fog:!1,toneMapped:!1}));return o.frustumCulled=!1,i.add(o),(a,c)=>{for(let l=0;l<e;l++){const f=l%2?1:-1,h=.5*l,u=le(h*7)*.35+.65,d=a*3.2+h*2.5;for(let _=0;_<=n;_++){const g=_/n,m=(1-g*g)*(l%6===1?.066:.14),p=f*(.92*u+g*(.57+c*.33)*u+.23*g*le(4*g+d)),S=.54+.19*Un(h)-g*(1.62+u*.49+.52*le(h*4))+g*g*(.42*le(d+4*g)+c*.55),y=-.25-.11*le(h)-.45*g+.38*le(d+g*6)*g,v=(l*(n+1)+_)*3;s.setXYZ(v,p-m,S,y),s.setXYZ(v+1,p,S,y+.065*(1-g)),s.setXYZ(v+2,p+m,S,y+.03)}}s.needsUpdate=!0}}function Z1(){const i=new In,t=new Yl;ff(t,1,!0),t.rings([[0,1.26,-.21,.02,.02,ae],[0,1.15,-.26,.6,.58,mn],[0,.8,-.26,.93,.82,ae],[0,.4,-.27,1.09,.91,ie],[0,.03,-.29,1.04,.9,ie],[0,-.39,-.29,.9,.77,ae],[0,-.93,-.25,.71,.61,ie],[0,-1.17,-.17,.44,.53,ie],[0,-1.19,-.17,0,0,ie]],30,.06);for(let l=0;l<28;l++){const f=qi*l/28,h=le(f),u=Un(f),d=le(4*f),_=l%3===0?mn:ae;t.strand([[.12*h,1.15,-.16+.16*u,.155,ae],[.56*h,1.02,-.2+.5*u,.22,_],[.85*h,.75,-.25+u*.75,.154,ae],[1.03*h,.4,-.28+.83*u,.085,_],[1.13*h,.02+.22*d,-.31+.85*u,.001,ie]],5)}for(const l of[-1,1]){const f=[];for(let h=0;h<=30;h++){const u=h/30*1.77;f.push([l*1.14*le(u),-.12+.38*u+.038*le(u*31),-.31-.995*Un(u),.065,h%2?Qe:Pn])}t.strand(f,7),t.strand([[0,-.09,-1.33,.085,$e],[.39*l,-.36,-1.26,.065,Qe],[.5*l,-.61,-1.14,.082,Pn],[.35*l,-.67,-1.12,.072,Qe],[0,-.12,-1.36,.06,$e]]),t.strand([[0,-.14,-1.32,.056,Qe],[l*.23,-.9,-1.06,.04,Pn],[l*.24,-.96,-1,.061,$e],[l*.26,-1.07,-.98,.036,Pn],[l*.32,-1.28,-.92,.078,Qe],[l*.36,-1.5,-.79,0,ze]])}for(const l of[.36,.43]){const f=[];for(let h=0;h<=36;h++){const u=h/36*qi;f.push([l*le(u),.46+l*Un(u),-1.32+.05*Un(u),l>.4?.015:.035,l>.4?$e:Pn])}t.strand(f,5)}for(const l of[-1,1])t.strand([[0,.75,-1.34,.009,$e],[l*.14,.46,-1.34,.088,Qe],[0,.17,-1.34,.009,$e]]);const e=new _e(t.geometry(),uf(!1));i.add(e);const n=Y1(e),r=[ml(-1),ml(1)];e.add(...r);let s=0,o=0,a=!1;function c(l,f,h,u){const d=u?1:an(h,.36,1);u&&!a&&(o=1),a=u,s=d>=s?d:Math.max(d,s-l*3.45),o=Math.max(0,o-l*2.8),e.rotation.order="YXZ",e.rotation.y=(1-s)*Ro+.05*le(f*2)*(1-s),e.rotation.z=.065*le(f*1.7)+.23*o**2,e.rotation.x=.1+.08*le(f*2.1)+.16*s,e.position.y=-.45+.12*le(f*2.1)-o*.24,e.position.z=s*.51+o*.65,e.scale.setScalar(1.34+.125*s+.22*o);for(const _ of r)_.material.opacity=(.93+.07*le(10*f))*an(s,.78,1),_.scale.x=1.16+o*2.3;n(f,s)}return c(0,0,0,!1),{root:i,update:c}}function j1(){const i=new Yl,t=[];function e(l,f,h,u){const d=t.push({parent:l,x:f,y:h,z:u})-1;return i.at(d,f,h,u),d}const n=e(-1,0,.91,0);i.rings([[0,-.31,-.08,.34,.22,ae],[0,-.285,-.07,.34,.22,mn],[0,-.14,-.04,.29,.206,ae],[0,.03,0,.209,.173,ie]],16,.12,"silk");const r=e(n,0,1.005,0);i.y=.91,i.rings([[0,-.03,0,.221,.173,ie],[0,.17,0,.194,.168,ae],[0,.4,.01,.302,.174,mn],[0,.54,.01,.32,.15,ae],[0,.65,.015,.13,.105,ie]],16,.07,"silk");for(let l=0;l<3;l++){const f=.36-l*.081,h=.265-l*.028;i.rings([[0,f+.043,.004,h-.019,.164,9474221],[0,f+.005,.005,h,.183,15657727],[0,f-.054,.007,h+.016,.191,16777215]],14,0,"plate")}i.rings([[0,-.041,0,.226,.179,ie],[0,0,0,.227,.183,ze],[0,.054,0,.219,.181,Pn],[0,.069,0,.219,.181,$e],[0,.074,0,.206,.171,ie]],12);for(const l of[-1,1])i.strand([[l*.26,.51,.079,.048,_r],[l*.16,.37,.175,.031,ae],[0,.21,.19,.034,mn],[-l*.16,.05,.135,.022,_r]],5),i.strand([[l*.251,.53,.074,.023,Pn],[l*.166,.37,.205,.013,Qe],[0,.21,.222,.015,ze]],5),i.strand([[0,.235,.238,.009,$e],[l*.06,.31,.244,.016,ln],[0,.399,.222,.009,$e]],5);i.strand([[0,.25,.225,.008,ze],[0,.31,.24,.038,Qe],[0,.378,.219,.004,Qe]],5),i.rings([[0,.456,.032,.243,.213,ie],[0,.506,.031,.28,.25,ze],[0,.56,.01,.27,.22,Pn],[0,.62,.008,.22,.174,ie]],12,.085,"silk");const s=e(r,0,1.387,-.129);i.y=.91,i.z=0;for(const l of[-1,1])for(let f=0;f<4;f++){const h=Ro*(f+.5)/4,u=l*le(h),d=Un(h);i.strand([[u*.22,.44,d*.09-.09,.122,ae],[u*.31,.18,d*.16-.17,.112,ie],[u*.33,-.12,d*.16-.24,.107,f%2===1?ae:mn],[u*.43,-.33,d*.18-.33,.083,f===0?Pn:ae],[u*.5,-.61-.09*le(f*5),d*.17-.51,.001,f%2===1?ie:ze]],5)}const o=e(r,0,1.654,.131);i.rings([[0,-.215,-.077,.23,.19,ie],[0,-.109,-.051,.197,.158,ae],[0,.072,-.046,.204,.166,ie],[0,.178,-.056,.16,.143,mn],[0,.215,-.081,.097,.122,ae],[0,.241,-.138,.001,.001,mn]],12,.027,"silk"),i.z+=.083,ff(i,.151,!1);const a=[],c=[];for(const l of[-1,1]){const f=e(r,l*.303,1.411,0);i.rings([[0,.102,0,.035,.035,_r],[0,.035,0,.151,.157,mn],[l*.025,-.081,0,.166,.16,ae],[l*.027,-.101,0,.164,.16,ze],[l*.03,-.144,0,.16,.153,ie],[0,-.289,0,.085,.087,ae],[0,-.342,0,.083,.08,ie]],9,.04,"silk");for(let _=0;_<2;_++){const g=.103-_*.104,m=.165-.015*_;i.rings([[l*.035,g,0,m-.065,m-.076,13156542],[l*.047,g-.05,0,m,m,15131125],[l*.061,g-.108,0,m+.027,m+.005,16777215]],12,0,"plate")}i.strand([[l*.089,.021,0,.063,ie],[l*.18,.078,0,.036,ze],[l*.233,.16,-.015,.001,$e]],5);const h=e(f,l*.303,1.073,0);i.rings([[0,.06,0,.064,.065,ie],[0,0,0,.084,.09,_r],[0,-.042,0,.097,.096,ae],[0,-.16,0,.079,.079,mn],[0,-.202,0,.067,.07,ze],[0,-.23,0,.067,.067,$e],[0,-.29,0,.068,.068,ie],[0,-.365,.02,.08,.078,ae],[0,-.412,.05,.059,.06,ie]],9),i.rings([[0,-.022,0,.099,.097,9802402],[0,-.081,0,.112,.104,16119295],[0,-.2,0,.076,.073,16777215]],10,0,"plate"),i.strand([[l*.078,.085,0,.01,Qe],[l*.131,-.075,0,.043,ze],[l*.095,-.21,0,.011,Qe]],5);for(let _=-1;_<=1;_++){const g=.048*_,m=.67+.091*(1-Math.abs(_));i.strand([[g,-.355,.07,.032,ze],[g*1.52,-.458,.097,.032,Qe],[g*1.96,-.59,.131,.017,16750187],[g*2.25,-m,.213,.001,ln]],5)}c.push({s:l,upper:f,lower:h});const u=e(n,l*.125,.91,0);i.rings([[0,.038,0,.08,.08,ie],[0,-.14,0,.146,.129,ae],[0,-.31,0,.114,.112,mn],[0,-.39,0,.082,.088,ie]],9,.07,"silk");const d=e(u,l*.125,.522,0);i.rings([[0,.073,0,.079,.076,ae],[0,.013,.016,.099,.094,mn],[0,-.092,0,.091,.087,ae],[0,-.111,0,.092,.086,ze],[0,-.142,0,.094,.088,ie],[0,-.26,0,.071,.076,ae],[0,-.363,.006,.07,.075,ie],[0,-.387,.011,.077,.077,_r],[0,-.432,.049,.097,.143,ie],[0,-.488,.066,.103,.166,ae],[0,-.492,.066,0,0,ie]],9),a.push({s:l,thigh:u,shin:d})}return{geometry:i.geometry(!0),joints:t,arms:c,legs:a,hips:n,body:r,head:o,cape:s}}function $1(){mh??=j1();const{geometry:i,joints:t,hips:e,body:n,head:r,cape:s,arms:o,legs:a}=mh,c=new In,l=uf(),f=new Qu(i,l),h=t.map(()=>new Kh);t.forEach(({parent:S,x:y,y:v,z:A},M)=>{const E=h[M];E.position.set(y,v,A),S===-1?f.add(E):(h[S].add(E),E.position.sub(t[S]))}),c.add(f),f.bind(new Dl(h)),f.frustumCulled=!1;const u=ml(0);u.position.set(0,.023,.208),u.scale.set(.47,.11,1),h[r].add(u);const d=Math.random()*qi,_=new V;let g=0,m=0;function p(S,y,{speed:v=0,attack:A=0,strike:M=0,hit:E=0,air:w=!1,dying:x=0}){const b=[.67,.54,.66][M]??.67,I=an(A,0,b*.58),C=1-an(A,b+.125,1),D=I*C,z=M===2?D:0,F=an(A,b-.16,b+.14),O=an(A,b,b+.13),P=M===0?-1:1,N=z*Math.sin(Ro*an(A,.205,.665)),L=z*an(A,.48,.706),H=D*an(A,b-.2,b+.06),k=an(x,.16,.84),j=an(x,.58,1),it=Math.max(E,x>0?1-an(x,.12,.54):0),ct=le(d)>0?1:-1;m=Be(m,v,1-Math.exp(-S*21));const ft=w?0:m*(1-D)*(1-it);g+=S*(2.3+ft*9.5);const X=g+d,W=le(y*3+d),J=h[n],at=h[e],lt=h[r],Tt=(D-z)*Be(-.76,.92,F)+it*ct*.55+.13*le(X)*ft,Ot=.18+.16*ft+D*.06+H*.18-.89*N+.62*L-.92*it,B=(D-z)*P*Be(.26,-.21,F)+ct*(.37*it+.96*k);at.position.z=.32*H-.19*it-.37*k,at.position.x=P*(D-z)*.1+.22*ct*k,at.rotation.set(.028,.2*Tt,.03*W+.35*ct*k,"YXZ"),J.rotation.set(Ot-.3*k,.8*Tt,B,"YXZ"),lt.rotation.set(-.19-.52*Ot+.056*W+.36*k,-.79*Tt,-.5*B,"YXZ"),h[s].rotation.set(-Ot*.64+.32*ft+.37*H+.071*W,.65*Tt,-.26*B,"YXZ");for(const{s:K,upper:ht,lower:rt}of o){const Ct=le(X)*K*ft,gt=-.17-.65*Ct,Et=-K*.22,Lt=K*(.36+.09*W);let $t,U,T,Z;if(M===2){const st=an(A,.105,.374);$t=Be(-.51,-2.92,st)+1.52*L,U=K*.18,T=K*(.3+.36*(1-st)),Z=-.84+.51*st+.28*L}else K===P?($t=M===0?Be(-1.81,-1.27,F):Be(-.87,-2.18,F),U=M===0?Be(-.71,.66,F):Be(-.77,.97,F),T=K*.08,Z=-.85*(1-F)-.08-.43*O):($t=.25-.51*F,U=K*(.58+.33*F),T=K*(.58+.45*F),Z=-1.32+.69*F);const Q=it+(w?.42:0);h[ht].rotation.set(Be(gt,$t,D)+.47*Q-.4*k,Be(Et,U,D)+.37*K*Q,Be(Lt,T,D)+K*(.76*Q+.36*k),"YXZ"),h[rt].rotation.set(Be(-.67-.34*Ct,Z,D)+.34*Q,0,-K*.11)}let $=0;for(const{s:K,thigh:ht,shin:rt}of a){const Ct=le(X)*K*ft,gt=D*(.48-.13*K*P)+L*.76+N*(.62+K*.34),Et=(w?.64+.26*K:.28+.72*Math.max(0,-K*Un(X))*ft)+gt+1.17*k,Lt=K*P*(.43*H-.21*D);if(h[ht].rotation.set(-.54*Et-.69*Ct-Lt-(w?.36*K:0)-.43*it-.72*k,K*.09,K*(.18+.19*D+.18*k)),h[rt].rotation.x=Et,!w)for(const $t of[-.08,.221])_.set(0,-.488,$t).applyQuaternion(h[rt].quaternion).add(h[rt].position).applyQuaternion(h[ht].quaternion).add(h[ht].position).applyQuaternion(at.quaternion),$=Math.min($,_.y)}at.position.y=Be(w?.89:-$+.005*W,.205,k)+.54*N,f.scale.setScalar(1-.85*j),l.transparent=x>0,l.opacity=1-j,l.color.setRGB(1+E*26+D*.77+5*j,1+E*15-.65*j,1+E*18-.42*j),u.material.opacity=(.52+.07*W+.4*D)*(1-k),u.scale.x=.47+.31*D}return p(0,0,{}),{root:c,update:p}}const lo=["#ff3b51","#32edff","#ff2740","#ff872e","#5dafff","#f52b62","#f73132","#1cc9ff"],K1=new Yt,ni=(i,t)=>i-t*Math.floor(i/t);let J1;function va(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function cn(i,t,e,n,r,s){const o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,r),o.addColorStop(.3,r+"70"),o.addColorStop(1,r+"00"),i.fillStyle=o;const a=i.globalAlpha;i.globalAlpha=a*s,i.fillRect(t-n,e-n,n*2,n*2),i.globalAlpha=a}function Q1(){let i=749;const t=()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296,e=cf(t),n=e.fronts.image,r=e.signs.image,s=va(512,2048),o=s.getContext("2d");o.fillStyle="#0e152a",o.fillRect(0,0,512,2048),o.globalCompositeOperation="lighter";for(const g of[-1,1])for(let m=-1;m<10;m++){const p=m*256+(g===1?0:128),S=ni(g===1?-m-1:m,8);cn(o,256+g*104,p,173,lo[S],.31),cn(o,256+g*122,p,88,lo[S],.39),cn(o,256+g*51,p+66,85,"#39aaee",.09);for(let y=0;y<11;y++){const v=256+g*(74+t()*91);o.fillStyle=lo[S],o.globalAlpha=.07+t()*.235,o.fillRect(v,p-105-t()*65,t()*6+2,157+t()*150)}o.globalAlpha=.35,o.drawImage(r,S*160,0,160,576,256+g*109-17,p-92,34,175),o.globalAlpha=1,cn(o,256+g*151,p+89,128,"#7fdbff",.38)}for(let g=0;g<2400;g+=276)cn(o,256,g,170,"#ff2651",.092);o.globalCompositeOperation="source-over",o.fillStyle="#c9cbd073";for(let g=0;g<2;g++){for(let m=-4;m<=4;m++)o.fillRect(248+32*m,1024*g+38,16,55);o.fillRect(104,1024*g+6,304,7)}for(let g=125;g<2048;g+=171)o.fillRect(254,g,4,66);for(const g of[96,414])o.fillRect(g,0,3,2048);o.fillStyle="#191d36";for(const g of[0,438])o.fillRect(g,0,74,2048);o.fillStyle="#50576c";for(const g of[72,438])o.fillRect(g,0,4,2048);o.fillStyle="#6f502c";for(const g of[39,473])o.fillRect(g,0,7,2048);o.fillStyle="#0a0b19";for(let g=10;g<2048;g+=24)o.fillRect(0,g,74,1),o.fillRect(438,g,74,1);for(let g=90;g<2048;g+=230){o.fillRect(80,g,8,18),o.fillRect(424,g,8,18);const m=g%4===0?332:172;o.save(),o.fillStyle="#313348",o.beginPath(),o.arc(m,g,12,0,Math.PI*2),o.fill(),o.strokeStyle="#737f92",o.lineWidth=1,o.stroke(),o.strokeStyle="#10182f",o.lineWidth=1.5,o.beginPath(),o.arc(m,g,9,0,Math.PI*2),o.stroke(),o.fillStyle="#171929";for(let p=0;p<5;p++)o.fillRect(m-6,g-6+p*3,12,1);o.restore()}for(let g=0;g<45;g++){let m=t()*353+79,p=t()*2048;o.beginPath(),o.moveTo(m,p);for(let S=0;S<18;S++)m+=t()*6-2,p+=t()*5-2,o.lineTo(m,p);o.strokeStyle="#06071970",o.stroke()}const a=o.getImageData(0,0,512,2048).data,c=new Uint32Array(512*2048);for(let g=0;g<2048;g++){const m=(t()-.5)*5;for(let p=0;p<512;p++){const S=.71+t()*.42,y=p>76&&p<435&&Math.abs(p-256)<151?Math.round((m+(t()-.5)*4.1)*.66):0,v=(g*512+p+y)*4;c[g*512+p]=Math.min(255,a[v]*S)|Math.min(255,a[v+1]*S)<<8|Math.min(255,a[v+2]*S)<<16}}const l=va(512,512),f=l.getContext("2d");cn(f,256,256,256,"#ff2038",.83);const h=f.createRadialGradient(259,206,0,256,256,121);h.addColorStop(0,"#aa1321"),h.addColorStop(1,"#ff4238"),f.fillStyle=h,f.beginPath(),f.arc(256,256,117,0,Math.PI*2),f.fill(),f.clip();for(let g=0;g<2600;g++)f.fillStyle=g%3?"#240c2511":"#ffe48214",f.fillRect(126+t()*254,126+t()*254,t()*14,t()*7);const u=new Uint32Array(65);for(let g=0;g<65;g++)u[g]=Math.round(255*Math.exp(-g*g*88e-5))<<24;const d=new Uint32Array(n.getContext("2d").getImageData(0,0,3072,768).data.buffer),_=va(1,1);return{moon:l,signs:r,wet:c,shops:d,fog:u,raster:_,props:hf().image,ctx:_.getContext("2d"),frame:null,last:[]}}function t_(i,t,e){const n=i.canvas.width,r=i.canvas.height,s=Math.min(.74,Math.sqrt(36e4/(n*r))),o=Math.max(1,Math.round(n*s)),a=Math.max(1,Math.round(r*s)),{raster:c,shops:l,wet:f,fog:h}=e,u=t.matrixWorld.elements,d=t.projectionMatrix.elements,_=u[12],g=u[13],m=u[14],p=[o,a,_,g,m,u[8],u[9],d[0],d[5]];if(p.some((S,y)=>Math.abs(S-e.last[y])>2e-5||e.last[y]===void 0)){e.last=p,(c.width!==o||c.height!==a||!e.frame)&&(c.width=o,c.height=a,e.frame=e.ctx.createImageData(o,a));const S=new Uint32Array(e.frame.data.buffer),y=u[0]*2/(o*d[0]),v=u[2]*2/(o*d[0]);let A=0;for(let M=0;M<a;M++){const E=(1-(2*M+1)/a)/d[5];let w=u[4]*E-u[8]-u[0]/d[0],x=u[6]*E-u[10]-u[2]/d[0];const b=u[5]*E-u[9],I=b<0?Math.min(64,-g/b):64,C=h[I|0];for(let D=0;D<o;D++,A++,w+=y,x+=v){const z=_+I*w;if(z<-7.82||z>7.82){const F=z<0?-1:1,O=(F*7.82-_)/w,P=(((m+O*x)*F-(F>0?4:0)+256)*48|0)%3072,N=g+O*b,L=14.7+(P/384|0)%4;if(N>=L){S[A]=0;continue}const H=767-(N*768/L|0);S[A]=l[H*3072+P]&16777215|h[O|0]}else if(I===64)S[A]=0;else{const F=(-(m+I*x)*32|0)&2047;S[A]=f[(F<<9)+((z+8)*32|0)]|C}}}e.ctx.putImageData(e.frame,0,0)}i.drawImage(c,0,0,n,r)}function e_(i,t,e,n,r=0,s){const o=J1??=Q1(),a=i.canvas.width,c=i.canvas.height,l=c*.5*t.projectionMatrix.elements[5],f=K1.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).elements;function h(M,E,w){const x=Math.max(.6,f[3]*M+f[7]*E+f[11]*w+f[15]);return[(.5+.5*(f[0]*M+f[4]*E+f[8]*w+f[12])/x)*a,(.5-.5*(f[1]*M+f[5]*E+f[9]*w+f[13])/x)*c,l/x]}const[u,d,_]=h(t.position.x,t.position.y+15.5,t.position.z-100),g=i.createLinearGradient(0,0,0,c*.38);g.addColorStop(0,"#150e27"),g.addColorStop(.6,"#442439"),g.addColorStop(1,"#1f2845"),i.fillStyle=g,i.fillRect(0,0,a,c),i.drawImage(o.moon,u-17.3*_,d-17.3*_,34.6*_,34.6*_),i.fillStyle="#14162d";for(let M=-8;M<9;M++){const E=(5+2*Math.sin(M*9.3))*_;i.fillRect(u+M*1.74*_,d+15.3*_-E,1.84*_,E)}t_(i,t,o),i.strokeStyle="#c3e9ff40",i.lineWidth=.71;for(let M=0;M<64;M++){const E=ni(M*.920175+Math.sin(M*.7)*.41,1),w=ni(e*(.53+E*.65)+M*.385,1),x=E*10.24-5.12,b=ni(M*.75343*12+n,12)-n-10,I=h(x,0,b),C=(.03+w*.124)*I[2];I[0]<0||I[0]>a||I[1]>c||(i.globalAlpha=(1-w)*.75,i.beginPath(),i.ellipse(I[0],I[1],C,C*Math.min(.71,I[2]*3.3/l),0,0,Math.PI*2),i.stroke())}if(i.globalAlpha=1,s?.power){const[M,E,w]=h(s.x,0,-s.s);i.save(),i.translate(M,E),i.scale(1,.57),i.globalCompositeOperation="lighter",cn(i,0,0,w*2.87,"#ffda9e",s.power*.78),i.restore()}function m(M,E,w,x,b,I){const[C,D,z]=h(E,w,x);i.drawImage(o.props,M*256,0,256,512,C-b*z*.5,D-I*z*.5,b*z,I*z)}function p(M,E,w,x){i.strokeStyle=w,i.lineWidth=Math.max(.65,x),i.beginPath(),i.moveTo(M[0],M[1]),i.lineTo(E[0],E[1]),i.stroke()}function S(M,E,w,x,b,I){const C=h(M,w,E),D=h(M,x,E);p(C,D,b,I*C[2])}function y(M,E,w,x="#090918"){i.strokeStyle=x,i.lineWidth=Math.max(.68,c*.0013),i.beginPath(),i.moveTo(M[0],M[1]),i.quadraticCurveTo((M[0]+E[0])/2,(M[1]+E[1])/2+w,E[0],E[1]),i.stroke()}const v=t.position.z;for(let M=Math.floor((v-1)/8);M>=Math.floor((v-48)/8);M--){const E=M*8-1;if(v-E>3)for(const w of[-1,1]){const x=h(w*6.06,7.28,E);for(const b of[7.28,7.56,8.36])y(h(w*6.06,b,E),h(w*6.06,b,E-8),x[2]*.62);M%4===0&&(y(x,h(-w*6.06,7.3,E),x[2]*2.31),y(h(w*6.1,7.61,E),h(-w*6.13,7.46,E),x[2]*1.97))}}const A=[];for(let M=Math.floor((v-54)/8);M<=Math.ceil(v/8);M++)for(const E of[-1,1]){const w=M*8+(E===1?4:0);A.push({z:w-4,i:M,s:E})}for(let M=-184;M<=-160;M+=6)v-M<54&&A.push({z:M,torii:!0});A.sort((M,E)=>M.z-E.z);for(const{z:M,i:E,s:w,torii:x}of A){const b=v-M;if(b<1.15||b>52)continue;if(i.globalAlpha=Math.exp(-.00119*b*b),x){const H=h(0,4,M)[2];for(const k of[-1,1]){const j=k*5.57;S(j,M,0,7,"#c11529",.63),S(j-.18*k,M,0,7,"#fa4530",.088),S(j,M,0,1.25,"#111323",.78),S(j,M,1.25,1.37,"#f0ad52",.82);for(let it=0;it<2;it++){const ct=j-k*(1+it*.91);S(ct,M,4.45,5.5,"#131327",.04),S(ct,M,3.66,4.45,"#ffb963",.42);const ft=h(ct,4,M);cn(i,ft[0],ft[1],H*1.25,"#ff3f20",.64)}p(h(0,6.82,M),h(k*5,6.82,M),"#c71131",H*.53),p(h(k*5,6.82,M),h(k*8,7.41,M),"#c71131",H*.53),p(h(k*5,7.15,M),h(k*8,7.74,M),"#0c1323",H*.18)}p(h(-5,7.15,M),h(5,7.15,M),"#0c1323",H*.18),p(h(-7,5.56,M),h(7,5.56,M),"#d81730",H*.39),S(0,M,5.47,6.83,"#ffbf72",.84),S(0,M,5.53,6.76,"#121225",.75),m(2,0,6.13,M,.81,1.32),y(h(-5.56,5.41,M),h(5.56,5.41,M),H*1.3,"#f5d2b2");for(let k=-4;k<=4;k++)S(k,M,4.35+.021*k*k,4.8+.021*k*k,"#ffefd9",.11);continue}const I=ni(E*w+(w>0?-1:0),8),C=lo[I],[D,z,F]=h(6.77*w,5.59+I%3*.34,M);if(D<-3*F||D>a+3*F)continue;const O=1.22*F,P=(3.8+I%3*.23)*F,N=h(7.33*w,3.13,M-3.75),L=h(7.33*w,3.13,M+3.75);if(p(N,L,"#0d0e1b",F*.21),p(N,L,C,F*.027),i.fillStyle="#090d20",i.fillRect(D-O*.55,z-P*.516,O*1.1,P*1.032),i.drawImage(o.signs,I*160,0,160,576,D-O*.5,z-P*.5,O,P),cn(i,D,z,F*2.24,C,.28),I%2===1)for(const H of[-2.5,2.5]){const k=M+H,j=6.92*w;S(j,k,2.24,3.1,"#141327",.044),S(j,k,2.25,2.86,"#ff3c25",.357),S(j,k,2.37,2.76,"#ff9869",.372),m(5,j,2.55,k,.29,.51);const it=h(j,2.55,k);cn(i,it[0],it[1],it[2]*1.1,"#ff352d",.54)}if(I===1||I===7){m(1,7.07*w,1.05,M-1.32,1.04,1.81);const[H,k,j]=h(7.07*w,1.52,M-1.32);cn(i,H,k,j*1.21,"#60cfff",.41)}if(I===0||I===2||I===5){S(6.37*w,M+.46,.19,.7,"#17243b",.1),m(0,6.37*w,1,M+.46,.56,1.15);for(const H of[-2.2,2.2]){const[k,j,it]=h(5.56*w,0,M+H);i.fillStyle="#0e1221",i.fillRect(k-.24*it,j-.087*it,it*.48,it*.12),i.fillStyle="#bd1532",i.beginPath(),i.moveTo(k-.19*it,j-.08*it),i.lineTo(k+.19*it,j-.08*it),i.lineTo(k+.04*it,j-.73*it),i.lineTo(k-.04*it,j-.73*it),i.fill(),i.fillStyle="#f1d6ad",i.fillRect(k-.102*it,j-.5*it,.204*it,.093*it)}p(h(5.56*w,.52,M-2.2),h(5.56*w,.52,M+2.2),"#ce9530",.058*F)}for(const H of[-2.86,0,2.86])S(5.94*w,M+H,.1,.91,"#323b55",.14),S(5.94*w,M+H,.77,.9,"#ff6b39",.15);if(p(h(5.94*w,.88,M-2.86),h(5.94*w,.88,M+2.86),"#465168",.081*F),p(h(5.94*w,.56,M-2.86),h(5.94*w,.56,M+2.86),"#2c354b",.059*F),E%2===0){const H=6.14*w,k=M+2.89;S(H,k,.07,9.32,"#141b2d",.19),S(H,k,.07,2.2,"#101523",.25);for(let ct=0;ct<4;ct++)S(H,k,.29+ct*.41,.44+ct*.41,"#e3a539",.264);const j=h(4.58*w,5.12,k),it=h(H,2.36,k);p(j,h(H,5.12,k),"#111527",.133*j[2]),p(h(4.03*w,5.1,k),h(5.12*w,5.1,k),"#d5faff",j[2]*.09),i.fillStyle="#0c1223",i.fillRect(it[0]-it[2]*.31,it[1]-it[2]*.16,.62*it[2],it[2]*.32),i.fillStyle="#ff3041",i.fillRect(it[0]-it[2]*.16,it[1]-it[2]*.06,.32*it[2],it[2]*.12),cn(i,it[0],it[1],it[2]*(1+r),"#ff1834",.52+.44*r),cn(i,j[0],j[1],j[2]*1.37,"#4dbbff",.57)}}if(i.globalAlpha=1,r>0){const M=i.createLinearGradient(0,0,0,c);M.addColorStop(0,"#ae1226"),M.addColorStop(.42,"#ff1c26"),M.addColorStop(1,"#650819"),i.fillStyle=M,i.globalAlpha=r*.3,i.fillRect(0,0,a,c),i.globalAlpha=1}i.strokeStyle="#b4dbff52",i.lineWidth=Math.max(.64,c*.001),i.beginPath();for(let M=0;M<172;M++){const E=ni(M*.618033-e*.056,1)*a,w=ni(M*.3717+e*(.76+M%7*.087)+n*.005,1)*c,x=c*.008*(1+M%3);i.moveTo(E,w),i.lineTo(E-x*.19,w+x)}i.stroke(),i.fillStyle="#ff582bba";for(let M=0;M<39;M++){const E=ni(M*.7221+Math.sin(M+e)*.025,1)*a,w=ni(M*.3417-e*.02,1)*c,x=1+M%3*.58;i.fillRect(E,w,x,x*1.25)}}const gh=new WeakMap,xa=new WeakMap,_h=new WeakMap,Ir=new Yt,vh=new Yt,df=new Float32Array(4097);for(let i=0;i<=4096;i++){const t=i/4096;df[i]=255*(t<.0031308?t*12.92:1.055*Math.pow(t,1/2.4)-.055)}function Ma(i){return i>1?255*Math.sqrt(i):df[Math.max(0,Math.round(i*4096))]}function n_(i){const t=i?.image;if(!t?.width||!t.height)return null;if(xa.has(t))return xa.get(t);let e=null;try{const n=Math.min(1,1024/Math.max(t.width,t.height)),r=document.createElement("canvas"),s=r.width=Math.max(1,Math.round(t.width*n)),o=r.height=Math.max(1,Math.round(t.height*n)),a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(t,0,0,s,o),e={w:s,h:o,rgba:a.getImageData(0,0,s,o).data}}catch{}return xa.set(t,e),e}function i_(i){let t=gh.get(i);if(t)return t;const e=i.index?.array,n=e?Uint32Array.from(new Set(e)):Uint32Array.from({length:i.attributes.position.count},(s,o)=>o);let r=n;if(e){const s=new Map;for(let o=0;o<n.length;o++)s.set(n[o],o);r=Uint32Array.from(e,o=>s.get(o))}return t={order:n,tris:r,p:new Float32Array(n.length*9)},gh.set(i,t),t}let gl=0;function r_(i){const t=i.skeleton;let e=_h.get(t);if(e||(e={pass:0,matrices:new Float32Array(t.bones.length*16)},_h.set(t,e)),e.pass!==gl||!e.bind.equals(i.bindMatrix)){t.update(),e.pass=gl,e.bind=i.bindMatrix,Ir.multiply(i.bindMatrixInverse);for(let n=0;n<t.bones.length;n++)vh.fromArray(t.boneMatrices,n*16).premultiply(Ir).multiply(i.bindMatrix),vh.toArray(e.matrices,n*16)}return e.matrices}function s_(i,t,e,n){const{order:r,p:s,tris:o}=i_(i.geometry),{position:a,normal:c,color:l,uv:f,skinIndex:h,skinWeight:u}=i.geometry.attributes,d=e.projectionMatrix.elements;Ir.multiplyMatrices(e.matrixWorldInverse,i.matrixWorld);const _=i.isSkinnedMesh&&h&&u,g=_?r_(i):Ir.elements,m=t.color?.r??1,p=t.color?.g??1,S=t.color?.b??1,y=c&&!t.isMeshBasicMaterial&&!t.isMToonMaterial,v=f&&n_(t.map),A=t.vertexColors&&l,M=A&&!y&&!v,E=n.hw*d[0],w=n.hh*d[5],x=n.hw*(1-d[8]),b=n.hh*(1+d[9]),I=v?.w??0,C=v?.h??0;let D=1/0,z=1/0,F=-1/0,O=-1/0;for(let N=0;N<r.length;N++){const L=r[N],H=N*9,k=a.getX(L),j=a.getY(L),it=a.getZ(L);let ct=0,ft=0,X=0,W=0,J=0,at=0;const lt=c?.getX(L)??0,Tt=c?.getY(L)??0,Ot=c?.getZ(L)??0;for(let gt=0;gt<(_?4:1);gt++){const Et=_?u.getComponent(L,gt):1;if(!Et)continue;const Lt=_?h.getComponent(L,gt)*16:0;ct+=(g[Lt]*k+g[Lt+4]*j+g[Lt+8]*it+g[Lt+12])*Et,ft+=(g[Lt+1]*k+g[Lt+5]*j+g[Lt+9]*it+g[Lt+13])*Et,X-=(g[Lt+2]*k+g[Lt+6]*j+g[Lt+10]*it+g[Lt+14])*Et,c&&!M&&(W+=(g[Lt]*lt+g[Lt+4]*Tt+g[Lt+8]*Ot)*Et,J+=(g[Lt+1]*lt+g[Lt+5]*Tt+g[Lt+9]*Ot)*Et,at+=(g[Lt+2]*lt+g[Lt+6]*Tt+g[Lt+10]*Ot)*Et)}if(!(X>=e.near&&X<=e.far)){s[H+2]=0;continue}const B=1/X,$=x+ct*B*E,K=b-ft*B*w;s[H]=$,s[H+1]=K,s[H+2]=B,$<D&&(D=$),$>F&&(F=$),K<z&&(z=K),K>O&&(O=K);let ht=m,rt=p,Ct=S;if(A&&(ht*=l.getX(L),rt*=l.getY(L),Ct*=l.getZ(L)),c&&!M){const gt=(at<0?-1:1)/(Math.sqrt(W*W+J*J+at*at)||1);W*=gt,J*=gt,at*=gt;const Et=-.56*W+.78*J+.29*at;if(y){const Lt=Et<-.07?.46:Et>.69?1.1:.9,$t=(1-at)**3*.55;ht=ht*Lt+.46*Math.max(0,ht-Ct)+$t*(W>0?1:.2),rt=rt*Lt+$t*(W>0?.03:.65),Ct=Ct*(Lt+.14)+$t*(W>0?.07:1)}else{const Lt=Et<-.13?.62:Et>.68?1.12:.94;ht*=Lt,rt*=Lt,Ct*=Lt+.06}}s[H+3]=Ma(ht),s[H+4]=Ma(rt),s[H+5]=Ma(Ct),s[H+6]=(A&&l.itemSize===4?l.getW(L):1)*t.opacity,v&&(s[H+7]=f.getX(L)*I,s[H+8]=(t.map.flipY?1-f.getY(L):f.getY(L))*C)}if(F<0||D>=2*n.hw||O<0||z>=2*n.hh||F<D)return;n.x0=Math.min(n.x0,D),n.x1=Math.max(n.x1,F),n.y0=Math.min(n.y0,z),n.y1=Math.max(n.y1,O);const P=t.blending===Fn;(P?n.effects:n.solid).push({tris:o,p:s,tex:v,add:P,alpha:t.alphaTest||.12})}const xh=new WeakMap;let vs=new Float32Array(0),wn,Tr;function o_(i,t,e){if(!i.canvas||i.canvas.width<t||i.canvas.height<e){const n=i.canvas=document.createElement("canvas");n.width=Math.ceil(Math.max(t,i.pixels?.width||0)/32)*32,n.height=Math.ceil(Math.max(e,i.pixels?.height||0)/32)*32,i.target=n.getContext("2d",{willReadFrequently:!0}),i.pixels=i.target.createImageData(n.width,n.height)}Tr=i.canvas.width,wn=i.pixels.data,vs.length<Tr*e&&(vs=new Float32Array(Tr*i.canvas.height))}function Mh({tris:i,p:t,tex:e,add:n,alpha:r},s,o,a,c,l){const f=e?.rgba,h=e?.w,u=e?.h;for(let d=0;d<i.length-2;d+=3){const _=i[d]*9,g=i[d+1]*9,m=i[d+2]*9;if(!t[_+2]||!t[g+2]||!t[m+2])continue;const p=(t[_]-s)*a-.5,S=(t[_+1]-o)*a-.5,y=(t[g]-s)*a-.5,v=(t[g+1]-o)*a-.5,A=(t[m]-s)*a-.5,M=(t[m+1]-o)*a-.5,E=Math.max(0,Math.ceil(Math.min(p,y,A))),w=Math.min(c-1,Math.floor(Math.max(p,y,A)));if(w<E)continue;const x=Math.max(0,Math.ceil(Math.min(S,v,M))),b=Math.min(l-1,Math.floor(Math.max(S,v,M)));if(b<x)continue;const I=(y-p)*(M-S)-(v-S)*(A-p);if(Math.abs(I)<.012)continue;const C=(M-S)/I,D=(S-v)/I,z=(p-A)/I,F=(y-p)/I;for(let O=x;O<=b;O++){let P=(E-p)*C+(O-S)*z,N=(E-p)*D+(O-S)*F;for(let L=E;L<=w;L++,P+=C,N+=D){if(P<-1e-5||N<-1e-5||P+N>1.00001)continue;const H=O*Tr+L,k=1-P-N,j=k*t[_+2]+P*t[g+2]+N*t[m+2];if(j<vs[H])continue;let it=k*t[_+3]+P*t[g+3]+N*t[m+3],ct=k*t[_+4]+P*t[g+4]+N*t[m+4],ft=k*t[_+5]+P*t[g+5]+N*t[m+5],X=k*t[_+6]+P*t[g+6]+N*t[m+6];if(f){const J=k*t[_+7]+P*t[g+7]+N*t[m+7]|0,at=k*t[_+8]+P*t[g+8]+N*t[m+8]|0,lt=((J<0?0:J>=h?h-1:J)+(at<0?0:at>=u?u-1:at)*h)*4;if(X*=f[lt+3]/255,X<r)continue;it*=f[lt]/255,ct*=f[lt+1]/255,ft*=f[lt+2]/255}const W=H*4;n&&wn[W+3]?(wn[W]+=it*X,wn[W+1]+=ct*X,wn[W+2]+=ft*X,wn[W+3]+=X*255):(n||(vs[H]=j),wn[W]=it,wn[W+1]=ct,wn[W+2]=ft,wn[W+3]=255*X)}}}}function yh(i,t,e){if(!t.visible)return;const n=i.canvas.width,r=i.canvas.height,s={hw:n*.5,hh:r*.5,x0:n,y0:r,x1:0,y1:0,solid:[],effects:[],sprites:[]};t.updateMatrixWorld(!0);let o=xh.get(t);o||(o={},xh.set(t,o));const a=e.projectionMatrix.elements,c=Ir.multiplyMatrices(e.matrixWorldInverse,t.matrixWorld).elements,l=-s.hh*a[5]/c[14],f=s.hw-s.hw*a[0]*c[12]/c[14],h=s.hh-l*c[13],u=t.children[0],d=u?.isSkinnedMesh,_=performance.now(),g=t.rotation.y+(u?.rotation.y||0),m=u?.material?.color?.r??0,p=d?l<42?115:63:64,S=l/o.ppm;if(u?.isMesh&&u.material?.map?.isCanvasTexture&&l>0&&l<(d?86:51)&&o.whole&&_-o.time<p&&Math.abs(g-o.turn)<.09&&Math.abs(m-o.tint)<.08&&Math.abs(1-S)<.16){i.drawImage(o.canvas,0,0,o.w,o.h,f+o.dx*S,h+o.dy*S,o.rw*S,o.rh*S),Sh(i,e,s,o.sprites);return}gl++,t.traverseVisible(b=>{if(b.isSprite){s.sprites.push(b);return}if(!b.isMesh||!b.geometry.attributes.position)return;const I=Array.isArray(b.material)?b.material[0]:b.material;I?.visible&&I.opacity>0&&I.side!==ke&&s_(b,I,e,s)});const y=Math.max(0,Math.floor(s.x0)-1),v=Math.max(0,Math.floor(s.y0)-1),A=Math.min(n,Math.ceil(s.x1)+1)-y,M=Math.min(r,Math.ceil(s.y1)+1)-v;if(!(A>0&&M>0))return;const E=Math.min(e.fov<40?1.35:1,540/Math.max(A,M)),w=Math.ceil(A*E),x=Math.ceil(M*E);o_(o,w,x),wn.fill(0,0,Tr*x*4),vs.fill(0,0,Tr*x);for(const b of s.solid)Mh(b,y,v,E,w,x);for(const b of s.effects)Mh(b,y,v,E,w,x);o.target.putImageData(o.pixels,0,0,0,0,w,x),i.drawImage(o.canvas,0,0,w,x,y,v,A,M),Object.assign(o,{w,h:x,rw:A,rh:M,dx:y-f,dy:v-h,ppm:l,time:_,turn:g,tint:m,sprites:s.sprites,whole:y>0&&v>0&&y+A<n&&v+M<r}),Sh(i,e,s,s.sprites)}function Sh(i,t,e,n){const r=t.projectionMatrix.elements;for(const s of n){const o=s.material;if(!o.map?.image||o.opacity<=0)continue;const a=Ir.multiplyMatrices(t.matrixWorldInverse,s.matrixWorld).elements;if(-a[14]<t.near)continue;const c=-e.hw*r[0]/a[14],l=-e.hh*r[5]/a[14],f=e.hw+c*a[12],h=e.hh-l*a[13],u=Math.hypot(a[0],a[1],a[2])*c,d=Math.hypot(a[4],a[5],a[6])*l;i.save(),i.globalCompositeOperation="lighter",i.globalAlpha*=o.opacity,i.drawImage(o.map.image,f-u*.5,h-d*.5,u,d),i.restore()}}function a_(i){const t=i.getContext("2d");if(!t)throw Error("Canvas unavailable");const e=new V,n=new V;function r(l,f){i.width=Math.floor(l),i.height=Math.floor(f)}function s(l,f){return l.project(f),l.x=(1+l.x)*i.width/2,l.y=(1-l.y)*i.height/2,l}function o(l,f){return i.height*f.projectionMatrix.elements[5]/(2*Math.max(.2,-e.copy(l).applyMatrix4(f.matrixWorldInverse).z))}function a(l,f){t.clearRect(0,0,i.width,i.height),l.updateMatrixWorld(!0),yh(t,f,l)}function c(l,f,h,u,d,_,g){l.updateMatrixWorld(!0),t.save(),e_(t,l,f.time,f.p.s,f.warning,{x:f.p.x,s:f.p.s,power:f.impact}),t.restore();const m=[u,h];t.save();for(let p=-1;p<d.length;p++){const S=p===-1?f.p:f.enemies[p];if(!S||S.dying>=1||S.s<f.p.s-3.9)continue;const y=p===-1?h:d[p].shade;p!==-1&&m.push(y),n.set(S.x,0,-S.s);const v=o(n,l);if(s(n,l),t.fillStyle="rgba(2,4,16,.49)",t.beginPath(),t.ellipse(n.x,n.y,.72*v,.2*v,0,0,Math.PI*2),t.fill(),p>=0&&d[p].danger.visible){const A=d[p].danger;for(const M of[A,...A.children]){t.strokeStyle=M.material.color.getStyle(),t.globalAlpha=M.material.opacity,t.beginPath();const E=A.scale.x*(M===A?1:M.scale.x);t.lineWidth=Math.max(1.4,v*(M===A?.042:.074));for(let w=0;w<=48;w++){const x=w*Math.PI/24;s(n.set(S.x+E*Math.cos(x),.05,-S.s+E*Math.sin(x)),l),w?t.lineTo(n.x,n.y):t.moveTo(n.x,n.y)}t.stroke(),t.globalAlpha=1}}}t.restore(),m.sort((p,S)=>p.root.position.z-S.root.position.z);for(const{root:p}of m)p.visible&&(t.save(),yh(t,p,l),t.restore());for(const{hpBar:p}of d){if(!p.visible)continue;const S=o(p.position,l);s(n.copy(p.position),l),t.fillStyle="#ff564d";for(const y of p.children)y.visible&&t.fillRect(n.x+S*(y.position.x-.13),n.y,.26*S,Math.max(1.5,S*.047))}_.paint(t,l),g.paint(t,l)}return{domElement:i,play:c,renderPortrait:a,setSize:r}}const{PI:vr,cos:Xe,sin:Ae,random:ii,pow:bh,min:es,max:Eh}=Math,to=vr*2,Bi=()=>ii()*2-1,ti=16774349,Hn=16756279,ya=16716340,Sa=16728863,l_=1314080,eo=5365759,no=16717439,ba=new Map;function c_(i){return ba.has(i)||ba.set(i,{rgb:new Vt(i),css:"#"+i.toString(16).padStart(6,"0")}),ba.get(i)}function Th(i,t,e){const n=new Se,r=new Uint16Array(e*3);function s(g,m){const p=new Ve(new Float32Array(e*m),m).setUsage(Pr);return n.setAttribute(g,p),p}const o=s("position",3),a=s("color",4),c=new Ve(r,1).setUsage(Pr);n.setIndex(c);const l=new fn({vertexColors:!0,side:Ce,transparent:!0,blending:t?yi:Fn,depthWrite:!1,toneMapped:!1,fog:!1});l.forceSinglePass=!0;const f=new _e(n,l);f.visible=!1,f.frustumCulled=!1,f.renderOrder=t?5:6,i.add(f);let h=0,u=0;function d(g,m,p,S,y,v){if(!(h+2*m>e))for(let A=0;A<m;A++){const[M,E,w,x,b,I]=g[A];o.setXYZ(h,M+y*x,E+y*b,w+y*I),o.setXYZ(h+1,M+v*x,E+v*b,w+v*I),a.setXYZW(h,p.r,p.g,p.b,S),a.setXYZW(h+1,p.r,p.g,p.b,S),A&&(r[u++]=h-2,r[u++]=h-1,r[u++]=h,r[u++]=h,r[u++]=h-1,r[u++]=h+1),h+=2}}function _(){if(f.visible=u>0,u){n.setDrawRange(0,u);for(const g of[o,a,c])g.clearUpdateRanges(),g.addUpdateRange(0,g===c?u:h*g.itemSize),g.needsUpdate=!0}u=h=0}return{write:d,flush:_}}function h_(i,t=!1,e){const n=!t&&Th(i,!1,24576),r=!t&&Th(i,!0,8192),s=Array.from({length:80},()=>new Float32Array(6)),o=new V,a=[],c=[];let l,f;function h(C,D,z,F,O,P,N){const L=s[C];L[0]=D,L[1]=z,L[2]=F,L[3]=O,L[4]=P,L[5]=N}function u(C,D,z,F=-1,O=1,P=!1){if(z<.008)return;const N=c_(D);if(!t){(P?r:n).write(s,C,N.rgb,es(z,1),F,O);return}const L=l.canvas.width/2,H=l.canvas.height/2;l.globalCompositeOperation=P?"source-over":"lighter",l.fillStyle=N.css,l.globalAlpha=es(1,z),l.beginPath();for(let k=0;k<2*C;k++){const[j,it,ct,ft,X,W]=s[k<C?k:2*C-1-k],J=k<C?F:O;if(o.set(j+ft*J,it+X*J,ct+W*J).project(f),o.z>1||o.z<-1)return;l.lineTo((1+o.x)*L,(1-o.y)*H)}l.fill()}function d(C,D,z,F=0,O={}){a.push({kind:C,x:D.x,y:D.y+F,z:-D.s,yaw:D.face||0,t:0,life:z,...O})}function _(C,D,z,F=0){const O=z==="ink",P=z==="dust",N=z==="star",L=z==="burst",H=P||L;for(let k=0;k<D;k++){const j=F+(k%3?0:vr)+Bi()*(k%4?.58:1.6),it=ii()*to,ct=(N?3:L?17:P?6:O?4.5:9)*(.4+.8*ii()),ft=C.x+Bi()*(O?.26:.09),X=-C.s+Bi()*(O?.16:.06),W=C.y+(H?.08:1+Bi()*(O?.84:.1)),J=Xe(H||O?it:j)*ct,at=P?.4+ii()*1.9:O?Bi()*3+2:L?ii()*7:Ae(j)*ct+1,lt=(H||O?Ae(it):Bi()*.51)*ct,Tt=O?k%4?l_:4596538:P?14461319:z==="pain"?k%3?ya:no:z==="evade"?eo:N||L?k%3?Hn:ti:[Hn,ti,Sa,Hn,ya][k%5],Ot=(.55+.92*ii())*(O?.067:P?.045:N?.011:.017),B=(.55+.87*ii())*(O?.125:N?.122:P?.13:L?.36:.32),$=(.67+.67*ii())*(O?.72:P?.39:N?.22:L?.53:.35),K=H||O?0:.02+.015*ii();c.push({x:ft+J*K,y:W+at*K,z:X+lt*K,vx:J,vy:at,vz:lt,w:Ot,length:B,c:Tt,life:$,dark:O,dust:P,spin:Bi()*17,t:0})}c.length>380&&c.splice(0,c.length-380)}function g(C,D,z){const F=z.p;if(C==="swing"){const O=D.skill==="launch",P=!O&&D.combo===2;d("cut",F,O?.32:P?.34:.255,1.13,{lift:O,fin:P,sign:D.combo===1?-1:1,r:O?2.29:P?2.96:2.48,col:D.burst?Hn:ya}),D.burst&&(d("sun",F,.56,.85),d("wave",F,.62,.07,{r:7.65,col:Hn}),_(F,50,"burst"))}else if(["hit","kill","heavy","starhit","hurt","caught"].includes(C)){const O=C==="kill",P=C==="starhit",N=O||C==="heavy",L=C==="hurt"||C==="caught",H=L?F:D,k=L?-.77:P?1.09:F.act==="launch"?1.33:F.combo===1?-.44:.39;d("flare",H,P?.13:N?.23:.18,1,{angle:k,r:P?.57:N?1.65:1.17,col:L?no:P?Hn:Sa}),_(H,P?10:N?28:18,L?"pain":P?"star":"slash",k),O&&_(H,26,"ink")}else if(C==="claw"){const O=D.strike===2;for(let P=-1;P<=1;P++)d("cut",D,.28,1.03+(O?0:P*.145),{claw:!0,tooth:P,slam:O,lift:O,sign:D.strike===1?-1:1,r:1.64-.085*P,col:no,yaw:D.face+vr});if(O){const P={x:D.x+Ae(D.face)*1.43,y:0,s:D.s-Xe(D.face)*1.43};d("wave",P,.39,.055,{r:1.52,col:no}),_(P,22,"dust")}}else if(C==="ground"){const O={x:F.x,y:0,s:F.s};d("wave",O,.44,.053,{r:1.85,col:14861222}),_(O,29,"dust")}else if(C==="evade"||C==="perfect"){const O=C==="evade",P=O?eo:Hn;d("wave",F,.43,.08,{r:2.21,col:P}),d("flare",F,.31,1.19,{r:1.12,angle:O?.12:1.38,col:P}),_(F,17,O?"evade":"star",O?.26:1.38)}else C==="dash"&&d("dash",F,.34,0,{next:0,dx:0,dy:0,dz:0})}function m(C,D){const{claw:z,lift:F,fin:O,slam:P,r:N,sign:L,col:H,yaw:k}=C,j=O?62:39,it=1-bh(1-D,3),ct=D*D,ft=F?P?1.38:-.57:z?1.29:O?2.08:1.93,X=F?P?-.6:1.77:z?-1.28:O?-3.67:-2.04,W=.57+.43*es(1,it*1.43),J=.03*it+.97*ct,at=(1-D*D)*(z?.89:1),lt=Xe(k),Tt=Ae(k);for(let Ot=0;Ot<j;Ot++){const B=Ot/(j-1),$=ft+(X-ft)*(W*B+J*(1-B)),K=bh(Ae(B*vr),.64)*(.66+.45*B),ht=(z?.172:O?.53:.455)*K*(1-.66*D),rt=N*(.74+.28*B+.12*it);let Ct,gt,Et;F?(Ct=P?.11*C.tooth:.29-.56*B,gt=Ae($),Et=-Xe($)):(Ct=Ae($)*L,gt=(z?.39:O?.11:.365)*Ct*L,Et=-Xe($));const Lt=lt*Ct+Tt*Et,$t=-Tt*Ct+lt*Et,U=F?P?.49:.44:0;h(Ot,C.x+Lt*rt,C.y+gt*rt,C.z+$t*rt,(Lt+lt*U)*ht,gt*ht+(F?0:.16*ht),($t-Tt*U)*ht)}u(j,z?6619947:H===Hn?14508304:11798305,.61*at,-.87,.18,!0),u(j,H,.16*at,-1.36,.52),u(j,H,.43*at,-.66,.31),u(j,H,.87*at,-.23,.222),u(j,z?16749920:ti,.94*at,.025,.186),z||(u(j,H,.76*at,.365,.42),u(j,H,.39*at,-.97,-.905),u(j,ti,.57*at,-.46,-.439))}function p(C,D){const F=.21+C.r*(1-(1-D)**3),O=(1-D)**1.38;for(let P=0;P<67;P++){const N=P/66*to,L=Xe(N),H=Ae(N),k=(.08+.023*Ae(N*11)+.035*Xe(N*19))*(1-D*.7);h(P,C.x+L*F,C.y,C.z+H*F,k*L,0,k*H)}u(67,C.col,.25*O,-4,1),u(67,C.col,.83*O,-1,.35),u(67,ti,.76*O,.12,.38)}function S(C,D){const z=1.12+6.51*(1-(1-D)**2.7);for(let F=0;F<3;F++){for(let O=0;O<27;O++){const P=O/26,N=(F+.97*P)*to/3+D*2.28,L=Xe(N),H=Ae(N),k=C.y+.36*Ae(2*N+D*5)+.18*Xe(N*3),j=Ae(vr*P)*(.32+.54*P)*(1-D*.65);h(O,C.x+L*z,k,C.z+H*z,j*L,j*.28,j*H)}u(27,Sa,.36*(1-D),-1.6,.31),u(27,Hn,.85*(1-D),-.68,.21),u(27,ti,1-D,0,.19),u(27,Hn,.62*(1-D),.55,.63)}}function y(C,D,z,F,O,P,N,L,H,k=!1,j=.43){const it=O+.2*P,ct=N/(Math.hypot(F,it)||1);h(0,C-F,D-O,z-P,0,0,0),h(1,C,D,z,-it*ct,F*ct,0),h(2,C+F*j,D+O*j,z+P*j,0,0,0),u(3,L,H,-1,1,k)}function v(C,D){const z=1-D,F=C.r*z,O=C.z+.23;for(let P=0;P<5;P++){const N=(.49-.084*P)*F;for(let L=0;L<17;L++){const H=L*to/16,k=Xe(H)*N,j=Ae(H)*N;h(L,C.x,C.y,O,k,j,0)}u(17,C.col,(.094+.045*P)*z,0,1)}for(let P=0;P<3;P++){const N=C.angle+P*vr/2+(P===2?.59:0),L=F*[.89,.57,.36][P],H=Xe(N)*L,k=Ae(N)*L;y(C.x,C.y,O,H,k,0,.084*F,C.col,.75*z,!1,1),y(C.x,C.y,O,H,k,0,.038*F,ti,z,!1,1)}}function A(C){const{x:D,y:z,z:F,w:O,dark:P,dust:N,vx:L,vy:H,vz:k,length:j,c:it}=C,ct=1-C.t/C.life;let ft,X,W;if(P||N)ft=Xe(C.spin*C.t)*j*ct,X=Ae(C.spin*C.t)*j*ct,W=0;else{const J=j*ct/(Math.hypot(L,H,k)||1);ft=L*J,X=H*J,W=k*J,y(D,z,F,ft,X,W,O*3*ct,it,.2*ct)}y(D,z,F,ft,X,W,O*ct,it,N?.44*ct:es(1,2.2*ct),P||N)}function M(){if(!e)return;const C=[],D=new V;let z=4800;e.updateMatrixWorld(!0),e.traverseVisible(F=>{if(!F.isMesh||F.material?.transparent||z<=0)return;const O=F.geometry.attributes.position?.count||0,P=Eh(1,Math.ceil(O/320));for(let N=0;N<O&&z>0;N+=P,z--){F.getVertexPosition(N,D).applyMatrix4(F.matrixWorld);const L=Math.round((D.y-e.position.y)*30);if(L<0||L>63)continue;const H=C[L]??={x:D.x,end:D.x,z:D.z};H.x=es(H.x,D.x),H.end=Eh(H.end,D.x)}}),a.push({kind:"echo",life:.205,t:0,rows:C,y:e.position.y})}function E(C,D){const z=1-D*D;for(let F=0;F<18;F++){const O=F*2.4,P=.43+.03*F,N=.12+.18*(1+Ae(F*3.4)),L=Xe(O)*(.41+F*.024),H=C.x+L*Xe(C.yaw)+C.dx*P,k=C.y+.87+Ae(O)*.72+C.dy*P,j=C.z-L*Ae(C.yaw)+C.dz*P;y(H,k,j,C.dx*N,C.dy*N,C.dz*N,(F%3?.013:.032)*z,F%3?eo:ti,.66*z)}}function w(){for(const C of a){const D=C.t/C.life;switch(C.kind){case"cut":m(C,D);break;case"wave":p(C,D);break;case"sun":S(C,D);break;case"flare":v(C,D);break;case"dash":E(C,D);break;case"echo":C.rows.forEach(({x:z,end:F,z:O},P)=>{const N=Ae(P*2.71)*D*D*.23,L=C.y+P/30;h(0,z+N,L,O,0,.016,0),h(1,F+N,L,O,0,.016,0),u(2,P%9?eo:ti,(P%3?.38:.61)*(1-D))})}}for(const C of c)A(C)}function x(C,D){for(let F=a.length-1;F>=0;F--){const O=a[F];if(O.t+=C,O.t>=O.life){a.splice(F,1);continue}O.kind==="dash"&&D&&D.p.act==="dash"&&(O.dx=D.p.x-O.x,O.dy=D.p.y-O.y,O.dz=-D.p.s-O.z,O.t>=O.next&&(M(),O.next+=.06))}let z=0;for(const F of c){if(F.t+=C,F.t>=F.life)continue;const O=Math.exp(-(F.dark?2.3:4.3)*C);F.x+=F.vx*C,F.y+=F.vy*C,F.z+=F.vz*C,F.vx*=O,F.vz*=O,F.vy=F.vy*O-C*(F.dark?7:10),F.y<.023&&(F.y=.023,F.vy*=-.32),c[z++]=F}c.length=z,t||(w(),r.flush(),n.flush())}function b(){a.length=c.length=0,t||(r.flush(),n.flush())}function I(C,D){t&&(l=C,f=D,l.save(),w(),l.restore())}return{event:g,update:x,clear:b,paint:I}}const _l=2*Math.PI,Xi=23,co=[[.07,.14],[.02,.27],[-.18,.46],[-.17,.23],[-.14,.12],[-.2,.06]],Ea=new V,f_=new V;function u_(){const i=[],t=[];function e(s,o,a,c){i.push(...s,...o,...a);const l=new Vt(c);for(let f=0;f<3;f++)t.push(l.r,l.g,l.b)}function n(s,o,a,c=0){return[s*Math.cos(a)-o*Math.sin(a),o*Math.cos(a)+s*Math.sin(a),c]}for(let s=0;s<4;s++){const o=s*_l/4,a=co.map(([h,u])=>n(h,u,o)),c=n(-.064,.175,o,.038);for(let h=0;h<a.length;h++)e(a[h],a[(h+1)%a.length],c,[12746806,16774077,16762462,6632736,10245412,16764024][h]);e(a[2],a[3],n(-.13,.245,o,.02),16777215);const l=n(.08,.13,o),f=n(-.14,.12,o);e(l,f,[0,0,.05],16772534),e(n(.062,.086,o,.052),n(-.086,.062,o,.052),[0,0,.07],3416362),e(n(.03,.034,o,.076),n(-.034,.03,o,.076),[0,0,.08],16732701)}const r=new Se;return r.setAttribute("position",new jt(i,3)),r.setAttribute("color",new jt(t,3)),r}const d_=u_();function p_(){const i=new Se,t=new Ve(new Float32Array(Xi*6),3),e=[],n=[];for(let o=0;o<Xi;o++){e.push(o/(Xi-1),0,o/(Xi-1),1);const a=o*2;o>0&&n.push(a-2,a-1,a,a,a-1,a+1)}i.setIndex(n),i.setAttribute("position",t),i.setAttribute("uv",new jt(e,2));const r=new He({transparent:!0,blending:Fn,depthWrite:!1,side:Ce,forceSinglePass:!0,vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      varying vec2 coord;
      void main(){
        float across=abs(coord.y-.5)*2.;
        float edge=1.-smoothstep(.03,1.,across);
        float core=1.-smoothstep(.02,.19,across);
        float filament=1.-smoothstep(.01,.085,abs(across-.66));
        float f=pow(1.-coord.x,1.45);
        gl_FragColor=vec4(vec3(1.,.345,.032)*edge+vec3(1.7,1.35,.79)*core+vec3(1.,.62,.18)*filament,f);
        #include <colorspace_fragment>
      }`}),s=new _e(i,r);return s.frustumCulled=!1,s.renderOrder=4,s}function m_(i,t){const e=new fn({vertexColors:!0,side:Ce}),n=[0,1,2].map(()=>{const o=new _e(d_,e),a=p_();return o.visible=a.visible=!1,t||i.add(o,a),{mesh:o,trail:a,track:[],last:null}});function r(o){for(let a=0;a<3;a++){const c=o.stars.find(_=>_.j===a),{mesh:l,trail:f,track:h,last:u}=n[a];if(l.visible=f.visible=!!c,c!==u&&(h.length=0,n[a].last=c),!c)continue;for(l.position.set(c.x,c.y,-c.s),l.rotation.set(-.47+.3*Math.sin(c.a),.25*Math.cos(c.a),o.time*13+a,"YXZ"),l.scale.setScalar(Math.min(1,c.life*8)),(!h.length||o.time-h[0].t>.011)&&h.unshift({p:l.position.clone(),t:o.time});h.length>Xi||o.time-h.at(-1).t>.29;)h.pop();const d=f.geometry.attributes.position;for(let _=0;_<Xi;_++){const g=h[Math.min(_,h.length-1)].p,m=.135*(1-_/Xi)*l.scale.x;for(let p=0;p<2;p++)d.setXYZ(_*2+p,g.x,g.y+m*(2*p-1),g.z)}d.needsUpdate=!0}}function s(o,a){o.save();const c=o.canvas.width/2,l=o.canvas.height/2,f=h=>(Ea.copy(h).project(a),[(1+Ea.x)*c,(1-Ea.y)*l]);for(const{mesh:h,track:u}of n){if(!h.visible)continue;o.globalCompositeOperation="lighter";const[d,_]=f(h.position),g=l*a.projectionMatrix.elements[5]*h.scale.x/Math.max(.1,-f_.copy(h.position).applyMatrix4(a.matrixWorldInverse).z);for(let m=1;m<u.length;m++){const p=1-m/u.length;o.beginPath(),o.moveTo(...f(u[m-1].p)),o.lineTo(...f(u[m].p)),o.lineWidth=g*p*.13,o.strokeStyle="rgba(255,121,20,"+p*.43+")",o.stroke(),o.lineWidth=Math.max(.8,g*p*.031),o.strokeStyle="rgba(255,225,134,"+p+")",o.stroke()}o.globalCompositeOperation="source-over",o.save(),o.translate(d,_),o.scale(g,g*.84),o.rotate(h.rotation.z),o.fillStyle="#ffe8a5",o.strokeStyle="#fcb33e",o.lineWidth=.022;for(let m=0;m<4;m++){o.beginPath(),o.moveTo(0,0);for(const p of co)o.lineTo(...p);o.closePath(),o.fill(),o.stroke(),o.fillStyle="#805a3a",o.beginPath(),o.moveTo(-.06,.16),o.lineTo(...co[2]),o.lineTo(...co[3]),o.fill(),o.fillStyle="#ffe8a5",o.rotate(_l/4)}o.beginPath(),o.arc(0,0,.096,0,_l),o.fillStyle="#5b241b",o.fill(),o.stroke(),o.restore()}o.restore()}return{update:r,paint:s}}const g_=new Vl(-1,1,1,-1,0,1);class __ extends Se{constructor(){super(),this.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new jt([0,2,0,0,2,0],2))}}const v_=new __;class x_{constructor(t){this._mesh=new _e(v_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,g_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}const M_=`
  varying vec2 uv0;
  void main(){
    uv0 = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,y_=`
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
`,S_=`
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
`;function wh(i,t){return new He({uniforms:t,vertexShader:M_,fragmentShader:i,depthTest:!1,depthWrite:!1,blending:ai,toneMapped:!1})}const Ue=i=>({value:i}),ns=i=>Math.max(0,Math.min(1,i||0));function b_(i){const e=i.extensions.has("EXT_color_buffer_float")||i.extensions.has("EXT_color_buffer_half_float")?Ur:On,n=new Fl(1,1,Ei),r=new ci(1,1,{type:e,depthTexture:n}),s=[4,8,16,32].map(()=>new ci(1,1,{type:e,depthBuffer:!1})),o=wh(y_,{source:Ue(null),stride:Ue(new kt),extract:Ue(!1)}),a={frame:Ue(r.texture),zMap:Ue(n),nearGlow:Ue(null),wideGlow:Ue(null),texel:Ue(new kt),clipPlanes:Ue(new kt),clock:Ue(0),alarm:Ue(0),strike:Ue(0),crush:Ue(0),speed:Ue(0),pain:Ue(0),blades:Ue(0),detailed:Ue(!0)},c=wh(S_,a),l=new x_(o);let f=!1;function h(u,d,_={}){if(f)return i.render(u,d);const{width:g,height:m}=i.domElement;if(!g||!m)return;const p=(_.quality??1)>.83,S=i.getRenderTarget(),y=i.autoClear;try{const v=r.width!==g||r.height!==m;if(r.setSize(g,m),i.setRenderTarget(r),v){const E=i.getContext();if(E.checkFramebufferStatus(E.FRAMEBUFFER)!==E.FRAMEBUFFER_COMPLETE)return f=!0,i.setRenderTarget(S),i.render(u,d)}i.render(u,d),i.autoClear=!1,l.material=o;let A=r;const M=p?4:2;for(let E=0;E<M;E++){const w=s[E],x=4<<E;w.setSize(Math.max(1,g/x|0),Math.max(1,m/x|0)),o.uniforms.source.value=A.texture,o.uniforms.extract.value=E===0,o.uniforms.stride.value.set(1/A.width,1/A.height),i.setRenderTarget(w),l.render(i),A=w}a.texel.value.set(1/g,1/m),a.clipPlanes.value.set(d.near,1-d.near/d.far),a.detailed.value=p,a.nearGlow.value=s[p?1:0].texture,a.wideGlow.value=A.texture,a.clock.value=_.time||0,a.alarm.value=_.watching?1:ns(_.warning),a.strike.value=ns(_.hit)*(_.calm?.18:1),a.crush.value=_.heavy&&!_.calm?a.strike.value:0,a.speed.value=_.calm?0:ns(_.dash),a.pain.value=ns(_.hurt)*(_.calm?.12:1),a.blades.value=ns(_.wheel),l.material=c,i.setRenderTarget(S),l.render(i)}finally{i.autoClear=y,i.getRenderTarget()!==S&&i.setRenderTarget(S)}}return h.dispose=()=>{f=!0;for(const u of[r,...s,o,c,l])u.dispose()},h}const is=(i,t,e)=>i+(t-i)*(1-Math.exp(-e)),Ah=()=>Math.random()-.5;function pf(i){const t=new Gc(16773356,2.2),e=new Gc(16724559,2.8);t.position.set(-3,5,3),e.position.set(4,3,-4),i.add(t,e,new Ed(16185087,8685806,1.35))}function mf(i){const t={alpha:!0,antialias:i.id==="portrait",powerPreference:"high-performance"},e=i.getContext("webgl2",t);return e?new M1({canvas:i,context:e,...t}):a_(i)}function gf(i,t,e=1.4){const n=i.domElement,r=n.clientWidth||1,s=n.clientHeight||1,o=Math.min(devicePixelRatio,e,Math.sqrt((i.play?855e3:246e4)/r/s));(n.width!==Math.floor(r*o)||n.height!==Math.floor(s*o))&&(i.setSize(r*o,s*o,!1),t.aspect=r/s,t.updateProjectionMatrix())}const Re=L1();let rs,mr,gr,vl=Math.PI-.37;function E_(i,t=0){gr||(gr=mf(document.querySelector("#portrait")),rs=new Zh,pf(rs),mr=new je(33,1,.05,100),mr.position.set(0,1.03,3.58),mr.lookAt(0,.91,0)),gf(gr,mr,1.7),Re.root.parent!==rs&&rs.add(Re.root),Re.root.position.set(0,0,0),vl+=t,Re.root.visible=!0,Re.root.rotation.y=vl,Re.update(i,{action:"idle"}),gr.renderPortrait?gr.renderPortrait(mr,Re.root):gr.render(rs,mr)}async function T_(i){i?await Re.loadVRM(i):Re.reset(),vl=Math.PI-.37}function w_(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);return e.addColorStop(0,"rgba(1,2,13,.92)"),e.addColorStop(.45,"rgba(1,4,14,.66)"),e.addColorStop(1,"rgba(1,3,15,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),new bo(i)}let ss;function A_(){if(ss)return ss.reset(),ss;const i=mf(document.querySelector("#world")),t=new Zh,e=new je(54,1,.09,250);pf(t);const n=i.play?()=>{}:G1(t),r=Z1(),s=h_(t,!!i.play,Re.root),o=m_(t,!!i.play),a=i.play?null:b_(i),c=new fn({map:w_(),transparent:!0,depthWrite:!1}),l=()=>{const E=new _e(new Ti(2.1,1.48),c);return E.rotation.x=-Math.PI/2,t.add(E),E},f=l(),h=new Vt(16777215);t.add(r.root);const u=Array.from({length:8},()=>{const E=$1(),w=l(),x=new _e(new vo(.976,1,72),new fn({color:16729636,transparent:!0,depthWrite:!1,side:Ce}));x.rotation.x=-Math.PI/2;const b=new _e(new vo(.945,1,72),x.material.clone());x.add(b);const I=new In;for(let C=0;C<3;C++){const D=new _e(new Ti(.26,.047),new fn({color:16736088}));D.position.x=(C-1)*.31,I.add(D)}return t.add(E.root,x,I),{shade:E,mark:w,danger:x,hpBar:I}}),d=matchMedia("(prefers-reduced-motion: reduce)").matches;let _=-1,g=0,m=0,p=0,S=i.play?1:1.38,y=0,v=0;function A(){t.add(Re.root),Re.root.visible=!0,Re.root.rotation.y=0,s.clear(),e.position.set(0,3.3,5.4),e.fov=54,e.updateProjectionMatrix(),y=v=g=m=p=0,_=-1}function M(E,w){y++>7&&(v+=w,y===50&&(v>1.55?S=Math.max(.63,S*.77):v<.78&&(S=Math.min(1.38,S+.05)),y=0,v=0)),gf(i,e,S);const x=E.p,b=["fall","down","rise"].includes(x.act),I=_!==E.motion||b&&!E.hitstop||E.result==="win",C=I?E.hitstop?Math.max(w,.038):w:0;_=E.motion,n(w,E.time,x.s,E.warning,{x:x.x,s:x.s,power:E.impact}),Re.root.position.set(x.x,x.y,-x.s);const D=x.face-Re.root.rotation.y;Re.root.rotation.y+=Math.atan2(Math.sin(D),Math.cos(D))*(1-Math.exp(-C*26)),Re.root.visible=!0,Re.update(C,{time:E.motion,speed:x.speed,action:x.act,phase:1-Math.max(0,x.left)/x.duration,combo:x.combo,air:x.y>.02,frozen:!I}),f.position.set(x.x,.031,-x.s),f.scale.setScalar(1-x.y*.28+(b?.28:0));const z=d?0:Math.sin(Math.PI*E.catchTime/.86)**2;r.root.position.set(x.x*.68+Math.sin(E.time*.53)*(1-z)*1.6,4.22-1.17*z,-x.s-18+z*15.4),r.update(w,E.time,E.warning,E.watching);for(const[j,{shade:it,mark:ct,danger:ft,hpBar:X}]of u.entries()){const W=E.enemies[j];if(it.root.visible=ct.visible=!!W&&W.dying<1,ft.visible=!!W?.wind&&!W.spent&&W.hp>0&&!E.result,X.visible=!1,!!W){if(it.root.position.set(W.x+W.hit*.035*Math.sin(E.motion*90),W.y,-W.s),it.root.rotation.y=W.face,it.update(C,E.motion,{speed:W.speed,attack:W.wind,hit:W.hit,air:W.y>.04,strike:W.strike,dying:W.dying}),ct.position.set(W.x,.03,-W.s),ct.scale.setScalar(1-W.dying),ft.visible){const J=vf[W.strike],at=W.wind/J.contact;ft.position.set(W.x,.05,-W.s),ft.scale.setScalar(J.reach),ft.material.color.set([16747046,16726323,16720785][W.strike]),ft.material.opacity=.46+at*.48;const lt=ft.children[0];lt.scale.setScalar(.14+.86*at),lt.material.color.copy(ft.material.color).lerp(h,at**4),lt.material.opacity=.86}if(Math.abs(W.s-x.s)<7&&W.hp>0&&!E.result){const J=W.strike===2?.54*Math.sin(Math.PI*hs.smoothstep(W.wind,.205,.665))*hs.smoothstep(W.wind,0,.3828):0;X.visible=!0,X.position.set(W.x,W.y+2.18+J,-W.s),X.children.forEach((at,lt)=>{at.visible=lt<W.hp,at.position.x=(lt-(W.hp-1)/2)*.31})}}}s.update(E.hitstop>0?0:w,E),o.update(E);const F=e.aspect<.91,O=E.result==="win",P=d?0:E.shake,N=x.act==="dash"&&!E.watching?1:0,L=d?0:hs.smoothstep(E.finishTime,0,O?1.1:1.65);g=is(g,d?0:b?x.act==="rise"?0:1:0,w*5),m=is(m,d?0:E.impact*E.impactSide*(E.heavy?1:.48),w*21),p=d?e.aspect<.7?.65:0:is(p,e.aspect<.7&&(E.wheel>0||E.watching&&!E.spent&&!E.seen)?1:0,w*6);const H=(F?0:.42)+g*.86+L*(O?-1.6:.96);e.position.set(is(e.position.x,x.x*.8+H,w*11)+Ah()*P+m*.025,3.3+p*.66+x.y*.44+Ah()*P-g*1.05-(O?.87:.24)*L,-x.s+5.4+(F?.7:0)+p*2.22-Math.abs(m)*.19-L*1.35),e.lookAt(x.x*(.7+p*.3)+m*.2,1.2+x.y*.32-g*.63,-x.s-4.2+2.85*g+L*.94),e.rotateZ(m*.024+g*.037);const k=is(e.fov,(F?63:54)+p*6+(d?0:N*8-E.warning*2-Math.abs(m)*4-E.slow*9),w*10);Math.abs(k-e.fov)>.01&&(e.fov=k,e.updateProjectionMatrix()),i.play?i.play(e,E,Re,r,u,s,o):a(t,e,{time:E.time,warning:E.warning,watching:E.watching,hit:E.impact,heavy:E.heavy,dash:N,hurt:E.flash,wheel:Math.min(1,E.wheel*4),calm:d,quality:S})}return ss={draw:M,reset:A,event:s.event},A(),ss}const G_=Object.freeze(Object.defineProperty({__proto__:null,avatar:T_,prepare:A_,preview:E_},Symbol.toStringTag,{value:"Module"}));export{Kh as $,Qu as A,Ve as B,Vt as C,Gc as D,_e as E,N_ as F,Nl as G,Jh as H,nd as I,D_ as J,ad as K,xs as L,I_ as M,Ss as N,ye as O,B_ as P,wi as Q,fs as R,Ze as S,C_ as T,In as U,kt as V,je as W,hs as X,Vl as Y,Dl as Z,U_ as _,L_ as a,ho as a0,fl as a1,po as a2,Ne as a3,Mo as a4,xo as a5,To as a6,re as a7,bi as a8,Eo as a9,Ai as aa,hi as ab,He as ac,Bh as ad,Wu as ae,yt as af,qt as ag,ke as ah,V_ as ai,H_ as aj,Bn as ak,Pr as al,xl as am,bd as an,G_ as ao,P_ as b,z_ as c,Cr as d,O_ as e,Yt as f,V as g,Pc as h,F_ as i,k_ as j,$u as k,Mi as l,Do as m,$f as n,Ln as o,hn as p,Fa as q,Wi as r,od as s,Ri as t,Ul as u,hd as v,Ce as w,fn as x,de as y,Se as z};
