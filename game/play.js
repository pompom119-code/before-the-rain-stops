var lp=0,kc=1,hp=2;var Dc=1,Ul=2,nn=3,Yn=0,Nt=1,nt=2,Kn=0,Xa=1,Gi=2,Nc=3,Uc=4,cp=5,_r=100,up=101,dp=102,pp=103,mp=104,fp=200,gp=201,vp=202,yp=203,xp=204,_p=205,bp=206,Mp=207,Sp=208,wp=209,Tp=210,Ap=211,Ep=212,Cp=213,Rp=214,Fl=0,Ol=1,Bl=2,qa=3,zl=4,Gl=5,Hl=6,Vl=7,Ip=0,Pp=1,Lp=2,Cn=0,kp=1,Dp=2,Np=3,br=4,Up=5,Fp=6,Op=7,xc="attached",Bp="detached",Fc=300,Mr=301,Is=302,Wl=303,jl=304,Ya=306,Mi=1e3,Hn=1001,Vn=1002,pi=1003,Xl=1004;var Ps=1005;var ai=1006,Sr=1007;var sn=1008;var wi=1009,Oc=1010,Bc=1011,wr=1012,ql=1013,Rn=1014,Ti=1015,rn=1016,Yl=1017,Kl=1018,Tr=1020,zc=35902,Gc=35899,zp=1021,Gp=1022,Ai=1023,Ka=1026,Ja=1027,Jl=1028,Zl=1029,Hp=1030,Hc=1031;var Vc=1033,$l=33776,Ql=33777,eh=33778,th=33779,Wc=35840,jc=35841,Xc=35842,qc=35843,Yc=36196,Kc=37492,Jc=37496,Zc=37808,$c=37809,Qc=37810,eu=37811,tu=37812,iu=37813,nu=37814,su=37815,ru=37816,au=37817,ou=37818,lu=37819,hu=37820,cu=37821,uu=36492,du=36494,pu=36495,mu=36283,fu=36284,gu=36285,vu=36286;var ps=2300,ms=2301,Ko=2302,_c=2400,bc=2401,Mc=2402;var yu=0,Za=1,Ar=2;var Vp=3201;var Wp=0,jp=1,Ls="",pt="srgb",jt="srgb-linear",va="linear",rt="srgb";var ds=7680;var Xp=512,qp=513,Yp=514,xu=515,Kp=516,Jp=517,Zp=518,$p=519,Jo=35044;var _u="300 es",bn=2e3,ya=2001;var Mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let r=n.indexOf(t);r!==-1&&n.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,or=Math.PI/180,fs=180/Math.PI;function bi(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,i=4294967295*Math.random()|0;return(Jt[255&s]+Jt[s>>8&255]+Jt[s>>16&255]+Jt[s>>24&255]+"-"+Jt[255&e]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[63&t|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[255&i]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Oe(s,e,t){return Math.max(e,Math.min(t,s))}function Sc(s,e){return(s%e+e)%e}function ma(s,e,t){return(1-t)*s+t*e}function Bi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function st(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(4294967295*s);case Uint16Array:return Math.round(65535*s);case Uint8Array:return Math.round(255*s);case Int32Array:return Math.round(2147483647*s);case Int16Array:return Math.round(32767*s);case Int8Array:return Math.round(127*s);default:throw new Error("Invalid component type.")}}var bu={DEG2RAD:or,RAD2DEG:fs,generateUUID:bi,clamp:Oe,euclideanModulo:Sc,mapLinear:function(s,e,t,i,n){return i+(s-e)*(n-i)/(t-e)},inverseLerp:function(s,e,t){return s!==e?(t-s)/(e-s):0},lerp:ma,damp:function(s,e,t,i){return ma(s,e,1-Math.exp(-t*i))},pingpong:function(s,e=1){return e-Math.abs(Sc(s,2*e)-e)},smoothstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)},smootherstep:function(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)},randInt:function(s,e){return s+Math.floor(Math.random()*(e-s+1))},randFloat:function(s,e){return s+Math.random()*(e-s)},randFloatSpread:function(s){return s*(.5-Math.random())},seededRandom:function(s){s!==void 0&&(yd=s);let e=yd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(s){return s*or},radToDeg:function(s){return s*fs},isPowerOfTwo:function(s){return!(s&s-1)&&s!==0},ceilPowerOfTwo:function(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))},floorPowerOfTwo:function(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))},setQuaternionFromProperEuler:function(s,e,t,i,n){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),c=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),f=a((i-e)/2);switch(n){case"XYX":s.set(o*c,l*u,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*f,l*p,o*h);break;case"YXY":s.set(l*p,o*c,l*f,o*h);break;case"ZYZ":s.set(l*f,l*p,o*c,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}},normalize:st,denormalize:Bi},Q=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Oe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*n+e.x,this.y=r*n+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],p=r[a+1],f=r[a+2],y=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=h,e[t+2]=c,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=f,void(e[t+3]=y);if(u!==y||l!==d||h!==p||c!==f){let v=1-o,m=l*d+h*p+c*f+u*y,g=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){let M=Math.sqrt(x),S=Math.atan2(M,m*g);v=Math.sin(v*S)/M,o=Math.sin(o*S)/M}let _=o*g;if(l=l*v+d*_,h=h*v+p*_,c=c*v+f*_,u=u*v+y*_,v===1-o){let M=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=M,h*=M,c*=M,u*=M}}e[t]=l,e[t+1]=h,e[t+2]=c,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],p=r[a+2],f=r[a+3];return e[t]=o*f+c*u+l*p-h*d,e[t+1]=l*f+c*d+h*u-o*p,e[t+2]=h*f+c*p+o*d-l*u,e[t+3]=c*f-o*u-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),p=l(n/2),f=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"YXZ":this._x=d*c*u+h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"ZXY":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u-d*p*f;break;case"ZYX":this._x=d*c*u-h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u+d*p*f;break;case"YZX":this._x=d*c*u+h*p*f,this._y=h*p*u+d*c*f,this._z=h*c*f-d*p*u,this._w=h*c*u-d*p*f;break;case"XZY":this._x=d*c*u-h*p*f,this._y=h*p*u-d*c*f,this._z=h*c*f+d*p*u,this._w=h*c*u+d*p*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],c=t[6],u=t[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-n)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-h)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-n)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Oe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,c=t._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+n*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*n+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-t)*c)/h,d=Math.sin(t*c)/h;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(e=0,t=0,i=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(xd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(xd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*n,this.y=r[1]*t+r[4]*i+r[7]*n,this.z=r[2]*t+r[5]*i+r[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*n-o*i),c=2*(o*t-r*n),u=2*(r*i-a*t);return this.x=t+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*n,this.y=r[1]*t+r[5]*i+r[9]*n,this.z=r[2]*t+r[6]*i+r[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Oe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new A,xd=new $t,Ne=class s{constructor(e,t,i,n,r,a,o,l,h){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h)}set(e,t,i,n,r,a,o,l,h){let c=this.elements;return c[0]=e,c[1]=n,c[2]=o,c[3]=t,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],p=i[5],f=i[8],y=n[0],v=n[3],m=n[6],g=n[1],x=n[4],_=n[7],M=n[2],S=n[5],k=n[8];return r[0]=a*y+o*g+l*M,r[3]=a*v+o*x+l*S,r[6]=a*m+o*_+l*k,r[1]=h*y+c*g+u*M,r[4]=h*v+c*x+u*S,r[7]=h*m+c*_+u*k,r[2]=d*y+p*g+f*M,r[5]=d*v+p*x+f*S,r[8]=d*m+p*_+f*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8];return t*a*c-t*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=c*a-o*h,d=o*l-c*r,p=h*r-a*l,f=t*u+i*d+n*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=u*y,e[1]=(n*h-c*i)*y,e[2]=(o*i-n*a)*y,e[3]=d*y,e[4]=(c*t-n*l)*y,e[5]=(n*r-o*t)*y,e[6]=p*y,e[7]=(i*l-h*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-n*h,n*l,-n*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Ne;function Mu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Qp(){let s=hr("canvas");return s.style.display="block",s}var _d={};function cr(s){s in _d||(_d[s]=!0,console.warn(s))}function em(s,e,t){return new Promise(function(i,n){setTimeout(function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}},t)})}var bd=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let s={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(n,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===rt&&(n.r=_n(n.r),n.g=_n(n.g),n.b=_n(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(n.r=lr(n.r),n.g=lr(n.g),n.b=lr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===""?va:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return cr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return cr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[jt]:{primaries:e,whitePoint:i,transfer:va,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),s}var Ze=Zf();function _n(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function lr(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Ws,Zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ws===void 0&&(Ws=hr("canvas")),Ws.width=e.width,Ws.height=e.height;let n=Ws.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Ws}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=hr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=255*_n(r[a]/255);return i.putImageData(n,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(255*_n(t[i]/255)):t[i]=_n(t[i]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$f=0,ur=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Hh(n[a].image)):r.push(Hh(n[a]))}else r=Hh(n);i.url=r}return t||(e.images[this.uuid]=i),i}};function Hh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qf=0,Vh=new A,Dt=class s extends Mn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,i=1001,n=1001,r=1006,a=1008,o=1023,l=1009,h=s.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=bi(),this.name="",this.source=new ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Q(0,0),this.repeat=new Q(1,1),this.center=new Q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mi:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case Vn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case Mi:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case Vn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=Fc,Dt.DEFAULT_ANISOTROPY=1;var je=class s{constructor(e=0,t=0,i=0,n=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*n+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,r,l=e.elements,h=l[0],c=l[4],u=l[8],d=l[1],p=l[5],f=l[9],y=l[2],v=l[6],m=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-y)<.01&&Math.abs(f-v)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+y)<.1&&Math.abs(f+v)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(h+1)/2,_=(p+1)/2,M=(m+1)/2,S=(c+d)/4,k=(u+y)/4,D=(f+v)/4;return x>_&&x>M?x<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(x),n=S/i,r=k/i):_>M?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=S/n,r=D/n):M<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(M),i=k/r,n=D/r),this.set(i,n,r,t),this}let g=Math.sqrt((v-f)*(v-f)+(u-y)*(u-y)+(d-c)*(d-c));return Math.abs(g)<.001&&(g=1),this.x=(v-f)/g,this.y=(u-y)/g,this.z=(d-c)/g,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Oe(this.x,e.x,t.x),this.y=Oe(this.y,e.y,t.y),this.z=Oe(this.z,e.z,t.z),this.w=Oe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Oe(this.x,e,t),this.y=Oe(this.y,e,t),this.z=Oe(this.z,e,t),this.w=Oe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Oe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Mn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new je(0,0,e,t),this.scissorTest=!1,this.viewport=new je(0,0,e,t);let n={width:e,height:t,depth:i.depth},r=new Dt(n);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ur(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends $o{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xa=class extends Dt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Dt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=pi,this.minFilter=pi,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xt=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),go.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),go.copy(i.boundingBox)),go.applyMatrix4(e.matrixWorld),this.union(go)}let n=e.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),vo.subVectors(this.max,ia),js.subVectors(e.a,ia),Xs.subVectors(e.b,ia),qs.subVectors(e.c,ia),Un.subVectors(Xs,js),Fn.subVectors(qs,Xs),ls.subVectors(js,qs);let t=[0,-Un.z,Un.y,0,-Fn.z,Fn.y,0,-ls.z,ls.y,Un.z,0,-Un.x,Fn.z,0,-Fn.x,ls.z,0,-ls.x,-Un.y,Un.x,0,-Fn.y,Fn.x,0,-ls.y,ls.x,0];return!!Wh(t,js,Xs,qs,vo)&&(t=[1,0,0,0,1,0,0,0,1],!!Wh(t,js,Xs,qs,vo)&&(yo.crossVectors(Un,Fn),t=[yo.x,yo.y,yo.z],Wh(t,js,Xs,qs,vo)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Ui).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dn=[new A,new A,new A,new A,new A,new A,new A,new A],Ui=new A,go=new Xt,js=new A,Xs=new A,qs=new A,Un=new A,Fn=new A,ls=new A,ia=new A,vo=new A,yo=new A,hs=new A;function Wh(s,e,t,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){hs.fromArray(s,r);let o=n.x*Math.abs(hs.x)+n.y*Math.abs(hs.y)+n.z*Math.abs(hs.z),l=e.dot(hs),h=t.dot(hs),c=i.dot(hs);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var eg=new Xt,na=new A,jh=new A,ni=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):eg.setFromPoints(e).getCenter(i);let n=0;for(let r=0,a=e.length;r<a;r++)n=Math.max(n,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=.5*(i-this.radius);this.center.addScaledVector(na,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(jh)),this.expandByPoint(na.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pn=new A,Xh=new A,xo=new A,On=new A,qh=new A,_o=new A,Yh=new A,gs=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pn.copy(this.origin).addScaledVector(this.direction,t),pn.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){Xh.copy(e).add(t).multiplyScalar(.5),xo.copy(t).sub(e).normalize(),On.copy(this.origin).sub(Xh);let r=.5*e.distanceTo(t),a=-this.direction.dot(xo),o=On.dot(this.direction),l=-On.dot(xo),h=On.lengthSq(),c=Math.abs(1-a*a),u,d,p,f;if(c>0)if(u=a*l-o,d=a*o-l,f=r*c,u>=0)if(d>=-f)if(d<=f){let y=1/c;u*=y,d*=y,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;else d<=-f?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Xh).addScaledVector(xo,d),p}intersectSphere(e,t){pn.subVectors(e.center,this.origin);let i=pn.dot(this.direction),n=pn.dot(pn)-i*i,r=e.radius*e.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,n=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,n=(e.min.x-d.x)*h),c>=0?(r=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(r=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||r>n?null:((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>n?null:((o>i||i!=i)&&(i=o),(l<n||n!=n)&&(n=l),n<0?null:this.at(i>=0?i:n,t)))}intersectsBox(e){return this.intersectBox(e,pn)!==null}intersectTriangle(e,t,i,n,r){qh.subVectors(t,e),_o.subVectors(i,e),Yh.crossVectors(qh,_o);let a,o=this.direction.dot(Yh);if(o>0){if(n)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}On.subVectors(this.origin,e);let l=a*this.direction.dot(_o.crossVectors(On,_o));if(l<0)return null;let h=a*this.direction.dot(qh.cross(On));if(h<0||l+h>o)return null;let c=-a*On.dot(Yh);return c<0?null:this.at(c/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class s{constructor(e,t,i,n,r,a,o,l,h,c,u,d,p,f,y,v){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,r,a,o,l,h,c,u,d,p,f,y,v)}set(e,t,i,n,r,a,o,l,h,c,u,d,p,f,y,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=d,m[3]=p,m[7]=f,m[11]=y,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,n=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*c,p=a*u,f=o*c,y=o*u;t[0]=l*c,t[4]=-l*u,t[8]=h,t[1]=p+f*h,t[5]=d-y*h,t[9]=-o*l,t[2]=y-d*h,t[6]=f+p*h,t[10]=a*l}else if(e.order==="YXZ"){let d=l*c,p=l*u,f=h*c,y=h*u;t[0]=d+y*o,t[4]=f*o-p,t[8]=a*h,t[1]=a*u,t[5]=a*c,t[9]=-o,t[2]=p*o-f,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*c,p=l*u,f=h*c,y=h*u;t[0]=d-y*o,t[4]=-a*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*c,t[9]=y-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*c,p=a*u,f=o*c,y=o*u;t[0]=l*c,t[4]=f*h-p,t[8]=d*h+y,t[1]=l*u,t[5]=y*h+d,t[9]=p*h-f,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*h,f=o*l,y=o*h;t[0]=l*c,t[4]=y-d*u,t[8]=f*u+p,t[1]=u,t[5]=a*c,t[9]=-o*c,t[2]=-h*c,t[6]=p*u+f,t[10]=d-y*u}else if(e.order==="XZY"){let d=a*l,p=a*h,f=o*l,y=o*h;t[0]=l*c,t[4]=-u,t[8]=h*c,t[1]=d*u+y,t[5]=a*c,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*c,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tg,e,ig)}lookAt(e,t,i){let n=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Bn.crossVectors(i,ui),Bn.lengthSq()===0&&(Math.abs(i.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Bn.crossVectors(i,ui)),Bn.normalize(),bo.crossVectors(ui,Bn),n[0]=Bn.x,n[4]=bo.x,n[8]=ui.x,n[1]=Bn.y,n[5]=bo.y,n[9]=ui.y,n[2]=Bn.z,n[6]=bo.z,n[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],p=i[13],f=i[2],y=i[6],v=i[10],m=i[14],g=i[3],x=i[7],_=i[11],M=i[15],S=n[0],k=n[4],D=n[8],P=n[12],L=n[1],B=n[5],R=n[9],G=n[13],U=n[2],H=n[6],j=n[10],ee=n[14],Z=n[3],me=n[7],Te=n[11],xe=n[15];return r[0]=a*S+o*L+l*U+h*Z,r[4]=a*k+o*B+l*H+h*me,r[8]=a*D+o*R+l*j+h*Te,r[12]=a*P+o*G+l*ee+h*xe,r[1]=c*S+u*L+d*U+p*Z,r[5]=c*k+u*B+d*H+p*me,r[9]=c*D+u*R+d*j+p*Te,r[13]=c*P+u*G+d*ee+p*xe,r[2]=f*S+y*L+v*U+m*Z,r[6]=f*k+y*B+v*H+m*me,r[10]=f*D+y*R+v*j+m*Te,r[14]=f*P+y*G+v*ee+m*xe,r[3]=g*S+x*L+_*U+M*Z,r[7]=g*k+x*B+_*H+M*me,r[11]=g*D+x*R+_*j+M*Te,r[15]=g*P+x*G+_*ee+M*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],c=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-n*h*u-r*o*d+i*h*d+n*o*p-i*l*p)+e[7]*(+t*l*p-t*h*d+r*a*d-n*a*p+n*h*c-r*l*c)+e[11]*(+t*h*u-t*o*p-r*a*u+i*a*p+r*o*c-i*h*c)+e[15]*(-n*o*c-t*l*u+t*o*d+n*a*u-i*a*d+i*l*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],c=e[8],u=e[9],d=e[10],p=e[11],f=e[12],y=e[13],v=e[14],m=e[15],g=u*v*h-y*d*h+y*l*p-o*v*p-u*l*m+o*d*m,x=f*d*h-c*v*h-f*l*p+a*v*p+c*l*m-a*d*m,_=c*y*h-f*u*h+f*o*p-a*y*p-c*o*m+a*u*m,M=f*u*l-c*y*l-f*o*d+a*y*d+c*o*v-a*u*v,S=t*g+i*x+n*_+r*M;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/S;return e[0]=g*k,e[1]=(y*d*r-u*v*r-y*n*p+i*v*p+u*n*m-i*d*m)*k,e[2]=(o*v*r-y*l*r+y*n*h-i*v*h-o*n*m+i*l*m)*k,e[3]=(u*l*r-o*d*r-u*n*h+i*d*h+o*n*p-i*l*p)*k,e[4]=x*k,e[5]=(c*v*r-f*d*r+f*n*p-t*v*p-c*n*m+t*d*m)*k,e[6]=(f*l*r-a*v*r-f*n*h+t*v*h+a*n*m-t*l*m)*k,e[7]=(a*d*r-c*l*r+c*n*h-t*d*h-a*n*p+t*l*p)*k,e[8]=_*k,e[9]=(f*u*r-c*y*r-f*i*p+t*y*p+c*i*m-t*u*m)*k,e[10]=(a*y*r-f*o*r+f*i*h-t*y*h-a*i*m+t*o*m)*k,e[11]=(c*o*r-a*u*r-c*i*h+t*u*h+a*i*p-t*o*p)*k,e[12]=M*k,e[13]=(c*y*n-f*u*n+f*i*d-t*y*d-c*i*v+t*u*v)*k,e[14]=(f*o*n-a*y*n-f*i*l+t*y*l+a*i*v-t*o*v)*k,e[15]=(a*u*n-c*o*n+c*i*l-t*u*l-a*i*d+t*o*d)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,r=e.z;return t[0]*=i,t[4]*=n,t[8]*=r,t[1]*=i,t[5]*=n,t[9]*=r,t[2]*=i,t[6]*=n,t[10]*=r,t[3]*=i,t[7]*=n,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,r,a){return this.set(1,i,r,0,e,1,a,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,c=a+a,u=o+o,d=r*h,p=r*c,f=r*u,y=a*c,v=a*u,m=o*u,g=l*h,x=l*c,_=l*u,M=i.x,S=i.y,k=i.z;return n[0]=(1-(y+m))*M,n[1]=(p+_)*M,n[2]=(f-x)*M,n[3]=0,n[4]=(p-_)*S,n[5]=(1-(d+m))*S,n[6]=(v+g)*S,n[7]=0,n[8]=(f+x)*k,n[9]=(v-g)*k,n[10]=(1-(d+y))*k,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements,r=Ys.set(n[0],n[1],n[2]).length(),a=Ys.set(n[4],n[5],n[6]).length(),o=Ys.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),e.x=n[12],e.y=n[13],e.z=n[14],Fi.copy(this);let l=1/r,h=1/a,c=1/o;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=c,Fi.elements[9]*=c,Fi.elements[10]*=c,t.setFromRotationMatrix(Fi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,n,r,a,o=2e3,l=!1){let h=this.elements,c=2*r/(t-e),u=2*r/(i-n),d=(t+e)/(t-e),p=(i+n)/(i-n),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===bn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else{if(o!==ya)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-a/(a-r),y=-a*r/(a-r)}return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,n,r,a,o=2e3,l=!1){let h=this.elements,c=2/(t-e),u=2/(i-n),d=-(t+e)/(t-e),p=-(i+n)/(i-n),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===bn)f=-2/(a-r),y=-(a+r)/(a-r);else{if(o!==ya)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(a-r),y=-r/(a-r)}return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new A,Fi=new be,tg=new A(0,0,0),ig=new A(1,1,1),Bn=new A,bo=new A,ui=new A,Sd=new be,wd=new $t,Si=class s{constructor(e=0,t=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Si.DEFAULT_ORDER="XYZ";var _a=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ng=0,Td=new A,Ks=new $t,mn=new be,Mo=new A,sa=new A,sg=new A,rg=new $t,Ad=new A(1,0,0),Ed=new A(0,1,0),Cd=new A(0,0,1),Rd={type:"added"},ag={type:"removed"},Js={type:"childadded",child:null},Kh={type:"childremoved",child:null},at=class s extends Mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new A,t=new Si,i=new $t,n=new A(1,1,1);t._onChange(function(){i.setFromEuler(t,!1)}),i._onChange(function(){t.setFromQuaternion(i,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new be},normalMatrix:{value:new Ne}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(e,t){return Ks.setFromAxisAngle(e,t),this.quaternion.premultiply(Ks),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mo.copy(e):Mo.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(sa,Mo,this.up):mn.lookAt(Mo,sa,this.up),this.quaternion.setFromRotationMatrix(mn),n&&(mn.extractRotation(n.matrixWorld),Ks.setFromRotationMatrix(mn),this.quaternion.premultiply(Ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Js.child=e,this.dispatchEvent(Js),Js.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ag),Kh.child=e,this.dispatchEvent(Kh),Kh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,sg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));n.material=o}else n.material=r(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),c=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}};at.DEFAULT_UP=new A(0,1,0),at.DEFAULT_MATRIX_AUTO_UPDATE=!0,at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new A,fn=new A,Jh=new A,gn=new A,Zs=new A,$s=new A,Id=new A,Zh=new A,$h=new A,Qh=new A,ec=new je,tc=new je,ic=new je,qi=class s{constructor(e=new A,t=new A,i=new A){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Oi.subVectors(e,t),n.cross(Oi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(e,t,i,n,r){Oi.subVectors(n,t),fn.subVectors(i,t),Jh.subVectors(e,t);let a=Oi.dot(Oi),o=Oi.dot(fn),l=Oi.dot(Jh),h=fn.dot(fn),c=fn.dot(Jh),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(h*l-o*c)*d,f=(a*c-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,gn)!==null&&gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(e,t,i,n,r,a,o,l){return this.getBarycoord(e,t,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(e,t,i,n,r,a){return ec.setScalar(0),tc.setScalar(0),ic.setScalar(0),ec.fromBufferAttribute(e,t),tc.fromBufferAttribute(e,i),ic.fromBufferAttribute(e,n),a.setScalar(0),a.addScaledVector(ec,r.x),a.addScaledVector(tc,r.y),a.addScaledVector(ic,r.z),a}static isFrontFacing(e,t,i,n){return Oi.subVectors(i,t),fn.subVectors(e,t),Oi.cross(fn).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),.5*Oi.cross(fn).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,r){return s.getInterpolation(e,this.a,this.b,this.c,t,i,n,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,r=this.c,a,o;Zs.subVectors(n,i),$s.subVectors(r,i),Zh.subVectors(e,i);let l=Zs.dot(Zh),h=$s.dot(Zh);if(l<=0&&h<=0)return t.copy(i);$h.subVectors(e,n);let c=Zs.dot($h),u=$s.dot($h);if(c>=0&&u<=c)return t.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),t.copy(i).addScaledVector(Zs,a);Qh.subVectors(e,r);let p=Zs.dot(Qh),f=$s.dot(Qh);if(f>=0&&p<=f)return t.copy(r);let y=p*h-l*f;if(y<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(i).addScaledVector($s,o);let v=c*f-p*u;if(v<=0&&u-c>=0&&p-f>=0)return Id.subVectors(r,n),o=(u-c)/(u-c+(p-f)),t.copy(n).addScaledVector(Id,o);let m=1/(v+y+d);return a=y*m,o=d*m,t.copy(i).addScaledVector(Zs,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},So={h:0,s:0,l:0};function nc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var he=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=Ze.workingColorSpace){if(e=Sc(e,1),t=Oe(t,0,1),i=Oe(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=nc(a,r,e+1/3),this.g=nc(a,r,e),this.b=nc(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,n),this}setStyle(e,t=pt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){let i=tm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_n(e.r),this.g=_n(e.g),this.b=_n(e.b),this}copyLinearToSRGB(e){return this.r=lr(e.r),this.g=lr(e.g),this.b=lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return Ze.workingToColorSpace(Zt.copy(this),e),65536*Math.round(Oe(255*Zt.r,0,255))+256*Math.round(Oe(255*Zt.g,0,255))+Math.round(Oe(255*Zt.b,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Zt.copy(this),t);let i=Zt.r,n=Zt.g,r=Zt.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4}l/=6}return e.h=l,e.s=h,e.l=c,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=pt){Ze.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,n=Zt.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*i)},${Math.round(255*n)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(So);let i=ma(zn.h,So.h,t),n=ma(zn.s,So.s,t),r=ma(zn.l,So.l,t);return this.setHSL(i,n,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*n,this.g=r[1]*t+r[4]*i+r[7]*n,this.b=r[2]*t+r[5]*i+r[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new he;he.NAMES=tm;var og=0,Qt=class extends Mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];n!==void 0?n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData),t){let r=n(e.textures),a=n(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends Qt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Lv=lg();function lg(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),i=new Uint32Array(512),n=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(i[l]=0,i[256|l]=32768,n[l]=24,n[256|l]=24):h<-14?(i[l]=1024>>-h-14,i[256|l]=1024>>-h-14|32768,n[l]=-h-1,n[256|l]=-h-1):h<=15?(i[l]=h+15<<10,i[256|l]=h+15<<10|32768,n[l]=13,n[256|l]=13):h<128?(i[l]=31744,i[256|l]=64512,n[l]=24,n[256|l]=24):(i[l]=31744,i[256|l]=64512,n[l]=13,n[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,c=0;for(;!(8388608&h);)h<<=1,c-=8388608;h&=-8388609,c+=947912704,r[l]=h|c}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:n,mantissaTable:r,exponentTable:a,offsetTable:o}}var Lt=new A,wo=new Q,hg=0,mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jo,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Jo&&(e.usage=this.usage),e}};var ba=class extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var _e=class extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},cg=0,xi=new be,sc=new at,Qs=new A,di=new Xt,ra=new Xt,Gt=new A,Ve=class s extends Mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Ma:ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ne().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return sc.lookAt(e),sc.updateMatrix(),this.applyMatrix4(sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,r=e.length;n<r;n++){let a=e[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let r=t[i];di.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ni);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let i=this.boundingSphere.center;if(di.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(di.min,ra.min),di.expandByPoint(Gt),Gt.addVectors(di.max,ra.max),di.expandByPoint(Gt)):(di.expandByPoint(ra.min),di.expandByPoint(ra.max))}di.getCenter(i);let n=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),n=Math.max(n,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Gt.fromBufferAttribute(o,h),l&&(Qs.fromBufferAttribute(e,h),Gt.add(Qs)),n=Math.max(n,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let i=t.position,n=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<i.count;D++)o[D]=new A,l[D]=new A;let h=new A,c=new A,u=new A,d=new Q,p=new Q,f=new Q,y=new A,v=new A;function m(D,P,L){h.fromBufferAttribute(i,D),c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,P),f.fromBufferAttribute(r,L),c.sub(h),u.sub(h),p.sub(d),f.sub(d);let B=1/(p.x*f.y-f.x*p.y);isFinite(B)&&(y.copy(c).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(B),v.copy(u).multiplyScalar(p.x).addScaledVector(c,-f.x).multiplyScalar(B),o[D].add(y),o[P].add(y),o[L].add(y),l[D].add(v),l[P].add(v),l[L].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let D=0,P=g.length;D<P;++D){let L=g[D],B=L.start;for(let R=B,G=B+L.count;R<G;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let x=new A,_=new A,M=new A,S=new A;function k(D){M.fromBufferAttribute(n,D),S.copy(M);let P=o[D];x.copy(P),x.sub(M.multiplyScalar(M.dot(P))).normalize(),_.crossVectors(S,P);let L=_.dot(l[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,L)}for(let D=0,P=g.length;D<P;++D){let L=g[D],B=L.start;for(let R=B,G=B+L.count;R<G;R+=3)k(e.getX(R+0)),k(e.getX(R+1)),k(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mt(new Float32Array(3*t.count),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let n=new A,r=new A,a=new A,o=new A,l=new A,h=new A,c=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),y=e.getX(d+1),v=e.getX(d+2);n.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,v),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),o.add(c),l.add(c),h.add(c),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)n.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),p=0,f=0;for(let y=0,v=l.length;y<v;y++){p=o.isInterleavedBufferAttribute?l[y]*o.data.stride+o.offset:l[y]*c;for(let m=0;m<c;m++)d[f++]=h[p++]}return new mt(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=e(n[o],i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=e(h[c],i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let p=h[u];c.push(p.toJSON(e.data))}c.length>0&&(n[l]=c,r=!0)}r&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(t))}let r=e.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,p=u.length;d<p;d++)c.push(u[d].clone(t));this.morphAttributes[h]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new be,cs=new gs,To=new ni,Ld=new A,Ao=new A,Eo=new A,Co=new A,rc=new A,Ro=new A,kd=new A,Io=new A,Ae=class extends at{constructor(e=new Ve,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let o=this.morphTargetInfluences;if(r&&o){Ro.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(rc.fromBufferAttribute(u,e),a?Ro.addScaledVector(rc,c):Ro.addScaledVector(rc.sub(t),c))}t.add(Ro)}return t}raycast(e,t){let i=this.geometry,n=this.material,r=this.matrixWorld;if(n!==void 0){if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),cs.copy(e.ray).recast(e.near),To.containsPoint(cs.origin)===!1&&(cs.intersectSphere(To,Ld)===null||cs.origin.distanceToSquared(Ld)>(e.far-e.near)**2))return;Pd.copy(r).invert(),cs.copy(e.ray).applyMatrix4(Pd),i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1||this._computeIntersections(e,t,cs)}}_computeIntersections(e,t,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let v=d[f],m=a[v.materialIndex];for(let g=Math.max(v.start,p.start),x=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));g<x;g+=3)n=Po(this,m,e,i,h,c,u,o.getX(g),o.getX(g+1),o.getX(g+2)),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);f<y;f+=3)n=Po(this,a,e,i,h,c,u,o.getX(f),o.getX(f+1),o.getX(f+2)),n&&(n.faceIndex=Math.floor(f/3),t.push(n));else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=d.length;f<y;f++){let v=d[f],m=a[v.materialIndex];for(let g=Math.max(v.start,p.start),x=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));g<x;g+=3)n=Po(this,m,e,i,h,c,u,g,g+1,g+2),n&&(n.faceIndex=Math.floor(g/3),n.face.materialIndex=v.materialIndex,t.push(n))}else for(let f=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);f<y;f+=3)n=Po(this,a,e,i,h,c,u,f,f+1,f+2),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}};function Po(s,e,t,i,n,r,a,o,l,h){s.getVertexPosition(o,Ao),s.getVertexPosition(l,Eo),s.getVertexPosition(h,Co);let c=(function(u,d,p,f,y,v,m,g){let x;if(x=d.side===1?f.intersectTriangle(m,v,y,!0,g):f.intersectTriangle(y,v,m,d.side===0,g),x===null)return null;Io.copy(g),Io.applyMatrix4(u.matrixWorld);let _=p.ray.origin.distanceTo(Io);return _<p.near||_>p.far?null:{distance:_,point:Io.clone(),object:u}})(s,e,t,i,Ao,Eo,Co,kd);if(c){let u=new A;qi.getBarycoord(kd,Ao,Eo,Co,u),n&&(c.uv=qi.getInterpolatedAttribute(n,o,l,h,u,new Q)),r&&(c.uv1=qi.getInterpolatedAttribute(r,o,l,h,u,new Q)),a&&(c.normal=qi.getInterpolatedAttribute(a,o,l,h,u,new A),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new A,materialIndex:0};qi.getNormal(Ao,Eo,Co,d.normal),c.face=d,c.barycoord=u}return c}var si=class s extends Ve{constructor(e=1,t=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,p=0;function f(y,v,m,g,x,_,M,S,k,D,P){let L=_/k,B=M/D,R=_/2,G=M/2,U=S/2,H=k+1,j=D+1,ee=0,Z=0,me=new A;for(let Te=0;Te<j;Te++){let xe=Te*B-G;for(let Ce=0;Ce<H;Ce++){let se=Ce*L-R;me[y]=se*g,me[v]=xe*x,me[m]=U,h.push(me.x,me.y,me.z),me[y]=0,me[v]=0,me[m]=S>0?1:-1,c.push(me.x,me.y,me.z),u.push(Ce/k),u.push(1-Te/D),ee+=1}}for(let Te=0;Te<D;Te++)for(let xe=0;xe<k;xe++){let Ce=d+xe+H*Te,se=d+xe+H*(Te+1),ae=d+(xe+1)+H*(Te+1),re=d+(xe+1)+H*Te;l.push(Ce,se,re),l.push(se,ae,re),Z+=6}o.addGroup(p,Z,P),p+=Z,d+=ee}f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,n,a,2),f("x","z","y",1,-1,e,i,-t,n,a,3),f("x","y","z",1,-1,e,t,i,n,r,4),f("x","y","z",-1,-1,e,t,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new _e(h,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(s){let e={};for(let t in s){e[t]={};for(let i in s[t]){let n=s[t][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone():Array.isArray(n)?e[t][i]=n.slice():e[t][i]=n}}return e}function ei(s){let e={};for(let t=0;t<s.length;t++){let i=ks(s[t]);for(let n in i)e[n]=i[n]}return e}function Su(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var ih={clone:ks,merge:ei},Et=class extends Qt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=(function(t){let i=[];for(let n=0;n<t.length;n++)i.push(t[n].clone());return i})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:"m4",value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},dr=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new A,Dd=new Q,Nd=new Q,xt=class extends dr{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*fs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*or*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*fs*Math.atan(Math.tan(.5*or*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,Dd,Nd),t.subVectors(Nd,Dd)}setViewOffset(e,t,i,n,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*or*this.fov)/this.zoom,i=2*t,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,t-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},er=-90,el=class extends at{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new xt(er,1,e,t);n.layers=this.layers,this.add(n);let r=new xt(er,1,e,t);r.layers=this.layers,this.add(r);let a=new xt(er,1,e,t);a.layers=this.layers,this.add(a);let o=new xt(er,1,e,t);o.layers=this.layers,this.add(o);let l=new xt(er,1,e,t);l.layers=this.layers,this.add(l);let h=new xt(er,1,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===bn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==ya)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,n),e.render(t,r),e.setRenderTarget(i,1,n),e.render(t,a),e.setRenderTarget(i,2,n),e.render(t,o),e.setRenderTarget(i,3,n),e.render(t,l),e.setRenderTarget(i,4,n),e.render(t,h),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,n),e.render(t,c),e.setRenderTarget(u,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Sa=class extends Dt{constructor(e=[],t=301,i,n,r,a,o,l,h,c){super(e,t,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Sa(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new si(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new Ae(n,r),o=t.minFilter;return t.minFilter===sn&&(t.minFilter=ai),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,n);e.setRenderTarget(r)}},lt=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,i),m=this._getHandJoint(h,y);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},wa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new he(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zi=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Jo,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,r=this.stride;n<r;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new A,vs=class s{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyMatrix4(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.applyNormalMatrix(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ii.fromBufferAttribute(this,t),ii.transformDirection(e),this.setXYZ(t,ii.x,ii.y,ii.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Bi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=st(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=st(t,this.array),i=st(i,this.array),n=st(n,this.array),r=st(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Wn=class extends Qt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tr,aa=new A,ir=new A,nr=new A,sr=new Q,oa=new Q,im=new be,Lo=new A,la=new A,ko=new A,Ud=new Q,ac=new Q,Fd=new Q,ys=class extends at{constructor(e=new Wn){if(super(),this.isSprite=!0,this.type="Sprite",tr===void 0){tr=new Ve;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new mr(t,5);tr.setIndex([0,1,2,0,2,3]),tr.setAttribute("position",new vs(i,3,0,!1)),tr.setAttribute("uv",new vs(i,2,3,!1))}this.geometry=tr,this.material=e,this.center=new Q(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),im.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-nr.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Do(Lo.set(-.5,-.5,0),nr,a,ir,n,r),Do(la.set(.5,-.5,0),nr,a,ir,n,r),Do(ko.set(.5,.5,0),nr,a,ir,n,r),Ud.set(0,0),ac.set(1,0),Fd.set(1,1);let o=e.ray.intersectTriangle(Lo,la,ko,!1,aa);if(o===null&&(Do(la.set(-.5,.5,0),nr,a,ir,n,r),ac.set(0,1),o=e.ray.intersectTriangle(Lo,ko,la,!1,aa),o===null))return;let l=e.ray.origin.distanceTo(aa);l<e.near||l>e.far||t.push({distance:l,point:aa.clone(),uv:qi.getInterpolation(aa,Lo,la,ko,Ud,ac,Fd,new Q),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Do(s,e,t,i,n,r){sr.subVectors(s,t).addScalar(.5).multiply(i),n!==void 0?(oa.x=r*sr.x-n*sr.y,oa.y=n*sr.x+r*sr.y):oa.copy(sr),s.copy(e),s.x+=oa.x,s.y+=oa.y,s.applyMatrix4(im)}var kv=new A,Dv=new A;var Od=new A,Bd=new je,zd=new je,dg=new A,Gd=new be,No=new A,oc=new ni,Hd=new be,lc=new gs,Ta=class extends Ae{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xc,this.bindMatrix=new be,this.bindMatrixInverse=new be,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ni),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oc.copy(this.boundingSphere),oc.applyMatrix4(n),e.ray.intersectsSphere(oc)!==!1&&(Hd.copy(n).invert(),lc.copy(e.ray).applyMatrix4(Hd),this.boundingBox!==null&&lc.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,lc)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new je,t=this.geometry.attributes.skinWeight;for(let i=0,n=t.count;i<n;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,n=this.geometry;Bd.fromBufferAttribute(n.attributes.skinIndex,e),zd.fromBufferAttribute(n.attributes.skinWeight,e),Od.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=zd.getComponent(r);if(a!==0){let o=Bd.getComponent(r);Gd.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(dg.copy(Od).applyMatrix4(Gd),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},fr=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},Aa=class extends Dt{constructor(e=null,t=1,i=1,n,r,a,o,l,h=1003,c=1003,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vd=new be,pg=new be,Ea=class s{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new be)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new be;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:pg;Vd.multiplyMatrices(o,t[r]),Vd.toArray(i,16*r)}n!==null&&(n.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Aa(t,e,e,Ai,Ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,n=e.bones.length;i<n;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new fr),this.bones.push(a),this.boneInverses.push(new be().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let n=0,r=t.length;n<r;n++){let a=t[n];e.bones.push(a.uuid);let o=i[n];e.boneInverses.push(o.toArray())}return e}},xs=class extends mt{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new be,Wd=new be,Uo=[],jd=new Xt,mg=new be,ha=new Ae,ca=new ni,Sn=class extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(16*i),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),jd.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(jd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ni),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),ca.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,r=e*(i.length+1)+1;for(let a=0;a<i.length;a++)i[a]=n[r+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(i),e.ray.intersectsSphere(ca)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,rr),Wd.multiplyMatrices(i,rr),ha.matrixWorld=Wd,ha.raycast(e,Uo);for(let a=0,o=Uo.length;a<o;a++){let l=Uo[a];l.instanceId=r,l.object=this,t.push(l)}Uo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(n*this.count),n,this.count,Jl,Ti));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hc=new A,fg=new A,gg=new Ne,_i=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=hc.subVectors(i,t).cross(fg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hc),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||gg.getNormalMatrix(e),n=this.coplanarPoint(hc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new ni,vg=new Q(.5,.5),Fo=new A,jn=class{constructor(e=new _i,t=new _i,i=new _i,n=new _i,r=new _i,a=new _i){this.planes=[e,t,i,n,r,a]}set(e,t,i,n,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3,i=!1){let n=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],p=r[7],f=r[8],y=r[9],v=r[10],m=r[11],g=r[12],x=r[13],_=r[14],M=r[15];if(n[0].setComponents(h-a,p-c,m-f,M-g).normalize(),n[1].setComponents(h+a,p+c,m+f,M+g).normalize(),n[2].setComponents(h+o,p+u,m+y,M+x).normalize(),n[3].setComponents(h-o,p-u,m-y,M-x).normalize(),i)n[4].setComponents(l,d,v,_).normalize(),n[5].setComponents(h-l,p-d,m-v,M-_).normalize();else if(n[4].setComponents(h-l,p-d,m-v,M-_).normalize(),t===bn)n[5].setComponents(h+l,p+d,m+v,M+_).normalize();else{if(t!==ya)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);n[5].setComponents(l,d,v,_).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);let t=vg.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Fo.x=n.normal.x>0?e.max.x:e.min.x,Fo.y=n.normal.y>0?e.max.y:e.min.y,Fo.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ji=new be,Xi=new jn,il=class s{constructor(){this.coordinateSystem=bn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Xi.setFromProjectionMatrix(ji,n.coordinateSystem,n.reversedDepth),Xi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Xi.setFromProjectionMatrix(ji,n.coordinateSystem,n.reversedDepth),Xi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Xi.setFromProjectionMatrix(ji,n.coordinateSystem,n.reversedDepth),Xi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Xi.setFromProjectionMatrix(ji,n.coordinateSystem,n.reversedDepth),Xi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let n=t.cameras[i];if(ji.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Xi.setFromProjectionMatrix(ji,n.coordinateSystem,n.reversedDepth),Xi.containsPoint(e))return!0}return!1}clone(){return new s}};var wc=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,n){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=i,o.index=n}reset(){this.list.length=0,this.index=0}},Nv=new be,Uv=new he(1,1,1),Fv=new jn,Ov=new il,Bv=new Xt,zv=new ni,Gv=new A,Hv=new A,Vv=new A,Wv=new wc,jv=new Ae;var gr=class extends Qt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new A,sl=new A,Xd=new be,ua=new gs,Oo=new ni,cc=new A,qd=new A,_s=class extends at{constructor(e=new Ve,t=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,r=t.count;n<r;n++)nl.fromBufferAttribute(t,n-1),sl.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=nl.distanceTo(sl);e.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(n),Oo.radius+=r,e.ray.intersectsSphere(Oo)===!1)return;Xd.copy(n).invert(),ua.copy(e.ray).applyMatrix4(Xd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,y=p-1;f<y;f+=h){let v=c.getX(f),m=c.getX(f+1),g=Bo(this,e,ua,l,v,m,f);g&&t.push(g)}if(this.isLineLoop){let f=c.getX(p-1),y=c.getX(d),v=Bo(this,e,ua,l,f,y,p-1);v&&t.push(v)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,y=p-1;f<y;f+=h){let v=Bo(this,e,ua,l,f,f+1,f);v&&t.push(v)}if(this.isLineLoop){let f=Bo(this,e,ua,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Bo(s,e,t,i,n,r,a){let o=s.geometry.attributes.position;if(nl.fromBufferAttribute(o,n),sl.fromBufferAttribute(o,r),t.distanceSqToSegment(nl,sl,cc,qd)>i)return;cc.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(cc);return l<e.near||l>e.far?void 0:{distance:l,point:qd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Yd=new A,Kd=new A,bs=class extends _s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let n=0,r=t.count;n<r;n+=2)Yd.fromBufferAttribute(t,n),Kd.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Yd.distanceTo(Kd);e.setAttribute("lineDistance",new _e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ca=class extends _s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Xn=class extends Qt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jd=new be,Tc=new gs,zo=new ni,Go=new A,Ms=class extends at{constructor(e=new Ve,t=new Xn){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,n=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zo.copy(i.boundingSphere),zo.applyMatrix4(n),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Jd.copy(n).invert(),Tc.copy(e.ray).applyMatrix4(Jd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null)for(let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);u<d;u++){let p=h.getX(u);Go.fromBufferAttribute(c,p),Zd(Go,p,l,n,e,t,this)}else for(let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);u<d;u++)Go.fromBufferAttribute(c,u),Zd(Go,u,l,n,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=i.length;n<r;n++){let a=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}};function Zd(s,e,t,i,n,r,a){let o=Tc.distanceSqToPoint(s);if(o<t){let l=new A;Tc.closestPointToPoint(s,l),l.applyMatrix4(i);let h=n.ray.origin.distanceTo(l);if(h<n.near||h>n.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ra=class extends Dt{constructor(e,t,i,n,r,a,o,l,h){super(e,t,i,n,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ss=class extends Dt{constructor(e,t,i=1014,n,r,a,o=1003,l=1003,h,c=1026,u=1){if(c!==Ka&&c!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ia=class extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rl=class s extends Ve{constructor(e=1,t=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:n,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*i+r,y=n+1,v=new A,m=new A;for(let g=0;g<=f;g++){let x=0,_=0,M=0,S=0;if(g<=i){let P=g/i,L=P*Math.PI/2;_=-c-e*Math.cos(L),M=e*Math.sin(L),S=-e*Math.cos(L),x=P*u}else if(g<=i+r){let P=(g-i)/r;_=P*t-c,M=e,S=0,x=u+P*d}else{let P=(g-i-r)/i,L=P*Math.PI/2;_=c+e*Math.sin(L),M=e*Math.cos(L),S=e*Math.sin(L),x=u+d+P*u}let k=Math.max(0,Math.min(1,x/p)),D=0;g===0?D=.5/n:g===f&&(D=-.5/n);for(let P=0;P<=n;P++){let L=P/n,B=L*Math.PI*2,R=Math.sin(B),G=Math.cos(B);m.x=-M*G,m.y=_,m.z=M*R,o.push(m.x,m.y,m.z),v.set(-M*G,S,M*R),v.normalize(),l.push(v.x,v.y,v.z),h.push(L+D,k)}if(g>0){let P=(g-1)*y;for(let L=0;L<n;L++){let B=P+L,R=P+L+1,G=g*y+L,U=g*y+L+1;a.push(B,R,G),a.push(R,U,G)}}}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},al=class s extends Ve{constructor(e=1,t=32,i=0,n=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:n},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new A,c=new Q;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*n;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/e+1)/2,c.y=(a[d+1]/e+1)/2,l.push(c.x,c.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ws=class s extends Ve{constructor(e=1,t=1,i=1,n=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],p=[],f=0,y=[],v=i/2,m=0;function g(x){let _=f,M=new Q,S=new A,k=0,D=x===!0?e:t,P=x===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,v*P,0),d.push(0,P,0),p.push(.5,.5),f++;let L=f;for(let B=0;B<=n;B++){let R=B/n*l+o,G=Math.cos(R),U=Math.sin(R);S.x=D*U,S.y=v*P,S.z=D*G,u.push(S.x,S.y,S.z),d.push(0,P,0),M.x=.5*G+.5,M.y=.5*U*P+.5,p.push(M.x,M.y),f++}for(let B=0;B<n;B++){let R=_+B,G=L+B;x===!0?c.push(G,G+1,R):c.push(G+1,G,R),k+=3}h.addGroup(m,k,x===!0?1:2),m+=k}(function(){let x=new A,_=new A,M=0,S=(t-e)/i;for(let k=0;k<=r;k++){let D=[],P=k/r,L=P*(t-e)+e;for(let B=0;B<=n;B++){let R=B/n,G=R*l+o,U=Math.sin(G),H=Math.cos(G);_.x=L*U,_.y=-P*i+v,_.z=L*H,u.push(_.x,_.y,_.z),x.set(U,S,H).normalize(),d.push(x.x,x.y,x.z),p.push(R,1-P),D.push(f++)}y.push(D)}for(let k=0;k<n;k++)for(let D=0;D<r;D++){let P=y[D][k],L=y[D+1][k],B=y[D+1][k+1],R=y[D][k+1];(e>0||D!==0)&&(c.push(P,L,R),M+=3),(t>0||D!==r-1)&&(c.push(L,B,R),M+=3)}h.addGroup(m,M,0),m+=M})(),a===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ol=class s extends ws{constructor(e=1,t=1,i=32,n=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qn=class s extends Ve{constructor(e=[],t=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:n};let r=[],a=[];function o(p,f,y,v){let m=v+1,g=[];for(let x=0;x<=m;x++){g[x]=[];let _=p.clone().lerp(y,x/m),M=f.clone().lerp(y,x/m),S=m-x;for(let k=0;k<=S;k++)g[x][k]=k===0&&x===m?_:_.clone().lerp(M,k/S)}for(let x=0;x<m;x++)for(let _=0;_<2*(m-x)-1;_++){let M=Math.floor(_/2);_%2==0?(l(g[x][M+1]),l(g[x+1][M]),l(g[x][M])):(l(g[x][M+1]),l(g[x+1][M+1]),l(g[x+1][M]))}}function l(p){r.push(p.x,p.y,p.z)}function h(p,f){let y=3*p;f.x=e[y+0],f.y=e[y+1],f.z=e[y+2]}function c(p,f,y,v){v<0&&p.x===1&&(a[f]=p.x-1),y.x===0&&y.z===0&&(a[f]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new A,y=new A,v=new A;for(let m=0;m<t.length;m+=3)h(t[m+0],f),h(t[m+1],y),h(t[m+2],v),o(f,y,v,p)})(n),(function(p){let f=new A;for(let y=0;y<r.length;y+=3)f.x=r[y+0],f.y=r[y+1],f.z=r[y+2],f.normalize().multiplyScalar(p),r[y+0]=f.x,r[y+1]=f.y,r[y+2]=f.z})(i),(function(){let p=new A;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let y=u(p)/2/Math.PI+.5,v=d(p)/Math.PI+.5;a.push(y,1-v)}(function(){let f=new A,y=new A,v=new A,m=new A,g=new Q,x=new Q,_=new Q;for(let M=0,S=0;M<r.length;M+=9,S+=6){f.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),g.set(a[S+0],a[S+1]),x.set(a[S+2],a[S+3]),_.set(a[S+4],a[S+5]),m.copy(f).add(y).add(v).divideScalar(3);let k=u(m);c(g,S+0,f,k),c(x,S+2,y,k),c(_,S+4,v,k)}})(),(function(){for(let f=0;f<a.length;f+=6){let y=a[f+0],v=a[f+2],m=a[f+4],g=Math.max(y,v,m),x=Math.min(y,v,m);g>.9&&x<.1&&(y<.2&&(a[f+0]+=1),v<.2&&(a[f+2]+=1),m<.2&&(a[f+4]+=1))}})()})(),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(r.slice(),3)),this.setAttribute("uv",new _e(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}},ll=class s extends qn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,n=1/i;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ho=new A,Vo=new A,uc=new A,Wo=new qi,hl=class extends Ve{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.pow(10,4),r=Math.cos(or*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){a?(h[0]=a.getX(f),h[1]=a.getX(f+1),h[2]=a.getX(f+2)):(h[0]=f,h[1]=f+1,h[2]=f+2);let{a:y,b:v,c:m}=Wo;if(y.fromBufferAttribute(o,h[0]),v.fromBufferAttribute(o,h[1]),m.fromBufferAttribute(o,h[2]),Wo.getNormal(uc),u[0]=`${Math.round(y.x*n)},${Math.round(y.y*n)},${Math.round(y.z*n)}`,u[1]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[2]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let x=(g+1)%3,_=u[g],M=u[x],S=Wo[c[g]],k=Wo[c[x]],D=`${_}_${M}`,P=`${M}_${_}`;P in d&&d[P]?(uc.dot(d[P].normal)<=r&&(p.push(S.x,S.y,S.z),p.push(k.x,k.y,k.z)),d[P]=null):D in d||(d[D]={index0:h[g],index1:h[x],normal:uc.clone()})}}for(let f in d)if(d[f]){let{index0:y,index1:v}=d[f];Ho.fromBufferAttribute(o,y),Vo.fromBufferAttribute(o,v),p.push(Ho.x,Ho.y,Ho.z),p.push(Vo.x,Vo.y,Vo.z)}this.setAttribute("position",new _e(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(n),t.push(r),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,r=i.length,a;a=t||e*i[r-1];let o,l=0,h=r-1;for(;l<=h;)if(n=Math.floor(l+(h-l)/2),o=i[n]-a,o<0)l=n+1;else{if(!(o>0)){h=n;break}h=n-1}if(n=h,i[n]===a)return n/(r-1);let c=i[n];return(n+(a-c)/(i[n+1]-c))/(r-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=t||(a.isVector2?new Q:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new A,n=[],r=[],a=[],o=new A,l=new be;for(let p=0;p<=e;p++){let f=p/e;n[p]=this.getTangentAt(f,new A)}r[0]=new A,a[0]=new A;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(n[p-1],n[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Oe(n[p-1].dot(n[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}a[p].crossVectors(n[p],r[p])}if(t===!0){let p=Math.acos(Oe(r[0].dot(r[e]),-1,1));p/=e,n[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(n[f],p*f)),a[f].crossVectors(n[f],r[f])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vr=class extends mi{constructor(e=0,t=0,i=1,n=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Q){let i=t,n=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(r=a?0:n),this.aClockwise!==!0||a||(r===n?r=-n:r-=n);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=h-this.aY;l=d*c-p*u+this.aX,h=d*u+p*c+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends vr{constructor(e,t,i,n,r,a){super(e,t,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wu(){let s=0,e=0,t=0,i=0;function n(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,p*=c,n(a,o,d,p)},calc:function(r){let a=r*r;return s+e*r+t*a+i*(a*r)}}}var jo=new A,dc=new wu,pc=new wu,mc=new wu,ul=class extends mi{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new A){let i=t,n=this.points,r=n.length,a=(r-(this.closed?0:1))*e,o,l,h=Math.floor(a),c=a-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/r)+1)*r:c===0&&h===r-1&&(h=r-2,c=1),this.closed||h>0?o=n[(h-1)%r]:(jo.subVectors(n[0],n[1]).add(n[0]),o=jo);let u=n[h%r],d=n[(h+1)%r];if(this.closed||h+2<r?l=n[(h+2)%r]:(jo.subVectors(n[r-1],n[r-2]).add(n[r-1]),l=jo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(l),p);y<1e-4&&(y=1),f<1e-4&&(f=y),v<1e-4&&(v=y),dc.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,y,v),pc.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,y,v),mc.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,y,v)}else this.curveType==="catmullrom"&&(dc.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),pc.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),mc.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return i.set(dc.calc(c),pc.calc(c),mc.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new A().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function $d(s,e,t,i,n){let r=.5*(i-e),a=.5*(n-t),o=s*s;return(2*t-2*i+r+a)*(s*o)+(-3*t+3*i-2*r-a)*o+r*s+t}function fa(s,e,t,i){return(function(n,r){let a=1-n;return a*a*r})(s,e)+(function(n,r){return 2*(1-n)*n*r})(s,t)+(function(n,r){return n*n*r})(s,i)}function ga(s,e,t,i,n){return(function(r,a){let o=1-r;return o*o*o*a})(s,e)+(function(r,a){let o=1-r;return 3*o*o*r*a})(s,t)+(function(r,a){return 3*(1-r)*r*r*a})(s,i)+(function(r,a){return r*r*r*a})(s,n)}var Pa=class extends mi{constructor(e=new Q,t=new Q,i=new Q,n=new Q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Q){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ga(e,n.x,r.x,a.x,o.x),ga(e,n.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends mi{constructor(e=new A,t=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ga(e,n.x,r.x,a.x,o.x),ga(e,n.y,r.y,a.y,o.y),ga(e,n.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends mi{constructor(e=new Q,t=new Q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends mi{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends mi{constructor(e=new Q,t=new Q,i=new Q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Q){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(fa(e,n.x,r.x,a.x),fa(e,n.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends mi{constructor(e=new A,t=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new A){let i=t,n=this.v0,r=this.v1,a=this.v2;return i.set(fa(e,n.x,r.x,a.x),fa(e,n.y,r.y,a.y),fa(e,n.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Q){let i=t,n=this.points,r=(n.length-1)*e,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set($d(o,l.x,h.x,c.x,u.x),$d(o,l.y,h.y,c.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Q().fromArray(n))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:ul,CubicBezierCurve:Pa,CubicBezierCurve3:dl,EllipseCurve:vr,LineCurve:La,LineCurve3:pl,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Da,SplineCurve:Na}),fl=class extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,n=this.curves.length;i<n;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let n=e.curves[t];this.curves.push(new ml[n.type]().fromJSON(n))}return this}},Ua=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new Q,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new La(this.currentPoint.clone(),new Q(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,n){let r=new ka(this.currentPoint.clone(),new Q(e,t),new Q(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(e,t,i,n,r,a){let o=new Pa(this.currentPoint.clone(),new Q(e,t),new Q(i,n),new Q(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Na(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,n,r,a),this}absarc(e,t,i,n,r,a){return this.absellipse(e,t,i,i,n,r,a),this}ellipse(e,t,i,n,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+h,t+c,i,n,r,a,o,l),this}absellipse(e,t,i,n,r,a,o,l){let h=new vr(e,t,i,n,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Fa=class extends Ua{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,n=this.holes.length;i<n;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let n=e.holes[t];this.holes.push(new Ua().fromJSON(n))}return this}};function yg(s,e,t=2){let i=e&&e.length,n=i?e[0]*t:s.length,r=Qd(s,0,n,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=(function(c,u,d,p){let f=[];for(let y=0,v=u.length;y<v;y++){let m=Qd(c,u[y]*p,y<v-1?u[y+1]*p:c.length,p,!1);m===m.next&&(m.steiner=!0),f.push(Ag(m))}f.sort(Sg);for(let y=0;y<f.length;y++)d=wg(f[y],d);return d})(s,e,r,t)),s.length>80*t){o=1/0,l=1/0;let c=-1/0,u=-1/0;for(let d=t;d<n;d+=t){let p=s[d],f=s[d+1];p<o&&(o=p),f<l&&(l=f),p>c&&(c=p),f>u&&(u=f)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Oa(r,a,t,o,l,h,0),a}function Qd(s,e,t,i,n){let r;if(n===(function(a,o,l,h){let c=0;for(let u=o,d=l-h;u<l;u+=h)c+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return c})(s,e,t,i)>0)for(let a=e;a<t;a+=i)r=ep(a/i|0,s[a],s[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ep(a/i|0,s[a],s[a+1],r);return r&&yr(r,r.next)&&(za(r),r=r.next),r}function Ts(s,e){if(!s)return s;e||(e=s);let t,i=s;do if(t=!1,i.steiner||!yr(i,i.next)&&wt(i.prev,i,i.next)!==0)i=i.next;else{if(za(i),i=e=i.prev,i===i.next)break;t=!0}while(t||i!==e);return e}function Oa(s,e,t,i,n,r,a){if(!s)return;!a&&r&&(function(l,h,c,u){let d=l;do d.z===0&&(d.z=Ac(d.x,d.y,h,c,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,y=1;do{let v,m=p;p=null;let g=null;for(f=0;m;){f++;let x=m,_=0;for(let S=0;S<y&&(_++,x=x.nextZ,x);S++);let M=y;for(;_>0||M>0&&x;)_!==0&&(M===0||!x||m.z<=x.z)?(v=m,m=m.nextZ,_--):(v=x,x=x.nextZ,M--),g?g.nextZ=v:p=v,v.prevZ=g,g=v;m=x}g.nextZ=null,y*=2}while(f>1)})(d)})(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(r?_g(s,i,n,r):xg(s))e.push(l.i,s.i,h.i),za(s),s=h.next,o=h.next;else if((s=h)===o){a?a===1?Oa(s=bg(Ts(s),e),e,t,i,n,r,2):a===2&&Mg(s,e,t,i,n,r):Oa(Ts(s),e,t,i,n,r,1);break}}}function xg(s){let e=s.prev,t=s,i=s.next;if(wt(e,t,i)>=0)return!1;let n=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,c=Math.min(n,r,a),u=Math.min(o,l,h),d=Math.max(n,r,a),p=Math.max(o,l,h),f=i.next;for(;f!==e;){if(f.x>=c&&f.x<=d&&f.y>=u&&f.y<=p&&pa(n,o,r,l,a,h,f.x,f.y)&&wt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function _g(s,e,t,i){let n=s.prev,r=s,a=s.next;if(wt(n,r,a)>=0)return!1;let o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,p=Math.min(o,l,h),f=Math.min(c,u,d),y=Math.max(o,l,h),v=Math.max(c,u,d),m=Ac(p,f,e,t,i),g=Ac(y,v,e,t,i),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=m&&_&&_.z<=g;){if(x.x>=p&&x.x<=y&&x.y>=f&&x.y<=v&&x!==n&&x!==a&&pa(o,c,l,u,h,d,x.x,x.y)&&wt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=p&&_.x<=y&&_.y>=f&&_.y<=v&&_!==n&&_!==a&&pa(o,c,l,u,h,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=m;){if(x.x>=p&&x.x<=y&&x.y>=f&&x.y<=v&&x!==n&&x!==a&&pa(o,c,l,u,h,d,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=g;){if(_.x>=p&&_.x<=y&&_.y>=f&&_.y<=v&&_!==n&&_!==a&&pa(o,c,l,u,h,d,_.x,_.y)&&wt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function bg(s,e){let t=s;do{let i=t.prev,n=t.next.next;!yr(i,n)&&sm(i,t,t.next,n)&&Ba(i,n)&&Ba(n,i)&&(e.push(i.i,t.i,n.i),za(t),za(t.next),t=s=n),t=t.next}while(t!==s);return Ts(t)}function Mg(s,e,t,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Eg(a,o)){let l=rm(a,o);return a=Ts(a,a.next),l=Ts(l,l.next),Oa(a,e,t,i,n,r,0),void Oa(l,e,t,i,n,r,0)}o=o.next}a=a.next}while(a!==s)}function Sg(s,e){let t=s.x-e.x;return t===0&&(t=s.y-e.y,t===0)&&(t=(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function wg(s,e){let t=(function(n,r){let a=r,o=n.x,l=n.y,h,c=-1/0;if(yr(n,a))return a;do{if(yr(n,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let y=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(y<=o&&y>c&&(c=y,h=a.x<a.next.x?a:a.next,y===o))return h}a=a.next}while(a!==r);if(!h)return null;let u=h,d=h.x,p=h.y,f=1/0;a=h;do{if(o>=a.x&&a.x>=d&&o!==a.x&&nm(l<p?o:c,l,d,p,l<p?c:o,l,a.x,a.y)){let y=Math.abs(l-a.y)/(o-a.x);Ba(a,n)&&(y<f||y===f&&(a.x>h.x||a.x===h.x&&Tg(h,a)))&&(h=a,f=y)}a=a.next}while(a!==u);return h})(s,e);if(!t)return e;let i=rm(t,s);return Ts(i,i.next),Ts(t,t.next)}function Tg(s,e){return wt(s.prev,s,e.prev)<0&&wt(e.next,s,s.next)<0}function Ac(s,e,t,i,n){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*n|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-i)*n|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ag(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function nm(s,e,t,i,n,r,a,o){return(n-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(n-a)*(i-o)}function pa(s,e,t,i,n,r,a,o){return!(s===a&&e===o)&&nm(s,e,t,i,n,r,a,o)}function Eg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!(function(t,i){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==i.i&&n.next.i!==i.i&&sm(n,n.next,t,i))return!0;n=n.next}while(n!==t);return!1})(s,e)&&(Ba(s,e)&&Ba(e,s)&&(function(t,i){let n=t,r=!1,a=(t.x+i.x)/2,o=(t.y+i.y)/2;do n.y>o!=n.next.y>o&&n.next.y!==n.y&&a<(n.next.x-n.x)*(o-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==t);return r})(s,e)&&(wt(s.prev,s,e.prev)||wt(s,e.prev,e))||yr(s,e)&&wt(s.prev,s,s.next)>0&&wt(e.prev,e,e.next)>0)}function wt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function yr(s,e){return s.x===e.x&&s.y===e.y}function sm(s,e,t,i){let n=qo(wt(s,e,t)),r=qo(wt(s,e,i)),a=qo(wt(t,i,s)),o=qo(wt(t,i,e));return n!==r&&a!==o||!(n!==0||!Xo(s,t,e))||!(r!==0||!Xo(s,i,e))||!(a!==0||!Xo(t,s,i))||!(o!==0||!Xo(t,e,i))}function Xo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function qo(s){return s>0?1:s<0?-1:0}function Ba(s,e){return wt(s.prev,s,s.next)<0?wt(s,e,s.next)>=0&&wt(s,s.prev,e)>=0:wt(s,e,s.prev)<0||wt(s,s.next,e)<0}function rm(s,e){let t=Ec(s.i,s.x,s.y),i=Ec(e.i,e.x,e.y),n=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=n,n.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ep(s,e,t,i){let n=Ec(s,e,t);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function za(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ec(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Cc=class{static triangulate(e,t,i=2){return yg(e,t,i)}},Yi=class s{static area(e){let t=e.length,i=0;for(let n=t-1,r=0;r<t;n=r++)i+=e[n].x*e[r].y-e[r].x*e[n].y;return .5*i}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let i=[],n=[],r=[];tp(e),ip(i,e);let a=e.length;t.forEach(tp);for(let l=0;l<t.length;l++)n.push(a),a+=t[l].length,ip(i,t[l]);let o=Cc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ip(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var gl=class s extends Ve{constructor(e=new Fa([new Q(.5,.5),new Q(-.5,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,n=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Cg,x,_,M,S,k,D=!1;m&&(x=m.getSpacedPoints(c),D=!0,d=!1,_=m.computeFrenetFrames(c,!1),M=new A,S=new A,k=new A),d||(v=0,p=0,f=0,y=0);let P=o.extractPoints(h),L=P.shape,B=P.holes;if(!Yi.isClockWise(L)){L=L.reverse();for(let N=0,b=B.length;N<b;N++){let C=B[N];Yi.isClockWise(C)&&(B[N]=C.reverse())}}function R(N){let b=10000000000000001e-36,C=N[0];for(let O=1;O<=N.length;O++){let I=O%N.length,Y=N[I],V=Y.x-C.x,W=Y.y-C.y,ie=V*V+W*W,le=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(C.x),Math.abs(C.y));ie<=b*le*le?(N.splice(I,1),O--):C=Y}}R(L),B.forEach(R);let G=B.length,U=L;for(let N=0;N<G;N++){let b=B[N];L=L.concat(b)}function H(N,b,C){return b||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(b,C)}let j=L.length;function ee(N,b,C){let O,I,Y,V=N.x-b.x,W=N.y-b.y,ie=C.x-N.x,le=C.y-N.y,ne=V*V+W*W,pe=V*le-W*ie;if(Math.abs(pe)>Number.EPSILON){let Se=Math.sqrt(ne),Ee=Math.sqrt(ie*ie+le*le),qe=b.x-W/Se,Qe=b.y+V/Se,et=((C.x-le/Ee-qe)*le-(C.y+ie/Ee-Qe)*ie)/(V*le-W*ie);O=qe+V*et-N.x,I=Qe+W*et-N.y;let ce=O*O+I*I;if(ce<=2)return new Q(O,I);Y=Math.sqrt(ce/2)}else{let Se=!1;V>Number.EPSILON?ie>Number.EPSILON&&(Se=!0):V<-Number.EPSILON?ie<-Number.EPSILON&&(Se=!0):Math.sign(W)===Math.sign(le)&&(Se=!0),Se?(O=-W,I=V,Y=Math.sqrt(ne)):(O=V,I=W,Y=Math.sqrt(ne/2))}return new Q(O/Y,I/Y)}let Z=[];for(let N=0,b=U.length,C=b-1,O=N+1;N<b;N++,C++,O++)C===b&&(C=0),O===b&&(O=0),Z[N]=ee(U[N],U[C],U[O]);let me=[],Te,xe,Ce=Z.concat();for(let N=0,b=G;N<b;N++){let C=B[N];Te=[];for(let O=0,I=C.length,Y=I-1,V=O+1;O<I;O++,Y++,V++)Y===I&&(Y=0),V===I&&(V=0),Te[O]=ee(C[O],C[Y],C[V]);me.push(Te),Ce=Ce.concat(Te)}if(v===0)xe=Yi.triangulateShape(U,B);else{let N=[],b=[];for(let C=0;C<v;C++){let O=C/v,I=p*Math.cos(O*Math.PI/2),Y=f*Math.sin(O*Math.PI/2)+y;for(let V=0,W=U.length;V<W;V++){let ie=H(U[V],Z[V],Y);Re(ie.x,ie.y,-I),O===0&&N.push(ie)}for(let V=0,W=G;V<W;V++){let ie=B[V];Te=me[V];let le=[];for(let ne=0,pe=ie.length;ne<pe;ne++){let Se=H(ie[ne],Te[ne],Y);Re(Se.x,Se.y,-I),O===0&&le.push(Se)}O===0&&b.push(le)}}xe=Yi.triangulateShape(N,b)}let se=xe.length,ae=f+y;for(let N=0;N<j;N++){let b=d?H(L[N],Ce[N],ae):L[N];D?(S.copy(_.normals[0]).multiplyScalar(b.x),M.copy(_.binormals[0]).multiplyScalar(b.y),k.copy(x[0]).add(S).add(M),Re(k.x,k.y,k.z)):Re(b.x,b.y,0)}for(let N=1;N<=c;N++)for(let b=0;b<j;b++){let C=d?H(L[b],Ce[b],ae):L[b];D?(S.copy(_.normals[N]).multiplyScalar(C.x),M.copy(_.binormals[N]).multiplyScalar(C.y),k.copy(x[N]).add(S).add(M),Re(k.x,k.y,k.z)):Re(C.x,C.y,u/c*N)}for(let N=v-1;N>=0;N--){let b=N/v,C=p*Math.cos(b*Math.PI/2),O=f*Math.sin(b*Math.PI/2)+y;for(let I=0,Y=U.length;I<Y;I++){let V=H(U[I],Z[I],O);Re(V.x,V.y,u+C)}for(let I=0,Y=B.length;I<Y;I++){let V=B[I];Te=me[I];for(let W=0,ie=V.length;W<ie;W++){let le=H(V[W],Te[W],O);D?Re(le.x,le.y+x[c-1].y,x[c-1].x+C):Re(le.x,le.y,u+C)}}}function re(N,b){let C=N.length;for(;--C>=0;){let O=C,I=C-1;I<0&&(I=N.length-1);for(let Y=0,V=c+2*v;Y<V;Y++){let W=j*Y,ie=j*(Y+1);T(b+O+W,b+I+W,b+I+ie,b+O+ie)}}}function Re(N,b,C){l.push(N),l.push(b),l.push(C)}function Fe(N,b,C){w(N),w(b),w(C);let O=n.length/3,I=g.generateTopUV(i,n,O-3,O-2,O-1);z(I[0]),z(I[1]),z(I[2])}function T(N,b,C,O){w(N),w(b),w(O),w(b),w(C),w(O);let I=n.length/3,Y=g.generateSideWallUV(i,n,I-6,I-3,I-2,I-1);z(Y[0]),z(Y[1]),z(Y[3]),z(Y[1]),z(Y[2]),z(Y[3])}function w(N){n.push(l[3*N+0]),n.push(l[3*N+1]),n.push(l[3*N+2])}function z(N){r.push(N.x),r.push(N.y)}(function(){let N=n.length/3;if(d){let b=0,C=j*b;for(let O=0;O<se;O++){let I=xe[O];Fe(I[2]+C,I[1]+C,I[0]+C)}b=c+2*v,C=j*b;for(let O=0;O<se;O++){let I=xe[O];Fe(I[0]+C,I[1]+C,I[2]+C)}}else{for(let b=0;b<se;b++){let C=xe[b];Fe(C[2],C[1],C[0])}for(let b=0;b<se;b++){let C=xe[b];Fe(C[0]+j*c,C[1]+j*c,C[2]+j*c)}}i.addGroup(N,n.length/3-N,0)})(),(function(){let N=n.length/3,b=0;re(U,b),b+=U.length;for(let C=0,O=B.length;C<O;C++){let I=B[C];re(I,b),b+=I.length}i.addGroup(N,n.length/3-N,1)})()}this.setAttribute("position",new _e(n,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i,n){if(n.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];n.shapes.push(o.uuid)}else n.shapes.push(t.uuid);return n.options=Object.assign({},i),i.extrudePath!==void 0&&(n.options.extrudePath=i.extrudePath.toJSON()),n})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let n=e.options.extrudePath;return n!==void 0&&(e.options.extrudePath=new ml[n.type]().fromJSON(n)),new s(i,e.options)}},Cg={generateTopUV:function(s,e,t,i,n){let r=e[3*t],a=e[3*t+1],o=e[3*i],l=e[3*i+1],h=e[3*n],c=e[3*n+1];return[new Q(r,a),new Q(o,l),new Q(h,c)]},generateSideWallUV:function(s,e,t,i,n,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],h=e[3*i],c=e[3*i+1],u=e[3*i+2],d=e[3*n],p=e[3*n+1],f=e[3*n+2],y=e[3*r],v=e[3*r+1],m=e[3*r+2];return Math.abs(o-c)<Math.abs(a-h)?[new Q(a,1-l),new Q(h,1-u),new Q(d,1-f),new Q(y,1-m)]:[new Q(o,1-l),new Q(c,1-u),new Q(p,1-f),new Q(v,1-m)]}},vl=class s extends qn{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2;super([-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},yl=class s extends Ve{constructor(e=[new Q(0,-.5),new Q(.5,0),new Q(0,.5)],t=12,i=0,n=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:n},t=Math.floor(t),n=Oe(n,0,2*Math.PI);let r=[],a=[],o=[],l=[],h=[],c=1/t,u=new A,d=new Q,p=new A,f=new A,y=new A,v=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,p.x=1*m,p.y=-v,p.z=0*m,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:v=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,p.x=1*m,p.y=-v,p.z=0*m,f.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(f)}for(let g=0;g<=t;g++){let x=i+g*c*n,_=Math.sin(x),M=Math.cos(x);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*_,u.y=e[S].y,u.z=e[S].x*M,a.push(u.x,u.y,u.z),d.x=g/t,d.y=S/(e.length-1),o.push(d.x,d.y);let k=l[3*S+0]*_,D=l[3*S+1],P=l[3*S+0]*M;h.push(k,D,P)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){let _=x+g*e.length,M=_,S=_+e.length,k=_+e.length+1,D=_+1;r.push(M,S,D),r.push(k,D,S)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},xl=class s extends qn{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},kt=class s extends Ve{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=e/o,d=t/l,p=[],f=[],y=[],v=[];for(let m=0;m<c;m++){let g=m*d-a;for(let x=0;x<h;x++){let _=x*u-r;f.push(_,-g,0),y.push(0,0,1),v.push(x/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let g=0;g<o;g++){let x=g+h*m,_=g+h*(m+1),M=g+1+h*(m+1),S=g+1+h*m;p.push(x,_,S),p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},_l=class s extends Ve{constructor(e=.5,t=1,i=32,n=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i);let o=[],l=[],h=[],c=[],u=e,d=(t-e)/(n=Math.max(1,n)),p=new A,f=new Q;for(let y=0;y<=n;y++){for(let v=0;v<=i;v++){let m=r+v/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,c.push(f.x,f.y)}u+=d}for(let y=0;y<n;y++){let v=y*(i+1);for(let m=0;m<i;m++){let g=m+v,x=g,_=g+i+1,M=g+i+2,S=g+1;o.push(x,_,S),o.push(_,M,S)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},bl=class s extends Ve{constructor(e=new Fa([new Q(0,.5),new Q(-.5,-.5),new Q(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let c=0;c<e.length;c++)h(e[c]),this.addGroup(o,l,c),o+=l,l=0;function h(c){let u=n.length/3,d=c.extractPoints(t),p=d.shape,f=d.holes;Yi.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,m=f.length;v<m;v++){let g=f[v];Yi.isClockWise(g)===!0&&(f[v]=g.reverse())}let y=Yi.triangulateShape(p,f);for(let v=0,m=f.length;v<m;v++){let g=f[v];p=p.concat(g)}for(let v=0,m=p.length;v<m;v++){let g=p[v];n.push(g.x,g.y,0),r.push(0,0,1),a.push(g.x,g.y)}for(let v=0,m=y.length;v<m;v++){let g=y[v],x=g[0]+u,_=g[1]+u,M=g[2]+u;i.push(x,_,M),l+=3}}this.setIndex(i),this.setAttribute("position",new _e(n,3)),this.setAttribute("normal",new _e(r,3)),this.setAttribute("uv",new _e(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,i){if(i.shapes=[],Array.isArray(t))for(let n=0,r=t.length;n<r;n++){let a=t[n];i.shapes.push(a.uuid)}else i.shapes.push(t.uuid);return i})(this.parameters.shapes,e)}static fromJSON(e,t){let i=[];for(let n=0,r=e.shapes.length;n<r;n++){let a=t[e.shapes[n]];i.push(a)}return new s(i,e.curveSegments)}},Ji=class s extends Ve{constructor(e=1,t=32,i=16,n=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new A,d=new A,p=[],f=[],y=[],v=[];for(let m=0;m<=i;m++){let g=[],x=m/i,_=0;m===0&&a===0?_=.5/t:m===i&&l===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let S=M/t;u.x=-e*Math.cos(n+S*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(n+S*r)*Math.sin(a+x*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),v.push(S+_,1-x),g.push(h++)}c.push(g)}for(let m=0;m<i;m++)for(let g=0;g<t;g++){let x=c[m][g+1],_=c[m][g],M=c[m+1][g],S=c[m+1][g+1];(m!==0||a>0)&&p.push(x,_,S),(m!==i-1||l<Math.PI)&&p.push(_,M,S)}this.setIndex(p),this.setAttribute("position",new _e(f,3)),this.setAttribute("normal",new _e(y,3)),this.setAttribute("uv",new _e(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ml=class s extends qn{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Sl=class s extends Ve{constructor(e=1,t=.4,i=12,n=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],h=[],c=new A,u=new A,d=new A;for(let p=0;p<=i;p++)for(let f=0;f<=n;f++){let y=f/n*r,v=p/i*Math.PI*2;u.x=(e+t*Math.cos(v))*Math.cos(y),u.y=(e+t*Math.cos(v))*Math.sin(y),u.z=t*Math.sin(v),o.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),d.subVectors(u,c).normalize(),l.push(d.x,d.y,d.z),h.push(f/n),h.push(p/i)}for(let p=1;p<=i;p++)for(let f=1;f<=n;f++){let y=(n+1)*p+f-1,v=(n+1)*(p-1)+f-1,m=(n+1)*(p-1)+f,g=(n+1)*p+f;a.push(y,v,g),a.push(v,m,g)}this.setIndex(a),this.setAttribute("position",new _e(o,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},wl=class s extends Ve{constructor(e=1,t=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],h=[],c=[],u=new A,d=new A,p=new A,f=new A,y=new A,v=new A,m=new A;for(let x=0;x<=i;++x){let _=x/i*r*Math.PI*2;g(_,r,a,e,p),g(_+.01,r,a,e,f),v.subVectors(f,p),m.addVectors(f,p),y.crossVectors(v,m),m.crossVectors(y,v),y.normalize(),m.normalize();for(let M=0;M<=n;++M){let S=M/n*Math.PI*2,k=-t*Math.cos(S),D=t*Math.sin(S);u.x=p.x+(k*m.x+D*y.x),u.y=p.y+(k*m.y+D*y.y),u.z=p.z+(k*m.z+D*y.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),c.push(x/i),c.push(M/n)}}for(let x=1;x<=i;x++)for(let _=1;_<=n;_++){let M=(n+1)*(x-1)+(_-1),S=(n+1)*x+(_-1),k=(n+1)*x+_,D=(n+1)*(x-1)+_;o.push(M,S,D),o.push(S,k,D)}function g(x,_,M,S,k){let D=Math.cos(x),P=Math.sin(x),L=M/_*x,B=Math.cos(L);k.x=S*(2+B)*.5*D,k.y=S*(2+B)*P*.5,k.z=S*Math.sin(L)*.5}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Tl=class s extends Ve{constructor(e=new Da(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,h=new Q,c=new A,u=[],d=[],p=[],f=[];function y(v){c=e.getPointAt(v/t,c);let m=a.normals[v],g=a.binormals[v];for(let x=0;x<=n;x++){let _=x/n*Math.PI*2,M=Math.sin(_),S=-Math.cos(_);l.x=S*m.x+M*g.x,l.y=S*m.y+M*g.y,l.z=S*m.z+M*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=c.x+i*l.x,o.y=c.y+i*l.y,o.z=c.z+i*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<t;v++)y(v);y(r===!1?t:0),(function(){for(let v=0;v<=t;v++)for(let m=0;m<=n;m++)h.x=v/t,h.y=m/n,p.push(h.x,h.y)})(),(function(){for(let v=1;v<=t;v++)for(let m=1;m<=n;m++){let g=(n+1)*(v-1)+(m-1),x=(n+1)*v+(m-1),_=(n+1)*v+m,M=(n+1)*(v-1)+m;f.push(g,x,M),f.push(x,_,M)}})()})(),this.setIndex(f),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Al=class extends Ve{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,n=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let h=0,c=l.length;h<c;++h){let u=l[h],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let y=0;y<3;y++){let v=o.getX(p+y),m=o.getX(p+(y+1)%3);n.fromBufferAttribute(a,v),r.fromBufferAttribute(a,m),np(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let h=0;h<3;h++){let c=3*o+h,u=3*o+(h+1)%3;n.fromBufferAttribute(a,c),r.fromBufferAttribute(a,u),np(n,r,i)===!0&&(t.push(n.x,n.y,n.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new _e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function np(s,e,t){let i=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,n=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(i)!==!0&&t.has(n)!==!0&&(t.add(i),t.add(n),!0)}var Xv=Object.freeze({__proto__:null,BoxGeometry:si,CapsuleGeometry:rl,CircleGeometry:al,ConeGeometry:ol,CylinderGeometry:ws,DodecahedronGeometry:ll,EdgesGeometry:hl,ExtrudeGeometry:gl,IcosahedronGeometry:vl,LatheGeometry:yl,OctahedronGeometry:xl,PlaneGeometry:kt,PolyhedronGeometry:qn,RingGeometry:_l,ShapeGeometry:bl,SphereGeometry:Ji,TetrahedronGeometry:Ml,TorusGeometry:Sl,TorusKnotGeometry:wl,TubeGeometry:Tl,WireframeGeometry:Al});var ct=class extends Qt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new he(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},li=class extends ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new he(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new he(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new he(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ga=class extends Qt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new he(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},El=class extends Qt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cl=class extends Qt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Yo(s,e){return s&&s.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s):s}function Rg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ig(s){let e=s.length,t=new Array(e);for(let i=0;i!==e;++i)t[i]=i;return t.sort(function(i,n){return s[i]-s[n]}),t}function sp(s,e,t){let i=s.length,n=new s.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let l=0;l!==e;++l)n[a++]=s[o+l]}return n}function am(s,e,t,i){let n=1,r=s[0];for(;r!==void 0&&r[i]===void 0;)r=s[n++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[n++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[n++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=s[n++];while(r!==void 0)}var wn=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],r=t[i-1];i:{e:{let a;t:{n:if(!(e<n)){for(let o=i+2;;){if(n===void 0){if(e<r)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=t[++i],e<n)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break i}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(n=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=e*n;for(let a=0;a!==n;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rl=class extends wn{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_c,endingEnd:_c}}intervalChanged_(e,t,i){let n=this.parameterPositions,r=e-2,a=e+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=e,o=2*t-i;break;case Mc:r=n.length-2,o=t+n[r]-n[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,l=2*i-t;break;case Mc:a=1,l=i+n[1]-n[0];break;default:a=e-1,l=t}let h=.5*(i-t),c=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(i-t)/(n-t),y=f*f,v=y*f,m=-d*v+2*d*y-d*f,g=(1+d)*v+(-1.5-2*d)*y+(-.5+d)*f+1,x=(-1-p)*v+(1.5+p)*y+.5*f,_=p*v-p*y;for(let M=0;M!==o;++M)r[M]=m*a[c+M]+g*a[h+M]+x*a[l+M]+_*a[u+M];return r}},Il=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,c=(i-t)/(n-t),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Pl=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},ri=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ps:t=this.InterpolantFactoryMethodDiscrete;break;case ms:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(i);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ps;case this.InterpolantFactoryMethodLinear:return ms;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e}return this}trim(e,t){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(n!==void 0&&Rg(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o];if(h!==e[o+1]&&(o!==1||h!==e[0]))if(n)l=!0;else{let c=o*i,u=c-i,d=c+i;for(let p=0;p!==i;++p){let f=t[c+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let c=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[c+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};ri.prototype.ValueTypeName="",ri.prototype.TimeBufferType=Float32Array,ri.prototype.ValueBufferType=Float32Array,ri.prototype.DefaultInterpolation=ms;var yn=class extends ri{constructor(e,t,i){super(e,t,i)}};yn.prototype.ValueTypeName="bool",yn.prototype.ValueBufferType=Array,yn.prototype.DefaultInterpolation=ps,yn.prototype.InterpolantFactoryMethodLinear=void 0,yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends ri{constructor(e,t,i,n){super(e,t,i,n)}};Ha.prototype.ValueTypeName="color";var Zi=class extends ri{constructor(e,t,i,n){super(e,t,i,n)}};Zi.prototype.ValueTypeName="number";var Ll=class extends wn{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(n-t),h=e*o;for(let c=h+o;h!==c;h+=4)$t.slerpFlat(r,0,a,h-o,a,h,l);return r}},$i=class extends ri{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};$i.prototype.ValueTypeName="quaternion",$i.prototype.InterpolantFactoryMethodSmooth=void 0;var xn=class extends ri{constructor(e,t,i){super(e,t,i)}};xn.prototype.ValueTypeName="string",xn.prototype.ValueBufferType=Array,xn.prototype.DefaultInterpolation=ps,xn.prototype.InterpolantFactoryMethodLinear=void 0,xn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends ri{constructor(e,t,i,n){super(e,t,i,n)}};Qi.prototype.ValueTypeName="vector";var Va=class{constructor(e="",t=-1,i=[],n=2500){this.name=e,this.tracks=i,this.duration=t,this.blendMode=n,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,n=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Pg(i[a]).scale(n));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,n={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(ri.toJSON(i[r]));return n}static CreateFromMorphTargetSequence(e,t,i,n){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],h=[];l.push((o+r-1)%r,o,(o+1)%r),h.push(0,1,0);let c=Ig(l);l=sp(l,1,c),h=sp(h,1,c),n||l[0]!==0||(l.push(r),h.push(h[0])),a.push(new Zi(".morphTargetInfluences["+t[o].name+"]",l,h).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let n=e;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===t)return i[n];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let n={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let h=e[o],c=h.name.match(r);if(c&&c.length>1){let u=c[1],d=n[u];d||(n[u]=d=[]),d.push(h)}}let a=[];for(let o in n)a.push(this.CreateFromMorphTargetSequence(o,n[o],t,i));return a}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(c,u,d,p,f){if(d.length!==0){let y=[],v=[];am(d,y,v,p),y.length!==0&&f.push(new c(u,y,v))}},n=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,l=e.length||-1,h=e.hierarchy||[];for(let c=0;c<h.length;c++){let u=h[c].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let y=[],v=[];for(let m=0;m!==u[p].morphTargets.length;++m){let g=u[p];y.push(g.time),v.push(g.morphTarget===f?1:0)}n.push(new Zi(".morphTargetInfluence["+f+"]",y,v))}l=d.length*a}else{let d=".bones["+t[c].name+"]";i(Qi,d+".position",u,"pos",n),i($i,d+".quaternion",u,"rot",n),i(Qi,d+".scale",u,"scl",n)}}return n.length===0?null:new this(r,l,n,o)}resetDuration(){let e=0;for(let t=0,i=this.tracks.length;t!==i;++t){let n=this.tracks[t];e=Math.max(e,n.times[n.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return Qi;case"color":return Ha;case"quaternion":return $i;case"bool":case"boolean":return yn;case"string":return xn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(s.type);if(s.times===void 0){let t=[],i=[];am(s.keys,t,i,"value"),s.times=t,s.values=i}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ki={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},kl=class{constructor(e,t,i){let n=this,r,a=!1,o=0,l=0,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){l++,a===!1&&n.onStart!==void 0&&n.onStart(c,o,l),a=!0},this.itemEnd=function(c){o++,n.onProgress!==void 0&&n.onProgress(c,o,l),o===l&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return r?r(c):c},this.setURLModifier=function(c){return r=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let p=h[u],f=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},om=new kl,en=class{constructor(e){this.manager=e!==void 0?e:om,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,r){i.load(e,n,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};en.DEFAULT_MATERIAL_NAME="__DEFAULT";var vn={},Rc=class extends Error{constructor(e,t){super(e),this.response=t}},xr=class extends en{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ki.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(vn[e]!==void 0)return void vn[e].push({onLoad:t,onProgress:i,onError:n});vn[e]=[],vn[e].push({onLoad:t,onProgress:i,onError:n});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;let c=vn[e],u=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,y=0,v=new ReadableStream({start(m){(function g(){u.read().then(({done:x,value:_})=>{if(x)m.close();else{y+=_.byteLength;let M=new ProgressEvent("progress",{lengthComputable:f,loaded:y,total:p});for(let S=0,k=c.length;S<k;S++){let D=c[S];D.onProgress&&D.onProgress(M)}m.enqueue(_),g()}},x=>{m.error(x)})})()}});return new Response(v)}throw new Rc(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(l){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(c=>new DOMParser().parseFromString(c,o));case"json":return h.json();default:if(o==="")return h.text();{let c=/charset="?([^;"\s]*)"?/i.exec(o),u=c&&c[1]?c[1].toLowerCase():void 0,d=new TextDecoder(u);return h.arrayBuffer().then(p=>d.decode(p))}}}).then(h=>{Ki.add(`file:${e}`,h);let c=vn[e];delete vn[e];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onLoad&&p.onLoad(h)}}).catch(h=>{let c=vn[e];if(c===void 0)throw this.manager.itemError(e),h;delete vn[e];for(let u=0,d=c.length;u<d;u++){let p=c[u];p.onError&&p.onError(h)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ar=new WeakMap,Dl=class extends en{constructor(e){super(e)}load(e,t,i,n){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ki.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ar.get(a);u===void 0&&(u=[],ar.set(a,u)),u.push({onLoad:t,onError:n})}return a}let o=hr("img");function l(){c(),t&&t(this);let u=ar.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}ar.delete(this),r.manager.itemEnd(e)}function h(u){c(),n&&n(u),Ki.remove(`image:${e}`);let d=ar.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}ar.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ki.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}};var As=class extends en{constructor(e){super(e)}load(e,t,i,n){let r=new Dt,a=new Dl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,n),r}},Es=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new he(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Cs=class extends Es{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new he(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},fc=new be,rp=new A,ap=new A,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Q(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jn,this._frameExtents=new Q(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(rp),ap.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ap),t.updateMatrixWorld(),fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ic=class extends Wa{constructor(){super(new xt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=2*fs*e.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;i===t.fov&&n===t.aspect&&r===t.far||(t.fov=i,t.aspect=n,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rs=class extends Es{constructor(e,t,i=0,n=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},op=new be,da=new A,gc=new A,Pc=class extends Wa{constructor(){super(new xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Q(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,n=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),da.setFromMatrixPosition(e.matrixWorld),i.position.copy(da),gc.copy(i.position),gc.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(gc),i.updateMatrixWorld(),n.makeTranslation(-da.x,-da.y,-da.z),op.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(op,i.coordinateSystem,i.reversedDepth)}},Tn=class extends Es{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new Pc}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},An=class extends dr{constructor(e=-1,t=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-e,a=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lc=class extends Wa{constructor(){super(new An(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},tn=class extends Es{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new Lc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var En=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vc=new WeakMap,ja=class extends en{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,n){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ki.get(`image-bitmap:${e}`);if(a!==void 0)return r.manager.itemStart(e),a.then?void a.then(h=>{if(vc.has(a)!==!0)return t&&t(h),r.manager.itemEnd(e),h;n&&n(vc.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)}):(setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(h){return h.blob()}).then(function(h){return createImageBitmap(h,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(h){return Ki.add(`image-bitmap:${e}`,h),t&&t(h),r.manager.itemEnd(e),h}).catch(function(h){n&&n(h),vc.set(l,h),Ki.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Ki.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var qv=new be,Yv=new be,Kv=new be;var Nl=class extends xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Jv=new A,Zv=new $t,$v=new A,Qv=new A,ey=new A;var ty=new A,iy=new $t,ny=new A,sy=new A;var Tu="\\[\\]\\.:\\/",Lg=new RegExp("["+Tu+"]","g"),yc="[^"+Tu+"]",kg="[^"+Tu.replace("\\.","")+"]",Dg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",yc)+/(WCOD+)?/.source.replace("WCOD",kg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yc)+"$"),Ng=["material","materials","bones","map"],ht=class s{constructor(e,t,i){this.path=t,this.parsedPath=i||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,i):new s(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(e){let t=Dg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Ng.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===h){h=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[i]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[i]}if(h!==void 0){if(e[h]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[h]}}let a=e[n];if(a===void 0){let h=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ht.Composite=class{constructor(s,e,t){let i=t||ht.parseTrackName(e);this._targetGroup=s,this._bindings=s.subscribe_(e,i)}getValue(s,e){this.bind();let t=this._targetGroup.nCachedObjects_,i=this._bindings[t];i!==void 0&&i.getValue(s,e)}setValue(s,e){let t=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=t.length;i!==n;++i)t[i].setValue(s,e)}bind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].bind()}unbind(){let s=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=s.length;e!==t;++e)s[e].unbind()}},ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ht.prototype.GetterByBindingType=[ht.prototype._getValue_direct,ht.prototype._getValue_array,ht.prototype._getValue_arrayElement,ht.prototype._getValue_toArray],ht.prototype.SetterByBindingTypeAndVersioning=[[ht.prototype._setValue_direct,ht.prototype._setValue_direct_setNeedsUpdate,ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_array,ht.prototype._setValue_array_setNeedsUpdate,ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_arrayElement,ht.prototype._setValue_arrayElement_setNeedsUpdate,ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ht.prototype._setValue_fromArray,ht.prototype._setValue_fromArray_setNeedsUpdate,ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var ay=new be;var oy=new Q;var ly=new A,hy=new A,cy=new A,uy=new A,dy=new A,py=new A,my=new A;var fy=new A;var gy=new A,vy=new be,yy=new be;var xy=new A,_y=new he,by=new he;var My=new A,Sy=new A,wy=new A;var Ty=new A,Ay=new dr;var Ey=new Xt;var Cy=new A;function Au(s,e,t,i){let n=(function(r){switch(r){case wi:case Oc:return{byteLength:1,components:1};case wr:case Bc:case rn:return{byteLength:2,components:1};case Yl:case Kl:return{byteLength:2,components:4};case Rn:case ql:case Ti:return{byteLength:4,components:1};case zc:case Gc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(i);switch(t){case 1021:return s*e;case Jl:case Zl:return s*e/n.components*n.byteLength;case 1030:case 1031:return s*e*2/n.components*n.byteLength;case 1022:return s*e*3/n.components*n.byteLength;case Ai:case 1033:return s*e*4/n.components*n.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Pm(){let s=null,e=!1,t=null,i=null;function n(r,a){t(r,a),i=s.requestAnimationFrame(n)}return{start:function(){e!==!0&&t!==null&&(i=s.requestAnimationFrame(n),e=!0)},stop:function(){s.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Fg(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let i=e.get(t);i&&(s.deleteBuffer(i.buffer),e.delete(t))},update:function(t,i){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let n=e.get(t);if(n===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,h=o.byteLength,c=s.createBuffer(),u;if(s.bindBuffer(a,c),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=s.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:c,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:h}})(t,i));else if(n.version<t.version){if(n.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,h=a.updateRanges;if(s.bindBuffer(o,r),h.length===0)s.bufferSubData(o,0,l);else{h.sort((u,d)=>u.start-d.start);let c=0;for(let u=1;u<h.length;u++){let d=h[c],p=h[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++c,h[c]=p)}h.length=c+1;for(let u=0,d=h.length;u<d;u++){let p=h[u];s.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(n.buffer,t,i),n.version=t.version}}}}var Be={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},oe={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new Q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},an={basic:{uniforms:ei([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:ei([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new he(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:ei([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:ei([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:ei([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new he(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:ei([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:ei([oe.points,oe.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:ei([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:ei([oe.common,oe.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:ei([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:ei([oe.sprite,oe.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:ei([oe.common,oe.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:ei([oe.lights,oe.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};an.physical={uniforms:ei([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var nh={r:0,b:0,g:0},Ds=new Si,Og=new be;function Bg(s,e,t,i,n,r,a){let o=new he(0),l,h,c=r===!0?0:1,u=null,d=0,p=null;function f(v){let m=v.isScene===!0?v.background:null;return m&&m.isTexture&&(m=(v.backgroundBlurriness>0?t:e).get(m)),m}function y(v,m){v.getRGB(nh,Su(s)),i.buffers.color.setClear(nh.r,nh.g,nh.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),c=m,y(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,y(o,c)},render:function(v){let m=!1,g=f(v);g===null?y(o,c):g&&g.isColor&&(y(g,1),m=!0);let x=s.xr.getEnvironmentBlendMode();x==="additive"?i.buffers.color.setClear(0,0,0,1,a):x==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||m)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(v,m){let g=f(m);g&&(g.isCubeTexture||g.mapping===Ya)?(h===void 0&&(h=new Ae(new si(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:ks(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,_,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Ds.copy(m.backgroundRotation),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ds)),h.material.toneMapped=Ze.getTransfer(g.colorSpace)!==rt,u===g&&d===g.version&&p===s.toneMapping||(h.material.needsUpdate=!0,u=g,d=g.version,p=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Ae(new kt(2,2),new Et({name:"BackgroundMaterial",uniforms:ks(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(g.colorSpace)!==rt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),u===g&&d===g.version&&p===s.toneMapping||(l.material.needsUpdate=!0,u=g,d=g.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function zg(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=h(null),r=n,a=!1;function o(m){return s.bindVertexArray(m)}function l(m){return s.deleteVertexArray(m)}function h(m){let g=[],x=[],_=[];for(let M=0;M<t;M++)g[M]=0,x[M]=0,_[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:x,attributeDivisors:_,object:m,attributes:{},index:null}}function c(){let m=r.newAttributes;for(let g=0,x=m.length;g<x;g++)m[g]=0}function u(m){d(m,0)}function d(m,g){let x=r.newAttributes,_=r.enabledAttributes,M=r.attributeDivisors;x[m]=1,_[m]===0&&(s.enableVertexAttribArray(m),_[m]=1),M[m]!==g&&(s.vertexAttribDivisor(m,g),M[m]=g)}function p(){let m=r.newAttributes,g=r.enabledAttributes;for(let x=0,_=g.length;x<_;x++)g[x]!==m[x]&&(s.disableVertexAttribArray(x),g[x]=0)}function f(m,g,x,_,M,S,k){k===!0?s.vertexAttribIPointer(m,g,x,M,S):s.vertexAttribPointer(m,g,x,_,M,S)}function y(){v(),a=!0,r!==n&&(r=n,o(r.object))}function v(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:function(m,g,x,_,M){let S=!1,k=(function(D,P,L){let B=L.wireframe===!0,R=i[D.id];R===void 0&&(R={},i[D.id]=R);let G=R[P.id];G===void 0&&(G={},R[P.id]=G);let U=G[B];return U===void 0&&(U=h(s.createVertexArray()),G[B]=U),U})(_,x,g);r!==k&&(r=k,o(r.object)),S=(function(D,P,L,B){let R=r.attributes,G=P.attributes,U=0,H=L.getAttributes();for(let j in H)if(H[j].location>=0){let ee=R[j],Z=G[j];if(Z===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),ee===void 0||ee.attribute!==Z||Z&&ee.data!==Z.data)return!0;U++}return r.attributesNum!==U||r.index!==B})(m,_,x,M),S&&(function(D,P,L,B){let R={},G=P.attributes,U=0,H=L.getAttributes();for(let j in H)if(H[j].location>=0){let ee=G[j];ee===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor));let Z={};Z.attribute=ee,ee&&ee.data&&(Z.data=ee.data),R[j]=Z,U++}r.attributes=R,r.attributesNum=U,r.index=B})(m,_,x,M),M!==null&&e.update(M,s.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(D,P,L,B){c();let R=B.attributes,G=L.getAttributes(),U=P.defaultAttributeValues;for(let H in G){let j=G[H];if(j.location>=0){let ee=R[H];if(ee===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(ee=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(ee=D.instanceColor)),ee!==void 0){let Z=ee.normalized,me=ee.itemSize,Te=e.get(ee);if(Te===void 0)continue;let xe=Te.buffer,Ce=Te.type,se=Te.bytesPerElement,ae=Ce===s.INT||Ce===s.UNSIGNED_INT||ee.gpuType===ql;if(ee.isInterleavedBufferAttribute){let re=ee.data,Re=re.stride,Fe=ee.offset;if(re.isInstancedInterleavedBuffer){for(let T=0;T<j.locationSize;T++)d(j.location+T,re.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let T=0;T<j.locationSize;T++)u(j.location+T);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let T=0;T<j.locationSize;T++)f(j.location+T,me/j.locationSize,Ce,Z,Re*se,(Fe+me/j.locationSize*T)*se,ae)}else{if(ee.isInstancedBufferAttribute){for(let re=0;re<j.locationSize;re++)d(j.location+re,ee.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let re=0;re<j.locationSize;re++)u(j.location+re);s.bindBuffer(s.ARRAY_BUFFER,xe);for(let re=0;re<j.locationSize;re++)f(j.location+re,me/j.locationSize,Ce,Z,me*se,me/j.locationSize*re*se,ae)}}else if(U!==void 0){let Z=U[H];if(Z!==void 0)switch(Z.length){case 2:s.vertexAttrib2fv(j.location,Z);break;case 3:s.vertexAttrib3fv(j.location,Z);break;case 4:s.vertexAttrib4fv(j.location,Z);break;default:s.vertexAttrib1fv(j.location,Z)}}}}p()})(m,g,x,_),M!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:y,resetDefaultState:v,dispose:function(){y();for(let m in i){let g=i[m];for(let x in g){let _=g[x];for(let M in _)l(_[M].object),delete _[M];delete g[x]}delete i[m]}},releaseStatesOfGeometry:function(m){if(i[m.id]===void 0)return;let g=i[m.id];for(let x in g){let _=g[x];for(let M in _)l(_[M].object),delete _[M];delete g[x]}delete i[m.id]},releaseStatesOfProgram:function(m){for(let g in i){let x=i[g];if(x[m.id]===void 0)continue;let _=x[m.id];for(let M in _)l(_[M].object),delete _[M];delete x[m.id]}},initAttributes:c,enableAttribute:u,disableUnusedAttributes:p}}function Gg(s,e,t){let i;function n(r,a,o){o!==0&&(s.drawArraysInstanced(i,r,a,o),t.update(a,i,o))}this.setMode=function(r){i=r},this.render=function(r,a){s.drawArrays(i,r,a),t.update(a,i,1)},this.renderInstances=n,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,r,0,a,0,o);let l=0;for(let h=0;h<o;h++)l+=a[h];t.update(l,i,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let c=0;c<r.length;c++)n(r[c],a[c],l[c]);else{h.multiDrawArraysInstancedWEBGL(i,r,0,a,0,l,0,o);let c=0;for(let u=0;u<o;u++)c+=a[u]*l[u];t.update(c,i,1)}}}function Hg(s,e,t,i){let n;function r(d){if(d==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n},getMaxPrecision:r,textureFormatReadable:function(d){return d===Ai||i.convert(d)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==wi&&i.convert(d)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ti&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:h,maxTextures:c,maxVertexTextures:u,maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:s.getParameter(s.MAX_SAMPLES)}}function Vg(s){let e=this,t=null,i=0,n=!1,r=!1,a=new _i,o=new Ne,l={value:null,needsUpdate:!1};function h(c,u,d,p){let f=c!==null?c.length:0,y=null;if(f!==0){if(y=l.value,p!==!0||y===null){let v=d+4*f,m=u.matrixWorldInverse;o.getNormalMatrix(m),(y===null||y.length<v)&&(y=new Float32Array(v));for(let g=0,x=d;g!==f;++g,x+=4)a.copy(c[g]).applyMatrix4(m,o),a.normal.toArray(y,x),y[x+3]=a.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,y}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,u){let d=c.length!==0||u||i!==0||n;return n=u,i=c.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,u){t=h(c,u,0)},this.setState=function(c,u,d){let p=c.clippingPlanes,f=c.clipIntersection,y=c.clipShadows,v=s.get(c);if(!n||p===null||p.length===0||r&&!y)r?h(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0})();else{let m=r?0:i,g=4*m,x=v.clippingState||null;l.value=x,x=h(p,u,g,d);for(let _=0;_!==g;++_)x[_]=t[_];v.clippingState=x,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=m}}}function Wg(s){let e=new WeakMap;function t(n,r){return r===Wl?n.mapping=Mr:r===jl&&(n.mapping=Is),n}function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping;if(r===Wl||r===jl){if(e.has(n))return t(e.get(n).texture,n.mapping);{let a=n.image;if(a&&a.height>0){let o=new tl(a.height);return o.fromEquirectangularTexture(s,n),e.set(n,o),n.addEventListener("dispose",i),t(o.texture,n.mapping)}return null}}}return n},dispose:function(){e=new WeakMap}}}var lm=[.125,.215,.35,.446,.526,.582],$a=20,Eu=new An,hm=new he,Cu=null,Ru=0,Iu=0,Pu=!1,Us=(1+Math.sqrt(5))/2,Er=1/Us,cm=[new A(-Us,Er,0),new A(Us,Er,0),new A(-Er,0,Us),new A(Er,0,Us),new A(0,Us,-Er),new A(0,Us,Er),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],jg=new A,Rr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,n=100,r={}){let{size:a=256,position:o=jg}=r;Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Cu,Ru,Iu),this._renderer.xr.enabled=Pu,e.scissorTest=!1,sh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mr||e.mapping===Is?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cu=this._renderer.getRenderTarget(),Ru=this._renderer.getActiveCubeFace(),Iu=this._renderer.getActiveMipmapLevel(),Pu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:rn,format:Ai,colorSpace:jt,depthBuffer:!1},n=um(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=um(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=(function(a){let o=[],l=[],h=[],c=a,u=a-4+1+lm.length;for(let d=0;d<u;d++){let p=Math.pow(2,c);l.push(p);let f=1/p;d>a-4?f=lm[d-a+4-1]:d===0&&(f=0),h.push(f);let y=1/(p-2),v=-y,m=1+y,g=[v,v,m,v,m,m,v,v,m,m,v,m],x=6,_=6,M=3,S=2,k=1,D=new Float32Array(M*_*x),P=new Float32Array(S*_*x),L=new Float32Array(k*_*x);for(let R=0;R<x;R++){let G=R%3*2/3-1,U=R>2?0:-1,H=[G,U,0,G+2/3,U,0,G+2/3,U+1,0,G,U,0,G+2/3,U+1,0,G,U+1,0];D.set(H,M*_*R),P.set(g,S*_*R);let j=[R,R,R,R,R,R];L.set(j,k*_*R)}let B=new Ve;B.setAttribute("position",new mt(D,M)),B.setAttribute("uv",new mt(P,S)),B.setAttribute("faceIndex",new mt(L,k)),o.push(B),c>4&&c--}return{lodPlanes:o,sizeLods:l,sigmas:h}})(r)),this._blurMaterial=(function(a,o,l){let h=new Float32Array($a),c=new A(0,1,0);return new Et({name:"SphericalGaussianBlur",defines:{n:$a,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:h},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:c}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})})(r,e,t)}return n}_compileMaterial(e){let t=new Ae(this._lodPlanes[0],e);this._renderer.compile(t,Eu)}_sceneToCubeUV(e,t,i,n,r){let a=new xt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,u=h.toneMapping;h.getClearColor(hm),h.toneMapping=Cn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(n),h.clearDepth(),h.setRenderTarget(null));let d=new _t({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),p=new Ae(new si,d),f=!1,y=e.background;y?y.isColor&&(d.color.copy(y),e.background=null,f=!0):(d.color.copy(hm),f=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(a.up.set(0,o[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+l[v],r.y,r.z)):m===1?(a.up.set(0,0,o[v]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+l[v],r.z)):(a.up.set(0,o[v],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+l[v]));let g=this._cubeSize;sh(n,m*g,v>2?g:0,g,g),h.setRenderTarget(n),f&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=c,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,n=e.mapping===Mr||e.mapping===Is;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dm());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new Ae(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;sh(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Eu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=cm[(n-r-1)%cm.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,n,"latitudinal",r),this._halfBlur(a,e,i,i,n,"longitudinal",r)}_halfBlur(e,t,i,n,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=new Ae(this._lodPlanes[n],h),u=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,y=isFinite(r)?1+Math.floor(3*f):$a;y>$a&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${y} samples when the maximum is set to 20`);let v=[],m=0;for(let _=0;_<$a;++_){let M=_/f,S=Math.exp(-M*M/2);v.push(S),_===0?m+=S:_<y&&(m+=2*S)}for(let _=0;_<v.length;_++)v[_]=v[_]/m;u.envMap.value=e.texture,u.samples.value=y,u.weights.value=v,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-i;let x=this._sizeLods[n];sh(t,3*x*(n>g-4?n-g+4:0),4*(this._cubeSize-x),3*x,2*x),l.setRenderTarget(t),l.render(c,Eu)}};function um(s,e,t){let i=new oi(s,e,t);return i.texture.mapping=Ya,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sh(s,e,t,i,n){s.viewport.set(e,t,i,n),s.scissor.set(e,t,i,n)}function dm(){return new Et({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function pm(){return new Et({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Gu(){return`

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
	`}function Xg(s){let e=new WeakMap,t=null;function i(n){let r=n.target;r.removeEventListener("dispose",i);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(n){if(n&&n.isTexture){let r=n.mapping,a=r===Wl||r===jl,o=r===Mr||r===Is;if(a||o){let l=e.get(n),h=l!==void 0?l.texture.pmremVersion:0;if(n.isRenderTargetTexture&&n.pmremVersion!==h)return t===null&&(t=new Rr(s)),l=a?t.fromEquirectangular(n,l):t.fromCubemap(n,l),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),l.texture;if(l!==void 0)return l.texture;{let c=n.image;return a&&c&&c.height>0||o&&c&&(function(u){let d=0,p=6;for(let f=0;f<p;f++)u[f]!==void 0&&d++;return d===p})(c)?(t===null&&(t=new Rr(s)),l=a?t.fromEquirectangular(n):t.fromCubemap(n),l.texture.pmremVersion=n.pmremVersion,e.set(n,l),n.addEventListener("dispose",i),l.texture):null}}}return n},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function qg(s){let e={};function t(i){if(e[i]!==void 0)return e[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&cr("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Yg(s,e,t,i){let n={},r=new WeakMap;function a(l){let h=l.target;h.index!==null&&e.remove(h.index);for(let u in h.attributes)e.remove(h.attributes[u]);h.removeEventListener("dispose",a),delete n[h.id];let c=r.get(h);c&&(e.remove(c),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(l){let h=[],c=l.index,u=l.attributes.position,d=0;if(c!==null){let y=c.array;d=c.version;for(let v=0,m=y.length;v<m;v+=3){let g=y[v+0],x=y[v+1],_=y[v+2];h.push(g,x,x,_,_,g)}}else{if(u===void 0)return;{let y=u.array;d=u.version;for(let v=0,m=y.length/3-1;v<m;v+=3){let g=v+0,x=v+1,_=v+2;h.push(g,x,x,_,_,g)}}}let p=new(Mu(h)?Ma:ba)(h,1);p.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,h){return n[h.id]===!0||(h.addEventListener("dispose",a),n[h.id]=!0,t.memory.geometries++),h},update:function(l){let h=l.attributes;for(let c in h)e.update(h[c],s.ARRAY_BUFFER)},getWireframeAttribute:function(l){let h=r.get(l);if(h){let c=l.index;c!==null&&h.version<c.version&&o(l)}else o(l);return r.get(l)}}}function Kg(s,e,t){let i,n,r;function a(o,l,h){h!==0&&(s.drawElementsInstanced(i,l,n,o*r,h),t.update(l,i,h))}this.setMode=function(o){i=o},this.setIndex=function(o){n=o.type,r=o.bytesPerElement},this.render=function(o,l){s.drawElements(i,l,n,o*r),t.update(l,i,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,l,0,n,o,0,h);let c=0;for(let u=0;u<h;u++)c+=l[u];t.update(c,i,1)},this.renderMultiDrawInstances=function(o,l,h,c){if(h===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],c[d]);else{u.multiDrawElementsInstancedWEBGL(i,l,0,n,o,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=l[p]*c[p];t.update(d,i,1)}}}function Jg(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,i,n){switch(e.calls++,i){case s.TRIANGLES:e.triangles+=n*(t/3);break;case s.LINES:e.lines+=n*(t/2);break;case s.LINE_STRIP:e.lines+=n*(t-1);break;case s.LINE_LOOP:e.lines+=n*t;break;case s.POINTS:e.points+=n*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",i)}}}}function Zg(s,e,t){let i=new WeakMap,n=new je;return{update:function(r,a,o){let l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,c=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==c){let D=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,y=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),f===!0&&(g=3);let x=a.attributes.position.count*g,_=1;x>e.maxTextureSize&&(_=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*_*4*c),S=new xa(M,x,_,c);S.type=Ti,S.needsUpdate=!0;let k=4*g;for(let P=0;P<c;P++){let L=y[P],B=v[P],R=m[P],G=x*_*4*P;for(let U=0;U<L.count;U++){let H=U*k;d===!0&&(n.fromBufferAttribute(L,U),M[G+H+0]=n.x,M[G+H+1]=n.y,M[G+H+2]=n.z,M[G+H+3]=0),p===!0&&(n.fromBufferAttribute(B,U),M[G+H+4]=n.x,M[G+H+5]=n.y,M[G+H+6]=n.z,M[G+H+7]=0),f===!0&&(n.fromBufferAttribute(R,U),M[G+H+8]=n.x,M[G+H+9]=n.y,M[G+H+10]=n.z,M[G+H+11]=R.itemSize===4?n.w:1)}}u={count:c,texture:S,size:new Q(x,_)},i.set(a,u),a.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function $g(s,e,t,i){let n=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=i.render.frame,l=a.geometry,h=e.get(a,l);if(n.get(h)!==o&&(e.update(h),n.set(h,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),n.get(a)!==o&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),n.set(a,o))),a.isSkinnedMesh){let c=a.skeleton;n.get(c)!==o&&(c.update(),n.set(c,o))}return h},dispose:function(){n=new WeakMap}}}var Lm=new Dt,mm=new Ss(1,1),km=new xa,Dm=new Qo,Nm=new Sa,fm=[],gm=[],vm=new Float32Array(16),ym=new Float32Array(9),xm=new Float32Array(4);function Pr(s,e,t){let i=s[0];if(i<=0||i>0)return s;let n=e*t,r=fm[n];if(r===void 0&&(r=new Float32Array(n),fm[n]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ut(s,e){if(s.length!==e.length)return!1;for(let t=0,i=s.length;t<i;t++)if(s[t]!==e[t])return!1;return!0}function Ft(s,e){for(let t=0,i=e.length;t<i;t++)s[t]=e[t]}function ah(s,e){let t=gm[e];t===void 0&&(t=new Int32Array(e),gm[e]=t);for(let i=0;i!==e;++i)t[i]=s.allocateTextureUnit();return t}function Qg(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function e0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2fv(this.addr,e),Ft(t,e)}}function t0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;s.uniform3fv(this.addr,e),Ft(t,e)}}function i0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4fv(this.addr,e),Ft(t,e)}}function n0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;xm.set(i),s.uniformMatrix2fv(this.addr,!1,xm),Ft(t,i)}}function s0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;ym.set(i),s.uniformMatrix3fv(this.addr,!1,ym),Ft(t,i)}}function r0(s,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ut(t,i))return;vm.set(i),s.uniformMatrix4fv(this.addr,!1,vm),Ft(t,i)}}function a0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function o0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2iv(this.addr,e),Ft(t,e)}}function l0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3iv(this.addr,e),Ft(t,e)}}function h0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4iv(this.addr,e),Ft(t,e)}}function c0(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function u0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;s.uniform2uiv(this.addr,e),Ft(t,e)}}function d0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;s.uniform3uiv(this.addr,e),Ft(t,e)}}function p0(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;s.uniform4uiv(this.addr,e),Ft(t,e)}}function m0(s,e,t){let i=this.cache,n=t.allocateTextureUnit(),r;i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),this.type===s.SAMPLER_2D_SHADOW?(mm.compareFunction=xu,r=mm):r=Lm,t.setTexture2D(e||r,n)}function f0(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Dm,n)}function g0(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Nm,n)}function v0(s,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||km,n)}function y0(s,e){s.uniform1fv(this.addr,e)}function x0(s,e){let t=Pr(e,this.size,2);s.uniform2fv(this.addr,t)}function _0(s,e){let t=Pr(e,this.size,3);s.uniform3fv(this.addr,t)}function b0(s,e){let t=Pr(e,this.size,4);s.uniform4fv(this.addr,t)}function M0(s,e){let t=Pr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function S0(s,e){let t=Pr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function w0(s,e){let t=Pr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function T0(s,e){s.uniform1iv(this.addr,e)}function A0(s,e){s.uniform2iv(this.addr,e)}function E0(s,e){s.uniform3iv(this.addr,e)}function C0(s,e){s.uniform4iv(this.addr,e)}function R0(s,e){s.uniform1uiv(this.addr,e)}function I0(s,e){s.uniform2uiv(this.addr,e)}function P0(s,e){s.uniform3uiv(this.addr,e)}function L0(s,e){s.uniform4uiv(this.addr,e)}function k0(s,e,t){let i=this.cache,n=e.length,r=ah(t,n);Ut(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTexture2D(e[a]||Lm,r[a])}function D0(s,e,t){let i=this.cache,n=e.length,r=ah(t,n);Ut(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTexture3D(e[a]||Dm,r[a])}function N0(s,e,t){let i=this.cache,n=e.length,r=ah(t,n);Ut(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTextureCube(e[a]||Nm,r[a])}function U0(s,e,t){let i=this.cache,n=e.length,r=ah(t,n);Ut(i,r)||(s.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==n;++a)t.setTexture2DArray(e[a]||km,r[a])}var ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=(function(n){switch(n){case 5126:return Qg;case 35664:return e0;case 35665:return t0;case 35666:return i0;case 35674:return n0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return l0;case 35669:case 35673:return h0;case 5125:return c0;case 36294:return u0;case 36295:return d0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return v0}})(t.type)}},Du=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(n){switch(n){case 5126:return y0;case 35664:return x0;case 35665:return _0;case 35666:return b0;case 35674:return M0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return T0;case 35667:case 35671:return A0;case 35668:case 35672:return E0;case 35669:case 35673:return C0;case 5125:return R0;case 36294:return I0;case 36295:return P0;case 36296:return L0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return U0}})(t.type)}},Nu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(e,t[o.id],i)}}},Lu=/(\w+)(\])?(\[|\.)?/g;function _m(s,e){s.seq.push(e),s.map[e.id]=e}function F0(s,e,t){let i=s.name,n=i.length;for(Lu.lastIndex=0;;){let r=Lu.exec(i),a=Lu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o|=0),h===void 0||h==="["&&a+2===n){_m(t,h===void 0?new ku(o,s,e):new Du(o,s,e));break}{let c=t.map[o];c===void 0&&(c=new Nu(o),_m(t,c)),t=c}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=e.getActiveUniform(t,n);F0(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,i,n){let r=this.map[t];r!==void 0&&r.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,r=e.length;n!==r;++n){let a=e[n];a.id in t&&i.push(a)}return i}};function bm(s,e,t){let i=s.createShader(e);return s.shaderSource(i,t),s.compileShader(i),i}var O0=0,Mm=new Ne;function Sm(s,e,t){let i=s.getShaderParameter(e,s.COMPILE_STATUS),n=(s.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+n+`

`+(function(o,l){let h=o.split(`
`),c=[],u=Math.max(l-6,0),d=Math.min(l+6,h.length);for(let p=u;p<d;p++){let f=p+1;c.push(`${f===l?">":" "} ${f}: ${h[p]}`)}return c.join(`
`)})(s.getShaderSource(e),a)}return n}function B0(s,e){let t=(function(i){Ze._getMatrix(Mm,Ze.workingColorSpace,i);let n=`mat3( ${Mm.elements.map(r=>r.toFixed(4))} )`;switch(Ze.getTransfer(i)){case va:return[n,"LinearTransferOETF"];case rt:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[n,"LinearTransferOETF"]}})(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z0(s,e){let t;switch(e){case kp:t="Linear";break;case Dp:t="Reinhard";break;case Np:t="Cineon";break;case br:t="ACESFilmic";break;case Fp:t="AgX";break;case Op:t="Neutral";break;case Up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new A;function G0(){return Ze.getLuminanceCoefficients(rh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${rh.x.toFixed(4)}, ${rh.y.toFixed(4)}, ${rh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qa(s){return s!==""}function wm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Tm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var H0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uu(s){return s.replace(H0,W0)}var V0=new Map;function W0(s,e){let t=Be[e];if(t===void 0){let i=V0.get(e);if(i===void 0)throw new Error("Can not resolve #include <"+e+">");t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i)}return Uu(t)}var j0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Am(s){return s.replace(j0,X0)}function X0(s,e,t,i){let n="";for(let r=parseInt(e);r<parseInt(t);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Em(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(s,e,t,i){let n=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=(function(B){let R="SHADOWMAP_TYPE_BASIC";return B.shadowMapType===Dc?R="SHADOWMAP_TYPE_PCF":B.shadowMapType===Ul?R="SHADOWMAP_TYPE_PCF_SOFT":B.shadowMapType===nn&&(R="SHADOWMAP_TYPE_VSM"),R})(t),h=(function(B){let R="ENVMAP_TYPE_CUBE";if(B.envMap)switch(B.envMapMode){case Mr:case Is:R="ENVMAP_TYPE_CUBE";break;case Ya:R="ENVMAP_TYPE_CUBE_UV"}return R})(t),c=(function(B){let R="ENVMAP_MODE_REFLECTION";return B.envMap&&B.envMapMode===Is&&(R="ENVMAP_MODE_REFRACTION"),R})(t),u=(function(B){let R="ENVMAP_BLENDING_NONE";if(B.envMap)switch(B.combine){case Ip:R="ENVMAP_BLENDING_MULTIPLY";break;case Pp:R="ENVMAP_BLENDING_MIX";break;case Lp:R="ENVMAP_BLENDING_ADD"}return R})(t),d=(function(B){let R=B.envMapCubeUVHeight;if(R===null)return null;let G=Math.log2(R)-2,U=1/R;return{texelWidth:1/(3*Math.max(Math.pow(2,G),112)),texelHeight:U,maxMip:G}})(t),p=(function(B){return[B.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",B.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)})(t),f=(function(B){let R=[];for(let G in B){let U=B[G];U!==!1&&R.push("#define "+G+" "+U)}return R.join(`
`)})(r),y=n.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),m.length>0&&(m+=`
`)):(v=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),m=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Cn?"#define TONE_MAPPING":"",t.toneMapping!==Cn?Be.tonemapping_pars_fragment:"",t.toneMapping!==Cn?z0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,B0("linearToOutputTexel",t.outputColorSpace),G0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=Uu(a),a=wm(a,t),a=Tm(a,t),o=Uu(o),o=wm(o,t),o=Tm(o,t),a=Am(a),o=Am(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,_=g+m+o,M=bm(n,n.VERTEX_SHADER,x),S=bm(n,n.FRAGMENT_SHADER,_);function k(B){if(s.debug.checkShaderErrors){let R=n.getProgramInfoLog(y)||"",G=n.getShaderInfoLog(M)||"",U=n.getShaderInfoLog(S)||"",H=R.trim(),j=G.trim(),ee=U.trim(),Z=!0,me=!0;if(n.getProgramParameter(y,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,y,M,S);else{let Te=Sm(n,M,"vertex"),xe=Sm(n,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(y,n.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+H+`
`+Te+`
`+xe)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):j!==""&&ee!==""||(me=!1);me&&(B.diagnostics={runnable:Z,programLog:H,vertexShader:{log:j,prefix:v},fragmentShader:{log:ee,prefix:m}})}n.deleteShader(M),n.deleteShader(S),D=new Cr(n,y),P=(function(R,G){let U={},H=R.getProgramParameter(G,R.ACTIVE_ATTRIBUTES);for(let j=0;j<H;j++){let ee=R.getActiveAttrib(G,j),Z=ee.name,me=1;ee.type===R.FLOAT_MAT2&&(me=2),ee.type===R.FLOAT_MAT3&&(me=3),ee.type===R.FLOAT_MAT4&&(me=4),U[Z]={type:ee.type,location:R.getAttribLocation(G,Z),locationSize:me}}return U})(n,y)}let D,P;n.attachShader(y,M),n.attachShader(y,S),t.index0AttributeName!==void 0?n.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&n.bindAttribLocation(y,0,"position"),n.linkProgram(y),this.getUniforms=function(){return D===void 0&&k(this),D},this.getAttributes=function(){return P===void 0&&k(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=n.getProgramParameter(y,37297)),L},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=S,this}var Y0=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,n=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ou(e),t.set(e,i)),i}},Ou=class{constructor(e){this.id=Y0++,this.code=e,this.usedTimes=0}};function K0(s,e,t,i,n,r,a){let o=new _a,l=new Fu,h=new Set,c=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures,p=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return h.add(v),v===0?"uv":`uv${v}`}return{getParameters:function(v,m,g,x,_){let M=x.fog,S=_.geometry,k=v.isMeshStandardMaterial?x.environment:null,D=(v.isMeshStandardMaterial?t:e).get(v.envMap||k),P=D&&D.mapping===Ya?D.image.height:null,L=f[v.type];v.precision!==null&&(p=n.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let B=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,R=B!==void 0?B.length:0,G,U,H,j,ee=0;if(S.morphAttributes.position!==void 0&&(ee=1),S.morphAttributes.normal!==void 0&&(ee=2),S.morphAttributes.color!==void 0&&(ee=3),L){let Kt=an[L];G=Kt.vertexShader,U=Kt.fragmentShader}else G=v.vertexShader,U=v.fragmentShader,l.update(v),H=l.getVertexShaderID(v),j=l.getFragmentShaderID(v);let Z=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Te=_.isInstancedMesh===!0,xe=_.isBatchedMesh===!0,Ce=!!v.map,se=!!v.matcap,ae=!!D,re=!!v.aoMap,Re=!!v.lightMap,Fe=!!v.bumpMap,T=!!v.normalMap,w=!!v.displacementMap,z=!!v.emissiveMap,N=!!v.metalnessMap,b=!!v.roughnessMap,C=v.anisotropy>0,O=v.clearcoat>0,I=v.dispersion>0,Y=v.iridescence>0,V=v.sheen>0,W=v.transmission>0,ie=C&&!!v.anisotropyMap,le=O&&!!v.clearcoatMap,ne=O&&!!v.clearcoatNormalMap,pe=O&&!!v.clearcoatRoughnessMap,Se=Y&&!!v.iridescenceMap,Ee=Y&&!!v.iridescenceThicknessMap,qe=V&&!!v.sheenColorMap,Qe=V&&!!v.sheenRoughnessMap,et=!!v.specularMap,ce=!!v.specularColorMap,Ie=!!v.specularIntensityMap,We=W&&!!v.transmissionMap,Yt=W&&!!v.thicknessMap,ye=!!v.gradientMap,it=!!v.alphaMap,Ye=v.alphaTest>0,Li=!!v.alphaHash,cn=!!v.extensions,F=Cn;v.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(F=s.toneMapping));let zt={shaderID:L,shaderType:v.type,shaderName:v.name,vertexShader:G,fragmentShader:U,defines:v.defines,customVertexShaderID:H,customFragmentShaderID:j,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:xe,batchingColor:xe&&_._colorsTexture!==null,instancing:Te,instancingColor:Te&&_.instanceColor!==null,instancingMorph:Te&&_.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?s.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:jt,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:se,envMap:ae,envMapMode:ae&&D.mapping,envMapCubeUVHeight:P,aoMap:re,lightMap:Re,bumpMap:Fe,normalMap:T,displacementMap:d&&w,emissiveMap:z,normalMapObjectSpace:T&&v.normalMapType===jp,normalMapTangentSpace:T&&v.normalMapType===Wp,metalnessMap:N,roughnessMap:b,anisotropy:C,anisotropyMap:ie,clearcoat:O,clearcoatMap:le,clearcoatNormalMap:ne,clearcoatRoughnessMap:pe,dispersion:I,iridescence:Y,iridescenceMap:Se,iridescenceThicknessMap:Ee,sheen:V,sheenColorMap:qe,sheenRoughnessMap:Qe,specularMap:et,specularColorMap:ce,specularIntensityMap:Ie,transmission:W,transmissionMap:We,thicknessMap:Yt,gradientMap:ye,opaque:v.transparent===!1&&v.blending===Xa&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:Ye,alphaHash:Li,combine:v.combine,mapUv:Ce&&y(v.map.channel),aoMapUv:re&&y(v.aoMap.channel),lightMapUv:Re&&y(v.lightMap.channel),bumpMapUv:Fe&&y(v.bumpMap.channel),normalMapUv:T&&y(v.normalMap.channel),displacementMapUv:w&&y(v.displacementMap.channel),emissiveMapUv:z&&y(v.emissiveMap.channel),metalnessMapUv:N&&y(v.metalnessMap.channel),roughnessMapUv:b&&y(v.roughnessMap.channel),anisotropyMapUv:ie&&y(v.anisotropyMap.channel),clearcoatMapUv:le&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:ne&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&y(v.sheenRoughnessMap.channel),specularMapUv:et&&y(v.specularMap.channel),specularColorMapUv:ce&&y(v.specularColorMap.channel),specularIntensityMapUv:Ie&&y(v.specularIntensityMap.channel),transmissionMapUv:We&&y(v.transmissionMap.channel),thicknessMapUv:Yt&&y(v.thicknessMap.channel),alphaMapUv:it&&y(v.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(T||C),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(Ce||it),fog:!!M,useFog:v.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:_.isSkinnedMesh===!0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:ee,numDirLights:m.directional.length,numPointLights:m.point.length,numSpotLights:m.spot.length,numSpotLightMaps:m.spotLightMap.length,numRectAreaLights:m.rectArea.length,numHemiLights:m.hemi.length,numDirLightShadows:m.directionalShadowMap.length,numPointLightShadows:m.pointShadowMap.length,numSpotLightShadows:m.spotShadowMap.length,numSpotLightShadowsWithMaps:m.numSpotLightShadowsWithMaps,numLightProbes:m.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:F,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&Ze.getTransfer(v.map.colorSpace)===rt,decodeVideoTextureEmissive:z&&v.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(v.emissiveMap.colorSpace)===rt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nt,flipSided:v.side===Nt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:cn&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(cn&&v.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return zt.vertexUv1s=h.has(1),zt.vertexUv2s=h.has(2),zt.vertexUv3s=h.has(3),h.clear(),zt},getProgramCacheKey:function(v){let m=[];if(v.shaderID?m.push(v.shaderID):(m.push(v.customVertexShaderID),m.push(v.customFragmentShaderID)),v.defines!==void 0)for(let g in v.defines)m.push(g),m.push(v.defines[g]);return v.isRawShaderMaterial===!1&&((function(g,x){g.push(x.precision),g.push(x.outputColorSpace),g.push(x.envMapMode),g.push(x.envMapCubeUVHeight),g.push(x.mapUv),g.push(x.alphaMapUv),g.push(x.lightMapUv),g.push(x.aoMapUv),g.push(x.bumpMapUv),g.push(x.normalMapUv),g.push(x.displacementMapUv),g.push(x.emissiveMapUv),g.push(x.metalnessMapUv),g.push(x.roughnessMapUv),g.push(x.anisotropyMapUv),g.push(x.clearcoatMapUv),g.push(x.clearcoatNormalMapUv),g.push(x.clearcoatRoughnessMapUv),g.push(x.iridescenceMapUv),g.push(x.iridescenceThicknessMapUv),g.push(x.sheenColorMapUv),g.push(x.sheenRoughnessMapUv),g.push(x.specularMapUv),g.push(x.specularColorMapUv),g.push(x.specularIntensityMapUv),g.push(x.transmissionMapUv),g.push(x.thicknessMapUv),g.push(x.combine),g.push(x.fogExp2),g.push(x.sizeAttenuation),g.push(x.morphTargetsCount),g.push(x.morphAttributeCount),g.push(x.numDirLights),g.push(x.numPointLights),g.push(x.numSpotLights),g.push(x.numSpotLightMaps),g.push(x.numHemiLights),g.push(x.numRectAreaLights),g.push(x.numDirLightShadows),g.push(x.numPointLightShadows),g.push(x.numSpotLightShadows),g.push(x.numSpotLightShadowsWithMaps),g.push(x.numLightProbes),g.push(x.shadowMapType),g.push(x.toneMapping),g.push(x.numClippingPlanes),g.push(x.numClipIntersection),g.push(x.depthPacking)})(m,v),(function(g,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),g.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),g.push(o.mask)})(m,v),m.push(s.outputColorSpace)),m.push(v.customProgramCacheKey),m.join()},getUniforms:function(v){let m=f[v.type],g;if(m){let x=an[m];g=ih.clone(x.uniforms)}else g=v.uniforms;return g},acquireProgram:function(v,m){let g;for(let x=0,_=c.length;x<_;x++){let M=c[x];if(M.cacheKey===m){g=M,++g.usedTimes;break}}return g===void 0&&(g=new q0(s,m,v,r),c.push(g)),g},releaseProgram:function(v){if(--v.usedTimes===0){let m=c.indexOf(v);c[m]=c[c.length-1],c.pop(),v.destroy()}},releaseShaderCache:function(v){l.remove(v)},programs:c,dispose:function(){l.dispose()}}}function J0(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,i){s.get(e)[t]=i},dispose:function(){s=new WeakMap}}}function Z0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Cm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Rm(){let s=[],e=0,t=[],i=[],n=[];function r(a,o,l,h,c,u){let d=s[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:h,renderOrder:a.renderOrder,z:c,group:u},s[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=h,d.renderOrder=a.renderOrder,d.z=c,d.group=u),e++,d}return{opaque:t,transmissive:i,transparent:n,init:function(){e=0,t.length=0,i.length=0,n.length=0},push:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.push(d):l.transparent===!0?n.push(d):t.push(d)},unshift:function(a,o,l,h,c,u){let d=r(a,o,l,h,c,u);l.transmission>0?i.unshift(d):l.transparent===!0?n.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=s.length;a<o;a++){let l=s[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||Z0),i.length>1&&i.sort(o||Cm),n.length>1&&n.sort(o||Cm)}}}function $0(){let s=new WeakMap;return{get:function(e,t){let i=s.get(e),n;return i===void 0?(n=new Rm,s.set(e,[n])):t>=i.length?(n=new Rm,i.push(n)):n=i[t],n},dispose:function(){s=new WeakMap}}}function Q0(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new he};break;case"SpotLight":t={position:new A,direction:new A,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new he,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new he,groundColor:new he};break;case"RectAreaLight":t={color:new he,position:new A,halfWidth:new A,halfHeight:new A}}return s[e.id]=t,t}}}var e1=0;function t1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function i1(s){let e=new Q0,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let h;switch(l.type){case"DirectionalLight":case"SpotLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q};break;case"PointLight":h={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Q,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=h,h}}})(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)i.probe.push(new A);let n=new A,r=new be,a=new be;return{setup:function(o){let l=0,h=0,c=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let u=0,d=0,p=0,f=0,y=0,v=0,m=0,g=0,x=0,_=0,M=0;o.sort(t1);for(let k=0,D=o.length;k<D;k++){let P=o[k],L=P.color,B=P.intensity,R=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=L.r*B,h+=L.g*B,c+=L.b*B;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],B);M++}else if(P.isDirectionalLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[u]=j,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=P.shadow.matrix,v++}i.directional[u]=U,u++}else if(P.isSpotLight){let U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(L).multiplyScalar(B),U.distance=R,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[p]=U;let H=P.shadow;if(P.map&&(i.spotLightMap[x]=P.map,x++,H.updateMatrices(P),P.castShadow&&_++),i.spotLightMatrix[p]=H.matrix,P.castShadow){let j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=G,g++}p++}else if(P.isRectAreaLight){let U=e.get(P);U.color.copy(L).multiplyScalar(B),U.halfWidth.set(.5*P.width,0,0),U.halfHeight.set(0,.5*P.height,0),i.rectArea[f]=U,f++}else if(P.isPointLight){let U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){let H=P.shadow,j=t.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[d]=j,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=P.shadow.matrix,m++}i.point[d]=U,d++}else if(P.isHemisphereLight){let U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(B),U.groundColor.copy(P.groundColor).multiplyScalar(B),i.hemi[y]=U,y++}}f>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=h,i.ambient[2]=c;let S=i.hash;S.directionalLength===u&&S.pointLength===d&&S.spotLength===p&&S.rectAreaLength===f&&S.hemiLength===y&&S.numDirectionalShadows===v&&S.numPointShadows===m&&S.numSpotShadows===g&&S.numSpotMaps===x&&S.numLightProbes===M||(i.directional.length=u,i.spot.length=p,i.rectArea.length=f,i.point.length=d,i.hemi.length=y,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=m,i.pointShadowMap.length=m,i.spotShadow.length=g,i.spotShadowMap.length=g,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=m,i.spotLightMatrix.length=g+x-_,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=M,S.directionalLength=u,S.pointLength=d,S.spotLength=p,S.rectAreaLength=f,S.hemiLength=y,S.numDirectionalShadows=v,S.numPointShadows=m,S.numSpotShadows=g,S.numSpotMaps=x,S.numLightProbes=M,i.version=e1++)},setupView:function(o,l){let h=0,c=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let y=0,v=o.length;y<v;y++){let m=o[y];if(m.isDirectionalLight){let g=i.directional[h];g.direction.setFromMatrixPosition(m.matrixWorld),n.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(f),h++}else if(m.isSpotLight){let g=i.spot[u];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(m.matrixWorld),n.setFromMatrixPosition(m.target.matrixWorld),g.direction.sub(n),g.direction.transformDirection(f),u++}else if(m.isRectAreaLight){let g=i.rectArea[d];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(f),a.identity(),r.copy(m.matrixWorld),r.premultiply(f),a.extractRotation(r),g.halfWidth.set(.5*m.width,0,0),g.halfHeight.set(0,.5*m.height,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),d++}else if(m.isPointLight){let g=i.point[c];g.position.setFromMatrixPosition(m.matrixWorld),g.position.applyMatrix4(f),c++}else if(m.isHemisphereLight){let g=i.hemi[p];g.direction.setFromMatrixPosition(m.matrixWorld),g.direction.transformDirection(f),p++}}},state:i}}function Im(s){let e=new i1(s),t=[],i=[],n={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){n.camera=r,t.length=0,i.length=0},state:n,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){i.push(r)}}}function n1(s){let e=new WeakMap;return{get:function(t,i=0){let n=e.get(t),r;return n===void 0?(r=new Im(s),e.set(t,[r])):i>=n.length?(r=new Im(s),n.push(r)):r=n[i],r},dispose:function(){e=new WeakMap}}}function s1(s,e,t){let i=new jn,n=new Q,r=new Q,a=new je,o=new El({depthPacking:Vp}),l=new Cl,h={},c=t.maxTextureSize,u={[Yn]:Nt,[Nt]:Yn,[nt]:nt},d=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Q},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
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
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Ve;f.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ae(f,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let m=this.type;function g(S,k){let D=e.update(y);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new oi(n.x,n.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(k,null,D,d,y,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(k,null,D,p,y,null)}function x(S,k,D,P){let L=null,B=D.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)L=B;else if(L=D.isPointLight===!0?l:o,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){let R=L.uuid,G=k.uuid,U=h[R];U===void 0&&(U={},h[R]=U);let H=U[G];H===void 0&&(H=L.clone(),U[G]=H,k.addEventListener("dispose",M)),L=H}return L.visible=k.visible,L.wireframe=k.wireframe,L.side=P===nn?k.shadowSide!==null?k.shadowSide:k.side:k.shadowSide!==null?k.shadowSide:u[k.side],L.alphaMap=k.alphaMap,L.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,L.map=k.map,L.clipShadows=k.clipShadows,L.clippingPlanes=k.clippingPlanes,L.clipIntersection=k.clipIntersection,L.displacementMap=k.displacementMap,L.displacementScale=k.displacementScale,L.displacementBias=k.displacementBias,L.wireframeLinewidth=k.wireframeLinewidth,L.linewidth=k.linewidth,D.isPointLight===!0&&L.isMeshDistanceMaterial===!0&&(s.properties.get(L).light=D),L}function _(S,k,D,P,L){if(S.visible===!1)return;if(S.layers.test(k.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===nn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,S.matrixWorld);let R=e.update(S),G=S.material;if(Array.isArray(G)){let U=R.groups;for(let H=0,j=U.length;H<j;H++){let ee=U[H],Z=G[ee.materialIndex];if(Z&&Z.visible){let me=x(S,Z,P,L);S.onBeforeShadow(s,S,k,D,R,me,ee),s.renderBufferDirect(D,null,R,me,S,ee),S.onAfterShadow(s,S,k,D,R,me,ee)}}}else if(G.visible){let U=x(S,G,P,L);S.onBeforeShadow(s,S,k,D,R,U,null),s.renderBufferDirect(D,null,R,U,S,null),S.onAfterShadow(s,S,k,D,R,U,null)}}let B=S.children;for(let R=0,G=B.length;R<G;R++)_(B[R],k,D,P,L)}function M(S){S.target.removeEventListener("dispose",M);for(let k in h){let D=h[k],P=S.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}this.render=function(S,k,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;let P=s.getRenderTarget(),L=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),R=s.state;R.setBlending(Kn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let G=m!==nn&&this.type===nn,U=m===nn&&this.type!==nn;for(let H=0,j=S.length;H<j;H++){let ee=S[H],Z=ee.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;n.copy(Z.mapSize);let me=Z.getFrameExtents();if(n.multiply(me),r.copy(Z.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/me.x),n.x=r.x*me.x,Z.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/me.y),n.y=r.y*me.y,Z.mapSize.y=r.y)),Z.map===null||G===!0||U===!0){let xe=this.type!==nn?{minFilter:pi,magFilter:pi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new oi(n.x,n.y,xe),Z.map.texture.name=ee.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();let Te=Z.getViewportCount();for(let xe=0;xe<Te;xe++){let Ce=Z.getViewport(xe);a.set(r.x*Ce.x,r.y*Ce.y,r.x*Ce.z,r.y*Ce.w),R.viewport(a),Z.updateMatrices(ee,xe),i=Z.getFrustum(),_(k,D,Z.camera,ee,this.type)}Z.isPointLightShadow!==!0&&this.type===nn&&g(Z,D),Z.needsUpdate=!1}m=this.type,v.needsUpdate=!1,s.setRenderTarget(P,L,B)}}var r1={[Fl]:Ol,[Bl]:Hl,[zl]:Vl,[qa]:Gl,[Ol]:Fl,[Hl]:Bl,[Vl]:zl,[Gl]:qa};function a1(s,e){let t=new function(){let b=!1,C=new je,O=null,I=new je(0,0,0,0);return{setMask:function(Y){O===Y||b||(s.colorMask(Y,Y,Y,Y),O=Y)},setLocked:function(Y){b=Y},setClear:function(Y,V,W,ie,le){le===!0&&(Y*=ie,V*=ie,W*=ie),C.set(Y,V,W,ie),I.equals(C)===!1&&(s.clearColor(Y,V,W,ie),I.copy(C))},reset:function(){b=!1,O=null,I.set(-1,0,0,0)}}},i=new function(){let b=!1,C=!1,O=null,I=null,Y=null;return{setReversed:function(V){if(C!==V){let W=e.get("EXT_clip_control");V?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),C=V;let ie=Y;Y=null,this.setClear(ie)}},getReversed:function(){return C},setTest:function(V){V?ae(s.DEPTH_TEST):re(s.DEPTH_TEST)},setMask:function(V){O===V||b||(s.depthMask(V),O=V)},setFunc:function(V){if(C&&(V=r1[V]),I!==V){switch(V){case Fl:s.depthFunc(s.NEVER);break;case Ol:s.depthFunc(s.ALWAYS);break;case Bl:s.depthFunc(s.LESS);break;case qa:s.depthFunc(s.LEQUAL);break;case zl:s.depthFunc(s.EQUAL);break;case Gl:s.depthFunc(s.GEQUAL);break;case Hl:s.depthFunc(s.GREATER);break;case Vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}I=V}},setLocked:function(V){b=V},setClear:function(V){Y!==V&&(C&&(V=1-V),s.clearDepth(V),Y=V)},reset:function(){b=!1,O=null,I=null,Y=null,C=!1}}},n=new function(){let b=!1,C=null,O=null,I=null,Y=null,V=null,W=null,ie=null,le=null;return{setTest:function(ne){b||(ne?ae(s.STENCIL_TEST):re(s.STENCIL_TEST))},setMask:function(ne){C===ne||b||(s.stencilMask(ne),C=ne)},setFunc:function(ne,pe,Se){O===ne&&I===pe&&Y===Se||(s.stencilFunc(ne,pe,Se),O=ne,I=pe,Y=Se)},setOp:function(ne,pe,Se){V===ne&&W===pe&&ie===Se||(s.stencilOp(ne,pe,Se),V=ne,W=pe,ie=Se)},setLocked:function(ne){b=ne},setClear:function(ne){le!==ne&&(s.clearStencil(ne),le=ne)},reset:function(){b=!1,C=null,O=null,I=null,Y=null,V=null,W=null,ie=null,le=null}}},r=new WeakMap,a=new WeakMap,o={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,f=null,y=null,v=null,m=null,g=null,x=null,_=new he(0,0,0),M=0,S=!1,k=null,D=null,P=null,L=null,B=null,R=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(H)[1]),G=U>=1):H.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),G=U>=2);let j=null,ee={},Z=s.getParameter(s.SCISSOR_BOX),me=s.getParameter(s.VIEWPORT),Te=new je().fromArray(Z),xe=new je().fromArray(me);function Ce(b,C,O,I){let Y=new Uint8Array(4),V=s.createTexture();s.bindTexture(b,V),s.texParameteri(b,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(b,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let W=0;W<O;W++)b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?s.texImage3D(C,0,s.RGBA,1,1,I,0,s.RGBA,s.UNSIGNED_BYTE,Y):s.texImage2D(C+W,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Y);return V}let se={};function ae(b){o[b]!==!0&&(s.enable(b),o[b]=!0)}function re(b){o[b]!==!1&&(s.disable(b),o[b]=!1)}se[s.TEXTURE_2D]=Ce(s.TEXTURE_2D,s.TEXTURE_2D,1),se[s.TEXTURE_CUBE_MAP]=Ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[s.TEXTURE_2D_ARRAY]=Ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),se[s.TEXTURE_3D]=Ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),i.setClear(1),n.setClear(0),ae(s.DEPTH_TEST),i.setFunc(qa),w(!1),z(kc),ae(s.CULL_FACE),T(Kn);let Re={[_r]:s.FUNC_ADD,[up]:s.FUNC_SUBTRACT,[dp]:s.FUNC_REVERSE_SUBTRACT};Re[pp]=s.MIN,Re[mp]=s.MAX;let Fe={[fp]:s.ZERO,[gp]:s.ONE,[vp]:s.SRC_COLOR,[xp]:s.SRC_ALPHA,[Tp]:s.SRC_ALPHA_SATURATE,[Sp]:s.DST_COLOR,[bp]:s.DST_ALPHA,[yp]:s.ONE_MINUS_SRC_COLOR,[_p]:s.ONE_MINUS_SRC_ALPHA,[wp]:s.ONE_MINUS_DST_COLOR,[Mp]:s.ONE_MINUS_DST_ALPHA,[Ap]:s.CONSTANT_COLOR,[Ep]:s.ONE_MINUS_CONSTANT_COLOR,[Cp]:s.CONSTANT_ALPHA,[Rp]:s.ONE_MINUS_CONSTANT_ALPHA};function T(b,C,O,I,Y,V,W,ie,le,ne){if(b!==Kn){if(d===!1&&(ae(s.BLEND),d=!0),b===cp)Y=Y||C,V=V||O,W=W||I,C===f&&Y===m||(s.blendEquationSeparate(Re[C],Re[Y]),f=C,m=Y),O===y&&I===v&&V===g&&W===x||(s.blendFuncSeparate(Fe[O],Fe[I],Fe[V],Fe[W]),y=O,v=I,g=V,x=W),ie.equals(_)!==!1&&le===M||(s.blendColor(ie.r,ie.g,ie.b,le),_.copy(ie),M=le),p=b,S=!1;else if(b!==p||ne!==S){if(f===_r&&m===_r||(s.blendEquation(s.FUNC_ADD),f=_r,m=_r),ne)switch(b){case Xa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFunc(s.ONE,s.ONE);break;case Nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Uc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}else switch(b){case Xa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Nc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",b)}y=null,v=null,g=null,x=null,_.set(0,0,0),M=0,p=b,S=ne}}else d===!0&&(re(s.BLEND),d=!1)}function w(b){k!==b&&(b?s.frontFace(s.CW):s.frontFace(s.CCW),k=b)}function z(b){b!==lp?(ae(s.CULL_FACE),b!==D&&(b===kc?s.cullFace(s.BACK):b===hp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):re(s.CULL_FACE),D=b}function N(b,C,O){b?(ae(s.POLYGON_OFFSET_FILL),L===C&&B===O||(s.polygonOffset(C,O),L=C,B=O)):re(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:i,stencil:n},enable:ae,disable:re,bindFramebuffer:function(b,C){return l[b]!==C&&(s.bindFramebuffer(b,C),l[b]=C,b===s.DRAW_FRAMEBUFFER&&(l[s.FRAMEBUFFER]=C),b===s.FRAMEBUFFER&&(l[s.DRAW_FRAMEBUFFER]=C),!0)},drawBuffers:function(b,C){let O=c,I=!1;if(b){O=h.get(C),O===void 0&&(O=[],h.set(C,O));let Y=b.textures;if(O.length!==Y.length||O[0]!==s.COLOR_ATTACHMENT0){for(let V=0,W=Y.length;V<W;V++)O[V]=s.COLOR_ATTACHMENT0+V;O.length=Y.length,I=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,I=!0);I&&s.drawBuffers(O)},useProgram:function(b){return u!==b&&(s.useProgram(b),u=b,!0)},setBlending:T,setMaterial:function(b,C){b.side===nt?re(s.CULL_FACE):ae(s.CULL_FACE);let O=b.side===Nt;C&&(O=!O),w(O),b.blending===Xa&&b.transparent===!1?T(Kn):T(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),i.setFunc(b.depthFunc),i.setTest(b.depthTest),i.setMask(b.depthWrite),t.setMask(b.colorWrite);let I=b.stencilWrite;n.setTest(I),I&&(n.setMask(b.stencilWriteMask),n.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),n.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),N(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):re(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:z,setLineWidth:function(b){b!==P&&(G&&s.lineWidth(b),P=b)},setPolygonOffset:N,setScissorTest:function(b){b?ae(s.SCISSOR_TEST):re(s.SCISSOR_TEST)},activeTexture:function(b){b===void 0&&(b=s.TEXTURE0+R-1),j!==b&&(s.activeTexture(b),j=b)},bindTexture:function(b,C,O){O===void 0&&(O=j===null?s.TEXTURE0+R-1:j);let I=ee[O];I===void 0&&(I={type:void 0,texture:void 0},ee[O]=I),I.type===b&&I.texture===C||(j!==O&&(s.activeTexture(O),j=O),s.bindTexture(b,C||se[b]),I.type=b,I.texture=C)},unbindTexture:function(){let b=ee[j];b!==void 0&&b.type!==void 0&&(s.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},updateUBOMapping:function(b,C){let O=a.get(C);O===void 0&&(O=new WeakMap,a.set(C,O));let I=O.get(b);I===void 0&&(I=s.getUniformBlockIndex(C,b.name),O.set(b,I))},uniformBlockBinding:function(b,C){let O=a.get(C).get(b);r.get(C)!==O&&(s.uniformBlockBinding(C,O,b.__bindingPointIndex),r.set(C,O))},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(b){console.error("THREE.WebGLState:",b)}},scissor:function(b){Te.equals(b)===!1&&(s.scissor(b.x,b.y,b.z,b.w),Te.copy(b))},viewport:function(b){xe.equals(b)===!1&&(s.viewport(b.x,b.y,b.z,b.w),xe.copy(b))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),i.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),o={},j=null,ee={},l={},h=new WeakMap,c=[],u=null,d=!1,p=null,f=null,y=null,v=null,m=null,g=null,x=null,_=new he(0,0,0),M=0,S=!1,k=null,D=null,P=null,L=null,B=null,Te.set(0,0,s.canvas.width,s.canvas.height),xe.set(0,0,s.canvas.width,s.canvas.height),t.reset(),i.reset(),n.reset()}}}function o1(s,e,t,i,n,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),h=new Q,c=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(T,w){return p?new OffscreenCanvas(T,w):hr("canvas")}function y(T,w,z){let N=1,b=Fe(T);if((b.width>z||b.height>z)&&(N=z/Math.max(b.width,b.height)),N<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let C=Math.floor(N*b.width),O=Math.floor(N*b.height);u===void 0&&(u=f(C,O));let I=w?f(C,O):u;return I.width=C,I.height=O,I.getContext("2d").drawImage(T,0,0,C,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+C+"x"+O+")."),I}return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),T}return T}function v(T){return T.generateMipmaps}function m(T){s.generateMipmap(T)}function g(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(T,w,z,N,b=!1){if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let C=w;if(w===s.RED&&(z===s.FLOAT&&(C=s.R32F),z===s.HALF_FLOAT&&(C=s.R16F),z===s.UNSIGNED_BYTE&&(C=s.R8)),w===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.R8UI),z===s.UNSIGNED_SHORT&&(C=s.R16UI),z===s.UNSIGNED_INT&&(C=s.R32UI),z===s.BYTE&&(C=s.R8I),z===s.SHORT&&(C=s.R16I),z===s.INT&&(C=s.R32I)),w===s.RG&&(z===s.FLOAT&&(C=s.RG32F),z===s.HALF_FLOAT&&(C=s.RG16F),z===s.UNSIGNED_BYTE&&(C=s.RG8)),w===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RG8UI),z===s.UNSIGNED_SHORT&&(C=s.RG16UI),z===s.UNSIGNED_INT&&(C=s.RG32UI),z===s.BYTE&&(C=s.RG8I),z===s.SHORT&&(C=s.RG16I),z===s.INT&&(C=s.RG32I)),w===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RGB8UI),z===s.UNSIGNED_SHORT&&(C=s.RGB16UI),z===s.UNSIGNED_INT&&(C=s.RGB32UI),z===s.BYTE&&(C=s.RGB8I),z===s.SHORT&&(C=s.RGB16I),z===s.INT&&(C=s.RGB32I)),w===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&(C=s.RGBA8UI),z===s.UNSIGNED_SHORT&&(C=s.RGBA16UI),z===s.UNSIGNED_INT&&(C=s.RGBA32UI),z===s.BYTE&&(C=s.RGBA8I),z===s.SHORT&&(C=s.RGBA16I),z===s.INT&&(C=s.RGBA32I)),w===s.RGB&&(z===s.UNSIGNED_INT_5_9_9_9_REV&&(C=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&(C=s.R11F_G11F_B10F)),w===s.RGBA){let O=b?va:Ze.getTransfer(N);z===s.FLOAT&&(C=s.RGBA32F),z===s.HALF_FLOAT&&(C=s.RGBA16F),z===s.UNSIGNED_BYTE&&(C=O===rt?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT_4_4_4_4&&(C=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&(C=s.RGB5_A1)}return C!==s.R16F&&C!==s.R32F&&C!==s.RG16F&&C!==s.RG32F&&C!==s.RGBA16F&&C!==s.RGBA32F||e.get("EXT_color_buffer_float"),C}function _(T,w){let z;return T?w===null||w===Rn||w===Tr?z=s.DEPTH24_STENCIL8:w===Ti?z=s.DEPTH32F_STENCIL8:w===wr&&(z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Rn||w===Tr?z=s.DEPTH_COMPONENT24:w===Ti?z=s.DEPTH_COMPONENT32F:w===wr&&(z=s.DEPTH_COMPONENT16),z}function M(T,w){return v(T)===!0||T.isFramebufferTexture&&T.minFilter!==pi&&T.minFilter!==ai?Math.log2(Math.max(w.width,w.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?w.mipmaps.length:1}function S(T){let w=T.target;w.removeEventListener("dispose",S),(function(z){let N=i.get(z);if(N.__webglInit===void 0)return;let b=z.source,C=d.get(b);if(C){let O=C[N.__cacheKey];O.usedTimes--,O.usedTimes===0&&D(z),Object.keys(C).length===0&&d.delete(b)}i.remove(z)})(w),w.isVideoTexture&&c.delete(w)}function k(T){let w=T.target;w.removeEventListener("dispose",k),(function(z){let N=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let C=0;C<6;C++){if(Array.isArray(N.__webglFramebuffer[C]))for(let O=0;O<N.__webglFramebuffer[C].length;O++)s.deleteFramebuffer(N.__webglFramebuffer[C][O]);else s.deleteFramebuffer(N.__webglFramebuffer[C]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[C])}else{if(Array.isArray(N.__webglFramebuffer))for(let C=0;C<N.__webglFramebuffer.length;C++)s.deleteFramebuffer(N.__webglFramebuffer[C]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let C=0;C<N.__webglColorRenderbuffer.length;C++)N.__webglColorRenderbuffer[C]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[C]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let b=z.textures;for(let C=0,O=b.length;C<O;C++){let I=i.get(b[C]);I.__webglTexture&&(s.deleteTexture(I.__webglTexture),a.memory.textures--),i.remove(b[C])}i.remove(z)})(w)}function D(T){let w=i.get(T);s.deleteTexture(w.__webglTexture);let z=T.source;delete d.get(z)[w.__cacheKey],a.memory.textures--}let P=0;function L(T,w){let z=i.get(T);if(T.isVideoTexture&&(function(N){let b=a.render.frame;c.get(N)!==b&&(c.set(N,b),N.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){let N=T.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(N.complete!==!1)return void ee(z,T,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+w)}let B={[Mi]:s.REPEAT,[Hn]:s.CLAMP_TO_EDGE,[Vn]:s.MIRRORED_REPEAT},R={[pi]:s.NEAREST,[Xl]:s.NEAREST_MIPMAP_NEAREST,[Ps]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[Sr]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},G={[Xp]:s.NEVER,[$p]:s.ALWAYS,[qp]:s.LESS,[xu]:s.LEQUAL,[Yp]:s.EQUAL,[Zp]:s.GEQUAL,[Kp]:s.GREATER,[Jp]:s.NOTEQUAL};function U(T,w){if(w.type!==Ti||e.has("OES_texture_float_linear")!==!1||w.magFilter!==ai&&w.magFilter!==Sr&&w.magFilter!==Ps&&w.magFilter!==sn&&w.minFilter!==ai&&w.minFilter!==Sr&&w.minFilter!==Ps&&w.minFilter!==sn||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,B[w.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,B[w.wrapT]),T!==s.TEXTURE_3D&&T!==s.TEXTURE_2D_ARRAY||s.texParameteri(T,s.TEXTURE_WRAP_R,B[w.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,R[w.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,R[w.minFilter]),w.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===pi||w.minFilter!==Ps&&w.minFilter!==sn||w.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,n.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function H(T,w){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,w.addEventListener("dispose",S));let N=w.source,b=d.get(N);b===void 0&&(b={},d.set(N,b));let C=(function(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()})(w);if(C!==T.__cacheKey){b[C]===void 0&&(b[C]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),b[C].usedTimes++;let O=b[T.__cacheKey];O!==void 0&&(b[T.__cacheKey].usedTimes--,O.usedTimes===0&&D(w)),T.__cacheKey=C,T.__webglTexture=b[C].texture}return z}function j(T,w,z){return Math.floor(Math.floor(T/z)/w)}function ee(T,w,z){let N=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(N=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(N=s.TEXTURE_3D);let b=H(T,w),C=w.source;t.bindTexture(N,T.__webglTexture,s.TEXTURE0+z);let O=i.get(C);if(C.version!==O.__version||b===!0){t.activeTexture(s.TEXTURE0+z);let I=Ze.getPrimaries(Ze.workingColorSpace),Y=w.colorSpace===Ls?null:Ze.getPrimaries(w.colorSpace),V=w.colorSpace===Ls||I===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);let W=y(w.image,!1,n.maxTextureSize);W=Re(w,W);let ie=r.convert(w.format,w.colorSpace),le=r.convert(w.type),ne,pe=x(w.internalFormat,ie,le,w.colorSpace,w.isVideoTexture);U(N,w);let Se=w.mipmaps,Ee=w.isVideoTexture!==!0,qe=O.__version===void 0||b===!0,Qe=C.dataReady,et=M(w,W);if(w.isDepthTexture)pe=_(w.format===Ja,w.type),qe&&(Ee?t.texStorage2D(s.TEXTURE_2D,1,pe,W.width,W.height):t.texImage2D(s.TEXTURE_2D,0,pe,W.width,W.height,0,ie,le,null));else if(w.isDataTexture)if(Se.length>0){Ee&&qe&&t.texStorage2D(s.TEXTURE_2D,et,pe,Se[0].width,Se[0].height);for(let ce=0,Ie=Se.length;ce<Ie;ce++)ne=Se[ce],Ee?Qe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(s.TEXTURE_2D,ce,pe,ne.width,ne.height,0,ie,le,ne.data);w.generateMipmaps=!1}else Ee?(qe&&t.texStorage2D(s.TEXTURE_2D,et,pe,W.width,W.height),Qe&&(function(ce,Ie,We,Yt){let ye=ce.updateRanges;if(ye.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ie.width,Ie.height,We,Yt,Ie.data);else{ye.sort((F,zt)=>F.start-zt.start);let it=0;for(let F=1;F<ye.length;F++){let zt=ye[it],Kt=ye[F],Mt=zt.start+zt.count,ss=j(Kt.start,Ie.width,4),rs=j(zt.start,Ie.width,4);Kt.start<=Mt+1&&ss===rs&&j(Kt.start+Kt.count-1,Ie.width,4)===ss?zt.count=Math.max(zt.count,Kt.start+Kt.count-zt.start):(++it,ye[it]=Kt)}ye.length=it+1;let Ye=s.getParameter(s.UNPACK_ROW_LENGTH),Li=s.getParameter(s.UNPACK_SKIP_PIXELS),cn=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,Ie.width);for(let F=0,zt=ye.length;F<zt;F++){let Kt=ye[F],Mt=Math.floor(Kt.start/4),ss=Math.ceil(Kt.count/4),rs=Mt%Ie.width,ea=Math.floor(Mt/Ie.width),uo=ss;s.pixelStorei(s.UNPACK_SKIP_PIXELS,rs),s.pixelStorei(s.UNPACK_SKIP_ROWS,ea),t.texSubImage2D(s.TEXTURE_2D,0,rs,ea,uo,1,We,Yt,Ie.data)}ce.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,Ye),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Li),s.pixelStorei(s.UNPACK_SKIP_ROWS,cn)}})(w,W,ie,le)):t.texImage2D(s.TEXTURE_2D,0,pe,W.width,W.height,0,ie,le,W.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ee&&qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,pe,Se[0].width,Se[0].height,W.depth);for(let ce=0,Ie=Se.length;ce<Ie;ce++)if(ne=Se[ce],w.format!==Ai)if(ie!==null)if(Ee){if(Qe)if(w.layerUpdates.size>0){let We=Au(ne.width,ne.height,w.format,w.type);for(let Yt of w.layerUpdates){let ye=ne.data.subarray(Yt*We/ne.data.BYTES_PER_ELEMENT,(Yt+1)*We/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Yt,ne.width,ne.height,1,ie,ye)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,W.depth,ie,ne.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,pe,ne.width,ne.height,W.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Qe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,ne.width,ne.height,W.depth,ie,le,ne.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,pe,ne.width,ne.height,W.depth,0,ie,le,ne.data)}else{Ee&&qe&&t.texStorage2D(s.TEXTURE_2D,et,pe,Se[0].width,Se[0].height);for(let ce=0,Ie=Se.length;ce<Ie;ce++)ne=Se[ce],w.format!==Ai?ie!==null?Ee?Qe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,ne.width,ne.height,ie,ne.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Qe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ne.width,ne.height,ie,le,ne.data):t.texImage2D(s.TEXTURE_2D,ce,pe,ne.width,ne.height,0,ie,le,ne.data)}else if(w.isDataArrayTexture)if(Ee){if(qe&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,pe,W.width,W.height,W.depth),Qe)if(w.layerUpdates.size>0){let ce=Au(W.width,W.height,w.format,w.type);for(let Ie of w.layerUpdates){let We=W.data.subarray(Ie*ce/W.data.BYTES_PER_ELEMENT,(Ie+1)*ce/W.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ie,W.width,W.height,1,ie,le,We)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,W.width,W.height,W.depth,ie,le,W.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,pe,W.width,W.height,W.depth,0,ie,le,W.data);else if(w.isData3DTexture)Ee?(qe&&t.texStorage3D(s.TEXTURE_3D,et,pe,W.width,W.height,W.depth),Qe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,W.width,W.height,W.depth,ie,le,W.data)):t.texImage3D(s.TEXTURE_3D,0,pe,W.width,W.height,W.depth,0,ie,le,W.data);else if(w.isFramebufferTexture){if(qe)if(Ee)t.texStorage2D(s.TEXTURE_2D,et,pe,W.width,W.height);else{let ce=W.width,Ie=W.height;for(let We=0;We<et;We++)t.texImage2D(s.TEXTURE_2D,We,pe,ce,Ie,0,ie,le,null),ce>>=1,Ie>>=1}}else if(Se.length>0){if(Ee&&qe){let ce=Fe(Se[0]);t.texStorage2D(s.TEXTURE_2D,et,pe,ce.width,ce.height)}for(let ce=0,Ie=Se.length;ce<Ie;ce++)ne=Se[ce],Ee?Qe&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,ie,le,ne):t.texImage2D(s.TEXTURE_2D,ce,pe,ie,le,ne);w.generateMipmaps=!1}else if(Ee){if(qe){let ce=Fe(W);t.texStorage2D(s.TEXTURE_2D,et,pe,ce.width,ce.height)}Qe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ie,le,W)}else t.texImage2D(s.TEXTURE_2D,0,pe,ie,le,W);v(w)&&m(N),O.__version=C.version,w.onUpdate&&w.onUpdate(w)}T.__version=w.version}function Z(T,w,z,N,b,C){let O=r.convert(z.format,z.colorSpace),I=r.convert(z.type),Y=x(z.internalFormat,O,I,z.colorSpace),V=i.get(w),W=i.get(z);if(W.__renderTarget=w,!V.__hasExternalTextures){let ie=Math.max(1,w.width>>C),le=Math.max(1,w.height>>C);b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY?t.texImage3D(b,C,Y,ie,le,w.depth,0,O,I,null):t.texImage2D(b,C,Y,ie,le,0,O,I,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),re(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,N,b,W.__webglTexture,0,ae(w)):(b===s.TEXTURE_2D||b>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,N,b,W.__webglTexture,C),t.bindFramebuffer(s.FRAMEBUFFER,null)}function me(T,w,z){if(s.bindRenderbuffer(s.RENDERBUFFER,T),w.depthBuffer){let N=w.depthTexture,b=N&&N.isDepthTexture?N.type:null,C=_(w.stencilBuffer,b),O=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,I=ae(w);re(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,I,C,w.width,w.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,I,C,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,C,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,T)}else{let N=w.textures;for(let b=0;b<N.length;b++){let C=N[b],O=r.convert(C.format,C.colorSpace),I=r.convert(C.type),Y=x(C.internalFormat,O,I,C.colorSpace),V=ae(w);z&&re(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,V,Y,w.width,w.height):re(w)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,V,Y,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Y,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(T,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,T),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let z=i.get(w.depthTexture);z.__renderTarget=w,z.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);let N=z.__webglTexture,b=ae(w);if(w.depthTexture.format===Ka)re(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0,b):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,N,0);else{if(w.depthTexture.format!==Ja)throw new Error("Unknown depthTexture format");re(w)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0,b):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,N,0)}}function xe(T){let w=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==T.depthTexture){let N=T.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),N){let b=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,N.removeEventListener("dispose",b)};N.addEventListener("dispose",b),w.__depthDisposeCallback=b}w.__boundDepthTexture=N}if(T.depthTexture&&!w.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let N=T.texture.mipmaps;N&&N.length>0?Te(w.__webglFramebuffer[0],T):Te(w.__webglFramebuffer,T)}else if(z){w.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[N]),w.__webglDepthbuffer[N]===void 0)w.__webglDepthbuffer[N]=s.createRenderbuffer(),me(w.__webglDepthbuffer[N],T,!1);else{let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer[N];s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,b,s.RENDERBUFFER,C)}}else{let N=T.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),me(w.__webglDepthbuffer,T,!1);else{let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,C=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,C),s.framebufferRenderbuffer(s.FRAMEBUFFER,b,s.RENDERBUFFER,C)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}let Ce=[],se=[];function ae(T){return Math.min(n.maxSamples,T.samples)}function re(T){let w=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Re(T,w){let z=T.colorSpace,N=T.format,b=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==jt&&z!==Ls&&(Ze.getTransfer(z)===rt?N===Ai&&b===wi||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),w}function Fe(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=function(){let T=P;return T>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+n.maxTextures),P+=1,T},this.resetTextureUnits=function(){P=0},this.setTexture2D=L,this.setTexture2DArray=function(T,w){let z=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ee(z,T,w):t.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+w)},this.setTexture3D=function(T,w){let z=i.get(T);T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version?ee(z,T,w):t.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+w)},this.setTextureCube=function(T,w){let z=i.get(T);T.version>0&&z.__version!==T.version?(function(N,b,C){if(b.image.length!==6)return;let O=H(N,b),I=b.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+C);let Y=i.get(I);if(I.version!==Y.__version||O===!0){t.activeTexture(s.TEXTURE0+C);let V=Ze.getPrimaries(Ze.workingColorSpace),W=b.colorSpace===Ls?null:Ze.getPrimaries(b.colorSpace),ie=b.colorSpace===Ls||V===W?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let le=b.isCompressedTexture||b.image[0].isCompressedTexture,ne=b.image[0]&&b.image[0].isDataTexture,pe=[];for(let ye=0;ye<6;ye++)pe[ye]=le||ne?ne?b.image[ye].image:b.image[ye]:y(b.image[ye],!0,n.maxCubemapSize),pe[ye]=Re(b,pe[ye]);let Se=pe[0],Ee=r.convert(b.format,b.colorSpace),qe=r.convert(b.type),Qe=x(b.internalFormat,Ee,qe,b.colorSpace),et=b.isVideoTexture!==!0,ce=Y.__version===void 0||O===!0,Ie=I.dataReady,We,Yt=M(b,Se);if(U(s.TEXTURE_CUBE_MAP,b),le){et&&ce&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,Qe,Se.width,Se.height);for(let ye=0;ye<6;ye++){We=pe[ye].mipmaps;for(let it=0;it<We.length;it++){let Ye=We[it];b.format!==Ai?Ee!==null?et?Ie&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,Ye.width,Ye.height,Ee,Ye.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,Qe,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}}else{if(We=b.mipmaps,et&&ce){We.length>0&&Yt++;let ye=Fe(pe[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Yt,Qe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(ne){et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,pe[ye].width,pe[ye].height,Ee,qe,pe[ye].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Qe,pe[ye].width,pe[ye].height,0,Ee,qe,pe[ye].data);for(let it=0;it<We.length;it++){let Ye=We[it].image[ye].image;et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,Ye.width,Ye.height,Ee,qe,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,Qe,Ye.width,Ye.height,0,Ee,qe,Ye.data)}}else{et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Ee,qe,pe[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Qe,Ee,qe,pe[ye]);for(let it=0;it<We.length;it++){let Ye=We[it];et?Ie&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,0,0,Ee,qe,Ye.image[ye]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,it+1,Qe,Ee,qe,Ye.image[ye])}}}v(b)&&m(s.TEXTURE_CUBE_MAP),Y.__version=I.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version})(z,T,w):t.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+w)},this.rebindTextures=function(T,w,z){let N=i.get(T);w!==void 0&&Z(N.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&xe(T)},this.setupRenderTarget=function(T){let w=T.texture,z=i.get(T),N=i.get(w);T.addEventListener("dispose",k);let b=T.textures,C=T.isWebGLCubeRenderTarget===!0,O=b.length>1;if(O||(N.__webglTexture===void 0&&(N.__webglTexture=s.createTexture()),N.__version=w.version,a.memory.textures++),C){z.__webglFramebuffer=[];for(let I=0;I<6;I++)if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer[I]=[];for(let Y=0;Y<w.mipmaps.length;Y++)z.__webglFramebuffer[I][Y]=s.createFramebuffer()}else z.__webglFramebuffer[I]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){z.__webglFramebuffer=[];for(let I=0;I<w.mipmaps.length;I++)z.__webglFramebuffer[I]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(O)for(let I=0,Y=b.length;I<Y;I++){let V=i.get(b[I]);V.__webglTexture===void 0&&(V.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&re(T)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let I=0;I<b.length;I++){let Y=b[I];z.__webglColorRenderbuffer[I]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[I]);let V=r.convert(Y.format,Y.colorSpace),W=r.convert(Y.type),ie=x(Y.internalFormat,V,W,Y.colorSpace,T.isXRRenderTarget===!0),le=ae(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,le,ie,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+I,s.RENDERBUFFER,z.__webglColorRenderbuffer[I])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),me(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(C){t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture),U(s.TEXTURE_CUBE_MAP,w);for(let I=0;I<6;I++)if(w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Z(z.__webglFramebuffer[I][Y],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,Y);else Z(z.__webglFramebuffer[I],T,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);v(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(O){for(let I=0,Y=b.length;I<Y;I++){let V=b[I],W=i.get(V),ie=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ie=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,W.__webglTexture),U(ie,V),Z(z.__webglFramebuffer,T,V,s.COLOR_ATTACHMENT0+I,ie,0),v(V)&&m(ie)}t.unbindTexture()}else{let I=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(I,N.__webglTexture),U(I,w),w.mipmaps&&w.mipmaps.length>0)for(let Y=0;Y<w.mipmaps.length;Y++)Z(z.__webglFramebuffer[Y],T,w,s.COLOR_ATTACHMENT0,I,Y);else Z(z.__webglFramebuffer,T,w,s.COLOR_ATTACHMENT0,I,0);v(w)&&m(I),t.unbindTexture()}T.depthBuffer&&xe(T)},this.updateRenderTargetMipmap=function(T){let w=T.textures;for(let z=0,N=w.length;z<N;z++){let b=w[z];if(v(b)){let C=g(T),O=i.get(b).__webglTexture;t.bindTexture(C,O),m(C),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(re(T)===!1){let w=T.textures,z=T.width,N=T.height,b=s.COLOR_BUFFER_BIT,C=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=i.get(T),I=w.length>1;if(I)for(let V=0;V<w.length;V++)t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer);let Y=T.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let V=0;V<w.length;V++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(b|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(b|=s.STENCIL_BUFFER_BIT)),I){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[V]);let W=i.get(w[V]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,W,0)}s.blitFramebuffer(0,0,z,N,0,0,z,N,b,s.NEAREST),l===!0&&(Ce.length=0,se.length=0,Ce.push(s.COLOR_ATTACHMENT0+V),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ce.push(C),se.push(C),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,se)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),I)for(let V=0;V<w.length;V++){t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.RENDERBUFFER,O.__webglColorRenderbuffer[V]);let W=i.get(w[V]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+V,s.TEXTURE_2D,W,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let w=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=re}function l1(s,e){return{convert:function(t,i=Ls){let n,r=Ze.getTransfer(i);if(t===wi)return s.UNSIGNED_BYTE;if(t===Yl)return s.UNSIGNED_SHORT_4_4_4_4;if(t===Kl)return s.UNSIGNED_SHORT_5_5_5_1;if(t===zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Gc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(t===Oc)return s.BYTE;if(t===Bc)return s.SHORT;if(t===wr)return s.UNSIGNED_SHORT;if(t===ql)return s.INT;if(t===Rn)return s.UNSIGNED_INT;if(t===Ti)return s.FLOAT;if(t===rn)return s.HALF_FLOAT;if(t===zp)return s.ALPHA;if(t===Gp)return s.RGB;if(t===Ai)return s.RGBA;if(t===Ka)return s.DEPTH_COMPONENT;if(t===Ja)return s.DEPTH_STENCIL;if(t===Jl)return s.RED;if(t===Zl)return s.RED_INTEGER;if(t===Hp)return s.RG;if(t===Hc)return s.RG_INTEGER;if(t===Vc)return s.RGBA_INTEGER;if(t===$l||t===Ql||t===eh||t===th)if(r===rt){if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n===null)return null;if(t===$l)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Ql)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===eh)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===th)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(n=e.get("WEBGL_compressed_texture_s3tc"),n===null)return null;if(t===$l)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Ql)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===eh)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===th)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Wc||t===jc||t===Xc||t===qc){if(n=e.get("WEBGL_compressed_texture_pvrtc"),n===null)return null;if(t===Wc)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===jc)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Xc)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===qc)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Yc||t===Kc||t===Jc){if(n=e.get("WEBGL_compressed_texture_etc"),n===null)return null;if(t===Yc||t===Kc)return r===rt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(t===Jc)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}if(t===Zc||t===$c||t===Qc||t===eu||t===tu||t===iu||t===nu||t===su||t===ru||t===au||t===ou||t===lu||t===hu||t===cu){if(n=e.get("WEBGL_compressed_texture_astc"),n===null)return null;if(t===Zc)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===$c)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Qc)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===eu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===tu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===iu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===nu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===su)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ru)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===au)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ou)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===lu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===hu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===cu)return r===rt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===uu||t===du||t===pu){if(n=e.get("EXT_texture_compression_bptc"),n===null)return null;if(t===uu)return r===rt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===du)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===pu)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===mu||t===fu||t===gu||t===vu){if(n=e.get("EXT_texture_compression_rgtc"),n===null)return null;if(t===mu)return n.COMPRESSED_RED_RGTC1_EXT;if(t===fu)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===gu)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===vu)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Tr?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var Bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ia(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Et({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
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

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new kt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Mn{constructor(e,t){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,p=null,f=null,y=typeof XRWebGLBinding<"u",v=new Bu,m={},g=t.getContextAttributes(),x=null,_=null,M=[],S=[],k=new Q,D=null,P=new xt;P.viewport=new je;let L=new xt;L.viewport=new je;let B=[P,L],R=new Nl,G=null,U=null;function H(se){let ae=S.indexOf(se.inputSource);if(ae===-1)return;let re=M[ae];re!==void 0&&(re.update(se.inputSource,se.frame,h||a),re.dispatchEvent({type:se.type,data:se.inputSource}))}function j(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",j),n.removeEventListener("inputsourceschange",ee);for(let se=0;se<M.length;se++){let ae=S[se];ae!==null&&(S[se]=null,M[se].disconnect(ae))}G=null,U=null,v.reset();for(let se in m)delete m[se];e.setRenderTarget(x),p=null,d=null,u=null,n=null,_=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(k.width,k.height,!1),i.dispatchEvent({type:"sessionend"})}function ee(se){for(let ae=0;ae<se.removed.length;ae++){let re=se.removed[ae],Re=S.indexOf(re);Re>=0&&(S[Re]=null,M[Re].disconnect(re))}for(let ae=0;ae<se.added.length;ae++){let re=se.added[ae],Re=S.indexOf(re);if(Re===-1){for(let T=0;T<M.length;T++){if(T>=S.length){S.push(re),Re=T;break}if(S[T]===null){S[T]=re,Re=T;break}}if(Re===-1)break}let Fe=M[Re];Fe&&Fe.connect(re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(se){let ae=M[se];return ae===void 0&&(ae=new pr,M[se]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(se){let ae=M[se];return ae===void 0&&(ae=new pr,M[se]=ae),ae.getGripSpace()},this.getHand=function(se){let ae=M[se];return ae===void 0&&(ae=new pr,M[se]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function(se){r=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(se){o=se,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(se){h=se},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return f},this.getSession=function(){return n},this.setSession=async function(se){if(n=se,n!==null){if(x=e.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",j),n.addEventListener("inputsourceschange",ee),g.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(k),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,re=null,Re=null;g.depth&&(Re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=g.stencil?Ja:Ka,re=g.stencil?Tr:Rn);let Fe={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Fe),n.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new oi(d.textureWidth,d.textureHeight,{format:Ai,type:wi,depthTexture:new Ss(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,t,ae),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new oi(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),Ce.setContext(n),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let Z=new A,me=new A;function Te(se,ae){ae===null?se.matrixWorld.copy(se.matrix):se.matrixWorld.multiplyMatrices(ae.matrixWorld,se.matrix),se.matrixWorldInverse.copy(se.matrixWorld).invert()}this.updateCamera=function(se){if(n===null)return;let ae=se.near,re=se.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(re=v.depthFar)),R.near=L.near=P.near=ae,R.far=L.far=P.far=re,G===R.near&&U===R.far||(n.updateRenderState({depthNear:R.near,depthFar:R.far}),G=R.near,U=R.far),R.layers.mask=6|se.layers.mask,P.layers.mask=3&R.layers.mask,L.layers.mask=5&R.layers.mask;let Re=se.parent,Fe=R.cameras;Te(R,Re);for(let T=0;T<Fe.length;T++)Te(Fe[T],Re);Fe.length===2?(function(T,w,z){Z.setFromMatrixPosition(w.matrixWorld),me.setFromMatrixPosition(z.matrixWorld);let N=Z.distanceTo(me),b=w.projectionMatrix.elements,C=z.projectionMatrix.elements,O=b[14]/(b[10]-1),I=b[14]/(b[10]+1),Y=(b[9]+1)/b[5],V=(b[9]-1)/b[5],W=(b[8]-1)/b[0],ie=(C[8]+1)/C[0],le=O*W,ne=O*ie,pe=N/(-W+ie),Se=pe*-W;if(w.matrixWorld.decompose(T.position,T.quaternion,T.scale),T.translateX(Se),T.translateZ(pe),T.matrixWorld.compose(T.position,T.quaternion,T.scale),T.matrixWorldInverse.copy(T.matrixWorld).invert(),b[10]===-1)T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let Ee=O+pe,qe=I+pe,Qe=le-Se,et=ne+(N-Se),ce=Y*I/qe*Ee,Ie=V*I/qe*Ee;T.projectionMatrix.makePerspective(Qe,et,ce,Ie,Ee,qe),T.projectionMatrixInverse.copy(T.projectionMatrix).invert()}})(R,P,L):R.projectionMatrix.copy(P.projectionMatrix),(function(T,w,z){z===null?T.matrix.copy(w.matrixWorld):(T.matrix.copy(z.matrixWorld),T.matrix.invert(),T.matrix.multiply(w.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(w.projectionMatrix),T.projectionMatrixInverse.copy(w.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=2*fs*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)})(se,R,Re)},this.getCamera=function(){return R},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(se){l=se,d!==null&&(d.fixedFoveation=se),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=se)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(R)},this.getCameraTexture=function(se){return m[se]};let xe=null,Ce=new Pm;Ce.setAnimationLoop(function(se,ae){if(c=ae.getViewerPose(h||a),f=ae,c!==null){let re=c.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Re=!1;re.length!==R.cameras.length&&(R.cameras.length=0,Re=!0);for(let T=0;T<re.length;T++){let w=re[T],z=null;if(p!==null)z=p.getViewport(w);else{let b=u.getViewSubImage(d,w);z=b.viewport,T===0&&(e.setRenderTargetTextures(_,b.colorTexture,b.depthStencilTexture),e.setRenderTarget(_))}let N=B[T];N===void 0&&(N=new xt,N.layers.enable(T),N.viewport=new je,B[T]=N),N.matrix.fromArray(w.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(w.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(z.x,z.y,z.width,z.height),T===0&&(R.matrix.copy(N.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),Re===!0&&R.cameras.push(N)}let Fe=n.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let T=u.getDepthInformation(re[0]);T&&T.isValid&&T.texture&&v.init(T,n.renderState)}if(Fe&&Fe.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let T=0;T<re.length;T++){let w=re[T].camera;if(w){let z=m[w];z||(z=new Ia,m[w]=z);let N=u.getCameraImage(w);z.sourceTexture=N}}}}for(let re=0;re<M.length;re++){let Re=S[re],Fe=M[re];Re!==null&&Fe!==void 0&&Fe.update(Re,ae,h||a)}xe&&xe(se,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),f=null}),this.setAnimationLoop=function(se){xe=se},this.dispose=function(){}}},Ns=new Si,h1=new be;function c1(s,e){function t(n,r){n.matrixAutoUpdate===!0&&n.updateMatrix(),r.value.copy(n.matrix)}function i(n,r){n.opacity.value=r.opacity,r.color&&n.diffuse.value.copy(r.color),r.emissive&&n.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(n.map.value=r.map,t(r.map,n.mapTransform)),r.alphaMap&&(n.alphaMap.value=r.alphaMap,t(r.alphaMap,n.alphaMapTransform)),r.bumpMap&&(n.bumpMap.value=r.bumpMap,t(r.bumpMap,n.bumpMapTransform),n.bumpScale.value=r.bumpScale,r.side===Nt&&(n.bumpScale.value*=-1)),r.normalMap&&(n.normalMap.value=r.normalMap,t(r.normalMap,n.normalMapTransform),n.normalScale.value.copy(r.normalScale),r.side===Nt&&n.normalScale.value.negate()),r.displacementMap&&(n.displacementMap.value=r.displacementMap,t(r.displacementMap,n.displacementMapTransform),n.displacementScale.value=r.displacementScale,n.displacementBias.value=r.displacementBias),r.emissiveMap&&(n.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,n.emissiveMapTransform)),r.specularMap&&(n.specularMap.value=r.specularMap,t(r.specularMap,n.specularMapTransform)),r.alphaTest>0&&(n.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(n.envMap.value=o,Ns.copy(l),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),n.envMapRotation.value.setFromMatrix4(h1.makeRotationFromEuler(Ns)),n.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,n.reflectivity.value=r.reflectivity,n.ior.value=r.ior,n.refractionRatio.value=r.refractionRatio),r.lightMap&&(n.lightMap.value=r.lightMap,n.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,n.lightMapTransform)),r.aoMap&&(n.aoMap.value=r.aoMap,n.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,n.aoMapTransform))}return{refreshFogUniforms:function(n,r){r.color.getRGB(n.fogColor.value,Su(s)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)},refreshMaterialUniforms:function(n,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?i(n,r):r.isMeshToonMaterial?(i(n,r),(function(h,c){c.gradientMap&&(h.gradientMap.value=c.gradientMap)})(n,r)):r.isMeshPhongMaterial?(i(n,r),(function(h,c){h.specular.value.copy(c.specular),h.shininess.value=Math.max(c.shininess,1e-4)})(n,r)):r.isMeshStandardMaterial?(i(n,r),(function(h,c){h.metalness.value=c.metalness,c.metalnessMap&&(h.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,h.metalnessMapTransform)),h.roughness.value=c.roughness,c.roughnessMap&&(h.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,h.roughnessMapTransform)),c.envMap&&(h.envMapIntensity.value=c.envMapIntensity)})(n,r),r.isMeshPhysicalMaterial&&(function(h,c,u){h.ior.value=c.ior,c.sheen>0&&(h.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),h.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(h.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,h.sheenColorMapTransform)),c.sheenRoughnessMap&&(h.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,h.sheenRoughnessMapTransform))),c.clearcoat>0&&(h.clearcoat.value=c.clearcoat,h.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(h.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,h.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(h.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,h.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(h.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,h.clearcoatNormalMapTransform),h.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Nt&&h.clearcoatNormalScale.value.negate())),c.dispersion>0&&(h.dispersion.value=c.dispersion),c.iridescence>0&&(h.iridescence.value=c.iridescence,h.iridescenceIOR.value=c.iridescenceIOR,h.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],h.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(h.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,h.iridescenceMapTransform)),c.iridescenceThicknessMap&&(h.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,h.iridescenceThicknessMapTransform))),c.transmission>0&&(h.transmission.value=c.transmission,h.transmissionSamplerMap.value=u.texture,h.transmissionSamplerSize.value.set(u.width,u.height),c.transmissionMap&&(h.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,h.transmissionMapTransform)),h.thickness.value=c.thickness,c.thicknessMap&&(h.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,h.thicknessMapTransform)),h.attenuationDistance.value=c.attenuationDistance,h.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(h.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(h.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,h.anisotropyMapTransform))),h.specularIntensity.value=c.specularIntensity,h.specularColor.value.copy(c.specularColor),c.specularColorMap&&(h.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,h.specularColorMapTransform)),c.specularIntensityMap&&(h.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,h.specularIntensityMapTransform))})(n,r,l)):r.isMeshMatcapMaterial?(i(n,r),(function(h,c){c.matcap&&(h.matcap.value=c.matcap)})(n,r)):r.isMeshDepthMaterial?i(n,r):r.isMeshDistanceMaterial?(i(n,r),(function(h,c){let u=e.get(c).light;h.referencePosition.value.setFromMatrixPosition(u.matrixWorld),h.nearDistance.value=u.shadow.camera.near,h.farDistance.value=u.shadow.camera.far})(n,r)):r.isMeshNormalMaterial?i(n,r):r.isLineBasicMaterial?((function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform))})(n,r),r.isLineDashedMaterial&&(function(h,c){h.dashSize.value=c.dashSize,h.totalSize.value=c.dashSize+c.gapSize,h.scale.value=c.scale})(n,r)):r.isPointsMaterial?(function(h,c,u,d){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.size.value=c.size*u,h.scale.value=.5*d,c.map&&(h.map.value=c.map,t(c.map,h.uvTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r,a,o):r.isSpriteMaterial?(function(h,c){h.diffuse.value.copy(c.color),h.opacity.value=c.opacity,h.rotation.value=c.rotation,c.map&&(h.map.value=c.map,t(c.map,h.mapTransform)),c.alphaMap&&(h.alphaMap.value=c.alphaMap,t(c.alphaMap,h.alphaMapTransform)),c.alphaTest>0&&(h.alphaTest.value=c.alphaTest)})(n,r):r.isShadowMaterial?(n.color.value.copy(r.color),n.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function u1(s,e,t,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let y=u.value,v=d+"_"+p;if(f[v]===void 0)return f[v]=typeof y=="number"||typeof y=="boolean"?y:y.clone(),!0;{let m=f[v];if(typeof y=="number"||typeof y=="boolean"){if(m!==y)return f[v]=y,!0}else if(m.equals(y)===!1)return m.copy(y),!0}return!1}function h(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),s.deleteBuffer(n[d.id]),delete n[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;i.uniformBlockBinding(u,p)},update:function(u,d){let p=n[u.id];p===void 0&&((function(v){let m=v.uniforms,g=0,x=16;for(let M=0,S=m.length;M<S;M++){let k=Array.isArray(m[M])?m[M]:[m[M]];for(let D=0,P=k.length;D<P;D++){let L=k[D],B=Array.isArray(L.value)?L.value:[L.value];for(let R=0,G=B.length;R<G;R++){let U=h(B[R]),H=g%x,j=H%U.boundary,ee=H+j;g+=j,ee!==0&&x-ee<U.storage&&(g+=x-ee),L.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=U.storage}}}let _=g%x;_>0&&(g+=x-_),v.__size=g,v.__cache={}})(u),p=(function(v){let m=(function(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=m;let g=s.createBuffer(),x=v.__size,_=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,x,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,m,g),g})(u),n[u.id]=p,u.addEventListener("dispose",c));let f=d.program;i.updateUBOMapping(u,f);let y=e.render.frame;r[u.id]!==y&&((function(v){let m=n[v.id],g=v.uniforms,x=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,m);for(let _=0,M=g.length;_<M;_++){let S=Array.isArray(g[_])?g[_]:[g[_]];for(let k=0,D=S.length;k<D;k++){let P=S[k];if(l(P,_,k,x)===!0){let L=P.__offset,B=Array.isArray(P.value)?P.value:[P.value],R=0;for(let G=0;G<B.length;G++){let U=B[G],H=h(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+R,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,R),R+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=y)},dispose:function(){for(let u in n)s.deleteBuffer(n[u]);a=[],n={},r={}}}}var Ir=class{constructor(e={}){let{canvas:t=Qp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let f=new Uint32Array(4),y=new Int32Array(4),v=null,m=null,g=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=pt;let S=0,k=0,D=null,P=-1,L=null,B=new je,R=new je,G=null,U=new he(0),H=0,j=t.width,ee=t.height,Z=1,me=null,Te=null,xe=new je(0,0,j,ee),Ce=new je(0,0,j,ee),se=!1,ae=new jn,re=!1,Re=!1,Fe=new be,T=new A,w=new je,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},N=!1;function b(){return D===null?Z:1}let C,O,I,Y,V,W,ie,le,ne,pe,Se,Ee,qe,Qe,et,ce,Ie,We,Yt,ye,it,Ye,Li,cn,F=i;function zt(E,X){return t.getContext(E,X)}try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ss,!1),t.addEventListener("webglcontextrestored",rs,!1),t.addEventListener("webglcontextcreationerror",ea,!1),F===null){let X="webgl2";if(F=zt(X,E),F===null)throw zt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}function Kt(){C=new qg(F),C.init(),Ye=new l1(F,C),O=new Hg(F,C,e,Ye),I=new a1(F,C),O.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),Y=new Jg(F),V=new J0,W=new o1(F,C,I,V,O,Ye,Y),ie=new Wg(_),le=new Xg(_),ne=new Fg(F),Li=new zg(F,ne),pe=new Yg(F,ne,Y,Li),Se=new $g(F,pe,ne,Y),Yt=new Zg(F,O,W),ce=new Vg(V),Ee=new K0(_,ie,le,C,O,Li,ce),qe=new c1(_,V),Qe=new $0,et=new n1(C),We=new Bg(_,ie,le,I,Se,p,l),Ie=new s1(_,Se,O),cn=new u1(F,Y,O,I),ye=new Gg(F,C,Y),it=new Kg(F,C,Y),Y.programs=Ee.programs,_.capabilities=O,_.extensions=C,_.properties=V,_.renderLists=Qe,_.shadowMap=Ie,_.state=I,_.info=Y}Kt();let Mt=new zu(_,F);function ss(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function rs(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let E=Y.autoReset,X=Ie.enabled,K=Ie.autoUpdate,$=Ie.needsUpdate,q=Ie.type;Kt(),Y.autoReset=E,Ie.enabled=X,Ie.autoUpdate=K,Ie.needsUpdate=$,Ie.type=q}function ea(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function uo(E){let X=E.target;X.removeEventListener("dispose",uo),(function(K){(function($){let q=V.get($).programs;q!==void 0&&(q.forEach(function(te){Ee.releaseProgram(te)}),$.isShaderMaterial&&Ee.releaseShaderCache($))})(K),V.remove(K)})(X)}function Lh(E,X,K){E.transparent===!0&&E.side===nt&&E.forceSinglePass===!1?(E.side=Nt,E.needsUpdate=!0,mo(E,X,K),E.side=Yn,E.needsUpdate=!0,mo(E,X,K),E.side=nt):mo(E,X,K)}this.xr=Mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=C.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=C.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(j,ee,!1))},this.getSize=function(E){return E.set(j,ee)},this.setSize=function(E,X,K=!0){Mt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(j=E,ee=X,t.width=Math.floor(E*Z),t.height=Math.floor(X*Z),K===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X))},this.getDrawingBufferSize=function(E){return E.set(j*Z,ee*Z).floor()},this.setDrawingBufferSize=function(E,X,K){j=E,ee=X,Z=K,t.width=Math.floor(E*K),t.height=Math.floor(X*K),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(B)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,X,K,$){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,X,K,$),I.viewport(B.copy(xe).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(Ce)},this.setScissor=function(E,X,K,$){E.isVector4?Ce.set(E.x,E.y,E.z,E.w):Ce.set(E,X,K,$),I.scissor(R.copy(Ce).multiplyScalar(Z).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){I.setScissorTest(se=E)},this.setOpaqueSort=function(E){me=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(E=!0,X=!0,K=!0){let $=0;if(E){let q=!1;if(D!==null){let te=D.texture.format;q=te===Vc||te===Hc||te===Zl}if(q){let te=D.texture.type,ue=te===wi||te===Rn||te===wr||te===Tr||te===Yl||te===Kl,fe=We.getClearColor(),we=We.getClearAlpha(),Pe=fe.r,ke=fe.g,Le=fe.b;ue?(f[0]=Pe,f[1]=ke,f[2]=Le,f[3]=we,F.clearBufferuiv(F.COLOR,0,f)):(y[0]=Pe,y[1]=ke,y[2]=Le,y[3]=we,F.clearBufferiv(F.COLOR,0,y))}else $|=F.COLOR_BUFFER_BIT}X&&($|=F.DEPTH_BUFFER_BIT),K&&($|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ss,!1),t.removeEventListener("webglcontextrestored",rs,!1),t.removeEventListener("webglcontextcreationerror",ea,!1),We.dispose(),Qe.dispose(),et.dispose(),V.dispose(),ie.dispose(),le.dispose(),Se.dispose(),Li.dispose(),cn.dispose(),Ee.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",od),Mt.removeEventListener("sessionend",ld),as.stop()},this.renderBufferDirect=function(E,X,K,$,q,te){X===null&&(X=z);let ue=q.isMesh&&q.matrixWorld.determinant()<0,fe=(function(Ke,St,Wt,Ge,De){St.isScene!==!0&&(St=z),W.resetTextureUnits();let ki=St.fog,Nh=Ge.isMeshStandardMaterial?St.environment:null,fo=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:jt,Dn=(Ge.isMeshStandardMaterial?le:ie).get(Ge.envMap||Nh),Vi=Ge.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,Hs=!!Wt.attributes.tangent&&(!!Ge.normalMap||Ge.anisotropy>0),un=!!Wt.morphAttributes.position,Uh=!!Wt.morphAttributes.normal,Vs=!!Wt.morphAttributes.color,md=Cn;Ge.toneMapped&&(D!==null&&D.isXRRenderTarget!==!0||(md=_.toneMapping));let fd=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,Yf=fd!==void 0?fd.length:0,Je=V.get(Ge),Kf=m.state.lights;if(re===!0&&(Re===!0||Ke!==L)){let yi=Ke===L&&Ge.id===P;ce.setState(Ge,Ke,yi)}let Di=!1;Ge.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==Kf.state.version||Je.outputColorSpace!==fo||De.isBatchedMesh&&Je.batching===!1?Di=!0:De.isBatchedMesh||Je.batching!==!0?De.isBatchedMesh&&Je.batchingColor===!0&&De.colorTexture===null||De.isBatchedMesh&&Je.batchingColor===!1&&De.colorTexture!==null||De.isInstancedMesh&&Je.instancing===!1?Di=!0:De.isInstancedMesh||Je.instancing!==!0?De.isSkinnedMesh&&Je.skinning===!1?Di=!0:De.isSkinnedMesh||Je.skinning!==!0?De.isInstancedMesh&&Je.instancingColor===!0&&De.instanceColor===null||De.isInstancedMesh&&Je.instancingColor===!1&&De.instanceColor!==null||De.isInstancedMesh&&Je.instancingMorph===!0&&De.morphTexture===null||De.isInstancedMesh&&Je.instancingMorph===!1&&De.morphTexture!==null||Je.envMap!==Dn||Ge.fog===!0&&Je.fog!==ki?Di=!0:Je.numClippingPlanes===void 0||Je.numClippingPlanes===ce.numPlanes&&Je.numIntersection===ce.numIntersection?(Je.vertexAlphas!==Vi||Je.vertexTangents!==Hs||Je.morphTargets!==un||Je.morphNormals!==Uh||Je.morphColors!==Vs||Je.toneMapping!==md||Je.morphTargetsCount!==Yf)&&(Di=!0):Di=!0:Di=!0:Di=!0:Di=!0:(Di=!0,Je.__version=Ge.version);let os=Je.currentProgram;Di===!0&&(os=mo(Ge,St,De));let gd=!1,ta=!1,Fh=!1,Pt=os.getUniforms(),Nn=Je.uniforms;if(I.useProgram(os.program)&&(gd=!0,ta=!0,Fh=!0),Ge.id!==P&&(P=Ge.id,ta=!0),gd||L!==Ke){I.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),Pt.setValue(F,"projectionMatrix",Ke.projectionMatrix),Pt.setValue(F,"viewMatrix",Ke.matrixWorldInverse);let yi=Pt.map.cameraPosition;yi!==void 0&&yi.setValue(F,T.setFromMatrixPosition(Ke.matrixWorld)),O.logarithmicDepthBuffer&&Pt.setValue(F,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Ge.isMeshPhongMaterial||Ge.isMeshToonMaterial||Ge.isMeshLambertMaterial||Ge.isMeshBasicMaterial||Ge.isMeshStandardMaterial||Ge.isShaderMaterial)&&Pt.setValue(F,"isOrthographic",Ke.isOrthographicCamera===!0),L!==Ke&&(L=Ke,ta=!0,Fh=!0)}if(De.isSkinnedMesh){Pt.setOptional(F,De,"bindMatrix"),Pt.setOptional(F,De,"bindMatrixInverse");let yi=De.skeleton;yi&&(yi.boneTexture===null&&yi.computeBoneTexture(),Pt.setValue(F,"boneTexture",yi.boneTexture,W))}De.isBatchedMesh&&(Pt.setOptional(F,De,"batchingTexture"),Pt.setValue(F,"batchingTexture",De._matricesTexture,W),Pt.setOptional(F,De,"batchingIdTexture"),Pt.setValue(F,"batchingIdTexture",De._indirectTexture,W),Pt.setOptional(F,De,"batchingColorTexture"),De._colorsTexture!==null&&Pt.setValue(F,"batchingColorTexture",De._colorsTexture,W));let Oh=Wt.morphAttributes;Oh.position===void 0&&Oh.normal===void 0&&Oh.color===void 0||Yt.update(De,Wt,os),(ta||Je.receiveShadow!==De.receiveShadow)&&(Je.receiveShadow=De.receiveShadow,Pt.setValue(F,"receiveShadow",De.receiveShadow)),Ge.isMeshGouraudMaterial&&Ge.envMap!==null&&(Nn.envMap.value=Dn,Nn.flipEnvMap.value=Dn.isCubeTexture&&Dn.isRenderTargetTexture===!1?-1:1),Ge.isMeshStandardMaterial&&Ge.envMap===null&&St.environment!==null&&(Nn.envMapIntensity.value=St.environmentIntensity),ta&&(Pt.setValue(F,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&(Ni=Fh,(Wi=Nn).ambientLightColor.needsUpdate=Ni,Wi.lightProbe.needsUpdate=Ni,Wi.directionalLights.needsUpdate=Ni,Wi.directionalLightShadows.needsUpdate=Ni,Wi.pointLights.needsUpdate=Ni,Wi.pointLightShadows.needsUpdate=Ni,Wi.spotLights.needsUpdate=Ni,Wi.spotLightShadows.needsUpdate=Ni,Wi.rectAreaLights.needsUpdate=Ni,Wi.hemisphereLights.needsUpdate=Ni),ki&&Ge.fog===!0&&qe.refreshFogUniforms(Nn,ki),qe.refreshMaterialUniforms(Nn,Ge,Z,ee,m.state.transmissionRenderTarget[Ke.id]),Cr.upload(F,dd(Je),Nn,W));var Wi,Ni;if(Ge.isShaderMaterial&&Ge.uniformsNeedUpdate===!0&&(Cr.upload(F,dd(Je),Nn,W),Ge.uniformsNeedUpdate=!1),Ge.isSpriteMaterial&&Pt.setValue(F,"center",De.center),Pt.setValue(F,"modelViewMatrix",De.modelViewMatrix),Pt.setValue(F,"normalMatrix",De.normalMatrix),Pt.setValue(F,"modelMatrix",De.matrixWorld),Ge.isShaderMaterial||Ge.isRawShaderMaterial){let yi=Ge.uniformsGroups;for(let Bh=0,Jf=yi.length;Bh<Jf;Bh++){let vd=yi[Bh];cn.update(vd,os),cn.bind(vd,os)}}return os})(E,X,K,$,q);I.setMaterial($,ue);let we=K.index,Pe=1;if($.wireframe===!0){if(we=pe.getWireframeAttribute(K),we===void 0)return;Pe=2}let ke=K.drawRange,Le=K.attributes.position,ze=ke.start*Pe,vt=(ke.start+ke.count)*Pe;te!==null&&(ze=Math.max(ze,te.start*Pe),vt=Math.min(vt,(te.start+te.count)*Pe)),we!==null?(ze=Math.max(ze,0),vt=Math.min(vt,we.count)):Le!=null&&(ze=Math.max(ze,0),vt=Math.min(vt,Le.count));let Tt=vt-ze;if(Tt<0||Tt===1/0)return;let It;Li.setup(q,$,fe,K,we);let yt=ye;if(we!==null&&(It=ne.get(we),yt=it,yt.setIndex(It)),q.isMesh)$.wireframe===!0?(I.setLineWidth($.wireframeLinewidth*b()),yt.setMode(F.LINES)):yt.setMode(F.TRIANGLES);else if(q.isLine){let Ke=$.linewidth;Ke===void 0&&(Ke=1),I.setLineWidth(Ke*b()),q.isLineSegments?yt.setMode(F.LINES):q.isLineLoop?yt.setMode(F.LINE_LOOP):yt.setMode(F.LINE_STRIP)}else q.isPoints?yt.setMode(F.POINTS):q.isSprite&&yt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)cr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(C.get("WEBGL_multi_draw"))yt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ke=q._multiDrawStarts,St=q._multiDrawCounts,Wt=q._multiDrawCount,Ge=we?ne.get(we).bytesPerElement:1,De=V.get($).currentProgram.getUniforms();for(let ki=0;ki<Wt;ki++)De.setValue(F,"_gl_DrawID",ki),yt.render(Ke[ki]/Ge,St[ki])}else if(q.isInstancedMesh)yt.renderInstances(ze,Tt,q.count);else if(K.isInstancedBufferGeometry){let Ke=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,St=Math.min(K.instanceCount,Ke);yt.renderInstances(ze,Tt,St)}else yt.render(ze,Tt)},this.compile=function(E,X,K=null){K===null&&(K=E),m=et.get(K),m.init(X),x.push(m),K.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),E!==K&&E.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let $=new Set;return E.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let te=q.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let fe=te[ue];Lh(fe,K,q),$.add(fe)}else Lh(te,K,q),$.add(te)}),m=x.pop(),$},this.compileAsync=function(E,X,K=null){let $=this.compile(E,X,K);return new Promise(q=>{function te(){$.forEach(function(ue){V.get(ue).currentProgram.isReady()&&$.delete(ue)}),$.size!==0?setTimeout(te,10):q(E)}C.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let kh=null;function od(){as.stop()}function ld(){as.start()}let as=new Pm;function Dh(E,X,K,$){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ae.intersectsSprite(E)){$&&w.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Fe);let te=Se.update(E),ue=E.material;ue.visible&&v.push(E,te,ue,K,w.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ae.intersectsObject(E))){let te=Se.update(E),ue=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),w.copy(E.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),w.copy(te.boundingSphere.center)),w.applyMatrix4(E.matrixWorld).applyMatrix4(Fe)),Array.isArray(ue)){let fe=te.groups;for(let we=0,Pe=fe.length;we<Pe;we++){let ke=fe[we],Le=ue[ke.materialIndex];Le&&Le.visible&&v.push(E,te,Le,K,w.z,ke)}}else ue.visible&&v.push(E,te,ue,K,w.z,null)}}let q=E.children;for(let te=0,ue=q.length;te<ue;te++)Dh(q[te],X,K,$)}function hd(E,X,K,$){let q=E.opaque,te=E.transmissive,ue=E.transparent;m.setupLightsView(K),re===!0&&ce.setGlobalState(_.clippingPlanes,K),$&&I.viewport(B.copy($)),q.length>0&&po(q,X,K),te.length>0&&po(te,X,K),ue.length>0&&po(ue,X,K),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function cd(E,X,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new oi(1,1,{generateMipmaps:!0,type:C.has("EXT_color_buffer_half_float")||C.has("EXT_color_buffer_float")?rn:wi,minFilter:sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));let q=m.state.transmissionRenderTarget[$.id],te=$.viewport||B;q.setSize(te.z*_.transmissionResolutionScale,te.w*_.transmissionResolutionScale);let ue=_.getRenderTarget(),fe=_.getActiveCubeFace(),we=_.getActiveMipmapLevel();_.setRenderTarget(q),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),N&&We.render(K);let Pe=_.toneMapping;_.toneMapping=Cn;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),re===!0&&ce.setGlobalState(_.clippingPlanes,$),po(E,K,$),W.updateMultisampleRenderTarget(q),W.updateRenderTargetMipmap(q),C.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let ze=0,vt=X.length;ze<vt;ze++){let Tt=X[ze],It=Tt.object,yt=Tt.geometry,Ke=Tt.material,St=Tt.group;if(Ke.side===nt&&It.layers.test($.layers)){let Wt=Ke.side;Ke.side=Nt,Ke.needsUpdate=!0,ud(It,K,$,yt,Ke,St),Ke.side=Wt,Ke.needsUpdate=!0,Le=!0}}Le===!0&&(W.updateMultisampleRenderTarget(q),W.updateRenderTargetMipmap(q))}_.setRenderTarget(ue,fe,we),_.setClearColor(U,H),ke!==void 0&&($.viewport=ke),_.toneMapping=Pe}function po(E,X,K){let $=X.isScene===!0?X.overrideMaterial:null;for(let q=0,te=E.length;q<te;q++){let ue=E[q],fe=ue.object,we=ue.geometry,Pe=ue.group,ke=ue.material;ke.allowOverride===!0&&$!==null&&(ke=$),fe.layers.test(K.layers)&&ud(fe,X,K,we,ke,Pe)}}function ud(E,X,K,$,q,te){E.onBeforeRender(_,X,K,$,q,te),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),q.onBeforeRender(_,X,K,$,E,te),q.transparent===!0&&q.side===nt&&q.forceSinglePass===!1?(q.side=Nt,q.needsUpdate=!0,_.renderBufferDirect(K,X,$,q,E,te),q.side=Yn,q.needsUpdate=!0,_.renderBufferDirect(K,X,$,q,E,te),q.side=nt):_.renderBufferDirect(K,X,$,q,E,te),E.onAfterRender(_,X,K,$,q,te)}function mo(E,X,K){X.isScene!==!0&&(X=z);let $=V.get(E),q=m.state.lights,te=m.state.shadowsArray,ue=q.state.version,fe=Ee.getParameters(E,q.state,te,X,K),we=Ee.getProgramCacheKey(fe),Pe=$.programs;$.environment=E.isMeshStandardMaterial?X.environment:null,$.fog=X.fog,$.envMap=(E.isMeshStandardMaterial?le:ie).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",uo),Pe=new Map,$.programs=Pe);let ke=Pe.get(we);if(ke!==void 0){if($.currentProgram===ke&&$.lightsStateVersion===ue)return pd(E,fe),ke}else fe.uniforms=Ee.getUniforms(E),E.onBeforeCompile(fe,_),ke=Ee.acquireProgram(fe,we),Pe.set(we,ke),$.uniforms=fe.uniforms;let Le=$.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Le.clippingPlanes=ce.uniform),pd(E,fe),$.needsLights=(function(ze){return ze.isMeshLambertMaterial||ze.isMeshToonMaterial||ze.isMeshPhongMaterial||ze.isMeshStandardMaterial||ze.isShadowMaterial||ze.isShaderMaterial&&ze.lights===!0})(E),$.lightsStateVersion=ue,$.needsLights&&(Le.ambientLightColor.value=q.state.ambient,Le.lightProbe.value=q.state.probe,Le.directionalLights.value=q.state.directional,Le.directionalLightShadows.value=q.state.directionalShadow,Le.spotLights.value=q.state.spot,Le.spotLightShadows.value=q.state.spotShadow,Le.rectAreaLights.value=q.state.rectArea,Le.ltc_1.value=q.state.rectAreaLTC1,Le.ltc_2.value=q.state.rectAreaLTC2,Le.pointLights.value=q.state.point,Le.pointLightShadows.value=q.state.pointShadow,Le.hemisphereLights.value=q.state.hemi,Le.directionalShadowMap.value=q.state.directionalShadowMap,Le.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Le.spotShadowMap.value=q.state.spotShadowMap,Le.spotLightMatrix.value=q.state.spotLightMatrix,Le.spotLightMap.value=q.state.spotLightMap,Le.pointShadowMap.value=q.state.pointShadowMap,Le.pointShadowMatrix.value=q.state.pointShadowMatrix),$.currentProgram=ke,$.uniformsList=null,ke}function dd(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Cr.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function pd(E,X){let K=V.get(E);K.outputColorSpace=X.outputColorSpace,K.batching=X.batching,K.batchingColor=X.batchingColor,K.instancing=X.instancing,K.instancingColor=X.instancingColor,K.instancingMorph=X.instancingMorph,K.skinning=X.skinning,K.morphTargets=X.morphTargets,K.morphNormals=X.morphNormals,K.morphColors=X.morphColors,K.morphTargetsCount=X.morphTargetsCount,K.numClippingPlanes=X.numClippingPlanes,K.numIntersection=X.numClipIntersection,K.vertexAlphas=X.vertexAlphas,K.vertexTangents=X.vertexTangents,K.toneMapping=X.toneMapping}as.setAnimationLoop(function(E){kh&&kh(E)}),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(E){kh=E,Mt.setAnimationLoop(E),E===null?as.stop():as.start()},Mt.addEventListener("sessionstart",od),Mt.addEventListener("sessionend",ld),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(M===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,X,D),m=et.get(E,x.length),m.init(X),x.push(m),Fe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ae.setFromProjectionMatrix(Fe,bn,X.reversedDepth),Re=this.localClippingEnabled,re=ce.init(this.clippingPlanes,Re),v=Qe.get(E,g.length),v.init(),g.push(v),Mt.enabled===!0&&Mt.isPresenting===!0){let te=_.xr.getDepthSensingMesh();te!==null&&Dh(te,X,-1/0,_.sortObjects)}Dh(E,X,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(me,Te),N=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,N&&We.addToRenderList(v,E),this.info.render.frame++,re===!0&&ce.beginShadows();let K=m.state.shadowsArray;Ie.render(K,E,X),re===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=v.opaque,q=v.transmissive;if(m.setupLights(),X.isArrayCamera){let te=X.cameras;if(q.length>0)for(let ue=0,fe=te.length;ue<fe;ue++)cd($,q,E,te[ue]);N&&We.render(E);for(let ue=0,fe=te.length;ue<fe;ue++){let we=te[ue];hd(v,E,we,we.viewport)}}else q.length>0&&cd($,q,E,X),N&&We.render(E),hd(v,E,X);D!==null&&k===0&&(W.updateMultisampleRenderTarget(D),W.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,X),Li.resetDefaultState(),P=-1,L=null,x.pop(),x.length>0?(m=x[x.length-1],re===!0&&ce.setGlobalState(_.clippingPlanes,m.state.camera)):m=null,g.pop(),v=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,X,K){let $=V.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),V.get(E.texture).__webglTexture=X,V.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,X){let K=V.get(E);K.__webglFramebuffer=X,K.__useDefaultFramebuffer=X===void 0};let jf=F.createFramebuffer();this.setRenderTarget=function(E,X=0,K=0){D=E,S=X,k=K;let $=!0,q=null,te=!1,ue=!1;if(E){let fe=V.get(E);if(fe.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(F.FRAMEBUFFER,null),$=!1;else if(fe.__webglFramebuffer===void 0)W.setupRenderTarget(E);else if(fe.__hasExternalTextures)W.rebindTextures(E,V.get(E.texture).__webglTexture,V.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(fe.__boundDepthTexture!==ke){if(ke!==null&&V.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(E)}}let we=E.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ue=!0);let Pe=V.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(q=Array.isArray(Pe[X])?Pe[X][K]:Pe[X],te=!0):q=E.samples>0&&W.useMultisampledRTT(E)===!1?V.get(E).__webglMultisampledFramebuffer:Array.isArray(Pe)?Pe[K]:Pe,B.copy(E.viewport),R.copy(E.scissor),G=E.scissorTest}else B.copy(xe).multiplyScalar(Z).floor(),R.copy(Ce).multiplyScalar(Z).floor(),G=se;if(K!==0&&(q=jf),I.bindFramebuffer(F.FRAMEBUFFER,q)&&$&&I.drawBuffers(E,q),I.viewport(B),I.scissor(R),I.setScissorTest(G),te){let fe=V.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,fe.__webglTexture,K)}else if(ue){let fe=X;for(let we=0;we<E.textures.length;we++){let Pe=V.get(E.textures[we]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+we,Pe.__webglTexture,K,fe)}}else if(E!==null&&K!==0){let fe=V.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,K)}P=-1},this.readRenderTargetPixels=function(E,X,K,$,q,te,ue,fe=0){if(!E||!E.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=V.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(we=we[ue]),we){I.bindFramebuffer(F.FRAMEBUFFER,we);try{let Pe=E.textures[fe],ke=Pe.format,Le=Pe.type;if(!O.textureFormatReadable(ke))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Le))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");X>=0&&X<=E.width-$&&K>=0&&K<=E.height-q&&(E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe),F.readPixels(X,K,$,q,Ye.convert(ke),Ye.convert(Le),te))}finally{let Pe=D!==null?V.get(D).__webglFramebuffer:null;I.bindFramebuffer(F.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,X,K,$,q,te,ue,fe=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=V.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ue!==void 0&&(we=we[ue]),we){if(X>=0&&X<=E.width-$&&K>=0&&K<=E.height-q){I.bindFramebuffer(F.FRAMEBUFFER,we);let Pe=E.textures[fe],ke=Pe.format,Le=Pe.type;if(!O.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!O.textureTypeReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.bufferData(F.PIXEL_PACK_BUFFER,te.byteLength,F.STREAM_READ),E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+fe),F.readPixels(X,K,$,q,Ye.convert(ke),Ye.convert(Le),0);let vt=D!==null?V.get(D).__webglFramebuffer:null;I.bindFramebuffer(F.FRAMEBUFFER,vt);let Tt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await em(F,Tt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ze),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,te),F.deleteBuffer(ze),F.deleteSync(Tt),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,K=0){let $=Math.pow(2,-K),q=Math.floor(E.image.width*$),te=Math.floor(E.image.height*$),ue=X!==null?X.x:0,fe=X!==null?X.y:0;W.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,ue,fe,q,te),I.unbindTexture()};let Xf=F.createFramebuffer(),qf=F.createFramebuffer();this.copyTextureToTexture=function(E,X,K=null,$=null,q=0,te=null){let ue,fe,we,Pe,ke,Le,ze,vt,Tt;te===null&&(q!==0?(cr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=q,q=0):te=0);let It=E.isCompressedTexture?E.mipmaps[te]:E.image;if(K!==null)ue=K.max.x-K.min.x,fe=K.max.y-K.min.y,we=K.isBox3?K.max.z-K.min.z:1,Pe=K.min.x,ke=K.min.y,Le=K.isBox3?K.min.z:0;else{let Vi=Math.pow(2,-q);ue=Math.floor(It.width*Vi),fe=Math.floor(It.height*Vi),we=E.isDataArrayTexture?It.depth:E.isData3DTexture?Math.floor(It.depth*Vi):1,Pe=0,ke=0,Le=0}$!==null?(ze=$.x,vt=$.y,Tt=$.z):(ze=0,vt=0,Tt=0);let yt=Ye.convert(X.format),Ke=Ye.convert(X.type),St;X.isData3DTexture?(W.setTexture3D(X,0),St=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(W.setTexture2DArray(X,0),St=F.TEXTURE_2D_ARRAY):(W.setTexture2D(X,0),St=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let Wt=F.getParameter(F.UNPACK_ROW_LENGTH),Ge=F.getParameter(F.UNPACK_IMAGE_HEIGHT),De=F.getParameter(F.UNPACK_SKIP_PIXELS),ki=F.getParameter(F.UNPACK_SKIP_ROWS),Nh=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,It.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,It.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Pe),F.pixelStorei(F.UNPACK_SKIP_ROWS,ke),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Le);let fo=E.isDataArrayTexture||E.isData3DTexture,Dn=X.isDataArrayTexture||X.isData3DTexture;if(E.isDepthTexture){let Vi=V.get(E),Hs=V.get(X),un=V.get(Vi.__renderTarget),Uh=V.get(Hs.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,un.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,Uh.__webglFramebuffer);for(let Vs=0;Vs<we;Vs++)fo&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(E).__webglTexture,q,Le+Vs),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(X).__webglTexture,te,Tt+Vs)),F.blitFramebuffer(Pe,ke,ue,fe,ze,vt,ue,fe,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||E.isRenderTargetTexture||V.has(E)){let Vi=V.get(E),Hs=V.get(X);I.bindFramebuffer(F.READ_FRAMEBUFFER,Xf),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,qf);for(let un=0;un<we;un++)fo?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Vi.__webglTexture,q,Le+un):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Vi.__webglTexture,q),Dn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Hs.__webglTexture,te,Tt+un):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Hs.__webglTexture,te),q!==0?F.blitFramebuffer(Pe,ke,ue,fe,ze,vt,ue,fe,F.COLOR_BUFFER_BIT,F.NEAREST):Dn?F.copyTexSubImage3D(St,te,ze,vt,Tt+un,Pe,ke,ue,fe):F.copyTexSubImage2D(St,te,ze,vt,Pe,ke,ue,fe);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(St,te,ze,vt,Tt,ue,fe,we,yt,Ke,It.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(St,te,ze,vt,Tt,ue,fe,we,yt,It.data):F.texSubImage3D(St,te,ze,vt,Tt,ue,fe,we,yt,Ke,It):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,te,ze,vt,ue,fe,yt,Ke,It.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,te,ze,vt,It.width,It.height,yt,It.data):F.texSubImage2D(F.TEXTURE_2D,te,ze,vt,ue,fe,yt,Ke,It);F.pixelStorei(F.UNPACK_ROW_LENGTH,Wt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ge),F.pixelStorei(F.UNPACK_SKIP_PIXELS,De),F.pixelStorei(F.UNPACK_SKIP_ROWS,ki),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Nh),te===0&&X.generateMipmaps&&F.generateMipmap(St),I.unbindTexture()},this.initRenderTarget=function(E){V.get(E).__webglFramebuffer===void 0&&W.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?W.setTextureCube(E,0):E.isData3DTexture?W.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?W.setTexture2DArray(E,0):W.setTexture2D(E,0),I.unbindTexture()},this.resetState=function(){S=0,k=0,D=null,I.reset(),Li.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};async function eo(s,e=3){let t;for(let i=0;i<e;i++){try{return await s()}catch(n){t=n}i+1<e&&await new Promise(n=>setTimeout(n,(i+1)*350))}throw t}async function Um(s){return eo(async()=>{let e=await fetch(s);if(!e.ok)throw Error("Audio request failed ("+e.status+")");return e.arrayBuffer()})}var d1=`
varying vec2 coord;
uniform sampler2D tColor;
uniform sampler2D tZ;
uniform float t;
uniform float exposure;
uniform float quality;
uniform float panic;
uniform float focus;
uniform float warmth;
uniform vec2 px;
float linearDepth(vec2 uv){
 float depth=texture2D(tZ,uv).r;
 return (.042*170.)/(170.+depth*(.042-170.));
}
float grain(vec2 uv){
 vec3 p=fract(vec3(uv.xyx)*.1031);
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
vec3 curve(vec3 v) {
  return clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.);
}
float ambientOcclusion(vec2 uv){
 float d=linearDepth(uv);
 if(d>30.)return 1.;
 vec2 unit=vec2(px.x/px.y,1.)*(.064/(.2+d));
 float base=grain(gl_FragCoord.xy)*6.283185;
 vec2 dir=vec2(cos(base),sin(base));
 float total=0.;
 for(int i=0;i<10;i++){
  vec2 v=dir*unit*(.09+float(i)*.124);
  float hi=d-linearDepth(uv+v);
  float lo=d-linearDepth(uv-v);
  total+=smoothstep(.023,.068,max(hi,lo))*smoothstep(.004,.08,hi+lo)*(1.-smoothstep(.04,.34,max(hi,lo)));
  dir=mat2(.809,.5878,-.5878,.809)*dir;
 }
 return 1.-.044*total;
}
void main(){
 vec2 st=coord-.5;
 float q=dot(st,st);
 vec2 uv=coord;
 float noise=grain(gl_FragCoord.xy+fract(t*8.34)*123.);
 float offset=q*(.0018+panic*.019);
 vec3 rgb=texture2D(tColor,uv).rgb;
 rgb.r=texture2D(tColor,uv+st*offset).r;
 rgb.b=texture2D(tColor,uv-st*offset).b;
 if(quality>1.5)rgb*=ambientOcclusion(uv);
 // Only use a shallow lens in close-ups in the four epilogues.
 if(focus>.01 && quality>.5){
   float d=linearDepth(uv);
   float blur=clamp(abs(focus/d-1.)-.085,0.,1.);
   vec2 aperture=vec2(px.x/px.y,1.)*blur*.022;
   vec2 axis=vec2(0.,1.);
   vec3 film=rgb;
   float n=1.;
   for(int j=0;j<24;j++){
     axis=mat2(-.737,.675,-.675,-.737)*axis;
     vec2 p=uv+axis*aperture*sqrt((float(j)+.5)/24.);
     float k=smoothstep(-max(.01,d*.05),.0,linearDepth(p)-d);
     film+=texture2D(tColor,p).rgb*k;
     n+=k;
   }
   rgb=mix(rgb,film/n,smoothstep(.0,.085,blur));
 }
 if(quality>.5){
   vec3 glow=vec3(0.);
   vec2 radial=vec2(1.,0.);
   for(int i=0;i<12;i++){
      vec3 c=texture2D(tColor,uv+vec2(px.x/px.y,1.)*radial*(.003+float(i)*.0027)).rgb;
      glow+=max(c-.62,vec3(0.));
      radial=mat2(-.737,.675,-.675,-.737)*radial;
   }
   rgb+=glow*.015;
 }
 float Y=dot(rgb,vec3(.299,.587,.114));
 float warm=smoothstep(.195,.66,rgb.r-rgb.g*1.45);
 rgb=mix(vec3(Y),rgb,.63+warm*.34);
 rgb*=mix(vec3(.68,.99,1.11),vec3(.98,1.,.94),smoothstep(.01,.58,Y));
 rgb=mix(rgb,rgb*vec3(1.23,1.,.822)+vec3(.018,.012,.008),warmth);
 rgb*=exposure*(1.-smoothstep(.036,.541,q)*(.66+panic*.321));
 rgb=curve(rgb);
 rgb=pow(rgb,vec3(1.09,1.068,1.041))+.003;
 rgb+=vec3(.058,.001,.002)*panic*(.051+q*2.11);
 rgb+=.014*(noise-.5)*(.24+.54*sqrt(length(rgb)));
 gl_FragColor=vec4(max(vec3(0.),rgb),1.);
 #include <colorspace_fragment>
}`,oh=class{constructor(e){this.r=e,this.hdr=e.extensions.has("EXT_color_buffer_float"),this.screen=new zi,this.camera=new An(-1,1,1,-1,0,1),this.uniforms={tColor:{value:null},tZ:{value:null},t:{value:0},exposure:{value:1},quality:{value:2},px:{value:new Q},panic:{value:0},focus:{value:0},warmth:{value:0}};let t=new Et({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.uniforms,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:d1});this.screen.add(new Ae(new kt(2,2),t))}resize(e){let{width:t,height:i}=this.r.domElement;this.target?.width===t&&this.target?.height===i&&this.uniforms.quality.value===e||(this.target?.dispose(),this.target=new oi(t,i,{type:this.hdr?rn:wi,depthTexture:new Ss(t,i,Rn),samples:e===3&&t<3e3?2:0}),this.uniforms.px.value.set(1/t,1/i),this.uniforms.tColor.value=this.target.texture,this.uniforms.tZ.value=this.target.depthTexture,this.uniforms.quality.value=e)}expose(e,t,i,n,r,a=0,o=0){this.uniforms.focus.value=a,this.uniforms.warmth.value=o;let l=this.r;this.uniforms.t.value=i,this.uniforms.exposure.value=n,this.uniforms.panic.value=r,l.setRenderTarget(this.target),l.render(e,t),l.setRenderTarget(null),l.render(this.screen,this.camera)}};function lh(s,e=!1){let t=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new Ve,h=0;for(let c=0;c<s.length;++c){let u=s[c],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(t){let c=0,u=[];for(let d=0;d<s.length;++d){let p=s[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+c);c+=s[d].attributes.position.count}l.setIndex(u)}for(let c in r){let u=Fm(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<u;++d){let p=[];for(let y=0;y<a[c].length;++y)p.push(a[c][y][d]);let f=Fm(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(f)}}return l}function Fm(s){let e,t,i,n=-1,r=0;for(let h=0;h<s.length;++h){let c=s[h];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=c.gpuType),n!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*t}let a=new e(r),o=new mt(a,t,i),l=0;for(let h=0;h<s.length;++h){let c=s[h];if(c.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=c.count;d<p;d++)for(let f=0;f<t;f++){let y=c.getComponent(d,f);o.setComponent(d+u,f,y)}}else a.set(c.array,l);l+=c.count*t}return n!==void 0&&(o.gpuType=n),o}function Om(s,e){if(e===yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Ar||e===Za){let t=s.getIndex();if(t===null){let a=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)a.push(l);s.setIndex(a),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let i=t.count-2,n=[];if(e===Ar)for(let a=1;a<=i;a++)n.push(t.getX(0)),n.push(t.getX(a)),n.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(n.push(t.getX(a)),n.push(t.getX(a+1)),n.push(t.getX(a+2))):(n.push(t.getX(a+2)),n.push(t.getX(a+1)),n.push(t.getX(a)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Vm=class extends en{constructor(s){super(s),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new v1(e)}),this.register(function(e){return new y1(e)}),this.register(function(e){return new E1(e)}),this.register(function(e){return new C1(e)}),this.register(function(e){return new R1(e)}),this.register(function(e){return new _1(e)}),this.register(function(e){return new b1(e)}),this.register(function(e){return new M1(e)}),this.register(function(e){return new S1(e)}),this.register(function(e){return new g1(e)}),this.register(function(e){return new w1(e)}),this.register(function(e){return new x1(e)}),this.register(function(e){return new A1(e)}),this.register(function(e){return new T1(e)}),this.register(function(e){return new m1(e)}),this.register(function(e){return new I1(e)}),this.register(function(e){return new P1(e)})}load(s,e,t,i){let n=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=En.extractUrlBase(s);r=En.resolveURL(l,this.path)}else r=En.extractUrlBase(s);this.manager.itemStart(s);let a=function(l){i?i(l):console.error(l),n.manager.itemError(s),n.manager.itemEnd(s)},o=new xr(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(s,function(l){try{n.parse(l,r,function(h){e(h),n.manager.itemEnd(s)},a)}catch(h){a(h)}},t,a)}setDRACOLoader(s){return this.dracoLoader=s,this}setKTX2Loader(s){return this.ktx2Loader=s,this}setMeshoptDecoder(s){return this.meshoptDecoder=s,this}register(s){return this.pluginCallbacks.indexOf(s)===-1&&this.pluginCallbacks.push(s),this}unregister(s){return this.pluginCallbacks.indexOf(s)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(s),1),this}parse(s,e,t,i){let n,r={},a={},o=new TextDecoder;if(typeof s=="string")n=JSON.parse(s);else if(s instanceof ArrayBuffer)if(o.decode(new Uint8Array(s,0,4))===Wm){try{r[Xe.KHR_BINARY_GLTF]=new L1(s)}catch(h){i&&i(h);return}n=JSON.parse(r[Xe.KHR_BINARY_GLTF].content)}else n=JSON.parse(o.decode(s));else n=s;if(n.asset===void 0||n.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new j1(n,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let c=this.pluginCallbacks[h](l);c.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[c.name]=c,r[c.name]=!0}if(n.extensionsUsed)for(let h=0;h<n.extensionsUsed.length;++h){let c=n.extensionsUsed[h],u=n.extensionsRequired||[];switch(c){case Xe.KHR_MATERIALS_UNLIT:r[c]=new f1;break;case Xe.KHR_DRACO_MESH_COMPRESSION:r[c]=new k1(n,this.dracoLoader);break;case Xe.KHR_TEXTURE_TRANSFORM:r[c]=new D1;break;case Xe.KHR_MESH_QUANTIZATION:r[c]=new N1;break;default:u.indexOf(c)>=0&&a[c]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+c+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(t,i)}parseAsync(s,e){let t=this;return new Promise(function(i,n){t.parse(s,e,i,n)})}};function p1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Xe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},m1=class{constructor(s){this.parser=s,this.name=Xe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let s=this.parser,e=this.parser.json.nodes||[];for(let t=0,i=e.length;t<i;t++){let n=e[t];n.extensions&&n.extensions[this.name]&&n.extensions[this.name].light!==void 0&&s._addNodeRef(this.cache,n.extensions[this.name].light)}}_loadLight(s){let e=this.parser,t="light:"+s,i=e.cache.get(t);if(i)return i;let n=e.json,r=((n.extensions&&n.extensions[this.name]||{}).lights||[])[s],a,o=new he(16777215);r.color!==void 0&&o.setRGB(r.color[0],r.color[1],r.color[2],jt);let l=r.range!==void 0?r.range:0;switch(r.type){case"directional":a=new tn(o),a.target.position.set(0,0,-1),a.add(a.target);break;case"point":a=new Tn(o),a.distance=l;break;case"spot":a=new Rs(o),a.distance=l,r.spot=r.spot||{},r.spot.innerConeAngle=r.spot.innerConeAngle!==void 0?r.spot.innerConeAngle:0,r.spot.outerConeAngle=r.spot.outerConeAngle!==void 0?r.spot.outerConeAngle:Math.PI/4,a.angle=r.spot.outerConeAngle,a.penumbra=1-r.spot.innerConeAngle/r.spot.outerConeAngle,a.target.position.set(0,0,-1),a.add(a.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+r.type)}return a.position.set(0,0,0),on(a,r),r.intensity!==void 0&&(a.intensity=r.intensity),a.name=e.createUniqueName(r.name||"light_"+s),i=Promise.resolve(a),e.cache.add(t,i),i}getDependency(s,e){if(s==="light")return this._loadLight(e)}createNodeAttachment(s){let e=this,t=this.parser,i=t.json.nodes[s],n=(i.extensions&&i.extensions[this.name]||{}).light;return n===void 0?null:this._loadLight(n).then(function(r){return t._getNodeRef(e.cache,n,r)})}},f1=class{constructor(){this.name=Xe.KHR_MATERIALS_UNLIT}getMaterialType(){return _t}extendParams(s,e,t){let i=[];s.color=new he(1,1,1),s.opacity=1;let n=e.pbrMetallicRoughness;if(n){if(Array.isArray(n.baseColorFactor)){let r=n.baseColorFactor;s.color.setRGB(r[0],r[1],r[2],jt),s.opacity=r[3]}n.baseColorTexture!==void 0&&i.push(t.assignTexture(s,"map",n.baseColorTexture,pt))}return Promise.all(i)}},g1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(s,e){let t=this.parser.json.materials[s];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let i=t.extensions[this.name].emissiveStrength;return i!==void 0&&(e.emissiveIntensity=i),Promise.resolve()}},v1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_CLEARCOAT}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&n.push(t.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&n.push(t.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(n.push(t.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){let a=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Q(a,a)}return Promise.all(n)}},y1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_DISPERSION}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser.json.materials[s];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let i=t.extensions[this.name];return e.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}},x1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&n.push(t.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&n.push(t.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(n)}},_1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_SHEEN}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[];e.sheenColor=new he(0,0,0),e.sheenRoughness=0,e.sheen=1;let r=i.extensions[this.name];if(r.sheenColorFactor!==void 0){let a=r.sheenColorFactor;e.sheenColor.setRGB(a[0],a[1],a[2],jt)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&n.push(t.assignTexture(e,"sheenColorMap",r.sheenColorTexture,pt)),r.sheenRoughnessTexture!==void 0&&n.push(t.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(n)}},b1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_TRANSMISSION}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&n.push(t.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(n)}},M1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_VOLUME}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&n.push(t.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;let a=r.attenuationColor||[1,1,1];return e.attenuationColor=new he().setRGB(a[0],a[1],a[2],jt),Promise.all(n)}},S1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_IOR}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser.json.materials[s];if(!t.extensions||!t.extensions[this.name])return Promise.resolve();let i=t.extensions[this.name];return e.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}},w1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_SPECULAR}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&n.push(t.assignTexture(e,"specularIntensityMap",r.specularTexture));let a=r.specularColorFactor||[1,1,1];return e.specularColor=new he().setRGB(a[0],a[1],a[2],jt),r.specularColorTexture!==void 0&&n.push(t.assignTexture(e,"specularColorMap",r.specularColorTexture,pt)),Promise.all(n)}},T1=class{constructor(s){this.parser=s,this.name=Xe.EXT_MATERIALS_BUMP}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&n.push(t.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(n)}},A1=class{constructor(s){this.parser=s,this.name=Xe.KHR_MATERIALS_ANISOTROPY}getMaterialType(s){let e=this.parser.json.materials[s];return!e.extensions||!e.extensions[this.name]?null:li}extendMaterialParams(s,e){let t=this.parser,i=t.json.materials[s];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let n=[],r=i.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&n.push(t.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(n)}},E1=class{constructor(s){this.parser=s,this.name=Xe.KHR_TEXTURE_BASISU}loadTexture(s){let e=this.parser,t=e.json,i=t.textures[s];if(!i.extensions||!i.extensions[this.name])return null;let n=i.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(s,n.source,r)}},C1=class{constructor(s){this.parser=s,this.name=Xe.EXT_TEXTURE_WEBP}loadTexture(s){let e=this.name,t=this.parser,i=t.json,n=i.textures[s];if(!n.extensions||!n.extensions[e])return null;let r=n.extensions[e],a=i.images[r.source],o=t.textureLoader;if(a.uri){let l=t.options.manager.getHandler(a.uri);l!==null&&(o=l)}return t.loadTextureImage(s,r.source,o)}},R1=class{constructor(s){this.parser=s,this.name=Xe.EXT_TEXTURE_AVIF}loadTexture(s){let e=this.name,t=this.parser,i=t.json,n=i.textures[s];if(!n.extensions||!n.extensions[e])return null;let r=n.extensions[e],a=i.images[r.source],o=t.textureLoader;if(a.uri){let l=t.options.manager.getHandler(a.uri);l!==null&&(o=l)}return t.loadTextureImage(s,r.source,o)}},I1=class{constructor(s){this.name=Xe.EXT_MESHOPT_COMPRESSION,this.parser=s}loadBufferView(s){let e=this.parser.json,t=e.bufferViews[s];if(t.extensions&&t.extensions[this.name]){let i=t.extensions[this.name],n=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return n.then(function(a){let o=i.byteOffset||0,l=i.byteLength||0,h=i.count,c=i.byteStride,u=new Uint8Array(a,o,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,c,u,i.mode,i.filter).then(function(d){return d.buffer}):r.ready.then(function(){let d=new ArrayBuffer(h*c);return r.decodeGltfBuffer(new Uint8Array(d),h,c,u,i.mode,i.filter),d})})}else return null}},P1=class{constructor(s){this.name=Xe.EXT_MESH_GPU_INSTANCING,this.parser=s}createNodeMesh(s){let e=this.parser.json,t=e.nodes[s];if(!t.extensions||!t.extensions[this.name]||t.mesh===void 0)return null;let i=e.meshes[t.mesh];for(let o of i.primitives)if(o.mode!==Ci.TRIANGLES&&o.mode!==Ci.TRIANGLE_STRIP&&o.mode!==Ci.TRIANGLE_FAN&&o.mode!==void 0)return null;let n=t.extensions[this.name].attributes,r=[],a={};for(let o in n)r.push(this.parser.getDependency("accessor",n[o]).then(l=>(a[o]=l,a[o])));return r.length<1?null:(r.push(this.parser.createNodeMesh(s)),Promise.all(r).then(o=>{let l=o.pop(),h=l.isGroup?l.children:[l],c=o[0].count,u=[];for(let d of h){let p=new be,f=new A,y=new $t,v=new A(1,1,1),m=new Sn(d.geometry,d.material,c);for(let g=0;g<c;g++)a.TRANSLATION&&f.fromBufferAttribute(a.TRANSLATION,g),a.ROTATION&&y.fromBufferAttribute(a.ROTATION,g),a.SCALE&&v.fromBufferAttribute(a.SCALE,g),m.setMatrixAt(g,p.compose(f,y,v));for(let g in a)if(g==="_COLOR_0"){let x=a[g];m.instanceColor=new xs(x.array,x.itemSize,x.normalized)}else g!=="TRANSLATION"&&g!=="ROTATION"&&g!=="SCALE"&&d.geometry.setAttribute(g,a[g]);at.prototype.copy.call(m,d),this.parser.assignFinalMaterial(m),u.push(m)}return l.isGroup?(l.clear(),l.add(...u),l):u[0]}))}},Wm="glTF",to=12,Bm={JSON:1313821514,BIN:5130562},L1=class{constructor(s){this.name=Xe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(s,0,to),t=new TextDecoder;if(this.header={magic:t.decode(new Uint8Array(s.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Wm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-to,n=new DataView(s,to),r=0;for(;r<i;){let a=n.getUint32(r,!0);r+=4;let o=n.getUint32(r,!0);if(r+=4,o===Bm.JSON){let l=new Uint8Array(s,to+r,a);this.content=t.decode(l)}else if(o===Bm.BIN){let l=to+r;this.body=s.slice(l,l+a)}r+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},k1=class{constructor(s,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Xe.KHR_DRACO_MESH_COMPRESSION,this.json=s,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(s,e){let t=this.json,i=this.dracoLoader,n=s.extensions[this.name].bufferView,r=s.extensions[this.name].attributes,a={},o={},l={};for(let h in r){let c=ju[h]||h.toLowerCase();a[c]=r[h]}for(let h in s.attributes){let c=ju[h]||h.toLowerCase();if(r[h]!==void 0){let u=t.accessors[s.attributes[h]],d=kr[u.componentType];l[c]=d.name,o[c]=u.normalized===!0}}return e.getDependency("bufferView",n).then(function(h){return new Promise(function(c,u){i.decodeDracoFile(h,function(d){for(let p in d.attributes){let f=d.attributes[p],y=o[p];y!==void 0&&(f.normalized=y)}c(d)},a,l,jt,u)})})}},D1=class{constructor(){this.name=Xe.KHR_TEXTURE_TRANSFORM}extendTexture(s,e){return(e.texCoord===void 0||e.texCoord===s.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(s=s.clone(),e.texCoord!==void 0&&(s.channel=e.texCoord),e.offset!==void 0&&s.offset.fromArray(e.offset),e.rotation!==void 0&&(s.rotation=e.rotation),e.scale!==void 0&&s.repeat.fromArray(e.scale),s.needsUpdate=!0),s}},N1=class{constructor(){this.name=Xe.KHR_MESH_QUANTIZATION}},jm=class extends wn{constructor(s,e,t,i){super(s,e,t,i)}copySampleValue_(s){let e=this.resultBuffer,t=this.sampleValues,i=this.valueSize,n=s*i*3+i;for(let r=0;r!==i;r++)e[r]=t[n+r];return e}interpolate_(s,e,t,i){let n=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,l=a*3,h=i-e,c=(t-e)/h,u=c*c,d=u*c,p=s*l,f=p-l,y=-2*d+3*u,v=d-u,m=1-y,g=v-u+c;for(let x=0;x!==a;x++){let _=r[f+x+a],M=r[f+x+o]*h,S=r[p+x+a],k=r[p+x]*h;n[x]=m*_+g*M+y*S+v*k}return n}},U1=new $t,F1=class extends jm{interpolate_(s,e,t,i){let n=super.interpolate_(s,e,t,i);return U1.fromArray(n).normalize().toArray(n),n}},Ci={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zm={9728:pi,9729:ai,9984:Xl,9985:Sr,9986:Ps,9987:sn},Gm={33071:Hn,33648:Vn,10497:Mi},Hu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ju={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},O1={CUBICSPLINE:void 0,LINEAR:ms,STEP:ps},Vu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function B1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Yn})),s.DefaultMaterial}function Fs(s,e,t){for(let i in t.extensions)s[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function on(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function z1(s,e,t){let i=!1,n=!1,r=!1;for(let h=0,c=e.length;h<c;h++){let u=e[h];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),i&&n&&r)break}if(!i&&!n&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let h=0,c=e.length;h<c;h++){let u=e[h];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(h){let c=h[0],u=h[1],d=h[2];return i&&(s.morphAttributes.position=c),n&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function G1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let i=0,n=t.length;i<n;i++)s.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function H1(s){let e,t=s.extensions&&s.extensions[Xe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wu(t.attributes):e=s.indices+":"+Wu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)e+=":"+Wu(s.targets[i]);return e}function Wu(s){let e="",t=Object.keys(s).sort();for(let i=0,n=t.length;i<n;i++)e+=t[i]+":"+s[t[i]]+";";return e}function Xu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function V1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var W1=new be,j1=class{constructor(s={},e={}){this.json=s,this.extensions={},this.plugins={},this.options=e,this.cache=new p1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let t=!1,i=-1,n=!1,r=-1;if(typeof navigator<"u"){let a=navigator.userAgent;t=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=t&&o?parseInt(o[1],10):-1,n=a.indexOf("Firefox")>-1,r=n?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||t&&i<17||n&&r<98?this.textureLoader=new As(this.options.manager):this.textureLoader=new ja(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xr(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(s){this.extensions=s}setPlugins(s){this.plugins=s}parse(s,e){let t=this,i=this.json,n=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([t.getDependencies("scene"),t.getDependencies("animation"),t.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:t,userData:{}};return Fs(n,a,i),on(a,i),Promise.all(t._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();s(a)})}).catch(e)}_markDefs(){let s=this.json.nodes||[],e=this.json.skins||[],t=this.json.meshes||[];for(let i=0,n=e.length;i<n;i++){let r=e[i].joints;for(let a=0,o=r.length;a<o;a++)s[r[a]].isBone=!0}for(let i=0,n=s.length;i<n;i++){let r=s[i];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(t[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(s,e){e!==void 0&&(s.refs[e]===void 0&&(s.refs[e]=s.uses[e]=0),s.refs[e]++)}_getNodeRef(s,e,t){if(s.refs[e]<=1)return t;let i=t.clone(),n=(r,a)=>{let o=this.associations.get(r);o!=null&&this.associations.set(a,o);for(let[l,h]of r.children.entries())n(h,a.children[l])};return n(t,i),i.name+="_instance_"+s.uses[e]++,i}_invokeOne(s){let e=Object.values(this.plugins);e.push(this);for(let t=0;t<e.length;t++){let i=s(e[t]);if(i)return i}return null}_invokeAll(s){let e=Object.values(this.plugins);e.unshift(this);let t=[];for(let i=0;i<e.length;i++){let n=s(e[i]);n&&t.push(n)}return t}getDependency(s,e){let t=s+":"+e,i=this.cache.get(t);if(!i){switch(s){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(n){return n.loadNode&&n.loadNode(e)});break;case"mesh":i=this._invokeOne(function(n){return n.loadMesh&&n.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(n){return n.loadBufferView&&n.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(n){return n.loadMaterial&&n.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(n){return n.loadTexture&&n.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(n){return n.loadAnimation&&n.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(s,e)}),!i)throw new Error("Unknown type: "+s);break}this.cache.add(t,i)}return i}getDependencies(s){let e=this.cache.get(s);if(!e){let t=this,i=this.json[s+(s==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(n,r){return t.getDependency(s,r)})),this.cache.add(s,e)}return e}loadBuffer(s){let e=this.json.buffers[s],t=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&s===0)return Promise.resolve(this.extensions[Xe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(n,r){t.load(En.resolveURL(e.uri,i.path),n,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(s){let e=this.json.bufferViews[s];return this.getDependency("buffer",e.buffer).then(function(t){let i=e.byteLength||0,n=e.byteOffset||0;return t.slice(n,n+i)})}loadAccessor(s){let e=this,t=this.json,i=this.json.accessors[s];if(i.bufferView===void 0&&i.sparse===void 0){let r=Hu[i.type],a=kr[i.componentType],o=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new mt(l,r,o))}let n=[];return i.bufferView!==void 0?n.push(this.getDependency("bufferView",i.bufferView)):n.push(null),i.sparse!==void 0&&(n.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),n.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(n).then(function(r){let a=r[0],o=Hu[i.type],l=kr[i.componentType],h=l.BYTES_PER_ELEMENT,c=h*o,u=i.byteOffset||0,d=i.bufferView!==void 0?t.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,f,y;if(d&&d!==c){let v=Math.floor(u/d),m="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+v+":"+i.count,g=e.cache.get(m);g||(f=new l(a,v*d,i.count*d/h),g=new mr(f,d/h),e.cache.add(m,g)),y=new vs(g,o,u%d/h,p)}else a===null?f=new l(i.count*o):f=new l(a,u,i.count*o),y=new mt(f,o,p);if(i.sparse!==void 0){let v=Hu.SCALAR,m=kr[i.sparse.indices.componentType],g=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,_=new m(r[1],g,i.sparse.count*v),M=new l(r[2],x,i.sparse.count*o);a!==null&&(y=new mt(y.array.slice(),y.itemSize,y.normalized)),y.normalized=!1;for(let S=0,k=_.length;S<k;S++){let D=_[S];if(y.setX(D,M[S*o]),o>=2&&y.setY(D,M[S*o+1]),o>=3&&y.setZ(D,M[S*o+2]),o>=4&&y.setW(D,M[S*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=p}return y})}loadTexture(s){let e=this.json,t=this.options,i=e.textures[s].source,n=e.images[i],r=this.textureLoader;if(n.uri){let a=t.manager.getHandler(n.uri);a!==null&&(r=a)}return this.loadTextureImage(s,i,r)}loadTextureImage(s,e,t){let i=this,n=this.json,r=n.textures[s],a=n.images[e],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(e,t).then(function(h){h.flipY=!1,h.name=r.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let c=(n.samplers||{})[r.sampler]||{};return h.magFilter=zm[c.magFilter]||ai,h.minFilter=zm[c.minFilter]||sn,h.wrapS=Gm[c.wrapS]||Mi,h.wrapT=Gm[c.wrapT]||Mi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==pi&&h.minFilter!==ai,i.associations.set(h,{textures:s}),h}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(s,e){let t=this,i=this.json,n=this.options;if(this.sourceCache[s]!==void 0)return this.sourceCache[s].then(c=>c.clone());let r=i.images[s],a=self.URL||self.webkitURL,o=r.uri||"",l=!1;if(r.bufferView!==void 0)o=t.getDependency("bufferView",r.bufferView).then(function(c){l=!0;let u=new Blob([c],{type:r.mimeType});return o=a.createObjectURL(u),o});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+s+" is missing URI and bufferView");let h=Promise.resolve(o).then(function(c){return new Promise(function(u,d){let p=u;e.isImageBitmapLoader===!0&&(p=function(f){let y=new Dt(f);y.needsUpdate=!0,u(y)}),e.load(En.resolveURL(c,n.path),p,void 0,d)})}).then(function(c){return l===!0&&a.revokeObjectURL(o),on(c,r),c.userData.mimeType=r.mimeType||V1(r.uri),c}).catch(function(c){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),c});return this.sourceCache[s]=h,h}assignTexture(s,e,t,i){let n=this;return this.getDependency("texture",t.index).then(function(r){if(!r)return null;if(t.texCoord!==void 0&&t.texCoord>0&&(r=r.clone(),r.channel=t.texCoord),n.extensions[Xe.KHR_TEXTURE_TRANSFORM]){let a=t.extensions!==void 0?t.extensions[Xe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=n.associations.get(r);r=n.extensions[Xe.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),n.associations.set(r,o)}}return i!==void 0&&(r.colorSpace=i),s[e]=r,r})}assignFinalMaterial(s){let e=s.geometry,t=s.material,i=e.attributes.tangent===void 0,n=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(s.isPoints){let a="PointsMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new Xn,Qt.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,o.sizeAttenuation=!1,this.cache.add(a,o)),t=o}else if(s.isLine){let a="LineBasicMaterial:"+t.uuid,o=this.cache.get(a);o||(o=new gr,Qt.prototype.copy.call(o,t),o.color.copy(t.color),o.map=t.map,this.cache.add(a,o)),t=o}if(i||n||r){let a="ClonedMaterial:"+t.uuid+":";i&&(a+="derivative-tangents:"),n&&(a+="vertex-colors:"),r&&(a+="flat-shading:");let o=this.cache.get(a);o||(o=t.clone(),n&&(o.vertexColors=!0),r&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(a,o),this.associations.set(o,this.associations.get(t))),t=o}s.material=t}getMaterialType(){return ct}loadMaterial(s){let e=this,t=this.json,i=this.extensions,n=t.materials[s],r,a={},o=n.extensions||{},l=[];if(o[Xe.KHR_MATERIALS_UNLIT]){let c=i[Xe.KHR_MATERIALS_UNLIT];r=c.getMaterialType(),l.push(c.extendParams(a,n,e))}else{let c=n.pbrMetallicRoughness||{};if(a.color=new he(1,1,1),a.opacity=1,Array.isArray(c.baseColorFactor)){let u=c.baseColorFactor;a.color.setRGB(u[0],u[1],u[2],jt),a.opacity=u[3]}c.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",c.baseColorTexture,pt)),a.metalness=c.metallicFactor!==void 0?c.metallicFactor:1,a.roughness=c.roughnessFactor!==void 0?c.roughnessFactor:1,c.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",c.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",c.metallicRoughnessTexture))),r=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(s)}),l.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(s,a)})))}n.doubleSided===!0&&(a.side=nt);let h=n.alphaMode||Vu.OPAQUE;if(h===Vu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Vu.MASK&&(a.alphaTest=n.alphaCutoff!==void 0?n.alphaCutoff:.5)),n.normalTexture!==void 0&&r!==_t&&(l.push(e.assignTexture(a,"normalMap",n.normalTexture)),a.normalScale=new Q(1,1),n.normalTexture.scale!==void 0)){let c=n.normalTexture.scale;a.normalScale.set(c,c)}if(n.occlusionTexture!==void 0&&r!==_t&&(l.push(e.assignTexture(a,"aoMap",n.occlusionTexture)),n.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=n.occlusionTexture.strength)),n.emissiveFactor!==void 0&&r!==_t){let c=n.emissiveFactor;a.emissive=new he().setRGB(c[0],c[1],c[2],jt)}return n.emissiveTexture!==void 0&&r!==_t&&l.push(e.assignTexture(a,"emissiveMap",n.emissiveTexture,pt)),Promise.all(l).then(function(){let c=new r(a);return n.name&&(c.name=n.name),on(c,n),e.associations.set(c,{materials:s}),n.extensions&&Fs(i,c,n),c})}createUniqueName(s){let e=ht.sanitizeNodeName(s||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(s){let e=this,t=this.extensions,i=this.primitiveCache;function n(a){return t[Xe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(o){return Hm(o,a,e)})}let r=[];for(let a=0,o=s.length;a<o;a++){let l=s[a],h=H1(l),c=i[h];if(c)r.push(c.promise);else{let u;l.extensions&&l.extensions[Xe.KHR_DRACO_MESH_COMPRESSION]?u=n(l):u=Hm(new Ve,l,e),i[h]={primitive:l,promise:u},r.push(u)}}return Promise.all(r)}loadMesh(s){let e=this,t=this.json,i=this.extensions,n=t.meshes[s],r=n.primitives,a=[];for(let o=0,l=r.length;o<l;o++){let h=r[o].material===void 0?B1(this.cache):this.getDependency("material",r[o].material);a.push(h)}return a.push(e.loadGeometries(r)),Promise.all(a).then(function(o){let l=o.slice(0,o.length-1),h=o[o.length-1],c=[];for(let d=0,p=h.length;d<p;d++){let f=h[d],y=r[d],v,m=l[d];if(y.mode===Ci.TRIANGLES||y.mode===Ci.TRIANGLE_STRIP||y.mode===Ci.TRIANGLE_FAN||y.mode===void 0)v=n.isSkinnedMesh===!0?new Ta(f,m):new Ae(f,m),v.isSkinnedMesh===!0&&v.normalizeSkinWeights(),y.mode===Ci.TRIANGLE_STRIP?v.geometry=Om(v.geometry,Za):y.mode===Ci.TRIANGLE_FAN&&(v.geometry=Om(v.geometry,Ar));else if(y.mode===Ci.LINES)v=new bs(f,m);else if(y.mode===Ci.LINE_STRIP)v=new _s(f,m);else if(y.mode===Ci.LINE_LOOP)v=new Ca(f,m);else if(y.mode===Ci.POINTS)v=new Ms(f,m);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);Object.keys(v.geometry.morphAttributes).length>0&&G1(v,n),v.name=e.createUniqueName(n.name||"mesh_"+s),on(v,n),y.extensions&&Fs(i,v,y),e.assignFinalMaterial(v),c.push(v)}for(let d=0,p=c.length;d<p;d++)e.associations.set(c[d],{meshes:s,primitives:d});if(c.length===1)return n.extensions&&Fs(i,c[0],n),c[0];let u=new lt;n.extensions&&Fs(i,u,n),e.associations.set(u,{meshes:s});for(let d=0,p=c.length;d<p;d++)u.add(c[d]);return u})}loadCamera(s){let e,t=this.json.cameras[s],i=t[t.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return t.type==="perspective"?e=new xt(bu.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):t.type==="orthographic"&&(e=new An(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),t.name&&(e.name=this.createUniqueName(t.name)),on(e,t),Promise.resolve(e)}loadSkin(s){let e=this.json.skins[s],t=[];for(let i=0,n=e.joints.length;i<n;i++)t.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?t.push(this.getDependency("accessor",e.inverseBindMatrices)):t.push(null),Promise.all(t).then(function(i){let n=i.pop(),r=i,a=[],o=[];for(let l=0,h=r.length;l<h;l++){let c=r[l];if(c){a.push(c);let u=new be;n!==null&&u.fromArray(n.array,l*16),o.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ea(a,o)})}loadAnimation(s){let e=this.json,t=this,i=e.animations[s],n=i.name?i.name:"animation_"+s,r=[],a=[],o=[],l=[],h=[];for(let c=0,u=i.channels.length;c<u;c++){let d=i.channels[c],p=i.samplers[d.sampler],f=d.target,y=f.node,v=i.parameters!==void 0?i.parameters[p.input]:p.input,m=i.parameters!==void 0?i.parameters[p.output]:p.output;f.node!==void 0&&(r.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",v)),o.push(this.getDependency("accessor",m)),l.push(p),h.push(f))}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(h)]).then(function(c){let u=c[0],d=c[1],p=c[2],f=c[3],y=c[4],v=[];for(let g=0,x=u.length;g<x;g++){let _=u[g],M=d[g],S=p[g],k=f[g],D=y[g];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let P=t._createAnimationTracks(_,M,S,k,D);if(P)for(let L=0;L<P.length;L++)v.push(P[L])}let m=new Va(n,void 0,v);return on(m,i),m})}createNodeMesh(s){let e=this.json,t=this,i=e.nodes[s];return i.mesh===void 0?null:t.getDependency("mesh",i.mesh).then(function(n){let r=t._getNodeRef(t.meshCache,i.mesh,n);return i.weights!==void 0&&r.traverse(function(a){if(a.isMesh)for(let o=0,l=i.weights.length;o<l;o++)a.morphTargetInfluences[o]=i.weights[o]}),r})}loadNode(s){let e=this.json,t=this,i=e.nodes[s],n=t._loadNodeShallow(s),r=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)r.push(t.getDependency("node",a[l]));let o=i.skin===void 0?Promise.resolve(null):t.getDependency("skin",i.skin);return Promise.all([n,Promise.all(r),o]).then(function(l){let h=l[0],c=l[1],u=l[2];u!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(u,W1)});for(let d=0,p=c.length;d<p;d++)h.add(c[d]);return h})}_loadNodeShallow(s){let e=this.json,t=this.extensions,i=this;if(this.nodeCache[s]!==void 0)return this.nodeCache[s];let n=e.nodes[s],r=n.name?i.createUniqueName(n.name):"",a=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(s)});return o&&a.push(o),n.camera!==void 0&&a.push(i.getDependency("camera",n.camera).then(function(l){return i._getNodeRef(i.cameraCache,n.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(s)}).forEach(function(l){a.push(l)}),this.nodeCache[s]=Promise.all(a).then(function(l){let h;if(n.isBone===!0?h=new fr:l.length>1?h=new lt:l.length===1?h=l[0]:h=new at,h!==l[0])for(let c=0,u=l.length;c<u;c++)h.add(l[c]);if(n.name&&(h.userData.name=n.name,h.name=r),on(h,n),n.extensions&&Fs(t,h,n),n.matrix!==void 0){let c=new be;c.fromArray(n.matrix),h.applyMatrix4(c)}else n.translation!==void 0&&h.position.fromArray(n.translation),n.rotation!==void 0&&h.quaternion.fromArray(n.rotation),n.scale!==void 0&&h.scale.fromArray(n.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(n.mesh!==void 0&&i.meshCache.refs[n.mesh]>1){let c=i.associations.get(h);i.associations.set(h,{...c})}return i.associations.get(h).nodes=s,h}),this.nodeCache[s]}loadScene(s){let e=this.extensions,t=this.json.scenes[s],i=this,n=new lt;t.name&&(n.name=i.createUniqueName(t.name)),on(n,t),t.extensions&&Fs(e,n,t);let r=t.nodes||[],a=[];for(let o=0,l=r.length;o<l;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let h=0,c=o.length;h<c;h++)n.add(o[h]);let l=h=>{let c=new Map;for(let[u,d]of i.associations)(u instanceof Qt||u instanceof Dt)&&c.set(u,d);return h.traverse(u=>{let d=i.associations.get(u);d!=null&&c.set(u,d)}),c};return i.associations=l(n),n})}_createAnimationTracks(s,e,t,i,n){let r=[],a=s.name?s.name:s.uuid,o=[];Jn[n.path]===Jn.weights?s.traverse(function(u){u.morphTargetInfluences&&o.push(u.name?u.name:u.uuid)}):o.push(a);let l;switch(Jn[n.path]){case Jn.weights:l=Zi;break;case Jn.rotation:l=$i;break;case Jn.translation:case Jn.scale:l=Qi;break;default:t.itemSize===1?l=Zi:l=Qi;break}let h=i.interpolation!==void 0?O1[i.interpolation]:ms,c=this._getArrayFromAccessor(t);for(let u=0,d=o.length;u<d;u++){let p=new l(o[u]+"."+Jn[n.path],e.array,c,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),r.push(p)}return r}_getArrayFromAccessor(s){let e=s.array;if(s.normalized){let t=Xu(e.constructor),i=new Float32Array(e.length);for(let n=0,r=e.length;n<r;n++)i[n]=e[n]*t;e=i}return e}_createCubicSplineTrackInterpolant(s){s.createInterpolant=function(e){let t=this instanceof $i?F1:jm;return new t(this.times,this.values,this.getValueSize()/3,e)},s.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function X1(s,e,t){let i=e.attributes,n=new Xt;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],l=o.min,h=o.max;if(l!==void 0&&h!==void 0){if(n.set(new A(l[0],l[1],l[2]),new A(h[0],h[1],h[2])),o.normalized){let c=Xu(kr[o.componentType]);n.min.multiplyScalar(c),n.max.multiplyScalar(c)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new A,l=new A;for(let h=0,c=r.length;h<c;h++){let u=r[h];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let y=Xu(kr[d.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;let a=new ni;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=a}function Hm(s,e,t){let i=e.attributes,n=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in i){let o=ju[a]||a.toLowerCase();o in s.attributes||n.push(r(i[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});n.push(a)}return Ze.workingColorSpace!==jt&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),on(s,e),X1(s,e,t),Promise.all(n).then(function(){return e.targets!==void 0?z1(s,e.targets,t):s})}var Os=class Xm extends Ae{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new xt;let i=this,n=t.color!==void 0?new he(t.color):new he(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||Xm.ReflectorShader,h=t.multisample!==void 0?t.multisample:4,c=new _i,u=new A,d=new A,p=new A,f=new be,y=new A(0,0,-1),v=new je,m=new A,g=new A,x=new je,_=new be,M=this.camera,S=new oi(r,a,{samples:h,type:rn}),k=new Et({name:l.name!==void 0?l.name:"unspecified",uniforms:ih.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});k.uniforms.tDiffuse.value=S.texture,k.uniforms.color.value=n,k.uniforms.textureMatrix.value=_,this.material=k,this.onBeforeRender=function(D,P,L){if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(L.matrixWorld),f.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(f),m.subVectors(d,p),m.dot(u)>0&&this.forceUpdate===!1)return;m.reflect(u).negate(),m.add(d),f.extractRotation(L.matrixWorld),y.set(0,0,-1),y.applyMatrix4(f),y.add(p),g.subVectors(d,y),g.reflect(u).negate(),g.add(d),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(f),M.up.reflect(u),M.lookAt(g),M.far=L.far,M.updateMatrixWorld(),M.projectionMatrix.copy(L.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(M.projectionMatrix),_.multiply(M.matrixWorldInverse),_.multiply(i.matrixWorld),c.setFromNormalAndCoplanarPoint(u,d),c.applyMatrix4(M.matrixWorldInverse),v.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let B=M.projectionMatrix;x.x=(Math.sign(v.x)+B.elements[8])/B.elements[0],x.y=(Math.sign(v.y)+B.elements[9])/B.elements[5],x.z=-1,x.w=(1+B.elements[10])/B.elements[14],v.multiplyScalar(2/v.dot(x)),B.elements[2]=v.x,B.elements[6]=v.y,B.elements[10]=v.z+1-o,B.elements[14]=v.w,i.visible=!1;let R=D.getRenderTarget(),G=D.xr.enabled,U=D.shadowMap.autoUpdate;D.xr.enabled=!1,D.shadowMap.autoUpdate=!1,D.setRenderTarget(S),D.state.buffers.depth.setMask(!0),D.autoClear===!1&&D.clear(),D.render(P,M),D.xr.enabled=G,D.shadowMap.autoUpdate=U,D.setRenderTarget(R);let H=L.viewport;H!==void 0&&D.state.viewport(H),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),i.material.dispose()}}};Os.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var qm=class extends zi{constructor(){super();let s=new si;s.deleteAttribute("uv");let e=new ct({side:Nt}),t=new ct,i=new Tn(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let n=new Ae(s,e);n.position.set(-.757,13.219,.717),n.scale.set(31.713,28.305,28.591),this.add(n);let r=new Sn(s,t,6),a=new at;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let o=new Ae(s,Lr(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new Ae(s,Lr(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ae(s,Lr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let c=new Ae(s,Lr(43));c.position.set(-.462,8.89,14.52),c.scale.set(4.38,5.441,.088),this.add(c);let u=new Ae(s,Lr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let d=new Ae(s,Lr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let s=new Set;this.traverse(e=>{e.isMesh&&(s.add(e.geometry),s.add(e.material))});for(let e of s)e.dispose()}};function Lr(s){return new Ga({color:0,emissive:16777215,emissiveIntensity:s})}var rb=new A;var ut=(s=0,e=0,t=0)=>new A(s,e,t),He=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),ln=(s,e,t)=>s+He(e-s,-t,t);function ft(s=618){return()=>(s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296)}var de=Math.PI,Ht=de*2;function Vt(s,e,t,i=!0){let n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"),s,e);let r=new Ra(n);return i&&(r.colorSpace=pt),r.anisotropy=4,r}function Ym(s=0,e=1.7){return Vt(128,128,t=>{let i=t.createRadialGradient(64,64,s*63,64,64,64);for(let n=0;n<=20;n++)i.addColorStop(n/20,"rgba(255,255,255,"+Math.pow(1-n/20,e)+")");t.fillStyle=i,t.fillRect(0,0,128,128)})}var Jm={terrazzo:"terrazzo_tiles",cement:"concrete_floor_worn_02",road:"asphalt_02",wood:"wood_table_worn",door:"dark_wood",plaster:"painted_plaster_wall",stone:"concrete_wall_007",water:"dirty_tiles",tile:"square_tiled_wall",rust:"green_metal_rust",moss:"forest_ground_04",decay:"worn_cracked_plaster"},Km=Object.keys(Jm),q1=`
varying vec3 campusCoord;
`,Y1=`
  vec4 pCampus=vec4(transformed,1.0);
  #ifdef USE_INSTANCING
    pCampus=instanceMatrix*pCampus;
  #endif
  campusCoord=(modelMatrix*pCampus).xyz;
`,K1=`
  uniform vec4 lampPosition[10];
  uniform vec3 lampRGB[10];
  uniform float current;
  varying vec3 campusCoord;
`,J1=`
  vec3 nCampus=inverseTransformDirection(normal,viewMatrix);
  vec3 lightCampus=vec3(0.);
  for(int i=0;i<10;++i){
    vec3 dv=lampPosition[i].xyz-campusCoord;
    float inv=inversesqrt(dot(dv,dv)+.08);
    float fade=max(0.,inv-lampPosition[i].w);
    float lambert=max(.0,dot(nCampus,dv*inv));
    lightCampus+=lampRGB[i]*fade*(.17+.83*lambert);
  }
  float corner=mix(.48,1.,smoothstep(.0,.42,campusCoord.y)+max(nCampus.y,0.)*(1.-smoothstep(.0,.42,campusCoord.y)));
  outgoingLight=(outgoingLight+lightCampus*diffuseColor.rgb*current)*corner;
`;function Z1(s,e){return s.onBeforeCompile=t=>{Object.assign(t.uniforms,e.lightField),t.vertexShader=q1+t.vertexShader.replace("#include <project_vertex>",Y1+`
#include <project_vertex>`),t.fragmentShader=K1+t.fragmentShader.replace("#include <opaque_fragment>",J1+`
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>"campus-3",s}var qu=class{constructor(e){this.renderer=e,this.textures={},this.mats=new Map,this.models={},this.lightField={lampPosition:{value:Array.from({length:10},()=>new je(0,300,0,1))},lampRGB:{value:Array.from({length:10},()=>ut())},current:{value:1}},this.halo=Ym(0,3.7),this.shadow=Ym(.27,1.9),this.loader=new As}async load(e=()=>{}){if(this.ready)return;let t=0,i=2+Km.length*3,n=()=>e(++t/i),r=Km.flatMap(p=>["color","normal","rough"].map(async f=>{let y=await eo(()=>this.loader.loadAsync("assets/materials/"+Jm[p]+"-"+f+".jpg"));y.wrapS=y.wrapT=Mi,f==="color"&&(y.colorSpace=pt),y.anisotropy=4,this.textures[p+"-"+f]=y,n()}));r.push(eo(()=>this.loader.loadAsync("assets/art/horizon.webp")).then(p=>{p.colorSpace=pt,p.wrapS=Vn,p.repeat.x=4,this.sky=p,n()}));let a=eo(()=>new Vm().loadAsync("assets/models/school.glb")).then(p=>(n(),p)),[o]=await Promise.all([a,...r]),l={wood:this.mat("wood",16774639,.72,.04,{vertexColors:!0}),fabric:this.mat("",16777215,.76,.02,{vertexColors:!0}),bright:this.mat("",16777215,.4,.44,{vertexColors:!0}),emissive:new _t({vertexColors:!0})};l.wood.color.setRGB(1.08,1.6,1.86);let h=new ct({vertexColors:!0,roughness:.91,metalness:0,side:nt});h.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight*.38,vec3(.038,.046,.05));
#include <opaque_fragment>`)};let c=this.mat("",14868956,.887,.01,{vertexColors:!0});c.map=this.textures["plaster-color"],c.normalMap=this.textures["plaster-normal"],c.normalScale.setScalar(.086),l.hair=new ct({vertexColors:!0,color:11317161,roughness:.51,side:nt}),l.hair.onBeforeCompile=p=>{p.fragmentShader=p.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight=outgoingLight/(1.+outgoingLight*16.);
#include <opaque_fragment>`)},l.absent=h,l.uniform=c;for(let p of Object.values(l))p.side=nt;for(let p of o.scene.children){let f={};p.updateMatrixWorld(),p.traverse(v=>{if(!v.isMesh)return;let m=v.material,g=v.geometry.clone();g.applyMatrix4(v.matrixWorld);let x=/Wet hair|Wetted fibre|Tape oxide/.test(m.name)?"hair":/Absence|Matte void/.test(m.name)?"absent":/Shirt|Collar|Seams/.test(m.name)?"uniform":/Teak|Beech|Stained/.test(m.name)?"wood":m.metalness>.21?"bright":m.emissiveIntensity>0&&m.emissive.getHex()!==0?"emissive":"fabric",_=m.color.clone();x==="uniform"&&_.multiplyScalar(1.029),m.name==="Shadowed skin"&&_.setHex(6906455),x==="wood"&&_.setRGB(1.11,1.18,1.12).multiplyScalar(m.name==="Stained"?.4:m.name==="Beech"?1.22:1.02);let M=new Float32Array(g.attributes.position.count*3);for(let S=0;S<M.length;S+=3)_.toArray(M,S);g.setAttribute("color",new mt(M,3)),(f[x]??=[]).push(g)});let y=new lt;for(let[v,m]of Object.entries(f)){let g=lh(m),x=new Ae(g,l[v]);x.castShadow=x.receiveShadow=!0,y.add(x);for(let _ of m)_.dispose()}y.name=p.name,this.models[p.name]=y}let u=new Rr(this.renderer),d=new qm;this.env=u.fromScene(d,.035).texture,d.dispose(),u.dispose(),this.ready=!0}mat(e="",t=16777215,i=.79,n=.015,r={}){let a=JSON.stringify([e,t,i,n,r]);if(!this.mats.has(a)){let o=new ct({color:t,roughness:i,metalness:n,...r});e&&(o.map=this.textures[e+"-color"],o.normalMap=this.textures[e+"-normal"],o.roughnessMap=this.textures[e+"-rough"],o.normalScale.setScalar(e==="terrazzo"?.23:e==="plaster"?.4:.54)),this.mats.set(a,Z1(o,this))}return this.mats.get(a)}prop(e){let t=this.models[e];if(!t)throw Error("Missing Blender asset "+e);return t.clone()}},$1={...Os.ReflectorShader,name:"Stormwater",uniforms:{...Os.ReflectorShader.uniforms,noise:{value:null},rough:{value:null},time:{value:0},amount:{value:.6},rainfall:{value:0}},vertexShader:`uniform mat4 textureMatrix;
 varying vec4 vUv;varying vec3 wp;
 void main(){
   wp=(modelMatrix*vec4(position,1.)).xyz;
   vUv=textureMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,fragmentShader:`uniform sampler2D tDiffuse;uniform sampler2D noise;uniform sampler2D rough;
 varying vec4 vUv;varying vec3 wp;uniform float time;uniform float amount;uniform float rainfall;
 // Each impact sends two concentric wave fronts across a shallow patch of water.
 vec3 wavelet(vec2 ground,float seconds){
   vec2 cell=floor(ground);
   vec3 p=fract(vec3(cell.xyx)*vec3(.1031,.1030,.0973));
   p+=dot(p,p.yzx+33.33);
   p=fract((p.xxy+p.yzz)*p.zyx);
   vec2 d=fract(ground)-(.34+.32*p.xy);
   float len=length(d);
   float age=fract(.97*seconds+p.z);
   float ring=len-.334*age;
   float slope=cos(147.*ring)*exp(-abs(ring)*44.)*(1.-age)*smoothstep(0.,.083,age);
   return vec3(slope*d/(len+.005),max(0.,slope));
 }
 void main(){
   vec2 st=vUv.xy/vUv.w;
   vec2 distort=texture2D(noise,wp.xz*.59).xy-.5;
   float z=texture2D(rough,wp.xz*.2).r;
   vec2 ripple=texture2D(noise,wp.xz*.37+vec2(0.,time*.028)).xy-.5;
   float h=length(cameraPosition-wp);
   float fresnel=pow(1.-clamp(abs(normalize(cameraPosition-wp).y),0.,1.),2.);
   vec3 drop=vec3(0.);
   float exposed=smoothstep(1.81,2.76,wp.x)*(1.-smoothstep(5.,19.,h));
   if(exposed>0. && rainfall>.01){
     drop=(wavelet(wp.xz*1.89,time)+wavelet(wp.zx*2.3+6.23,time*1.27).yxz)*exposed*rainfall;
   }
   st+=distort*vec2(.028,.074)+ripple*vec2(.004,.009)+drop.xy*vec2(.033,.066);
   vec3 reflected=texture2D(tDiffuse,st).rgb*.55;
   reflected+=texture2D(tDiffuse,st+vec2(0.,.0035)).rgb*.225;
   reflected+=texture2D(tDiffuse,st-vec2(0.,.0035)).rgb*.225;
   float wet=(.27+fresnel*.67)*amount*clamp(1.8-z*1.7,.13,1.);
   gl_FragColor=vec4(reflected+drop.z*vec3(.087,.128,.158),wet);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
 }`};function Q1(s,e,t,i,n){let r=[0,320,610,960][s.settings.quality];if(!r)return;let a=new Os(new kt(i,n),{textureWidth:r,textureHeight:Math.round(r*.61),multisample:0,shader:$1,clipBias:.002});a.material.transparent=!0,a.material.depthWrite=!1,a.material.uniforms.noise.value=s.lib.textures["cement-normal"],a.material.uniforms.rough.value=s.lib.textures["stone-rough"],a.rotation.x=-de/2,a.position.set(e,.007,t),a.renderOrder=1,s.scene.add(a),s.mirror=a}var Dr=class{constructor(e,t){let i=new Ir({canvas:e,antialias:!0,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1});this.renderer=i,i.outputColorSpace=pt,i.toneMapping=br,i.shadowMap.type=Ul,this.camera=new xt(69,16/9,.042,170),this.camera.rotation.order="YXZ",this.settings=t,this.lib=new qu(i),this.film=new oh(i),this.resize()}resize(){let e=this.settings,t=innerHeight,i=innerWidth,n=[.7,.85,1,1][e.quality],r=Math.min(e.res||t*devicePixelRatio,e.res||2160),a=Math.min(r/t,4096/i)*n;this.renderer.getPixelRatio()!==a&&this.renderer.setPixelRatio(a),this.renderer.setSize(i,t,!1),this.renderer.shadowMap.enabled=e.quality>=1,this.film.resize(e.quality),this.camera.aspect=i/t,this.camera.fov=e.fov,this.camera.updateProjectionMatrix()}setup(e){let{scene:t,level:i,lib:n}=e;this.world=e,this.renderer.toneMappingExposure=1.14;let r=i==="base",a=i==="sky";t.background=new he(r?1122599:2307125),t.fog=new wa(r?1319207:5467771,r?.046:a?.014:.03),t.environment=n.env,t.environmentIntensity=r?.035:.078;let o=new Cs(12775164,4410696,.78),l=new tn(11591423,1.2);l.position.set(10,13,3);let h=new Rs(16774879,54,22,.455,.82,1.62);h.castShadow=!0,h.shadow.bias=-17e-5,h.shadow.normalBias=.022,h.shadow.camera.near=.12;let c=new Tn(16572595,.53,4.6,1.8);if(t.add(o,l,h,h.target,c),Object.assign(this,{moon:l,hemi:o,flash:h,fill:c}),this.applyQuality(),!r&&!e.state.set){let u=e.own(new Ji(119,72,64)),d=e.own(new Et({side:Nt,depthWrite:!1,uniforms:{tex:{value:n.sky},glow:{value:0},height:{value:a?-.184:i==="yard"?-.161:-.148}},vertexShader:"varying vec2 cord;void main(){cord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 cord;uniform float glow;uniform sampler2D tex;uniform float height;
         void main(){
           vec2 uv=vec2(cord.x*3.,clamp(.436+height+(cord.y-.5)*2.58,0.,1.));
           vec3 c=texture2D(tex,uv).rgb;
           c=mix(c,vec3(.009,.023,.038),smoothstep(.745,1.05,uv.y));
           c=mix(c,vec3(.047,.091,.119),.26+.51*(1.-smoothstep(.16,.61,uv.y)));
           gl_FragColor=vec4(c*(.916+glow*2.7),1.);
         }`})),p=new Ae(u,d);p.renderOrder=-4,t.add(p),e.sky=p}this.coneDir=ut(),this.makeRain()}applyQuality(){let e=this.settings.quality;if(this.resize(),!this.world)return;let{flash:t,world:i}=this;if(i.quality===e)return;i.quality=e,t.shadow.mapSize.setScalar([256,512,1024,2048][e]),t.shadow.map&&(t.shadow.map.dispose(),t.shadow.map=null),i.mirror&&(i.scene.remove(i.mirror),i.mirror.geometry.dispose(),i.mirror.dispose(),i.mirror=null);let n=i.level==="yard",r=i.level==="sky";i.state.set||Q1(i,n||r?14:0,-24,n||r?31:3.28,65)}makeRain(){let e=new Float32Array(46800),t=new Float32Array(15600),i=ft();for(let a=0;a<7800;a++){let o=a*6;e[o]=i()*54-27,e[o+1]=i()*23-7,e[o+2]=i()*68-34,e[o+3]=e[o]-.038,e[o+4]=e[o+1],t[a*2+1]=.135+i()*.23,e[o+5]=e[o+2]-.016}let n=new Ve;n.setAttribute("position",new mt(e,3)),n.setAttribute("trail",new mt(t,1));let r=new Et({uniforms:{time:{value:0},force:{value:.6},roof:{value:this.world.level==="sky"?1:0}},transparent:!0,depthWrite:!1,blending:Gi,vertexShader:`attribute float trail;uniform float time;uniform float roof;varying float a;
      void main(){
        vec3 p=position;
        float shift=mod(position.y+7.-time*12.1,23.);
        p.y=shift-7.+trail;p.z+=cameraPosition.z;p.x+=max(cameraPosition.x,8.)+sin(time*.87)*.58;
        float d=distance(p,cameraPosition);
        a=(p.x>1.73||p.x< -10.28||roof>.5&&p.x>1.)?clamp((35.-d)/26.,.0,1.):0.;
        if(d<1.1) a=0.;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,fragmentShader:`uniform float force;varying float a;
      void main(){gl_FragColor=vec4(.53,.73,.9,a*.143*force);}`});this.rain=new bs(n,r),this.rain.frustumCulled=!1,this.rain.visible=this.world.level!=="base",this.rain.renderOrder=4,this.world.scene.add(this.rain)}draw(e,t,i){let{world:n,camera:r,renderer:a,hemi:o,moon:l,flash:h,rain:c,fill:u}=this,d=n.level==="base",p=n.level==="sky",f=r.position.x>1.6,y=n.lib.lightField,v=i.power??1,m=i.bolt||0,g=i.rain??.76;a.toneMappingExposure=this.settings.bright*(i.scare?1.57:1.18),o.intensity=(d?.155:(p&&f?.79:.43)+m*1.8)*(.66+.34*v),l.intensity=d?0:(f?.62:.174)+m*3.2,i.daylight&&(o.intensity+=i.daylight*.67,l.intensity+=i.daylight*2.83);let x=r.getWorldDirection(ut());if(this.coneDir.lerp(x,t===0?1:1-Math.exp(-t*14)),this.coneDir.lengthSq()<.15&&this.coneDir.copy(x),h.position.copy(r.position).addScaledVector(x,-.025),h.position.y-=.13,h.target.position.copy(r.position).addScaledVector(this.coneDir,7),h.intensity=(i.torch?26:0)*(i.scare?.021:i.enemyDistance?He((i.enemyDistance-.31)/2.236,.055,1):1),u.position.copy(h.position),u.intensity=i.scare?.082:i.torch?.72:.21,n.mirror){let M=n.mirror;M.material.uniforms.time.value=i.rainClock??e,M.material.uniforms.rainfall.value=g,M.material.uniforms.amount.value=d?.42:p||n.level==="yard"?.85:.86,M.visible=r.position.x>-3.5||Math.abs(x.x)>.45}n.sky&&(n.sky.material.uniforms.glow.value=m,n.sky.position.copy(r.position)),n.lib.downpour&&(n.lib.downpour.value=i.rainClock??e),c.material.uniforms.time.value=i.rainClock??e,c.material.uniforms.force.value=g,c.geometry.setDrawRange(0,[4e3,7200,11800,15600][this.settings.quality]),y.current.value=v*.64;let _=n.lamps;for(let M of _)M.dist=M.pos.distanceToSquared(r.position)/(M.radius*M.radius);_.sort((M,S)=>M.dist-S.dist);for(let M=0;M<10;M++){let S=_[M];if(!S){y.lampRGB.value[M].setScalar(0);continue}y.lampPosition.value[M].set(S.pos.x,S.pos.y,S.pos.z,1/S.radius),y.lampRGB.value[M].copy(S.color).multiplyScalar(S.weak&&this.settings.flash&&Math.sin(e*31+S.pos.z)>.86?.18:1)}for(let M of n.flares){let S=r.position.distanceTo(M.position);M.visible=S<30,M.visible&&(M.material.opacity=(.16+Math.min(.23,1/S))*v)}this.settings.blur&&i.turn>.025?a.domElement.style.filter="blur("+Math.min(2,i.turn*4)+"px)":a.domElement.style.filter&&(a.domElement.style.filter=""),this.film.expose(n.scene,r,e,this.settings.bright*(i.scare?1.32:.91),i.panic||0,i.focus,i.warmth)}};var Nr=de/2,ev=[["圖書館","暑期借閱辦法","暑假期間每人限借五冊","聲音資料帶請於館內試聽","借用時需出示學生證","遺失證件請向櫃檯登記"],["訓育組","校慶特別節目","六月十八日　晚上七時","廣播社　錄音社　聯合製作","校園聲音地圖　首播","歡迎各班同學收聽"],["學務處","失物招領","紅色長柄雨傘　壹支","綠色帆布書包　壹只","隨身聽耳機　　壹副","請至警衛室說明特徵"],["衛生組","值日生工作表","抹布用畢請洗淨擰乾","門窗上鎖　電燈關閉","板溝與地面保持整潔","本週進行整潔比賽"],["校刊社","畢業特刊徵稿","我們一起聽過的聲音","來稿請附班級及姓名","圖片原稿將於六月退回","書面意見可投編輯箱"],["輔導室","午休開放時間","每週二、四　午休開放","可以自己來　也能帶朋友","如果一時說不出口","也可以先寫在紙上"],["總務處","設備維修通知","六月二十一日　下午四時","舊校舍部分線路待檢修","文件調閱請洽總務處","錄音設備請提早歸還"],["教務處","期末考日程表","第一日　國文　物理　地理","第二日　數學　英文　歷史","第三日　生物　三民主義","座位表另行公佈"],["錄音社","夏日採集行動","把身邊的聲音帶回來","錄下人聲前，請先問過對方","歡迎提供新的採集地點","社辦　圖書大樓三樓"],["合作社","期末盤點公告","六月二十九日進行盤點","當日下午停止營業","玻璃空瓶請於中午前歸還","暑期營業時間另行通知"],["體育組","班際籃球決賽","賽事遇雨順延一週","參賽同學請至器材室","歸還號碼衣與碼錶","場地清潔請各班協助"],["攝影社","六月作品展","題目　放學以後","作品展示於活動中心","底片與相紙請分開存放","每週三下午社團時間"]],Zm=[["#d1d1b3","#1f4947"],["#dbcaa2","#803d31"],["#c9d5cd","#243944"],["#cbb89a","#492d26"],["#ccd9d8","#38445e"],["#e2cfb6","#704230"]],Zn=(s,e,t,i,n,r,a="center",o="Ming",l=800)=>{s.textAlign=a,s.textBaseline="middle",s.font=n+"px "+o+",serif",s.fillStyle=r,s.fillText(e,t,i,l)};function Qm(s,e=2367515){return new ct({map:s,emissive:e,emissiveMap:s,roughness:.914,side:nt})}function tv(s){return s.lib.leaflets?s.lib.leaflets:s.lib.leaflets=ev.map(([e,t,...i],n)=>{let[r,a]=Zm[n%Zm.length],o=ft(108+n),l=Vt(320,456,(h,c,u)=>{h.fillStyle=r,h.fillRect(0,0,c,u);for(let p=0;p<4160;p++)h.fillStyle=o()>.46?"#fff8d813":"#42341f10",h.fillRect(c*o(),u*o(),o()*7,1+o()*1.4);if(h.strokeStyle=a,h.lineWidth=1.9,h.strokeRect(13,14,c-26,u-28),n%2===0&&h.strokeRect(18,19,c-36,u-38),h.fillStyle=a,h.fillRect(27,28,c-54,37),Zn(h,"青 川 高 中　　"+e,160,47,19,r),Zn(h,t,160,101,34,a,"center","Ming",252),h.fillRect(34,124,252,2),[1,4,8].includes(n))for(let p=0;p<74;p++){let f=5+(31-3*Math.cos(p*.6))*Math.sin(de*p/74)*(.19+o());h.fillRect(41+p*3.24,191-f,2,f*2)}else if([2,10,11].includes(n)){h.strokeStyle=a,h.lineWidth=3,h.beginPath(),h.arc(159,186,41,0,Ht),h.stroke();for(let p of[-1,1])h.beginPath(),h.arc(159+p*56,186,38,p===1?de*.67:-de*.33,p===1?de*1.33:de*.33),h.stroke();h.fillRect(118,185,82,3),h.fillRect(158,146,3,82)}else{h.lineWidth=1;for(let p=0;p<6;p++)h.fillRect(34,144+16*p,252,1);for(let p=0;p<8;p++)h.fillRect(34+p*36,144,1,81);for(let p=0;p<12;p++)Zn(h,["○","甲","乙","△","◎","自"][p%6],52+36*(p%6),168+32*(p>5),11,a)}i.forEach((p,f)=>Zn(h,p,33,266+f*30,17,a,"left","Ming",254)),Zn(h,"中華民國九十三年六月",34,406,14,a,"left"),h.save(),h.translate(254,388),h.rotate(-.09),h.strokeStyle="#973524aa",h.lineWidth=3,h.strokeRect(-25,-25,50,50),Zn(h,"青川",0,-10,20,"#973524ba","center","Kai"),Zn(h,"高中",0,11,20,"#973524ba","center","Kai"),h.restore();let d=h.createLinearGradient(0,211,0,239);for(let[p,f]of[[0,"#fff0"],[.35,"#543d2412"],[.39,"#61442729"],[.47,"#fff3"],[1,"#fff0"]])d.addColorStop(p,f);h.fillStyle=d,h.fillRect(0,211,c,28)});return Qm(l)})}function ef(s,e,t,i,n){let r=Math.cos(i),a=tv(s),l={read:0,guard:2,shop:9,counsel:5,nurse:5,office:7,studio:1,sports:10,club:8,press:4,photo:11,aerial:6}[n]??(n.codePointAt(0)*17+Math.floor(-t/9))%12,h=ft(l+97);s.box("frame",e,1.722,t,2.739,1.44,.047),s.box("sid",e,1.722,t+r*.027,2.663,1.36,.022);for(let c=0;c<7;c++){let u=(c-3)*.352,d=e+u*r,p=1.722+h()*.162,f=(h()-.5)*.17;if(c===3)continue;let y=c<3?c:c-1;s.plane(a[(l+y*5%12)%12],d,p,t+r*.043,.303,.433,i,0,f);for(let v=0;v<2;v++)s.oval(v?"bronze":"red",d+(.105-.209*v)*r,p+.185+.082*(1-v*2)*f,t+r*.052,.011,.011,.011);(c===1||c===6)&&(s.plane(a[(l+8+y)%12],d+.027*r,p-.396,t+r*.046,.232,.331,i,0,.15-.32*h()),s.oval("red",d+.027*r,p-.245,t+r*.053,.01,.01,.01))}s.sign(n==="press"?"青  川  校  刊":"公  佈  欄",e,2.258,t+r*.047,.94,.185,i,"cream")}function tf(s,e,t){let i=s.lib;if(i.chalk??=new Map,!i.chalk.has(e)){let n=Vt(2048,576,(r,a,o)=>{let l=ft(841+e.charCodeAt(0)),h="#dadcce",c="#dfcc85",u="#df998b";r.fillStyle="#193d36",r.fillRect(0,0,a,o),r.lineCap="round";for(let g=0;g<142;g++){r.lineWidth=12+l()*64,r.strokeStyle=l()>.46?"#fefcdf06":"#051d1f19";let x=l()*a,_=l()*o;r.beginPath(),r.moveTo(x,_),r.quadraticCurveTo(x+88,_-28,x+l()*240,_+l()*93),r.stroke()}let d=(g,x,_,M=43,S=h)=>Zn(r,g,x,_,M,S,"left","Kai",640);function p(g,x,_,M,S=h,k=2){r.strokeStyle=S,r.lineWidth=k,r.beginPath(),r.moveTo(g,x),r.lineTo(_,M),r.stroke()}let f=e==="207"||e==="208",y=e==="music",v=e==="art";if(d(f?"校 慶 週　／　最後收件日":y?"Ｄ　Ａ　Ｆ　Ｅ　｜　休止":v?"素描作業　｜　負空間":e==="studio"?"錄音中　　請勿進入":"青川高中　九十二學年度",72,69,46,c),p(65,107,656,104,c,3.2),f){d("一　畢業特刊　今天截止",72,169,37),d("二　班際籃球賽　雨天順延",72,241,37),d("三　掃完地記得關電扇。",72,315,37),d("放學後，不要一個人留下。",127,460,42,u),p(116,492,606,488,u,2.6),p(762,118,1341,118),p(762,140,1341,140),p(762,162,1341,162),p(762,184,1341,184),p(762,206,1341,206);for(let g=0;g<8;g++){let x=790+g*69,_=118+[2,4,5,1,3,4,5,7][g]*11;r.fillStyle=h,r.beginPath(),r.ellipse(x,_,13,8,-.33,0,Ht),r.fill(),p(x+11,_,x+11,_-57,h,2.6)}d("排練　／　星期五午休",843,291,40),d("帶　　笛子、樂譜",911,357,36,c)}else if(y||e==="studio"){for(let g=0;g<2;g++)for(let x=0;x<5;x++)p(77,170+x*34+g*210,1416,170+x*34+g*210);d(y?"記得留白":"輸入　　輸出",1005,92,43)}else d(v?"兩人共用一張桌子。":"實作課程　　第四週",77,192,41),d(v?"把你看不見的東西畫出來。":"第一節　分組討論",77,267,38),d(v?"限時一分鐘。":"第二節　上臺報告",77,333,38),p(773,383,1423,383),p(811,82,811,471),p(811,383,1118,107,c,3),p(1118,107,1357,383,c,3),p(1118,107,1118,383);p(1547,18,1545,546,"#d8dccaac",3.5),d("九十三年　六月十八日",1592,71,40),d("星期五　　雨",1592,136,38),p(1578,181,2009,178),d("值日生",1592,236,42,c),d(e==="208"?"１４　　１５":"２６　　２７",1673,309,50),p(1581,369,2014,369),d(e==="207"?"請假　２７":"離開請關燈",1592,436,41,u);for(let g=0;g<51500;g++)r.fillStyle=l()>.21?"#06241f4e":"#e7e2bb22",r.fillRect(a*l(),o*l(),l()*2.86,.9+l())});i.chalk.set(e,Qm(n,3618349))}s.plane(i.chalk.get(e),-6.21,1.75,t-4.745,5.341,1.52)}function nf(s){let e=s.lib;if(e.rainPane)return e.rainPane;let t=s.lib.mat("",9678259,.156,.233,{transparent:!0,opacity:.241,depthWrite:!1,side:nt}),i=t.onBeforeCompile;return e.downpour={value:0},t.onBeforeCompile=function(n){i.call(this,n),n.uniforms.stormT=e.downpour,n.fragmentShader=n.fragmentShader.replace("#include <common>",`
    #include <common>
    uniform float stormT;
    vec3 grainOnPane(vec2 p){
      vec3 v=fract(p.xyx*vec3(.15261,.13711,.14733));
      v+=dot(v,v.yzx+13.19);
      return fract((v.xxy+v.yzz)*v.zyx);
    }
    vec2 bead(vec2 uv,float speed){
      float lane=floor(uv.x);
      float t=stormT*speed*(.43+.22*sin(lane*5.047));
      uv.y+=t+sin(t*4.276+lane)*.132;
      vec3 r=grainOnPane(floor(uv));
      vec2 v=fract(uv)-.5+(r.xy-.5)*.711;
      float rad=.035+.111*r.z;
      float w=length(v*vec2(1.,.78))/rad;
      float a=(1.-smoothstep(.79,1.,w))*smoothstep(.21,.41,r.z);
      return vec2((.1+smoothstep(.08,.9,-v.y/rad))*a,a);
    }
   `).replace("#include <opaque_fragment>",`
    float prox=1.-smoothstep(2.1,9.9,distance(campusCoord,cameraPosition));
    if(prox>.0){
      vec2 pos=campusCoord.zy;
      vec2 water=bead(pos*vec2(34.,21.),.0)+bead(pos*vec2(12.,3.6),1.18)*.95;
      vec2 damp=pos*vec2(13.,1.);
      damp.y+=stormT*.181;
      float strand=abs(fract(damp.x+.026*sin(damp.y*35.))-.5);
      float trail=(1.-smoothstep(.0,.049,strand))*grainOnPane(vec2(floor(damp.x),.0)).z;
      diffuseColor.a+=prox*(water.y*.34+trail*.19);
      outgoingLight+=prox*(water.x+trail*.21)*vec3(.24,.32,.387);
    }
    #include <opaque_fragment>`)},t.customProgramCacheKey=()=>"painted-rain-pane-2",e.rainPane=t}function iv(s){let e=s.lib;if(e.stains)return e.stains;let t=ft(613),i=Vt(512,768,(n,r,a)=>{let o=n.createLinearGradient(0,0,0,a);o.addColorStop(0,"#2a322dde"),o.addColorStop(.16,"#48504168"),o.addColorStop(.32,"#403d3014"),o.addColorStop(.74,"#4c453500"),o.addColorStop(1,"#30342503"),n.fillStyle=o,n.fillRect(0,0,r,a),n.globalCompositeOperation="source-over";for(let l=0;l<540;l++){let h=t()*r,c=(.025+.95*Math.pow(t(),4))*a;n.strokeStyle=["#36312215","#363e2912","#56583316","#242a2019"][l%4],n.lineWidth=1+18*t()**4,n.beginPath(),n.moveTo(h,0);for(let u=0;u<18;u++)h+=t()*5-2.5,n.lineTo(h,(u+1)*c/18);n.stroke()}for(let l=0;l<7670;l++)n.fillStyle=l%2?"#25261932":"#c2bb8b14",n.fillRect(t()*r,t()**3*a,t()*5,t()*5);n.globalCompositeOperation="destination-out";for(let l=0;l<19500;l++)n.fillStyle="#0005",n.fillRect(t()*r,t()*a,t()*5,t()*4);for(let l of[-1,1]){let h=n.createLinearGradient(l===1?0:r,0,l===1?r*.14:r*.86,0);h.addColorStop(0,"#000"),h.addColorStop(1,"#0000"),n.fillStyle=h,n.fillRect(0,0,r,a)}});return e.stains=new _t({map:i,transparent:!0,depthWrite:!1,opacity:.56,polygonOffset:!0,polygonOffsetFactor:-1})}function $m(s){let e=s.lib;if(e.carpet)return e.carpet;let t=ft(1697),i=Vt(448,448,(n,r,a)=>{for(let o=0;o<107;o++){n.save(),n.translate((t()+t())*r*.5,(t()+t())*a*.5),n.rotate(t()*Ht);let l=.24+t()*.79;n.scale(l,l),n.fillStyle=["#7b5530","#876231","#5d5e36","#503625","#374629"][o%5],n.shadowColor="#0a100bc6",n.shadowBlur=3,n.shadowOffsetY=2,n.beginPath(),n.moveTo(-13,0),n.quadraticCurveTo(1,-11,12,0),n.quadraticCurveTo(1,7,-13,0),n.fill(),n.strokeStyle="#bd935991",n.lineWidth=1,n.beginPath(),n.moveTo(-16,0),n.quadraticCurveTo(-2,-2,11,0),n.stroke(),n.restore()}});return e.carpet=new ct({map:i,transparent:!0,depthWrite:!1,roughness:.411,side:nt})}function sf(s){let e=ft(s.level.charCodeAt(0)*29),t=iv(s);for(let i=0;i<12;i++){let n=-i*5;if(s.plane(t,1.256,2.413,n,.572,1.739,-Nr),s.plane(t,1.485,.519,n+.279,.431,1.036,0,0,de),s.plane(t,1.485,2.396,n+.268,.437,1.734),s.open||s.plane(t,1.459,.496,n-2.523,4.48,.963,-Nr),!s.under){let r=s.open?1.78:1.181;if(i%3!==1&&s.plane($m(s),r,.015,n-.839-e()*.965,1.216,2.015,0,-Nr,e()*.314),s.yard){s.plane($m(s),6.92+e()*21,.021,n-1.984,4.123,3.91,0,-Nr,e()*de),s.box("iron",1.986,-.004,n-2.492,.212,.019,4.971,0,!1);for(let a=0;a<35;a++)s.box("dark",1.986,.006,n-a*.1423-.064,.171,.008,.022,0,!1)}}for(let r of[1.46,2.86])if(i%3===1){s.bar("al",1.21,r,n,1.21,r+.047,n,.066);for(let a of[-1,1])s.box("iron",1.242,r+.024,n+.093*a,.052,.046,.061)}i%3===0&&s.sign(s.under?"B1":s.roof?"RF":{yard:"G",east:"2F",books:"3F",care:"1F"}[s.level],1.472,1.61,n+.275,.245,.168,0,"green")}for(let i=0;i<6;i++){let n=-i*10-5;s.plane(t,-1.672,2.788,n,3.974,.862,Nr),s.plane(t,-10.109,.576,n-1.365,4.298,.973,Nr),s.plane(t,-4.96,.54,n+4.907,3.515,.971,de,0,de),s.plane(t,-7.7,.54,n-4.907,2.88,.963,0,0,de)}}var ge=(s,e)=>[s,e],Ct={yard:{name:ge("校門與操場","School grounds"),code:"G",rooms:["guard","shop","sports","art","hall","service"]},care:{name:ge("行政大樓","Administration"),code:"1F",rooms:["nurse","counsel","office","copy","records","wash"]},east:{name:ge("東教學樓","East wing"),code:"2F",rooms:["207","208","lab","music","wc","studio"]},books:{name:ge("圖書大樓","Library wing"),code:"3F",rooms:["read","stack","press","photo","av","club"]},base:{name:ge("舊校舍地下室","Old basement"),code:"B1",rooms:["power","store","pump","print","vault","booth"]},sky:{name:ge("頂樓天臺","Roof terrace"),code:"RF",rooms:["hut","weather","relay","garden","work","aerial"]}},At={gate:ge("校門口","Front gate"),track:ge("操場","Running track"),tree:ge("榕樹下","Banyan tree"),court:ge("籃球場","Basketball court"),guard:ge("警衛室","Guard room"),shop:ge("合作社","School store"),sports:ge("體育器材室","PE store"),art:ge("美術教室","Art room"),hall:ge("活動中心","Assembly hall"),service:ge("工友室","Caretaker"),nurse:ge("保健室","Infirmary"),counsel:ge("輔導室","Counseling"),office:ge("教師辦公室","Faculty office"),copy:ge("影印室","Copy room"),records:ge("學務處","Student affairs"),wash:ge("西側廁所","West restroom"),207:ge("二年七班","Class 2-7"),208:ge("二年八班","Class 2-8"),lab:ge("自然教室","Science lab"),music:ge("音樂教室","Music room"),wc:ge("東側廁所","East restroom"),studio:ge("廣播室","PA studio"),read:ge("圖書閱覽室","Reading room"),stack:ge("藏書室","Book stacks"),press:ge("校刊社","School paper"),photo:ge("暗房","Darkroom"),av:ge("視聽教室","AV room"),club:ge("錄音社","Recording club"),power:ge("配電室","Switch room"),store:ge("總務倉庫","Supply room"),pump:ge("幫浦室","Pump room"),print:ge("舊印刷室","Print shop"),vault:ge("檔案室","Archives"),booth:ge("舊播音間","Old booth"),hut:ge("頂樓值班室","Roof office"),weather:ge("氣象觀測室","Weather station"),relay:ge("中繼機房","Relay room"),garden:ge("園藝社","Garden club"),work:ge("維修間","Workshop"),aerial:ge("天線控制室","Aerial control"),tank:ge("水塔","Water tank"),mast:ge("天線塔","Radio mast"),bench:ge("天臺長椅","Roof bench"),stairs:ge("樓梯間","Stairwell"),corridor:ge("外廊","Corridor")},hh={},Bs={};for(let[s,e]of Object.entries(Ct))e.rooms.forEach((t,i)=>{hh[t]=s,Bs[t]=[-5.91,-5-i*10]});var Yu={gate:[-1.03,4.065],track:[9.4,-16.5],tree:[23,-8],court:[16.6,-42],tank:[8,-17],mast:[18,-46],bench:[10,-34]};for(let[s,e]of Object.entries(Yu))hh[s]=["tank","mast","bench"].includes(s)?"sky":"yard",Bs[s]=e;var rf=(s,e,t)=>t>0||t<-60?s==="yard"&&t>0?"gate":"stairs":e<-1.62?Ct[s].rooms[Math.max(0,Math.min(5,Math.floor(-t/10)))]:e>1.7&&s==="yard"?t<-29?"court":t>-13?e>13?"tree":"gate":"track":e>1.7&&s==="sky"?t<-40?"mast":t<-26?"bench":"tank":"corridor",nv={a:ge("靠近前門的木桌","desk by the front door"),b:ge("最裡面的窗邊","far window"),c:ge("後門旁的綠櫃","cabinet by the back door"),d:ge("後方牆上","back wall"),e:ge("前方佈告欄","noticeboard"),f:ge("門外走廊","corridor outside"),g:ge("西北角地面","northwest corner, low down"),h:ge("靠窗的長椅","window bench")};function ti(s){let[e,t="a"]=s.split("."),[i,n]=Bs[e];if(Yu[e]){let h="abcdefgh".indexOf(t);return e==="gate"?{room:e,level:"yard",slot:t,x:-1.03,y:.851,z:4.065,yaw:Math.PI/2}:{room:e,level:hh[e],slot:t,x:i+[0,1.8,-1.8,3.6,-3.6,.65,-.65,2.5][h],y:h>4?.055:.817,z:n+(h>4?1.8:0),yaw:0}}let[r,a,o,l]={a:[-4.31,.844,4.21,Math.PI],b:[-9.54,.982,0,Math.PI/2],c:[-4.14,.982,-4.28,0],d:[-7.02,1.56,-4.83,0],e:[-7.51,1.55,4.82,Math.PI],f:[-1.48,1.36,1.09,Math.PI/2],g:[-9.36,.043,-3.98,0],h:[-9.46,.475,2.49,Math.PI/2]}[t];return{room:e,level:hh[e],slot:t,x:r,y:a,z:n+o,yaw:l}}var zs=(s,e)=>{let t=ti(s);return Ct[t.level].code+"  "+At[t.room][e]+(Yu[t.room]?"":" · "+nv[t.slot][e])};function io(s,e=!1){return s==="yard"&&!e?{x:.15,z:5.65,yaw:.161,pitch:-.091}:{x:.04,z:e?-60.72:1.09,yaw:e?Math.PI:0,pitch:-.035}}function sv(s,e,t){let i=[s.m.stone,s.m.plain,s.m.sid,s.m.cement,s.m.dark],n=s.lib.mat("",1979709,.47,.44),r=-31;for(let o=0;o<14;o++){let l=r+o*7.9;for(let h of[-1,1]){let c=h>0?16+t()*13:-76-t()*14,u=3+Math.floor(t()*7),d=u*3.01,p=i[t()*5|0],f=e+d;s.box(p,l,e+d/2,c,7.798,d,9.1,0,!1,5.2),s.box("stone",l,f,c,8.094,.362,9.392,0,!1);let y=c-4.58*h;for(let v=0;v<u;v++){let m=e+1.67+v*3.01;s.box("dark",l,m-1.324,y,7.79,.161,.473,0,!1);for(let g=0;g<3;g++){let x=l+(g-1)*2.35;s.box("iron",x,m,y,2.034,1.83,.129,0,!1);for(let _ of[-1,1]){let M=t()>.849;s.box(M?t()>.7?"weak":"yellow":n,x+_*.461,m,y-.082*h,.889,1.64,.077,0,!1)}}if(v>1&&v%3===1){s.box("sid",l+1.12,m-.921,y-.803*h,5.013,.19,1.743,0,!1);for(let g=0;g<6;g++)s.box("iron",l-1.25+g*.951,m-.418,y-1.584*h,.044,1.06,.049,0,!1);for(let g=0;g<2;g++)s.box("al",l+1.12,m-.343+g*.393,y-1.584*h,4.855,.04,.072,0,!1)}}o%3===1&&s.box("sid",l+1.566,f+1.384,c,3.215,2.622,5.929,0,!1),o%2===0&&s.model("Urn",l-2.231,f+.117,c-1.913,de,2.411,!1),s.bar("iron",l,f,c,l,f+4.071,c,.037);for(let v=0;v<2;v++)s.bar("al",l-.622,f+3.705+v*.222,c,l+.622,f+3.705+v*.222,c,.021)}}let a=[[`文
具`,.161],[`洗
衣`,8.23],[`鐘
錶`,16.112],[`自
助
餐`,23.85]];for(let[o,l]of a)s.box("iron",l,e+5.87,13.902,1.229,3.996,.48,0,!1),s.sign(o,l,e+5.87,13.612,1.16,3.88,de,l>10?"red":"cream"),s.box("iron",l,e+6.73,16.829,.101,.104,6.021,0,!1)}function rv(s,e){let t=s.lib.mat("",1514782,.54,.1),i=(n,r)=>{s.bar("cement",n,e,r,n,e+10.391,r,.164);for(let a=0;a<3;a++){let o=e+8.28+a*.873;s.bar("iron",n-1.312,o,r,n+1.312,o,r,.042);for(let l of[-1,1]){s.bar("iron",n,o-.634,r,n+l*1.113,o,r,.025);for(let h=0;h<3;h++)s.bar("al",n+l,o+h*.088,r,n+l,o+.061+h*.088,r,.075)}}s.bar("al",n+.402,e+5.484,r,n+.402,e+6.521,r,.372),s.bar("iron",n+.402,e+6.52,r,n+.402,e+6.645,r,.414);for(let a=0;a<6;a++)s.bar(a%2?"black":"yellow",n,e+.15+a*.263,r,n,e+.383+a*.263,r,.167)};for(let n of[-12.12,27.98])for(let r=0;r<5;r++){let a=-69+r*20;if(i(n,a),r!==4)for(let o=0;o<5;o++){let l=n+(o%2?1:-1),h=e+8.533+Math.floor(o/2)*.873,c=u=>h-(.571+.124*o)*Math.sin(u*de);for(let u=0;u<12;u++)s.bar(t,l,c(u/12),a+u*20/12,l,c((u+1)/12),a+(u+1)*20/12,.018)}}}function av(s,e){for(let t=1;t<4;t++){let i=t*3.617;s.box("decay",-5.973,i+1.915,-30,8.55,3.617,60.668,0,!1,3.721),s.box("stone",0,i+3.617,-30,3.669,.313,61.107,0,!1,4),s.box("tile",1.527,i+.621,-30,.251,1.074,60.722,0,!1),s.box("stone",1.511,i+1.159,-30,.318,.087,60.762,0,!1),s.box("al",1.533,i+1.435,-30,.051,.043,60.615,0,!1);for(let n=0;n<12;n++){let r=-5*n;s.box("stone",1.478,i+1.784,r,.438,3.67,.532,0,!1),s.box("iron",-1.66,i+1.763,r-2.51,.129,1.698,4.606,0,!1);let a=e()>.733;for(let o=0;o<5;o++)s.box(a?n%3===0?"yellow":"weak":"glass",-1.557,i+1.763,r-.738-o*.89,.065,1.579,.837,0,!1),s.bar("al",1.54,i+1.142,r-.73-o*.89,1.54,i+1.43,r-.73-o*.89,.016);s.box("iron",-1.506,i+2.137,r-2.516,.062,.048,4.678,0,!1),n%4===2&&(s.bar("pip",1.829,i,r+.079,1.829,i+3.651,r+.079,.092),s.model("AirCon",1.79,i+2.086,r-1.531,de/2,1.14,!1)),n%2===t%2&&s.box("lit",.386,i+3.303,r-2.6,1.281,.067,.136,0,!1)}}for(let t=0;t<4;t++){let i=-34.477-t*4.211;s.box("stone",1.804,13.064,i,.26,2.643,2.647,0,!1),s.sign("青川高中"[t],1.946,13.066,i,2.692,2.609,de/2,"brass")}}function ov(s,e){let t=e+11.67,i=-29;s.box("cement",31,t-.766,i,4.412,1.215,152,0,!1,5.08);for(let r of[29.51,32.44])s.box("stone",r,t-.229,i,.31,.51,152,0,!1),s.bar("iron",r,t+.473,47,r,t+.473,-105,.041);for(let r of[30.38,31.62])s.box("iron",r,t-.074,i,.089,.137,152,0,!1);for(let r=0;r<9;r++){let a=-87+r*15.5;s.box("stone",31,e+5.124,a,1.533,10.254,2.273,0,!1),s.box("stone",31,e+9.845,a,3.954,1.189,2.512,0,!1),s.bar("iron",33.115,t,a,33.115,t+6.117,a,.078),s.bar("iron",33.115,t+5.283,a,30.871,t+5.283,a,.041)}s.bar("iron",31,t+5.228,46,31,t+5.228,-102,.021);let n=s.train=new lt;for(let r=0;r<3;r++){let a=s.lib.prop("Railcar");a.position.z=-19.716*r,a.traverse(o=>{o.castShadow=!1}),n.add(a)}n.position.set(31,t,-114),n.visible=!1,s.scene.add(n)}function af(s){let e={east:-3.65,books:-7.26,sky:-10.92}[s.level]??0,t=ft(718);s.yard&&av(s,t),(s.open||s.settings.quality>0)&&sv(s,e,t),rv(s,e),s.under||ov(s,e)}function Ku(s){if(!s.w.train)return;let e=s.w.train;e.visible=!0,e.position.z=-122,s.nextTrain=135+Math.random()*147}var dt=de/2,lv=["207","208","lab","music","av","art","studio","hall"];function Ju(s,e,t){let{rand:i}=s,n=(m,g,x,_=0,M=1,S=0)=>s.model(m,g,S,t+x,_,M),r=(m,g,x=0,_="Computer",M=1)=>{let S=Math.abs(Math.sin(x))>.5;s.furniture("Teacher",m,t+g,S?.68:1.36,S?1.36:.68,x),_&&n(_,m,g,x,M,.844),n("Chair",m+.777*Math.sin(x),g+.777*Math.cos(x),x+.24)},a=(m,g,x=0,_="Books")=>{let M=Math.abs(Math.sin(x))>.5;s.furniture(_,m,t+g,M?.36:1.36,M?1.36:.374,x)},o=(m,g,x=0)=>s.furniture("Cooler",m,t+g,.64,.68,x),l=(m,g,x)=>s.locker(m,t+g,x),h=(m,g,x=0)=>s.furniture("Seat",m,t+g,.547,.51,x),c=(m,g,x=1,_=0)=>{let M=.682*x;s.box(10056787,m,_+M*.433,t+g,M,M*.867,.62*x),s.box(7627594,m,_+M*.433,t+g,.094,M*.873,.627*x),s.box(14341035,m+.133,_+M*.468,t+g+.314*x,.123,.104,.006),_||(s.solid(m,t+g,M,.62*x,"furniture"),s.shade(m,t+g,1.287*x,1.11*x))},u=(m,g,x=0,_=0)=>{s.furniture("Sideboard",m,t+g,1.48,.64,x),n("Cassetter",m,g,x,1.12,.984),_&&n("Reel",m,g,x,.94,1.44)},d=(m,g)=>{s.box("iron",m,1.165,t+g,.934,2.33,.562);for(let x=0;x<4;x++)n("Cassetter",m,g+.157,x%2===1?.017:0,1.15,.18+.516*x);s.solid(m,t+g,.945,.66),s.shade(m,t+g,1.711,1.31)},p=(m,g,x,_=0,M=1.974,S=2.452)=>s.sign(m,g,M,t+x,S,.71,_,"board"),f=(m,g,x=1)=>{n("Planter",m,g,i()*6,x),s.shade(m,t+g,.971,.971)},y=(m,g)=>{s.bar("al",m,0,t+g,m,3.392,t+g,.122);for(let x=0;x<4;x++)s.bar("iron",m,.16+.9*x,t+g,m,.236+.9*x,t+g,.15)},v=(m,g="cream")=>s.sign(m,-9.989,1.911,t-4.47,.721,1.111,dt,g);if(!s.under&&["207","208","lab","art","office","shop","counsel","read","guard","hall","music","nurse","service"].includes(e)){let m=s.lib.prop("BoxFan"),g=-6.034;s.bar("iron",g,2.778,t,g,3.298,t,.039),m.position.set(g,2.77,t),m.rotation.y=t*.78,s.scene.add(m);let x=["207","nurse","art","office","hall","music"].includes(e);s.motors.push((_,M)=>{!s.settings.quality||Math.abs(s.stage.camera.position.z-t)>18||(m.rotation.y-=_*(x&&s.lib.lightField.current.value>.42?1.717:.047),m.rotation.z=.007*Math.sin(M*4))})}if((e==="guard"||e==="office")&&(n("SchoolPhone",-1.493,-4.55,dt,.95,1.024),s.sign("卡 式 公 用 電 話",-1.59,1.933,t-4.55,.677,.167,dt,"green")),["counsel","records","vault","booth","207","studio"].includes(e)&&n("Intercom",-1.58,4.548,dt,1.135,1.226),lv.includes(e)){s.box("wood",-6.21,1.752,t-4.831,5.551,1.672,.088),s.box(2309942,-6.21,1.752,t-4.777,5.361,1.543,.042),s.box("al",-6.21,.937,t-4.676,5.533,.061,.231);for(let m=0;m<5;m++)s.box("white",-5.4+i(),.989,t-4.631,.071,.02,.018,i()*3);s.box(8672067,-4.715,1.023,t-4.65,.151,.096,.084),tf(s,e,t),s.sign("禮　義　廉　恥",-6.219,3.049,t-4.879,3.426,.482,0,"cream")}if(["guard","service","hut"].includes(e)){r(-6.26,.68,0,"Computer"),s.furniture("Sideboard",-5.07,t-.274,.63,1.466,dt),n("Thermos",-5.14,-.832,dt,.92,.98),n("Phone",-5.01,-.38,dt,1,.98),n("Fan",-5.05,.201,dt,.8,.98),h(-5.1,1.684,de),h(-5.871,1.684,de),u(-6.512,-3.233),l(-2.205,1.65,-dt),o(-2.24,3.94,-dt),f(-8.674,4.193),n("Bag",-9.39,2.882,dt,1,.47),n("Folded",-2.273,-1.83,0,1.008),p(e==="guard"?"離校請登記　｜　夜間值勤表":"鑰匙借用　請填歸還日期",-6.003,-2.065,0,1.657,2.34),s.box("frame",-5.98,1.654,t-2.138,2.38,.792,.072);for(let m of[-7.119,-4.829])s.bar("iron",m,0,t-2.143,m,1.607,t-2.143,.028);v(`服
務
第
一`,"red")}else if(e==="shop"){for(let m of[-7.38,-5.25])for(let g of[-1.358,0,1.358])a(m,g,dt,"Shop");o(-2.17,4,-dt),r(-2.31,.385,-dt,"Computer",.74),s.sign("合 作 社　　營業至 17:00",-6.067,2.728,t+.3,2.897,.423,0,"red");for(let m=0;m<2;m++)s.bar("iron",-7.281+2.4*m,2.88,t+.3,-7.281+2.4*m,3.27,t+.3,.009);n("Bag",-9.448,2.671,dt,1,.468),c(-8.716,4)}else if(["207","208","lab","art"].includes(e)){r(-6.14,-3.223,0,e==="lab"?"Computer":"Book");for(let m=0;m<4;m++)for(let g=0;g<6;g++){let x=-7.885+1.881*Math.floor(g/2)+.772*(g%2)+i()*.065,_=-1.724+m*1.383+i()*.061;if(e==="208"&&m===1&&g===3)continue;let M=(i()-.5)*.061;if(n("Desk",x,_,M),n("Chair",x-.023,_+.488+i()*.13,M+(i()-.5)*.24),s.solid(x,t+_+.153,.671,.768,"furniture"),s.shade(x,t+_+.194,1.272,1.561),i()>.72&&n("Book",x,_,i()*.34-.2,.941,.759),e!=="art"&&e!=="lab"&&((g+3*m)%6===3&&n("Pencilcase",x+.184,_+.064,-.06,.894,.758),(g+3*m)%5===0&&n("Thermos",x-.244,_-.127,.2,.79,.758),e==="207"&&g===0&&m===3&&n("Fish",x+.146,_-.046,.3,.88,.771)),i()>.8&&n("Bag",x,_+.498,de,1,.455),e==="lab"&&(m+g)%3===0)n(m%2?"Incubator":"Scope",x+.075,_,.25,.811,.762);else if(e==="lab")for(let S=0;S<2;S++)s.bar(S?"al":"glass",x-.135+S*.093,.753,t+_,x-.135+S*.093,.993,t+_,.036);e==="art"&&n((m+g)%3===0?"Palette":g%2?"Fish":"Pencilcase",x,_,.56,1.11,.787)}o(-2.36,4.169,-dt),e==="207"&&n("Folded",-4.174,1.67,de,.959)}else if(["press","office","records","copy","counsel","weather"].includes(e)){for(let m of[-7.35,-4.741])for(let g of[-1.617,1.421]){if(e==="counsel"&&g>0){for(let M of[-1,0,1])h(m+M*.592,g,de);continue}let x=i()>.31?"Computer":"Phone",_=e==="copy"?"Copier":e==="press"&&g>0?"Camera":e==="weather"&&g<0?"Vane":e==="counsel"&&m<-7?"Agenda":x;r(m,g,g>0?de:0,_,.939),n(e==="counsel"?"Thermos":e==="copy"?"Stamp":e==="weather"?"Receiver":"File",m+.471,g,.2,.96,.847)}for(let m=0;m<3;m++)a(-2.166,-1.33+1.36*m,-dt,["records","office","copy"].includes(e)?"Filing":"Books");o(-2.333,4.077,-dt),f(-8.711,-4.123),e==="counsel"&&v(`你
可
以
說`),e==="office"&&v(`公
正
誠
信`),e==="weather"&&y(-9.89,-3.142)}else if(e==="read"||e==="stack"||e==="vault"){for(let m=0;m<3;m++){let g=-7.735+m*2.268;if(e==="read"&&m>0)r(g,.72,0,"Book"),r(g,-1.266,de,"Book");else for(let x of[-2.052,-.688,.688,2.052])a(g,x,dt,e==="vault"?"Filing":"Books"),e==="vault"&&a(g-.324,x,-dt,"Filing")}s.sign(e==="vault"?"永久保存　｜　民國九十三年度":"借 書 憑 證　　保 持 安 靜",-5.952,2.698,t,2.645,.378,0,"green"),n("Book",-9.46,2.962,.02,1.3,.468),l(-2.274,4.405,-dt)}else if(e==="nurse"){for(let m of[-7.734,-5.584,-3.481])s.furniture("Bed",m,t-.849,.897,2.167,de),s.bar("al",m-.815,2.67,t-2.21,m-.815,2.67,t+.532,.023),s.curtain(m-.815,t-1.719,1.074,2.742),s.solid(m-.815,t-1.719,.12,1.07),n("Sink",m,-2.794,de),n("SinkShelf",m,-4.777,0,1.097,1.781);r(-6.656,2.128,de,"Lunchbox"),n("Pouch",-6.353,2.117,.3,1,.846),n("Thermos",-6.978,2.17,1,.92,.846),o(-2.344,3.937,-dt),s.sign("十　　健康中心",-5.66,2.947,t-4.79,2.515,.435,0,"red"),n("Bag",-9.376,2.615,dt,1,.463)}else if(["wc","wash"].includes(e)){for(let m=0;m<4;m++){let g=-8.23+m*1.458;s.furniture("Toilet",g,t-1.747,.442,.71),s.box("jade",g,1.144,t-2.236,1.458,2.237,.081),s.box("jade",g-.685,1.164,t-1.382,.071,2.056,1.765),s.solid(g,t-2.236,1.447,.094),s.solid(g-.685,t-1.382,.087,1.766),m%2===0&&(s.box("sid",g,.976,t-.511,1.296,1.817,.057),s.solid(g,t-.514,1.319,.09)),s.box("al",g,2.212,t-.491,1.476,.044,.071),s.furniture("Sink",g,t+1.419,.753,.546,de)}s.box("tile",-6.12,1.021,t+1.031,5.869,2.083,.225),s.box("glass",-6.12,1.626,t+1.164,5.683,.813,.067),s.solid(-6.12,t+1.031,5.869,.228),y(-2.343,4),y(-2.35,3.811),n("Basin",-2.571,4.114,-.23);for(let m=0;m<6;m++)s.box("al",-8.874+1.111*m,1.625,t+1.205,.017,.833,.027);s.sign("節 約 用 水",-6.18,1.99,t+1.201,1.124,.164,0,"blue")}else if(["music","av","hall"].includes(e)){if(e==="hall"){s.sign("青 川 高 中　校 慶 彩 排",-6.114,2.643,t-3.171,4.8,.58,0,"red");for(let m of[-8.625,-3.652])s.bar("iron",m,2.934,t-3.163,m,3.363,t-3.163,.016),n("MonitorSpeaker",m,-4.5,0,1.98)}if(e==="music"){for(let m of[-8.681,-3.102])n("MonitorSpeaker",m,-4.127,0,1.81);n("Agenda",-6.54,-3.113,0,1,1.289)}s.furniture("Piano",-6.71,t-3.253,1.521,.674);for(let m=0;m<3;m++)for(let g=0;g<6;g++)h(-8.205+g*.846+(g>2?.935:0),m*1.421-.83,de);s.bar("iron",-5.037,.018,t-3.29,-5.037,1,t-3.29,.024),n("Microphone",-5.037,-3.29,0,1,.979),u(-2.597,.5,0,!0)}else if(["power","pump","relay","aerial"].includes(e)){for(let m=0;m<3;m++){let g=-7.877+m*2.035;s.box("sid",g,1.117,t-1.78,1.207,2.231,.801),s.solid(g,t-1.78,1.246,.853),s.box("iron",g,1.516,t-1.369,1.031,.511,.024);for(let x=0;x<5;x++)s.box("black",g-.371+x*.186,1.429,t-1.339,.101,.222,.031),s.oval(x===2?"led":"weak",g-.371+x*.186,1.633,t-1.336,.034,.034,.026),s.box("iron",g,.438+x*.095,t-1.358,.856,.022,.042);y(g,-2.029),s.bar("red",g,2.811,t-2.81,g,2.811,t+4.934,.064)}r(-6.618,1.325,0,"Mixer"),d(-2.706,.652),v(`注
意
用
電`,"red"),s.lamp(-6.015,2.444,t-1.228,16721430,1.154,4.5)}else if(["studio","club","booth","photo","print"].includes(e)){if(e==="photo")for(let m of[-7.445,-6.401,-5.357])s.box("sid",m,1.152,t-2.815,.979,2.304,.593),n("Filing",m,-2.515,0,.71,.031),n("DryingRack",m,-2.423,0,.71,1.344),s.solid(m,t-2.815,.945,.66);else if(e==="print"){d(-6.401,-2.815);for(let m of[-7.445,-5.357])s.box("wood",m,.413,t-2.815,.947,.827,.636),n("Copier",m,-2.811,0,1.04,.83),n("DryingRack",m,-2.983,0,.66,1.67),s.solid(m,t-2.815,.945,.66)}else{for(let m=0;m<3;m++)d(-7.445+m*1.044,-2.815);for(let m of[-9.423,-8.491,-3.343])for(let g of[.671,1.926])n("FoamPanel",m,-4.781,0,1,g);if(e==="booth")for(let m of[-2.417,-1.485,-.553,.379,1.311,2.243])n("FoamPanel",-10.024,m,dt,1,1.404)}r(-6.145,.561,0,e==="photo"?"Enlarger":e==="print"?"Copier":"Mixer"),n(e==="photo"?"Tray":"Microphone",-5.637,.449,-.559,.888,.848),n(e==="photo"?"Camera":"Headphones",-6.681,.677,.17,1,.855),u(-7.622,.56,0,!0),r(-4.261,.565,0,e==="photo"?"Tray":e==="booth"?"Cassetter":"Computer"),e==="booth"&&n("MonitorSpeaker",-3.738,.59,-.1,1,.85),e==="photo"&&n("Tray",-3.801,.516,0,1,.847);for(let m=0;m<3;m++)a(-2.135,-1.36+m*1.36,-dt,e==="photo"||e==="print"?"Filing":"Books");e==="photo"&&s.dryingLine(t),s.sign(e==="photo"?"暗 房　｜　沖 印 中":"錄 音 中　ON AIR",-5.88,2.909,t-2.989,1.881,.325,0,"red"),(e==="photo"||e==="booth")&&(s.lamp(-6.318,2.201,t+.703,16718348,4.611,7.12),s.flare(-6.318,2.715,t+.699,16721687,3.911),s.box("led",-6.318,2.721,t+.711,.381,.182,.154),s.bar("iron",-6.318,2.721,t+.711,-6.318,3.434,t+.711,.011))}else{for(let m=0;m<3;m++)for(let g=0;g<3;g++){let x=-7.711+g*2.061,_=-1.332+m*1.382;if(e==="garden"){f(x,_,1+i());continue}c(x,_,1.079);let M=i()>.5;M&&c(x,_,.766,.641);let S=M?1.096:.641;e==="sports"&&(n("Ball",x,_+.015,g*2,1.054,S),g%3===0&&n("Stopwatch",x+.205,_+.204,.46,1.18,S+.002)),(e==="work"||e==="store")&&n(g%2?"Cans":"Urn",x-.042,_+.051,0,.671,S)}for(let m of[-2.23,.729,2.043])l(-2.291,m,-dt)}if(!s.under)for(let m=0;m<3;m++)n("AirCon",-10.481,-3+m*2.948,-dt,1.14,2.66);for(let m=0;m<5;m++){let g=-3.614-i()*4.29,x=t+(i()-.5)*6;s.box(m%2?11644049:11250066,g,.01+m*3e-4,x,.176,.002,.245,i()*3,!1)}}var ch=de/2;function hv(){let s=ft(93117);return Vt(512,512,e=>{function t(n,r,a,o){e.save(),e.translate(n,r),e.rotate(a),e.scale(o,o),e.fillStyle=["#466442","#648956","#52764a","#2e5339","#79935c","#4f7640"][Math.floor(s()*6)],e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(8,-8,11,-21,0,-33),e.bezierCurveTo(-5,-24,-11,-11,0,0),e.fill(),e.strokeStyle="#6f8a53",e.lineWidth=.68,e.beginPath(),e.moveTo(0,0),e.lineTo(0,-29),e.stroke(),e.restore()}function i(n,r,a,o,l){let h=n+o*Math.sin(a),c=r-o*Math.cos(a);if(e.lineWidth=.76+l*.66,e.strokeStyle="#5b4d3f",e.beginPath(),e.moveTo(n,r),e.lineTo(h,c),e.stroke(),l>0)for(let u=0;u<5;u++){let d=.33+u*.16;i(n*(1-d)+h*d,r*(1-d)+c*d,a+(u%2?1:-1)*(.45+s()*.87),o*(.38+s()*.19),l-1)}else for(let u=0;u<7;u++){let d=s();t(n*(1-d)+h*d,r*(1-d)+c*d,a+(s()-.5)*2.9,.55+s()*.63)}}for(let n=0;n<7;n++)i(248,286,n*.895+s()*.4,103+s()*58,2)})}function Zu(s,e,t,i,n=0){let r=s.rand,a=s.lib.mat("wood",5850426);if(!s.canopy){let o=s.own(hv());s.canopy=[13687234,11252882,8424566].map(l=>s.own(new ct({color:l,map:o,alphaTest:.45,side:nt,roughness:1})))}for(let o=0;o<7;o++){let l=o*.89;s.bar(a,e+.38*Math.cos(l),n,t+.38*Math.sin(l),e+.11*Math.cos(l),n+i*.285,t+.11*Math.sin(l),.086)}s.bar(a,e,n,t,e+.08,n+i*.366,t,.029*i);for(let o=0;o<10;o++){let l=2.4*o,h=i*(.186+r()*.22),c=e+Math.cos(l)*h,u=t+Math.sin(l)*h,d=e+Math.cos(l)*h*.37,p=t+Math.sin(l)*h*.43,f=n+i*(.438+r()*.287);s.bar(a,e,n+i*(.213+r()*.129),t,d,f,p,.0135*i),s.bar(a,d,f,p,c,f+.085*i,u,.0045*i);for(let y=0;y<7;y++){let v=y/6,m=d+(c-d)*v+(r()-.5)*i*.17,g=p+(u-p)*v+(r()-.5)*i*.17,x=f+i*(.046+r()*.137);s.bar(a,d+(c-d)*v,f+.085*i*v,p+(u-p)*v,m,x,g,.015);for(let _=0;_<3;_++)s.plane(s.canopy[Math.floor(r()*3)],m,x+r()*.35,g,.21*i,.225*i,l+_*ch,r()*de,r()*6);if(y===2&&o%2===0)for(let _=0;_<6;_++)s.bar(a,m+_*.038,x,g,m+_*.045,x-i*r()*.266,g+.046,.0045)}}s.shade(e,t,3.2,3.2,n+.015),n>-.1&&s.solid(e,t,.68,.68)}function of(s,e,t,i,n,r){let a=s.rand;s.box("stone",e,t+6.91,i,7.462,14.127,75.224,0,!1,4.6);for(let o=0;o<4;o++){let l=t+o*3.53;s.box("stone",e+4.93*r,l+.051,i,3.29,.341,74.75,0,!1),s.box("tile",e+6.39*r,l+.616,i,.285,.96,74.75,0,!1,3.78),s.box("dark",e+6.39*r,l+1.12,i,.307,.065,74.75,0,!1);for(let h=0;h<15;h++){let c=i+34.78-h*4.96;s.box("stone",e+6.234*r,l+1.84,c,.48,3.57,.523,0,!1,3.21),s.box(a()>.903?"yellow":"glass",e+3.787*r,l+1.932,c-.21,.132,1.612,3.916,0,!1);for(let u=0;u<5;u++)s.box("al",e+3.893*r,l+1.811,c+1.706-u*.976,.063,1.857,.067,0,!1);o>0&&h%4===1&&s.bar("pip",e+6.62*r,l,c+1,e+6.62*r,l+3.56,c+1,.077)}}s.box("plain",e+1.331*r,t+14.391,i,10.912,.718,75.182,0,!1,3.26);for(let o=0;o<3;o++){let l=-4-o*26;s.bar("al",e,t+14.624,l,e,t+17.083,l,1.53);for(let h=0;h<4;h++)s.bar("iron",e,t+14.913+h*.62,l,e,t+14.983+h*.62,l,1.54)}}function lf(s){let e=s.rand,t={east:-3.65,books:-7.26,sky:-10.92}[s.level]??0;if(s.roof){s.box("roof",13.475,-.196,-29.975,23.884,.388,60.407,0,!0,3.989);for(let i of[.1,-60.046])s.box("dark",13.472,.564,i,23.974,1.129,.327),s.solid(13.475,i,24.134,.334);s.box("dark",25.41,.564,-29.987,.296,1.129,60.331),s.solid(25.41,-29.987,.296,60.331);for(let i=0;i<4;i++){let n=6.97+i%2*4.285,r=-20.605-Math.floor(i/2)*4.12;s.bar("al",n,.18,r,n,3.61,r,1.621);for(let a=0;a<7;a++)s.bar("iron",n,.297+a*.514,r,n,.346+a*.514,r,1.641);s.solid(n,r,3.064,3.062),s.bar("iron",n,3.55,r,n,4.101,r,.124),s.bar("al",n,4.106,r,n+2.035,4.106,r,.128),s.bar("al",n+2.035,4.106,r,n+2.035,0,r,.128)}for(let i=0;i<4;i++){let n=17.21+i%2*1.566,r=-49.933+Math.floor(i/2)*1.611;s.bar("red",n,0,r,18.011,11.07,-49.122,.104);for(let a=0;a<7;a++)s.bar("al",17.3,1+a*1.257,r,18.674,1.861+a*1.257,r,.035)}s.box("led",18.011,11.125,-49.122,.227,.384,.227),s.flare(18.011,11.21,-49.122,16720913,4.64),s.solid(18.004,-49.11,1.907,1.878);for(let i=0;i<12;i++)s.model("AirCon",3.016,.596,-4.629-i*4.451,ch,1.91),s.solid(3.016,-4.629-i*4.451,.612,1.989);s.model("Umbrella",9.751,.076,-37,.4,1.13,!1,.866,-.278)}else{s.box("cement",19.235,t-.159,-29,35.15,.296,73,0,!1,5.22),s.box(s.lib.mat("road",14643796,.69,.12),12.314,t-.015,-26.503,9.31,.039,66.716,0,!1,3.2);for(let i=0;i<6;i++)s.box(13813668,7.873+1.793*i,t+.009,-26.503,.051,.01,66.71,0,!1);s.box(s.lib.mat("road",6919549,.73,.1),21.238,t-.012,-43.821,15.785,.039,25.413,0,!1,3.1);for(let i of[-1,1]){s.box(12176816,21.206+i*7.268,t+.017,-43.82,.069,.009,23.45,0,!1),s.box(12176816,21.206,t+.017,-43.82+i*11.693,14.458,.009,.071,0,!1);let n=-43.82+i*11.21;s.bar("iron",21.2,t,n,21.2,t+3.55,n,.086),s.box("plain",21.2,t+3.223,n,.01+1.782,1.139,.083,0,!1),s.box("red",21.2,t+3.113,n-i*.055,.823,.567,.028,0,!1),s.box("white",21.2,t+3.113,n-i*.072,.771,.495,.01,0,!1);for(let r=0;r<20;r++){let a=r*Ht/20,o=(r+1)*Ht/20;s.bar("red",21.2+.285*Math.cos(a),t+2.986,n-.316*i+.285*Math.sin(a),21.2+.285*Math.cos(o),t+2.986,n-.316*i+.285*Math.sin(o),.016),r%2===1&&s.bar("white",21.2+.285*Math.cos(a),t+2.986,n-.316*i+.285*Math.sin(a),21.2+.172*Math.cos(o),t+2.618,n-.316*i+.172*Math.sin(o),.005)}t||s.solid(21.2,n,.255,.241)}s.box(14273715,16.754,t+.019,-43.82,24,.01,.097,0,!1);for(let i=0;i<3;i++){let n=5.49+i*10.176;Zu(s,n,-7.862-i*1.645,6.48+e()*4,t),Zu(s,n+2.233,-29.353,7.1+e()*3,t),Zu(s,n,-59.856,8+e()*2,t)}if(s.yard){s.box("dark",26.4,.48,-28,.483,.946,73.163),s.solid(26.4,-28,.48,73.18),s.box("tile",25.3,1.111,7.395,44.76,2.236,.385),s.solid(13,7.394,27,.388),s.solid(14,-60.328,25,.384);for(let i of[-1.767,3.451])s.box("stone",i,1.653,7.127,.793,3.7,.835),s.box("dark",i,3.574,7.127,.914,.162,.914),s.box("yellow",i,3.864,7.127,.412,.465,.442),s.solid(i,7.127,.84,.85);for(let i=0;i<29;i++)s.bar("iron",-1.382+i*.156,0,7.122,-1.382+i*.156,2.524+Math.sin(i*.112)*.391,7.122,.022);for(let i=0;i<4;i++)s.box("iron",.812,.162+i*.707,7.117,4.464,.082,.121);s.box("stone",.812,3.305,7.117,4.661,.753,.446),s.sign("臺 北 縣 立 青 川 高 級 中 學",.812,3.303,6.883,4.59,.682,de,"brass"),s.lamp(.813,3.035,6.003,16765077,2.5,7);for(let i=0;i<6;i++){let n=-4.381-i*9.691;s.bar("iron",3.719,0,n,3.719,5.846,n,.051),s.box("lit",3.719,5.862,n,.711,.111,.422),s.solid(3.719,n,.116,.116),s.flare(3.719,5.786,n,11921919,4.351)}s.model("Umbrella",.551,.01,-6.114,.24,1.09,!1,.72,-.37),s.shade(.551,-6.114,1.7,1.51),s.model("Bag",-1.201,.04,2.791,1.28),s.sign("青  川  高  中",-1.71,2.318,4.365,3.114,.727,ch,"brass");for(let i=0;i<4;i++){let n=-20.042-i*2.273;s.furniture("Bench",4.351,n,.451,1.875,ch)}}}of(s,40.172,t,-26.316,0,-1),of(s,-29.84,t,-26.316,0,1)}var fi=de/2,hf=new si(1,1,1),uh=new kt(1,1),cv=new ws(1,1,1,12),uv=new Ji(1,9,6),dv=ut(0,1,0),no=new at,rM=new he;function dh(s,e,t,i,n,r,a=0,o=0,l=0){return no.position.set(s,e,t),no.rotation.set(o,a,l,"YXZ"),no.scale.set(i,n,r),no.updateMatrix(),no.matrix.clone()}function pv(s,e,t,i,n="solid"){return{left:s-t/2,right:s+t/2,top:e-i/2,bottom:e+i/2,tag:n}}function ph(s,e,t,i){let n=e-He(e,s.left,s.right),r=t-He(t,s.top,s.bottom);return n*n+r*r<i*i}function Fr(s,e,t,i,n,r=0){let a=i-e,o=n-t,l=0,h=1;for(let[c,u,d,p]of[[e,a,s.left-r,s.right+r],[t,o,s.top-r,s.bottom+r]]){if(Math.abs(u)<1e-6){if(c<d||c>p)return!1;continue}let f=(d-c)/u,y=(p-c)/u;if(l=Math.max(l,Math.min(f,y)),h=Math.min(h,Math.max(f,y)),l>h)return!1}return!0}var Ur=class{constructor(e,t,i){this.stage=e,this.level=t,this.lib=e.lib,this.settings=e.settings,this.scene=new zi,this.rand=ft(20040618+Object.keys(Ct).indexOf(t)),this.batches=new Map,this.groups=new Map,this.materials=new Map,this.artifacts=new Map,this.flares=[],this.lamps=[],this.blocks=[],this.doors=[],this.hot=[],this.cues=[],this.motors=[],this.bin=[],this.owned=new Set,this.state=i,this.under=t==="base",this.yard=t==="yard",this.roof=t==="sky",this.open=this.roof||this.yard;let n=(...r)=>this.lib.mat(...r);this.m={floor:n("terrazzo",13034715,.6,.16),tile:n("tile",9350812,.59,.084),paint:n("plaster",14802894,.93),plain:n("plaster",13290432),jade:n("plaster",7512979,.8),cream:n("plaster",15126689),dark:n("stone",6518133),stone:n("stone",12896442),black:n("",1054999),al:n("",8491410,.43,.66),bronze:n("",9925443,.41,.53),iron:n("",3620924,.58,.38),frame:n("door",10322540,.51),oak:n("wood",15912097,.67),wood:n("wood",12289895),sid:n("rust",11974057,.68,.12),cement:n("cement",11318195),decay:n("decay",11251627),pip:n("",11184008,.85),white:n("",15592411),glass:n("",2637373,.13,.37),panes:n("",10142406,.14,.23,{transparent:!0,opacity:.22,depthWrite:!1,side:nt}),shadow:this.own(new _t({map:this.lib.shadow,color:132873,transparent:!0,depthWrite:!1,opacity:.72})),weak:this.basic(7839644),lit:this.basic(13893626,2.2),yellow:this.basic(16765061,1.8),led:this.basic(15746865,2.2),red:n("",10102047),blue:n("",2373210),cloth:n("",6585715,.91,0,{side:nt}),water:n("water",12376545,.35,.18),roof:n("cement",10266015,.67,.06)},this.tileWork(),i.set?i.set(this):this.build(),this.bake()}tileWork(){let e=this.m.tile;if(e.userData.glaze)return;let t=this.lib.textures["stone-color"].image,i=ft(63),n=Vt(1024,1024,(r,a,o)=>{r.fillStyle="#8c9687",r.fillRect(0,0,a,o);for(let l=0;l<16;l++)for(let h=0;h<16;h++){let c=Math.floor(i()*21);r.fillStyle="rgb("+(108+c)+","+(148+c)+","+(142+c)+")",r.fillRect(l*64+1,h*64+1,62,62),r.fillStyle="#bdd3ca",r.fillRect(l*64+1,h*64+1,62,1.2),r.fillStyle="#4a665e",r.fillRect(l*64+62,h*64+2,1.1,61)}r.globalCompositeOperation="overlay",r.globalAlpha=.86,r.drawImage(t,0,0,a,o),r.globalCompositeOperation="multiply",r.globalAlpha=.52,r.drawImage(this.lib.textures["decay-color"].image,0,0,a,o)});n.wrapS=n.wrapT=Mi,e.map=n,e.normalMap=this.lib.textures["plaster-normal"],e.normalScale.setScalar(.26),e.userData.glaze=!0}own(e){return this.owned.add(e),e}basic(e,t=1){return this.own(new _t({color:new he(e).multiplyScalar(t)}))}mat(e){return typeof e=="string"&&this.m[e]?this.m[e]:e?.isMaterial?e:this.lib.mat("",e)}chunk(e,t){return e>30||e<-13?"beyond":e>3.4?"yard":e<-2.05?"room"+Math.floor(-t/10):"hall"+Math.floor(-t/29.99)}instance(e,t,i,n,r=!0){t=this.mat(t);let a=e.id+"_"+t.id+"_"+n+"_"+r;this.groups.has(a)||this.groups.set(a,{geo:e,m:t,transforms:[],cast:r}),this.groups.get(a).transforms.push(i)}piece(e,t,i,n,r=!0,a=0){let o=this.mat(t);if(!a){this.instance(e,o,i,n,r);return}let l=e.clone().applyMatrix4(i),h=l.attributes.position;for(let u=0;u<h.count;u++){let d=h.getX(u),p=h.getZ(u),f=h.getY(u),y=l.attributes.normal;l.attributes.uv.setXY(u,(Math.abs(y.getX(u))>.5?p:d)/a,(Math.abs(y.getY(u))>.5?p:f)/a)}let c=o.id+"_"+n+"_"+r;this.batches.has(c)||this.batches.set(c,{m:o,parts:[],cast:r}),this.batches.get(c).parts.push(l)}box(e,t,i,n,r,a,o,l=0,h=!0,c=0,u=0,d=0){e=this.mat(e),!c&&e.map&&!e.transparent&&e.isMeshStandardMaterial&&(c=e===this.m.tile?1.62:e===this.m.oak||e===this.m.wood?1.45:3.76),this.piece(hf,e,dh(t,i,n,r,a,o,l,u,d),this.chunk(t,n),h,c)}bar(e,t,i,n,r,a,o,l=.017){let h=ut(r-t,a-i,o-n),c=h.length(),u=new be().compose(ut((t+r)/2,(i+a)/2,(n+o)/2),new $t().setFromUnitVectors(dv,h.normalize()),ut(l,c,l));this.instance(cv,e,u,this.chunk(t,n))}oval(e,t,i,n,r,a,o){this.instance(uv,e,dh(t,i,n,r,a,o),this.chunk(t,n))}plane(e,t,i,n,r,a,o=0,l=0,h=0){this.instance(uh,e,dh(t,i,n,r,a,1,o,l,h),this.chunk(t,n),!1)}shade(e,t,i,n,r=.012){this.plane("shadow",e,r,t,i,n,0,-fi)}model(e,t,i,n,r=0,a=1,o=!0,l=0,h=0){let c=this.lib.models[e];if(!c)throw Error(e);let u=dh(t,i,n,a,a,a,r,h,l);for(let d of c.children)this.instance(d.geometry,d.material,u,this.chunk(t,n),o)}solid(e,t,i,n,r){let a=pv(e,t,i,n,r);return this.blocks.push(a),a}furniture(e,t,i,n,r,a=0,o=1){this.model(e,t,0,i,a,o),this.shade(t,i,n*1.64+.24,r*1.6+.24),this.solid(t,i,n,r,"furniture")}lamp(e,t,i,n,r=1,a=7,o=!1){let l=new he(n).multiplyScalar(r);this.lamps.push({pos:ut(e,t,i),color:ut(l.r,l.g,l.b),radius:a,weak:o})}flare(e,t,i,n,r){let a=this.own(new Wn({color:n,map:this.lib.halo,opacity:.27,transparent:!0,depthWrite:!1,blending:Gi})),o=new ys(a);o.position.set(e,t,i),o.scale.setScalar(r),this.scene.add(o),this.flares.push(o)}sign(e,t,i,n,r,a,o=0,l="green",h=0){let c=[e,r,a,l,h].join("/");if(!this.materials.has(c)){let u={green:["#164b41","#edead4"],red:["#8f231b","#f8e4c9"],cream:["#d6d3b8","#2c493e"],brass:["#6d5031","#ffdf9a"],old:["#273030","#e6e7d9"],blue:["#15354b","#dadcc9"],board:["#1c3c34","#cbcfc1"],paper:["#d5cab0","#47382c"],clear:[null,"#e3dcc8"],alert:[null,"#843024"],beacon:["#0c714a","#e7ffe8"]},[d,p]=u[l],f=Math.min(1536,Math.max(260,Math.floor(r*350))),y=Math.floor(f*a/r),v=this.own(Vt(f,y,(g,x,_)=>{if(d&&(g.fillStyle=d,g.fillRect(0,0,x,_),g.strokeStyle=p,g.lineWidth=Math.max(1,Math.floor(_*.013)),g.strokeRect(_*.074,_*.074,x-_*.148,_*.852),l!=="board"&&l!=="paper")){g.fillStyle="#7e7c72";for(let D of[.04,.96])g.beginPath(),g.arc(x*D,_*.5,Math.min(x*.011,_*.034),0,Ht),g.fill()}let M=e.split(`
`),S=l==="board"||l==="alert",k=h||Math.floor(Math.min(_*.71/M.length,x*.83/Math.max(...M.map(D=>D.length))));g.font=(S?"":"600 ")+k+"px "+(S?"Kai":"Ming")+', "PingFang TC",serif',g.fillStyle=p,g.textAlign="center",g.textBaseline="middle",M.forEach((D,P)=>g.fillText(D,x*.5,_*.51+(P-(M.length-1)/2)*k*1.23,x*.91))})),m=l==="beacon"?new _t({map:v}):new ct({map:v,roughness:.76,color:16446952,emissive:3353635,emissiveMap:v,transparent:!d,side:nt});this.materials.set(c,this.own(m))}this.plane(this.materials.get(c),t,i,n,r,a,o)}bake(){for(let{geo:e,m:t,transforms:i,cast:n}of this.groups.values()){let r=new Sn(e,t,i.length);i.forEach((a,o)=>r.setMatrixAt(o,a)),r.castShadow=n&&!t.transparent,r.receiveShadow=!0,r.computeBoundingSphere(),r.matrixAutoUpdate=!1,this.scene.add(r),this.own(r)}for(let{m:e,parts:t,cast:i}of this.batches.values()){let n=this.own(lh(t)),r=new Ae(n,e);r.receiveShadow=!0,r.castShadow=i,r.matrixAutoUpdate=!1,this.scene.add(r),t.forEach(a=>a.dispose())}this.groups.clear(),this.batches.clear()}hotSpot(e,t,i,n,r,a={}){let o={type:e,name:t,p:ut(i,n,r),...a};return this.hot.push(o),o}door(e,t,i,n){let a=new lt,o=(c,u,d,p,f,y=.073,v=0)=>{let m=new Ae(hf,this.mat(c));m.scale.set(y,p,f),m.position.set(v,u,d),m.castShadow=c!=="panes",m.receiveShadow=!0,a.add(m)};o("frame",.564,0,1.115,1.47);for(let c of[-1,1])o("frame",1.681,c*.69,1.16,.087),o("frame",1.119+c*.026,0,.06,1.42),o("bronze",1.01,c*.503,.204,.046,.103),o("frame",1.681,.226*c,1.08,.031);o("frame",2.247,0,.104,1.47),o("panes",1.673,0,1.09,1.39,.012),o("frame",1.66,0,.035,1.45);for(let c of[-1,1])o("wood",.56,0,.851,1.216,.014,.042*c);let l=this.state.doors?.[e]??(t==="guard"&&n===1),h={id:e,room:t,slab:a,x:-1.66,z:i,side:n,open:l,t:l?1:0,block:this.solid(-1.66,i,.1,1.44,"door")};this.doors.push(h),a.position.set(-1.66,0,i-n*h.t*1.45),this.scene.add(a),h.target=this.hotSpot("door",At[t],-1.66,1.22,i,{door:h,radius:2.54}),this.moveDoor(h,0);for(let c of[-1,1])this.box("frame",-1.66,1.169,i+c*.781,.21,2.363,.079);this.box("al",-1.66,.018,i,.282,.028,1.601),this.box("frame",-1.66,2.346,i,.215,.106,1.637)}moveDoor(e,t,i){let{z:n,side:r,open:a,block:o}=e,l=ln(e.t,a?1:0,t*1.88),h=n-r*l*1.45;if(!a&&i&&Math.abs(e.x-i.x)<.37&&Math.abs(h-i.z)<.98){e.open=!0,this.state.doors[e.id]=!0;return}o.top=h-.72,o.bottom=h+.72,e.slab.position.z=h,e.target.p.z=n-r*l*.742,e.t=l}blocked(e,t,i,n=!1){return this.blocks.some(r=>(!n||r.tag!=="door")&&ph(r,e,t,i))}pathClear(e,t,i=0,n=!1){return!this.blocks.some(r=>(!n||r.tag!=="furniture")&&Fr(r,e.x,e.z,t.x,t.z,i))}locker(e,t,i=0){let n=Math.abs(Math.sin(i))>.5;this.furniture("Locker",e,t,n?.52:.68,n?.68:.52,i);let r=Math.sin(i),a=Math.cos(i);this.hotSpot("hide",ge("鐵櫃","Locker"),e+r*.36,1.13,t+a*.36,{yaw:i,radius:2.24})}strip(e,t,i=3.208,n=1,r=0,a=!1){this.box("iron",e,i,t,.265,.086,1.41,r);let o=a?16761226:12255220;for(let l of[-1,1])this.box(n?a?"yellow":"lit":"weak",e+l*.063*Math.cos(r),i-.061,t-l*.063*Math.sin(r),.058,.053,1.326,r,!1);n&&(this.lamp(e,i-.24,t,o,n*2.45,7.7,n<.65),this.flare(e,i-.135,t,o,2.52))}build(){this.arcade(),Ct[this.level].rooms.forEach((t,i)=>this.classroom(t,i)),this.stairs(-60,1),this.stairs(0,-1),this.under||(lf(this),af(this)),this.entryPoints(),sf(this)}arcade(){let e=this.under,t=e?"cement":this.roof?"roof":"floor";this.box(t,-.1,-.115,-30,3.6,.23,70,0,!1,2.7),this.box("stone",-.1,3.617,-30,3.67,.312,69.7,0,!0);for(let i=0;i<13;i++){let n=-5*i;if(this.box("stone",1.478,1.77,n,.439,3.54,.533),this.box("tile",1.478,.632,n,.455,1.264,.553),this.box("dark",1.478,.102,n,.459,.204,.559),this.box("stone",0,3.386,n,3.514,.263,.423),this.solid(1.478,n,.465,.559),this.shade(1.43,n,1.32,1.17),i===12)continue;let r=n-2.5;if(!this.open)if(this.box(e?"dark":"tile",1.586,.493,r,.247,.987,4.52),this.box("stone",1.574,1.009,r,.31,.073,4.66),this.solid(1.61,r,.23,4.68),e){this.box("stone",1.694,2.214,r,.17,2.54,4.715);for(let a=0;a<3;a++)this.bar(a?"iron":"red",1.236,2.425+a*.183,n,1.236,2.425+a*.183,n-5,.048);this.box("sid",1.311,1.501,r,.221,.645,.739),this.box("led",1.178,1.624,r,.033,.044,.112)}else{this.bar("iron",1.562,1.275,n,1.562,1.275,n-5,.029);for(let a=0;a<5;a++)this.bar("iron",1.56,1.04,n-.54-a,1.56,1.277,n-.54-a,.016)}this.strip(-.04,r,3.318,[1,.49,0,1,0,1,1,0,.37,.94,0,.71][i],fi,this.under&&i%2===1);for(let a=0;a<2;a++)this.bar(a?"pip":"al",-1.16+a*.122,3.253,n,-1.16+a*.122,3.253,n-5,a?.024:.033);this.box("iron",0,.006,n,3.457,.008,.026,0,!1),i%4===2&&this.model("Speaker",-1.362,2.787,n,fi,.91),i%3===1&&this.bar("pip",1.21,.014,n,1.21,3.29,n,.055),i%4===1&&this.sign("緊 急 出 口   ↑",.047,2.89,n,.916,.233,0,"beacon"),!this.open&&i%5===2&&(this.model("Planter",.896,0,r,0,.84),this.solid(.896,r,.44,.44,"furniture"),this.shade(.9,r,.97,.97))}}windows(e,t,i,n,r,a,o=!1,l=!1){let h=o?"al":"frame",c=n/i,u=a-r;for(let d=0;d<=i;d++){let p=t-n/2+c*d;this.box(h,e,(a+r)/2,p,.128,u,.051),d<i&&(l?this.box("glass",e,(a+r)/2,p+c/2,.022,u,c-.053):this.plane(o?nf(this):"panes",e,(a+r)/2,p+c/2,c,u,fi))}for(let d of[r,a,a-.446])this.box(h,e,d,t,.134,.062,n+.08);this.box("stone",e,r-.039,t,.248,.073,n+.125)}classroom(e,t){let i=-t*10-5,n=-5.944,r=this.under||e==="photo"||e==="wc"||e==="wash",a=this.under?"stone":this.roof?"plain":"paint",o=this.under?"dark":e==="wc"||e==="wash"?"tile":"jade";if(this.box(r?"cement":"floor",n,-.109,i,8.452,.218,10,0,!1,2.64),this.box(a,n,3.576,i,8.55,.241,10),this.box("stone",n,3.286,i,8.55,.298,.26),t===0&&this.wallAcross(i+5,a,o),this.wallAcross(i-5,a,o),r&&this.box(a,-10.211,1.733,i,.17,3.476,10),!r){this.box(o,-10.211,.539,i,.17,1.078,10),this.box(a,-10.211,3.205,i,.17,.506,10);for(let c of[-1,1])this.box(a,-10.211,2.02,i+4.45*c,.17,1.88,1.1);this.windows(-10.207,i,8,7.8,1.097,2.95,!0);for(let c of[-1,1])this.bar("al",-9.948,3.01,i,-9.948,3.01,i+c*4.06),this.curtain(-9.949,i+c*3.21,1.51,2.06)}this.solid(-10.18,i,.17,10);let l=-1.76;for(let c of[-1,1]){let u=i+c*3.28;this.door(e+c,e,u,c),this.box("tile",l,.56,i+c*4.547,.188,1.12,.906),this.box(a,l,1.725,i+c*4.547,.175,1.21,.906),this.solid(l,i+c*4.547,.19,.928)}this.box("tile",l,.579,i,.172,1.158,4.978),this.box(a,l,2.905,i,.178,1.107,10),this.windows(l,i,6,4.95,1.16,2.353,!1,r),this.solid(l,i,.176,5.032),this.box("dark",l,.094,i,.211,.188,4.978),this.box("dark",-10.098,.094,i,.086,.185,10),this.sign(At[e][0],-1.616,2.665,i+3.28,1.214,.373,fi,"green"),this.box("iron",-1.064,2.77,i+4.41,1.084,.056,.074),this.box("iron",-1.065,2.553,i+4.41,1.018,.412,.059),this.sign(At[e][0],-1.065,2.558,i+4.443,1.004,.396,0,"cream"),this.sign(At[e][0],-1.065,2.558,i+4.377,1.004,.396,de,"cream"),this.strip(-4.225,i+2.18,3.299,t===4?.37:1,fi,[0,3,5].includes(t)),this.strip(-7.518,i-2.27,3.302,[.4,1,.76,.45,0,1][t],fi,t%2===1),this.bar("pip",-5.91,3.297,i-4.86,-5.91,3.297,i+4.86,.025);let h=["207","208","lab","music","av","art","studio","hall"].includes(e);this.model("Clock",h?-3.749:-6.052,h?2.981:2.693,i-4.79,0,1),this.model("Speaker",-2.464,2.625,i-4.738,0,.92),this.furniture("Teacher",-4.31,i+4.21,1.36,.68,de),this.furniture("Sideboard",-9.54,i,.61,1.46,fi),this.furniture("Sideboard",-4.14,i-4.28,1.47,.61),this.furniture("Bench",-9.46,i+2.49,.458,1.85,fi),this.locker(-2.401,i-4.486),this.notice(-7.51,i+4.867,de,e),["207","208","lab","music","av","art","studio","hall"].includes(e)||this.notice(-7.024,i-4.867,0,e),Ju(this,e,i)}wallAcross(e,t,i){this.box(t,-5.981,2.346,e,8.532,2.245,.165),this.box(i,-5.981,.629,e,8.532,1.257,.175),this.box("dark",-5.981,.083,e,8.532,.166,.222),this.box("al",-5.981,1.258,e,8.532,.035,.206),this.solid(-5.981,e,8.53,.18)}dryingLine(e){let t=this.lib;t.prints??=new Map;let i=["seat","field","studio","lunch","field","seat","threshold","field","studio","lunch"],n=ut(-9.964,2.816,e+1.943);for(let r=0;r<12;r++){let a=r+1,o=-9.964+a*.63,l=2.815-.31*Math.sin(a*de/12),h=e+1.943-.035*Math.sin(a);if(this.bar("iron",n.x,n.y,n.z,o,l,h,.006),n=ut(o,l,h),r===0||r===11)continue;let c=i[r-1];if(!t.prints.has(c)){let y=t.loader.load("assets/art/"+c+".webp");y.colorSpace=pt,y.anisotropy=4,t.prints.set(c,new ct({map:y,color:14993329,roughness:.69}))}let u=new lt,d=new Ae(uh,this.m.cream);d.scale.set(.428,.316,1),d.position.set(0,-.169,0);let p=new Ae(uh,t.prints.get(c));p.scale.set(.396,.264,1),p.position.set(0,-.162,.004);let f=new Ae(uh,this.m.cream);f.scale.copy(d.scale),f.position.set(0,-.169,-.002),f.rotation.y=de,u.add(d,f,p),u.position.set(o,l,h),u.rotation.z=Math.cos(r*5.8)*.076,this.scene.add(u),this.box("oak",o,l,h,.032,.101,.035,.03*r),this.motors.push((y,v)=>{u.rotation.x=Math.sin(v*1.472+o)*.053+.012})}}curtain(e,t,i,n){let r=[],a=[],o=[];for(let d=0;d<=26;d++){let p=d/26;for(let f=0;f<=5;f++){let y=f/5;if(r.push(e+.082*Math.cos(d*1.87)+.042*Math.sin(f*1.571),3.01-n*y+.035*Math.sin(d*1.35)*y,t+(p-.5)*i*(.78+.22*y)),a.push(p,y),d>0&&f>0){let v=d*6+f;o.push(v-7,v-6,v,v-7,v,v-1)}}}let l=this.own(new Ve);l.setAttribute("position",new _e(r,3)),l.setAttribute("uv",new _e(a,2)),l.setIndex(o),l.computeVertexNormals();let h=new Ae(l,this.m.cloth);h.castShadow=h.receiveShadow=!0,this.scene.add(h);let c=0,u=l.attributes.position;this.motors.push((d,p)=>{let f=this.stage.camera.position;if(p<c||this.settings.quality<1||Math.abs(f.z-t)>15||f.x>-1)return;c=p+.032;let y=.58+.38*Math.sin(.77*p+t*.04)+.12*Math.sin(p*1.72);for(let v=0;v<u.count;v++){let m=a[2*v+1],g=a[2*v]*2.9+t,x=.244*y*m*m*(.8+.62*Math.sin(g-2.6*p+m))+.031*Math.sin(5.2*p+g)*m;u.setXYZ(v,r[3*v]+x,r[3*v+1]+x*.183,r[3*v+2]+Math.sin(g*.8+p*1.7)*.057*m)}u.needsUpdate=!0,l.computeVertexNormals()})}notice(e,t,i,n){ef(this,e,t,i,n);for(let r=0;r<56;r++)this.rand()}stairs(e,t){if(this.yard&&t===-1){this.box("dark",-1.96,1.786,3.62,.37,3.58,7.49),this.solid(-1.91,3.62,.39,7.48),this.box("frame",-1.708,1.374,1.596,.194,2.681,1.667),this.sign("西 側 樓 梯",-1.58,2.086,1.595,1.212,.382,fi,"green"),this.sign(`1F  行政大樓
2F  東教學樓
3F  圖書大樓`,-1.58,1.295,1.595,1.193,.66,fi,"cream"),this.hotSpot("stairs",At.stairs,-1.54,1.403,1.596,{north:!1,radius:2.8}),this.box("dark",-.06,-.113,6.264,3.804,.226,2.593),this.box("stone",-.06,3.606,6.187,3.8,.328,2.718),this.strip(.1,3.317,3.289,.75,0,!0);return}let i=t>0?0:de;this.box("cement",-.81,-.111,e-t*2.462,5.21,.208,5.261),this.box("stone",-.81,4.739,e-t*2.462,5.21,.222,5.261);for(let n of[-3.406,1.733])this.box("paint",n,2.38,e-t*2.467,.189,4.88,5.133),this.solid(n,e-t*2.465,.19,5.087);this.box("stone",-.833,2.4,e-t*4.984,5.226,4.88,.227),this.box("jade",-.833,1.537,e-t*4.859,5.226,3.04,.061),this.solid(-.84,e-t*4.456,5.289,1.154),this.box("tile",-2.586,1.564,e,1.577,3.127,.203),this.solid(-2.57,e,1.669,.204);for(let n=0;n<10;n++){let r=e-t*(1.39+.295*n);this.box("cement",.176,.081*(n+1),r,2.53,.162*(n+1),.295),this.box("dark",.175,.162*(n+1)+.005,r+t*.121,2.531,.017,.051),n%2===0&&this.bar("al",-1.132,.163*n,r,-1.132,1.113+.163*n,r,.022)}this.bar("iron",-1.133,1.105,e-t*1.39,-1.133,2.596,e-t*4.046,.049),this.bar("al",1.518,1.112,e-t*1.39,1.518,2.598,e-t*4.046,.042),this.solid(-2.162,e-t*2.603,2.159,4.436),this.sign(Ct[this.level].code+"   ↑   樓 梯 間",.11,3.22,e-t*4.778,2.351,.656,i,"blue"),this.sign("靠 右 走   請 勿 奔 跑",.163,2.589,e-t*4.762,1.981,.362,i,"red"),this.sign("樓梯間   ↑",0,2.776,e+t*.108,1.658,.332,i,"beacon"),this.strip(.233,e-t*2.761,4.411,1,fi,!0),this.hotSpot("stairs",At.stairs,.14,2.497,e-t*3.345,{radius:3.78,north:t>0})}height(e){return this.yard&&e>0?0:He((Math.max(e,-60-e)-1.19)*.549,0,1.62)}entryPoints(){if(this.open){let e=this.yard?["gate","tree","track","court"]:["tank","mast","bench"];for(let t of e){let[i,n]=Bs[t];if(t==="gate"){this.furniture("Teacher",i,n,.659,1.35,fi);continue}this.box("oak",i,.751,n,5.195,.093,.691),this.box("iron",i,.644,n,5.175,.154,.532);for(let r of[-2,0,2])this.box("iron",i+r,.325,n,.113,.651,.578);this.solid(i,n,5.22,.67,"furniture"),this.shade(i,n,6.72,1.79),this.sign(At[t][0],i,.638,n+.275,1.112,.168,0,"green"),this.lamp(i,3.85,n,16766111,2.7,8.5),this.bar("iron",i+2.785,0,n,i+2.785,3.889,n,.068),this.bar("iron",i+2.785,3.826,n,i,3.826,n,.036),this.box("yellow",i,3.751,n,.62,.091,.335),this.flare(i,3.642,n,16757864,3.6)}}this.solid(-20,-30,18,105),this.solid(0,8,92,.65),this.solid(0,-65.68,92,.563)}step(e,t,i){for(let n of this.doors)n.t!==(n.open?1:0)&&this.moveDoor(n,e,t);for(let n of this.motors)n(e,i)}dispose(){for(let e of this.owned)e.dispose?.();this.mirror?.geometry.dispose(),this.mirror?.dispose(),this.stage.flash?.dispose();for(let e of this.hot)e.spark?.material.dispose();this.stage.rain.geometry.dispose(),this.stage.rain.material.dispose(),this.scene.clear()}};var cf=s=>Math.atan2(s.y,Math.hypot(s.x,s.z)),uf=s=>Math.atan2(-s.x,-s.z),mv=s=>{let[e,t,i]=s.source;return ut(e,t,i+(s.absolute?0:Bs[ti(s.key).room][1]))},df=(s,e)=>{let t=ti(s.key);return Ct[t.level].code+"  "+At[t.room][e]+" · "+s.name[e]},mh=class{constructor(e){this.g=e,this.root=document.getElementById("receiver"),this.signal=this.root.querySelector("strong"),this.label=this.root.querySelector("b"),this.meter=this.root.querySelector("div i"),this.reset()}reset(){this.root.hidden=!0,this.source=null,this.recording=!1,this.dwell=0,this.nextPulse=0,this.lastLabel=""}set(e){if(this.reset(),!e||e.type!=="survey"||ti(e.key).level!==this.g.s.level)return;let t=mv(e);this.source=this.g.w.hotSpot("survey",e.name,t.x,t.y,t.z,{n:e,key:e.key,radius:e.range})}measure(){let e=this.source,t=this.g;if(!e||t.hidden||t.hunt.active)return;let i=t.stage.camera,n=i.getWorldDirection(ut()),r=e.p.clone().sub(i.position),a=r.length(),o=e.n,l=!o.absolute,h=ti(o.key).room;if(l&&t.area!==h||!l&&(a>o.range*2.5||i.position.x<-1.56))return;let c=uf(r)-uf(n),u=Math.atan2(Math.sin(c),Math.cos(c)),d=cf(r)-cf(n),p=r.normalize().dot(n),f=a<=o.range&&p>(t.opts.assist?.89:.973);return{strength:He((p+.025)*Math.min(1,o.range/Math.max(.01,a))),aligned:f,d:a,u,v:d}}begin(){if(!this.measure()?.aligned)return;let e=this.g;this.recording=!0,this.dwell=0,e.sound.play("click",.42),e.cue(this.source.n.sound,.68,this.source.p)}update(e){let t=this.measure(),i=this.g;if(!t){this.root.hidden||(this.root.hidden=!0,this.dwell=0,this.recording=!1);return}let n=this.source,r=n.n;this.root.hidden=!1;let{d:a,u:o,v:l,strength:h,aligned:c}=t;if(i.time>this.nextPulse&&!this.recording&&(this.nextPulse=i.time+Math.max(1.9,5.8-2*h),i.sound.play(r.sound,.081+.24*h,n.p,.965)),this.recording){if(this.dwell=He(this.dwell+(c?e*.604:-e*1.34)),this.dwell>=1){this.reset(),i.sound.play("click",.38,null,.89),i.resolve(r);return}!c&&!this.dwell&&(this.recording=!1)}let u=a>r.range?i.tr("靠近","MOVE CLOSER"):Math.abs(o)>Math.abs(l)?o>0?"◀":"▶":l>0?"▲":"▼",d=c?this.recording?i.tr("錄音中　保持方向","RECORDING   Keep still"):i.tr("訊號穩定","LOCKED"):i.opts.help?u+"　"+r.name[i.L]:r.name[i.L];d!==this.lastLabel&&(this.label.textContent=d,this.lastLabel=d),this.signal.textContent=this.recording?"● REC":Math.round(h*100)+"%",this.meter.style.transform="scaleX("+(this.recording?this.dwell:h)+")",this.root.classList.toggle("recording",this.recording)}};var pf=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),dM=new he;function fv(s){return s.lib.imprint?s.lib.imprint:s.lib.imprint=Vt(112,208,(e,t,i)=>{let n=ft(478);e.beginPath(),e.moveTo(13,84),e.bezierCurveTo(6,51,22,14,48,12),e.bezierCurveTo(95,9,105,50,92,94),e.bezierCurveTo(68,146,90,178,73,190),e.bezierCurveTo(35,209,24,179,28,155),e.lineTo(13,84),e.clip(),e.fillStyle="rgba(255,255,255,.85)",e.fillRect(0,0,t,i),e.globalCompositeOperation="destination-out";for(let r=0;r<17;r++)e.lineWidth=r===10?7:3,e.strokeStyle="#fff9",e.beginPath(),e.moveTo(0,r*13),e.lineTo(54,r*13+7),e.lineTo(t,r*13),e.stroke();for(let r=0;r<900;r++)e.fillStyle="rgba(0,0,0,"+(.15+n()*.58)+")",e.fillRect(n()*t,n()*i,n()*4,n()*5)})}var fh=class{constructor(e,t){this.h=e,this.g=e.game,this.w=e.w,this.Figure=t,this.crowd=[],this.flock=[],this.prints=[],this.spots=[],this.rainClock=0,this.reverseTo=-1,this.started=0,this.age=0,this.sweep=null,this.rowSeen=!1,this.fixtures=["lit","yellow","weak"].map(i=>[this.w.m[i],this.w.m[i].color.clone()]),this.openMirror()}openMirror(){let e=this.w,t=e.level==="east"?"wc":e.level==="care"?"wash":null;if(!t)return;let i=t==="wc"?-45:-55,n=new Os(e.own(new kt(5.68,.811)),{color:6909544,textureWidth:896,textureHeight:310,clipBias:.002,multisample:0});n.position.set(-6.12,1.626,i+1.199),n.visible=!1;let r=new this.Figure(e),a=n.onBeforeRender;n.onBeforeRender=(o,l,h,...c)=>{if(h!==this.g.stage.camera)return;let u=e.mirror,d=u?.visible;u&&(u.visible=!1),!this.h.active&&!this.g.hidden&&this.g.progress.ci>0&&(r.root.position.copy(h.position),r.root.position.y=this.g.crouch?-.52:-.01,r.root.position.z+=.176,r.root.rotation.y=h.rotation.y+de,r.pose(this.g.time,0,0,!1,!0),r.head.rotation.z=this.g.progress.ci>1?-.325:.102);try{a.call(n,o,l,h,...c)}finally{r.root.visible=!1,u&&(u.visible=d)}},e.scene.add(n),e.own(n),this.glass=n}corridor(e=6){let{g:t}=this,i=t.p,n=Math.cos(i.yaw)>0?-1:1,r=i.z+e*n;return{x:0,z:He(r<-58||r>-.6?i.z-e*n:r,-58.4,-1.6),dir:n}}rollCall(){let{g:e,w:t}=this,i=this.corridor(8.2);(e.p.x>3.5||e.p.x<-2.3)&&(i.z=He(e.p.z,-57,-3));for(let n=0;n<5;n++){let r=this.crowd[n]??=new this.Figure(t),a=[-.69,.016,.694,-.4,.414][n],o=i.z+i.dir*(n<3?0:.84),l=r.root.position;if(t.blocked(a,o,.16,!0)){r.root.visible=!1;continue}l.set(a,t.height(o),o),r.root.rotation.y=Math.atan2(e.p.x-a,e.p.z-o)+de,r.root.scale.setScalar(1+.033*Math.sin(n*13)),r.pose(0,0,0,!1,!0)}this.rowLife=16,this.rowSeen=!1,this.rowTime=0,e.cue("static",.51,{x:.3,z:i.z,y:1.6})}row(e){if(!(this.rowLife>0))return;let{g:t}=this,i=t.stage.camera;this.rowLife-=e;let n=this.crowd[1].root.position.clone().sub(i.position);n.y+=1.28;let r=i.getWorldDirection(ut()).dot(n.normalize())>.796;if(this.w.pathClear(t.p,this.crowd[1].root.position,0,!0)&&r&&(this.rowSeen=!0),this.rowSeen&&(this.rowTime+=e),this.rowLife<=0||this.h.active||this.rowSeen&&(!r||this.rowTime>4.3||pf(t.p,this.crowd[1].root.position)<1.85)){for(let o of this.crowd)o.root.visible=!1;this.rowLife=0,this.rowSeen&&(this.h.stun=.434,t.cue("knock",.416));return}for(let[o,l]of this.crowd.entries()){if(!l.root.visible)continue;let h=l.root.position;l.root.rotation.y=Math.atan2(t.p.x-h.x,t.p.z-h.z)+de*(1-He((this.rowTime-.54-.116*o)*1.83)),l.pose(t.time+o*.314,0,0,!1,!0),l.head.rotation.z=Math.sin(o*9)*.2-.16}}reverse(){this.reverseTo=this.g.time+13.4;let{w:e}=this,t=this.corridor(4.9),i=ft(4819);for(let n=0;n<23;n++){let r=this.flock[n]??=e.lib.prop(n%3===0?"Fish":"Crane");r.parent||e.scene.add(r),r.visible=!0,r.scale.setScalar(.73+i()*.56),r.userData.path={x:i()*1.776-.93,z:t.z+(i()-.5)*6.559,phase:Ht*i(),time:i()*4,speed:i()*.3+.13}}this.takeOff=this.g.time}flying(){let e=this.g.time-this.takeOff;for(let t of this.flock)if(t.visible){let{x:i,z:n,phase:r,time:a,speed:o}=t.userData.path,l=Math.max(0,e-a),h=.021+o*l*(1+.031*l)+.053*Math.sin(r+l*4)*He(l);if(h>3.208||e>17){t.visible=!1;continue}t.position.set(i+.227*Math.sin(l+r),h,n+.464*Math.cos(l*.72+r)),t.rotation.set(Math.sin(l*2+r)*.41*He(l),r+l*.91,.273*Math.sin(l*3.4)*He(l))}}trail(){let{g:e,w:t}=this,i=this.corridor(5.1),n=e.p.z>i.z?1:-1;this.printGeo??=t.own(new kt(.129,.289)),this.trailAge=0,this.printLife=15;for(let r=0;r<14;r++){let a=this.prints[r];if(!a){let l=t.own(new _t({color:198926,map:fv(t),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));a=this.prints[r]=new Ae(this.printGeo,l),a.renderOrder=2,t.scene.add(a)}a.visible=!1,a.userData.shown=!1;let o=i.z+r*.562*n;a.position.set(.14*(r%2?1:-1)+.32*Math.sin(r*.34),t.height(o)+.019,o),a.rotation.set(-de/2,0,(n>0?de:0)+.139*(r%2?1:-1)),a.scale.x=r%2?1:-1}}footsteps(e){if(this.printLife>0){this.printLife-=e,this.trailAge+=e;for(let[t,i]of this.prints.entries()){let n=this.trailAge-t*.399;i.visible=n>0&&n<8.6&&i.position.z<-.36&&i.position.z>-59,i.visible&&(i.userData.shown||(this.g.sound.play("step"+t%3,.584,i.position,.673),i.userData.shown=!0),i.material.opacity=.97*He((8.6-n)/2.1))}}}emptyDesk(){let{g:e,w:t}=this,i=this.corridor(5.7);if(!this.bench){let n=this.bench=new lt,r=t.lib.prop("Desk"),a=t.lib.prop("Chair"),o=t.lib.prop("Fish");n.add(r,a,o),a.position.set(.021,0,.559),a.rotation.y=.22,o.position.set(.068,.762,-.025),t.scene.add(n)}this.bench.position.set(.069,.032,i.z),this.bench.rotation.set(0,this.g.p.z>i.z?0:de,0),this.bench.visible=!0,this.deskAge=0,this.hasDropped=!1,e.cue("creak",.661,this.bench.position,.719)}lift(e){let t=this.bench;if(!t?.visible)return;this.deskAge+=e;let i=this.deskAge,n=pf(this.g.p,t.position)<1.35,r=He(i*.465)*.786;t.position.y=(r+.019+.063*Math.sin(2.2*i))*He(1-Math.max(0,i-4.2)**2*5.1),t.rotation.z=.132*r*Math.sin(i*2),t.rotation.x=.127*r,!this.hasDropped&&(i>4.64||n)&&(this.hasDropped=!0,this.g.sound.play("gate",.6,t.position,.82),this.g.impact(.133)),(n||i>6.48||this.h.active)&&(t.visible=!1,this.h.stun=.431)}signal(e){e==="row"&&this.rollCall(),e==="empty"&&this.emptyDesk(),e==="wetsteps"&&this.trail(),e==="reverse"&&this.reverse()}update(e){let{g:t,h:i}=this;if(this.glass){let n=t.stage.camera,r=n.position;this.glass.visible=t.opts.quality>0&&r.x<-1.6&&r.z>this.glass.position.z&&r.z<this.glass.position.z+4.15&&n.getWorldDirection(ut()).z<.2}this.rainClock+=e*(t.time<this.reverseTo?-1:1),this.row(e),this.flying(),this.footsteps(e),this.lift(e);for(let[n,r]of this.fixtures)n.color.copy(r).multiplyScalar(.041+.959*i.power)}};var $n=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),$u=class{constructor(e){this.world=e,this.cell=.295,this.width=e.open?130:51,this.depth=254,this.solid=new Uint8Array(this.width*this.depth);for(let t of e.blocks){if(t.tag==="door")continue;let[i,n]=this.to(t.left-.45,t.top-.45),[r,a]=this.to(t.right+.45,t.bottom+.45);for(let o=i;o<=r;o++)for(let l=n;l<=a;l++){let h=l*this.width+o,c=this.point(h);ph(t,c.x,c.z,.209)&&(this.solid[h]=1)}}}to(e,t){return[He(Math.round((e+10.53)/this.cell),0,this.width-1),He(Math.round((t+65.71)/this.cell),0,this.depth-1)]}point(e){return{x:e%this.width*this.cell-10.53,z:Math.floor(e/this.width)*this.cell-65.71}}near(e){let[t,i]=this.to(e.x,e.z),n=-1,r=999;for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){let l=t+a,h=i+o,c=h*this.width+l;if(l<0||l>=this.width||h<0||h>=this.depth||this.solid[c])continue;let u=this.point(c),d=$n(e,u);d<r&&(n=c,r=d)}return n}find(e,t,i=!1){let n=this.near(e),r=this.near(t),a=this.width;if(n<0||r<0)return[];let o=this.solid.slice(),l=o.length;if(i){for(let m of this.world.doors)if(m.t<.72){let[g,x]=this.to(m.x,m.z);for(let _=-1;_<=1;_++)for(let M=-3;M<=3;M++)o[(x+M)*a+g+_]=1}}let h=new Int32Array(l),c=new Int32Array(l).fill(-1),u=0,d=1;h[0]=n,c[n]=n;let p=[-1,1,-a,a,-1-a,1-a,-1+a,1+a];for(;u<d&&c[r]<0;){let m=h[u++],g=m%a;for(let x of p){let _=m+x;_<0||_>=l||o[_]||c[_]>=0||Math.abs(_%a-g)>1||Math.abs(x)>1&&Math.abs(x)!==a&&(o[m+_%a-g]||o[_-_%a+g])||(h[d++]=_,c[_]=m)}}if(c[r]<0)return[];let f=[];for(let m=r;m!==n;m=c[m])f.unshift(this.point(m));if(!f.length)return[this.point(r)];let y=e,v=[];for(let m=1;m<f.length;m++){let g=f[m];this.world.blocks.some(x=>(i||x.tag!=="door")&&Fr(x,y.x,y.z,g.x,g.z,.234))&&(y=f[m-1],v.push(y))}return v.push(f.at(-1)),v}},Or=class{constructor(e){if(this.root=new lt,e.scene.add(this.root),this.trunk=e.lib.prop("Uniform"),this.trunk.position.y=1.074,this.head=e.lib.prop("BlankFace"),this.head.position.set(0,.51,.054),this.trunk.add(this.head),!e.lib.numbered){let n=Vt(300,98,(r,a,o)=>{r.fillStyle="#263831",r.textAlign="center",r.textBaseline="middle",r.font="600 67px Ming, serif",r.fillText("二七 26",150,50,287)});e.lib.numbered=new ct({transparent:!0,map:n,roughness:.97,opacity:.93})}let t=new Ae(e.own(new kt(.096,.031)),e.lib.numbered);t.position.set(.094,.269,.124),this.trunk.add(t),this.root.add(this.trunk),this.sides=[];for(let n of[-1,1]){let r=e.lib.prop("Arm"),a=e.lib.prop("Wrist"),o=e.lib.prop("Thigh"),l=e.lib.prop("Shin");this.trunk.add(r),r.position.set(.189*n,.285,.018),r.add(a),a.position.y=-.283,a.scale.x=n,this.trunk.add(o),o.position.set(.083*n,-.201,0),o.add(l),l.position.y=-.433,this.sides.push({s:n,arm:r,hand:a,leg:o,calf:l})}let i=new Ae(e.own(new kt(.92,.635)),e.m.shadow);i.rotation.x=-de/2,i.position.y=.022,this.root.add(i),this.root.visible=!1}pose(e,t,i,n=!1,r=!1){this.root.visible=!0;let a=Math.min(1,i*.34);this.trunk.position.y=1.088+Math.cos(t*2)*.024*a+Math.sin(e*3.9)*.006,this.trunk.rotation.set(.029+.18*a,.078*Math.sin(t)*a,.02*Math.cos(t));let o=Math.pow(Math.max(0,Math.cos(e*5.341)),17);this.head.rotation.set(.19+Math.sin(e*3.2)*.039-.21*a-.148*o,.039*Math.sin(e*2.15)+.118*o,n?-.52:r?.425:.139+.254*o),this.head.position.x=.009*Math.sin(e*2.23)+.017*o;for(let{s:l,arm:h,hand:c,leg:u,calf:d}of this.sides){let p=t+(l<0?de:0),f=Math.sin(p);u.rotation.x=-f*.68*a-.07-.18*a,d.rotation.x=.126+Math.pow(Math.max(0,-Math.cos(p)),1.2)*a*1.037,h.rotation.x=n?-1.41+.08*l:f*.62*a+.085+Math.sin(e*3+l)*.053,h.rotation.z=l*(.117+.078*a)+Math.sin(t*.47)*.03,c.rotation.x=n?-.297+.101*l:-.18-a*(.795-.234*f)}}},gh=class{constructor(e,t){this.w=e,this.game=t,this.pathfinder=new $u(e),this.figure=new Or(e),this.active=!1,this.panic=0,this.threat=0,this.vision=0,this.timer=0,this.stun=0,this.sinceEvent=0,this.tick=0,this.hideTime=0,this.step=0,this.noiseAt=0,this.delay=44+Math.random()*42,this.phenomena=new fh(this,Or),this.nextTrain=40+Math.random()*63,this.wet=0,this.weather=0,this.bolt=0,this.power=1,this.nextThunder=9+Math.random()*25}openSpawn(e,t){let i=this.w;return this.pathfinder.point(this.pathfinder.near({x:e,z:t}))}appear(e=!1,t=!1){if(this.active||this.game.hidden)return;let i=this.game.p,n=this.game.stage.camera.getWorldDirection(ut()),r=e?.745:6.3,a=this.openSpawn(i.x+n.x*r,i.z+n.z*r);!e&&!t&&($n(a,i)<3||!this.w.pathClear(i,a,0,!0))||(this.vision=e?.36:1.68,this.sting=e,this.figure.root.position.set(a.x,this.w.height(a.z),a.z),this.figure.root.rotation.y=Math.atan2(i.x-a.x,i.z-a.z),this.figure.pose(this.game.time,0,0,e,!0),e?(this.game.cue("snap",.56),this.game.impact(.38),this.panic=.84):this.game.cue("breath",.67,{x:a.x,z:a.z,y:1.6}))}start(e){if(this.active||this.game.hidden)return;let t=this.game,i=t.p,n=e==="firsthunt"?11:e==="stalk"?16:9,r=this.openSpawn(.3,i.z+(i.z<-30?n:-n));this.pos={x:r.x,z:r.z},this.active=!0,this.vision=0,this.hideTime=0,this.sting=!1,this.kind=e,this.duration=e==="longhunt"?49:e==="firsthunt"?27:35,this.timer=0,this.pathAt=0,this.foot=0,this.target={x:i.x,z:i.z},this.seen=0,this.lastKnown=0,this.ang=0,this.alert=e!=="stalk",this.searchTime=0,this.figure.root.visible=!0,this.panic=.52,t.cue(e==="firsthunt"?"bell":"knock",.73,this.pos,e==="stalk"?.72:.9),t.message("那件制服在找你。繞過轉角，或在鐵櫃前按 E 躲藏。","It is looking for you. Break sight or press E at a locker.",5.6),this.step=0}end(){this.active=!1,this.vision=0,this.figure.root.visible=!1,this.timer=0,this.sting=!1,this.sinceEvent=0,this.delay=60+Math.random()*53,this.game.s.encounter=null}trigger(e){this.sinceEvent=0,this.phenomena.signal(e);let t=this.game;if(["pursue","stalk","firsthunt","longhunt"].includes(e))return this.start(e);(e==="shadow"||e==="mirror")&&(this.appear(!1,!0),this.stun=.77),["flash","double"].includes(e)&&this.appear(!0),(e==="storm"||e==="flash")&&this.thunder(),e==="reverse"&&(t.cue("bell",.51,null,.75,!0),this.stun=1.41),e==="black"&&(t.cue("click",.73),this.stun=4.82),(e==="phone"||e==="knock"||e==="echo")&&t.cue(e==="echo"?"train":e,.61,{x:-4,z:t.p.z-1.5,y:1.1}),e==="echo"&&!this.w.under&&Ku(this),e==="steps"&&(this.stepGhost=3.7,this.stepPos={x:t.p.x-.53,z:t.p.z-2.89,y:.1},this.lastGhost=0),["shutter","creak","drip","page","rotor","ticks","hum","bounce","surf","ivory","leaves","static"].includes(e)&&t.cue(e,.71,{x:t.p.x-.74,z:t.p.z+1.41,y:1.31}),e==="bell"&&t.cue("pa1",.77,{x:-1,z:t.p.z-2.3,y:2.71})}thunder(){this.bolt=this.game.opts.flash?.91:.18,this.nextThunder=18+Math.random()*44,this.game.cue("thunder",this.w.under?.22:.43,null,.83+Math.random()*.33)}spontaneous(){let e=this.game,t=e.progress.ci,i=["steps","breath","knock","flicker","echo","phone","shadow","untie","radio","wetsteps"];t>=1&&i.push("stalk","empty","row"),t>=2&&i.push("black","double","pursue");let n;do n=i[Math.floor(Math.random()*i.length)];while(e.s.scares.slice(-3).includes(n));e.s.scares.push(n),e.s.scares=e.s.scares.slice(-8),this.sinceEvent=0,this.delay=64+Math.random()*57-t*10;let r={x:e.p.x-1.2,z:e.p.z+2,y:1.23};if(n==="steps")this.stepGhost=3.2,this.stepPos={...r},this.lastGhost=0;else if(n==="untie"){let a=this.w.doors.filter(o=>$n(o,e.p)>2&&$n(o,e.p)<11);a.length?e.slide(a[Math.floor(Math.random()*a.length)],!0):e.cue("knock",.42,r)}else n==="radio"?e.cue("pa"+(t+1),.67,r,.955):n==="breath"?e.cue("breath",.69,r,.841):n==="flicker"?this.stun=.96:this.trigger(n)}update(e){let t=this.game,i=t.s,n=t.p,r=t.progress.ci;if(this.sinceEvent+=e,this.w.train){let d=this.w.train;if(this.nextTrain-=e,this.nextTrain<=0&&Ku(this),d.visible){let p=d.position.z;d.position.z+=e*14.6,p<n.z-30&&d.position.z>=n.z-30&&t.cue("train",.87,{x:Math.max(n.x+2,Math.min(n.x+8,30.3)),y:3,z:n.z-2}),d.position.z>98&&(d.visible=!1)}}if(this.nextThunder-=e,this.weather=He(.62+.24*Math.sin(t.time*.039)+.119*Math.sin(t.time*.127)+r*.05,.24,1),this.bolt=Math.max(0,this.bolt-e*3.8),this.nextThunder<0&&this.thunder(),this.stun=Math.max(0,this.stun-e),this.power=this.stun>0?t.opts.flash&&this.stun<.46&&Math.sin(t.time*20)>.3?.75:.035:1,this.phenomena.update(e),this.stepGhost>0&&(this.stepGhost-=e,this.lastGhost-=e,this.lastGhost<=0&&(this.lastGhost=.389,this.stepPos.z+=.742,t.sound.play("step1",.42,this.stepPos,.716))),!this.active){this.panic=ln(this.panic,0,e*.394),this.vision>0?(this.vision-=e,this.figure.pose(t.time,0,0,this.sting,!0),this.vision<=0&&(this.figure.root.visible=!1,this.sting=!1)):!t.hidden&&this.sinceEvent>this.delay&&i.step>1&&t.progress.act.fx!=="final"&&this.spontaneous();return}this.timer+=e,this.pathAt-=e,this.foot-=e;let a=this.pos,o=$n(a,n),l=t.moving?t.running?13:t.crouch?1.94:5.15:.73,h=!t.hidden&&o<(t.crouch&&!i.torch?4.52:16)&&this.w.pathClear(a,n,0,!0);if(!t.hidden&&(h||l>o)?(this.target={x:n.x,z:n.z},this.alert=!0,this.seen=this.timer,this.lastKnown=this.timer):this.timer-this.seen>4.46&&(this.alert=!1),!this.alert&&$n(a,this.target)<1.24&&(this.target=this.openSpawn(0,He(this.target.z+Math.random()*17-8.5,-58,-1)),this.pathAt=0),t.hidden&&(this.hideTime+=e,this.hideTime>5.1+r*.9)){this.end(),t.message("走廊安靜了。","The corridor is quiet.",3),t.achieve("HIDE"),t.save();return}if(!t.hidden&&h&&o<.791&&this.timer>1.41){this.end(),t.die();return}if(this.timer>this.duration&&o>3||!h&&this.timer-this.lastKnown>12.8&&this.timer>15){this.end(),t.save();return}this.pathAt<=0&&(this.pathAt=.42,this.path=this.pathfinder.find(a,this.target));let c=this.alert?this.kind==="firsthunt"?1.63:1.96+.226*r:1.02;c*=this.timer<1.4?.15:1,t.hidden&&(c=.68);let u=this.path?.[0];if(u&&$n(a,u)<.11&&(this.path.shift(),u=this.path[0]),u){let d=Math.atan2(u.x-a.x,u.z-a.z);this.ang+=Math.atan2(Math.sin(d-this.ang),Math.cos(d-this.ang))*He(e*8);let p=Math.min($n(a,u),e*c),f=a.x+Math.sin(d)*p,y=a.z+Math.cos(d)*p;for(let v of this.w.doors)if(v.t<.83&&ph(v.block,f,y,.286)){v.open||t.slide(v,!0),c=0;break}c>0&&(a.x=f,a.z=y,this.step+=p*4.36),c&&this.foot<=0&&(this.foot=.689/c,t.sound.play("step"+(this.foot>.45?0:2),.46,a,.63))}else c=0;this.figure.root.position.set(a.x,this.w.height(a.z),a.z),this.figure.root.rotation.y=this.ang,this.figure.pose(t.time,this.step,c,o<1.619,!1),this.panic=ln(this.panic,t.hidden?.53:He(.32+(16-o)/22,.38,1),e*2)}};var Qu={drip:["水滴落進水槽","Water drips into a basin"],rotor:["風扇慢慢停下","A fan winds down"],ticks:["秒針一格格走著","A clock ticks"],ivory:["鋼琴響了四個音","Four piano notes"],page:["一頁紙翻過去","A page turns"],bounce:["球在空地上彈跳","A ball bounces"],leaves:["風穿過雨中的葉子","Wind through wet leaves"],static:["收音機雜訊","Radio interference"],creak:["木板發出擠壓聲","Wood creaks under pressure"],shutter:["相機快門聲","Camera shutter"],hum:["電流的嗡鳴","A low electrical hum"],surf:["海浪打上岸","Waves on the shore"],bell:["校園鐘聲，遠處","A distant school bell"],knock:["門板上傳來四、二、三下敲擊","Four, two, three knocks"],phone:["一支老電話在響","An old phone rings"],glass:["玻璃瓶輕碰兩聲","Two glass clinks"],train:["一列區間車進站","A local train pulls in"],gate:["生鏽的鉸鏈轉動","Rusty hinges turn"],click:["卡座停止","The deck stops"],rain:["雨滴敲打屋簷","Rain patters under the eaves"],breath:["靠近耳邊的呼吸","Breathing close to your ear"],snap:["磁帶突然斷裂","A tape snaps"],thunder:["雷聲滾過校舍","Thunder across the school"],pa1:["廣播　各位同學請注意，放學後請儘速離校。","PA   Attention, students. Please leave promptly after school."],pa2:["廣播　二年七班，二十六號，請到廣播室。","PA   Class 2-7, number 26. Report to the PA studio."],pa3:["廣播　現在是下午五點零三分。","PA   The time is now 5:03 PM."],pa4:["廣播　校慶特別節目，即將開始。","PA   The anniversary programme is about to begin."]},vh=class{constructor(e){this.s=e,this.bank={},this.loading={},this.buses={},this.loops={},this.mode="title"}init(){if(this.ctx){this.ctx.resume().catch(()=>{});return}try{let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.master=e.createDynamicsCompressor(),this.master.threshold.value=-11,this.master.ratio.value=5,this.master.connect(e.destination);for(let t of["music","fx","amb"]){let i=e.createGain();i.connect(this.master),this.buses[t]=i}this.apply(),e.resume().catch(()=>{}),this.ensure()}catch(e){console.warn("Audio unavailable",e),this.ctx=null}}apply(){if(this.ctx)for(let e in this.buses)this.buses[e].gain.setTargetAtTime(this.s[e]*.84,this.ctx.currentTime,.06)}load(e){if(this.ctx)return this.loading[e]||(this.loading[e]=Um("assets/sound/"+e+".mp3").then(t=>this.ctx.decodeAudioData(t)).then(t=>this.bank[e]=t).catch(()=>{delete this.loading[e]})),this.loading[e]}ensure(){for(let e of["rain","click","paperfx","bell","slide","found","step0","step1","step2","step3","step4","step5","error","heart","wind","breath","snap","chase","knock","phone","thunder","glass","gate","train","pa1","pa2","pa3","pa4","drip","rotor","ticks","ivory","page","bounce","leaves","static","creak","shutter","hum","surf"])this.load(e)}create(e,t,i,n,r,a,o){let l=this.ctx,h=l.createBufferSource();if(o&&!this.bank[e+"Reverse"]){let d=this.bank[e],p=l.createBuffer(d.numberOfChannels,d.length,d.sampleRate);for(let f=0;f<d.numberOfChannels;f++)p.getChannelData(f).set(d.getChannelData(f).slice().reverse());this.bank[e+"Reverse"]=p}h.buffer=this.bank[e+(o?"Reverse":"")],h.loop=a,h.playbackRate.value=r;let c=l.createGain();c.gain.value=t;let u=null;return n?(u=l.createPanner(),u.panningModel="HRTF",u.distanceModel="inverse",u.refDistance=3.4,u.maxDistance=40,u.rolloffFactor=1.19,u.setPosition(n.x,n.y||1,n.z),h.connect(u),u.connect(c)):h.connect(c),c.connect(this.buses[i]),h.onended=()=>{h.disconnect(),u?.disconnect(),c.disconnect()},h.start(),{src:h,gain:c,pan:u}}play(e,t=.5,i=null,n=1,r=!1,a="fx"){if(this.ctx){if(this.onSound?.(e,t,i,n,r),this.bank[e])return this.create(e,t,a,i,n,!1,r);this.load(e).then(o=>{o&&this.create(e,t,a,i,n,!1,r)})}}tone(e,t=.49){let i=this.ctx;if(!i)return;let n=i.createGain(),r=i.currentTime;n.gain.setValueAtTime(1e-4,r),n.gain.exponentialRampToValueAtTime(.17,r+.018),n.gain.exponentialRampToValueAtTime(1e-4,r+t),n.connect(this.buses.fx);let a=[220,293.66,329.63,349.23,440,523.25][e];for(let o of[1,2.005]){let l=i.createOscillator();l.frequency.value=a*o,l.connect(n),l.start(),l.stop(r+t+.1)}}loop(e,t,i="amb",n=1,r=.62){if(!this.ctx)return;if(!this.bank[e]){t>0&&this.load(e);return}let a=this.loops[e];if(!a){if(t<.002)return;a=this.loops[e]=this.create(e,0,i,null,n,!0,!1)}let o=this.ctx.currentTime;(Math.abs(a.amp-t)>.004||a.amp===void 0||t===0&&a.amp>0)&&(a.gain.gain.setTargetAtTime(t,o,r),a.amp=t,a.quiet=t===0?o:0),Math.abs(a.src.playbackRate.value-n)>.01&&a.src.playbackRate.setTargetAtTime(n,o,.11),!t&&a.quiet&&o-a.quiet>r*6&&(a.src.stop(),delete this.loops[e])}update(e,t,i,n,r,a,o,l){if(!this.ctx)return;let h=this.ctx.listener,c=e?.getWorldDirection(e.position.clone());c&&(h.setPosition(e.position.x,e.position.y,e.position.z),h.setOrientation(c.x,c.y,c.z,0,1,0));let u=t==="title",d=t==="ending",p=t!=="play"&&!u&&!d,f=u?"arrival":d?{silence:"leader",repeat:"return",name:"present",sea:"sea"}[l]:a>.35?"chase":["absence","paper","below","relay"][i]||"arrival";this.song&&f!==this.song&&this.loop(this.song,0,"music",1,.36),this.song=f;for(let v in this.loops)this.loops[v].amp===0&&v!==f&&this.loop(v,0);let y=e?.position.x>1.61;this.loop(f,(u?.41:d?.68:a>.35?.52:.36)*(p?.57:1),"music",1,.34),this.loop("rain",d?.038:u?.42:(n==="base"?.054:y?.71:e?.position.x<-2?.224:.484)*r,"amb"),this.loop("wind",d?.03:u?.104:n==="sky"?.26:n==="base"?.18:.118,"amb"),this.loop("heart",p||d||u?0:.5*a+.103*o,"fx",1+.65*a,.19),this.loop("breath",p||d||u?0:.4*a+.24*o,"fx",.93+.31*o,.26)}};function $e(s){if(Array.isArray(s))return s;let e=s.split("|");if(e.length!==2)throw Error("Missing translation: "+s);return e}var Qn=(s,e,t,i,n)=>({name:$e(s),time:e,opening:$e(t),levels:i,cases:n}),Me=(s,e,t,i,...n)=>({name:$e(s),goal:$e(e),end:$e(t),fx:i,waves:n.map(r=>Array.isArray(r)?r:[r])}),J=(s,e,t,i="File",n="")=>({key:s,name:$e(e),text:$e(t),model:i,image:n,type:"note"}),ve=(s,e,t,i,n="Book")=>({...J(e,t,i,n),id:s,type:"item"}),Ot=(s,e,t,i,n,r,a="",o="",l="")=>({...J(s,e,t,o||{pin:"Book",order:"File",choice:"File",tune:"Cassetter",mix:"Mixer",circuit:"Computer",melody:"Cassetter",photo:"File",use:"Bag",align:"Tape",transmit:"Microphone",rewind:"Reel"}[i],l),type:i,answer:["order","choice"].includes(i)?n.split("~").map($e):n,hint:$e(r),after:a?$e(a):null}),so=(s,e,t,i)=>({...J(e,t,i,"Crane"),chapter:s,type:"crane"}),ot=(s,e,t,i,n="Book",r="")=>({...J(e,t,i,n,r),chapter:s,type:"echo"}),gi=(s,e,t,i,n,r)=>Ot(s,e,t,"pin",i,n,r),tt=(s,e,t,i,n,r,a="Bag")=>Ot(s,e,t,"use",i,n,r,a),gt=(s,e,t,i,n,r)=>Ot(s,e,t,"choice",i,n,r),qt=(s,e,t,i,n,r)=>Ot(s,e,t,"order",i,n,r),Br=(s,e,t,i,n,r)=>Ot(s,e,t,"mix",i,n,r),zr=(s,e,t,i,n,r)=>Ot(s,e,t,"circuit",i,n,r),es=(s,e,t,i,n,r)=>Ot(s,e,t,"align",i,n,r),ed=(s,e,t,i,n,r)=>Ot(s,e,t,"melody",i,n,r),Gr=(s,e,t,i,n,r)=>Ot(s,e,t,"tune",i,n,r),Hr=(s,e,t,i,n,r)=>Ot(s,e,t,"photo",i,n,r,"File",i),Vr=(s,e,t,i,n,r)=>Ot(s,e,t,"rewind",i,n,r),Hi=(s,e,t,i,n,r,a)=>({...Ot(s,e,t,"choice",i,r,a),type:"select",count:n}),Ri=(s,e,t,i,n,r)=>({...Ot(s,e,t,"pairs",i,n,r,"File"),answer:i.split("~").map(a=>a.split("/").map($e))}),yh=(s,e,t,i,n,r,a)=>({...Ot(s,e,t,"weigh",i,r,a,"Mixer"),target:n}),vi=(s,e,t,i,n,r,a,o="field")=>Ot(s,e,t,"mark",[i,n],r,a,"File",o),mf=(s,e,t,i,n,r)=>Ot(s,e,t,"lights",i,n,r,"Computer"),Bt=(s,e,t,i)=>({...J(s,e,t,"Microphone"),type:"listen",sound:i}),In=(s,e,t,i,n)=>({...J(s[0],e,t,"Tape"),type:"trail",keys:s,hint:$e(i),after:$e(n)}),Ii=(s,e,t,i,n="File")=>({...J(s,e,t,n),type:"negative",hint:$e(i)}),ts=(s,e,t,i,n="Tape")=>({...ve(s,e,t,i,n),type:"memory"}),Rt=(s,e,t,i,n,r,a=6.8,o=!1)=>({...J(s,e,"把準星對準聲源，指示燈亮時按互動鍵，保持方向直到錄音完成。|Face the sound source. Interact once at signal lock and hold your aim until the recording ends.","Microphone"),type:"survey",source:t,sound:i,range:a,absolute:o,hint:$e(n),after:$e(r)});function Pn(s,e,t,i,n,r,a,o){let l={clockwork:"Alarm",ink:"Book",itinerary:"File",offset:"Camera",splice:"Reel",bands:"Mixer",periscope:"Camera",roster:"Book"}[s];return{...Ot(e,t,i,s,n,a,o,l,r.image||""),...r}}var is=(s,e,t,i,n,r,a)=>Pn("clockwork",s,e,t,n%720,{start:i%720},r,a),Wr=(s,e,t,i,n,r)=>Pn("ink",s,e,t,i.join(""),{},n,r),jr=(s,e,t,i,n,r,a,o)=>Pn("itinerary",s,e,t,i,{checks:n,blocked:r},a,o),Xr=(s,e,t,i,n,r,a)=>Pn("offset",s,e,t,n,{image:i},r,a),qr=(s,e,t,i,n,r,a)=>Pn("splice",s,e,t,n,{length:i},r,a),xh=(s,e,t,i,n,r,a)=>{let o=[0,1,2].map(l=>i.reduce((h,c,u)=>h+(n>>u&1?c[l]:0),0));return Pn("bands",s,e,t,n,{channels:i,target:o},r,a)},_h=(s,e,t,i,n,r,a,o,l,h,c)=>Pn("periscope",s,e,t,l.split("").map(Number),{entry:i,exit:n,mirrors:r,obstacles:a,initial:o.split("").map(Number)},h,c),bh=(s,e,t,i,n,r,a)=>Pn("roster",s,e,t,n,{given:i},r,a);var ff=[[0,Me("不留名字的書|A book without names","順著書架上的錄音索引，找出第一次借帶的條件。|Trace the lending rules attached to the first loan of the tape.","我用她的筆簽過字。那支筆斷水，我簽到最後一個安字時，在掌心畫了好幾圈。|I signed in her pen. The ink ran out on the last stroke of my name. I remember scribbling circles on my palm.","empty",Rt("stack.a","藏書室的橫牌|Hanging library sign",[-5.95,2.698,0],"page","在藏書室中間往上看，對準「借書憑證」。|Look up at the green borrowing sign in the middle of the stacks.","書頁被一根指頭壓住了。三秒後，傳來撕下書背膠條的聲音。|A finger holds the page. Three seconds pass. The sound of a label peeling off a spine."),[J("stack.h","圖書志工的便條|Library aide’s note",`借閱櫃背面有三個收件口。
白色給一般書、綠色給試聽片、灰色給借出申請。

天冷的時候，灰色那個特別難開。|Three slots. White for books, green for listening copies, grey for loan requests.

The grey flap sticks in the cold.`),ve("cardstock","read.c","灰色卡紙|Grey card","卡紙的頂端壓著一個箭頭。對光看，背後有兩個沒填的方格。|An arrow at the top. Two empty boxes against the light.","File"),J("read.e","跨社團借用|Interclub loans","試聽只需登記時間。將作品拿去播出，要列出「使用人」與「用途」，另附作者同意的記錄。|Log the time for listening. Broadcast requests need a user, a purpose and a separate record of the creator’s consent.")],Ri("read.d","還書口|Returns","整理掉在地上的三張標籤。|Replace the three fallen labels.","灰色|Grey/借用申請|Loan request~綠色|Green/試聽片|Listening copy~白色|White/一般書籍|Books","回想圖書志工留下的說明。|Check the aide’s note from the stacks.","有人把申請卡塞在歸還的書裡。登記人是我。|Someone hid a request in a returned book. My name is on it."),Ii("stack.d","透寫的簽名|Show-through signature",`墨水透到下一張。「林予安。試聽，限閱覽室內，星期五歸還。」

我在旁邊加了一個紅色驚嘆號，提醒自己不要忘記。|Ink on the next sheet. “Lin Yu-an. Listening only. Use in reading room. Return Friday.”

My red exclamation point. A reminder.`,"把燈關掉，站到窗邊看透過來的字。|Turn off the torch. Use the light through the window."),Hi("stack.c","這張卡能做的事|The card’s limits","單看這張卡的授權，找出兩件可以做的事。|Which two things did the card permit?","在閱覽室聽|Listen in the reading room~星期五把帶子還回去|Return it on Friday~拿到校慶公開播放|Broadcast at the anniversary~剪成午餐時的笑話|Edit into a lunch-time joke",2,"試聽、歸還都有寫到。卡片沒有附上作者的同意書。|Look for the listening condition and return date. There is no consent form attached.","別人的申請都有兩張紙，我的只剩一張。|Two sheets on every other request. One on mine."),J("press.f","剪報袋的封面|Clipping envelope",`校刊社影像組。

「借閱卡的影本在十七號的底片袋裡。她來過三次，問我們會用哪一張。」|Photo desk, school paper.

“Copy of the loan card in sleeve 17. She came three times to ask which photograph we’d use.”`))],[1,Me("紅燈亮著的時候|When the red lamp is on","試著從暗房的工作底片，還原美編收到的那一版。|Develop the darkroom work print as the layout desk received it.","原來我有看過整張照片。我還特地把她的手裁掉，讓她看起來像一個人在雨裡。|I had seen the whole print. I took out the hand she held. Made her look alone in the rain.","shutter",[ve("rod","photo.a","放大鏡|Enlarger lens","鏡頭上有指紋和很小的白點。印出來的相片右下角也有這個點。|A fingerprint and a tiny white speck on the lens. The same spot is in the lower right of every print.","Camera"),ve("cutmask","photo.b","方形遮片|Square mask","把一張長方形照片從兩邊各拿掉一小塊，就能塞進校刊規定的方框。|Take a little off each edge and a rectangular print will fit the paper’s square frame.","File")],Rt("photo.h","紅色安全燈|Red safelight",[-6.318,2.717,.711],"hum","抬頭，朝暗房中央吊著的紅燈看。|Aim upward at the hanging red light near the centre of the darkroom.","燈亮著。外面有人推門，推到一半停了，開始敲門。裡面的人回敲了兩下。|Red light on. Someone tries the door, stops, knocks. Two taps from inside."),tt("photo.c","放大機|Enlarger","鏡頭固定好，再滑入遮片。|Secure the lens before sliding in the mask.",["rod","cutmask"],"先裝玻璃製的零件，再裝紙片。|Glass first. Paper second.","反光鏡有好幾片被人轉過方向。|Several mirrors have been disturbed.","Camera"),_h("photo.a","描圖暗箱|Projection box","把負片投到相紙上。只有鏡片能轉。光線碰到陰影就會被擋住。|Project onto the paper. Only mirrors can rotate. Hatched areas block the light.",2,3,[11,1,3,18,9,15,12],[4,7,22],"1010011","0011011","先將光引到最上排。第三個轉彎往下，最後向右。|Send the beam to the top row. Turn down at the third mirror, then right.","滿版的影像出來了。底下有美編用過的裁切說明。|The full image appears with the layout desk’s crop notes."),[J("press.g","送印單的附件|Printing attachment",`每人一份清樣。接受修改前，把原底片和文字說明交回攝影者。

下面有兩個確認格，都空白。|One proof per person. Before approving changes return the negative and caption to the photographer.

Two confirmation boxes. Both empty.`),J("press.a","四種標題|Four headlines",`第一、二個標題是場地名稱。第三個寫著「避雨的朋友」。第四個是我交出去的「沒有朋友的人」。

第四個旁邊有個紅勾。|Two place names. The third is “Friends out of the rain.” I turned in the fourth. “Someone without friends.”

A red tick beside it.`)],qt("press.c","送印流程|The print run","從現場到發刊，排出這張照片經過的四個步驟。|Trace the photo from exposure to publication.","三個人一起避雨|Three friends share shelter~暗房洗出全幅|Full print developed~用遮片切去兩邊|Mask trims the edges~錯誤標題刊登|Misleading headline printed","遮片用在全幅照片上，錯誤標題在最後。|The mask goes on the full print. Publication comes last.","校刊的學號表上，我的職務寫「圖說與聲音」。|The staff list gives my job as “captions and sound.”"))],[2,Me("收信的人|The recipient","有人替午間廣播寫了聽後感。去各班收齊沒有被念出來的紙條。|Find the students’ responses that never made it onto the lunch programme.","有人寫了三次，第三次改用左手。她怕我認得她的字。其實第一張我就認出來了。|Three letters. The last written left-handed. She thought I’d know her handwriting. I knew it from the first.","stalk",J("av.b","退回信件一盒|Box of returned mail",`「班級來稿。試播時讀前三張，剩下的請放回各班書櫃。」

後來沒有人去拿。|“Read the first three for the pilot. Return the rest to the classroom cabinets.”

Nobody collected the others.`,"Book"),[J("207.c","來稿甲|Card A",`我沒有投票，播音員卻說全班一致通過。

角落有一個橡皮擦滾輪的印子。日期，六月十日。|I didn’t vote. On air they called it unanimous.

Eraser-wheel imprint in the corner. June 10.`),J("208.c","來稿乙|Card B",`六月十一日。

我知道隔壁班那個聲音是假的。五月的慶生會上我也說了一樣的話。可不可以把我的也刪掉？|June 11.

The voice from the other class was edited. I said those words too at a party in May. Can you take mine out as well?`),J("music.c","來稿丙|Card C","六月十四日。沒有人回我，所以我把同一件事重新寫了一次。這一次我會留一張影本。|June 14. Nobody replied so I wrote again. This time I’ll keep a copy.","File")],Rt("studio.a","音控桌上的麥克風|Studio desk microphone",[-5.637,1.07,.449],"breath","音控桌靠近走道那一頭有黑色麥克風。|Find the black microphone at the near end of the mixing desk.","在我念完「一致通過」以後，麥克風收進一聲急促的吸氣。|After I say “unanimous”, the microphone catches a quick intake of breath."),ve("envelope","studio.g","從垃圾桶撿回的卡片|Rescued card",`六月十五日。字跡歪歪的，連「雨」都寫得像從左邊打過來。

「這是第三次。請把原本那一句播完。」|June 15. The characters lean sideways, even the rain falling from the left.

“My third request. Please play the whole sentence.”`,"File"),Hi("studio.h","相同的請求|The same request","把提出錄音異議的三次來信找出來。沒有投票那一張是另一件事。|Find three requests concerning the recording. The ballot is a separate complaint.","六月十一日|June 11~六月十四日|June 14~六月十五日|June 15~六月十日|June 10~六月九日的節目表|June 9 schedule",3,"第二次來信說「重新寫了一次」。最後一次提到第三次。|The second says “wrote again”. The final one mentions a third request.","回信夾上貼著一張紙。聯絡地點，午休時的保健室。|A slip on the reply folder. Contact at the infirmary during lunch."),J("nurse.f","請輕聲|Quiet, please",`從前門進去。後門那一床有人睡著了。

往下看，鉛筆線畫到一半停在第二把椅子。|Use the front door. Someone is sleeping in the bed at the back.

A pencil line ends at the second chair.`))],[3,Me("另一份便當|The other lunch","便當繩上有個不屬於芷寧的結。找出那個中午的第二位訪客。|A different knot on the lunch bag. Identify the second visitor.","王薇沒有坐下來。她從門外把便當遞進去，請護理師不要說是誰送的。她怕第二天被錄下來的人會是她。|Wang Wei never sat down. She passed the lunch through the doorway and asked the nurse to keep her name quiet. She feared her own voice would be next.","drip",ve("knot","nurse.b","沒打開的便當袋|Unopened bag","兩邊各打了一個小圈，右邊比較長。有人很仔細地在下面墊了衛生紙，怕弄髒桌面。|A long loop on the right, a short one on the left. Somebody carefully laid tissue underneath to protect the table.","Pouch"),Xr("nurse.c","窗邊的兩張相片|Window photographs","兩張相片疊在一起。對齊桌緣和窗戶，看清楚哪一份還沒動過。|Line up the window frames and table edges to see which lunch went untouched.","lunch",[-4,2,-2],"先順時針轉兩格。往右移動時看椅背。|Turn clockwise twice. Watch the chair as you move right.","便當袋用一條紅繩綁著。相片背後，有一行模糊的收件時間。|A red cord holds the bag shut. A smudged arrival time on the back."),vi("nurse.a","雙耳結|A double loop","標出還沒解開的那個結。|Mark the knot that has not been undone.",.613,.447,"右邊深藍色布袋上方。|Top of the dark blue bag at right.","盒子另一邊繡著值日生號碼。只看得清楚一個二。|Duty number sewn on the other side. Only a 2 is visible.","lunch"),[J("office.d","便當車到校時間|Delivery time","中午十二點整，合作社的便當車停在側門。廚工記著，保健室的份晚了十二分鐘才被領走。|The trolley arrived at noon. The kitchen staff noted the infirmary order was collected twelve minutes later."),J("nurse.e","領取人簽到表|Pickup signatures",`十二點十分　　二十八號
十二點十二分　二十四號
十二點十七分　二十五號

所有人都說自己只拿了一個。|12:10     No. 28
12:12     No. 24
12:17     No. 25

Everyone said they picked up just one.`)],is("nurse.h","收件時間|Receipt time","將桌鐘調到便當被領走的時間。|Set the clock to the time the infirmary lunch was collected.",5,12,"中午整點以後十二分鐘。|Twelve minutes after noon.","第 24 號。名字被訂書針擋住一半。|Number 24. Half the name hidden by a staple."),J("office.h","二年七班副本|Class list copy",`二十四，王薇。二十五，李振文。二十六，林予安。

傳真影本的最下面，二十七號還在。|24 Wang Wei. 25 Lee Chen-wen. 26 Lin Yu-an.

Near the bottom of the fax, number 27 is still there.`,"Book"),gt("counsel.b","訪客欄|Visitor field","哪位同學領了便當？這份記錄放回輔導室，沒有要交給校刊社。|Who collected the meal? This stays with the counselor, away from the paper.","王薇|Wang Wei~李振文|Lee Chen-wen~林予安|Lin Yu-an","收件時間對照領取人，再對照名單。|Match pickup time to number, then to name.","輔導紀錄沒有訪客的名字。只有一句話，「她也很害怕。」|No visitor’s name on the counseling note. “She is frightened as well.”"))],[4,Me("影本要給誰|Who gets a copy?","分開要留在輔導室、交給當事人和交給校刊的三份文件。|Separate files for the counselor, the student and the paper.","機器又多吐了一張。最後一個離開的人把它翻過來，壓在自己掌心底下。我記得那隻手是誰的。|The machine spits out one more. The last person to leave turns it over, rests a hand on it. I know that hand.","reverse",J("copy.c","卡住的副本|Jammed copy",`裝訂角的數字由小到大。
一是個案正本，二是當事人的回條，三是可公開的更正。

紙盤內好像還有一張。|Small corner numbers.
1 case original. 2 personal receipt. 3 public correction.

One more in the paper tray.`),[ve("blueFolder","office.c","藍夾|Blue file","校刊勘誤。更正節目標題和作者欄。右上角寫三。|Correction for the paper. Change the programme title and byline. Marked 3.","Book"),ve("redFolder","counsel.h","紅夾|Red file","會談紀要。沒有翻開。封面上寫一。|Session notes. I leave the cover shut. Marked 1.","File"),ve("greenFolder","records.c","綠夾|Green file","個人收件回條，右上角寫二。收件人有權選擇寄送地點。|Private receipt, marked 2. The recipient may choose where it is sent.","Agenda")],Ri("copy.b","分送單|Distribution sheet","依照裝訂角的用途配好。|Use the corner numbers to assign the files.","紅夾|Red/輔導室|Counselor~綠夾|Green/當事人|Student~藍夾|Blue/校刊社|School paper","只交付可公開的勘誤給校刊。|Only the public correction goes to the paper.","三張紙都離開了輸出盤，感應燈還亮著。|All three sheets are gone. The tray light stays on."),Rt("copy.a","電鐘|Wall clock",[-6.052,2.693,-4.79],"ticks","靠近影印室前門的木桌，抬頭看對面牆上的時鐘。|From the copy-room desk, aim up at the clock on the far wall.","喀，喀，喀。每秒正中間，還有一聲比較輕的回響。|Tick. Tick. Tick. A lighter response halfway between each beat.",10),J("copy.g","第四張|The fourth sheet","一張沒有分類章的試印。只要把它翻過來，底下的人名和地址都會透出來。|An unstamped test sheet. The names and addresses would show through if I turned it over."),gt("counsel.c","退還|Return it","輔導老師在公告欄寫：「印錯的私人資料交還本室處理。」這張試印要放在哪裡？|“Return misprinted private files to counseling.” Where should the test sheet go?","輔導室的封閉收件箱|Closed counseling box~校刊社的公開投件口|Open submissions tray~教室的資源回收桶|Classroom recycling","照公告上的回收辦法。|Follow the counselor’s instruction.","箱蓋落下來。隔壁格子塞著一個郵戳歪掉的空信封。|The lid drops shut. An empty envelope in the adjoining slot bears a crooked postmark."))]];var gf=[[0,Me("慢一拍的鐘|One tick late","停電後，聽一聽還在運轉的鐘。追查報時訊號的來源。|After the outage, listen for a clock that still ticks. Trace its time signal.","這裡沒有一只鐘真的在走。只要把秒針的聲音留下，人就會一直等下一秒。|None of the clocks are running. Leave the ticking in and someone will keep waiting for the next second.","row",[J("power.e","走廊電鐘迴路|Hall clocks","母鐘切離時，各教室電鐘會保持最後指針位置。若聽見報時聲，請先查備用系統的測試帶。|When disconnected, all classroom clocks will display their last time. If you hear a time signal, check the backup test tape first."),ve("bellTest","store.c","綠標測試帶|Green test tape","標籤上的「秒」字抖了一下。這是我一年級第一次替校慶報時錄的音。|A wobble on the word “second”. The time check I made in my first year.","Tape")],Rt("power.c","中間那面控制盤|Middle panel",[-5.842,1.632,-1.33],"ticks","進配電室，三面控制盤的中間一面有小紅燈。|In the switch room face the little red indicator on the middle of the three panels.","喀嗒六次，第七聲比前面都響。每次第七聲後面，椅子都吱一聲。|Six clicks, then a louder seventh one. A chair squeaks after every seventh tick."),J("power.b","原始報時規格|Clock specification",`整點、半點、每刻鐘。秒針不能比人聲還大。

音量表輸入要固定，沒錄人聲的聲道保持關閉。|Every hour, half hour and quarter. Keep ticks below the voice.

Use a fixed reference level. Leave unrecorded channels off.`,"Agenda"),xh("power.a","備用報時台|Backup time signal","將各組讀數相加，校到表頭的三個目標值。|Sum the readings to match all three reference levels.",[[3,0,2],[2,2,0],[1,4,0],[6,0,4],[1,1,5]],19,"第三欄的目標是 7。能湊到 7 的只有 2 和 5。|III needs 7. Only 2 and 5 can make it.","音量降下來後，可以聽見停電前的最後一個報時，下午四點四十五分。|Under the ticks, the last quarter-hour signal before the cut. A quarter to five."),tt("pump.h","對時試播|Synchronisation test","把綠標測試帶放上去。上面一軌是報時，下面一軌是水錶。|Load the green test tape. Time on the top track, water meter underneath.",["bellTest"],"測試帶放在總務倉庫。|Look in supplies.","報時後十八分鐘，兩軌一起停住。|Eighteen minutes after the signal both tracks stop.","Cassetter"),is("pump.c","沒有走的鐘|The still clock","復原兩條錄音同時停下的時間。|Set the time at which the two tracks stopped.",285,303,"從四點四十五分往後數十八分鐘。|Count eighteen minutes from 4:45.","五點零三分。秒針下壓著一條極細的錄音帶，沒入了牆裡。|5:03. A thin length of tape runs from under the second hand into the wall."),Bt("pump.g","牆角|At the skirting","我把手貼在牆上。五點零三分會經過八次。每一次，椅子都在同一個地方響。|With my palm on the wall I live through 5:03 eight times. The chair always creaks on the same beat.","creak"))],[1,Me("安全燈以外|Outside the safelight","追到舊印刷室，把沒有文字的那張底稿洗出來。|Develop the blank proof in the old print shop.","我曾經把這一整段塗黑。留下中間的小縫，像給自己開了一扇小小的窗。|I blacked out this entire section. Left a slit in the middle. A tiny window for myself.","shadow",J("vault.h","無字封套|Unlabelled sleeve","信封外一個字也沒有。裡面有兩道斜線，是校刊社用來標示底片方向的記號。|A blank envelope. Only two slashes inside. The paper staff’s orientation marks for a negative.","File"),Rt("print.b","印刷室舊機架|The old equipment rack",[-6.407,1.46,-2.82],"rotor","黑板前面有三排舊機器，朝中間那一排的線圈看。|Face the central bank of machines at the front of the print shop.","轉軸卡了半圈，有人從外面把門關上。房間裡的赤色指示燈熄了一次。|A spindle catches for half a turn. Someone shuts the door from outside. The red indicator blinks."),[J("print.e","校樣透光說明|Light table","斜線標左上方。底片的第六格可以辨認出長方形的亮光。請勿用鉛筆在畫面上畫圈。|Slashes indicate the top left. Frame six contains an oblong light. Please don’t circle the negative in pencil."),ve("secondLens","store.b","小型幻燈機|Slide projector","裡面還收著上屆社長做的鏡座。亮面朝裡。|A mirror mount made by the previous club president. Polished side in.","Camera")],_h("print.c","雙折鏡座|Folding mirror mount","讓光先經過左側的長走道，再導向下方出口。|Send the light around the long left channel, then towards the lower exit.",1,4,[5,15,16,11,13,23,1,19],[2,6,14,22],"00010110","11001110","入射後往下，在第四列右轉。往上只退一格，再往右走兩格。|Turn down at entry. Turn right on row four, up one, then right twice.","投影裡的磚牆是綠色的。跟這間地下室一樣。|Green tiles in the projection. Just like this basement."),tt("print.a","舊照片翻拍架|Copy stand","固定剛才找到的投影器。|Attach the recovered projector.",["secondLens"],"在總務倉庫的窗邊。|At the supply room window.","我替照片倒過方向。那一格亮光在門下面。|I turn the image right side up. Light under a door.","Camera"),Hr("print.h","第六格|Frame six","把被剪成九塊的工作照拼回去。|Rebuild the nine pieces of the work print.","threshold","先接起門底那一條白線。再看地磚。|Connect the light under the door. Then the floor.","走廊上的人沒有走。光帶被一雙皮鞋的影子分成三截。|Someone stayed in the corridor. A pair of shoes splits the light into three."),J("vault.b","留在最下面的那張|Bottom copy","原本是兩聯單，現在只剩最下面那張。芷寧把沒寫字的紙留了起來。她知道有些字只看背面才會出現。|A two-part form. Just the bottom sheet survives. Chih-ning kept it because some words show only on the back.","File","threshold"))],[2,Me("寫字的手|The writing hand","取回播音員放在教室裡的練字簿。比對兩種「安」字。|Compare the two ways of writing the last character of Yu-an’s name.","老師在頁尾幫我寫「別怕寫錯」。我把那一頁折起來，留了兩年。要是她知道我後來用這雙手做什麼，還會不會寫這四個字。|“Don’t fear mistakes,” the teacher wrote. I saved that page for two years. Would she have written it if she’d known what these hands would do?","stalk",[J("207.b","楷書簿|Handwriting practice","我寫安，最後一撇總是特別長。王薇寫安，中間那一橫特別平。老師用藍筆各畫了示範。|When I write 安 the final sloping stroke runs long. Wang Wei’s middle stroke stays unusually flat. The teacher drew both examples.","Agenda"),ve("redPencil","208.h","影印用紅筆|Marking pencil","一支藍、一支紅，拿膠帶綁在一起。我批自己寫的字時用紅色，批別人的用藍色。|A red and a blue pencil taped together. I marked my own writing in red, everyone else’s in blue.","Pencilcase")],Wr("207.e","練字格|Practice squares","練習紙的角落露出一個記號。依照鉛筆註記，補回被擦掉的格子。|Restore the erased symbol in the corner of the practice sheet.",["10001","01010","00100","01010","10001"],"由正中間向四個角斜斜延伸。|Draw both diagonals through the middle.","一個叉。以前只要我不想再看見一個字，就會畫這種叉。|A cross. I used to mark words I never wanted to see again this way."),J("207.d","傳閱訂正紙|Correction sheet",`三張連在一起。甲，安字末筆長，紅色。乙，中間一橫很直，藍色。丙，末筆長，紅色。

姓名欄都被鉛筆塗過。|A, long tail and red. B, flat middle and blue. C, long tail and red.

All three names covered in pencil.`),Hi("208.a","找回我的字|My hand","根據楷書簿和鉛筆，選出我自己寫、自己改的兩張。|Which two sheets did I both write and mark?","甲|A~丙|C~乙|B~老師的示範|Teacher’s copy",2,"長撇，紅色。|The long stroke, marked red.","兩張紙都是舊播音間的試音紀錄。時間欄的一分和三分被塗在一起。|Both are old-booth sound checks. The first and third minute are smudged together."),tt("office.c","校對用筆槽|Proofreader’s tray","放進綁在一起的兩色筆。|Set the two bound pencils in the tray.",["redPencil"],"二年八班找到的雙色筆。|The joined pair from 2-8.","靠右那張底稿露出來了。第一個動作是我簽到，最後一個動作是威廷還耳機。|The right proof shows through. My signature opens the log. Wei-ting returning the headset closes it.","Pencilcase"),qt("office.b","底稿上的分鐘|The minutes on the proof","把印刷室的玻璃倒影和這張底稿合看。|Combine the reflection at the print shop with the proof.","我簽到|I sign in~刪掉一段錄音|A passage is deleted~威廷還耳機|Wei-ting returns headphones","一分、三分、四分。|Minutes one, three and four.","在第三分鐘的「刪」字旁，我多畫了一個小小的叉。|Another little cross in minute three. Beside the word “delete”."),ts("inkcross","print.f","那個叉|The cross","以前我以為只要把一件事蓋起來，別人就看不到。沒有想過，會有人記得它原來的樣子。|I thought covering a thing meant nobody could see it. I hadn’t considered that someone would remember it.","Agenda"))],[3,Me("門後的任務|A job at the door","重走那條來不及走完的走廊。用步數和回聲確認誰可以去求助。|Retrace the unfinished walk and work out who could have gone for help.","十七步。我連第十七步會踩在哪一塊破地磚上都知道。那天我只走了一步。往後，抵住門。|Seventeen steps. I know the cracked tile under the seventeenth. I took one that afternoon. Backwards, against the door.","longhunt",Ii("booth.f","門的走廊側|Outside of the door",`螢光漆裡有個箭頭，指著檔案室。

箭頭的另一端寫「分機也能找值班老師」。|A glow-painted arrow to the archives.

“Extension reaches the duty teacher.”`,"把光關掉，站到舊播音間的前門外。|Switch off the torch outside the old booth."),Rt("booth.h","桌邊的麥克風|Booth microphone",[-5.637,1.08,.449],"creak","回舊播音間，對著音控桌上的小麥克風。|Inside the booth aim at the small microphone on the mixing desk.","一聲撞擊。我沒有聽清楚有人在說什麼，但我確定門把在動。|An impact. I couldn’t make out words. I knew the handle was moving."),[J("vault.a","值班老師分機|Duty extension",`本週留校值勤，黃老師。分機一○四。走廊對講機的通話鈕已經修好。

電話簿有翻開的摺痕。|Mr Huang on duty. Extension 104. Corridor intercom repaired.

The directory has been opened here before.`),J("booth.a","排演提示|Rehearsal note",`威廷寫給我的。「有人來就說在試音。反正妳最會騙老師。」

底下我用筆回了一個笑臉。|From Wei-ting. “Say we’re sound checking. Teachers believe anything you say.”

I drew a smiling face underneath.`)],gi("vault.c","還原分機|Extension recall","按出當天值班老師的分機。|Recall the duty teacher’s number.","104","查檔案室的留校值勤表。|See the duty notice in the archives.","通話紀錄，零通。值班老師在放學後待了四十分鐘。|Calls logged. Zero. The teacher stayed forty minutes after class."),jr("vault.b","到分機的路|Path to the extension","繞過封住的樓梯，經過兩支指示牌。不要重走同一格。|Skirt the closed staircase. Pass both signs without repeating a square.",[3,2,6,5,9,13,12,8,4],[6,13],[1,7,10,14],"從右上角向左再往下，第二個記號在最下排。|Begin left, then down. The second sign is on the bottom row.","最近的電話一直在同一層樓。連樓梯都不用走。|The nearest phone was on the same floor. No stairs."),In(["booth.a","vault.f","print.f","pump.f"],"走廊上的回聲|Hall echoes","從舊播音間往南走，經過檔案室、舊印刷室，最後停在幫浦室外。|Go south from the old booth via archives and print, stopping outside the pump room.","舊播音間前桌出發，接下來都在走廊牆上。|Start at the booth’s front desk. The other marks are on the corridor wall.","最後一站的磁帶上我聽到自己說，不會有人來的。|On the last tape I hear my voice. Nobody’s coming."),gt("pump.b","還有一個人|One more person","哪一項是從這次調查知道，當天確實做得到的事？|Which action do the records show was available to me?","離開門口，用分機找老師|Step away and call the duty teacher~等第二天才有人值班|Wait until the next day for staff~等對講機修好|Wait for repairs","值勤表和對講機維修單都有留下。|Compare the duty notice with the intercom note.","我讓那支分機一聲也沒響。|I never let that telephone ring."))],[4,Me("兩個版本的我|Two versions of me","比對錄音社事後的說明和未剪接的班會紀錄。|Compare the club statement with the uncut class minutes.","我只用三個字就帶過一件事。「沒聽到。」錄音帶卻花了整整一面，記下我怎麼跟別人討論裡面的聲音。|“I heard nothing.” It takes the entire side of a cassette to document how I discussed the sounds inside.","double",J("club.e","社團對外說明|Club statement",`關於廣播意外，本社當時無人在場，也未聽見任何異聲。

末行印著我負責排版時才會有的半個句點。|“No club member was present. No unusual sound was heard.”

The half stop at the end only appears on pages I set.`),[ve("firstCopy","club.b","班會錄音甲|Class minutes A","錄了五十秒。前十五秒是搬椅子，接著十二秒在確認出席者，後面是私下交談。|Fifty seconds. Moving chairs for fifteen, roll call for twelve, private conversation after that.","Tape"),ve("secondCopy","press.h","排版用摘要|Typesetter’s abstract",`班會出席者，廣播組林予安、黃威廷。

黃字右上角被圖釘打穿一個洞。|In attendance. Broadcasting team, Lin Yu-an and Huang Wei-ting.

A pin through the first letter of his name.`,"Book")],qr("club.a","出席者那一段|Roll call only","只留下班會點名的十二秒。請避開後面的私人談話。|Keep the twelve-second roll call. Avoid the private conversation that follows.",50,[15,27],"從第十五秒開始，往後數十二秒。|Start at 15 and count on 12.","兩個人都回答了到。我把其中一個「到」接在了節目最前面。|We both answered. I put one of those answers at the start of the show."),tt("av.a","放上比對臺|Comparison stand","先放原始錄音，右邊夾好排版用的摘要。|Load the original first. Clip the abstract beside it.",["firstCopy","secondCopy"],"班會帶，再放文字稿。|Class tape followed by the typescript.","兩份都記著「出席」。那張對外說明卻跳過整段。|Present on both. The public statement skips the passage.","Cassetter"),Rt("av.h","視聽教室的鋼琴|AV room piano",[-6.71,.83,-3.253],"ivory","站在座位後排，朝講臺左邊的鋼琴。|From the back row face the piano beside the lectern.","試音前的四個音也在班會帶裡。教室每一個人都知道這一段出自哪裡。|The four notes from sound check are on this tape too. Everybody present knew where they came from."),Ri("av.d","記載範圍|Scope of the records","把每一種紀錄和它實際寫下來的內容對起來。|Match each record to the statement it contains.","社團對外說明|Public statement/無人在場|Nobody there~班會點名|Class roll/兩人到場|Both present~分機紀錄|Call log/沒有人撥出|No outgoing calls","一份說明、一次點名、一支電話。|The statement, the roll and the telephone.","誰在門口，誰在教室，誰在校外。校方後來曾經調過一次放學名單。|Who was by the door, in class, off campus. The school once requested a list of departures."),J("records.f","走讀生與留校生|Day students",`玻璃框裡壓著一封公文。「請另附當日放學後尚未離校的學生姓名。」

右下角的日期晚了一週。|A memo behind glass. “Attach the names of students who stayed after dismissal.”

Dated a week late.`))]];var vf=[[0,Me("對岸的燈|A light on the far bank","電臺只剩一盞紅燈。找出它為什麼會跟鐵道上的訊號一起亮。|Find out why the one red lamp left at the station flashes with the railway.","火車的燈先到，聲音過了一會兒才繞過河灣。我想起她第一次把錄音機伸出窗外的樣子，那天沒有下雨。|The train’s lights arrive first. Its sound has to come around the bend. I remember the first time she held a recorder out a window. It wasn’t raining.","echo",J("weather.c","能見度記錄|Visibility log",`有雨。從觀測台可以看見鐵塔最頂端的紅燈。

芷寧在「遠方」那欄畫了一扇很小的火車窗。|Rain. The red light at the very top of the mast is visible.

A tiny train window in Chih-ning’s column headed “far away”.`,"Agenda"),Rt("mast.b","塔頂的紅燈|Red light atop the mast",[18.011,11.125,-49.122],"train","站在天線塔南邊抬頭，對準鐵塔最上端的紅色指示燈。|Stand south of the mast, look high up and aim at the red light on top.","先亮了兩下。列車通過橋面時，屋頂的收音機多收了一聲細短的鈴。|Two flashes. A train crosses the bridge. The receiver picks up a tiny bell.",21,!0),[ve("railPhoto","work.a","站務室的明信片|Station postcard","車站答應讓錄音社在月臺等一班普通車。明信片被壓在一本時刻表裡。|The station agreed to let the club wait for a local train. A postcard pressed inside the timetable.","File"),J("hut.b","臨時月臺表|Temporary timetable",`沿山線，十八點四十分。普通車晚五分。跑完第一個彎道到橋頭還要三分鐘。

這是我跟她一起抄的時刻。|Hill line local. Scheduled 18:40, running five minutes late. From the first bend at departure to the bridge takes another three.

We copied it together.`)],Xr("weather.a","雨裡的月臺|Platform in the rain","兩次快門之間，相機往旁邊偏了一點。對準月臺和遠處的山。|The camera shifted between exposures. Align the platform and distant hills.","crossing",[-3,-4,1],"山脊和鐵軌應該各只剩一條。|The ridge and the railway should each have a single edge.","紅燈旁邊那面小窗裡，還看得見家裡賣的藍色塑膠椅。|A blue plastic chair like the ones my family sells. Just visible through a little window beside the light."),vi("weather.b","對岸的紅點|The distant red light","照片裡也留了一盞小小的紅燈。找到鐵軌旁的那一盞。|Find the little red signal beside the tracks.",.577,.348,"車廂左邊，靠近畫面中間。|Immediately left of the carriage near the centre.","明信片背後註明，錄音機在列車過橋時自動開始。|Recording starts automatically as the train reaches the bridge.","crossing"),is("hut.c","月臺的鐘|Station clock","把時針和分針撥到普通車到達橋頭的時刻。|Set the dial to the time the local reached the bridge.",400,408,"原訂六點四十分，加上誤點五分和行車三分。|6:40, plus five minutes late and three to the bridge.","原來接收器一直開著。那盞燈只是她替自己留的小提醒，該按下錄音了。|The receiver had been on all along. The lamp was a little reminder to press record."),Bt("garden.c","車窗裡|From a carriage","我把耳機塞得很緊。火車聲從左耳開過去，右耳只剩下屋簷上滴下來的水。|I push the earphones in tight. A train passes in my left ear. In the right, only water dripping from the eaves.","train"))],[1,Me("學校以外的地圖|A map beyond the gates","把她的作品說明送回圖書館，查清楚她想留給下一個人的東西。|Return her programme notes to the library. Find out what she wanted the next listener to have.","以前我總是先填自己的名字。這張卡上，她把第一行留白，讓借來聽的人寫下今天聽見的聲音。|I always put my name on the first line. She left hers blank for the next listener to write what they heard today.","page",ve("coverNote","relay.a","手寫曲目封面|Handwritten sleeve","最後一行是借閱辦法。可以在館內公開這四段環境音，聽過的人可以做自己的下一張地圖。|The last line gives permission for the library to share the four soundscapes. Listeners can make their own next map.","Book"),[J("read.a","社團作品辦法|Student works","分享區使用作者同意的作品名稱與完成日。原始訪談和個人資料另外保管。|The listening shelf shows the approved title and date. Store interviews and personal details separately."),J("stack.c","一張空白地圖|Blank map",`每條路有四站。第一站用圓，最後一站用一個沒有封口的圓。

地圖背面畫了一個鐵道平交道。|Four places on each route. A circle at the start. An open circle at the end.

A railway crossing on the reverse.`,"Agenda","crossing")],tt("read.h","透明展示夾|Display sleeve","把曲目封面裝進圖書館的夾子。|Put her handwritten sleeve in the display folder.",["coverNote"],"一張從頂樓中繼機房帶下來的封面。|The cover carried down from the relay room.","夾子裡還裝了舊校區平面圖。有人用四個圓做了記號。|There’s a floor plan already inside. Four circles mark the old campus.","Book"),jr("read.c","空白地圖的背面|Back of the map","從左上角走到對角的星號，每個空框只通過一次。先經書庫再經月臺。|Head for the opposite corner. No square twice. Visit the library before the platform.",[0,4,8,9,5,1,2,3,7,11,15],[9,2],[6,10,12,13],"出發先往下。到第一個記號後回到第一排。|Move down first. Return to row one after the first marker.","兩個空框標著「校園」和「校外」。她把句點留在校園外面。|Two empty frames. School and beyond. Her full stop is outside the school."),Rt("stack.h","窗旁的書|Book by the window",[-9.46,.52,2.962],"page","走到藏書室西側的長椅，朝靠窗那本書看。|In the stacks look down at the book on the west window bench.","一頁翻過去，下一頁卻翻不開。我發現她在裡面摺了一隻小魚。|A page turns. The next won’t. A tiny folded fish in the gutter."),Wr("stack.d","借閱章上的開口|Open stamp","把借閱章被磨掉的地方補上。它是有開口的圓。|Restore the worn lending stamp. A circle with a gap.",["01110","10001","10000","10001","01110"],"右側正中空一格。上下各有連續三格。|Leave a gap in the middle of the right edge. Three across at top and bottom.","原來她在紙鶴上也畫過同樣的缺口。四張紙，四個地方。|The same gap on each paper crane. Four pages, four places."),J("read.b","館藏目錄卡|Index card",`榕樹下、藏書室、地下檔案室、天臺園藝社。

「想聽下一段的人，如果有空，幫我把散在學校的四頁摺回來。別勉強。」|Banyan, stacks, basement archives, roof garden club.

“For the next recording, if you have time, fold the four scattered pages back up. Only if you want.”`,"File"))],[2,Me("交還給本人|Return to sender","找出退還私人物品的方式。不要把她的新地址放進校刊。|Plan the return of personal belongings. Keep the new address out of print.","我以為她會想知道我現在有多後悔。老師在信封上留了一個選項，願不願意收信。她沒有打勾。|I imagined she’d want to know how sorry I was. The counselor had left a box. Willing to receive letters. She hadn’t ticked it.","row",J("counsel.b","勾選欄|Preferences",`作品帶可以留下。私人物件請透過家人代領。

轉寄同學來信　□
保留電話號碼　□
收件人親自確認　☑|The work may stay. Family to collect personal belongings.

Forward classmates’ letters □
Keep telephone number □
Recipient confirmed personally ☑`,"Agenda"),[ve("pouchReturn","guard.h","家屬代領袋|Family collection bag","織帶洗到快要看不見藍色。袋口縫過一次，針腳都是反的。|Nearly all the blue has washed out. A repaired seam, stitches facing the wrong way.","Pouch"),ve("stationery","207.h","原來的筆袋|The old pencil case","口袋裡有回紋針、茶色橡皮筋，還有一顆糖果紙折成的小魚。|Paper clips, a brown rubber band and a tiny sweet-wrapper fish in the side pocket.","Pencilcase"),ve("staffTag","office.a","代領收據|Collection receipt","一式兩聯。學校留一份，另一份交給來領的人。沒有填轉寄地址的地方。|Two copies. School and collector. No field for a forwarding address.","File")],tt("counsel.a","託領清單|Pack for collection","先放代領袋，把筆袋裝在裡面，夾上代領收據。|Put down the collection bag, tuck in the pencil case, attach the receipt.",["pouchReturn","stationery","staffTag"],"袋、筆袋、代領收據。|Bag, pencil case, receipt.","還剩下我在班上寫的道歉信。|My letter is still on the desk.","Pouch"),gt("counsel.c","沒有打勾的格子|Unchecked box","依她留下的選擇，道歉信該放在哪裡？|Following her preferences, where should I put my apology?","收回自己的書包|Back in my bag~夾在筆袋裡|Slip it into her case~請同學幫忙帶過去|Ask a classmate to deliver it","她沒有選擇收信。|She didn’t ask for letters.","我把它留著。不是等她哪天改變心意，是讓我記得自己答應過什麼。|I keep it as a record of the things I promised, without waiting for her to change her mind."),ts("selfLetter","counsel.h","寫給自己的那一封|The letter I keep",`第二行寫得太重，頂破了紙。

我以前曾經說，妳如果不喜歡，為什麼不早一點講。我把那句話劃掉。她說過。|I pressed right through the page on line two.

“Why didn’t you say something sooner?” I cross it out. She did.`,"File"),J("copy.a","校刊送印清單|Printer’s packing list",`不用付印的頁數空著，不要拿私人信件去補。

只換掉錯誤的作者欄，保留原作者寫的介紹。|Leave unused pages empty. Don’t fill them with private correspondence.

Correct the byline and keep the creator’s introduction.`))],[3,Me("第三張清樣|The third proof","確認最後一版的頁面沒有把更正藏到看不見的地方。|Check the last proof. Make sure the correction is visible to the original audience.","同樣大的字，同一個位置，讀起來卻長了那麼多。我不得不把自己名字旁邊那些漂亮的頭銜一個個拿掉。|Same type size. Same place. Somehow the truth takes up so much more room. I remove the fine words after my name one by one.","static",[J("press.c","勘誤位置|Correction placement","原文刊在第三頁，靠上半部。錯誤內容是二欄寬。更正要同一頁，同一位置，至少一樣寬。|Page three. Upper half, two columns across. Run any correction on the same page, same position, at least as wide.","Agenda"),J("av.e","班級試看紀錄|Screening log","全班第一次看見預告，是午餐時在這間教室。老師代點的餐盒還沿著窗邊排成一列。|Our first viewing of the preview. Lunch in this room. The meal boxes the teacher ordered lined the window.")],gt("press.a","版面選擇|Choose a layout","三個版本的字一樣大。哪個符合勘誤說明？|All use the same type size. Which meets the placement rule?","第三頁上半部，二欄|Page 3, upper half, two columns~末頁，三欄|Last page, three columns~第三頁下半部，一欄|Page 3, lower half, one column","回到原文的地方。|Return to where the error appeared.","第三頁的校樣被挪到裁紙板底下。上面是一排手畫的格子。|The proof is under the cutting board. Hand-drawn squares across it."),bh("press.h","輪校表|Proofreading rota","四位編輯輪流檢查四版，不能讓同一人連續看自己的稿子。補好調班單。|Four editors rotate between four pages. Complete the rota so no one keeps proofreading their own story.","3002103003012040","3412123443212143","第一行是 3、4、1、2。從左上方的框開始。|Row one is 3,4,1,2. Start with the upper left box.","第三位編輯簽了名，很用力地在更正兩個字下面畫線。|The third editor signs off, underlining “correction” so hard it leaves a groove."),ve("freshProof","copy.b","第三張清樣|Third proof",`邱芷寧，《雨停以前》。

那張照片沒有刊出。更正說明提到，原有圖說由林予安撰寫，並不符合事實。|Chiu Chih-ning. Before the Rain Stops.

Photograph omitted. The correction identifies Lin Yu-an as author of the false caption.`,"File"),ve("rubberstamp","office.c","核對印章|Proof stamp","蓋章的位置在稿件下方。印面沾了一小塊乾掉的紅色印泥。|Stamp below the text. A flake of dried red ink on its face.","Stamp"),tt("press.b","排印室交件盤|Proof delivery tray","放上新的校樣。蓋章留底。|Put down the third proof, then stamp the file copy.",["freshProof","rubberstamp"],"先校樣再印章。|Proof before stamp.","底稿傳真到二年七班。電話線那一端，又出現和我一樣的呼吸聲。|A fax to Class 2-7. On the line, a breath exactly like mine.","Stamp"))],[4,Me("一扇可以推開的門|A door that opens","把守門的那七秒換成一次求助練習，讓下一個站在這裡的人知道能往哪裡去。|Turn seven seconds at a door into a practice call. Leave a route for the next person.","走廊盡頭還有人。這一次，它往旁邊站了半步，留出一個人可以通過的空間。|Someone at the end of the hall. This time the figure steps aside. Just enough room for one person to pass.","leaves",J("studio.e","下一屆幹部手冊|Next year’s club guide",`值班交接不要只點器材。
一、確認門能從內側推開。
二、有人要求停止就停止。
三、需要支援，找值班老師。|Handover includes people as well as equipment.
1. Check the door opens from inside.
2. Stop when asked.
3. Get the duty teacher for help.`),Rt("studio.f","走廊北端的門框|Door frame at the north end",[-1.663,1.23,-58.28],"creak","站到廣播室外廊。朝靠近北梯、最遠的那扇木門看。|Stand in the corridor outside the PA studio. Face its last door by the north stairs.","門板不再卡著。我能從這一端看見另一端的光。|The door moves freely. Light all the way through.",6.4,!0),[J("records.d","聯絡接力|Call chain",`需要幫忙的時候，只要說明位置和眼前狀況。第一位沒接到，就換另一位老師。

分機旁，空出一格寫下陪同者的姓名。|State the location and what’s happening. If no one answers, try another teacher.

Beside the number, a space for someone to stay with you.`),J("counsel.e","演練帶長度|Practice length","共三十秒。頭十秒報地點，接下來七秒由下一個人練習，剩下的保留給回應。|Thirty seconds. Ten to state the location. Seven for someone else to practise. The rest for a reply.")],qr("counsel.a","把時間留下|Leave the time open","取出留給下一位同學練習的區間。|Isolate the space assigned to the next student.",30,[10,17],"地點報完是第十秒，再過七秒。|Start at ten. Add seven.","七秒。夠把教室的名字講兩次。|Seven seconds. Enough to say the name of the classroom twice."),qt("counsel.c","遇到求助的時候|When somebody asks","按照幹部手冊，從開門前的檢查排到需要大人幫忙的時候。|Use the handover checklist. Start with the door check and finish with getting help.","檢查門可以推開|Check the door opens~有人要求停止|Someone asks to stop~停止錄音|Stop recording~請值班老師支援|Get the duty teacher","在請求停止的當下就停止。|Stop as soon as someone asks.","我在第二行和第三行之間找到一小段空白。這一次，我沒有刪掉它。|A space between the second and third lines. This time I don’t cut it."),In(["counsel.f","office.a","copy.c","records.a"],"把手冊送到下一個人|Hand it on","從輔導室外出發，交給教師辦公室、影印室和學務處。|Start outside Counseling. Visit faculty, copy room, then student affairs.","先找輔導室外的紙條，接著是教師辦公室前桌、影印室後櫃、學務處前桌。|Outside Counseling, then faculty front desk, copy room rear cabinet, student affairs front desk.","第一次送到每一個該去的地方。收文章下面，有舊播音間的封存通知。|For once, delivered to all the right places. A notice from the booth about sealing the tape."))]];var yf=[[0,Me("沒有署名的傘|An umbrella, unsigned","試試社團的指向收音機。聽聽警衛室外那把紅傘。|Try the club receiver on the red umbrella outside the guard room.","雨打在尼龍布上，像有人很輕、很快地拍手。我一直以為那是剪接進去的掌聲。|Rain on nylon. Soft, impossibly fast applause. All this time I thought someone had edited it in.","knock",ve("rx","guard.a","社團的指向收音機|Club receiver",`打開機背，芷寧把我的說明書改成了三行。

一、跟著訊號表，慢慢轉向聲音。
二、對準後，按一次互動鍵，穩住。
三、不要對著人，除非先問過。|Chih-ning cut my manual down to three lines on the battery lid.

1. Turn towards the signal.
2. Interact once at lock. Hold steady.
3. Ask before pointing this at anyone.`,"Receiver"),Rt("guard.f","外廊的紅傘|Red umbrella outside",[.551,.419,-6.114],"leaves","站在警衛室外，低頭對準走廊地上的紅傘。|From outside the guard room, aim down at the red umbrella on the floor.","一陣急雨。還有一支桌上型電話，響到第四聲才有人接起來。|A sudden shower. A desk phone rings four times before someone picks up.",6.9,!0),Rt("guard.b","桌上的電話|Desk phone",[-5.01,1.121,-.38],"phone","電話和電扇在同一張綠櫃上。朝房間中間看。|Look towards the middle of the room. The phone shares a green cabinet with the fan.","她只錄到電話的鈴，接聽的那一刻她按了暫停。紅筆記著「接通時，校門掛鐘四點十一分」。|Only the ring. She paused as soon as someone answered. Red ink says “gate clock read 4:11 at pickup.”"),[J("guard.e","校時公告|Clock notice",`校門掛鐘比標準時間快七分鐘。校慶前統一校準。

警衛簿上所有時間請填標準時間。|The gate clock is seven minutes fast. Reset before the anniversary.

Record standard time in the log.`),J("guard.c","接聽欄|Call log",`楊先生，回放該段收音時，把桌上小鬧鐘撥到電話接通的正確時間。

那天拿來的東西有兩件。|Mr Yang, set your alarm clock to the actual time of pickup to play this entry.

Two things were delivered.`)],is("guard.h","紅色秒針|A red second hand","接通時是下午幾點幾分？|At what time that afternoon was the phone answered?",251,244,"掛鐘走得快，要把時間往回扣。|The clock was fast. Subtract the difference.","楊伯用筆點著桌上兩件東西。一把傘和一個紙筒。筆尖碰到紙筒，裡面有東西滾動。|Mr Yang taps two objects with his pen. An umbrella and a paper tube. Something rolls inside the tube."),J("guard.g","掉下來的小東西|What rolled out",`一張折到很小的車票，輕得沒辦法滾。

旁邊有一顆生鏽的三號電池，已經漏液。|A folded bus ticket. Far too light to roll.

Beside it, a rusty AA battery, long since leaked.`,"Cells"),gt("guard.a","現地音效卡|Location sound card","這張卡把錄音分成「環境」和「人為」。那段像掌聲的錄音，最貼近哪一項？|The sound card separates environmental sounds from human ones. What produced the apparent applause?","打在傘面的雨滴|Rain on an umbrella~接電話的聲音|Someone picking up the phone~校慶預演的來賓|Guests at the rehearsal","再想想收音機最先對準的地方。|What did you aim at first?","另一面印著合作社的集點格。她把最後一格讓給我蓋。|A store loyalty card on the back. She saved the last square for me."))],[1,Me("黃線以外|Beyond the yellow line","用校隊的練習錄音，找出操場上多出來的一段聲音。|Find the extra sound on the team’s practice tape.","嚓，嚓，嚓。我蹲著綁鞋帶時，沒有人等我。她倒退著走，收進去的腳步就變成一雙。|Scuff, scuff, scuff. Nobody waited when I stopped to tie my shoe. She walked backwards and our steps became a single pair.","wetsteps",[J("sports.a","球隊借物板|Team checkout",`女籃，半場。球兩顆，紅背心五件。今天因雨，只用靠南的籃架。

借用人簽名像一條伸懶腰的蛇。|Girls’ basketball. Half court, two balls, five red bibs. Rain today. Use only the hoop at the south end.

The signature looks like a stretching snake.`,"Agenda"),J("sports.c","計時員的紙條|Timekeeper","練習帶全長四十秒。頭八秒是我喊集合，尾三秒我在報球員的名字。請兩頭剪掉。|Forty seconds of practice. I call the huddle for the first eight seconds. I read the names in the last three. Please remove both ends.")],Rt("court.b","南側籃架|South hoop",[21.2,3.06,-32.88],"bounce","穿過跑道，面朝籃球場靠校門的籃板。抬起頭。|Cross the track and look up at the backboard nearer the gate.","一顆球，越彈越低。球場沒有人。尾音後面，有兩下皮鞋跟磨地的聲音。|A single ball bounces lower and lower on an empty court. Two shoes scrape after the last bounce.",13,!0),J("court.a","黃線規則|The line","廣播社採訪可以站在黃線以外。任何錄音如果有人表示不願意使用，就要貼上紅色貼紙。|Record interviews beyond the yellow line. Mark any material that someone declines to share with a red sticker.","File","field"),qr("sports.b","練習帶的頭尾|Trim the practice tape","只留下計時員同意播出的範圍。秒數從 00:00 算起。|Keep only the interval the timekeeper agreed to share. The counter starts at 00:00.",40,[8,37],"從第八秒開始。結束時間是四十減三。|Begin at eight seconds. Stop three seconds before forty.","計時員在交接簿簽名，旁邊是我的字。「鞋帶那一段，另外留。」|The timekeeper signed the log. In my handwriting, “Save the shoelace bit separately.”"),Bt("track.c","鞋帶|Shoelace","一串腳步突然停下來。過兩秒，另一串也停了。錄音機碰到操場的碎石。|One set of footsteps stops abruptly. Another stops two seconds later. The recorder brushes gravel.","step5"),jr("sports.d","接力分站|Relay stations","從實心菱形出發。教練用繩子封住了積水的格子。經過兩處交棒點，跑到星號。|Start at the solid diamond. The coach roped off flooded squares. Reach the star through both handovers.",[12,8,4,5,6,10,11,15],[4,10],[1,7,9,13],"第一棒往上兩步，第二棒先往右。|Go up twice first. Go right after the first handover.","表格背面貼著芷寧的收音地圖，分站編號和隊上的不同。|Her sound map is taped to the back. The numbers don’t match the team’s stations."))],[2,Me("魚往哪裡游|Which way does a fish swim?","追查美術教室的藍紙魚，找回那張沒有裁成方形的照片。|Follow a blue paper fish and recover the uncropped photograph.","她在相簿旁邊寫，照片以外，也是同一天。那時我看不懂這句話。|On the album she wrote that outside the frame it was still the same day. I didn’t understand.","shutter",ve("viewfinder","art.a","觀景框|Viewfinder","小相機裡面沒有裝底片。背帶上穿了一小塊黑紙板，剪出一個長方形。|No film in the camera. A scrap of black card on the strap has a rectangle cut out of it.","Camera"),[J("art.e","美術課作業|Assignment",`兩人共用一張桌子。各畫出對方的桌面，限時一分鐘。

只畫東西，不能寫名字。|Two to a desk. Draw your partner’s desktop in one minute.

Objects only. No names.`),J("art.h","黃帆布筆袋|Yellow pencil case","拉鍊上纏著一圈繡線。我的筆袋原本也是這個顏色，後來我拿藍色原子筆在上面畫了一條河。|Embroidery thread around the zip. Mine used to be this colour, until I drew a river on it in blue ballpoint.","Pencilcase")],Wr("art.b","方格紙的背面|Graph paper","一張折紙的手繪說明被水打濕。補回留下墨跡的格子，看看這張卡的方向。|Water has blurred the folding instructions. Fill the inked squares to recover the direction mark.",["00100","01000","11111","01000","00100"],"中間整行塗滿。第一、五行各一點，箭頭朝左。|Fill the entire middle row. One dot at top and bottom. It points left.","箭頭指向舊禮堂。右上角寫著「那天的負片借給活動中心了」。|The arrow points towards the hall. “We lent the negatives to the assembly hall.”"),Ii("hall.d","透光稿紙|Tracing sheet","熄燈後，窗外的燈透過描圖紙。我在背面描了一條魚，頭朝左。|With my torch off, light comes through the tracing paper. My drawing of a fish faces left.","關掉手電筒才能看清透光稿。|Switch off the torch to see through the sheet."),Xr("hall.c","兩張試印|Trial prints","偏了幾格。把兩次曝光對齊，查出紙魚原來的位置。|The two exposures have slipped. Align the trial prints to find the paper fish.","seat",[3,-2,2],"先把桌緣轉平，再上下左右移動。|Level the desktop first, then shift the image.","那張桌子屬於兩個人。一邊是我的黃色筆袋，另一邊是她的魚。|Two people share the desk. My yellow pencil case and her fish."),vi("hall.a","她的記號|Her mark","點選芷寧留在桌上的摺紙。|Mark the paper figure Chih-ning left on the desk.",.222,.653,"桌面左下角，影子很淺的藍色紙魚。|Lower left of the table. A blue paper fish with a faint shadow.","尾巴的缺口跟寄物單上一樣。她把寄物單的號碼寫進了二樓的聯絡簿。|Same cut in the tail as the store receipt. The number is in the upstairs class diary.","seat"),ts("bluefish","art.g","紙魚|Paper fish",`摺痕裡夾著兩小粒米。午餐時間，我教她摺紙船，她教我摺魚。

我們同意都不要試著把它們放進水裡。|Two grains of rice in the crease. Over lunch I taught her to fold a boat. She taught me this.

Neither of us wanted to test them in water.`,"Fish"))],[3,Me("打掃時間|Cleaning duty","找出打掃那天，誰會在走廊上聽見教室裡的廣播。|Find out who would have heard the broadcast while cleaning the corridor.","我認得那個把拖把絞乾的聲音。那天的水一直淌到樓梯，沒有人轉頭去看。|I know that sound. A mop being wrung dry. The water ran all the way to the stairs and nobody turned around.","creak",[J("208.a","四組輪值|Four crews","第一組外廊，第二組窗台，第三組黑板，第四組樓梯。教室間的輪值依四週循環。|1 corridor, 2 windows, 3 chalkboard, 4 stairs. The four crews rotate over four weeks.","Agenda"),J("207.h","共同打掃名單|Joint duty list",`班長把我和芷寧分到第四列。這件事發生在第一次輪值。

有個人用橡皮擦，把整列擦到起毛球。|The class monitor put us in row four. It happened during the first week.

The whole row is rough with eraser marks.`)],bh("208.c","輪值底稿|Rotation sheet","一列代表一隊，從左到右依序是第一到第四週。把被擦掉的欄位補回去。|One crew per row. Weeks one through four from left to right. Fill in the erased numbers.","1030340201030301","1234341221434321","先看只有一個缺口的橫列。左上粗框的第二列有 3 和 4。|Start with rows with only one gap. Look at the top-left box.","第四列第一週是 4，樓梯。清潔日誌寫著，當天有人臨時和我們換區。|Fourth row, first week. 4, stairs. The cleaning diary says somebody swapped with us."),J("208.f","臨時換區|Last-minute swap",`樓梯扶手剛上漆。第一組與第四組工作地點對調。

紅墨水一路流到牆腳。|Fresh paint on the stair rail. Exchange the first and fourth assignments.

Red ink runs to the base of the wall.`),gt("207.c","清潔簽到|Sign in for duty","對調以後，我和芷寧應該去哪裡？|Where did Chih-ning and I clean after the exchange?","外廊|Corridor~樓梯|Stairs~窗台|Windows~黑板|Chalkboard","第四組換去做第一組的工作。|Crew four does the work of crew one.","我搬著水桶，她把錄音機掛在頸上。兩班中間那顆擴音器有點鬆。|I carried the bucket, she wore the recorder. A loose speaker hung between the two classrooms."),Rt("208.f","兩班之間的擴音器|Speaker between rooms",[-1.362,2.787,-10],"static","去外廊，站到兩班交界處，抬頭對準牆上的喇叭。|Go to the corridor between the two rooms. Look up at the speaker on the wall.","先是三聲電流。然後是動了一下又停住的推門。有人站在門後面。|Three bursts of static. A sliding door moves an inch, then stops. Somebody is behind it.",6.1,!0),qt("207.a","水桶旁的三拍|Three beats by the bucket","照打掃那天發生的順序，把外廊帶分段。|Arrange the events of cleaning duty day.","樓梯上漆|Rail painted~臨時換區|Crews swap~搬水桶到外廊|Carry the bucket out~廣播出現雜訊|Static on the PA","先有油漆，才需要換區。|The paint job prompted the swap.","貼在桶底的實驗室封條是同一天的日期。|A lab seal on the bottom of the bucket bears the same date."))],[4,Me("只有我聽得見|For my ears only","找出水聲穿過隔牆的路徑。比較耳機裡和教室裡的聲音。|Follow water through the wall. Compare the sound in the headphones with the room.","那天下課，我把耳機借了出去。從那以後，誰戴著它就可以假裝自己沒聽見。|I lent the headphones out after class. After that, whoever wore them could pretend they hadn’t heard a thing.","black",Rt("wc.a","洗手台的鏡子|Mirror over the basins",[-6.18,1.63,1.19],"drip","在洗手台前朝「節約用水」下方的鏡面看。|Face the long mirror below the water-saving sign.","大水滴兩聲，小水滴一下。左耳的雨還在往上走，右耳的雨卻往下。|Two big drops and a small one. Rain goes up in the left ear, down in the right."),J("wc.h","貼紙剝落的水管|Peeling tape",`這條管線順著舊校舍一路往下。水流的聲音先到地下室，再傳回樓上。

她在圖上圈起這個回音，叫它「第二場雨」。|The pipe drops down the old building. The sound reaches the basement and travels back up.

She circled the echo and called it the second rain.`,"Book"),ve("pad","lab.h","一對海綿墊|Foam cushions","自然教室的吸音實驗用品。兩邊厚薄不一樣。右耳那邊稍微薄一點。|From an absorption experiment. Thinner on the right than on the left.","Headphones"),ve("splitter","music.a","一分二接頭|Splitter","兩個人共用一台隨身聽時，我們用的那一個。紅漆剝了一半。|The splitter from our shared player. Half the red paint has gone.","Key"),tt("music.h","兩副舊耳機|Two old headsets","先插接頭，再嵌入海綿墊。|Insert the splitter, then fit the cushions.",["splitter","pad"],"一件在音樂教室，一件在自然教室。|One from the music room, one from the lab.","有兩路訊號，音控桌卻有四顆開關。她把正確讀數貼在表頭旁。|Two live channels, four switches. She wrote the right readings beside the meters.","Headphones"),xh("music.c","殘響測試器|Echo meter","只要兩個聲道。加總後，三欄讀數都要符合表頭右側的數字。|Use just two channels. Match the right-hand figures in all three columns.",[[1,0,2],[2,1,4],[1,3,1],[4,2,0]],5,"第三欄應該是 3。先排除第三欄單獨就超過 3 的聲道。|Column III needs 3. Discard the channel that already exceeds it.","兩邊的聲音疊起來，水聲竟然不見了。只剩下鋼琴。|Together the water disappears. A piano remains."),Rt("music.b","鋼琴的琴鍵|Piano keys",[-6.71,.841,-3.27],"ivory","從椅子中間朝黑板下方的鋼琴看。|Aim at the piano under the board from the aisle.","四個音，接著一小段沒有寫進譜裡的休止。|Four notes. A rest that isn’t in the score."))]];var xf=Qn("點名以後|After Roll Call","18 : 12",`民國九十三年六月十八日，星期五。

我是青川高中二年七班的林予安，二十六號。今晚七點，校慶特別節目要從頂樓轉播。

我回來拿那捲忘在學校的母帶。警衛室留了張紙條，寫著一個已經從點名簿上消失的名字。|Friday, 18 June 2004.

My name is Lin Yu-an. Number 26, Class 2-7, Qingchuan High. Our anniversary special goes on air from the roof at seven.

I came back for the master tape. At the gate someone has left me a note bearing a name erased from our register.`,["yard","east"],[Me("雨具招領|Lost property","從校門口的木桌開始。警衛替錄音社留了一袋東西。|Start at the desk by the front gate. The guard left a bag for the recording club.","塑膠袋上用藍筆寫著「邱芷寧，二年七班」。我記得她的傘骨斷過一次，是我用銅線綁回去的。|Blue ink on the bag. Chiu Chih-ning, Class 2-7. I once fixed her umbrella rib with a little copper wire.","bell",J("gate","警衛的便條|Note at the gate",`予安，值班室的舊電話一直響，我去找工友。

妳們社團的東西放警衛室。要開失物櫃，就看一下前門木桌的登記簿。密碼是紅傘送來的月、日，各兩位。

雨太大，走有遮棚的那邊。　　楊伯|Yu-an, the old phone will not stop ringing. I went to find the caretaker.

Your club left things in the guard room. Check the ledger on the desk by the front door. The locker code is the month and day the red umbrella came in, two digits each.

Stay under cover.  — Mr Yang`),J("guard.a","失物登記簿|Property ledger",`九十三年六月
０５　深藍書包　司令臺
０９　紅色長柄傘　西側樓梯
１２　銀色隨身聽　保健室

紅傘那行，多了一個像小魚的鉛筆記號。旁邊一排灰塵給手指擦開了。|June 2004
05  Navy satchel · stage
09  Red umbrella · west stairs
12  Silver player · infirmary

A pencil fish beside the umbrella. Somebody wiped away a line of dust.`,"Book"),gi("guard.c","失物櫃的小鎖|Lost property lock","四個轉輪。標籤是「月月日日」，下面畫著一把紅傘。|Four wheels. MMDD and a little red umbrella.","0609","翻回失物登記簿，找紅傘那一行。|Find the red umbrella in the ledger.","一把銅鑰匙從鎖孔裡落下，卡在窗邊的縫裡。|A brass key drops into the gap beneath the window."),ve("ring","guard.b","掛著魚牌的鑰匙|Fish-tag key","紅塑膠套裡夾著兩張小紙魚。背面寫「放學後，合作社」。|Two paper fish share a red sleeve. On the back, “School store, after class.”","FishKey"),tt("guard.h","濕掉的社團袋|Soaked club bag","袋口的扣環有一樣的小魚。|A fish is stamped on its clasp.",["ring"],"先試剛才掉下來的那一把。|Try the key from the window.","一卷空帶、一張合作社的寄物單。領物人欄裡是我的字。|A blank tape and a store receipt. The signature is mine.")),Me("零錢盤|Loose change","合作社寄放著隨身聽。查清楚誰來買過電池。|Find the player at the store and learn who bought its batteries.","「翻到Ｂ面才有聲音。」芷寧總是先錄Ｂ面。她說別人借來聽，就不會不小心蓋掉她的東西。|“Start on side B.” Chih-ning always did. She wanted to make sure nobody could record over her work by accident.","phone",[J("shop.e","手寫價目表|Store prices",`冰棒八元、鋁箔包紅茶十二元、三號電池一顆十五元、空白錄音帶一卷三十五元。

底下有行膠帶黏過的痕跡。|Ice bar $8. Tea $12. AA battery $15 each. Blank tape $35.

Old tape marks across the bottom.`),J("shop.a","收銀紙捲|Till roll",`六月九日　十六時四十分
一卷空白錄音帶，兩顆電池。收一百元。

店員用紅筆圈了「找零」，抽屜上也貼著這兩個字。|June 9, 16:40
One blank cassette, two batteries. Paid with $100.

“Change” circled in red. The drawer bears the same word.`,"Reel")],gi("shop.c","零錢抽屜|Change drawer","輸入該筆交易找回的金額。|Set the amount returned to the customer.","35","一百減去一卷錄音帶和兩顆電池的錢。|Subtract a cassette and two batteries from 100.","背板後面有個寄物格。|There is a storage compartment behind it."),[ve("cells","shop.b","兩顆三號電池|Two AA cells","正極都拿油性筆塗了藍色。|Both positive ends are marked in blue.","Cells"),ve("player","shop.h","芷寧的隨身聽|Chih-ning’s player","背蓋摔裂。耳機線不見了，錄音鍵貼著「請勿按」。|Cracked back. No earphones. A slip over RECORD says “Please don’t.”","Cassetter")],tt("shop.a","接上試聽座|Listening dock","放上隨身聽，再裝進電池。|Put the player on the dock, then insert the batteries.",["player","cells"],"需要隨身聽和兩顆電池，依照插圖順序。|Player first. Batteries second.","有人拿這台錄了操場，雨聲裡有三種不同的鐘。|Someone recorded the field. Three bells cut through the rain.","Mixer"),Gr("shop.c","漏進來的廣播|Stray transmission","把收音指針移到聲波最高、最乾淨的位置。|Move the needle to the cleanest peak in the signal.",936,"紅線接近訊號時，雜音會變小。|Static falls as the red needle nears the signal.","校慶預錄節目。第一站，操場。|Anniversary test programme. First stop, the field.")),Me("三種下課聲|Three bells","芷寧在操場錄了一組聲音。順著錄音日誌走一遍。|Retrace the outdoor recordings in Chih-ning’s journal.","風聲裡有四個人在笑。雨一停，所有人的笑聲也整齊地停了。只有一雙鞋還在跑。|Four people laughing in the wind. They fall silent all at once when the rain stops. One pair of shoes keeps running.","echo",[J("track.a","起跑線的筆記|Starting line",`16:05　操場。第一個聲音像有人用指甲敲鐵皮。

紀錄符號「低、低、高」。我替她在紙邊畫了三道短線。|16:05, track. The first sound is a nail tapping tin.

“Low, low, high.” I drew three short lines beside her note.`,"Tape"),J("tree.b","榕樹的收音表|Banyan log",`16:14　風穿過氣根，會把廣播吹得斷斷續續。
這段只有兩拍「中、低」。

她在葉子下面藏了一顆橡皮擦，好讓錄音機放平。|16:14. Wind in the hanging roots breaks up the PA. Only two notes here, “middle, low.”

She wedged an eraser under the recorder to keep it level.`,"Book"),J("court.c","球場邊線|Sideline","15:56　第一顆籃球落地。最後一個人走之前，頭頂的擴音器響了「高、中」。|15:56. First bounce. Before the last player leaves, the speaker chimes “high, middle.”","Tape")],qt("sports.e","器材室的收音表|Sound log","照時間排出她走過的地方。|Put the locations in recording order.","籃球場|Basketball court~操場|Track~榕樹|Banyan","筆記裡的時間都是下午。|Compare the three afternoon timestamps.","三站要接成一段，一拍也不能少。|All three stops belong in one phrase."),ed("sports.a","七拍測試帶|Seven beats","依時間先後，各站的音接起來。從左到右是低、中、高。|Join the three patterns chronologically. The keys run low, middle, high.","3211321","先聽球場的兩聲，再聽跑道三聲，最後是樹下兩聲。|Two at the court, three on the track, two at the tree.","最後一拍後面，突然出現一張底片的編號。|A negative number follows the last beat."),Hr("art.c","沒貼上去的照片|An unmounted print","把沖洗失敗後剪開的相片重新排好。點兩塊交換位置。|Reassemble the print. Select two tiles to swap them.","field","先看跑道，接著對齊樓層與樹梢。|Match the track first, then align the storeys and treetops.","照片少了一角。背面寫著「二樓，留給二十七號」。|One corner is gone. “Second floor. For number 27.”")),Me("多出來的座位|An extra seat","走到廊道兩端的樓梯間，去二樓。找出二年七班缺席的座號。|Take either stairwell to 2F. Find the missing number in Class 2-7.","我靠在她的課桌前，才發現自己一直把書包放在那張空椅子上。|Leaning over her desk, I realise how often I have put my own satchel on her empty chair.","shadow",[J("207.e","點名簿副頁|Register carbon",`二十四號 王薇　　值日完成
二十五號 李振文　公假
二十六號 林予安　出席
＿＿＿＿　　　　 空白
二十八號 趙明慧　出席

整欄撕掉又貼回去。|24 Wang Wei · duty done
25 Lee Chen-wen · excused
26 Lin Yu-an · present
________ · blank
28 Chao Ming-hui · present

A line has been torn out and pasted back.`),J("208.d","隔壁班的聯絡單|Next door","本週兩班聯合打掃。為免重號，前兩格先寫班別，後兩格寫座號。七班填０７。|Joint cleaning duty. Class number in the first two boxes, seat number in the next two. Write 07 for Class 7."),J("207.d","未擦乾淨的黑板|Chalk ghost","黑板最右邊有一對輪值座號。其中一個是我。另一個被粉筆擦推成了一團霧。|Two duty numbers on the right of the board. One is mine. The other has turned to mist.")],gi("207.a","值日生保管盒|Duty box","請輸入另一位值日生的班別與座號。|Enter the class and seat of the other student on duty.","0727","教室門牌、缺席的那行、隔壁班的編碼方式。|Use the class sign, the torn line and the coding slip.","裡面一疊紙屑，是被剪碎的座位表。|Slivers of a seating plan."),ve("desk","207.g","桌腳下的名牌|Name under a desk","邱芷寧。背面有幾道刮痕。她總用圓規刻小魚，彷彿桌子也能在水裡浮起來。|Chiu Chih-ning. She carved little fish with a compass, as if the desk could float.","Key"),tt("207.c","還原名冊|Restore the roll","把名牌放回第二十七格。|Return the tag to slot 27.",["desk"],"她的名牌在靠北的窗邊，蹲下來才看得見。|Crouch in the northwest corner by the windows.","從名冊的塑膠套滑出實驗室借用單。|A science room booking slips free.","Book")),Me("倒著走的雨|Rain in reverse","芷寧用自然教室的器材做過一場測試，去看哪支麥克風還能用。|Chih-ning tested microphones in the lab. Identify the working one.","玻璃上的雨往上走。我關掉耳機，才知道倒放的是門外的聲音。|Rain climbs the glass. I switch the player off. It is the sound outside the door that is running backwards.","reverse",[J("lab.e","收音原則|Field notes","白色插頭只收到電風扇。黑色會吃掉人聲。灰色有左聲道，沒有右聲道。藍色外殼有裂痕，左右音量一樣高。|White picks up the fan. Black loses voices. Grey has no right channel. Blue is cracked but the levels are even."),J("lab.b","夾在書裡的紙魚|Paper fish","我不是要收到最響的聲音。我想知道，一個人從我的左邊走到右邊，耳朵能不能記得他的方向。　寧|I don’t need the loudest sound. If someone walks past me, can my ears remember which way they went?  — Ning","Crane")],gt("lab.a","選擇麥克風|Select a microphone","哪一支還能靠左右兩邊的音量，留下走動方向和人聲？|Which one keeps both stereo direction and voices?","藍色|Blue~白色|White~灰色|Grey~黑色|Black","外殼的狀況不能決定音質。|Look past the condition of the casing.","測試用錄音帶在旁邊的櫃子。|A calibration tape lies in the next cabinet."),es("lab.c","兩條聲紋|Stereo alignment","校準磁帶。把紅色波形推到和白色波形重疊。|Slide the red waveform over the pale one to synchronise the channels.",37,"先對齊最大的一個尖峰。|Begin with the tallest peak.","左邊有開門聲。右邊有水龍頭沒關。|A door opens on the left. A tap runs on the right."),[J("wc.b","鏡前的鉛筆字|Writing by the mirror",`濕毛巾蓋住喇叭後，從左往右剩下 三、零、五 格。

有一條水痕劃過「零」字。|A wet towel over the speaker. Levels from left to right are three, zero, five.

A streak of water crosses the zero.`),J("wc.h","被揉皺的請假條|Crumpled absence slip","請假事由那格被水泡開了。還能讀出「耳鳴」。班長在下面寫「已經說過只是玩笑」。|The reason has bled into the paper. I can make out “ringing ears.” The class leader has added “Already explained it was a joke.”")],Br("wc.a","隱藏聲道|Muted channel","把混音台的三條推桿移到鏡前筆記寫的刻度。|Set the three faders to the levels in the mirror note.","305","中間完全關掉。|Close the middle channel completely.","有人在試音時把錄音機推進水槽。腳步聲朝音樂教室去了。|Someone shoved the recorder into the sink. Footsteps lead toward music.")),Me("被借走的休止符|The borrowed rest","找出音樂教室裡用來剪接校慶預告的那一段空白。|Find the gap used in the anniversary preview in the music room.","每次放到那裡，風扇都會停七秒。連窗外的雨也像在等一個人把話說完。|Every time it reaches that spot, the fan stops for seven seconds. Even the rain waits for someone to finish.","black",[J("music.d","鋼琴上方的粉筆字|Above the piano",`Ｄ　Ａ　Ｆ　Ｅ　｜　休止。

下面畫了四個小方格，最大的一格寫著「最高」。|D  A  F  E ／ rest.

Four squares below. The biggest is marked highest.`),J("music.a","音樂課小抄|Music crib",`老師把四個音從低到高寫在紙膠帶上。
Ｄ → Ｅ → Ｆ → Ａ
只要認字母就可以。|The four notes are taped to the keys from low to high. D → E → F → A. Letters are all I need.`,"Book")],ed("music.c","標記的琴鍵|Marked keys","照黑板從左到右彈一次，最後一拍留白。|Play the board from left to right. Leave the rest silent.","1432","琴鍵由低至高是 D、E、F、A。|The keys ascend D, E, F, A.","休止以前是 17:03:14。休止以後是 17:03:21。|17:03:14 before the rest. 17:03:21 after."),Vr("music.b","慢速捲盤|Slow reel","將捲盤停在空白的第一秒。表頭已固定為 17:03。|Stop on the first second of the gap. The counter is fixed at 17:03.",14,"先查琴鍵下那張標記，空白起於第一個時間。|Use the earlier time beneath the keys.","帶子看起來完好。可是剪接處有我的指紋。|No tears. My fingerprint sits exactly on a splice."),gi("208.c","器材借用時數|Equipment timer","四位數代表分、秒。這段休止有多長？|Four digits for minutes and seconds. How long was the rest?","0007","同一分鐘內，二十一減十四。|Both times fall in the same minute. Subtract fourteen from twenty-one.","預錄檔已經送到二樓廣播室。|The preview was sent to the PA studio.")),Me("試播|Test transmission","恢復廣播室的監聽線，找出今晚要播的那卷帶子。|Restore monitoring in the PA studio and identify tonight’s tape.",`播音室的紅燈亮了。玻璃倒影裡，我身後的制服沒有臉。它跟我同時舉起右手。

門縫滑進一張圖書證。|The red lamp comes on. A faceless uniform stands behind me in the glass. We raise our right hands together.

A library card slides under the door.`,"firsthunt",[ve("patch","studio.b","短接線|Patch cable","兩端一紅一白，紅接右邊。|One white plug and one red. Red goes on the right.","Reel"),ve("headphones","studio.h","海綿剝落的耳機|Worn headphones","右耳罩縫了一塊布。那是我從運動服剪下來的。|The right pad is patched with a piece of my PE shirt.","Headphones")],tt("studio.a","監聽端子|Monitor ports","先接短線，再接耳機。不要把聲音送到全校。|Patch the desk first, then the headphones. Keep it off the PA.",["patch","headphones"],"兩樣都在廣播室靠窗的一邊。|Look along the windows for both pieces.","線路板上有一段被人轉了方向。|Someone reversed part of the signal path.","Mixer"),zr("studio.c","監聽分接盤|Monitor routing","讓訊號從左邊的輸入走到右邊的耳機。點一下，接頭會轉九十度。|Connect the left input to the headphones at right. Each click turns a connector 90 degrees.",11,"從左邊亮起的端點開始，逐段連起來。|Trace the illuminated line from the left.","耳機裡的鈴響，跟窗外差了半拍。|The bell in my headphones is half a beat late."),[J("studio.e","校慶節目單|Anniversary schedule",`19:00　雨停以前　聲音地圖
企劃、製作　林予安　　技術　黃威廷

製作人的名字是剪下來貼上去的。|19:00  Before the Rain Stops — a sound map
Created by Lin Yu-an. Technician Huang Wei-ting.

My name is pasted over the original.`),J("studio.d","社團合照的一角|Part of a club photo","去年的秋天。制服口袋有支藍筆、耳機右邊有塊補丁的人是芷寧。桌上的錄音日誌寫滿了她的字。|Last autumn. Blue pen in her pocket. A patch on the right headphone. Chih-ning’s handwriting covers the field journal.","File","studio")],gt("studio.b","作者欄|Creator credit","那張節目單上，被新紙蓋住的究竟是誰？|Whose name lies under the paste-up?","邱芷寧|Chiu Chih-ning~黃威廷|Huang Wei-ting~楊伯|Mr Yang~林予安|Lin Yu-an","比對收音筆記、隨身聽和照片。|Compare the field notes, the player and the photograph.","不是我。|It wasn’t me."))]);var _f=Qn("借來的聲音|Borrowed Voices","18 : 26",`圖書證的照片被人刮花了。

六月九日那天，有人把一段剪過的錄音放進午間節目。全班都以為芷寧在模仿導師。

我沒有告訴他們，那個聲音被剪過。|Someone scratched the face off the library card.

On June 9, someone slipped an edited recording into the lunch programme. The class thought Chih-ning was mocking our teacher.

I didn’t tell them it had been cut.`,["yard","east","care","books"],[Me("沒有照片的證件|A card without a face","樓梯間通往三樓。從閱覽室的借閱紀錄，查出何時有人借走芷寧的作品。|Take the stairs to 3F. Trace the circulation of Chih-ning’s work from the reading room.","借閱人從第十六次開始都是我。最後一張還書日期章倒著蓋，像一尾翻肚的小魚。|Every borrower after the fifteenth was me. The last stamp is upside down like a little fish on its back.","knock",[J("read.a","流通規則|Circulation rules",`館藏櫃號依序為樓層一碼、櫃號兩碼、層板一碼。校內作品和一般書分開編號。

九十三年六月十六日修訂。|Shelf code in order. One digit for the floor, two for the cabinet, one for the shelf. Student work has its own index. Revised June 16.`),J("read.e","本月新到|New arrivals",`三樓　學生作品
第十二櫃第二層　畢業紀念冊
第十二櫃第四層　聲音地圖
第二十一櫃第三層　校慶花絮|Student work, third floor
12 · 2   Yearbooks
12 · 4   Sound maps
21 · 3   Anniversary outtakes`),ve("reader","read.h","折角的借書證|Bent library card","背後貼著條碼。借用人的姓氏只留下一個雙耳旁。|A barcode on the back. Only the right half of her surname survived.","Key")],gi("stack.c","校內作品櫃|Student media locker","輸入聲音地圖的四位館藏櫃號。|Enter the four-digit shelf code of the sound map.","3124","先寫樓層，櫃號佔中間兩格。|Floor first, then the two cabinet digits.","裡面有三張被水黏在一起的索書卡。|Three call slips are stuck together."),[J("stack.b","三次借閱|Three loans",`６／０４　黃威廷　校慶花絮
６／０７　邱芷寧　畢業紀念冊
６／０８　林予安　聲音地圖。最後一筆逾期一天。|June 4 · Wei-ting Huang · Anniversary outtakes
June 7 · Chih-ning Chiu · Yearbook
June 8 · Yu-an Lin · Sound map. One day overdue.`,"Book"),tt("stack.a","讀卡器|Card reader","用有條碼的卡片讀取原始流水號。|Use the barcode card to read the transaction log.",["reader"],"閱覽室椅子上的那張。|The one on the reading room bench.","姓名和作品欄位散開了。|The name and title fields have separated.","Computer")],Ri("stack.d","散落的索書卡|Scattered call slips","把名字和借走的作品一一配對。|Match each student with their loan.","黃威廷|Wei-ting/校慶花絮|Outtakes~林予安|Yu-an/聲音地圖|Sound map~邱芷寧|Chih-ning/畢業紀念冊|Yearbook","回想三次借閱。注意借的是作品，不一定是自己的作品。|Review the three loans. A borrower need not be the creator.","六月九日早上，母帶還在我書包裡。|The master was still in my bag on the morning of June 9.")),Me("第十七張底片|Frame seventeen","校刊社拍下了那天放學的操場。到暗房辨認底片裡的物件。|The school paper photographed the field that afternoon. Examine the negatives in the darkroom.","芷寧明明跟另外兩個人共撐一把傘。我卻記得，在校刊上看到的只有落單的紅傘。|Chih-ning shared an umbrella with two other students. In the paper, all I remember is a red umbrella on its own.","flash",[ve("negative","press.c","底片袋 17|Negative sleeve 17","袋上寫「場邊，未裁」。底片右下角有一道彎彎的白線。|“Trackside. Uncropped.” A white curve near the lower right.","Tape"),J("press.a","美編單|Layout request",`短邊九公分，長邊十三公分。只要左下角，其他裁掉。

批示旁邊是阿廷畫的笑臉。|9 by 13 centimetres. Just the lower left corner. Trim the rest.

Wei-ting’s familiar smiley beside the instructions.`),ve("paper","photo.h","過期的相紙|Old printing paper","封套還沒拆，摸起來有點涼。|The seal is intact. Cool to the touch.","File")],tt("photo.a","放大機底板|Enlarger base","把底片放進片夾，然後鋪上相紙。|Set the negative in the carrier, then place a sheet beneath.",["negative","paper"],"先裝片夾，再放紙。|Negative first, paper second.","計時器要校正才會亮。|The timer needs calibration.","Computer"),yh("photo.c","曝光計時器|Exposure clock","三種曝光片各限用一次。選片讓總秒數剛好等於相紙背後的數字。|Each exposure strip can be used once. Match the value stamped on the paper.",[3,5,9],14,"最大的那片先放進去，算還差幾秒。|Start with the longest strip. How many seconds are missing?","相片顯影了。|The print comes up."),vi("photo.b","不完整的照片|A misleading crop","指出編輯要留下的那把落單的紅傘。|Mark the abandoned red umbrella the editor wanted to keep.",.142,.707,"沿著畫面左邊的跑道找。|Follow the track on the left.","那是把壞傘，根本沒有人在傘下。|It’s broken. There is nobody under it."),vi("press.b","被裁掉的部分|Beyond the crop","再找一次，這次標出右側還站著人的那把傘。|Now mark the umbrella on the right with students under it.",.928,.55,"看籃球架右邊。|Look to the right of the hoop.","照片右側的同學，後來沒有人問過他們。|Nobody ever questioned the students on the right.")),Me("午間點播|By request","比對視聽教室和錄音社保存的兩個版本。哪一句是後來加的？|Compare the AV and club versions. What was added later?","我拿起耳機，聽見自己在不該笑的地方笑了。那一點氣音我怎麼也忘不掉。|I hear myself laugh where I had no business laughing. I can’t forget that tiny escape of breath.","pursue",[Bt("av.a","午間節目拷貝|Lunchtime copy","十二點十分。先聽見鐘聲，接著是被拉高的半句話和一陣笑。字幕機把它打成「老師，您又遲到了」。|12:10. Bell, a pitch-shifted phrase, laughter. The projector reads “Late again, Teacher.”","bell"),Bt("club.a","原始收音|Source recording","雨聲。她在幫校犬配音。紙上寫的是「老師，您的傘。小黃，你又遲到了。」後面是開罐頭的聲音。|Rain. A voice for the school dog. The script reads “Your umbrella, Teacher. Late again, Yellow.” Then a tin opens.","rain"),J("club.e","節目企劃|Programme outline",`校犬觀察日記。星期三中午十二點十分播出。配音邱芷寧。剪輯林予安。

我把「剪輯」兩個字塗成了一塊黑色的方形。|Observing Yellow. Wednesdays at 12:10. Voice by Chih-ning. Edited by Yu-an. I blacked out the last credit.`,"File")],Hi("av.b","剪掉的詞|Words cut away","選出從原稿拿掉、讓聽眾誤以為是在嘲弄導師的兩個片段。|Which two fragments were cut to make it sound like an insult?","的傘|Your umbrella~小黃，你|Yellow~老師|Teacher~又遲到了|Late again",2,"比較兩份文字。稱呼和傘都很重要。|Compare the scripts. Watch the dog’s name and the umbrella.","兩道切口都一樣乾淨。|Both cuts are clean."),es("club.b","殘留的底噪|Noise floor","把兩段環境底噪對齊，找出後製過的聲音。|Line up the background noise to isolate the addition.",71,"讓兩條線的左半部也重合。|Match the left half as well.","整段笑聲的底下都沒有雨。|There is no rain beneath the laughter."),gt("av.c","不在現場的聲音|An imported sound","哪一段被從別的時間搬進來？|Which sound came from a different time?","笑聲|Laughter~雨聲|Rain~芷寧的聲音|Chih-ning’s voice","想想哪個片段底下沒有雨。|Which section had no rain beneath it?","來源欄寫著「社團慶生，五月」。|Source: Club birthday, May.")),Me("一人份的午餐|Lunch for one","一樓保健室有一週的到訪紀錄。釐清芷寧為什麼不再回教室吃午餐。|Use the week’s infirmary log on 1F to learn why Chih-ning stopped eating in class.","護理師替她多留了一把椅子。連續五個中午，另一張椅子都沒有人坐。|The nurse kept a second chair for her. For five lunches it stayed empty.","phone",[J("nurse.e","健康中心午間表|Lunch log",`６／０９　耳鳴，暫停戴耳機。
６／１０　制服淋濕，借運動服。
６／１１　找不到便當，代訂麵包。
６／１４　借椅子寫信。|Jun 9 · Ringing ears. Rest from headphones.
Jun 10 · Wet shirt. Lent PE kit.
Jun 11 · Missing lunch. Ordered bread.
Jun 14 · Borrowed a chair to write.`),J("wash.a","拖把後面的便當袋|Behind the mop","洗得很乾淨。裡面有一張沒送出去的道歉紙條，寫「我只負責把風」。紙角蓋著打掃股長的章。|Washed clean. Inside, an unsent apology. “I only kept watch.” The cleaning monitor’s stamp in one corner.","Bag"),ve("lid","wash.g","刻字的便當蓋|Engraved lid","蓋子邊緣有兩條互相追逐的小魚。|Two fish chase one another around the rim.","Lunchbox")],qt("nurse.c","日期脫落的回診卡|Undated visits","按實際日期還原紀錄。|Restore the order of the visits.","耳鳴|Ringing ears~借衣服|Borrowed kit~訂麵包|Ordered bread~寫信|Wrote a letter","週末沒有到校紀錄。|There were no weekend visits.","寫信那天，她要了兩個信封。|She asked for two envelopes."),[ve("lunch","nurse.h","保溫便當盒|Lunch tin","有一封沒黏好的信壓在下面。她想把便當盒拿回去，因為那是爸爸上晚班要用的。|A loose letter underneath. She wanted it back for her father’s night shift.","Pouch"),J("nurse.b","護理紀錄旁的便條|Nurse’s memo",`有人來過兩次，要我把她說的事寫成「同學打鬧」。我留下原本那份。

副本送輔導室。|Twice someone asked me to put this down as “rough play.” I kept the original. Copy to Counseling.`)],tt("nurse.a","失物寄回袋|Return parcel","把盒身和刻字蓋配成一套，交給護理師寄回。|Pack the tin and engraved lid for the nurse to send back.",["lunch","lid"],"盒身先放，蓋子在上面。|Tin below, lid on top.","便當盒闔上的聲音很輕。一條未讀的訊息亮起。|A soft click. An unread message lights up.","File")),Me("回條|Acknowledgement","追查第一封申訴信到過誰的手裡。從輔導室開始。|Trace the first complaint, starting in Counseling.","第二個信封沒有寄給大人。她寄給了坐在她左邊的我。|The second envelope wasn’t addressed to an adult. It was for the student on her left. Me.","mirror",[J("counsel.a","收件章|Receipt stamp",`６月１４日 12:55　收件人吳老師。
證詞應封存，作品另送審。本人只同意讓吳老師與家長閱讀。|June 14, 12:55. Received by Ms Wu.
Seal testimony. Review creative work separately. Only Ms Wu and family may read this.`),J("office.b","導師的轉交單|Homeroom referral","６月１４日 14:15　已收到輔導室的出席調查。送交學務處確認人數。附件沒有放入學生原信。|June 14, 14:15. Attendance enquiry received from Counseling. Forward for headcount. Student’s original letter is not enclosed."),J("records.e","收文簿|Incoming mail","６月１５日 08:02　出席調查退回，要求補件。「請有在場的學生親自署名。」|June 15, 08:02. Attendance enquiry returned. “Students present should sign in person.”","Book")],qt("records.a","錯插的公文夾|Misfiled folders","將公文傳遞過程排好。|Put the paperwork in transit order.","吳老師收件|Ms Wu receives letter~導師收到調查|Teacher receives enquiry~學務處要求補件|Office requests signatures","看日期，再看時間。|Compare the dates before the times.","補件清單提到影印室有一份在場名單。|The returned form mentions a witness list at the copier."),mf("copy.c","卡紙的影印機|Copier jam","按一格會切換它和上下左右四格。把所有紅燈熄掉，讓影印機退回最後一張紙。|Each button toggles itself and its orthogonal neighbours. Clear all red indicators to eject the last sheet.",5,"從最上排開始。要熄一格，可以點它正下方。|Work down from the top. Press directly below a lit square to clear it.","影印稿上有五個名字，只有一個人還沒簽。|Five names. One signature missing."),gt("copy.a","保密範圍|Who can read it?","依照芷寧的回條，誰可以讀信的內容？|Under Chih-ning’s instructions, who may read the letter?","吳老師和家長|Ms Wu and family~全班|The class~校刊社|School paper~廣播組|PA crew","回頭看輔導室的收件章。|Check the receipt in Counseling.","影印件只留下名單。裝信的牛皮紙袋，封口還貼著小魚。|Only the list was copied. A paper fish still seals the original.")),Me("郵戳背面|Behind the stamp","找出寫給我的第二封信。校刊社的投件箱和警衛室有同一組記號。|Find my copy. The paper’s submission box and the guard room share a mark.","她在空白的地方畫了我的臉，鼻子旁邊那顆痣也沒忘記。我把紙翻過來，又翻回去。|In the margin she drew my face. Even the mole beside my nose. I turn the page over, then back again.","stalk",[ve("slip","press.h","投件箱回執|Submission stub","編號 06。左邊缺一小角。後面用鉛筆寫著「請直接交予安」。|No. 06. A corner is missing. “For Yu-an in person.”","File"),J("press.d","退稿須知|Returned work","退件採雙聯認領。回執在校刊社，寄放單在警衛室。先核對寄放單，再撕下回執。|Two slips required. The receipt is held here. The gate has the deposit slip. Check the deposit before tearing off the receipt."),ve("receipt","guard.a","警衛寄放單|Deposit slip","編號 06。楊伯在收件人姓名下面畫了兩條線。|No. 06. Mr Yang underlined the recipient twice.","File")],tt("guard.c","未領取的牛皮袋|Unclaimed envelope","依照退件流程，核對兩聯。|Match both slips in the correct order.",["receipt","slip"],"先核對警衛的單子。|Check the guard’s slip first.","信封上沒有郵票。她原本打算親手交給我。|No stamp. She had planned to hand it to me.","File"),J("guard.b","寫給予安|For Yu-an",`我沒有要妳站出來替我說話。那天在門外，妳自己聽見什麼，就寫什麼。

還有，基隆河旁的那顆鐘我終於錄好了。等雨停，我還是會去錄火車。

芷寧　六月十四日|I’m not asking you to speak for me. Write what you heard outside the door that day.

I finally recorded the bell by the Keelung River. When it clears I’m still going out for the trains.

Chih-ning, June 14`),Bt("tree.a","樹下的回音|Beneath the tree","錄音裡先是一班火車進站，接著有個人對著麥克風深呼吸。沒有說話。|A train pulls in. Someone inhales close to the microphone. No words.","train"),Gr("guard.h","信尾的試聽頻率|Listening frequency","沿刻度找出能讓火車聲浮出來的位置。|Find the frequency where the train comes through.",1027,"芷寧把自己的座號藏在末兩碼。|Her seat number is the last two digits.","一聲短鈴。錄音社的備份櫃開了。|One short chime. The backup cabinet in the club unlocks.")),Me("兩份母帶|Two masters","回三樓錄音社，分辨作品帶和證詞帶。到樓梯間前先留意附近的鐵櫃。|Return to the recording club. Separate the programme from the testimony. Locate a locker before you leave.",`工作證背面壓著一行原子筆印。
「17:03　請林予安看著門。」

有人在地下室按下倒帶鍵。|There is an impression on my pass.
“17:03. Yu-an to watch the door.”

Someone in the basement hits REWIND.`,"pursue",[J("club.c","保存規範|Storage guidelines","Ａ面是芷寧自己剪的作品，只收環境音。Ｂ面是報告事件用的原始記錄。凡是聽得出人的姓名、聲音，一律歸入封存。|Side A is her own edit, environmental sound only. B documents the incident. Identifiable voices and names belong in sealed storage."),Bt("club.b","試聽甲|Excerpt I","雨點敲著屋簷，遠處的區間車通過。沒有說話。|Rain drums on the eaves. A local train in the distance. No speech.","train"),Bt("av.h","試聽乙|Excerpt II","清楚聽得見有人點名、喊停。試聽機自動切斷了後面的聲音。|Someone calls names, then asks them to stop. The deck cuts the rest.","click")],Ri("av.a","歸檔標籤|Storage labels","依照原作者的保存規範分類。|Follow the creator’s storage instructions.","試聽甲|Excerpt I/作品帶|Programme~試聽乙|Excerpt II/證詞帶|Testimony~空白帶|Unused tape/備用|Spare","只有環境音的，才是作品帶。|Only ambient sound belongs on the programme.","母帶室的領件條跟著掉了出來。|A master-room coupon drops out."),[J("office.e","器材領回辦法|Retrieval policy",`地下室的鑰匙分成三段數字。社團代碼、技術組代碼、領件人座號。
錄音社７，廣播技術組１。|Basement access uses club, technical team and two-digit seat. Recording club 7. PA crew 1.`),J("records.c","我的工作證|My crew pass","林予安，二年七班，第二十六號。廣播技術組助理。|Lin Yu-an. 2-7. No. 26. Assistant, PA crew.","Key")],gi("records.b","舊校舍鑰匙櫃|Old building keys","依領回辦法，用自己的工作證取件。|Use your own pass and follow the retrieval policy.","7126","先填社團與技術組，最後兩位用我的座號。|Club then crew, ending with my seat number.","Ｂ１。鑰匙串在一段被剪斷的錄音帶上。|B1. The key hangs on a cut strip of tape."))]);var bf=Qn("空白七秒|Seven Seconds Missing","18 : 39",`在舊校舍，所有鐘都停在五點零三分。

那天下午，威廷叫我守著舊播音間的門。只要有人過來，就說裡面還在試音。

我一直告訴自己，隔著門，什麼也聽不清楚。|Every clock in the old building has stopped at 5:03.

That afternoon Wei-ting asked me to watch the old booth door. If anyone came by, I was to say there was a sound check.

I kept telling myself nothing could be heard through that door.`,["yard","east","care","books","base"],[Me("漏電以後|After the outage","在 B1 找到備用燈，重啟錄音室的低壓訊號盤。留意亮著的鐵櫃。|Find the emergency light on B1 and restart the studio signal panel. Take note of lockers.","喀。暗下去的不是地下室。整座校舍裡，除了我所在這一層，沒有一盞燈還亮著。|Click. It isn’t the basement that goes dark. Every floor but this one has lost its lights.","black",[ve("lamp","store.a","沒點亮的提燈|Unlit lantern","底部電池盒空了。蓋子上貼著工友室的財產編號。|The power pack is missing. A caretaker’s inventory sticker on the lid.","Lantern"),ve("battery","power.c","備用電池盒|Battery pack","旁邊有個「巡查用」的凹印，剛好對上燈底的缺口。|An embossed notch marked “Rounds.” It fits the base of a lantern.","Cells"),J("power.e","停電檢查順序|Outage procedure",`先備妥照明，再確認通訊。聯絡器的三個刻度是地下層數、試音室數、總務倉庫數。

地下層一層，試音室兩間，總務倉庫一間。|Light before communication. The three settings are basement floors, test rooms, supply rooms. One basement, two test rooms, one supply room.`)],tt("power.a","緊急照明座|Lantern dock","照明座的卡槽只能放進提燈和它的電池盒。|Fit the lantern and its pack into the dock.",["lamp","battery"],"先放燈體，再裝電池。|Lantern before battery.","現在能看見訊號盤上的凹槽。|Grooves on the signal panel come into view.","Lantern"),Br("power.b","地下聯絡器|Basement intercom","依檢查順序，設定三種房舍數量。|Use the three counts in the inspection order.","121","第一和最後的數量相同。|The first and last counts match.","故障指示燈輪流亮了起來。|Fault lamps blink in sequence."),zr("pump.a","備用訊號盤|Backup signal","把橘色訊號送過積水區的隔離線。|Route the amber signal past the flooded section.",32,"只需要連通兩端。側邊沒有電的岔路可以不管。|Only the two ends need to connect. Ignore unpowered branches.","地下室所有的喇叭同時吸了一口氣。|Every speaker draws a breath.")),Me("沿牆聽|Along the wall","水管傳來四下敲擊。用走廊的測試帶，在校舍裡走出敲擊的順序。|Four knocks travel along the pipe. Trace the knocks at the corridor test tapes.","我站在最後一個記號旁邊時，敲門聲從背後變成了裡面。|At the last mark the knocking moves from behind me to the other side of the door.","stalk",[J("pump.c","巡線圖|Inspection route","白漆畫的路線從有水的房間出發，到堆紙箱的房間，折回油墨味最重的地方，最後才去保存文件的房間。全在廊道外側。|White paint starts at water, then cartons, then the smell of ink, then permanent files. Check the corridor side of the rooms."),Ii("store.d","夜光粉筆|Phosphorescent chalk","字跡在燈熄掉後才浮起來。四個箭頭，第一個前面是水滴，最後一個後面是公文夾。|As the light dies the markings surface. Four arrows. A drop before the first, a folder after the last.","關掉手電筒，盯著記號。|Switch the torch off and look at the marks.")],In(["pump.f","store.f","print.f","vault.f"],"管線節點|Pipe stations","依巡線圖走訪 B1 四處走廊記號。碰錯只會退一站。|Follow four B1 corridor marks in route order. A mistake costs one station.","幫浦、總務、印刷、檔案。|Pump, supply, print, archives.","記號下方有一枚封箱的鉛印。|A seal is pressed into the last mark."),[Bt("vault.a","檔案櫃裡的雜音|Cabinet noise","先響了四聲，停一拍，再響兩聲。後面還有三聲，很近。|Four knocks. A pause. Two more. Then three very close.","knock"),J("print.e","維護標籤|Service label","每組敲幾下，就把對應滾輪轉到幾。停頓不是一聲。|One wheel per group. Turn to the number of knocks. Do not count the pauses.")],gi("vault.c","鉛封抽屜|Sealed drawer","三組、三個數字。|Three groups, three digits.","423","照櫃子裡三段敲擊次數輸入。|Use the three knock counts.","最上面一張是六月九日的播音日誌。|The June 9 transmission log is on top.")),Me("複寫紙|Carbon paper","檢查播音日誌底下壓著的字，找出那天實際使用設備的人。|Examine the impressions beneath the broadcast log. Identify who really operated the equipment.",`「我只守著門。」
這句話由我的字跡寫了十二次。寫到最後，紙破了一個洞。|“I only watched the door.”
Twelve times in my handwriting. On the last line the paper gave way.`,"mirror",[ve("carbon","print.b","藍色複寫紙|Blue carbon","有幾行字像隔著水面一樣，看不清楚。|Several lines swim under the surface.","File"),ve("roller","store.h","壓紙滾輪|Paper roller","美術組借來做校慶海報的。握柄上有一點沒洗掉的油墨。|Borrowed for posters. Ink remains on the handle.","Reel"),J("print.a","工友的筆記|Caretaker’s note","紙的正面擦得太乾淨，翻到背面，拿複寫紙墊著，從左往右滾一次就好。|The front was rubbed clean. Turn it over, place carbon beneath and roll from left to right.")],tt("print.c","空白簽到頁|Blank sign-in sheet","墊上複寫紙，再用滾輪壓平。|Lay down the carbon and smooth it with the roller.",["carbon","roller"],"要先有能轉印的紙。|Start with transfer paper.","文字倒映在玻璃上。|The writing appears in the glass.","Book"),Ii("print.d","窗玻璃的倒影|Glass reflection",`17:01　操作者入內，座號二十六。
17:03　刪除一段，操作理由填「消除雜音」。
17:04　威廷歸還耳機。|17:01  Operator enters. Seat 26.
17:03  Section removed. Reason “Noise reduction.”
17:04  Wei-ting returns headphones.`,"退掉手電筒的反光。|Remove the glare from your torch."),gt("vault.b","最後的操作者|The operator","誰會操作這台機器，還在 17:01 簽了到？|Which trained operator signed in at 17:01?","林予安|Lin Yu-an~邱芷寧|Chiu Chih-ning~黃威廷|Huang Wei-ting~吳老師|Ms Wu","記得自己的座號。|Remember your own seat number.","我的右手又開始發抖。|My right hand starts shaking again."),ts("cut","vault.g","紙縫裡的七秒|Seven seconds in the seam","一小截帶子捲成一枚黑色指環。沒有被丟掉，因為我把它藏在了自己簽名的地方。|A strip of tape coiled like a black ring. I never threw it out. I hid it beneath my own name.","Tape")),Me("倒帶不能改變方向|No way back","回舊播音間，接回剪掉的片段。沒有必要播放整段私人錄音。|Repair the missing interval in the old booth. There’s no need to play the private recording in full.","第一次聽時，我只聽見自己的呼吸。第二次，我發現那是我在用背脊抵著門，怕有人進來。|On the first pass I hear breathing. On the second, my back pressing against the door to keep someone out.","pursue",[ve("join","booth.b","白色接帶貼|Splicing tabs","作業桌下方夾著一小排，最後兩枚還沒使用。|A row beneath the worktop. Two tabs remain.","File"),ve("spool","booth.c","停在十七點的帶盤|Reel at five","指針被一滴乾掉的膠卡住。標籤上的起點是十四秒。|A fleck of dried glue holds the needle. The label starts at fourteen seconds.","Reel")],tt("booth.a","修復平台|Splicing block","先架好帶盤，再放回找到的七秒，最後用接帶貼固定。|Mount the reel. Return the seven seconds. Secure with tabs.",["spool","cut","join"],"帶盤、藏在紙縫的帶子、白色接帶貼。|Reel, fragment, white tabs.","舊計時器跳回了整分。|The old counter jumps to zero.","Cassetter"),Vr("booth.h","出帶終點|Out point","起點十四秒。將計時器推到加回片段之後的終點。|The cut starts at fourteen seconds. Set the end after the restored section.",21,"把片長七秒加回去。|Add the seven missing seconds.","一卷受潮，一卷還清楚。|One track is damp. The other is intact."),es("booth.b","對軌|Track lock","把左右聲道接縫合在同一個位置。|Match the joins of the two channels.",56,"讓兩個最深的波谷重疊。|Align the deepest troughs.","不用再聽一次了。|I don’t need to hear it again."),J("booth.d","聲音辨識表|Sound identification",`17:03:14　有人從裡面試著開門。
17:03:16　我對外面的人說「還在試音」。
17:03:19　門把再次轉動。
17:03:21　我鬆手。

其餘內容封存，不轉寫。|17:03:14  Someone inside tries the door.
17:03:16  I tell the people outside the sound check is still running.
17:03:19  The handle turns again.
17:03:21  I let go.

Remaining content sealed. No transcript.`)),Me("排練過的答案|Rehearsed answers","回教學樓，核對三名同學留下的說明。找出他們事先對過的說法。|Return to the east wing and compare three accounts. Identify the rehearsed parts.","那個沒有臉的人穿的，正是我今天早上拿熨斗燙平的這一件。它的袖口也有個小小的破洞。|The figure wears the shirt I ironed this morning. Even the little hole in the cuff is in the right place.","double",[J("207.a","班長的便箋|Class leader’s note",`全程只有器材聲。除了播音員，沒有人碰過門把。十五分鐘後一起回家。

「全程」原先寫成「我到的時候」。|Only equipment noise throughout. Nobody but the host touched the handle. We left together after fifteen minutes.

“Throughout” was originally “When I arrived.”`),J("208.h","體育股長的說明|Sports monitor’s account",`全程只有器材聲。除了播音員，沒有人碰過門把。

下半部一行小字。五點十分我還在球場。|Only equipment noise throughout. Nobody but the host touched the handle.

Small print below. At 5:10 I was still on the court.`),J("lab.c","工讀生的記錄|Lab assistant’s notes","我來拿線。予安沒有讓我開門，叫我去旁邊等。手上抱著一捆藍線，沒辦法看手錶。|I came for a cable. Yu-an kept me from opening the door and asked me to wait. Both hands were full of blue cable. I couldn’t check my watch.")],Hi("207.c","一模一樣的兩句|Repeated sentences","標出班長與體育股長逐字相同的兩處。|Pick the two identical claims in the first two accounts.","全程只有器材聲|Only equipment noise~沒有人碰過門把|Nobody else touched the handle~一起回家|Left together~還在球場|Still on the court~手上有線|Holding cable",2,"第一份和第二份都照抄了開頭。|Compare their opening lines.","第三份裡那捆線還掛在自然教室。|The coil from the third note is still in the lab."),Ri("lab.a","誰在哪裡|Who was where","依各人自己留下的特殊細節對照。|Pair each statement with its unique detail.","班長|Leader/一起回家|Left together~體育股長|Sports monitor/球場|Court~工讀生|Assistant/藍線|Blue cable","看每張紙的後半段。|Read the second half of each slip.","附註的時間明顯不是同一刻。|Their end notes refer to different moments."),gt("208.b","可以作證的部分|What I can attest","在我的補充說明裡，哪一句是我親自做過、能負責的事？|Which part of the statement describes something I did and can answer for?","我阻止同學進去|I stopped a classmate going in~全班都在門外|Everyone stood outside~她不需要幫忙|She needed no help~屋裡沒有聲音|The room was silent","只寫自己確定的部分。|Record only what you know firsthand.","這一次，我在「我」字下面畫線。|This time I underline “I.”")),Me("留校名單|After hours","從一樓的調查附件，重新排出六月九日的時間線。|Reconstruct June 9 from the attachments on 1F.",`五點十二分。她揹著書包，自己走出了校門。

隔天替她在照片上加了黑邊的，是我們。|At 5:12 she walked out of the gate with her school bag.

It was us who put a black border around her picture the next day.`,"flash",[J("records.d","影印附件甲|Attachment A","午間節目播出是 12:10。16:40 買電池。放學播音試音原訂 17:00 開始。實際時間往後三分鐘。|Lunch show 12:10. Batteries bought 16:40. Sound check scheduled at 17:00, delayed three minutes."),J("office.c","影印附件乙|Attachment B","簽到簿最下面，17:12 旁邊那一欄是她自己的簽名。她拿走了書包，沒有找到便當盒。|At the bottom, 17:12 and her own signature. She took her bag but couldn’t find her lunch tin."),Bt("guard.c","門軸錄音|Gate hinge recording","最後一聲鐘之後，警衛喊了一次她的名字，提醒她帶傘。她沒有回頭。|After the final chime the guard calls her name, reminding her to take her umbrella. She doesn’t turn.","gate")],qt("guard.e","申訴時間線|Incident timeline","將事件按當天先後排列。|Reconstruct the day.","午間節目|Lunch show~購買電池|Batteries bought~試音|Sound check~握住門把|Handle held~離校|Leaves school","別把預定試音時間當成離校時間。|The scheduled test was before she went home.","照片上的黑邊是事後加上去的。|The black border was added later."),Hr("press.a","印刷前的底稿|Before the press","將編輯前的社團照拼好。|Reassemble the club photograph before editing.","studio","由錄音架、窗框開始。|Start with the equipment rack and the window.","她沒有低著頭哭。她在調她最喜歡的聲音。|She wasn’t crying. She was mixing her favourite sounds."),vi("press.c","她在做什麼|What she was doing","標記她正在調整的混音台。|Mark the mixing desk she is using.",.735,.736,"在耳機線的右下方，找那些推桿。|Look for the faders below and right of the headphones.","校刊把她做的事剪掉了。|The paper cut out her work.","studio")),Me("校外來信|Postmarked elsewhere","到輔導室取回經本人同意公開的回信。校門的時鐘還在繼續走。|Collect the approved reply from Counseling. The gate clock is still running.",`芷寧沒有死。她轉了學。

我把這件事想成一則鬼故事，就再也不用承認，這個城市的某個地方，還有個人記得我做了什麼。|Chih-ning is alive. She transferred.

I turned her into a ghost story so I could forget that somewhere in this city a living person remembers what I did.`,"longhunt",[Ii("counsel.e","薄紙上的浮水印|Watermark","「同意轉交」的章只蓋在綠色副本上。白色原件仍封存。|Only the green copy is marked for sharing. The white original stays sealed.","關掉手電筒讓背光穿過去。|Turn off the torch to see the backlight."),J("counsel.c","轉交須知|Release policy",`白色留底。綠色給廣播組。粉紅色隨申訴資料交家長。

所有版本均由本人核閱。|White for filing. Green for the PA crew. Pink for the family with the complaint. All versions reviewed by the writer.`)],gt("counsel.a","該讀哪一份|Which copy?","我以廣播組助理身分來領件。|I am here as a PA assistant.","綠色副本|Green copy~白色原件|White original~粉紅副本|Pink copy","以自己在工作證上的職務為準。|Check the role on your pass.","綠色信封裡有兩張不同日期的單子。|The green envelope contains two dated slips."),[J("counsel.h","新學校的信封|A different school crest","六月十七日。新學校的收發戳。寄件人是邱芷寧。她畫了兩尾小魚，一尾朝左，一尾朝右。|June 17. A stamp from another school. Sender Chiu Chih-ning. Two fish, swimming in opposite directions."),J("nurse.a","代收物品回執|Parcel receipt","六月十八日。便當盒如果找到，請寄到新學校。轉學後通勤變遠，爸爸習慣早一點出門。|June 18. If the lunch tin turns up, please send it to the new school. The commute is longer after the transfer. Dad leaves earlier now.")],gi("counsel.b","電文日期|Reply date","兩張單子按日期先後，只取「日」並排。|Put both slips in order. Join the day numbers only.","1718","不是事件當天，是回信和回執。|Use the reply and the parcel slip.","經本人同意轉交節錄如下。|Authorised excerpt follows."),J("counsel.d","她自己的決定|Her decision",`這裡放學後可以直接看見火車。我參加了車站的志工隊。

妳可以用我已經簽名的那一版《雨停以前》，要放我的名字。其他的事，我已經交給吳老師處理。我不想再聽一次，也不想讓全校聽。

不用找我。　芷寧|I can see trains after school. I joined the volunteers at the station.

You can play the version of Before the Rain Stops that I signed. Use my name. Ms Wu has the rest. I don’t want to hear it again. I don’t want the school to either.

Please don’t come looking for me.  — Chih-ning`))]);var Mf=Qn("雨停以前|Before the Rain Stops","18 : 52",`七點的廣播會照著預排自動播出。現在放在機器裡的預告，是剪過的那一版。

芷寧沒有要我替她說話。

我還有時間，把我做過的事寫下來。|At seven the PA will start automatically. The edited preview is already in the deck.

Chih-ning didn’t ask me to speak for her.

There’s still time to write down what I did.`,["yard","east","care","books","base","sky"],[Me("雨量計|Rain gauge","上頂樓，查氣象觀測室的雨量表，先恢復校內通訊。|Go to the roof, check rainfall at the weather station and restore the campus link.","廣播的預備燈一亮，對面教室裡也亮起一排白襯衫。沒有人坐在第二十七號的位置。|The standby light comes on. A row of white shirts appears across the courtyard. Seat 27 stays empty.","storm",[J("hut.e","校慶轉播備忘|Relay memo","雨天啟用備用線。依序輸入三個時段的新增雨量，每格一毫米。紀錄表上的數字是累計值。|Use the backup on rainy days. Enter the increase in each interval, one step per millimetre. The gauge reports accumulated totals."),J("weather.a","雨量觀測簿|Gauge log",`17:00　０毫米
17:30　２毫米
18:00　７毫米
18:30　８毫米

最後一次量測的人用紅筆寫著「還會下」。|17:00   0 mm
17:30   2 mm
18:00   7 mm
18:30   8 mm

One last red note. “More to come.”`,"Book"),Bt("tank.a","水塔旁的雨|Rain at the tank","沉悶的鐵皮聲。雨量計的蓋子已經掀起來，量杯傾向東邊。|A hollow metal sound. The gauge lid has blown open. The cup leans east.","rain")],Br("weather.c","三段雨量|Rain intervals","把每半小時新增的量，依早到晚輸入。|Set the half-hour increases in chronological order.","251","相鄰的數字相減。最後一段只有一毫米。|Subtract each previous reading. Only one millimetre in the last interval.","備援機組要求核對值班類別。|Confirm the standby duty."),gt("hut.b","值班模式|Duty mode","今晚的節目由學校定時播出，外頭還在下雨。|The school transmission is timed. It’s still raining.","雨天校內備援|Wet weather, school link~戶外遊行|Outdoor parade~晴天場測|Dry rehearsal~中午打鈴|Midday bell","翻閱轉播備忘。|Read the relay memo.","中繼機房現在可以收訊了。|The relay room is receiving."),Gr("relay.a","廣播組測試頻道|Crew test channel","從四周的雨聲中找出校內訊號。|Find the school signal in the downpour.",987,"最高峰在指針正中間的右方一點。|Just right of centre.","耳機裡還有一個人，呼吸和我一樣快。|Someone in the headphones breathes as fast as me.")),Me("回家那條路|The route home","目前的預告不完整。找齊芷寧自己剪的四段環境音。|The preview is incomplete. Follow the four ambient tracks Chih-ning chose.","這些聲音她做了一整個學期。校刊上我給她的篇幅，只有兩行。|She spent a semester making these sounds. I gave her two lines in the paper.","echo",[J("garden.a","她的曲目表|Her track list",`第一段，水留在葉子上。
第二段，雨落進一個大空罐。
第三段，兩個人可以並排坐下。
第四段，訊號從鐵塔離開。|First, a leaf keeps the rain. Second, rain in a hollow metal drum. Third, room for two to sit. Fourth, a signal leaves the tower.`,"Book"),J("work.e","外景收音說明|Location notes",`每個取樣點放一卷試錄帶。到現場再按錄音。

試音內容僅限環境。|One test tape at each location. Start the recording on site. Ambient sound only.`)],In(["garden.f","tank.b","bench.a","mast.c"],"四首小曲|Four small songs","從園藝社外廊、天線塔、水塔、天臺長椅這四處，依她寫的順序收音。|Record at the garden corridor, mast, tank and bench in the order she wrote.","先是葉子和水塔，再經過長椅前往鐵塔。|Leaves, tank, bench, tower.","試錄帶的末尾留了一段列車進站。|The final tape ends with an arriving train."),[Bt("bench.b","她留下的空位|The empty place","有兩聲輕輕的碰撞。兩瓶汽水放上鐵椅，其中一瓶沒開過。|Two soft knocks. Two glass bottles set down. Only one opens.","glass"),J("garden.b","沒有完成的節目介紹|Unfinished introduction","收音日子從四月到六月。她要聽眾試試看，能不能不看地圖、閉著眼睛走一次回家的路。|Recorded between April and June. Could a listener follow the way home with eyes closed and no map?")],qt("relay.c","試錄帶標籤|Test tape labels","依曲序排好試播清單。|Arrange the transmission playlist.","葉面|Leaves~水塔|Water tank~長椅|Bench~天線塔|Mast","看園藝社的曲目表。|Read her track list.","第四段尾端疊著不屬於作品的呼吸聲。|Breathing is mixed over the fourth track."),es("relay.h","清除串音|Crosstalk","將監聽軌的波形與漏進去的那一軌對齊，消去串音。|Match the monitoring bleed to cancel it out.",82,"把高峰移向右側。|Move the peak to the right.","試播清單只剩環境。沒有任何人的聲音。|Only the environment remains. No voices.")),Me("寫下我|First person","回學務處補寫在場說明。區分我知道的事，和我猜別人怎麼想。|Return to Student Affairs. Separate firsthand testimony from assumptions.","我在最後一格停了很久。以前每張單子我都只簽「廣播組」。這一次寫了三個字，林予安。|I pause at the last box. I used to sign everything “PA crew.” This time, three characters. 林予安.","double",[J("records.a","補充說明書|Supplement form","第一欄，日期與地點。第二欄，自己親眼看見的部分。第三欄，自己做了什麼。第四欄，願意配合更正的資料。請勿代替別人陳述感受。|Date and place. What you witnessed. What you did. Records you can correct. Do not presume to describe anyone else’s feelings."),J("office.a","塗掉的草稿|Crossed-out draft",`「大家都覺得沒什麼」「她應該已經原諒了」「如果我沒有……」每一行都被我劃掉了。

筆頭太用力，把底下的桌面也刻花了。|“Nobody thought it mattered.” “She probably forgave us.” “If I hadn’t…” I crossed out every line, marking the desk beneath.`)],Hi("records.c","親歷的兩件事|Two things I did","挑出我有直接證據、也願意負責的行為。|Choose the two actions I can account for directly.","擋住門|Held the door~剪掉七秒|Cut seven seconds~她一定會回來|She will return~大家都不記得|Everyone forgot~她已經沒事了|She’s all right now",2,"看重新接好的錄音和複寫紙。|Review the restored tape and carbon copy.","紙面第一次不再是空白的。|The sheet is no longer blank."),[ve("form","copy.b","署名正本|Signed original","我在申請更正欄勾了節目單和校刊。|I checked both programme and paper in the correction request.","File"),ve("stamp","office.h","收文袋|Filing envelope","輔導室用的內封袋。封面只有編號，不印姓名。|An inner envelope for Counseling. Numbered, without a name.","Bag")],tt("counsel.c","密件收文口|Secure inbox","將簽妥的正本放入收文袋，送到吳老師桌上的專用信箱。|Insert the signed original into the envelope for Ms Wu’s box.",["form","stamp"],"先選內容，再選封套。|Contents followed by envelope.","這是我自己的證詞，不需要她替我保管。|My statement. She doesn’t have to carry it for me.","File"),gt("counsel.e","聯絡方式|Contact preference","信尾寫著「不用找我」。回覆欄要留下什麼？|The letter ends “Please don’t come looking for me.” How should this be handled?","透過輔導室等候必要通知|Leave necessary contact to Counseling~請全班去新學校|Take the class to her new school~在廣播裡念出新地址|Read her address on air","她已經寫明界線。|Respect the boundary in her letter.","我留下自己的電話。沒有抄她的。|I leave my number. I don’t copy hers.")),Me("把名字貼回去|Restoring the byline","修正校刊署名與廣播稿，找出她核准的那一份。|Correct the paper and PA credits. Identify the version she approved.","原本的膠帶很牢。我撕得很慢，怕連她的名字也一起撕破。|The old tape holds fast. I peel it slowly, afraid her name will come away with it.","reverse",[ve("proof","press.a","校刊清樣|Printer’s proof","「聲音地圖　作者林予安」。下面一層字透著淡藍色。|“Sound map by Lin Yu-an.” Faint blue letters show beneath.","File"),ve("credit","club.c","作者簽認貼|Signed byline","邱芷寧　企劃、採集、剪輯。右側一尾逆流的小魚。|Chiu Chih-ning. Concept, field recordings, editing. A fish swimming upstream.","Key"),J("read.d","更正格式|Correction format","先登錄原始清樣，貼上附有簽名的作者欄，最後送交美編核對。|Register the original proof. Apply the signed byline. Send to layout for verification.")],tt("press.b","美編工作臺|Layout desk","按閱覽室的規則，把名字還給她。|Follow the reading room rules to put her name back.",["proof","credit"],"清樣先入機，再拿作者簽認貼。|Proof first, signed credit second.","照片上的字也像洇水一樣散了開來。|The words on the photo bleed away.","Computer"),vi("photo.a","照片背面的約定|The old agreement","她讓我們拍她工作，但不讓我們公開信件。請找出照片裡的紅傘，核對是不是那一天。|She let us photograph the session, not publish her letters. Find the red umbrella to identify the day.",.409,.855,"看她坐的椅背左側。|Look by the back of the chair on the left.","耳機右邊的補丁，果然也在。|The patch on the right headphone is there too.","studio"),[J("av.c","送播版本紀錄|Release versions",`版本一　加了旁白，未簽。
版本二　含訪談，撤回。
版本三　純環境音，簽名小魚，六月十七日。
版本四　校方暫編，未送審。|1. Narration, unsigned.
2. Interview, withdrawn.
3. Ambient only, fish signature, June 17.
4. School edit, pending review.`),J("club.b","筆芯盒裡的標籤|Label in a pencil case","准予使用的是只有環境聲的版本。不要用訪談填空。|The authorised edit contains only environmental sound. No interviews to fill the gaps.","Tape")],gt("av.a","核可版|Approved cut","帶走最後一卷有本人簽認、尚未撤回的作品。|Select the signed programme still authorised for use.","版本三|Version 3~版本一|Version 1~版本四|Version 4~版本二|Version 2","小魚在純環境音的標籤旁邊。|Look for the fish beside ambient sound.","標籤上有清楚的作者姓名。|Her name is legible on the label.")),Me("另一件制服|The second uniform","沿著我六月九日放學後的路線走一次。別讓那件空制服把我逼到角落。|Walk my June 9 route again. Keep the empty uniform away from corners.",`我停下來，它也停了。它胸口的學號是我的。

我曾以為，什麼都不做的人，事後可以像沒來過一樣。|I stop. It stops. It wears my student number.

I thought if I did nothing, afterwards it would be as if I had never been there.`,"longhunt",[J("207.e","我自己的週記|My weekly diary","先把書拿回自己班，再去還自然教室的線。去音樂教室叫威廷，最後在廣播室外等。那時我以為，我們真的是要錄一首歌。|Books back to my class. Cable to the lab. Pick up Wei-ting at music. Wait outside the PA studio. I really thought we were going to record a song.","Book"),Ii("208.d","擦掉的指示|Erased directions","門外。全都在門外。這次我要記得，門的另一側也有人。|Outside. Always outside. This time, remember there’s a person on the other side.","熄掉手電筒看黑板。|Read the board with your torch off.")],In(["207.f","lab.f","music.f","studio.f"],"走過的四扇門|Four doorways","依週記的順序確認二樓外廊的記號。|Follow the diary along the 2F corridor.","七班、自然、音樂、廣播。|2-7, science, music, studio.","門板另一側傳來我的呼吸。|My breathing comes through the wood."),Bt("studio.a","右耳的聲音|Right ear","播放的不是芷寧的聲音。是我排練了很久的開場白，句尾習慣輕輕咳一聲。|Not Chih-ning. My own rehearsed introduction, with my little cough at the end.","breath"),Vr("studio.b","在下句之前停下|Stop before the next line","第一次試錄是 00:12。第四次試錄往後九秒。只要聽到第四次開始，停下。|Take one starts at 00:12. Take four starts nine seconds later. Stop where take four begins.",21,"十二加九。|Twelve plus nine.","第四次，沒有聲音。|On take four there is nothing."),Ri("studio.c","把責任分開|Separate responsibilities","各自做過的事，分別記在自己的名字下面。|Record each action under the person responsible.","林予安|Yu-an/剪掉片段|Cut the tape~邱芷寧|Chih-ning/錄製作品|Made the sound map~吳老師|Ms Wu/保管原信|Kept the letter~黃威廷|Wei-ting/叫人守門|Asked for a lookout","回顧原始收音、信件和舊播音間。|Review the source, letter and old booth.","我的名字終於寫在我做過的事的旁邊。|At last my name sits beside what I did.")),Me("最後一班車|Last train","轉播前，把證詞帶鎖好，把作品帶送到頂樓。|Before the broadcast, secure the testimony and bring the programme to the roof.","從水塔旁邊看出去，有一班車正穿過河面。某一節車廂裡，也許有人正側著頭，聽車輪碾過橋的聲音。|A train crosses the river beyond the tank. Perhaps in one carriage somebody has turned her ear to the wheels on the bridge.","storm",[ve("sealed","booth.a","封存用母帶|Evidence master","沒有試播鍵，只有單獨一個封條孔。|No play button. Just a hole for the seal.","Tape"),ve("seal","vault.h","有編號的封條|Numbered seal","存根交給輔導室。學生只取走自己那一聯。|Counterfoil to Counseling. Student keeps only their own slip.","File")],tt("vault.c","封存箱|Evidence box","把私人錄音帶放進箱子，貼上編號封條。|Place the private tape in the box and apply the numbered seal.",["sealed","seal"],"錄音帶在前，封條在後。|Tape before seal.","箱子的指示燈只剩「封存」。|The box reads SEALED.","Bag"),ve("master","club.a","署名作品帶|Credited programme",`《雨停以前》　邱芷寧
完成日　六月十七日。

曲序。葉面、水塔、長椅、天線。|Before the Rain Stops — Chiu Chih-ning. Finished June 17.
Leaves, tank, bench, antenna.`,"Tape"),[ve("output","relay.b","輸出接頭|Output adapter","不再接到錄音端。只送一個方向。|One direction only. No connection to the recording input.","Key"),J("work.c","時長限制|Time window","片頭和片尾共十二秒。另有二十秒可用在試音。切勿用掉片頭片尾。|Keep twelve seconds for opening and closing. Another twenty can be used for testing. Leave the credits intact.")],yh("relay.c","測試長度|Test duration","選擇能填滿二十秒、又不刪掉作者欄的測試段。|Choose test intervals that fill twenty seconds without touching the credits.",[4,7,9,13],20,"七秒可以搭配十三秒。|Seven pairs with thirteen.","兩邊的指針停在同一格。|Both needles come to rest at the same mark."),zr("aerial.a","最後一段線|The last patch","將左邊的節目源接至右邊的校內擴音器。|Route the programme on the left into the school PA on the right.",94,"先讓上游轉角相接。|Align the first bends before moving on.","播出之前，還能決定要不要按下去。|There’s still time to decide.")),Me("署名|Sign here","天線控制室已經準備好。檢查還想留下的東西，再決定按下哪一個鍵。|Aerial control is ready. Check what you want to leave behind before choosing a key.","七點整。雨從這座城市的一頭，慢慢退到另一頭。|Seven o’clock. Rain recedes across the city.","final",tt("aerial.c","節目輸入端|Programme input","先把輸出接頭插好，再放入作者簽名的作品。|Insert the output adapter before loading the credited programme.",["output","master"],"找接頭和署名作品帶。|Adapter, then the signed programme.","桌上的麥克風只等一個決定。|Only one decision remains.","Cassetter"),[J("aerial.b","更正稿|Correction slip",`六月九日的午間廣播經過剪接，沒有如實呈現原意。

剪輯者 林予安

我把名字寫得很大。紙上不需要有她的名字，因為這一句說的是我。|The June 9 programme was edited in a way that misrepresented the original.

Editor, Lin Yu-an.

I write large. Her name doesn’t belong on this sentence. This sentence is about me.`),J("aerial.e","四張紙的空位|Four empty folds",`葉片下、書脊後、舊檔案的角落、頂樓的盆栽。她折了四隻鳥，留給下一個願意聽的人。

不用收齊也能播出。|Beneath leaves, behind books, in the old archives and beside a rooftop planter. Four paper birds for the next person willing to listen.

Broadcasting doesn’t require them.`)],Ot("aerial.a","十九時整|19:00","我能決定什麼會經過這支麥克風。不能替她決定什麼時候該原諒。|I can decide what goes through this microphone. I can’t decide when she should forgive me.","transmit",null,"這次沒有密碼。|No code this time."))]);var ro=[xf,_f,bf,Mf],gv=[yf,ff,gf,vf];for(let[s,e]of ro.entries()){let t=gv[s];e.cases=e.cases.flatMap((i,n)=>[i,...t.filter(([r])=>r===n).map(([,r])=>r)])}var Pi=[so(0,"tree.a","紙鶴一　／　樹葉|Crane I · Leaves",`四月三日。
把麥克風朝上，雨會像一盒從樓梯上倒下來的玻璃珠。把它朝下，才聽得見一滴水在兩片葉子之間，走得那麼慢。

這一面先留白，給路過的人寫他聽見的事。|April 3. Point up and the rain sounds like marbles spilled down stairs. Point down and you hear how long a drop takes between one leaf and the next.

I’m leaving a side blank for the next listener.`),so(1,"stack.g","紙鶴二　／　書脊|Crane II · A spine",`五月九日。
圖書館不准講話，所以很適合聽聲音。書闔起來，拍一下；一本厚字典是兩下。今天有人翻到一張夾在裡面的楓葉，翻頁聲突然就慢了。

下一站，檔案室。|May 9. No talking in the library. Perfect. A book shuts with one beat, a dictionary with two. Someone found a pressed maple leaf today. The turning of pages slowed down.

Next, archives.`),so(2,"vault.e","紙鶴三　／　窗框|Crane III · A window",`五月二十一日。
同一場雨，地下室的氣窗像炒豆子。楊伯說，換成以前的木框，會很像寄信時蓋郵戳的聲音。他願意下個星期帶我去郵局。

頂樓那盆薄荷要記得移到簷下。|May 21. At the basement vent the rain is roasting beans. Mr Yang says the old wooden frames sounded like postmarks. He offered to take me to the post office next week.

Move the roof mint out of the rain.`),so(3,"garden.g","紙鶴四　／　下一站|Crane IV · Next stop",`六月十七日。
新學校的月臺很長，火車從左耳開進去，過了好久才從右耳出去。下一卷我要去南邊，錄海。

這四張紙可以留在圖書館。借給誰都好，不用記名字。|June 17. A long platform near my new school. The train takes forever to get from my left ear to my right. Next I’ll go south and record the sea.

Leave these four pages at the library. Lend them to anyone. No names required.`)],Gs=[ot(0,"guard.d","換班日誌|Shift book","楊伯每天六點要幫校犬開側門。牠不肯走正門，因為地磚太滑。有人把一整排舊報紙鋪在地上。|At six Mr Yang lets Yellow out the side gate. The front tiles are slippery. Somebody laid down a whole row of old newspapers."),ot(0,"shop.g","折價券背面|Coupon back","買瓶裝汽水要另付空瓶押金。一次退兩瓶可以多換一顆牛奶糖。她總把多的那一顆放進我鉛筆盒。|A deposit for glass bottles. Return two and get a milk sweet. She used to put the extra one in my pencil case.","File"),ot(0,"sports.b","體育課錄音|PE tape","運動會接力跑。交棒的那一刻有兩個腳步疊在一起。再過一秒，就只剩下一個人。|Relay day. Two sets of feet overlap as the baton changes hands. A second later there’s just one.","Tape","field"),ot(0,"art.b","留白練習|A study in space","老師叫我們畫椅子旁邊的空隙。她只畫了輪廓，我一眼就認出來是我的位置。|Draw the space beside a chair. She drew just an outline and I recognised my seat.","File"),ot(0,"hall.h","點歌卡|Request card","「送給有把門留一條縫的人。」沒有寫歌名，右下角畫了一尾魚。|“For anyone who left a door ajar.” No song title. A tiny fish.","File"),ot(0,"service.b","舊門牌|Old room sign","廣播社跟錄音社曾經共用這間教室，現在放掃具。門背後還貼著她畫的插線圖。|The PA and recording clubs used to share this room. Now it stores brooms. Her wiring sketch is still on the door.","Key"),ot(0,"207.h","午睡用的外套|A jacket for naps","袖口留著被抽掉的線頭。她把這塊布補到了耳機上。|Threads at the cuff. We used this cloth to patch her headphones.","Bag"),ot(0,"208.b","說明書外頁|Manual cover","卡帶側邊的小方孔可以防止覆錄。在班上，只有我沒貼膠帶把它蓋起來。|The little gaps in a cassette protect it from recording. I alone left mine uncovered.","Tape"),ot(0,"lab.h","舊電池回收單|Battery drive","收集三十顆電池，可以換一小盆薄荷。芷寧收了三十一顆。|Thirty batteries for a pot of mint. Chih-ning collected thirty-one.","File"),ot(0,"music.g","琴腳下|Under the piano","是我小學用的譜本。最下面，我們用注音寫下第一次替校犬取的名字。|My childhood score. At the bottom we wrote the dog’s first name in phonetic symbols."),ot(0,"wc.g","撕掉的留言|Torn message","有人在鏡子旁貼了張字條。「我都知道，有需要的話來找我。」沒有留下名字。|“I know about it. Find me if you need me.” No name.","File"),ot(1,"read.b","逾期罰單|Overdue","我遲了一天才還她的母帶。工讀生幫我把日期改回昨天。我連謝謝也沒說。|I returned her tape a day late. The assistant backdated it. I didn’t even say thanks.","File"),ot(1,"press.g","紙上的墨點|Ink spot","美編的桌子底下有一張完整的跨頁。這個版本沒有把任何人裁掉。|A complete spread under the layout desk. In this version nobody is cut out.","File","field"),ot(1,"photo.d","紅燈|Red lamp","洗照片時，外面的人看見燈就會停下來。她希望我們的錄音室也裝一盞。|People stop for the darkroom light. She wanted one outside our studio too.","Lantern"),ot(1,"nurse.g","給值日生|For tomorrow","「請替靠窗那株植物換水，這幾天不一定會有人來。」下面用藍筆畫了五個勾。|“Please water the plant by the window. I might not be here.” Five ticks in blue.","File"),ot(1,"counsel.g","討論室簿|Small group book","吳老師把第一堂課排給了那幾個圍著看的人。課名是「在場」。|Ms Wu booked the first session for those who stood around watching. Title: Present."),ot(1,"copy.d","被丟掉的剪報|Discarded clipping","課外讀物上剪下了一篇介紹電台工作的文章。播音員的部分折過去，只留下錄音師。|An article on radio careers. Folded to hide the announcer and keep the sound engineer.","File"),ot(1,"club.g","試音照片|Sound check","照片外的我在幫她扶一張晃動的凳子。我們那一天笑到沒辦法把開場錄完。|Just out of frame, I am steadying her chair. We laughed so much we never finished the introduction.","File","studio"),ot(2,"power.h","最慢的聲音|The slowest sound","舊電扇熄掉後葉片還會轉二十七圈。這是芷寧跟我午休時算出來的。|The old fan turns 27 times after you switch it off. We counted one lunch break.","Reel"),ot(2,"store.g","過期膠卷|Expired film","一小張標籤上寫「如果沖不出來，還是記得那時候有去過。」|On a tiny label. “If it doesn’t develop, remember we were there.”","Tape"),ot(2,"pump.d","水位線|High water","九十年颱風留下的一道褐色水痕。楊伯在旁邊寫了三個搬書上樓的學生名字。|A flood line from a 2001 typhoon. Mr Yang named the three students who carried books upstairs.","File"),ot(2,"print.g","油墨手印|Ink prints","兩個藍手印，一大一小。去年做園遊會海報時，我們一人按了一個。|Two blue hands, one smaller. Our fair poster last year.","File"),ot(2,"booth.e","缺席的人|Absent","器材檢查表每欄都打了勾，沒有任何一格寫「確認所有人都已離開」。|Every equipment check ticked. No box for making sure everybody got out.","File"),ot(3,"hut.g","早點的紙袋|Breakfast bag","有人訂了明天早上六點二十分的豆漿和蛋餅。四人份。|Four soy milks and egg pancakes ordered for 6:20 tomorrow.","Bag"),ot(3,"weather.h","風向|Wind direction","寫了一整年的東北風，只有今天是空白。風壞了。這是她以前會講的笑話。|Northeast all year. Today is blank. “The wind’s broken.” Her kind of joke.","File"),ot(3,"work.g","修好的傘|A repair","傘骨上那段銅線被重新繞過一次，繞得比我當初漂亮。|The copper wire on the rib was wound again. Neater this time.","Folded"),ot(3,"bench.c","最後一顆糖|Last sweet","塑膠糖紙折成一條魚。水滲進去，裡面的糖已經不見了。|A sweet wrapper folded into a fish. Water took the sweet away.","Crane"),ot(3,"mast.a","未完成的地圖|An unfinished map","地圖的下一站是一片空白，標題只有一個字。「海」。|The next stop is empty but for one word. Sea.","Book")],Yr={},hi=[];ro.forEach((s,e)=>{s.cases.forEach((t,i)=>{t.waves.forEach((n,r)=>{let a={ch:s,act:t,wave:n,ci:e,ai:i,wi:r,index:hi.length};n.forEach((o,l)=>{o.uid=[e,i,r,l].join("."),o.ci=e,o.goal=a.index,Yr[o.uid]=o}),hi.push(a)})})});Pi.forEach((s,e)=>{s.uid="c"+e,Yr[s.uid]=s});Gs.forEach((s,e)=>{s.uid="e"+e,Yr[s.uid]=s});var td=Object.fromEntries(Object.values(Yr).filter(s=>s.id).map(s=>[s.id,s]));function Sf(s){let e=hi[s.step],t=e.wave.filter(r=>!s.collected.includes(r.uid)),i=new Set(t.flatMap(r=>r.keys||[r.key])),n=[...Pi,...Gs].filter(r=>r.chapter<=e.ci&&!s.collected.includes(r.uid)&&!i.has(r.key));return[...t,...n]}function wf(s=0){let e=hi.findIndex(i=>i.ci===s),t=["yard","books","base","sky"][s];return{version:2,step:e,level:t,doors:{},position:null,collected:[],items:[],visited:[],trail:0,playTime:0,hints:0,torch:!0,recap:!1,encounter:null,scares:[],choice:null,checkpoint:0,started:Date.now()}}function Tf(s,e){if(s.collected.includes(e.uid)||s.collected.push(e.uid),e.id&&!s.items.includes(e.id)&&s.items.push(e.id),e.type==="crane"||e.type==="echo")return null;let t=hi[s.step];if(!t.wave.every(n=>s.collected.includes(n.uid))||s.step>=hi.length-1)return null;s.step++,s.trail=0,s.hints=0;let i=hi[s.step];return{old:t,next:i,changed:t.act!==i.act,newChapter:t.ch!==i.ch}}var Mh=[["silence","拔掉播出線，收起更正稿|Disconnect and pocket the correction"],["repeat","照原訂時程，讓錯誤預告播出|Let the scheduled false preview play"],["name","署名更正，播放她核准的作品|Sign the correction and air her own work"],["sea","把四隻紙鶴送回圖書館，署名更正並播放原作|Return the cranes to the library, sign and air her work"]].map(([s,e])=>({id:s,name:$e(e)})),Ln={silence:{title:$e("無聲帶|Leader Tape"),body:$e(`七點。擴音器只發出一聲短促的啪。
我阻止了下一次播放。更正稿卻跟著制服進了洗衣機，變成黏在口袋上的白屑。

畢業紀念冊印出來那天，聲音地圖的作者還是林予安。|At seven the speakers pop once.
I stop the next broadcast. The correction goes into the wash with my uniform and comes out in flecks.

When the yearbook arrives I am still listed as the creator.`)},repeat:{title:$e("回授|Feedback"),body:$e(`節目準時開始。又一班不認識芷寧的人，把同一段笑聲學了回去。

隔年，輔導室寄來一封調查結果。我的簽名在附件第三頁。更正啟事只佔了校刊最後一行。

走廊上那個人還在守門。|Right on time. Another class that never met Chih-ning learns the laugh.

A year later my signature appears on page three of the investigation. The correction gets a line at the back of the paper.

Someone still watches the door.`)},name:{title:$e("到|Present"),body:$e(`我把更正稿讀完，音控室安靜得聽得見換氣聲。然後，是她錄的雨。

我去做了第二次筆錄。有人不再跟我坐同一桌。芷寧沒有回信。那不是她欠我的。

下次有人把同學的書包藏起來，我伸手把它拿了回來。|I finish the correction. For a moment there is breathing, then her rain.

I give a second statement. Some people stop sitting with me. Chih-ning never writes back. She owes me no reply.

The next time someone hides a classmate’s bag I reach over and give it back.`)},sea:{title:$e("雨停以後|After the Rain"),body:$e(`我讀完署名的更正稿。七點零一分，她的雨穿過每一扇還開著的窗。

半年後，校方重做了申訴紀錄。班上訂下新規矩，值日生要兩人一起確認教室裡沒有人。

畢業前，我把四張紙摺回原樣。圖書館的新到錄音裡，多了一卷《海》。作者邱芷寧。

我沒有去找她。
我借了一副耳機，從第一秒聽到最後。|I read the signed correction. At 7:01 her rain moves through every open window.

Six months later the school reopens the case. The new rule requires two students to check that nobody is left behind.

Before graduation I refold the four pages. There’s a new recording at the library. Sea, by Chiu Chih-ning.

I don’t go looking for her.
I borrow headphones and listen from the first second to the last.`)}},Kr={RETURN:$e("返校登記|Signed in"),CH1:$e("空位|An empty chair"),CH2:$e("沒有裁切的照片|Full frame"),CH3:$e("我的筆跡|My own hand"),CH4:$e("七點整|Seven o’clock"),HIDE:$e("屏息|Hold your breath"),CLOSE:$e("把門帶上|Close the door"),HEAR:$e("留下來聽|Stay and listen"),ARCHIVE:$e("校外採集|Fieldwork"),CRANES:$e("紙上的四季|Paper seasons"),SILENCE:Ln.silence.title,REPEAT:Ln.repeat.title,NAME:Ln.name.title,SEA:Ln.sea.title};var Ef=`
uniform vec3 sun;
uniform float t;
varying vec3 world;
float hash(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));v+=dot(v,v.yzx+33.33);return fract((v.x+v.y)*v.z);
}
float band(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
}
vec3 lightOfDay(vec3 dir){
 float sg=clamp(dot(dir,sun),0.,1.);
 float h=max(0.,dir.y);
 vec3 air=mix(vec3(1.12,.643,.371),vec3(.24,.485,.654),1.-exp(-h*6.5));
 air=mix(air,vec3(.055,.15,.24),smoothstep(.37,.89,h));
 vec2 p=dir.xz/(h+.085)*vec2(1.23,2.2);
 p.x+=t*.011;
 float cirrus=band(p)*.53+band(p*2.17)*.27+band(p*4.14)*.12+band(p*8.36)*.059+band(p*16.91)*.029;
 float clouds=smoothstep(.43,.65,cirrus)*smoothstep(.0,.16,h);
 air=mix(air,vec3(.39,.385,.434)+vec3(.83,.587,.394)*sg*sg*(.86-cirrus),clouds*.92);
 air+=vec3(1.,.553,.193)*(pow(sg,16.)*.95+pow(sg,411.)*1.62);
 air+=vec3(7.,4.2,2.7)*smoothstep(.99979,.99991,sg);
 return air;
}
`,Af=`
float ocean(vec2 q,float time){
 float a=.0;float b=.75;
 vec2 dir=normalize(vec2(.243,1.));
 for(int j=0;j<7;j++){
   float k=float(j);
   float phase=dot(q,dir)*b-time*(1.29+1.02*k);
   float wave=sin(phase);
   a+=(wave+.166*wave*wave)*.147/b;
   q+=dir*cos(phase)*.32/b;
   b*=1.778;
   dir=normalize(dir.yx*vec2(-.83,.96)+dir*1.12);
 }
 return a;
}
`;function vv(s,e,t){let i=s.settings.quality,n=i>1?282:164,r=s.own(new kt(2,2,n,n)),a=r.getAttribute("position");for(let l=0;l<a.count;l++){let h=a.getX(l),c=(a.getY(l)+1)/2;a.setXYZ(l,h*(14+110*c*c),0,3.61-c*c*116)}r.computeBoundingSphere();let o=s.own(new Et({uniforms:{t:e,sun:t,grain:{value:s.lib.textures["water-normal"]}},vertexShader:"uniform float t;varying vec3 world;"+Af+`
     void main(){
       world=position;
       world.y=ocean(world.xz,t);
       gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
     }`,fragmentShader:Ef+Af+`
     uniform sampler2D grain;
     void main(){
       vec2 p=world.xz;
       vec3 dir=normalize(world-cameraPosition);
       float a=ocean(p,t);
       float dx=ocean(p+vec2(.041,0.),t)-a;
       float dz=ocean(p+vec2(0.,.041),t)-a;
       vec2 ripple=(texture2D(grain,p*.31+vec2(.03,-.054)*t).xy+texture2D(grain,p*.78+vec2(.04,.034)*t).xy)-1.;
       vec3 n=normalize(vec3(-dx,.041,-dz)+vec3(ripple.x,0.,ripple.y)*.014);
       vec3 ref=reflect(dir,n);
       vec3 shine=lightOfDay(vec3(ref.x,abs(ref.y),ref.z));
       float fresnel=pow(1.-clamp(-dot(dir,n),.0,1.),4.);
       vec3 water=mix(vec3(.014,.069,.093),vec3(.073,.218,.235),clamp(.26+a*2.3,.0,1.));
       water=mix(water,shine,.063+fresnel*.63);
       water+=vec3(.277,.3,.31)*smoothstep(.189,.33,a+ripple.x*.073);
       float haze=1.-exp(-.0095*distance(world,cameraPosition));
       water=mix(water,vec3(.74,.503,.331),haze*.83);
       gl_FragColor=vec4(water,1.);
     }`}));s.scene.add(new Ae(r,o))}function Cf(s){let e={value:0},t={value:ut(.174,.074,-.982).normalize()},i=s.own(new Ji(138,60,38)),n=s.own(new Et({side:Nt,depthWrite:!1,uniforms:{t:e,sun:t},vertexShader:`varying vec3 world;
     void main(){world=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:Ef+`
     void main(){gl_FragColor=vec4(lightOfDay(normalize(world-cameraPosition)),1.);}`})),r=new Ae(i,n);r.renderOrder=-4,s.scene.add(r),vv(s,e,t);let a=ft(19);for(let o of[-1,1])for(let l=0;l<3;l++){let h=s.own(new Ve),c=[],u=[],d=o<0?5+l*9:22+l*5;for(let f=0;f<=96;f++){let y=f/96,v=-51+31*y+7*l,m=Math.sqrt(y)*(8.1+1.31*Math.cos(f*.29)+1.5*Math.sin(f*.17)+a()*.92),g=o*(d+y*59);c.push(g,m,v,g,-.12,v),f&&u.push(f*2-2,f*2-1,f*2+1,f*2-2,f*2+1,f*2)}h.setAttribute("position",new _e(c,3)),h.setIndex(u);let p=new he().setRGB(.181-l*.052,.17-l*.039,.19-l*.044);s.scene.add(new Ae(h,s.own(new _t({color:p,side:nt,fog:!1}))))}for(let o=0;o<42;o++){let l=-8.5+a()*6.4,h=-1.23+a()*3.4;s.oval("dark",l,-.3,h,.26+a()*1.05,.22+a()*.94,.36+a()*.64)}for(let o=0;o<7;o++){let l=new lt,h=[];l.scale.setScalar(.75+a()*.42);for(let p of[-1,1]){let f=s.own(new Ve);f.setAttribute("position",new _e([0,0,.091,.317*p,.132,-.049,.683*p,.093,.141,.293*p,.144,.086,0,0,-.094],3)),f.setIndex([0,1,4,0,3,1,3,2,1]);let y=new Ae(f,s.own(new _t({color:2629937,side:nt})));l.add(y),h.push(y)}s.scene.add(l);let c=-23-a()*11,u=-11+1.277*o+a(),d=1.821+Math.sin(o*.755);s.motors.push((p,f)=>{l.position.set(u+f*1.14,d+Math.sin(o+.83*f)*.365,c),l.rotation.y=-1.2,h.forEach((y,v)=>y.rotation.z=(v?1:-1)*(.16+Math.sin(f*6.39+o)*Math.max(0,Math.sin(f*2+o))*.39))})}s.motors.push((o,l)=>{e.value=l})}var id=de/2,ao=s=>(s=He(s),s*s*(3-2*s)),yv=(s,e,t)=>s+(e-s)*t;function Jr(s,e,t,i,n,r,a,o,l){let h=s.own(Vt(768,Math.max(104,Math.ceil(768*r/n)),(u,d,p)=>{o&&(u.fillStyle=o,u.fillRect(0,0,d,p));let f=l.split(`
`),y=p/f.length;u.fillStyle=a,u.textAlign="center",u.textBaseline="middle",f.forEach((v,m)=>{u.font="600 "+Math.floor(Math.min(y*.77,d/(v.length+.1)))+"px Kai, Ming, serif",u.fillText(v,d*.5,(m+.5)*y,d*.964)})})),c=s.own(new ct({map:h,transparent:!0,roughness:.8,side:nt}));s.plane(c,e,t,i,n,r,0,-id)}function xv(s){let e=ft(17),t=[];for(let a=0;a<690;a++)t.push(e()*6-3,e()*3,e()*4.2-2.1);let i=s.own(new Ve);i.setAttribute("position",new _e(t,3));let n=s.own(new Xn({color:16768664,transparent:!0,opacity:.34,size:.009,depthWrite:!1,map:s.lib.halo,blending:Gi})),r=new Ms(i,n);s.scene.add(r),s.motors.push((a,o)=>{r.rotation.y=o*.046,r.position.y=.24*Math.sin(o*.244)})}function _v(s,e){let t=e==="sea",i=e==="silence",n=e==="name";s.box("floor",0,-.11,-1.5,9,.22,7.4),s.box("paint",0,3.38,-1.5,9,.11,7.4);for(let o of[-4.96,2.04])s.box("paint",0,1.69,o,9,3.4,.13),s.box("jade",0,.59,o+(o<0?.088:-.088),9,1.18,.05);s.box("jade",-4.48,1.63,-1.5,.125,3.42,7.4),s.box("tile",2.42,.418,-1.5,.24,.836,7.36),s.box("paint",2.42,3.111,-1.5,.24,.568,7.36);for(let o=0;o<=7;o++){let l=2-o*.999;s.box("frame",2.42,1.83,l,.096,2.06,.053),s.box("dark",2.376,1.843,l,.009,2.069,.011)}for(let o of[.848,1.426,2.183,2.802])s.box("frame",2.42,o,-1.5,.093,.043,7.1);s.box("wood",2.396,.842,-1.5,.369,.044,7.146),s.box(s.basic(i?5792113:n?13206871:16769203,i?1:1.63),5,2,0,.05,10,17,0,!1);for(let o of[-1.22,-4.43]){s.box("iron",-.7,3.188,o,1.5,.091,.254);for(let l of[-.06,.06])s.box("lit",-.7,3.139,o+l,1.42,.022,.025);s.lamp(-.7,3.019,o,i?12376290:16771272,.69,6.91)}if(t){for(let o=0;o<4;o++)s.model("Books",-3.28+1.366*o,0,-4.667),s.model("Books",-2.6,0,-2.8+o*1.311,id*.97);s.sign("青川高中圖書館　｜　視聽資料",-.47,2.43,-4.86,3.62,.37,0,"brass"),s.model("Planter",1.81,0,-3.73,0,1.71)}else{s.box("frame",-.18,1.76,-4.797,5.44,1.62,.062),s.box("glass",-.18,1.76,-4.751,5.34,1.529,.04),s.sign(n?"校慶廣播　19:00":"二年七班　　輕聲慢步",.24,1.91,-4.721,2.17,.758,0,"clear");let o=s.own(Vt(512,512,l=>{l.fillStyle="#232728",l.beginPath(),l.arc(256,256,255,0,Ht),l.fill(),l.fillStyle="#d7cdb2",l.beginPath(),l.arc(256,256,226,0,Ht),l.fill(),l.translate(256,256),l.fillStyle="#1c2524",l.textAlign="center",l.textBaseline="middle",l.font="500 36px Ming, serif";for(let h=0;h<60;h++)l.save(),l.rotate(Math.PI*h/30),l.fillRect(-2,-222,4,h%5===0?23:10),l.restore(),h%5===0&&l.fillText(h/5||12,Math.sin(Math.PI*h/30)*172,-Math.cos(Math.PI*h/30)*172)}));s.plane(s.own(new ct({map:o,transparent:!0,roughness:.73})),-.15,2.88,-4.826,.48,.48);for(let[l,h,c,u,d]of[[7*de/6,.122,720,"black",0],[0,.176,60,"black",.002],[0,.188,1,"red",.004]]){let p=new Ae(s.own(new si(c===1?.003:.008,h,.0016).translate(0,h*.42,0)),s.mat(u));p.position.set(-.15,2.88,-4.821+d),s.scene.add(p),s.motors.push((f,y)=>p.rotation.z=-l-(c===1?Math.floor(y):y)/c*Ht/60)}s.oval("bronze",-.15,2.88,-4.814,.011,.011,.004);for(let l=0;l<3;l++)s.model(n?"Cassetter":"Speaker",-1.52+l*1.21,1.19,-4.383),s.model("Sideboard",-1.52+l*1.21,0,-4.383);i&&s.model("Speaker",-.78,2.82,-4.731);for(let l of[-1,1])s.model("Filing",-3.4,0,-2.24+l*.451,id)}s.box("oak",0,.779,0,2.81,.082,1.221),s.box("frame",0,.717,0,2.82,.042,1.226);for(let o of[-1.3,1.3])for(let l of[-.492,.492])s.box("wood",o,.352,l,.056,.71,.082);s.model("Chair",-.15,0,1.21,.19),s.shade(0,.05,3.71,2.1);let r=(o,l,h,c=0,u=1,d=.82,p=.29,f=.19)=>{s.model(o,l,d,h,c,u),s.shade(l,h,p*u,f*u,d+48e-5)};if(r("Pencilcase",-.68,-.382,-.14),r("Thermos",.997,-.393,.211,1,.82,.19,.162),t){r("Listener",0,.09,0,1,.82,.314,.254),r("Tape",0,.08,0,1,.865),Jr(s,0,.88355,.0544,.111,.0108,"#142325","#dfd7b8","《海》　邱芷寧");for(let l of[-1,1]){let h=new lt;for(let c=0;c<6;c++){let u=new Ae(s.own(new si(.0027,7e-4,.0012)),s.m.white);u.position.set(Math.cos(Ht*c/6)*.005,0,Math.sin(Ht*c/6)*.005),u.rotation.y=-Ht*c/6,h.add(u)}h.position.set(.03*l,.8871,.08),s.scene.add(h),s.motors.push((c,u)=>h.rotation.y=-u*2.23)}r("Headphones",-.233,.109,-.062,1,.82,.39,.44);for(let l=0;l<4;l++)r("Crane",-.315+l*.224,-.234-.081*Math.cos(l*1.54),.1+.97*l,.64+l*.034);r("File",.452,.088,-.13),r("Book",.684,-.173,.25),Jr(s,.013,.82045,.286,.208,.043,"#4e493b","#e7e0c2","圖書館借聽證　 0037");let o=[[-.277,.232],[-.19,.276],[-.114,.26],[-.074,.218],[-.119,.173],[-.128,.14],[-.109,.092],[-.112,.052],[-.089,.052]];for(let l=1;l<o.length;l++){let[h,c]=o[l-1],[u,d]=o[l];s.bar("black",h,l>=8?.841:.823,c,u,l>=7?.841:.823,d,.0021)}}else if(i){r("Yearbook",0,.041,0,1,.82,.41,.482),Jr(s,0,.8498,.043,.178,.047,"#e9c986",null,"青川高中　畢業紀念冊"),Jr(s,0,.8498,.12,.158,.052,"#ebd6a3",null,`校園聲音地圖
製作　林予安`),r("Tape",.265,.054,-.36),r("File",-.375,-.086,.19),r("Stamp",.374,-.136,.21),r("Agenda",.746,.183,.34);for(let o=0;o<59;o++){let l=s.rand,h=l()*.226-.294,c=l()*.218+.148;s.box("white",h,.821+l()*.003,c,.005+l()*.012,.001,.003+l()*.013,l()*de)}}else r("Microphone",.077,-.133,0,1,.82,.391,.334),r("File",.034,.247,0,1,.82,.37,.51),Jr(s,.034,.8425,.161,.172,.038,"#2a2521","#ebdfc1","廣播更正稿"),Jr(s,.016,.8425,.335,.102,.026,"#282a39","#ecdfcb","林予安"),r("Mixer",-.637,-.12,0,.92),r("Tape",.326,.22,.31),r("Bag",.794,-.025,-.274,1,.82,.721,.365),r("Headphones",-.404,.307,.073,.89);let a=i?14150633:16767917;s.lamp(-.819,1.716,.43,a,.244,3),i||xv(s)}var bv={silence:[[5.5,[-.21,2.03,-2.61],[-.89,2.53,-3.593],[-.64,2.696,-4.67],[-.78,2.83,-4.67],37,"click"],[8,[-.527,1.068,.766],[-.097,.926,.453],[-.26,.826,.22],[-.18,.825,.219],33,"paperfx"],[9.4,[.198,1.274,.283],[.01,1.16,.18],[0,.844,.023],[0,.846,.072],38,"ticks"]],repeat:[[7.5,[-3.38,1.64,-1.47],[-3.905,1.52,-1.43],[-5.858,1.519,-5.24],[-6.37,1.462,-7.83],54,"pa4","east"],[9.5,[.31,1.61,1.21],[.18,1.49,-3.68],[-.031,1.48,-6.43],[-.91,1.46,-10.64],51,"slide","east"],[8.2,[.22,1.549,-5.39],[.177,1.391,-9.41],[-1.009,1.38,-11.948],[-1.068,1.449,-11.83],37,"knock","east"]],name:[[8.3,[-.655,1.463,.934],[-.155,1.318,.556],[.076,1.199,.151],[.075,1.166,.133],34,"breath"],[10.2,[.381,1.493,.731],[.053,1.228,.457],[.044,.836,.176],[.035,.843,.271],36,"shutter"],[8.8,[.244,1.188,1.21],[.93,1.069,.764],[.583,1.022,-.011],[.801,1.029,.01],41,"leaves"]],sea:[[7.8,[.447,1.794,1.835],[-.164,1.323,1.206],[.15,1.281,-.944],[.133,.897,-.124],47,"rain"],[10.4,[-.91,1.012,-.11],[-.102,1.092,.268],[-.101,.862,-.222],[.182,.866,-.229],38,"page"],[10.9,[-.212,1.131,.326],[.008,1.091,.16],[-.062,.846,.074],[0,.873,.07],37,"click"],[14,[0,1.09,1.286],[.813,1.713,-1.39],[.1,1.443,-9.32],[1.48,1.874,-12.111],52,"surf","shore"]]};function Mv(s,e,t){let i=t==="shore"?Cf:t==="east"?null:r=>_v(r,e),n=new Ur(s,t==="shore"?"sky":"east",{doors:{},set:i});if(s.setup(n),t==="east"){let r=new Or(n);r.root.position.set(-1.06,0,-11.75),r.root.rotation.y=.26,n.motors.push((a,o)=>r.pose(o,0,0,!1,!0))}else{n.scene.fog.density=.009;let{moon:r,hemi:a}=s,o=e==="silence";r.color.setHex(o?13690607:16765330),a.color.setHex(o?13819625:16314083),r.position.set(5.1,3.29,-1.118),t!=="shore"&&(r.castShadow=!0,r.shadow.mapSize.setScalar(n.settings.quality>1?2048:1024),Object.assign(r.shadow.camera,{left:-2.65,right:2.65,top:2.65,bottom:-2.65,near:.41,far:15}),r.shadow.camera.updateProjectionMatrix(),r.shadow.bias=-2e-4,r.shadow.normalBias=.0013,n.own(r))}return n}function Rf(s,e,t){let i=s.g;i.w?.dispose(),i.w=null,i.hunt=null,i.stage&&(i.stage.world=null);let n=!0,r=null,a=0,o=0,l="",h="",c=bv[e],u=Ln[e].body[i.L].split(`

`);e==="silence"&&u.splice(0,1,...u[0].split(`
`));let d=s.flat(s.t("略過尾聲","Skip film"),t);s.html('<section class="coda"><div class="bars"></div><div class="iris"></div><span class="sub" role="status"></span>'+d+"</section>");let p=s.layer,f=p.querySelector(".sub"),y=p.querySelector(".iris");p.classList.add("film"),s.onRelease=()=>{n=!1,r?.dispose(),i.stage&&(i.stage.world=null,i.stage.camera.fov=i.opts.fov,i.stage.camera.updateProjectionMatrix()),p.classList.remove("film")};function v(g){if(a+=g,a>=c[o][0]&&(a-=c[o][0],o++,o>=c.length))return t();let[x,_,M,S,k,D,P,L="table"]=c[o],B=L==="shore",R=L==="east";L!==l&&(r?.dispose(),r=Mv(i.stage,e,L),l=L);let{camera:G}=i.stage,U=ao(a/x)*.66+a/x*.34,H=(Te,xe)=>ut(...Te.map((Ce,se)=>yv(Ce,xe[se],U))),j=H(S,k);G.position.copy(H(_,M)),G.lookAt(j);let ee=G.aspect<1.34?2*Math.atan(Math.tan(D*de/360)*1.34/G.aspect)*180/de:D;G.fov!==ee&&(G.fov=ee,G.updateProjectionMatrix()),h!==o&&(h=o,f.textContent=u[o],i.sound.play(P,B?.64:.28)),B&&a>=7&&h===o&&!r.overlap&&(r.overlap=!0,i.sound.play("surf",.46,null,.88));let Z=Math.min(ao(a/.73),ao((x-a)/.83));y.style.opacity=1-Z,f.style.opacity=Math.min(ao((a-.47)/.47),ao((x-.273-a)/.5)),r.step(g,G.position,a);let me=e==="silence"?.13:R?0:.86;i.stage.draw(i.time,g,{torch:!1,power:R&&o===2?1-U*.97:1,daylight:R?0:B?.95:e==="silence"?.31:.74,focus:B||R?0:G.position.distanceTo(j),warmth:me,rain:R?.88:0})}function m(){n&&(s.previewFrame=v,v(0))}try{i.stage||(i.stage=new Dr(i.canvas,i.opts)),i.stage.lib.ready?m():Promise.all([i.stage.lib.load(),document.fonts.load("400 16px Kai")]).then(m).catch(g=>{console.warn(g),n&&t()})}catch(g){console.warn(g),n&&t()}}var Zr=s=>Array.from({length:s},(e,t)=>t),oo=s=>String(s).padStart(2,"0"),Sh=s=>oo(Math.floor(s/60))+":"+oo(s%60),sd=(s,e)=>!!(s>>e&1),ns=[["刻度每格一分鐘。用兩組按鈕調整時針與分針。","Each small tick is one minute. Adjust the two hands separately."],["兩條邊上的數字是該行或列連續塗黑的格數。分開的數字間至少留一格。按一下塗黑，再按一次標記空格。","Numbers give the lengths of filled runs across or down. Leave at least one blank between runs. Press once for ink, twice to mark a blank."],["依序點選相鄰站點。不能走回頭路。再點最後一站可退一步。","Choose neighbouring stops in order. No repeat visits. Click the last stop to backtrack."],["移動紅色底片，讓建築或物件的輪廓看起來不再有重影。","Shift the red negative until shapes and outlines no longer appear doubled."],["上排調整起點，下排調整終點。兩點之間的磁帶會保留。","Set the in-point above and out-point below. Keep only what lies between the two."],["打開不同的聲道，讓三支電表的讀數都跟目標相同。","Switch channels on and off until all three readings match their targets."],["每面小鏡子會讓光轉九十度。旋轉鏡片，讓光從箭頭進入、星號離開。","Each mirror turns light by 90 degrees. Rotate the mirrors to send light from the arrow to the star."],["每行、每列和每個粗框內都要有 1 至 4，各一次。點空格輪換數字。","Every row, column and outlined box must contain each number 1–4. Tap blank cells to cycle."]],If=(s,e,t)=>'<span class="rval"><small>'+s+"</small>"+t+"<small>"+e+"</small></span>",Sv=s=>(s.join("").match(/1+/g)||[""]).map(e=>e.length).join(" "),Th=(s,e=5)=>[...Zr(e).map(t=>s.slice(t*e,(t+1)*e)),...Zr(e).map(t=>Zr(e).map(i=>s[i*e+t]))],wh=s=>Th([...s]).map(Sv),Pf=(s,e)=>[0,1,2].map(t=>s.channels.reduce((i,n,r)=>i+(sd(e,r)?n[t]:0),0));function wv(){let s="";for(let e=0;e<60;e++)s+='<line transform="rotate('+e*6+' 90 90)" x1="90" y1="10" x2="90" y2="'+(e%5?14:19)+'" stroke-width="'+(e%5?.6:2)+'" stroke="#544d40"/>';for(let e=1;e<=12;e++)s+='<text text-anchor="middle" x="'+(90+59*Math.sin(e*Math.PI/6))+'" y="'+(94-59*Math.cos(e*Math.PI/6))+'">'+e+"</text>";return s}var Tv=wv(),Av=(s,e)=>((s+e)%720+720)%720,nd=s=>'<div class="marks">'+s+"</div>",Ev=(s,e,t)=>Math.abs(s%t-e%t)+Math.abs(Math.floor(s/t)-Math.floor(e/t))===1;function Lf(s,e){let i=[1,0,-1,0],n=[0,1,0,-1],r=new Set,a=-1,o=s.entry,l=0,h=[[-.3,o+.5]];for(let c=0;c<190;c++){a+=i[l],o+=n[l];let u=o*5+a;if(a<0||a>=5||o<0||o>=5)return h.push([a+.5-i[l]*.2,o+.5-n[l]*.2]),{path:h,ok:a===5&&o===s.exit,used:r};if(h.push([a+.5,o+.5]),s.obstacles.includes(u))break;let d=s.mirrors.indexOf(u);d>=0&&(r.add(d),l=e[d]?[1,0,3,2][l]:[3,2,1,0][l])}return{path:h,ok:!1,used:r}}var kf=["A","B","C","D","E","F","G","H"],lo={clockwork:{label:["校時","Synchronise"],directions:ns[0],init:s=>({minute:s.start}),check:(s,e)=>e.minute===s.answer,help:s=>Sh(s.answer<60?720+s.answer:s.answer),draw(s,e,{act:t,t:i}){let n=e.minute,r=(o,l,h,c)=>'<line transform="rotate('+o+' 90 90)" x1="90" y1="98" x2="90" y2="'+(90-l)+'" stroke="'+c+'" stroke-width="'+h+'" stroke-linecap="round"/>';return'<svg class="clockFace" viewBox="0 0 180 180"><circle cx="90" cy="90" r="88" fill="#d4cfb6" stroke="#675f4c" stroke-width="4"/>'+Tv+r(n*.5,38,4,"#132325")+r(n*6,60,2.1,"#862e26")+'<circle cx="90" cy="90" r="4" fill="#4f4338"/></svg>'+nd([-60,-5,-1,1,5,60].map((o,l)=>t([i("− 時","− HR"),"− 5","− 1","+ 1","+ 5",i("＋ 時","+ HR")][l],()=>e.minute=Av(n,o),l)).join(""))}},ink:{label:["復原方格底稿","Stencil"],directions:ns[1],init:s=>({mark:Array(25).fill(0)}),check:(s,e)=>wh(s.answer).join(".")===wh(e.mark.map(t=>+(t===1))).join("."),help:s=>'<div class="dotAnswer">'+Th([...s.answer]).slice(0,5).map(e=>e.map(t=>+t?"■":"□").join(" ")).join("<br>")+"</div>",draw(s,e,{act:t}){let i=wh(s.answer),n=wh(e.mark.map(o=>+(o===1))),r="<i></i>",a=o=>'<small class="'+(i[o]===n[o]?"tick":"")+'">'+i[o]+"</small>";for(let o=0;o<5;o++)r+=a(o+5);for(let o=0;o<25;o++)o%5||(r+=a(o/5)),r+=t(["","◆","×"][e.mark[o]],()=>e.mark[o]=(e.mark[o]+1)%3,o,e.mark[o]===1,"pochoir");return r}},itinerary:{label:["路線圖","Tracing a route"],directions:ns[2],init:s=>({route:[s.answer[0]]}),check:(s,e)=>e.route.length===s.answer.length&&e.route.at(-1)===s.answer.at(-1)&&s.checks.every((t,i)=>e.route.indexOf(t)>(i?e.route.indexOf(s.checks[i-1]):-1)),help:s=>s.answer.map(e=>String.fromCharCode(65+e%4)+(1+Math.floor(e/4))).join(" → "),draw(s,e,{act:t,t:i}){let n=e.route.length,r=e.route.at(-1);return'<div class="fourgrid">'+Zr(16).map(o=>{let l=String.fromCharCode(65+o%4)+(1+Math.floor(o/4)),h=s.blocked.includes(o),c=e.route.indexOf(o),u=c>=0,d=o===s.answer.at(-1),p=s.checks.indexOf(o),f=h?"×":o===s.answer[0]?"◆":d?"★":p>=0?"◇"+(p+1):"",y=o===r&&n>1||!h&&!u&&n<s.answer.length&&Ev(r,o,4);return t("<small>"+l+"</small>"+(u?oo(c+1):f),y?()=>o===r?e.route.pop():e.route.push(o):null,o,u,"road"+(r===o?" now":"")+(h?" closed":""))}).join("")+'</div><small class="rlabel">'+i("經過菱形各站，最後抵達 ★，共走訪 ","Pass diamonds in order and finish at ★. Stops ")+n+" / "+s.answer.length+"</small>"}},offset:{label:["底片套準","Align the negatives"],directions:ns[3],init:s=>({shift:s.answer.slice()}),check:(s,e)=>e.shift.every(t=>!t),help:(s,e)=>s.answer.map((t,i)=>t?(t>0?["←","↑","↺"][i]:["→","↓","↻"][i])+" × "+Math.abs(t):"").filter(Boolean).join("　"),draw(s,e,{act:t}){let[i,n,r]=e.shift,a="assets/art/"+s.image+".webp";return'<div class="register"><img draggable="false" src="'+a+'" alt=""><img draggable="false" src="'+a+'" style="transform:translate('+i*2.7+"%,"+n*2.7+"%) rotate("+r*3+'deg)" alt=""></div>'+nd(["←","→","↑","↓","↺","↻"].map((l,h)=>t(l,()=>{let c=Math.floor(h/2);e.shift[c]=Math.max(-9,Math.min(9,e.shift[c]+(h%2?1:-1)))},h)).join(""))}},splice:{label:["剪接窗","Splice"],directions:ns[4],init:s=>({cuts:[0,s.length]}),check:(s,e)=>e.cuts.every((t,i)=>s.answer[i]===t),help:s=>s.answer.map(Sh).join(" — "),draw(s,e,{act:t,t:i}){let n=e.cuts,r=Zr(s.length).map(o=>'<i class="'+(o>=n[0]&&o<n[1]?"kept":"")+'" style="height:'+Math.round(6+Math.abs(Math.sin(.113*o+.38)*Math.sin(1.34*o))*83)+'%"></i>').join(""),a=[0,1].map(o=>nd([-5,-1,0,1,5].map((l,h)=>l===0?If(o?"OUT":"IN","",Sh(n[o])):t((l>0?"+":"")+l,()=>n[o]=Math.min(o?s.length:n[1]-1,Math.max(o?n[0]+1:0,n[o]+l)),o*5+h)).join("")));return a[0]+'<div class="clipwindow">'+r+"</div>"+a[1]+'<div class="rlabel">'+i("保留","Kept")+"　"+Sh(n[1]-n[0])+"</div>"}},bands:{label:["聲道矩陣","Channel matrix"],directions:ns[5],init:s=>({mask:0}),check:(s,e)=>Pf(s,e.mask).every((t,i)=>t===s.target[i]),help:s=>kf.filter((e,t)=>sd(s.answer,t)).join(" + "),draw(s,e,{act:t}){let n='<div class="dbs">'+Pf(s,e.mask).map((a,o)=>If(["I","II","III"][o]," / "+s.target[o],a)).join("")+"</div>",r=s.channels.map((a,o)=>t("<b>"+kf[o]+"</b>"+a.map(l=>"<span>"+l+"</span>").join(""),()=>e.mask^=1<<o,o,sd(e.mask,o),"amp")).join("");return n+r}},periscope:{label:["讓光線穿過暗箱","Trace a beam"],directions:ns[6],init:s=>({mir:s.initial.slice()}),check:(s,e)=>Lf(s,e.mir).ok,help:(s,e)=>s.mirrors.map((t,i)=>oo(t+1)+" "+(s.answer[i]?"＼":"／")).join("　"),draw(s,e,{act:t}){let{path:i,ok:n,used:r}=Lf(s,e.mir),a='<svg class="ray" viewBox="0 0 5 5"><polyline points="'+i.map(l=>l.join(",")).join(" ")+'" fill="none" stroke="'+(n?"#c5ffba":"#ff926e")+'" stroke-width=".037"/></svg>';return'<div class="optical">'+Zr(25).map(l=>{let h=s.mirrors.indexOf(l);return h===-1?'<i class="'+(s.obstacles.includes(l)?"block":"")+'"></i>':t("<small>"+oo(l+1)+"</small>"+(e.mir[h]?"╲":"╱"),()=>e.mir[h]^=1,l,r.has(h),"mirror")}).join("")+a+'<i class="src" style="top:'+(s.entry+.5)*20+'%">→</i><i class="dest" style="top:'+(s.exit+.5)*20+'%">★</i></div>'}},roster:{label:["值日表","Class rotation"],directions:ns[7],init:s=>({grid:s.given.split("").map(Number)}),check:(s,e)=>{let t=Th(e.grid,4);for(let i of[0,2,8,10])t.push([0,1,4,5].map(n=>e.grid[i+n]));return t.every(i=>i.slice().sort().join("")==="1234")},help:s=>'<div class="dotAnswer">'+Th(s.answer,4).slice(0,4).map(e=>e.split("").join("　")).join("<br>")+"</div>",draw(s,e,{act:t}){return'<div class="fourgrid rosterGrid">'+e.grid.map((i,n)=>t(i||"·",+s.given[n]?null:()=>e.grid[n]=(i+1)%5,n,!+s.given[n]&&!!i,"rosterCell")).join("")+"</div>"}}};function Df(s,e,{click:t,draw:i,g:n,t:r}){let a=lo[s.type],o=(l,h,c,u=!1,d="")=>t(l,h?()=>{h(),n.sound.play("click",.31,null,.85+c%9*.036),i()}:null,d+(u?" on":""),'data-control="'+c+'" aria-label="'+(String(l).replace(/<[^>]*>/g," ").trim()||"□")+" "+(c+1)+'"');return a.draw(s,e,{act:o,t:r})}var hn=s=>Array.from({length:s},(e,t)=>t),Ah=(s,e)=>s.length===e.length&&s.every((t,i)=>t===e[i]);function Eh(s,e=617){let t=hn(s),i=ft(e);for(let n=t.length-1;n>0;n--){let r=Math.floor(i()*(n+1));[t[n],t[r]]=[t[r],t[n]]}return t.every((n,r)=>n===r)&&t.reverse(),t}function Nf(s,e){for(let t of[e,e-3,e+3,e%3?e-1:-1,e%3<2?e+1:-1])t>=0&&t<9&&(s[t]=1-s[t]);return s}function Of(s){let e=ft(s),t=4,i=hn(16).map(()=>e()>.63?5:3),n=s===11?[0,1,5,6,10,14,15]:s===32?[0,4,5,9,8,12,13,14,10,11,15]:[0,1,2,3,7,6,5,9,13,14,10,11,15],r=[-1,...n,16];for(let o=1;o<r.length-1;o++){let l=r[o],h=c=>c===1?2:c===-1?8:c===4?4:1;i[l]=h(r[o-1]-l)|h(r[o+1]-l)}let a=i.map(()=>Math.floor(e()*4));return a[0]=1,{ports:i,rotations:a,middle:n,size:t}}var Uf=(s,e)=>(s<<e|s>>4-e)&15;function Ff(s){let e=s[0]&8?[0]:[];for(let t=0;t<e.length;t++){let i=e[t];for(let[n,r,a]of[[1,i-4,4],[2,i%4===3?-1:i+1,8],[4,i+4,1],[8,i%4===0?-1:i-1,2]])s[i]&n&&s[r]&a&&!e.includes(r)&&e.push(r)}return e}function rd(s,e){let t=e.answer,i=s.lang;if(lo[e.type])return lo[e.type].help(e,i);switch(e.type){case"select":case"order":case"choice":return t.slice(0,e.type==="order"?t.length:e.count||1).map(n=>n[i]).join(" → ");case"use":return t.map(n=>td[n].name[i]).join(" → ");case"trail":return e.keys.map(n=>At[ti(n).room][i]).join(" → ");case"tune":return(t/10).toFixed(1)+" MHz";case"rewind":return ci(t)+" s";case"pin":case"mix":case"align":case"melody":return String(t).split(e.type==="melody"||e.type==="mix"?"":" ").join("  ");case"mark":return e.hint[i]+"  ("+Math.round(t[0]*100)+"%, "+Math.round(t[1]*100)+"%)";case"photo":return'<img class="guide" alt="" src="assets/art/'+t+'.webp">';case"pairs":return t.map(n=>n[0][i]+" — "+n[1][i]).join("<br>");case"weigh":for(let n=1;n<1<<t.length;n++){let r=t.filter((a,o)=>n&1<<o);if(r.reduce((a,o)=>a+o,0)===e.target)return r.join(" + ")+" = "+e.target}return"";case"circuit":return s.t("由左至右、由上至下編號，依序串起","Number cells across from top left. Connect")+"<br>"+Of(t).middle.map(n=>n+1).join(" → ");case"lights":return s.t("從初始狀態開始，按格子","From a fresh board press cells")+" "+Bf(t).map(n=>n+1).join(" · ");case"survey":return e.hint[i]+"<br>"+e.text[i];case"negative":return e.hint[i];default:return""}}function Bf(s){return Eh(9,s).slice(0,s===5?4:5)}function Cv(s,e){let t=(i,n)=>{let r="";for(let a=0;a<280;a++){let o=a-i*.76-73,l=46+n*Math.sin(o*.171)*(.17+.83*Math.exp(-88e-5*o*o))*(26+9*Math.cos(o*.08))+3*Math.cos(o*.6);r+=(a?"L":"M")+a+","+l.toFixed(1)}return r};return'<svg class="wave" viewBox="0 0 280 94" preserveAspectRatio="none"><path stroke="#e0e3d1" d="'+t(e,1)+'"/><path stroke="#f06851" d="'+t(s,1)+'"/></svg>'}var Rv={order:["依正確順序點選","Select in order"],choice:["選一項","Choose one"],select:["選出相符的項目","Select all that apply"],use:["從書包依序放入","Insert items in order"],melody:["從左到右，音高漸升","Pitch rises left to right"],pairs:["點左欄，再配對右欄","Pair left and right"],pin:["轉輪密碼","Combination"],weigh:["組合秒數","Match duration"],lights:["熄滅所有紅燈","Switch off all red lights"],tune:["校內調頻","Campus FM"],align:["兩軌校準","Track alignment"],rewind:["時間軸","Time counter"],mix:["音量平衡","Level balance"],mark:["點選照片中的物件","Mark a detail in the print"],photo:["點選兩格交換","Select two tiles to swap"],circuit:["輸入　→　輸出","IN　→　OUT"]};function Ch(s,e,t=null){let i=s.g,n=i.L,r=e.type,a=e.answer,o=()=>i.play(),l=(L,B)=>n?B:L,h=lo[r];if(s.set("puzzle",o),r==="transmit"){let L=Pi.every(R=>i.s.collected.includes(R.uid)),B=Mh.map((R,G)=>s.row(G===3&&!L?l("尚未展開的信","Unopened letter"):R.name[n],G===3?"◇ "+Pi.filter(U=>i.s.collected.includes(U.uid)).length+" / 4":"",G===3&&!L?null:()=>{s.set("confirm",()=>Ch(s,e)),s.panel(l("確認播出決定","Confirm your decision"),"19 : 00","<p>"+R.name[n]+"</p><small>"+l("自動存檔會保留選擇前的狀態。","Your autosave remains at the moment before this choice.")+'</small><div class="actions">'+s.btn(l("再想想","Go back"),s.back)+s.btn(l("確定","Confirm"),()=>i.finish(R.id),!0)+"</div>","small")},ci(G+1))).join("");return s.panel(e.name[n],"ON AIR　/　19:00","<p>"+e.text[n]+'</p><div class="rows">'+B+"</div>")}let c=()=>{let L={picked:[],value:r==="tune"?880:0,errors:0,selected:-1,done:[],point:null,help:0,tiles:[],left:-1,kind:r};return h&&Object.assign(L,h.init(e)),r==="mix"&&(L.faders=[0,0,0]),r==="photo"&&(L.tiles=Eh(9,i.s.step*71+3)),r==="lights"&&(L.tiles=Array(9).fill(0),Bf(a).forEach(B=>Nf(L.tiles,B))),r==="circuit"&&Object.assign(L,Of(a)),L},u=t||c(),d=()=>{u.help=Math.min(2,u.help+1);let L=Ue("hintText");L.innerHTML=u.help===1?e.hint[n]:rd(s,e),u.help===2&&r==="mark"&&(u.point=[...a],P()),u.help===2&&r==="circuit"&&Ue("station").querySelectorAll(".pipe").forEach((B,R)=>B.classList.toggle("way",u.middle.includes(R))),u.help===2&&(Ue("extraHint").textContent=l("顯示解法","Solution"))},p=()=>s.bag(1,()=>Ch(s,e,u)),f=s.head(e.name[n],zs(e.key,n)),y=()=>{if(i.mode!=="puzzle")return;let L=h&&h.check(e,u);if((r==="pin"||r==="melody"||r==="mix")&&(L=(u.faders||u.picked).join("")===a),r==="order"&&(L=Ah(u.picked,hn(a.length))),(r==="choice"||r==="select")&&(L=Ah([...u.picked].sort((R,G)=>R-G),hn(e.count||1))),r==="use"&&(L=Ah(u.picked,a)),r==="weigh"&&(L=u.picked.reduce((R,G)=>R+a[G],0)===e.target),r==="mark"&&(L=u.point&&Math.hypot(u.point[0]-a[0],(u.point[1]-a[1])*.74)<.074),r==="photo"&&(L=Ah(u.tiles,hn(9))),r==="pairs"&&(L=u.done.length===a.length),r==="lights"&&(L=!u.tiles.some(Boolean)),r==="circuit"){let R=u.ports.map((G,U)=>Uf(G,u.rotations[U]));L=Ff(R).includes(15)&&R[15]&2}if(["align","rewind","tune"].includes(r)&&(L=Math.abs(u.value-a)<=(r==="align"?2:r==="tune"?1:0)),L){i.resolve(e);return}u.errors++,i.sound.play("error",.38);let B=Ue("hintText");B.textContent=l("還不對。","Not quite. ")+(u.errors>=2?e.hint[n]:""),B.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)"},{transform:"translateX(4px)"},{transform:"translateX(0)"}],{duration:230}),["melody","pin"].includes(r)&&(u.picked=[]),i.opts.assist&&u.errors>=2&&(Ue("ease").hidden=!1),P()},v=()=>{let L=u.errors;u=c(),u.errors=L,Ue("hintText").textContent="",P()},m=s.add(bt("hint")+'<span id="extraHint">'+l("提示","Hint")+"</span>",d,"flat")+s.flat(bt("reset")+l("重設","Reset"),v),g=s.flat(bt("page")+l("查手記","Journal"),p)+s.add(l("輔助完成","Assist"),()=>i.resolve(e),"btn",'id="ease" '+(i.opts.assist&&u.errors>=2?"":"hidden"))+s.add(l("確認","Confirm")+bt("right"),y,"btn primary",'id="verify"'),x='<div class="puzzleText"><p>'+kn(e.text[n])+"</p>"+(h?'<small class="kitDirections">'+h.directions[n]+"</small>":"")+'<div class="toolrow">'+m+'</div><div id="hintText" class="info">'+(u.help?e.hint[n]:"")+"</div></div>";s.html('<section class="panel wide mechanism">'+f+'<div class="puzzleSplit">'+x+'<div><div class="meterLabel">'+(h?.label||Rv[r])[n]+'</div><div id="station" class="'+r+'"></div></div></div><div class="actions">'+g+"</div></section>");let _=s.actions.length,M=Ue("station"),S=(L,B,R="",G="")=>s.add(L,B,R,G+' data-quiet="1"'),k=(L,B=!0)=>{i.sound.play("click",.26),B?u.picked.includes(L)?u.picked.splice(u.picked.indexOf(L),1):u.picked.push(L):u.picked=[L],P()},D=L=>{u.picked.length>=a.length&&(u.picked=[]),r==="melody"?i.sound.tone(L):i.sound.play("click",.31,null,.919+L*.043),u.picked.push(L),P()},P=()=>{let L=s.buttons().indexOf(document.activeElement);s.actions.length=_;let B=h?Df(e,u,{click:S,draw:P,g:i,t:l}):"";if(["choice","order","select","weigh","use"].includes(r)){let R,G;if(r==="use"){let U=[...i.s.items].reverse();G=[...new Set([...U.slice(0,5),...a])].sort((H,j)=>U.indexOf(H)-U.indexOf(j)),R=G.map(H=>td[H].name[n])}else r==="weigh"?(G=hn(a.length),R=a.map(U=>U+" s"),B+='<div class="readout">'+u.picked.reduce((U,H)=>U+a[H],0)+" / "+e.target+" s</div>"):(G=Eh(a.length,i.s.step*218+1),R=G.map(U=>a[U][n]));for(let[U,H]of G.entries()){let j=u.picked.indexOf(H);B+=S("<i>"+(j<0?"":r==="select"||r==="choice"?bt("check"):ci(j+1))+"</i><span>"+R[U]+"</span>",()=>k(H,r!=="choice"),"pick"+(j>=0?" on":""),'data-v="'+H+'"')}}if(r==="pin"||r==="melody"){let R=r==="pin"?10:Math.max(...a.split("").map(Number)),G=r==="pin"?[1,2,3,4,5,6,7,8,9,0]:hn(R).map(H=>H+1);B='<div class="readout">'+hn(a.length).map((H,j)=>u.picked[j]??"–").join(" ")+'</div><div class="digits">',r==="pin"&&G.splice(9,0,-1);let U=["",l("低","Low"),l("中","Mid"),l("高","High")];for(let H of G){if(H===-1){B+="<span></span>";continue}B+=S(H+(r==="melody"?"<small>"+(R===3?U[H]:["","D","E","F","A"][H])+"</small>":""),()=>D(H),"digit",'data-v="'+H+'"')}B+=S("⌫",()=>{u.picked.pop(),P()},"digit erase",'aria-label="Backspace"')+"</div>"}if(r==="pairs"){let R=Eh(a.length,i.s.step+24),G=(U,H)=>H.map(j=>{let ee=u.done.includes(j),Z=()=>{U?j===u.left?(u.done.push(j),u.left=-1,i.sound.tone(3)):(i.sound.play("error",.26),u.left=-1,Ue("hintText").textContent=l("這兩張對不起來。","Those two do not match.")):u.left=j,P()};return S(a[j][U][n]+(ee?" ✓":""),ee?null:Z,"pair"+(ee||!U&&j===u.left?" on":""),'data-side="'+U+'" data-v="'+j+'"')}).join("");B="<div>"+G(0,hn(a.length))+"</div><div>"+G(1,R)+"</div>"}if(["tune","align","rewind"].includes(r)){let H=function(){let j=u.value;Ue("dial").value=j,Ue("scale").textContent=r==="tune"?(j/10).toFixed(1)+" MHz":r==="rewind"?"00 : "+ci(j):ci(j);let ee=1/(1+Math.abs(j-a)*.17);Ue("analysis").innerHTML=r==="align"?Cv(j,a):r==="tune"?'<div class="bands">'+hn(48).map(Z=>'<i style="height:'+Math.min(99,7+93*Math.exp(-(((Z-24)/7)**2))*ee+4*(1+Math.sin(Z*4+j)))+'%"></i>').join("")+"</div>":'<div class="spools"><i style="transform:rotate('+j*14+'deg)"></i><i style="transform:rotate('+j*14+'deg)"></i></div>'},R=r==="tune"?880:0,G=r==="tune"?1080:r==="align"?100:59,U=j=>{u.value=He(u.value+j,R,G),H()};B='<div id="analysis"></div><div class="dial">'+S("−",()=>U(-1),"key")+'<input id="dial" aria-label="signal" type="range" min="'+R+'" max="'+G+'" step="1" value="'+u.value+'">'+S("+",()=>U(1),"key")+'</div><div class="readout" id="scale"></div>',M.innerHTML=B,Ue("dial").oninput=j=>{u.value=Number(j.target.value),H()},Ue("dial").onchange=()=>i.sound.play("click",.31,null,.65+1/(1+.22*Math.abs(u.value-a))),H()}else if(r==="mix"){for(let R=0;R<3;R++){let G=U=>{u.faders[R]=He(u.faders[R]+U,0,5),i.sound.play("click",.23),P()};B+='<div class="fader"><label>'+["L","C","R"][R]+"</label>"+S("+",()=>G(1),"key")+'<input aria-label="fader '+R+'" type="range" min="0" max="5" step="1" value="'+u.faders[R]+'">'+S("−",()=>G(-1),"key")+"<b>"+u.faders[R]+"</b></div>"}M.innerHTML=B,M.querySelectorAll("input").forEach((R,G)=>R.oninput=()=>{u.faders[G]=Number(R.value),R.parentElement.lastElementChild.textContent=R.value})}else{if(r==="photo")for(let[R,G]of u.tiles.entries())B+=S("",()=>{if(u.selected<0)u.selected=R;else{let U=u.selected;[u.tiles[R],u.tiles[U]]=[u.tiles[U],u.tiles[R]],u.selected=-1}i.sound.play("paperfx",.266),P()},"cut"+(R===u.selected?" on":""),'aria-label="Tile '+(R+1)+'" style="background-image:url(assets/art/'+a+".webp);background-position:"+G%3*50+"% "+Math.floor(G/3)*50+'%"');if(r==="lights"&&(B+=u.tiles.map((R,G)=>S("<i></i>"+ci(G+1),()=>{Nf(u.tiles,G),i.sound.play("click",.33),P()},"switch"+(R?" on":""))).join("")),r==="circuit"){let R=u.ports.map((U,H)=>Uf(U,u.rotations[H])),G=Ff(R);B+='<i class="in">IN</i><i class="out">OUT</i>';for(let U=0;U<16;U++){let H=u.ports[U],j=u.rotations[U]*90;B+=S('<svg viewBox="0 0 40 40" style="transform:rotate('+j+'deg)"><path d="M20 0V20'+(H===5?"V40":"H40")+'"/></svg>',()=>{u.rotations[U]=(u.rotations[U]+1)%4,i.sound.play("click",.34,null,.83),P()},"pipe"+(G.includes(U)?" on":"")+(u.help>1&&u.middle.includes(U)?" way":""),'aria-label="Connector '+(U+1)+'"')}}if(r==="mark"){B=S('<img alt="" draggable="false" src="assets/art/'+e.image+'.webp">'+(u.point?'<i style="left:'+u.point[0]*100+"%;top:"+u.point[1]*100+'%"></i>':""),(G,U)=>{let H=U.getBoundingClientRect();G.detail?u.point=[(G.clientX-H.x)/H.width,(G.clientY-H.y)/H.height]:u.point||(u.point=[.5,.5]),P()},"markPhoto",'aria-label="Mark photograph"');let R=(G,U)=>{let[H,j]=u.point||[.5,.5];u.point=[He(H+G),He(j+U)],P()};B+='<div class="arrows">'+[["←",-.04,0],["↑",0,-.04],["↓",0,.04],["→",.04,0]].map(([G,U,H])=>S(G,()=>R(U,H),"key")).join("")+"</div>"}M.innerHTML=B}if(L>=0&&i.padAvailable){let R=s.buttons()[L];R&&(R.classList.add("pad"),R.focus({preventScroll:!0}),s.padIndex=L)}};s.puzzleKey=L=>{if(L.key==="Enter"&&document.activeElement?.tagName!=="BUTTON")return y(),!0;if(["pin","melody"].includes(r)){if(L.key==="Backspace")return u.picked.pop(),P(),!0;if(/^\d$/.test(L.key)&&(r==="pin"||+L.key>=1&&+L.key<=Math.max(...a.split("").map(Number))))return D(+L.key),!0}return!1},P()}var Ue=s=>document.getElementById(s),kn=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;"),ho=s=>"<kbd>"+kn(s)+"</kbd>",$r=s=>[Math.floor(s/3600),Math.floor(s%3600/60),Math.floor(s%60)].map(e=>String(e).padStart(2,"0")).join(":"),ci=s=>String(s).padStart(2,"0"),zf={headphones:"M3 17v-5a9 9 0 1 1 18 0v5M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z",globe:"M21.4 12a9.4 9.4 0 1 1-18.8 0 9.4 9.4 0 0 1 18.8 0ZM2.8 12h18.4M12 2.6q-9 9.4 0 18.8 9-9.4 0-18.8Z",full:"M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6",right:"M5 12h14m-5-5 5 5-5 5",back:"M19 12H5l5 5m-5-5 5-5",down:"M4 8l8 8 8-8",x:"M5 5l14 14m0-14L5 19",tape:"M2 5h20v14H2zM6 19l2-4h8l2 4M7 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM7 9h10M7 12h10",torch:"M7 3h10v5l-2 3v10H9V11L7 8zM7 7h10M12 12v3",seal:"m12 2 7 3.5v7L12 16l-7-3.5v-7zM8 14l-1 8 5-3 5 3-1-8M9 9l2 2 4-4",lock:"M5 11h14v10H5zM8 11V7a4 4 0 1 1 8 0v4m-4 4v2",page:"M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8",crane:"m2 4 9 6 9-8-3 10 5 3-9-1-4 7v-9zM9 12l8 0M9 21l4-7",check:"M3 12l6 6L21 5",bag:"M7 7v-1a5 5 0 0 1 10 0v1m-13 0h16l1 14H3zM3.5 12h17M12 11v4",sound:"M3 9h4l5-4v14l-5-4H3zM16 8q4 4 0 8m3-11q7 7 0 14",hint:"M9 18h6m-5 3h4M8 15q0-2-2-4a7 7 0 1 1 12 0q-2 2-2 4",plus:"M12 3v18M3 12h18",minus:"M3 12h18",reset:"M5 8a8 8 0 1 1-1 7M5 3v6h6"},bt=s=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+(zf[s]||zf.page)+'"/></svg>',Iv=s=>s.type==="crane"?"crane":["item","memory"].includes(s.type)?"bag":["note","echo","negative"].includes(s.type)?"page":"tape",Rh=class{constructor(e){this.g=e,this.layer=Ue("overlay"),this.actions=[],this.padIndex=-1,this.mode="",this.layer.onclick=t=>{let i=t.target.closest("[data-a]");!i||i.disabled||(e.sound.init(),i.dataset.quiet||e.sound.play("click",.147,null,1.25),this.actions[Number(i.dataset.a)]?.(t,i))},this.layer.onpointerover=t=>{!t.target.closest||!t.target.closest(".titles button")||this.layer.querySelectorAll(".titles button").forEach(i=>i.classList.toggle("chosen",i===t.target.closest("button")))}}get lang(){return this.g.L}t(e,t){return this.g.tr(e,t)}set(e,t=null,i=!1){this.g.modeChange(e),this.mode=e,this.back=t,this.padIndex=-1,this.actions=[],this.puzzleKey=null,this.layer.innerHTML="",this.layer.scrollTop=0,document.body.toggleAttribute("data-home",i)}html(e){this.layer.innerHTML=e,this.layer.scrollTop=0,this.g.padAvailable&&this.navigate(1)}add(e,t,i="btn",n=""){let r=this.actions.push(t)-1;return'<button class="'+i+'" data-a="'+r+'" '+n+(t?"":" disabled")+">"+e+"</button>"}btn(e,t,i=!1){return this.add(e,t,"btn"+(i?" primary":""))}flat(e,t){return this.add(e,t,"flat")}row(e,t,i,n="",r="right"){return this.add((n?"<i>"+n+"</i>":"")+"<b>"+e+"</b>"+(t?"<small>"+t+"</small>":"")+bt(i?r:"lock"),i,"row")}backBtn(e=this.back){return this.flat(bt("back")+this.t("返回","Back"),e)}head(e,t,i=this.back){return'<header class="head"><div><div class="eyebrow">'+t+"</div><h2>"+e+"</h2></div>"+this.backBtn(i)+"</header>"}panel(e,t,i,n=""){this.html('<section class="panel '+n+'">'+this.head(e,t)+i+"</section>")}buttons(){return[...this.layer.querySelectorAll("button:not(:disabled),input,select")].filter(e=>e.offsetWidth>0)}navigate(e,t=!1){let i=this.buttons();if(!i.length)return;this.mode==="title"&&(i=[...this.layer.querySelectorAll(".titles button")]);let n=i[this.padIndex];if(t&&n&&n.matches("input[type=range],select")){n.tagName==="SELECT"?n.selectedIndex=Math.max(0,Math.min(n.options.length-1,n.selectedIndex+e)):e===1?n.stepUp():n.stepDown();for(let a of["input","change"])n.dispatchEvent(new Event(a,{bubbles:!0}));return}this.padIndex=this.padIndex===-1?e===1?0:i.length-1:(this.padIndex+i.length+e)%i.length,i.forEach((a,o)=>{a.classList.toggle("pad",o===this.padIndex),this.mode==="title"&&a.classList.toggle("chosen",o===this.padIndex)});let r=i[this.padIndex];r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"})}activate(){let e=this.layer.querySelector(".pad,.chosen")||this.buttons()[0];e?.tagName==="SELECT"?this.navigate(1,!0):e?.click()}title(){let e=this.g;e.w&&(e.w.dispose(),e.w=null,e.stage.world=null,e.hunt=null),document.body.removeAttribute("data-clean"),e.s=null,e.endID=null,e.hidden=!1,document.documentElement.lang=this.lang?"en":"zh-Hant",this.set("title");let t=e.lastSave,i=[];t&&i.push([this.t("繼續遊戲","Continue"),()=>e.load(t)]),i.push([this.t("開始新遊戲","New game"),()=>this.newChapter(0)]),(t||["quick",1,2,3].some(a=>e.slot(a)))&&i.push([this.t("讀取存檔","Load game"),()=>this.slots(!1,()=>this.title())]),i.push([this.t("章節選擇","Chapters"),()=>this.chapterList()],[this.t("收藏紀錄","Collection"),()=>this.collection()],[this.t("遊戲設定","Settings"),()=>this.settings(()=>this.title(),!0)]),window.qingchuan?.quit&&i.push([this.t("離開遊戲","Quit game"),()=>window.qingchuan.quit()]);let n=this.add(bt("globe")+(this.lang?"繁體中文":"English"),()=>{e.opts.lang=1-this.lang,e.setOptions(),this.title()},"language"),r=this.add(bt("full"),()=>this.full(),"fullscreen",'title="'+this.t("切換全螢幕","Toggle fullscreen")+'" aria-label="Fullscreen"');this.html('<div class="home"><div class="tools">'+n+r+'</div><div class="side"><div class="lockup"><h1>雨停以前</h1><div class="seal">青川</div><div class="roman">Before the Rain Stops</div></div><nav class="titles" style="'+(i.length>6?"margin-top:4.4vh;gap:.84vh":i.length>5?"margin-top:5.6vh;gap:1.14vh":"")+'">'+i.map(([a,o],l)=>this.add(a,o,l===0?"chosen":"")).join("")+'</nav></div><footer class="foot"><span>'+bt("headphones")+this.t("建議佩戴耳機遊玩","Headphones recommended")+"</span><em>2004 . 06 . 18　 18:12</em></footer></div>"),this.padIndex=0}full(){document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>this.g.message("瀏覽器未允許全螢幕。","Fullscreen is unavailable.")):this.g.message("此裝置不支援全螢幕。","Fullscreen is unavailable.")}newChapter(e){let t=this.g;if(t.lastSave){let i=()=>this.title();this.set("confirm",i,!0),this.panel(this.t("重新開始","Start again"),ro[e].name[this.lang],"<p>"+this.t("新進度會取代自動存檔。手動存檔、成就和收藏會保留。","A fresh start replaces the autosave. Manual saves, achievements and collections stay intact.")+'</p><div class="actions">'+this.btn(this.t("取消","Cancel"),i)+this.btn(this.t("開始章節","Begin chapter"),()=>t.start(e),!0)+"</div>","small")}else t.start(e)}chapterList(){this.set("chapters",()=>this.title(),!0),this.panel(this.t("章節選擇","Chapters"),"CHAPTERS　/　04",'<div class="rows">'+ro.map((e,t)=>this.row(e.name[this.lang],e.time,this.g.stats.chapters.includes(t)?()=>this.newChapter(t):null,ci(t+1))).join("")+"</div><small>"+this.t("完成前一章即可解鎖。從指定章節開始時，本輪的紙鶴需要重新收集。","Clear a chapter to unlock the next. Starting here resets this run’s paper cranes.")+"</small>","small")}loading(e){this.mode!=="loading"&&(this.set("loading"),this.html('<div class="load"><h2>雨停以前</h2><div class="track"><i id="progressBar"></i></div><span class="eyebrow" id="loadText"></span></div>')),Ue("progressBar").style.width=Math.round(e*100)+"%",Ue("loadText").textContent=this.t("正在載入校園","Loading school")+"　"+Math.round(e*100)+"%"}failure(e){this.set("failure",()=>location.reload(),!0),this.panel(this.t("載入中斷","Loading interrupted"),"WEBGL 2","<p>"+this.t("請使用啟用硬體加速的新版 Chrome、Edge 或 Safari，確認網路連線或本機伺服器正常。","Use a current browser with hardware acceleration. Check the connection or local server.")+"</p><small>"+kn(e.message||e)+"</small>"+this.btn(this.t("重新載入","Reload"),()=>location.reload(),!0),"small")}intro(){let e=this.g,t=e.progress,i=t.ci;this.set("brief");let n=()=>{e.s.intro=!1,e.save(),e.play(),e.ink(1.18),e.input.touchUI(),i>0&&e.cue("pa"+(i+1),.714)},r=this.lang?["Move","Look","Interact","Torch","Run","Crouch","Bag","Map","Hint"]:["移動","視角","互動","手電筒","奔跑","蹲下","背包","地圖","提示"];this.html('<section class="intro"><div class="eyebrow">CHAPTER　'+ci(i+1)+"　　 2004.06.18　"+t.ch.time+"</div><h2>"+t.ch.name[this.lang]+"</h2><p>"+t.ch.opening[this.lang]+"</p>"+(i===0?'<div class="tips">'+["WASD",this.t("滑鼠","Mouse"),"E","F","Shift","C","B","M","H"].map((a,o)=>"<small>"+ho(a)+r[o]+"</small>").join("")+"</div>":"")+'<div class="actions">'+this.btn(this.t("進入校園","Enter school")+bt("right"),n,!0)+this.flat(this.t("操作說明","Controls"),()=>this.controls(()=>this.intro()))+"</div></section>")}ready(){let e=this.g;this.set("ready"),e.input.touchUI(),this.panel(e.progress.act.name[this.lang],e.progress.ch.name[this.lang]+"　"+$r(e.s.playTime),"<p>"+e.progress.act.goal[this.lang]+'</p><div class="actions">'+this.btn(this.t("繼續","Resume"),()=>e.play(),!0)+"</div>","small")}recap(){let e=this.g,t=e.s.recap,i=hi[t.step];this.set("brief");let n=()=>{e.s.recap=!1,t.newChapter?(e.s.intro=!0,e.save(),this.intro()):(e.save(),e.play(),e.ink(.48))};this.html('<section class="intro"><div class="eyebrow">'+i.ch.name[this.lang]+"　/　"+ci(i.ai+1)+"</div><h2>"+i.act.name[this.lang]+"</h2><p>"+i.act.end[this.lang]+'</p><div class="tips"><span class="meta">'+this.t("接下來","NEXT")+'</span><div class="info">'+e.progress.act.goal[this.lang]+'</div></div><div class="actions">'+this.btn(this.t(t.newChapter?"下一章":"繼續探索",t.newChapter?"Next chapter":"Continue")+bt("right"),n,!0)+"</div></section>")}pause(){let e=this.g;if(!e.s)return;this.set("paused",()=>e.play());let t=()=>this.pause(),i=[[this.t("繼續遊戲","Resume"),()=>e.play(),"Esc"],[this.t("存檔","Save game"),e.hunt.active||e.hidden?null:()=>this.slots(!0,t),this.t("3 個欄位","3 slots")],[this.t("讀取存檔","Load game"),()=>this.slots(!1,t),""],[this.t("操作說明","Controls"),()=>this.controls(t),""],[this.t("遊戲設定","Settings"),()=>this.settings(t),""],[this.t("回主選單","Main menu"),()=>{!e.hunt.active&&!e.hidden&&e.save(),this.title()},""]];this.panel(this.t("遊戲暫停","Paused"),e.progress.ch.name[this.lang]+"　·　"+$r(e.s.playTime),'<div class="rows">'+i.map(([n,r,a])=>this.row(n,a,r)).join("")+"</div>","small")}slots(e,t){let i=this.g;this.set("slots",t,!i.s);let n=(e?[1,2,3]:["auto","quick",1,2,3]).map(r=>{let a=i.slot(r),o=r==="auto"?this.t("自動","Auto"):r==="quick"?this.t("快速","Quick"):ci(r),l=()=>{if(!e)return i.load(a);let h=()=>{i.save(r,!1),this.slots(e,t),i.message("已存入欄位 "+r+"。","Saved to slot "+r+".")};if(!a)return h();this.set("confirm",()=>this.slots(!0,t)),this.panel(this.t("覆寫存檔？","Overwrite this save?"),o,"<p>"+hi[a.step].act.name[this.lang]+"　"+$r(a.playTime)+'</p><div class="actions">'+this.btn(this.t("取消","Cancel"),this.back)+this.btn(this.t("確定覆寫","Overwrite"),h,!0)+"</div>","small")};return this.row(a?hi[a.step].act.name[this.lang]:this.t("空欄位","Empty"),a?new Date(a.saved).toLocaleString(this.lang?"en-GB":"zh-TW",{month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"})+"　"+$r(a.playTime):"",e||a?l:null,o)}).join("");this.panel(e?this.t("手動存檔","Save game"):this.t("讀取存檔","Load game"),"SAVE DATA",'<div class="rows">'+n+"</div><small>"+this.t("記錄保存在這個瀏覽器或桌面版的本機資料中。","Saved locally in this browser or desktop installation.")+"</small>","small")}settings(e,t=!1){let i=this.g,n=i.opts,r=(d,p)=>this.t(d,p);this.set("settings",e,t);let a=(d,p,f)=>'<label class="option"><span>'+p+"</span>"+f+"</label>",o=(d,p,f,y=f.map((v,m)=>m))=>a(d,p,'<select data-opt="'+d+'">'+f.map((v,m)=>'<option value="'+y[m]+'" '+(n[d]===y[m]?"selected":"")+">"+v+"</option>").join("")+"</select>"),l=(d,p,f,y,v=.01)=>a(d,p,'<input type="range" min="'+f+'" max="'+y+'" step="'+v+'" data-opt="'+d+'" value="'+n[d]+'"><i>'+(v===1?n[d]+"°":Math.round(n[d]*100)+"%")+"</i>"),h=(d,p)=>a(d,p,'<input type="checkbox" class="check" data-opt="'+d+'" '+(n[d]?"checked":"")+">"),c=[o("lang",r("語言","Language"),["繁體中文","English"]),o("quality",r("畫質","Quality"),this.lang?["Low","Medium","High","Ultra"]:["低","中","高","極高"]),o("res",r("解析度上限","Render size"),[r("依螢幕","Display"),"720p","1080p","1440p","2160p · 4K"],[0,720,1080,1440,2160]),l("fov",r("垂直視野","Vertical FOV"),50,98,1),l("bright",r("亮度","Brightness"),.51,1.85),l("shake",r("鏡頭晃動","Camera shake"),0,1),h("blur",r("動態模糊","Motion blur")),h("flash",r("閃光效果","Flashing lights"))],u=[l("music",r("音樂","Music"),0,1),l("amb",r("環境音","Ambience"),0,1),l("fx",r("音效","Effects"),0,1),l("sensitivity",r("視角靈敏度","Look sensitivity"),.24,2.4),h("invert",r("反轉垂直視角","Invert Y")),h("captions",r("聲音字幕","Sound captions")),h("help",r("顯示方向提示","Show objectives")),h("assist",r("解謎輔助","Puzzle assistance"))];this.panel(r("遊戲設定","Settings"),"OPTIONS",'<div class="settings"><div>'+c.join("")+"</div><div>"+u.join("")+'</div></div><div class="actions">'+this.flat(r("恢復預設","Reset"),()=>{Object.assign(n,ad,{lang:n.lang}),i.setOptions(),this.settings(e,t)})+this.btn(r("全螢幕","Fullscreen"),()=>this.full())+this.btn(r("完成","Done"),e,!0)+"</div>"),this.layer.querySelectorAll("[data-opt]").forEach(d=>{d.oninput=()=>{let p=d.dataset.opt;n[p]=d.type==="checkbox"?d.checked:Number(d.value),d.type==="range"&&(d.nextElementSibling.textContent=p==="fov"?d.value+"°":Math.round(n[p]*100)+"%"),i.sound.apply()},d.onchange=()=>{i.setOptions(),i.input.touchUI(),i.hudDirty=!0,d.dataset.opt==="lang"&&this.settings(e,t),d.dataset.opt==="fx"&&i.sound.play("glass",.38)}})}controls(e){this.set("controls",e);let t=[["F8","切換介面顯示","Toggle HUD"],["F5","獨立快速存檔","Quicksave to a separate slot"],["W A S D","方向鍵調整視角，滑鼠環視","Walk · mouse or arrows to look"],["E / Space","互動、開關門、進出鐵櫃","Use, slide doors, hide or leave"],["Shift / C","按住奔跑、切換蹲下","Hold to run · toggle crouch"],["F","手電筒，也可按滑鼠右鍵","Torch or right mouse button"],["B / Tab / J","背包、文件與手記","Bag, records and journal"],["M / H","地圖、分段提示","Map · progressive hints"],["Esc / P","暫停、離開選單","Pause or return"]];this.panel(this.t("操作說明","Controls"),"KEYBOARD　/　GAMEPAD",'<div class="split"><div>'+t.map(([i,n,r])=>'<div class="option">'+ho(i)+"<span>"+this.t(n,r)+"</span></div>").join("")+'</div><div class="info"><p>'+this.t("靠近微光，將準星對準線索。低處物品要蹲下，夜光字跡要熄燈。滑鼠沒有鎖定時，按一下畫面或拖曳環視。","Aim for glints. Crouch for low items. Switch off the torch for luminous writing. Click or drag to look if the mouse is free.")+"</p><br>"+this.t("追逐時先繞過轉角。用前後門甩開它，靠近鐵櫃按 E，等腳步聲遠去。","Break sight around a corner. Use both doorways, hide at a locker with E and wait for quiet.")+"<br><br>"+this.t("控制器　左右搖桿移動與轉向，A 互動，B 蹲下或返回，X 手電筒，Y 背包，RB 奔跑，方向鍵上提示，View 地圖，Start 暫停。","Gamepad · sticks to walk and look, A use, B crouch or back, X torch, Y bag, RB run, D-pad up hints, View map, Start pause.")+"<br><br><small>"+this.t("內含霸凌情節、追逐、突發聲響與閃光。可在設定關閉閃光。","Includes bullying, pursuit, sudden sounds and flashes. Flashes can be disabled.")+"</small></div></div>")}stairs(e){let t=this.g,i=t.progress.ch.levels;this.set("stairs",()=>t.play()),this.panel(this.t("樓梯間","Stairwell"),e?this.t("北梯","NORTH"):this.t("南梯","SOUTH"),'<div class="rows">'+["sky","books","east","care","yard","base"].map(n=>{let r=Ct[n],a=n===t.s.level,o=i.includes(n);return this.row(r.name[this.lang],a?this.t("所在樓層","Here"):o?"":this.t("尚未開放","Locked"),o?()=>a?t.play():t.travel(n,e):null,r.code,a?"check":"right")}).join("")+"</div>","small")}map(e=this.g.s.level,t=()=>this.g.play()){let i=this.g,n=this.lang,r=i.s;this.set("map",t);let a=i.next.flatMap(m=>m.keys||[m.key]),o=ti(i.next[0]?.keys?.[r.trail]||i.next[0]?.key),l=a.map(m=>ti(m).room),h=Ct[e],c=e===r.level,u=Object.entries(Ct).map(([m,g])=>this.add(g.code+(m===o.level?" •":""),i.progress.ch.levels.includes(m)?()=>this.map(m,t):null,m===e?"active":"")).join(""),d=m=>' class="room'+(l.includes(m)?" mission":"")+(c&&i.area===m?" current":"")+'"',p=h.rooms.map((m,g)=>"<div"+d(m)+"><small>"+ci(g+1)+"</small>"+At[m][n]+"</div>").join(""),y=(e==="yard"?["gate","tree","track","court"]:e==="sky"?["tank","bench","mast"]:[]).map(m=>"<div"+d(m)+">"+At[m][n]+"</div>").join(""),v=a.map((m,g)=>'<p class="info">'+(g===0?"◆":"◇")+"　"+(i.next[g]?.type==="survey"?df(i.next[g],n):zs(m,n))+"</p>").join("");this.panel(h.name[n],this.t("校園平面圖","Campus plan")+"  /  "+h.code,'<div class="tabs">'+u+'</div><div class="split"><div class="plan"><div class="axis">'+this.t("北梯 ↑","North ↑")+'</div><section><div class="roomline">'+p+'</div><div class="spine">'+this.t("走　廊","HALL")+'</div><div class="outside">'+y+'</div></section><div class="axis">'+this.t("南梯 ↓","South ↓")+'</div></div><div class="mapnote"><span class="eyebrow">'+this.t("你的位置","You are here")+"</span><p>"+Ct[r.level].code+" · "+At[i.area][n]+'</p><div class="info">'+i.progress.act.goal[n]+'</div><br><span class="eyebrow">'+this.t("調查範圍","Search area")+"</span>"+v+"<br><small>"+this.t("白框為目前位置，紅色為目標區域。走廊兩端都能換樓。校門口的南梯在木桌和警衛室之間。","White marks you. Red marks search areas. Both ends access other floors. The gate’s south stairs are between the desk and the guard room.")+'</small><div class="actions">'+this.btn(this.t("查看提示","Hint"),()=>this.hint(()=>this.map(e,t)))+"</div></div></div>")}hint(e=()=>this.g.play(),t=this.g.next[0]){let i=this.g,n=this.lang;this.set("hint",e);let r=t.keys?.[i.s.trail]||t.key,a=ti(r),o=i.s.hints||0,l=r.endsWith(".g"),h=t.hint?.[n]||this.t(l?"需要蹲下檢查。":"微光會在靠近時出現。",l?"Crouch to inspect.":"Look for a glint as you get closer."),c="<p>"+i.progress.act.goal[n]+'</p><div class="info">'+Ct[a.level].code+" · "+At[a.room][n]+"　／　"+t.name[n]+"</div>";o>0&&(c+="<p>"+(t.type==="survey"?t.text[n]:zs(r,n))+"</p><small>"+h+"</small>"),o>1&&(c+='<div class="hintAnswer">'+(rd(this,t)||this.t("將準星移到微光上，按 E。","Aim at the glint and press E."))+"</div>"),c+='<div class="actions">'+this.flat(bt("page")+this.t("地圖","Map"),()=>this.map(a.level,e))+(o<2?this.btn(this.t(o?"顯示解法":"再給我一點提示",o?"Reveal solution":"Another hint"),()=>{i.s.hints=o+1,this.hint(e,t)},!0):this.btn(this.t("繼續調查","Continue"),e,!0))+"</div>",this.panel(this.t("調查提示","Hints"),i.progress.act.name[n],c,"small")}bag(e=0,t=()=>this.g.play()){let i=this.g,n=i.s,r=this.lang;this.set("bag",t);let o=(this.lang?["Items","Journal","Finds"]:["道具","手記","拾遺"]).map((c,u)=>this.add(c,()=>this.bag(u,t),e===u?"active":"")).join(""),l=n.collected.map(c=>Yr[c]).filter(Boolean).reverse().filter(c=>e===0?c.id:e===1?!c.id&&c.chapter===void 0:c.chapter!==void 0),h=this.shelf(l,()=>this.bag(e,t));this.panel(this.t("書包","Satchel"),i.progress.ch.name[r]+"　/　"+$r(n.playTime),'<div class="tabs">'+o+'</div><div class="info">'+i.progress.act.goal[r]+'</div><div class="scroll shelf">'+h+'</div><div class="actions">'+this.flat(bt("hint")+this.t("提示","Hint"),()=>this.hint(()=>this.bag(e,t)))+this.btn(this.t("校園地圖","Map"),()=>this.map(i.s.level,()=>this.bag(e,t)))+"</div>")}shelf(e,t){let i=this.lang;return e.length?e.map(n=>this.add(bt(Iv(n))+"<div>"+n.name[i]+"<small>"+At[ti(n.key).room][i]+"</small></div>",()=>this.inspect(n,t),"slot")).join(""):"<small>"+this.t("還沒有收進這一頁的物件。","Nothing collected here yet.")+"</small>"}collection(e=0){let t=this.g,i=this.lang,n=t.stats;this.set("collection",()=>this.title(),!0);let r=(i?["Achievements","Endings","Archive","Credits"]:["成就","結局","校園拾遺","製作"]).map((l,h)=>this.add(l,()=>this.collection(h),e===h?"active":"")).join(""),a="";if(e===0&&(a=Object.entries(Kr).map(([l,h])=>{let c=n.badges.includes(l);return'<div class="slot '+(c?"":"sealed")+'">'+bt(c?"seal":"lock")+"<div>"+(c||!["SILENCE","REPEAT","NAME","SEA"].includes(l)?h[i]:"？？？")+"<small>"+this.t(c?"已解鎖":"未解鎖",c?"Unlocked":"Locked")+"</small></div></div>"}).join("")),e===1&&(a=Object.entries(Ln).map(([l,h],c)=>this.row(n.endings.includes(l)?h.title[i]:"？？？","",n.endings.includes(l)?()=>this.ending(l,!0):null,ci(c+1))).join("")),e===2&&(a=this.shelf([...Pi,...Gs].filter(l=>n.archive.includes(l.uid)),()=>this.collection(e))),e===3){let l=[["雨停以前　／　BEFORE THE RAIN STOPS","一款由 Codex 協作製作的原創遊戲。青川高中、事件與人物皆屬虛構。","An original game made with Codex. Qingchuan High, its students and the events in this game are fictional."],["聲音　／　SOUND","原創程序配樂與音效。廣播為自行撰寫台詞，使用 Piper 超文語音進行合成、濾波與混音。中文資料集採用 CC0。","Original synthesized score and effects. Mandarin announcements were written, synthesized, filtered and mixed for the game using Piper Chaowen, trained on a CC0 Chinese dataset."],["HI-FI TTS　／　CC BY 4.0","基礎模型朗讀者為 Cori Samuel（第 92 號）。","Base voice training data from reader 92, Cori Samuel."],["場景　／　ART","Blender 製作模型。材質來自 Poly Haven（CC0），選單、照片及遠景含 OpenAI 生成靜態美術。","Models authored in Blender. Poly Haven materials (CC0). The title, photographs and skyline use stills generated with OpenAI."],["程式與字體　／　TOOLS","Three.js 採 MIT 授權。字體為思源宋體、霞鶩文楷與馬善政毛筆楷書，採 SIL Open Font License 1.1。","Three.js (MIT). Noto Serif TC, LXGW WenKai TC and Ma Shan Zheng (SIL Open Font License 1.1)."]],h="Hi-Fi Multi-Speaker English TTS Dataset · Evelina Bakhturina, Vitaly Lavrukhin, Boris Ginsburg &amp; Yang Zhang (2021).<br>www.openslr.org/109/　·　creativecommons.org/licenses/by/4.0/",c=l.map(([u,d,p],f)=>"<article><h3>"+u+"</h3><p>"+this.t(d,p)+"</p>"+(f===2?'<p lang="en">'+h+"</p>":"")+"</article>").join("");return this.panel(this.t("收藏紀錄","Collection"),this.t("製作與授權","Production credits"),'<div class="tabs">'+r+'</div><div class="scroll credits" tabindex="0">'+c+"</div>")}let o=[[n.badges.length,Object.keys(Kr).length],[n.endings.length,4],[n.archive.filter(l=>["c","e"].includes(l[0])).length,Pi.length+Gs.length]][e];this.panel(this.t("收藏紀錄","Collection"),this.t("遊玩時間","Play time")+"　"+$r(n.time),'<div class="tabs">'+r+'</div><div class="meta">'+o.join(" / ")+"　　 "+this.t("重新挑戰","Retries")+"　"+n.deaths+'</div><div class="scroll '+(e===1?"rows":"shelf")+'">'+a+"</div>")}inspect(e,t=null){let i=this.g,n=this.lang;if(!t&&!["note","item","memory","negative","crane","echo","listen"].includes(e.type))return Ch(this,e);let r=t||(()=>i.play());this.set("inspect",r,!i.s);let a=e.name[n],o=e.text[n]+(t&&e.after?`

`+e.after[n]:""),l=e.image?'<img id="still" class="still" alt="" src="assets/art/'+e.image+'.webp">':i.stage?.lib?.ready?'<div id="turn"><canvas id="object"></canvas><small>↔　'+this.t("拖曳旋轉","Drag to rotate")+"</small></div>":'<div class="stampLarge">青<br>川</div>',h=e.type==="listen"||e.type==="survey",c=h?this.flat(bt("sound")+this.t("重播","Replay"),()=>i.cue(e.sound,.711)):this.backBtn(r),u=t?this.btn(this.t("闔上","Close"),r,!0):this.btn(this.t(e.id?"收進書包":"記入手記",e.id?"Take":"Record")+bt("right"),()=>i.resolve(e),!0);this.html('<section class="evidence"><div class="objectside">'+l+'</div><div><article class="sheet"><div class="docmark">青 川 高 中　 ·　 93 / 06</div><h2>'+a+"</h2><p>"+kn(o)+"</p><footer>"+zs(e.key,n)+'</footer></article><div class="actions">'+c+u+"</div></div></section>"),Ue("object")&&this.inspectModel(e.model),h?i.cue(e.sound,.65):t||i.sound.play("paperfx",.353),Ue("still")&&(Ue("still").onclick=()=>Ue("still").classList.toggle("zoom"))}inspectModel(e){let t=this.g;this.viewer||(this.viewer=new Ir({antialias:!0,alpha:!0}),this.viewer.toneMapping=br,this.viewer.toneMappingExposure=1.08,this.viewer.setSize(670,580,!1));let i=this.viewer,n=i.domElement;n.id="object",Ue("object").replaceWith(n);let r=new zi,a=new xt(36,670/580,.01,16),o=t.stage.lib.prop(e),l=new Xt().setFromObject(o);o.position.sub(l.getCenter(new A));let h=new lt;h.add(o);let c=1.63/l.getSize(new A).length();h.scale.setScalar(c),r.add(h);let u=new tn(16771012,2.63);u.position.set(3,3,3);let d=new tn(10604799,1.85);d.position.set(-1,2,-1),r.add(u,d,new Cs(15002590,4474952,1.13)),a.position.z=2.83,h.rotation.x=["File","Tape","Reel","Key","Book","Mixer","Headphones","Agenda","Stamp","Fish","FishKey","Cells","Pencilcase","Lunchbox"].includes(e)?1.061:.254,h.rotation.y=-.235;let p=!1,f=null;n.onpointerdown=y=>{n.setPointerCapture(y.pointerId),f=[y.clientX,y.clientY],p=!0},n.onpointermove=y=>{f&&(h.rotation.y+=(y.clientX-f[0])*.011,h.rotation.x+=(y.clientY-f[1])*.011,f=[y.clientX,y.clientY])},n.onpointerup=n.onpointercancel=()=>{f=null},this.previewFrame=y=>{p||(h.rotation.y+=.094*y),i.render(r,a)},this.previewFrame(0)}previewFrame(){}releasePreview(){this.previewFrame=()=>{};let e=this.onRelease;this.onRelease=null,e?.()}after(e,t){this.set("after",t),this.html('<section class="intro"><div class="eyebrow">'+zs(e.key,this.lang)+"</div><h2>"+e.name[this.lang]+"</h2><p>"+kn(e.after[this.lang])+'</p><div class="actions">'+this.btn(this.t("繼續","Continue")+bt("right"),t,!0)+"</div></section>")}dead(){let e=this.g;this.set("dead"),this.html('<section class="intro"><div class="eyebrow">SIGNAL LOST　 /　'+e.progress.ch.time+"</div><h2>"+this.t("錄音中斷","Signal lost")+"</h2><p>"+this.t("它追上你了。跑過轉角，關上門。等腳步離遠再離開鐵櫃。","It caught you. Break sight, close the door and wait for its footsteps to fade before leaving a locker.")+'</p><div class="actions">'+this.btn(this.t("從存檔重試","Retry"),()=>e.load(e.lastSave,!1,!0),!0)+this.flat(this.t("主選單","Main menu"),()=>this.title())+"</div></section>")}ending(e,t=!1,i=!0){let n=this.g,r=this.lang,a=Ln[e],o=()=>t?this.collection(1):this.title();if(this.set("ending",o),document.documentElement.style.setProperty("--last","url(assets/art/"+{name:"studio",repeat:"field",sea:"morning",silence:"corridor"}[e]+".webp)"),n.endID=e,i){let l=()=>this.ending(e,t,!1);return this.back=l,Rf(this,e,l)}this.html('<section class="ending"><div class="eyebrow">'+(e==="sea"?this.t("隱藏結局","True ending"):this.t("結局","Ending"))+"　 /　"+ci(Mh.findIndex(l=>l.id===e)+1)+"</div><h2>"+a.title[r]+"</h2><p>"+a.body[r]+'</p><div class="actions">'+this.btn(this.t(t?"返回":"主選單",t?"Back":"Main menu"),o,!0)+this.flat(this.t("重看尾聲","Replay film"),()=>this.ending(e,t))+(t?"":this.flat(this.t("回到選擇前","Return to choice"),()=>n.load(n.lastSave)))+"</div></section>")}fit(){}};var Pv=["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ControlLeft","ControlRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","KeyQ","KeyZ"],Ih=class{constructor(e){this.g=e,this.keys=new Set,this.held=[],this.stick=[0,0],this.axes4=[0,0,0,0],this.runPad=!1,this.drag=null,this.ignoreLoss=!1,window.addEventListener("keydown",n=>this.down(n)),window.addEventListener("keyup",n=>this.keys.delete(n.code)),window.addEventListener("blur",()=>{this.reset(),e.mode==="play"&&!e.capture&&e.ui.pause()}),document.addEventListener("pointerlockchange",()=>{if(document.pointerLockElement===e.canvas){this.wasLocked=!0;return}this.wasLocked&&e.mode==="play"&&!this.ignoreLoss&&!e.capture&&e.ui.pause(),this.wasLocked=!1,this.ignoreLoss=!1}),window.addEventListener("mousemove",n=>{e.mode==="play"&&document.pointerLockElement===e.canvas&&e.rotate(n.movementX*.00204,n.movementY*.00204)}),e.canvas.addEventListener("pointerdown",n=>{if(e.mode==="play"){if(e.sound.init(),n.pointerType!=="touch"&&document.pointerLockElement===e.canvas){n.button===0&&e.interact(),n.button===2&&e.light();return}this.drag={id:n.pointerId,x:n.clientX,y:n.clientY,t:performance.now(),delta:0},n.pointerType!=="touch"&&this.lock();try{e.canvas.setPointerCapture(n.pointerId)}catch{}}}),e.canvas.addEventListener("pointermove",n=>{if(e.mode!=="play"||document.pointerLockElement||this.drag?.id!==n.pointerId)return;let r=n.clientX-this.drag.x,a=n.clientY-this.drag.y;this.drag.x=n.clientX,this.drag.y=n.clientY,this.drag.delta+=Math.abs(r)+Math.abs(a),e.rotate(r*.005,a*.005)}),e.canvas.addEventListener("pointerup",n=>{this.drag?.id===n.pointerId&&(this.drag.delta<6&&performance.now()-this.drag.t<360&&!document.pointerLockElement&&e.interact(),this.drag=null)}),e.canvas.addEventListener("contextmenu",n=>n.preventDefault());let t=document.getElementById("walk");t.onpointerdown=n=>{this.walkID=n.pointerId,t.setPointerCapture(n.pointerId),t.onpointermove(n)},t.onpointermove=n=>{if(this.walkID!==n.pointerId)return;let r=t.getBoundingClientRect(),a=n.clientX-r.left-r.width/2,o=n.clientY-r.top-r.height/2,l=1/Math.max(37,Math.hypot(a,o));this.stick=[a*l,-o*l],t.firstChild.style.transform="translate("+a*l*37+"px,"+o*l*37+"px)"},t.onpointerup=t.onpointercancel=()=>{this.stick=[0,0],t.firstChild.style.transform="",this.walkID=null};let i=document.getElementById("touchActions");i.addEventListener("pointerdown",n=>{let r=n.target.closest("button");r&&(n.preventDefault(),r.setPointerCapture(n.pointerId),r.dataset.key==="ShiftLeft"?this.keys.add("ShiftLeft"):this.use(r.dataset.key))}),i.onpointerup=i.onpointercancel=n=>{n.target.dataset.key==="ShiftLeft"&&this.keys.delete("ShiftLeft")}}touchUI(){let e=this.g;document.getElementById("touchActions").innerHTML=[["Escape","Ⅱ","Ⅱ"],["KeyM","地圖","Map"],["KeyH","提示","Hint"],["KeyB","背包","Bag"],["KeyC","蹲下","Crouch"],["KeyF","燈","Light"],["ShiftLeft","跑","Run"],["KeyE","互動","Use"]].map(([t,i,n])=>'<button data-key="'+t+'">'+e.tr(i,n)+"</button>").join("")}lock(){let e=this.g;if(!(e.mode!=="play"||this.decline||!e.canvas.requestPointerLock||document.pointerLockElement||matchMedia("(pointer:coarse)").matches||e.capture))try{let t=e.canvas.requestPointerLock();t?.catch&&t.catch(()=>{})}catch{}}unlock(){document.pointerLockElement&&(this.ignoreLoss=!0,document.exitPointerLock())}reset(){this.keys.clear(),this.stick=[0,0],this.drag=null,this.runPad=!1}down(e){let t=this.g,i=e.code;if(!(e.metaKey||e.altKey)){if(t.mode==="play"){if(Pv.includes(i)){this.keys.add(i),e.preventDefault();return}if(e.repeat)return;["Tab","Space","KeyE","KeyB","KeyM","KeyH","KeyJ","KeyC","KeyF","KeyP","F5","F8","Escape"].includes(i)&&e.preventDefault(),this.use(i)}else if(!e.repeat){if(i==="Escape"){e.preventDefault(),t.ui.back?.();return}if(t.mode==="puzzle"&&t.ui.puzzleKey?.(e)){e.preventDefault();return}if(["bag","map","hint"].includes(t.mode)&&["Tab","KeyJ","KeyB","KeyM","KeyH"].includes(i)){e.preventDefault(),t.ui.back?.();return}if(i==="Enter"&&(!document.activeElement||document.activeElement===document.body||document.activeElement===t.canvas)){let n=document.querySelector("#overlay .chosen,#overlay button.primary:not(:disabled)");n&&(e.preventDefault(),n.click())}(i==="ArrowUp"||i==="ArrowDown")&&t.mode==="title"&&(e.preventDefault(),t.ui.navigate(i==="ArrowUp"?-1:1))}}}use(e){let t=this.g;if(t.mode==="play")switch(e){case"KeyE":case"Space":t.interact();break;case"KeyF":t.light();break;case"KeyC":t.hidden||(t.crouch=!t.crouch,t.hudDirty=!0);break;case"KeyB":case"Tab":t.ui.bag();break;case"KeyJ":t.ui.bag(1);break;case"KeyM":t.ui.map();break;case"KeyH":t.ui.hint();break;case"KeyP":case"Escape":t.ui.pause();break;case"F8":document.body.toggleAttribute("data-clean");break;case"F5":!t.hunt.active&&!t.hidden&&t.save("quick",!1);break}}axes(){let e=r=>+this.keys.has(r),t=e("KeyD")-e("KeyA")+this.stick[0]+this.axes4[0],i=e("KeyW")-e("KeyS")+this.stick[1]-this.axes4[1],n=this.runPad||e("ShiftLeft")||e("ShiftRight");return{x:t,z:i,run:n,lookX:e("ArrowRight")-e("ArrowLeft")+this.axes4[2],lookY:e("ArrowDown")-e("ArrowUp")+this.axes4[3]}}poll(e){let t;try{t=[...navigator.getGamepads?.()||[]].find(Boolean)}catch{}if(!t){this.g.padAvailable&&(this.g.padAvailable=!1,this.axes4.fill(0),this.runPad=!1,this.held=[]);return}this.pad=t,this.g.padAvailable=!0;let i=l=>Math.abs(l||0)<.168?0:l;this.axes4=[0,1,2,3].map(l=>i(t.axes[l]));let n=t.buttons.map(l=>l.pressed);this.runPad=n[10]||n[5]||n[7];let r=l=>n[l]&&!this.held[l],a=this.g;if(a.mode==="play"){for(let[l,h]of[[0,"KeyE"],[1,"KeyC"],[2,"KeyF"],[3,"KeyB"],[8,"KeyM"],[9,"Escape"],[12,"KeyH"],[4,"KeyJ"]])if(r(l)){this.use(h);break}}else{let l=this.axes4,h=n[12]||l[1]<-.58?-1:n[13]||l[1]>.58?1:0,c=n[14]||l[0]<-.58?-1:n[15]||l[0]>.58?1:0;this.repeat=(this.repeat||0)-e,!h&&!c?this.repeat=0:this.repeat<=0&&(a.ui.navigate(h||c,!!c),this.repeat=.215),r(0)&&a.ui.activate(),(r(1)||r(9))&&a.ui.back?.()}this.held=n}rumble(e){if(!(!this.g.opts.shake||!this.pad?.vibrationActuator))try{this.pad.vibrationActuator.playEffect("dual-rumble",{duration:230,weakMagnitude:e,strongMagnitude:e}).catch(()=>{})}catch{}}};var ad={lang:0,quality:2,fov:68,res:0,bright:1.1,blur:!1,shake:.44,sensitivity:1,music:.72,fx:.81,amb:.79,captions:!0,flash:!0,help:!0,assist:!1,invert:!1},Vf="qingchuan.2.",Wf=new Map;function co(s,e=null){try{return JSON.parse(localStorage.getItem(Vf+s))||e}catch{return Wf.get(s)||e}}function Qr(s,e){Wf.set(s,structuredClone(e));try{return localStorage.setItem(Vf+s,JSON.stringify(e)),!0}catch{return!1}}var Gf=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),Hf=s=>s&&s.version===2&&hi[s.step]&&Ct[s.level]&&Array.isArray(s.collected),Ph=class{constructor(){this.opts=Object.assign({},ad,co("settings",{})),!co("settings")&&matchMedia("(prefers-reduced-motion: reduce)").matches&&Object.assign(this.opts,{shake:0,flash:!1}),!co("settings")&&matchMedia("(pointer:coarse)").matches&&Object.assign(this.opts,{quality:1,res:720}),this.stats=Object.assign({chapters:[0],badges:[],endings:[],deaths:0,archive:[],items:[],visits:[],time:0},co("records",{}));for(let e of this.stats.badges)window.qingchuan?.unlock?.(e);this.mode="title",this.s=null,this.canvas=Ue("world"),this.hud=Ue("hud"),this.sound=new vh(this.opts),this.receiver=new mh(this),this.ui=new Rh(this),this.input=new Ih(this),this.time=0,this.savedAt=0,this.uiAt=0,this.dist=0,this.stamina=1,this.turn=0,this.shock=0,this.yCam=1.62,this.hidden=!1,this.running=!1,this.p={...io("yard")},this.autoplay=!1,this.loading=!1,this.last=performance.now(),this.padAvailable=!1,this.ui.title(),this.testFPS=0,this.draws=0,this.begin=performance.now(),window.addEventListener("resize",()=>{this.stage?.resize(),this.ui.fit()}),window.addEventListener("pagehide",()=>{this.s&&this.mode==="play"&&!this.hunt.active&&!this.hidden&&this.save()}),document.addEventListener("visibilitychange",()=>{document.hidden&&!this.capture?(this.mode==="play"&&this.ui.pause(),this.sound.ctx?.suspend().catch(()=>{})):this.sound.ctx?.resume().catch(()=>{})}),this.loop=e=>{if(!this.capture){let t=He((e-this.last)/1e3,0,.06);this.frame(t)}this.last=e,requestAnimationFrame(this.loop)},requestAnimationFrame(this.loop)}get L(){return this.opts.lang}tr(e,t){return this.L?t:e}get progress(){return hi[this.s?.step||0]}get area(){return rf(this.s.level,this.p.x,this.p.z)}get next(){return this.progress.wave.filter(e=>!this.s.collected.includes(e.uid))}get lastSave(){return this.slot("auto")}slot(e){let t=co("slot"+e);return Hf(t)?t:null}setOptions(){Qr("settings",this.opts),this.sound.apply(),this.stage?.applyQuality(),document.documentElement.lang=this.L?"en":"zh-Hant"}achieve(e){if(this.stats.badges.includes(e)||!Kr[e])return;this.stats.badges.push(e),Qr("records",this.stats),window.qingchuan?.unlock?.(e);let t=Ue("badge");t.innerHTML="<small>"+bt("seal")+"　"+this.tr("成就解鎖","ACHIEVEMENT")+"</small><b>"+Kr[e][this.L]+"</b>",t.classList.add("visible"),clearTimeout(this.badgeTimer),this.badgeTimer=setTimeout(()=>t.classList.remove("visible"),3800)}save(e="auto",t=!0){if(!this.s||!this.w||this.loading)return;this.s.position={...this.p},this.s.saved=Date.now(),this.savedAt=this.time,this.s.checkpoint++;let i=Qr("slot"+e,this.hidden?{...this.s,torch:this.oldTorch}:this.s);Qr("records",this.stats),i?t||this.message("已寫入存檔。","Game saved."):this.message("瀏覽器儲存空間無法使用，這次存檔只會保留在本頁。","Browser storage unavailable. This save lasts until the page closes.",6),this.saveSignal=this.time+1.55}async load(e,t=!1,i=!1){if(!(this.loading||!Hf(e))){this.sound.init(),this.loading=!0,this.ui.loading(0),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{this.stage||(this.stage=new Dr(this.canvas,this.opts)),await Promise.all([this.stage.lib.load(n=>this.ui.loading(n*.89)),document.fonts.load("400 16px Ming"),document.fonts.load("400 16px Kai")]),this.ui.loading(.92),this.s=structuredClone(e),this.grace=i,t&&(this.s.intro=!0),this.teleport(this.s.level,this.s.position||io(this.s.level)),this.ui.loading(1),this.stage.draw(this.time,0,{torch:this.s.torch}),this.loading=!1,this.save(),this.s.intro?this.ui.intro():this.s.recap?this.ui.recap():this.ui.ready()}catch(n){this.loading=!1,console.error(n),this.ui.failure(n)}}}start(e=0){return this.load(wf(e),!0)}teleport(e,t){if(this.w?.dispose(),this.screenBefore=null,this.peek=null,this.hidden=!1,this.crouch=!1,this.stamina=1,this.turn=0,this.tired=!1,this.bob=0,this.shock=0,this.s.level=e,this.p={...t},this.yCam=1.62,this.w=new Ur(this.stage,e,this.s),this.stage.setup(this.w),this.hunt=new gh(this.w,this),this.w.blocked(this.p.x,this.p.z,.196)){let i=this.hunt.pathfinder.near(this.p);this.p=i>=0?{...this.p,...this.hunt.pathfinder.point(i)}:io(e)}this.markers(),this.look(0),this.previousRoom="",this.helpUntil=this.time+15,this.nextFoot=0,this.uiAt=0,this.target=null,this.hudDirty=!0,this.lastSound=0}travel(e,t){if(this.hunt.active){this.message("先甩開它。","Lose it first.");return}this.sound.play("gate",.53),this.ui.loading(.6),this.loading=!0,setTimeout(()=>{try{this.teleport(e,io(e,t)),this.loading=!1,this.save(),this.play(),this.ink(.71),this.message(Ct[e].name[0],Ct[e].name[1])}catch(i){this.loading=!1,this.ui.failure(i)}},220)}ink(e=.44){this.capture||Ue("ink").animate([{opacity:1},{opacity:0}],{duration:e*1e3,easing:"ease-out"})}play(e=!0){if(this.w&&(this.ui.set("play"),this.ui.releasePreview(),this.ui.padIndex=-1,e&&this.input.lock(),this.input.reset(),this.last=performance.now(),this.hudDirty=!0,this.uiAt=0,!this.s.collected.length&&this.s.step===0&&!this.initial&&(this.initial=!0,this.achieve("RETURN"),this.cue("bell",.46,{x:-1.42,z:-4.4,y:2.57})),this.s.encounter&&!this.hunt.active)){let t=this.s.encounter;this.s.encounter=null,this.grace?this.message("從最後的記錄繼續。","Restored the last checkpoint."):this.hunt.trigger(t),this.grace=!1}}modeChange(e){this.mode=e,document.body.dataset.mode=e,this.hud.hidden=e!=="play",e!=="play"&&(this.input?.unlock(),this.input?.reset(),this.ui.releasePreview(),Ue("toast").classList.remove("visible"))}message(e,t,i=3.1){let n=Ue("toast");n.textContent=this.tr(e,t),n.classList.add("visible"),this.msgEnd=this.time+i}cue(e,t=.5,i=null,n=1,r=!1){if(this.sound.play(e,t,i,n,r),Qu[e]&&this.opts.captions){let a=Ue("caption");a.textContent="〔 "+Qu[e][this.L]+" 〕",a.classList.add("visible"),this.captionEnd=this.time+(e.startsWith("pa")?5.8:2.73)}}impact(e){this.shock=e,this.input.rumble(e),this.opts.flash&&Ue("ink").animate([{opacity:.79},{opacity:0}],{duration:163})}markers(){let e=this.w;for(let i of e.hot)i.ob&&(e.scene.remove(i.ob,i.spark),i.spark.material.dispose());e.hot=e.hot.filter(i=>!i.ob&&i.type!=="survey"),this.receiver.set(this.next[0]);let t=Sf(this.s);for(let i of t)if(i.type!=="survey")for(let[n,r]of(i.keys||[i.key]).entries()){let a=ti(r);if(a.level!==this.s.level)continue;let o=["echo","crane"].includes(i.type),{x:l,y:h,z:c,yaw:u,slot:d}=a,p=i.model||"File",f="def".includes(d),y=e.lib.prop(f?"File":p);if(y.position.set(l,h+.004,c),y.rotation.y=u,f)y.position.x+=Math.sin(u)*.138,y.position.z+=Math.cos(u)*.138,y.rotation.x=de/2,y.rotation.order="YXZ",y.scale.setScalar(1.32);else{let x={FishKey:1.54,Cells:1.77,Pencilcase:1.28,Alarm:1.19,Camera:1.23,Headphones:1.13,Fish:1.56,Stamp:1.42,Key:1.28,Tape:1.56,Crane:1.09,Cassetter:.87,Computer:.76,File:1.22,Mixer:.88}[p]||1;y.scale.setScalar(x),["Book","File","Tape","Crane"].includes(p)&&(y.rotation.y+=.113)}e.scene.add(y);let v={Alarm:.178,FishKey:.04,Cells:.081,Pencilcase:.087,Agenda:.09,Headphones:.105,Fish:.07,Lunchbox:.118,Camera:.185,Stamp:.159,Pouch:.255,Key:.081,Tape:.09,Crane:.21,Cassetter:.433,Computer:.425,Mixer:.238,File:.113,Book:.113,Phone:.2,Reel:.113}[p]||.376,m=y.position.clone();f||(m.y+=v*.73);let g=new ys(new Wn({map:e.lib.halo,transparent:!0,depthWrite:!1,opacity:.9,color:o?11400686:16767630,blending:Gi}));g.position.copy(m),g.position.y+=f?.034:.16,f&&(g.position.x+=Math.sin(u)*.065,g.position.z+=Math.cos(u)*.065),g.scale.setScalar(o?.182:.391),e.scene.add(g),e.hotSpot("clue",i.name,m.x,m.y,m.z,{n:i,key:r,ob:y,spark:g,extra:o,seq:n,radius:d==="g"?2.37:2.71})}this.hudDirty=!0}slide(e,t=!1){if(!t&&e.open&&Math.abs(this.p.x-e.x)<.39&&Math.abs(this.p.z-e.z)<1.04){this.message("往旁邊退一步再關門。","Step clear of the doorway first.");return}e.open=!e.open,this.s.doors[e.id]=e.open,this.sound.play("slide",.47,{x:e.x,z:e.z,y:1},t?.78:.95+Math.random()*.13),!t&&!e.open&&this.achieve("CLOSE")}toggleHide(e){if(this.hidden)this.peek=null,this.hidden=!1,this.s.torch=this.oldTorch,this.ink(.25),this.sound.play("slide",.45,null,.91);else{if(!e||e.type!=="hide")return;this.peek=e.p.clone(),this.oldTorch=this.s.torch,this.s.torch=!1,this.hidden=!0,this.hunt.hideTime=0,this.sound.play("slide",.7,null,.77),this.hideYaw=e.yaw+de,this.p.yaw=this.hideYaw,this.p.pitch=-.027,this.ink(.29)}this.hud.classList.toggle("hiding",this.hidden),this.hudDirty=!0}light(){this.hidden||(this.s.torch=!this.s.torch,this.sound.play("click",.52),this.hudDirty=!0,this.uiAt=0)}interact(){if(this.mode!=="play")return;if(this.hidden)return this.toggleHide();let e=this.focus();if(!e)return this.message("靠近物件，將畫面中央對準微光。","Move closer and aim the reticle at a glint.",2.4);if(e.type==="door")return this.slide(e.door);if(e.type==="hide")return this.toggleHide(e);if(this.hunt.active)return this.message("它還在附近，先躲好。","It is close. Hide first.");if(e.type==="stairs")return this.ui.stairs(e.north);if(e.type==="survey")return this.receiver.begin();if(e.type==="clue"){if(e.key.endsWith(".g")&&!this.crouch)return this.message("太低了。按 C 蹲下檢查。","Too low. Crouch with C.");if(e.n.type==="negative"&&this.s.torch)return this.message(...e.n.hint);if(e.n.type==="trail"){if(e.seq!==this.s.trail)this.s.trail=Math.max(0,this.s.trail-1),this.sound.play("error",.48),this.message("順序不對。剩下 "+(e.n.keys.length-this.s.trail)+" 站。","Wrong order. "+(e.n.keys.length-this.s.trail)+" left.");else{if(this.s.trail++,this.sound.tone(this.s.trail),this.s.trail===e.n.keys.length)return this.resolve(e.n);this.message("已錄下第 "+this.s.trail+" 站。","Recorded stop "+this.s.trail+".")}this.hudDirty=!0,this.save();return}this.ui.inspect(e.n)}}focus(){if(this.hidden)return null;if(this.receiver.measure()?.aligned)return this.receiver.source;let e=this.stage.camera,t=e.position,i=e.getWorldDirection(ut()),n=null,r=100;for(let a of this.w.hot){if(a.type==="survey")continue;let o=a.p,l=o.clone().sub(t),h=l.length(),c=Gf(o,t);if(h>(a.radius||2.35))continue;let u=i.dot(l.normalize()),d=a.type==="stairs"?.52:a.type==="door"?.77:a.type==="hide"?.75:.819;if(u<d&&!(a.type==="clue"&&c<1.34&&u>.544)||a.type==="clue"&&this.w.blocks.some(f=>f.tag==="solid"&&Fr(f,t.x,t.z,o.x,o.z,.001)||f.tag==="door"&&Fr(f,t.x,t.z,o.x,o.z,.001))||a.type==="hide"&&!this.w.pathClear(t,o,0,!0))continue;let p=(1-u)*3+.204*h+(a.type==="clue"?-.38:a.type==="door"?.193:0);p<r&&(r=p,n=a)}return n}resolve(e){if(this.s.collected.includes(e.uid))return;let t=Tf(this.s,e);if(this.stats.archive.includes(e.uid)||this.stats.archive.push(e.uid),(e.type==="listen"||e.type==="survey")&&this.achieve("HEAR"),e.type==="crane"&&Pi.every(n=>this.s.collected.includes(n.uid))&&this.achieve("CRANES"),Gs.filter(n=>this.stats.archive.includes(n.uid)).length>=12&&this.achieve("ARCHIVE"),e.type==="item"||e.type==="memory"?this.sound.play("found",.43):this.sound.play(e.type==="note"||e.type==="echo"?"paperfx":"found",.32),this.helpUntil=this.time+9.7,t?.changed&&(this.s.recap={step:t.old.index,newChapter:t.newChapter},this.s.encounter=t.old.act.fx,t.newChapter)){let n=t.next.ci;this.stats.chapters.includes(n)||this.stats.chapters.push(n),this.achieve("CH"+n)}this.markers(),this.save();let i=()=>{if(this.s.recap)return this.ui.recap();this.play(),e.type==="crane"?this.message("紙鶴　"+Pi.filter(n=>this.s.collected.includes(n.uid)).length+" / 4","Paper cranes  "+Pi.filter(n=>this.s.collected.includes(n.uid)).length+" / 4"):e.type==="echo"&&this.message("已存入校園拾遺。","Added to field notes.")};if(e.after)return this.ui.after(e,i);i()}finish(e){this.save(),this.endID=e,this.stats.endings.includes(e)||this.stats.endings.push(e),this.achieve("CH4"),this.achieve(e.toUpperCase()),Qr("records",this.stats),this.ui.ending(e),this.ink(2.31)}die(){this.stats.deaths++,Qr("records",this.stats),this.hunt.appear(!0,!0),this.stage.draw(this.time,0,{torch:!0,panic:1,scare:!0}),this.modeChange("caught"),setTimeout(()=>{this.mode==="caught"&&this.ui.dead()},540)}move(e){let t=this.p,i=this.input,n=this.s,{x:r,z:a,run:o,lookX:l,lookY:h}=i.axes();(l||h)&&this.rotate(l*e*1.891,h*e*1.631);let c=Math.min(1,Math.hypot(r,a));this.moving=c>.075&&!this.hidden,this.stamina>.29&&(this.tired=!1),this.running=this.moving&&o&&!this.crouch&&!this.tired&&this.stamina>0,this.stamina=He(this.stamina+e*(this.running?-.147:.123)),this.stamina||(this.tired=!0);let u=(this.crouch?1.49:this.running?4.73:2.635)*e*c;if(this.moving){let d=Math.atan2(r,a)-t.yaw,p=u*Math.sin(d),f=-u*Math.cos(d),y=Math.ceil(u/.073),v=0;for(let m=0;m<y;m++){let g=t.x+p/y,x=t.z+f/y;this.w.blocked(g,t.z,.201)||(v+=Math.abs(t.x-g),t.x=g),this.w.blocked(t.x,x,.201)||(v+=Math.abs(t.z-x),t.z=x)}if(v>.001&&(this.dist+=u,this.nextFoot-=u,this.nextFoot<=0)){this.nextFoot=this.running?1.535:this.crouch?1.09:1.296;let m=t.x>1.73,g=Math.floor(Math.random()*3)+(m?3:0);this.sound.play("step"+g,this.crouch?.115:this.running?.451:.294,null,.884+.218*Math.random())}}this.bob=ln(this.bob,this.moving?this.running?.054:.031:0,e*.171),this.yCam=ln(this.yCam,this.crouch?.973:1.619,e*3.68),this.shock=ln(this.shock,0,e),this.turn=ln(this.turn,0,e*.53),this.look(e)}rotate(e,t){this.turn=Math.max(this.turn,Math.abs(e)+Math.abs(t));let i=this.p;i.yaw-=e*this.opts.sensitivity,this.hidden&&(i.yaw=He(i.yaw,this.hideYaw-.65,this.hideYaw+.65)),i.pitch=He(i.pitch-t*this.opts.sensitivity*(this.opts.invert?-1:1),this.hidden?-.32:-1.44,this.hidden?.27:1.43)}look(e){let t=this.stage.camera,i=this.p,n=this.opts.shake,r=this.shock*n*.16,a=this.yCam+this.w.height(i.z)+n*(this.bob*Math.sin(this.dist*4.81)+.006*Math.sin(this.time*2.13));this.hidden&&this.peek?t.position.set(this.peek.x,1.436+.006*n*Math.sin(this.time*3.5),this.peek.z):t.position.set(i.x,a,i.z),t.rotation.set(i.pitch+r*Math.cos(this.time*49),i.yaw+r*Math.sin(this.time*33),n*.34*this.bob*Math.sin(this.dist*2.39)+r*.26,"YXZ"),e||this.hud.classList.toggle("hiding",this.hidden)}refreshHUD(){let e=this.s,t=this.progress,i=this.L;this.hudDirty=!1;let n=this.area,r=At[n][i],a=this.next[0],o=["trail","survey"].includes(a?.type)?a.text[i]:t.act.goal[i],l=a?.name[i]||"",h=a?ti(a.keys?.[e.trail]||a.key):null,c=h?Ct[h.level].code+"　"+At[h.room][i]+" · "+l:"";Ue("status").innerHTML='<div class="tag">0'+(t.ci+1)+"　／　"+t.ch.name[i]+"</div><b>"+t.act.name[i]+"</b><small>"+kn(this.opts.help?c:o)+"</small>",Ue("helpbar").innerHTML=[["E",this.tr("互動","Use")],["F",this.tr("手電筒","Light")],["B",this.tr("背包","Bag")],["M",this.tr("地圖","Map")],["H",this.tr("提示","Hint")],["Esc",this.tr("暫停","Pause")]].map(([u,d])=>"<span>"+ho(u)+d+"</span>").join(""),Ue("chips").innerHTML=(e.torch?bt("torch"):"")+(this.crouch?bt("down"):"")+"<i>"+Ct[e.level].code+"</i>"+r,this.hud.classList.toggle("hiding",!!this.hidden),e.visited.includes(n)||e.visited.push(n),this.stats.visits.includes(n)||this.stats.visits.push(n)}showHUD(){let e=this.focus(),t=this.L;this.target=e;let i=this.area;(this.hudDirty||i!==this.previousRoom)&&(this.refreshHUD(),this.previousRoom=i),Ue("status").classList.toggle("faint",this.time>this.helpUntil&&!this.opts.help||this.hidden||this.hunt.active),Ue("helpbar").style.opacity=this.time>this.helpUntil?.45:.92;let n="";this.hidden?n=this.tr("離開鐵櫃","Leave locker"):e&&(n=e.name[t],e.type==="door"&&(n=this.tr(e.door.open?"關門":"開門",e.door.open?"Close":"Open")+"　"+n),e.type==="hide"&&(n=this.tr("躲進鐵櫃","Hide in locker")),e.type==="survey"&&(n=this.receiver.recording?"":this.tr("開始錄音","Record")),e.type==="stairs"&&(n=this.tr("樓層指引","Change floor")),e.n?.type==="trail"&&(n+="   "+this.s.trail+"/"+e.n.keys.length),e.key?.endsWith(".g")&&!this.crouch&&(n=this.tr("蹲下檢查","Crouch to inspect"))),n!==this.lastPrompt&&(this.lastPrompt=n,Ue("prompt").innerHTML=n?ho(e?.key?.endsWith(".g")&&!this.crouch?"C":this.padAvailable?"A":"E")+kn(n):"",Ue("reticle").classList.toggle("active",!!n)),Ue("breath").style.opacity=this.stamina<.99?.84:0,Ue("breath").firstElementChild.style.width=this.stamina*100+"%";for(let r of this.w.hot){if(!r.spark)continue;let a=r.p.distanceTo(this.stage.camera.position);r.spark.visible=a<(r.extra?4.7:12),r.spark.material.opacity=(r===e?.995:.64+.31*Math.sin(this.time*3.43+r.p.z))*(r.seq<this.s.trail?.05:1),r.spark.scale.setScalar(He(a*.082,.195,.53)*(r.extra?.635:1))}}frame(e){this.time+=e,this.msgEnd&&this.time>this.msgEnd&&(Ue("toast").classList.remove("visible"),this.msgEnd=0),this.captionEnd&&this.time>this.captionEnd&&(Ue("caption").classList.remove("visible"),this.captionEnd=0),this.input.poll(e);let t=this.s;if(t&&!document.hidden&&["play","inspect","puzzle","bag","map","hint","brief","after","stairs"].includes(this.mode)&&(t.playTime+=e,this.stats.time+=e),this.mode==="play"&&t){if(this.move(e),this.w.step(e,this.p,this.time),this.hunt.update(e),this.mode!=="play"||(this.receiver.update(e),this.mode!=="play"))return;this.time>=this.uiAt&&(this.uiAt=this.time+.048,this.showHUD());let i=this.hunt;this.stage.draw(this.time,e,{torch:t.torch,bolt:i.bolt,rain:i.weather,rainClock:i.phenomena.rainClock,power:i.power,scare:i.sting,panic:i.panic,turn:this.turn,enemyDistance:i.active?Gf(this.p,i.pos):0}),this.time-this.savedAt>24&&!i.active&&!this.hidden&&this.save(),this.draws++}else this.ui.previewFrame(e);(!this.lastSound||this.time>this.lastSound+.084)&&(this.lastSound=this.time,this.sound.update(this.stage?.camera,this.mode,this.progress.ci,t?.level,this.hunt?.weather??.62,this.hunt?.panic??0,1-this.stamina,this.endID))}};new Ph;
