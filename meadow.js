"use strict";(()=>{var Pu=0,Pl=1,Iu=2;var yr=1,Du=2,Ns=3,li=0,dn=1,Ut=2,Jn=0,Ji=1,is=2,Il=3,Dl=4,Fi=5;var Ai=100,Lu=101,Fu=102,Nu=103,Uu=104,Bu=200,Ni=201,Ou=202,zu=203,pa=204,Xn=205,Vu=206,ku=207,Hu=208,Gu=209,Wu=210,Xu=211,qu=212,Yu=213,Zu=214,ma=0,ga=1,va=2,$i=3,xa=4,_a=5,ya=6,Ma=7,Ll=0,Ju=1,$u=2,Un=0,Fl=1,Nl=2,Ul=3,Bl=4,Ol=5,zl=6,Vl=7;var kl=300,Ui=301,ss=302,Xa=303,qa=304,Mr=306,Ki=1e3,hn=1001,Sa=1002,jt=1003,Ku=1004;var Sr=1005;var tt=1006,Ya=1007;var bn=1008;var fn=1009,Hl=1010,Gl=1011,Us=1012,Za=1013,wn=1014,Bn=1015,tn=1016,Ja=1017,$a=1018,Bs=1020,Wl=35902,Xl=35899,ql=1021,Yl=1022,pn=1023,qn=1026,Bi=1027,br=1028,Ka=1029,Oi=1030,ja=1031;var Qa=1033,wr=33776,Tr=33777,Er=33778,Ar=33779,eo=35840,to=35841,no=35842,io=35843,so=36196,ro=37492,ao=37496,oo=37488,lo=37489,Rr=37490,co=37491,uo=37808,ho=37809,fo=37810,po=37811,mo=37812,go=37813,vo=37814,xo=37815,_o=37816,yo=37817,Mo=37818,So=37819,bo=37820,wo=37821,To=36492,Eo=36494,Ao=36495,Ro=36283,Co=36284,Cr=36285,Po=36286;var nr=2300,ba=2301,fa=2302,Ml=2303,Sl=2400,bl=2401,wl=2402;var ju=3200;var Zl=0,Qu=1,Tn="",an="srgb",ji="srgb-linear",ir="linear",xt="srgb";var Zi=7680;var Tl=519,eh=512,th=513,nh=514,Io=515,ih=516,sh=517,Do=518,rh=519,El=35044,Os=35048;var Jl="300 es",Fn=2e3,sr=2001;function Ud(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bd(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function rr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ah(){let n=rr("canvas");return n.style.display="block",n}var cu={},Es=null;function $l(...n){let e="THREE."+n.shift();Es?Es("log",e,...n):console.log(e,...n)}function oh(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=oh(n);let e="THREE."+n.shift();if(Es)Es("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Be(...n){n=oh(n);let e="THREE."+n.shift();if(Es)Es("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wa(...n){let e=n.join(" ");e in cu||(cu[e]=!0,Ne(...n))}function lh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var ch={[ma]:ga,[va]:ya,[xa]:Ma,[$i]:_a,[ga]:ma,[ya]:va,[Ma]:xa,[_a]:$i},Yn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,er=Math.PI/180,As=180/Math.PI;function zs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function it(n,e,t){return Math.max(e,Math.min(t,n))}function Kl(n,e){return(n%e+e)%e}function Od(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function zd(n,e,t){return n!==e?(t-n)/(e-n):0}function tr(n,e,t){return(1-t)*n+t*e}function Vd(n,e,t,i){return tr(n,e,1-Math.exp(-t*i))}function kd(n,e=1){return e-Math.abs(Kl(n,e*2)-e)}function Hd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Gd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xd(n,e){return n+Math.random()*(e-n)}function qd(n){return n*(.5-Math.random())}function Yd(n){n!==void 0&&(uu=n);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zd(n){return n*er}function Jd(n){return n*As}function $d(n){return(n&n-1)===0&&n!==0}function Kd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function jd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),u=a((e+i)/2),d=r((e-i)/2),h=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*u,o*c);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ws(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt={DEG2RAD:er,RAD2DEG:As,generateUUID:zs,clamp:it,euclideanModulo:Kl,mapLinear:Od,inverseLerp:zd,lerp:tr,damp:Vd,pingpong:kd,smoothstep:Hd,smootherstep:Gd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:$d,ceilPowerOfTwo:Kd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:Qd,normalize:un,denormalize:ws},nc=class nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nc.prototype.isVector2=!0;var ke=nc,Zn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==h||c!==f||u!==g){let m=l*h+c*f+u*g+d*_;m<0&&(h=-h,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o}else{l=l*p+h*o,c=c*p+f*o,u=u*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=M,c*=M,u*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+l*f-c*h,e[t+1]=l*g+u*h+c*d-o*f,e[t+2]=c*g+u*f+o*h-l*d,e[t+3]=u*g-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),h=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return el.copy(this).projectOnVector(e),this.sub(el)}reflect(e){return this.sub(el.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(it(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var C=ic,el=new C,hu=new Zn,sc=class sc{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],g=i[8],_=s[0],m=s[3],p=s[6],M=s[1],T=s[4],E=s[7],I=s[2],A=s[5],D=s[8];return r[0]=a*_+o*M+l*I,r[3]=a*m+o*T+l*A,r[6]=a*p+o*E+l*D,r[1]=c*_+u*M+d*I,r[4]=c*m+u*T+d*A,r[7]=c*p+u*E+d*D,r[2]=h*_+f*M+g*I,r[5]=h*m+f*T+g*A,r[8]=h*p+f*E+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,g=t*d+i*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(tl.makeScale(e,t)),this}rotate(e){return this.premultiply(tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;var We=sc,tl=new We,du=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ef(){let n={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=oi(s.r),s.g=oi(s.g),s.b=oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Tn?ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return wa("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return wa("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ji]:{primaries:e,whitePoint:i,transfer:ir,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),n}var st=ef();function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ds,Ta=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ds===void 0&&(ds=rr("canvas")),ds.width=e.width,ds.height=e.height;let s=ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ds}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(oi(t[i]/255)*255):t[i]=oi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tf=0,Rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=zs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(nl(s[a].image)):r.push(nl(s[a]))}else r=nl(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ta.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var nf=0,il=new C,Yt=class n extends Yn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hn,s=hn,r=tt,a=bn,o=pn,l=fn,c=n.DEFAULT_ANISOTROPY,u=Tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=zs(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(il).x}get height(){return this.source.getSize(il).y}get depth(){return this.source.getSize(il).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ki:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case Sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ki:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case Sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=kl;Yt.DEFAULT_ANISOTROPY=1;var rc=class rc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,E=(f+1)/2,I=(p+1)/2,A=(u+h)/4,D=(d+_)/4,x=(g+m)/4;return T>E&&T>I?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=A/i,r=D/i):E>I?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=A/s,r=x/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=D/r,s=x/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(it(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;var rt=rc,Ea=class extends Yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s={width:e,height:t,depth:i.depth},r=new Yt(s),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends Ea{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ar=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends Yt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wa=class Wa{constructor(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m)}set(e,t,i,s,r,a,o,l,c,u,d,h,f,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wa().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,i=e.elements,s=1/fs.setFromMatrixColumn(e,0).length(),r=1/fs.setFromMatrixColumn(e,1).length(),a=1/fs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h+_*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,g=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,_=o*d;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+g,t[10]=h-_*d}else if(e.order==="XZY"){let h=a*l,f=a*c,g=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,i){let s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),yi.crossVectors(i,yn),yi.lengthSq()===0&&(Math.abs(i.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),yi.crossVectors(i,yn)),yi.normalize(),Yr.crossVectors(yn,yi),s[0]=yi.x,s[4]=Yr.x,s[8]=yn.x,s[1]=yi.y,s[5]=Yr.y,s[9]=yn.y,s[2]=yi.z,s[6]=Yr.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],T=i[7],E=i[11],I=i[15],A=s[0],D=s[4],x=s[8],b=s[12],P=s[1],S=s[5],R=s[9],z=s[13],U=s[2],L=s[6],H=s[10],G=s[14],ie=s[3],oe=s[7],ue=s[11],Z=s[15];return r[0]=a*A+o*P+l*U+c*ie,r[4]=a*D+o*S+l*L+c*oe,r[8]=a*x+o*R+l*H+c*ue,r[12]=a*b+o*z+l*G+c*Z,r[1]=u*A+d*P+h*U+f*ie,r[5]=u*D+d*S+h*L+f*oe,r[9]=u*x+d*R+h*H+f*ue,r[13]=u*b+d*z+h*G+f*Z,r[2]=g*A+_*P+m*U+p*ie,r[6]=g*D+_*S+m*L+p*oe,r[10]=g*x+_*R+m*H+p*ue,r[14]=g*b+_*z+m*G+p*Z,r[3]=M*A+T*P+E*U+I*ie,r[7]=M*D+T*S+E*L+I*oe,r[11]=M*x+T*R+E*H+I*ue,r[15]=M*b+T*z+E*G+I*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],_=e[7],m=e[11],p=e[15],M=l*f-c*h,T=o*f-c*d,E=o*h-l*d,I=a*f-c*u,A=a*h-l*u,D=a*d-o*u;return t*(_*M-m*T+p*E)-i*(g*M-m*I+p*A)+s*(g*T-_*I+p*D)-r*(g*E-_*A+m*D)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],_=e[13],m=e[14],p=e[15],M=t*o-i*a,T=t*l-s*a,E=t*c-r*a,I=i*l-s*o,A=i*c-r*o,D=s*c-r*l,x=u*_-d*g,b=u*m-h*g,P=u*p-f*g,S=d*m-h*_,R=d*p-f*_,z=h*p-f*m,U=M*z-T*R+E*S+I*P-A*b+D*x;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/U;return e[0]=(o*z-l*R+c*S)*L,e[1]=(s*R-i*z-r*S)*L,e[2]=(_*D-m*A+p*I)*L,e[3]=(h*A-d*D-f*I)*L,e[4]=(l*P-a*z-c*b)*L,e[5]=(t*z-s*P+r*b)*L,e[6]=(m*E-g*D-p*T)*L,e[7]=(u*D-h*E+f*T)*L,e[8]=(a*R-o*P+c*x)*L,e[9]=(i*P-t*R-r*x)*L,e[10]=(g*A-_*E+p*M)*L,e[11]=(d*E-u*A-f*M)*L,e[12]=(o*b-a*S-l*x)*L,e[13]=(t*S-i*b+s*x)*L,e[14]=(_*T-g*I-m*M)*L,e[15]=(u*I-d*T+h*M)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,g=r*d,_=a*u,m=a*d,p=o*d,M=l*c,T=l*u,E=l*d,I=i.x,A=i.y,D=i.z;return s[0]=(1-(_+p))*I,s[1]=(f+E)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(f-E)*A,s[5]=(1-(h+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+T)*D,s[9]=(m-M)*D,s[10]=(1-(h+_))*D,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinant();if(r===0)return i.set(1,1,1),t.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,u=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=u,In.elements[5]*=u,In.elements[6]*=u,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),h=(t+e)/(t-e),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===sr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fn,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),h=-(t+e)/(t-e),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Fn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===sr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Wa.prototype.isMatrix4=!0;var _t=Wa,fs=new C,In=new _t,sf=new C(0,0,0),rf=new C(1,1,1),yi=new C,Yr=new C,yn=new C,pu=new _t,mu=new Zn,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},af=0,gu=new C,ps=new Zn,ti=new _t,Zr=new C,$s=new C,of=new C,lf=new Zn,vu=new C(1,0,0),xu=new C(0,1,0),_u=new C(0,0,1),yu={type:"added"},cf={type:"removed"},ms={type:"childadded",child:null},sl={type:"childremoved",child:null},Cn=class n extends Yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new C,t=new Ri,i=new Zn,s=new C(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new We}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Zr.copy(e):Zr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt($s,Zr,this.up):ti.lookAt(Zr,$s,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ps.setFromRotationMatrix(ti),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),ms.child=e,this.dispatchEvent(ms),ms.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),sl.child=e,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Cn.DEFAULT_UP=new C(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},uf={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(uf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function rl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var vt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=st.workingColorSpace){if(e=Kl(e,1),t=it(t,0,1),i=it(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=rl(a,r,e+1/3),this.g=rl(a,r,e),this.b=rl(a,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=uh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return st.workingToColorSpace(rn.copy(this),e),Math.round(it(rn.r*255,0,255))*65536+Math.round(it(rn.g*255,0,255))*256+Math.round(it(rn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(rn.copy(this),t);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=an){st.workingToColorSpace(rn.copy(this),e);let t=rn.r,i=rn.g,s=rn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(Jr);let i=tr(Mi.h,Jr.h,t),s=tr(Mi.s,Jr.s,t),r=tr(Mi.l,Jr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new vt;vt.NAMES=uh;var Qi=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new C,ni=new C,al=new C,ii=new C,gs=new C,vs=new C,Mu=new C,ol=new C,ll=new C,cl=new C,ul=new rt,hl=new rt,dl=new rt,Ei=class n{constructor(e=new C,t=new C,i=new C){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Dn.subVectors(e,t),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Dn.subVectors(s,t),ni.subVectors(i,t),al.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(ni),l=Dn.dot(al),c=ni.dot(ni),u=ni.dot(al),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return ul.setScalar(0),hl.setScalar(0),dl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,i),dl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ul,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(dl,r.z),a}static isFrontFacing(e,t,i,s){return Dn.subVectors(i,t),ni.subVectors(e,t),Dn.cross(ni).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Dn.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;gs.subVectors(s,i),vs.subVectors(r,i),ol.subVectors(e,i);let l=gs.dot(ol),c=vs.dot(ol);if(l<=0&&c<=0)return t.copy(i);ll.subVectors(e,s);let u=gs.dot(ll),d=vs.dot(ll);if(u>=0&&d<=u)return t.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(gs,a);cl.subVectors(e,r);let f=gs.dot(cl),g=vs.dot(cl);if(g>=0&&f<=g)return t.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(vs,o);let m=u*g-f*d;if(m<=0&&d-u>=0&&f-g>=0)return Mu.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Mu,o);let p=1/(m+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(gs,a).addScaledVector(vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ci=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$r.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(e.matrixWorld),this.union($r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ks),Kr.subVectors(this.max,Ks),xs.subVectors(e.a,Ks),_s.subVectors(e.b,Ks),ys.subVectors(e.c,Ks),Si.subVectors(_s,xs),bi.subVectors(ys,_s),Wi.subVectors(xs,ys);let t=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Wi.z,Wi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Wi.z,0,-Wi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Wi.y,Wi.x,0];return!fl(t,xs,_s,ys,Kr)||(t=[1,0,0,0,1,0,0,0,1],!fl(t,xs,_s,ys,Kr))?!1:(jr.crossVectors(Si,bi),t=[jr.x,jr.y,jr.z],fl(t,xs,_s,ys,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new C,new C,new C,new C,new C,new C,new C,new C],Ln=new C,$r=new Ci,xs=new C,_s=new C,ys=new C,Si=new C,bi=new C,Wi=new C,Ks=new C,Kr=new C,jr=new C,Xi=new C;function fl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xi.fromArray(n,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=e.dot(Xi),c=t.dot(Xi),u=i.dot(Xi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ai=hf();function hf(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,u=0;for(;(c&8388608)===0;)c<<=1,u-=8388608;c&=-8388609,u+=947912704,r[l]=c|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function df(n){Math.abs(n)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),n=it(n,-65504,65504),ai.floatView[0]=n;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function ff(n){let e=n>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(n&1023)]+ai.exponentTable[e],ai.floatView[0]}var or=class{static toHalfFloat(e){return df(e)}static fromHalfFloat(e){return ff(e)}},Xt=new C,Qr=new ke,pf=0,yt=class extends Yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=El,this.updateRanges=[],this.gpuType=Bn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qr.fromBufferAttribute(this,t),Qr.applyMatrix3(e),this.setXY(t,Qr.x,Qr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ws(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==El&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}};var lr=class extends yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cr=class extends yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},mf=new Ci,js=new C,pl=new C,Is=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(pl)),this.expandByPoint(js.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gf=0,Rn=new _t,ml=new Cn,Ms=new C,Mn=new Ci,Qs=new Ci,Kt=new C,Zt=class n extends Yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ud(e)?cr:lr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,i){return Rn.makeTranslation(e,t,i),this.applyMatrix4(Rn),this}scale(e,t,i){return Rn.makeScale(e,t,i),this.applyMatrix4(Rn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(Mn.min,Qs.min),Mn.expandByPoint(Kt),Kt.addVectors(Mn.max,Qs.max),Mn.expandByPoint(Kt)):(Mn.expandByPoint(Qs.min),Mn.expandByPoint(Qs.max))}Mn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Kt.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(e,c),Kt.add(Ms)),s=Math.max(s,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new yt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new C,l[x]=new C;let c=new C,u=new C,d=new C,h=new ke,f=new ke,g=new ke,_=new C,m=new C;function p(x,b,P){c.fromBufferAttribute(i,x),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,P),h.fromBufferAttribute(r,x),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,P),u.sub(c),d.sub(c),f.sub(h),g.sub(h);let S=1/(f.x*g.y-g.x*f.y);isFinite(S)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(S),m.copy(d).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(S),o[x].add(_),o[b].add(_),o[P].add(_),l[x].add(m),l[b].add(m),l[P].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let x=0,b=M.length;x<b;++x){let P=M[x],S=P.start,R=P.count;for(let z=S,U=S+R;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let T=new C,E=new C,I=new C,A=new C;function D(x){I.fromBufferAttribute(s,x),A.copy(I);let b=o[x];T.copy(b),T.sub(I.multiplyScalar(I.dot(b))).normalize(),E.crossVectors(A,b);let S=E.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,S)}for(let x=0,b=M.length;x<b;++x){let P=M[x],S=P.start,R=P.count;for(let z=S,U=S+R;z<U;z+=3)D(e.getX(z+0)),D(e.getX(z+1)),D(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,u=new C,d=new C;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[g++]=c[f++]}return new yt(h,u,d)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vf=0,es=class extends Yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=zs(),this.name="",this.type="Material",this.blending=Ji,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pa,this.blendDst=Xn,this.blendEquation=Ai,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==li&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==pa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xn&&(i.blendDst=this.blendDst),this.blendEquation!==Ai&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ri=new C,gl=new C,ea=new C,wi=new C,vl=new C,ta=new C,xl=new C,ur=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),wi.copy(this.origin).sub(gl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=wi.dot(this.direction),l=-wi.dot(ea),c=wi.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*l-o,h=a*o-l,g=r*u,d>=0)if(h>=-g)if(h<=g){let _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gl).addScaledVector(ea,h),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let i=ri.dot(this.direction),s=ri.dot(ri)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,s,r){vl.subVectors(t,e),ta.subVectors(i,e),xl.crossVectors(vl,ta);let a=this.direction.dot(xl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,e);let l=o*this.direction.dot(ta.crossVectors(wi,ta));if(l<0)return null;let c=o*this.direction.dot(vl.cross(wi));if(c<0||l+c>a)return null;let u=-o*wi.dot(xl);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Su=new _t,qi=new ur,na=new Is,bu=new C,ia=new C,sa=new C,ra=new C,_l=new C,aa=new C,wu=new C,oa=new C,dt=class extends Cn{constructor(e=new Zt,t=new ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],d=r[l];u!==0&&(_l.fromBufferAttribute(d,e),a?aa.addScaledVector(_l,u):aa.addScaledVector(_l.sub(t),u))}t.add(aa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(na.containsPoint(qi.origin)===!1&&(qi.intersectSphere(na,bu)===null||qi.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Su.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Su),!(i.boundingBox!==null&&qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,I=T;E<I;E+=3){let A=o.getX(E),D=o.getX(E+1),x=o.getX(E+2);s=la(this,p,e,i,c,u,d,A,D,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),T=o.getX(m+1),E=o.getX(m+2);s=la(this,a,e,i,c,u,d,M,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let m=h[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=M,I=T;E<I;E+=3){let A=E,D=E+1,x=E+2;s=la(this,p,e,i,c,u,d,A,D,x),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,T=m+1,E=m+2;s=la(this,a,e,i,c,u,d,M,T,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xf(n,e,t,i,s,r,a,o){let l;if(e.side===dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===li,o),l===null)return null;oa.copy(o),oa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(oa);return c<t.near||c>t.far?null:{distance:c,point:oa.clone(),object:n}}function la(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ia),n.getVertexPosition(l,sa),n.getVertexPosition(c,ra);let u=xf(n,e,t,i,ia,sa,ra,wu);if(u){let d=new C;Ei.getBarycoord(wu,ia,sa,ra,d),s&&(u.uv=Ei.getInterpolatedAttribute(s,o,l,c,d,new ke)),r&&(u.uv1=Ei.getInterpolatedAttribute(r,o,l,c,d,new ke)),a&&(u.normal=Ei.getInterpolatedAttribute(a,o,l,c,d,new C),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new C,materialIndex:0};Ei.getNormal(ia,sa,ra,h.normal),u.face=h,u.barycoord=d}return u}var ns=class extends Yt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=jt,u=jt,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class extends yt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var yl=new C,_f=new C,yf=new We,Gn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=yl.subVectors(i,t).cross(_f.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(yl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||yf.getNormalMatrix(e),s=this.coplanarPoint(yl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yi=new Is,Mf=new ke(.5,.5),ca=new C,hr=class{constructor(e=new Gn,t=new Gn,i=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],T=r[13],E=r[14],I=r[15];if(s[0].setComponents(c-a,f-u,p-g,I-M).normalize(),s[1].setComponents(c+a,f+u,p+g,I+M).normalize(),s[2].setComponents(c+o,f+d,p+_,I+T).normalize(),s[3].setComponents(c-o,f-d,p-_,I-T).normalize(),i)s[4].setComponents(l,h,m,E).normalize(),s[5].setComponents(c-l,f-h,p-m,I-E).normalize();else if(s[4].setComponents(c-l,f-h,p-m,I-E).normalize(),t===Fn)s[5].setComponents(c+l,f+h,p+m,I+E).normalize();else if(t===sr)s[5].setComponents(l,h,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(e){Yi.center.set(0,0,0);let t=Mf.distanceTo(e.center);return Yi.radius=.7071067811865476+t,Yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ca.x=s.normal.x>0?e.max.x:e.min.x,ca.y=s.normal.y>0?e.max.y:e.min.y,ca.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ds=class extends Yt{constructor(e,t,i,s,r=tt,a=tt,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let u=this;function d(){u.needsUpdate=!0,u._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d)}"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(d))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;"requestVideoFrameCallback"in e===!1&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}};var dr=class extends Yt{constructor(e=[],t=Ui,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fr=class extends Yt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Nn=class extends Yt{constructor(e,t,i=wn,s,r,a,o=jt,l=jt,c,u=qn,d=1){if(u!==qn&&u!==Bi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ra=class extends Nn{constructor(e,t=wn,i=Ui,s,r,a=jt,o=jt,l,c=qn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ls=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(d,2));function g(_,m,p,M,T,E,I,A,D,x,b){let P=E/D,S=I/x,R=E/2,z=I/2,U=A/2,L=D+1,H=x+1,G=0,ie=0,oe=new C;for(let ue=0;ue<H;ue++){let Z=ue*S-z;for(let J=0;J<L;J++){let ve=J*P-R;oe[_]=ve*M,oe[m]=Z*T,oe[p]=U,c.push(oe.x,oe.y,oe.z),oe[_]=0,oe[m]=0,oe[p]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),d.push(J/D),d.push(1-ue/x),G+=1}}for(let ue=0;ue<x;ue++)for(let Z=0;Z<D;Z++){let J=h+Z+L*ue,ve=h+Z+L*(ue+1),xe=h+(Z+1)+L*(ue+1),ce=h+(Z+1)+L*ue;l.push(J,ve,ce),l.push(ve,xe,ce),ie+=6}o.addGroup(f,ie,b),f+=ie,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var mr=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,_=[],m=i/2,p=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(f,2));function M(){let E=new C,I=new C,A=0,D=(t-e)/i;for(let x=0;x<=r;x++){let b=[],P=x/r,S=P*(t-e)+e;for(let R=0;R<=s;R++){let z=R/s,U=z*l+o,L=Math.sin(U),H=Math.cos(U);I.x=S*L,I.y=-P*i+m,I.z=S*H,d.push(I.x,I.y,I.z),E.set(L,D,H).normalize(),h.push(E.x,E.y,E.z),f.push(z,1-P),b.push(g++)}_.push(b)}for(let x=0;x<s;x++)for(let b=0;b<r;b++){let P=_[b][x],S=_[b+1][x],R=_[b+1][x+1],z=_[b][x+1];(e>0||b!==0)&&(u.push(P,S,z),A+=3),(t>0||b!==r-1)&&(u.push(S,R,z),A+=3)}c.addGroup(p,A,0),p+=A}function T(E){let I=g,A=new ke,D=new C,x=0,b=E===!0?e:t,P=E===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,m*P,0),h.push(0,P,0),f.push(.5,.5),g++;let S=g;for(let R=0;R<=s;R++){let U=R/s*l+o,L=Math.cos(U),H=Math.sin(U);D.x=b*H,D.y=m*P,D.z=b*L,d.push(D.x,D.y,D.z),h.push(0,P,0),A.x=L*.5+.5,A.y=H*.5*P+.5,f.push(A.x,A.y),g++}for(let R=0;R<s;R++){let z=I+R,U=S+R;E===!0?u.push(U,U+1,z):u.push(U+1,U,z),x+=3}c.addGroup(p,x,E===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Pi=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,d=e/o,h=t/l,f=[],g=[],_=[],m=[];for(let p=0;p<u;p++){let M=p*h-a;for(let T=0;T<c;T++){let E=T*d-r;g.push(E,-M,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let T=M+c*p,E=M+c*(p+1),I=M+1+c*(p+1),A=M+1+c*p;f.push(T,E,A),f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},gr=class n extends Zt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],u=[],d=e,h=(t-e)/s,f=new C,g=new ke;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let M=p+m,T=M,E=M+i+1,I=M+i+2,A=M+1;o.push(T,E,A),o.push(E,I,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var vr=class n extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],d=new C,h=new C,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],T=p/i,E=0;p===0&&a===0?E=.5/t:p===i&&l===Math.PI&&(E=-.5/t);for(let I=0;I<=t;I++){let A=I/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+T*o),d.y=e*Math.cos(a+T*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+T*o),g.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(A+E,1-T),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){let T=u[p][M+1],E=u[p][M],I=u[p+1][M],A=u[p+1][M+1];(p!==0||a>0)&&f.push(T,E,A),(p!==i-1||l<Math.PI)&&f.push(E,I,A)}this.setIndex(f),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function rs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Tu(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ln(n){let e={};for(let t=0;t<n.length;t++){let i=rs(n[t]);for(let s in i)e[s]=i[s]}return e}function Tu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Sf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jl(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var hh={clone:rs,merge:ln},bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ft=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bf,this.fragmentShader=wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Sf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ca=class extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ua(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}var Ii=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends Ii{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bl:r=e,o=2*t-i;break;case wl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bl:a=e,l=2*i-t;break;case wl:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-h*m+2*h*_-h*g,M=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,E=f*m-f*_;for(let I=0;I!==o;++I)r[I]=p*a[u+I]+M*a[c+I]+T*a[l+I]+E*a[d+I];return r}},La=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},Fa=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Ii{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.settings||this.DefaultSettings_,d=u.inTangents,h=u.outTangents;if(!d||!h){let _=(i-t)/(s-t),m=1-_;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*_;return r}let f=o*2,g=e-1;for(let _=0;_!==o;++_){let m=a[c+_],p=a[l+_],M=g*f+_*2,T=h[M],E=h[M+1],I=e*f+_*2,A=d[I],D=d[I+1],x=(i-t)/(s-t),b,P,S,R,z;for(let U=0;U<8;U++){b=x*x,P=b*x,S=1-x,R=S*S,z=R*S;let H=z*t+3*R*x*T+3*S*b*A+P*s-i;if(Math.abs(H)<1e-10)break;let G=3*R*(T-t)+6*S*x*(A-T)+3*b*(s-A);if(Math.abs(G)<1e-10)break;x=x-H/G,x=Math.max(0,Math.min(1,x))}r[_]=z*m+3*R*x*E+3*S*b*D+P*p}return r}},Sn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ua(t,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ua(e.times,Array),values:ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case nr:t=this.InterpolantFactoryMethodDiscrete;break;case ba:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case Ml:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return nr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return Ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Bd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Be("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,h=d-i,f=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[h+g]||_!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,h=a*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=ba;var Di=class extends Sn{constructor(e,t,i){super(e,t,i)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=nr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Ua.prototype.ValueTypeName="color";var Ba=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)Zn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Sn{constructor(e,t,i){super(e,t,i)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=nr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Sn{constructor(e,t,i,s){super(e,t,i,s)}};za.prototype.ValueTypeName="vector";var Va=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dh=new Va,ka=class{constructor(e){this.manager=e!==void 0?e:dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ha=new C,da=new Zn,Hn=new C,_r=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,da,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ha,da,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,da,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ti=new C,Eu=new ke,Au=new ke,on=class extends _r{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=As*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return As*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ti.x,Ti.y).multiplyScalar(-e/Ti.z)}getViewSize(e,t){return this.getViewBounds(e,Eu,Au),t.subVectors(Au,Eu)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ci=class extends _r{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var gn=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ss=-90,bs=1,Ha=class extends Cn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new on(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new on(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new on(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new on(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new on(Ss,bs,e,t);l.layers=this.layers,this.add(l);let c=new on(Ss,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ga=class extends on{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ql="\\[\\]\\.:\\/",Tf=new RegExp("["+Ql+"]","g"),ec="[^"+Ql+"]",Ef="[^"+Ql.replace("\\.","")+"]",Af=/((?:WC+[\/:])*)/.source.replace("WC",ec),Rf=/(WCOD+)?/.source.replace("WCOD",Ef),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),Pf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),If=new RegExp("^"+Af+Rf+Cf+Pf+"$"),Df=["material","materials","bones","map"],Al=class{constructor(e,t,i){let s=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Tf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Df.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Al;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fx=new Float32Array(1);var Ru=new _t,Fs=class{constructor(e,t,i=0,s=1/0){this.ray=new ur(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Be("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ru.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ru),this}intersectObject(e,t=!0,i=[]){return Rl(e,this,i,t),i.sort(Cu),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rl(e[s],this,i,t);return i.sort(Cu),i}};function Cu(n,e){return n.distance-e.distance}function Rl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Rl(r[a],e,t,!0)}}var ac=class ac{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ac.prototype.isMatrix2=!0;var Cl=ac;function tc(n,e,t,i){let s=Lf(i);switch(t){case ql:return n*e;case br:return n*e/s.components*s.byteLength;case Ka:return n*e/s.components*s.byteLength;case Oi:return n*e*2/s.components*s.byteLength;case ja:return n*e*2/s.components*s.byteLength;case Yl:return n*e*3/s.components*s.byteLength;case pn:return n*e*4/s.components*s.byteLength;case Qa:return n*e*4/s.components*s.byteLength;case wr:case Tr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Er:case Ar:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case to:case io:return Math.max(n,16)*Math.max(e,8)/4;case eo:case no:return Math.max(n,8)*Math.max(e,8)/2;case so:case ro:case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ao:case Rr:case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _o:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case So:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case To:case Eo:case Ao:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ro:case Co:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cr:case Po:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(n){switch(n){case fn:case Hl:return{byteLength:1,components:1};case Us:case Gl:case tn:return{byteLength:2,components:1};case Ja:case $a:return{byteLength:2,components:4};case wn:case Za:case Bn:return{byteLength:4,components:1};case Wl:case Xl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"184"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="184");function Nh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Nf(n){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hf=`#ifdef USE_AOMAP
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
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
}`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
}`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,op=`vec3 transformedNormal = objectNormal;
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
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dp="gl_FragColor = linearToOutputTexel( gl_FragColor );",fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,Rp=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Np=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rm=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,om=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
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
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Gm=`#if DEPTH_PACKING == 3200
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,$m=`#include <common>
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
}`,Km=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,e0=`#define MATCAP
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
}`,t0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,a0=`#define STANDARD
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
}`,o0=`#define STANDARD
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
}`,l0=`#define TOON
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
}`,c0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,h0=`uniform vec3 diffuse;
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
}`,d0=`#include <common>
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
}`,f0=`uniform vec3 color;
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
}`,p0=`uniform float rotation;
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
}`,m0=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Uf,alphahash_pars_fragment:Bf,alphamap_fragment:Of,alphamap_pars_fragment:zf,alphatest_fragment:Vf,alphatest_pars_fragment:kf,aomap_fragment:Hf,aomap_pars_fragment:Gf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:ap,defaultnormal_vertex:op,displacementmap_pars_vertex:lp,displacementmap_vertex:cp,emissivemap_fragment:up,emissivemap_pars_fragment:hp,colorspace_fragment:dp,colorspace_pars_fragment:fp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:vp,envmap_physical_pars_fragment:Rp,envmap_vertex:xp,fog_vertex:_p,fog_pars_vertex:yp,fog_fragment:Mp,fog_pars_fragment:Sp,gradientmap_pars_fragment:bp,lightmap_pars_fragment:wp,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Pp,lights_phong_fragment:Ip,lights_phong_pars_fragment:Dp,lights_physical_fragment:Lp,lights_physical_pars_fragment:Fp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Bp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:zp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Hp,map_fragment:Gp,map_pars_fragment:Wp,map_particle_fragment:Xp,map_particle_pars_fragment:qp,metalnessmap_fragment:Yp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:Jp,morphcolor_vertex:$p,morphnormal_vertex:Kp,morphtarget_pars_vertex:jp,morphtarget_vertex:Qp,normal_fragment_begin:em,normal_fragment_maps:tm,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:rm,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:om,clearcoat_pars_fragment:lm,iridescence_pars_fragment:cm,opaque_fragment:um,packing:hm,premultiplied_alpha_fragment:dm,project_vertex:fm,dithering_fragment:pm,dithering_pars_fragment:mm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:vm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:_m,shadowmap_vertex:ym,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:bm,skinning_vertex:wm,skinnormal_vertex:Tm,specularmap_fragment:Em,specularmap_pars_fragment:Am,tonemapping_fragment:Rm,tonemapping_pars_fragment:Cm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Dm,uv_pars_vertex:Lm,uv_vertex:Fm,worldpos_vertex:Nm,background_vert:Um,background_frag:Bm,backgroundCube_vert:Om,backgroundCube_frag:zm,cube_vert:Vm,cube_frag:km,depth_vert:Hm,depth_frag:Gm,distance_vert:Wm,distance_frag:Xm,equirect_vert:qm,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:$m,meshbasic_frag:Km,meshlambert_vert:jm,meshlambert_frag:Qm,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:o0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:u0,points_frag:h0,shadow_vert:d0,shadow_frag:f0,sprite_vert:p0,sprite_frag:m0},Se={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new C},probesMax:{value:new C},probesResolution:{value:new C}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Kn={basic:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:ln([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:ln([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:ln([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new vt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:ln([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:ln([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:ln([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:ln([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:ln([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:ln([Se.common,Se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:ln([Se.lights,Se.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Kn.physical={uniforms:ln([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Lo={r:0,b:0,g:0},g0=new _t,Uh=new We;Uh.set(-1,0,0,0,1,0,0,0,1);function v0(n,e,t,i,s,r){let a=new vt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let E=M.backgroundBlurriness>0;T=e.get(T,E)}return T}function g(M){let T=!1,E=f(M);E===null?m(a,o):E&&E.isColor&&(m(E,1),T=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,T){let E=f(T);E&&(E.isCubeTexture||E.mapping===Mr)?(c===void 0&&(c=new dt(new Ls(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:rs(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g0.makeRotationFromEuler(T.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uh),c.material.toneMapped=st.getTransfer(E.colorSpace)!==xt,(u!==E||d!==E.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new dt(new Pi(2,2),new Ft({name:"BackgroundMaterial",uniforms:rs(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=st.getTransfer(E.colorSpace)!==xt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,h=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(Lo,jl(n)),t.buffers.color.setClear(Lo.r,Lo.g,Lo.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function x0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(S,R,z,U,L){let H=!1,G=d(S,U,z,R);r!==G&&(r=G,c(r.object)),H=f(S,U,z,L),H&&g(S,U,z,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,E(S,R,z,U),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function d(S,R,z,U){let L=U.wireframe===!0,H=i[R.id];H===void 0&&(H={},i[R.id]=H);let G=S.isInstancedMesh===!0?S.id:0,ie=H[G];ie===void 0&&(ie={},H[G]=ie);let oe=ie[z.id];oe===void 0&&(oe={},ie[z.id]=oe);let ue=oe[L];return ue===void 0&&(ue=h(l()),oe[L]=ue),ue}function h(S){let R=[],z=[],U=[];for(let L=0;L<t;L++)R[L]=0,z[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:U,object:S,attributes:{},index:null}}function f(S,R,z,U){let L=r.attributes,H=R.attributes,G=0,ie=z.getAttributes();for(let oe in ie)if(ie[oe].location>=0){let Z=L[oe],J=H[oe];if(J===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;G++}return r.attributesNum!==G||r.index!==U}function g(S,R,z,U){let L={},H=R.attributes,G=0,ie=z.getAttributes();for(let oe in ie)if(ie[oe].location>=0){let Z=H[oe];Z===void 0&&(oe==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),oe==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),L[oe]=J,G++}r.attributes=L,r.attributesNum=G,r.index=U}function _(){let S=r.newAttributes;for(let R=0,z=S.length;R<z;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let z=r.newAttributes,U=r.enabledAttributes,L=r.attributeDivisors;z[S]=1,U[S]===0&&(n.enableVertexAttribArray(S),U[S]=1),L[S]!==R&&(n.vertexAttribDivisor(S,R),L[S]=R)}function M(){let S=r.newAttributes,R=r.enabledAttributes;for(let z=0,U=R.length;z<U;z++)R[z]!==S[z]&&(n.disableVertexAttribArray(z),R[z]=0)}function T(S,R,z,U,L,H,G){G===!0?n.vertexAttribIPointer(S,R,z,L,H):n.vertexAttribPointer(S,R,z,U,L,H)}function E(S,R,z,U){_();let L=U.attributes,H=z.getAttributes(),G=R.defaultAttributeValues;for(let ie in H){let oe=H[ie];if(oe.location>=0){let ue=L[ie];if(ue===void 0&&(ie==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),ie==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let Z=ue.normalized,J=ue.itemSize,ve=e.get(ue);if(ve===void 0)continue;let xe=ve.buffer,ce=ve.type,O=ve.bytesPerElement,te=ce===n.INT||ce===n.UNSIGNED_INT||ue.gpuType===Za;if(ue.isInterleavedBufferAttribute){let ne=ue.data,we=ne.stride,Me=ue.offset;if(ne.isInstancedInterleavedBuffer){for(let _e=0;_e<oe.locationSize;_e++)p(oe.location+_e,ne.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<oe.locationSize;_e++)m(oe.location+_e);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let _e=0;_e<oe.locationSize;_e++)T(oe.location+_e,J/oe.locationSize,ce,Z,we*O,(Me+J/oe.locationSize*_e)*O,te)}else{if(ue.isInstancedBufferAttribute){for(let ne=0;ne<oe.locationSize;ne++)p(oe.location+ne,ue.meshPerAttribute);S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ne=0;ne<oe.locationSize;ne++)m(oe.location+ne);n.bindBuffer(n.ARRAY_BUFFER,xe);for(let ne=0;ne<oe.locationSize;ne++)T(oe.location+ne,J/oe.locationSize,ce,Z,J*O,J/oe.locationSize*ne*O,te)}}else if(G!==void 0){let Z=G[ie];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(oe.location,Z);break;case 3:n.vertexAttrib3fv(oe.location,Z);break;case 4:n.vertexAttrib4fv(oe.location,Z);break;default:n.vertexAttrib1fv(oe.location,Z)}}}}M()}function I(){b();for(let S in i){let R=i[S];for(let z in R){let U=R[z];for(let L in U){let H=U[L];for(let G in H)u(H[G].object),delete H[G];delete U[L]}}delete i[S]}}function A(S){if(i[S.id]===void 0)return;let R=i[S.id];for(let z in R){let U=R[z];for(let L in U){let H=U[L];for(let G in H)u(H[G].object),delete H[G];delete U[L]}}delete i[S.id]}function D(S){for(let R in i){let z=i[R];for(let U in z){let L=z[U];if(L[S.id]===void 0)continue;let H=L[S.id];for(let G in H)u(H[G].object),delete H[G];delete L[S.id]}}}function x(S){for(let R in i){let z=i[R],U=S.isInstancedMesh===!0?S.id:0,L=z[U];if(L!==void 0){for(let H in L){let G=L[H];for(let ie in G)u(G[ie].object),delete G[ie];delete L[H]}delete z[U],Object.keys(z).length===0&&delete i[R]}}}function b(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:P,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:D,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function _0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(D){return!(D!==pn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(D){let x=D===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==fn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Bn&&!x)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Ne("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:E,maxSamples:I,samples:A}}function M0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Gn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||s;return s=h,i=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?u(null):c();else{let M=r?0:i,T=M*4,E=p.clippingState||null;l.value=E,E=u(g,h,T,f);for(let I=0;I!==T;++I)E[I]=t[I];p.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,E=f;T!==_;++T,E+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var zi=4,fh=[.125,.215,.35,.446,.526,.582],as=20,S0=256,Pr=new ci,ph=new vt,oc=null,lc=0,cc=0,uc=!1,b0=new C,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=b0}=r;oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(oc,lc,cc),this._renderer.xr.enabled=uc,e.scissorTest=!1,Vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),oc=this._renderer.getRenderTarget(),lc=this._renderer.getActiveCubeFace(),cc=this._renderer.getActiveMipmapLevel(),uc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:tt,minFilter:tt,generateMipmaps:!1,type:tn,format:pn,colorSpace:ji,depthBuffer:!1},s=mh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(e,t,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=w0(r)),this._blurMaterial=E0(r,e,t),this._ggxMaterial=T0(r,e,t)}return s}_compileMaterial(e){let t=new dt(new Zt,e);this._renderer.compile(t,Pr)}_sceneToCubeUV(e,t,i,s,r){let l=new on(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(ph),d.toneMapping=Un,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new dt(new Ls,new ts({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=e.background;M?M.isColor&&(m.color.copy(M),e.background=null,p=!0):(m.color.copy(ph),p=!0);for(let T=0;T<6;T++){let E=T%3;E===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[T],r.y,r.z)):E===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[T]));let I=this._cubeSize;Vs(s,E*I,T>2?I:0,I,I),d.setRenderTarget(s),p&&d.render(_,l),d.render(e,l)}d.toneMapping=f,d.autoClear=h,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ui||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Vs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Pr)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodMeshes.length;for(let r=1;r<s;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=i}_applyGGXFilter(e,t,i){let s=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),h=0+c*1.25,f=d*h,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-zi?i-g+zi:0),p=4*(this._cubeSize-_);l.envMap.value=e.texture,l.roughness.value=f,l.mipInt.value=g-t,Vs(r,m,p,3*_,2*_),s.setRenderTarget(r),s.render(o,Pr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Vs(e,m,p,3*_,2*_),s.setRenderTarget(e),s.render(o,Pr)}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&Be("blur direction must be either latitudinal or longitudinal!");let u=3,d=this._lodMeshes[s];d.material=c;let h=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*as-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):as;m>as&&Ne(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${as}`);let p=[],M=0;for(let D=0;D<as;++D){let x=D/_,b=Math.exp(-x*x/2);p.push(b),D===0?M+=b:D<m&&(M+=2*b)}for(let D=0;D<p.length;D++)p[D]=p[D]/M;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:T}=this;h.dTheta.value=g,h.mipInt.value=T-i;let E=this._sizeLods[s],I=3*E*(s>T-zi?s-T+zi:0),A=4*(this._cubeSize-E);Vs(t,I,A,3*E,2*E),l.setRenderTarget(t),l.render(d,Pr)}};function w0(n){let e=[],t=[],i=[],s=n,r=n-zi+1+fh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-zi?l=fh[a-n+zi-1]:a===0&&(l=0),t.push(l);let c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),T=new Float32Array(m*g*f),E=new Float32Array(p*g*f);for(let A=0;A<f;A++){let D=A%3*2/3-1,x=A>2?0:-1,b=[D,x,0,D+2/3,x,0,D+2/3,x+1,0,D,x,0,D+2/3,x+1,0,D,x+1,0];M.set(b,_*g*A),T.set(h,m*g*A);let P=[A,A,A,A,A,A];E.set(P,p*g*A)}let I=new Zt;I.setAttribute("position",new yt(M,_)),I.setAttribute("uv",new yt(T,m)),I.setAttribute("faceIndex",new yt(E,p)),i.push(new dt(I,null)),s>zi&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function mh(n,e,t){let i=new kt(n,e,t);return i.texture.mapping=Mr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vs(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function T0(n,e,t){return new Ft({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:S0,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Oo(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10;
			}

			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}


			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N;

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {

						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);


						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function E0(n,e,t){let i=new Float32Array(as),s=new C(0,1,0);return new Ft({name:"SphericalGaussianBlur",defines:{n:as,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function gh(){return new Ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oo(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function vh(){return new Ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Oo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx;

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0;

			} else if ( face == 2.0 ) {

				direction.x *= -1.0;

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0;

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0;

			} else if ( face == 5.0 ) {

				direction.z *= -1.0;

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var Uo=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new dr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ls(5,5,5),r=new Ft({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:dn,blending:Jn});r.uniforms.tEquirect.value=t;let a=new dt(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=tt),new Ha(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}};function A0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Xa||f===qa)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new Uo(g.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture){let f=h.mapping,g=f===Xa||f===qa,_=f===Ui||f===ss;if(g||_){let m=t.get(h),p=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new No(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let M=h.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new No(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Xa?h.mapping=Ui:f===qa&&(h.mapping=ss),h}function l(h){let f=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function R0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&wa("WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,e,t,i){let s={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",a),delete s[h.id];let f=r.get(h);f&&(e.remove(f),r.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return s[h.id]===!0||(h.addEventListener("dispose",a),s[h.id]=!0,t.memory.geometries++),h}function l(d){let h=d.attributes;for(let f in h)e.update(h[f],n.ARRAY_BUFFER)}function c(d){let h=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let T=0,E=M.length;T<E;T+=3){let I=M[T+0],A=M[T+1],D=M[T+2];h.push(I,A,A,D,D,I)}}else{let M=g.array;_=g.version;for(let T=0,E=M.length/3-1;T<E;T+=3){let I=T+0,A=T+1,D=T+2;h.push(I,A,A,D,D,I)}}let m=new(g.count>=65535?cr:lr)(h,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function u(d){let h=r.get(d);if(h){let f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function P0(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){n.drawElements(i,h,r,d*a),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,r,d*a,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function I0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==d){let b=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let E=o.attributes.position.count*T,I=1;E>e.maxTextureSize&&(I=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let A=new Float32Array(E*I*4*d),D=new ar(A,E,I,d);D.type=Bn,D.needsUpdate=!0;let x=T*4;for(let P=0;P<d;P++){let S=m[P],R=p[P],z=M[P],U=E*I*4*P;for(let L=0;L<S.count;L++){let H=L*x;f===!0&&(s.fromBufferAttribute(S,L),A[U+H+0]=s.x,A[U+H+1]=s.y,A[U+H+2]=s.z,A[U+H+3]=0),g===!0&&(s.fromBufferAttribute(R,L),A[U+H+4]=s.x,A[U+H+5]=s.y,A[U+H+6]=s.z,A[U+H+7]=0),_===!0&&(s.fromBufferAttribute(z,L),A[U+H+8]=s.x,A[U+H+9]=s.y,A[U+H+10]=s.z,A[U+H+11]=z.itemSize===4?s.w:1)}}h={count:d,texture:D,size:new ke(E,I)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function L0(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var F0={[Fl]:"LINEAR_TONE_MAPPING",[Nl]:"REINHARD_TONE_MAPPING",[Ul]:"CINEON_TONE_MAPPING",[Bl]:"ACES_FILMIC_TONE_MAPPING",[zl]:"AGX_TONE_MAPPING",[Vl]:"NEUTRAL_TONE_MAPPING",[Ol]:"CUSTOM_TONE_MAPPING"};function N0(n,e,t,i,s){let r=new kt(e,t,{type:n,depthBuffer:i,stencilBuffer:s,depthTexture:i?new Nn(e,t):void 0}),a=new kt(e,t,{type:tn,depthBuffer:!1,stencilBuffer:!1}),o=new Zt;o.setAttribute("position",new ct([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new ct([0,2,0,0,2,0],2));let l=new Ca({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new dt(o,l),u=new ci(-1,1,1,-1,0,1),d=null,h=null,f=!1,g,_=null,m=[],p=!1;this.setSize=function(M,T){r.setSize(M,T),a.setSize(M,T);for(let E=0;E<m.length;E++){let I=m[E];I.setSize&&I.setSize(M,T)}},this.setEffects=function(M){m=M,p=m.length>0&&m[0].isRenderPass===!0;let T=r.width,E=r.height;for(let I=0;I<m.length;I++){let A=m[I];A.setSize&&A.setSize(T,E)}},this.begin=function(M,T){if(f||M.toneMapping===Un&&m.length===0)return!1;if(_=T,T!==null){let E=T.width,I=T.height;(r.width!==E||r.height!==I)&&this.setSize(E,I)}return p===!1&&M.setRenderTarget(r),g=M.toneMapping,M.toneMapping=Un,!0},this.hasRenderPass=function(){return p},this.end=function(M,T){M.toneMapping=g,f=!0;let E=r,I=a;for(let A=0;A<m.length;A++){let D=m[A];if(D.enabled!==!1&&(D.render(M,I,E,T),D.needsSwap!==!1)){let x=E;E=I,I=x}}if(d!==M.outputColorSpace||h!==M.toneMapping){d=M.outputColorSpace,h=M.toneMapping,l.defines={},st.getTransfer(d)===xt&&(l.defines.SRGB_TRANSFER="");let A=F0[h];A&&(l.defines[A]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=E.texture,M.setRenderTarget(_),M.render(c,u),_=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.depthTexture&&r.depthTexture.dispose(),r.dispose(),a.dispose(),o.dispose(),l.dispose()}}var Bh=new Yt,fc=new Nn(1,1),Oh=new ar,zh=new Aa,Vh=new dr,xh=[],_h=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zo(n,e){let t=_h[e];t===void 0&&(t=new Int32Array(e),_h[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function O0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function V0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Sh.set(i),n.uniformMatrix2fv(this.addr,!1,Sh),$t(t,i)}}function k0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;Mh.set(i),n.uniformMatrix3fv(this.addr,!1,Mh),$t(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,i))return;yh.set(i),n.uniformMatrix4fv(this.addr,!1,yh),$t(t,i)}}function G0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function W0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function q0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function Y0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function J0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function K0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(fc.compareFunction=t.isReversedDepthBuffer()?Do:Io,r=fc):r=Bh,t.setTexture2D(e||r,s)}function j0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||zh,s)}function Q0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Vh,s)}function eg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Oh,s)}function tg(n){switch(n){case 5126:return U0;case 35664:return B0;case 35665:return O0;case 35666:return z0;case 35674:return V0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return G0;case 35667:case 35671:return W0;case 35668:case 35672:return X0;case 35669:case 35673:return q0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return K0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Q0;case 36289:case 36303:case 36311:case 36292:return eg}}function ng(n,e){n.uniform1fv(this.addr,e)}function ig(n,e){let t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function sg(n,e){let t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function rg(n,e){let t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function ag(n,e){let t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function og(n,e){let t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function lg(n,e){let t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cg(n,e){n.uniform1iv(this.addr,e)}function ug(n,e){n.uniform2iv(this.addr,e)}function hg(n,e){n.uniform3iv(this.addr,e)}function dg(n,e){n.uniform4iv(this.addr,e)}function fg(n,e){n.uniform1uiv(this.addr,e)}function pg(n,e){n.uniform2uiv(this.addr,e)}function mg(n,e){n.uniform3uiv(this.addr,e)}function gg(n,e){n.uniform4uiv(this.addr,e)}function vg(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=fc:a=Bh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xg(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zh,r[a])}function _g(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Vh,r[a])}function yg(n,e,t){let i=this.cache,s=e.length,r=zo(t,s);Jt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Oh,r[a])}function Mg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return ag;case 35675:return og;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return ug;case 35668:case 35672:return hg;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}var pc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=tg(t.type)}},mc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Mg(t.type)}},gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hc=/(\w+)(\])?(\[|\.)?/g;function bh(n,e){n.seq.push(e),n.map[e.id]=e}function Sg(n,e,t){let i=n.name,s=i.length;for(hc.lastIndex=0;;){let r=hc.exec(i),a=hc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bh(t,c===void 0?new pc(o,n,e):new mc(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new gc(o),bh(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Sg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function wh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bg=37297,wg=0;function Tg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Th=new We;function Eg(n){st._getMatrix(Th,st.workingColorSpace,n);let e=`mat3( ${Th.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ir:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Tg(n.getShaderSource(e),o)}else return r}function Ag(n,e){let t=Eg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Rg={[Fl]:"Linear",[Nl]:"Reinhard",[Ul]:"Cineon",[Bl]:"ACESFilmic",[zl]:"AgX",[Vl]:"Neutral",[Ol]:"Custom"};function Cg(n,e){let t=Rg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new C;function Pg(){st.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ig(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Dg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Lg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Dr(n){return n!==""}function Ah(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vc(n){return n.replace(Fg,Ug)}var Ng=new Map;function Ug(n,e){let t=je[e];if(t===void 0){let i=Ng.get(e);if(i!==void 0)t=je[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vc(t)}var Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(n){return n.replace(Bg,Og)}function Og(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var zg={[yr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Vg(n){return zg[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kg={[Ui]:"ENVMAP_TYPE_CUBE",[ss]:"ENVMAP_TYPE_CUBE",[Mr]:"ENVMAP_TYPE_CUBE_UV"};function Hg(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":kg[n.envMapMode]||"ENVMAP_TYPE_CUBE"}var Gg={[ss]:"ENVMAP_MODE_REFRACTION"};function Wg(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xg={[Ll]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[$u]:"ENVMAP_BLENDING_ADD"};function qg(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Xg[n.combine]||"ENVMAP_BLENDING_NONE"}function Yg(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Zg(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Vg(t),c=Hg(t),u=Wg(t),d=qg(t),h=Yg(t),f=Ig(t),g=Dg(r),_=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Ph(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?je.tonemapping_pars_fragment:"",t.toneMapping!==Un?Cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=vc(a),a=Ah(a,t),a=Rh(a,t),o=vc(o),o=Ah(o,t),o=Rh(o,t),a=Ch(a),o=Ch(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+a,E=M+p+o,I=wh(s,s.VERTEX_SHADER,T),A=wh(s,s.FRAGMENT_SHADER,E);s.attachShader(_,I),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(S){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(I)||"",U=s.getShaderInfoLog(A)||"",L=R.trim(),H=z.trim(),G=U.trim(),ie=!0,oe=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,I,A);else{let ue=Eh(s,I,"vertex"),Z=Eh(s,A,"fragment");Be("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+ue+`
`+Z)}else L!==""?Ne("WebGLProgram: Program Info Log:",L):(H===""||G==="")&&(oe=!1);oe&&(S.diagnostics={runnable:ie,programLog:L,vertexShader:{log:H,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(I),s.deleteShader(A),x=new ks(s,_),b=Lg(s,_)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let b;this.getAttributes=function(){return b===void 0&&D(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(_,bg)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}var Jg=0,xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _c(e),t.set(e,i)),i}},_c=class{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}};function $g(n){return n===Oi||n===Rr||n===Cr}function Kg(n,e,t,i,s,r){let a=new Cs,o=new xc,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,b,P,S,R,z){let U=S.fog,L=R.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?S.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,ie=e.get(x.envMap||H,G),oe=ie&&ie.mapping===Mr?ie.image.height:null,ue=f[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));let Z=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=Z!==void 0?Z.length:0,ve=0;L.morphAttributes.position!==void 0&&(ve=1),L.morphAttributes.normal!==void 0&&(ve=2),L.morphAttributes.color!==void 0&&(ve=3);let xe,ce,O,te;if(ue){let Ye=Kn[ue];xe=Ye.vertexShader,ce=Ye.fragmentShader}else xe=x.vertexShader,ce=x.fragmentShader,o.update(x),O=o.getVertexShaderID(x),te=o.getFragmentShaderID(x);let ne=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Me=R.isInstancedMesh===!0,_e=R.isBatchedMesh===!0,et=!!x.map,Ue=!!x.matcap,Je=!!ie,ut=!!x.aoMap,Ve=!!x.lightMap,Pt=!!x.bumpMap,It=!!x.normalMap,en=!!x.displacementMap,N=!!x.emissiveMap,Dt=!!x.metalnessMap,Ke=!!x.roughnessMap,gt=x.anisotropy>0,ye=x.clearcoat>0,Et=x.dispersion>0,w=x.iridescence>0,v=x.sheen>0,V=x.transmission>0,j=gt&&!!x.anisotropyMap,ae=ye&&!!x.clearcoatMap,he=ye&&!!x.clearcoatNormalMap,ge=ye&&!!x.clearcoatRoughnessMap,$=w&&!!x.iridescenceMap,ee=w&&!!x.iridescenceThicknessMap,Ee=v&&!!x.sheenColorMap,Ce=v&&!!x.sheenRoughnessMap,pe=!!x.specularMap,de=!!x.specularColorMap,Ge=!!x.specularIntensityMap,$e=V&&!!x.transmissionMap,ft=V&&!!x.thicknessMap,F=!!x.gradientMap,fe=!!x.alphaMap,K=x.alphaTest>0,Ae=!!x.alphaHash,me=!!x.extensions,re=Un;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(re=n.toneMapping);let De={shaderID:ue,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:ce,defines:x.defines,customVertexShaderID:O,customFragmentShaderID:te,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:_e,batchingColor:_e&&R._colorsTexture!==null,instancing:Me,instancingColor:Me&&R.instanceColor!==null,instancingMorph:Me&&R.morphTexture!==null,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:et,matcap:Ue,envMap:Je,envMapMode:Je&&ie.mapping,envMapCubeUVHeight:oe,aoMap:ut,lightMap:Ve,bumpMap:Pt,normalMap:It,displacementMap:en,emissiveMap:N,normalMapObjectSpace:It&&x.normalMapType===Qu,normalMapTangentSpace:It&&x.normalMapType===Zl,packedNormalMap:It&&x.normalMapType===Zl&&$g(x.normalMap.format),metalnessMap:Dt,roughnessMap:Ke,anisotropy:gt,anisotropyMap:j,clearcoat:ye,clearcoatMap:ae,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,dispersion:Et,iridescence:w,iridescenceMap:$,iridescenceThicknessMap:ee,sheen:v,sheenColorMap:Ee,sheenRoughnessMap:Ce,specularMap:pe,specularColorMap:de,specularIntensityMap:Ge,transmission:V,transmissionMap:$e,thicknessMap:ft,gradientMap:F,opaque:x.transparent===!1&&x.blending===Ji&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:K,alphaHash:Ae,combine:x.combine,mapUv:et&&g(x.map.channel),aoMapUv:ut&&g(x.aoMap.channel),lightMapUv:Ve&&g(x.lightMap.channel),bumpMapUv:Pt&&g(x.bumpMap.channel),normalMapUv:It&&g(x.normalMap.channel),displacementMapUv:en&&g(x.displacementMap.channel),emissiveMapUv:N&&g(x.emissiveMap.channel),metalnessMapUv:Dt&&g(x.metalnessMap.channel),roughnessMapUv:Ke&&g(x.roughnessMap.channel),anisotropyMapUv:j&&g(x.anisotropyMap.channel),clearcoatMapUv:ae&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&g(x.sheenRoughnessMap.channel),specularMapUv:pe&&g(x.specularMap.channel),specularColorMapUv:de&&g(x.specularColorMap.channel),specularIntensityMapUv:Ge&&g(x.specularIntensityMap.channel),transmissionMapUv:$e&&g(x.transmissionMap.channel),thicknessMapUv:ft&&g(x.thicknessMap.channel),alphaMapUv:fe&&g(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||gt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(et||fe),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&It===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:R.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ve,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:z.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:et&&x.map.isVideoTexture===!0&&st.getTransfer(x.map.colorSpace)===xt,decodeVideoTextureEmissive:N&&x.emissiveMap.isVideoTexture===!0&&st.getTransfer(x.emissiveMap.colorSpace)===xt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ut,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function m(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)b.push(P),b.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(b,x),M(b,x),b.push(n.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapCubeUVHeight),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.morphAttributeCount),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function M(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),x.push(a.mask)}function T(x){let b=f[x.type],P;if(b){let S=Kn[b];P=hh.clone(S.uniforms)}else P=x.uniforms;return P}function E(x,b){let P=u.get(b);return P!==void 0?++P.usedTimes:(P=new Zg(n,b,x,s),c.push(P),u.set(b,P)),P}function I(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function D(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:T,acquireProgram:E,releaseProgram:I,releaseShaderCache:A,programs:c,dispose:D}}function jg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ih(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,_,m,p){let M=n[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:p},n[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=m,M.group=p),e++,M}function l(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):t.push(M)}function c(h,f,g,_,m,p){let M=o(h,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,f){t.length>1&&t.sort(h||Qg),i.length>1&&i.sort(f||Ih),s.length>1&&s.sort(f||Ih)}function d(){for(let h=e,f=n.length;h<f;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function ev(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Dh,n.set(i,[a])):s>=r.length?(a=new Dh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function tv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new vt};break;case"SpotLight":t={position:new C,direction:new C,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new C,halfWidth:new C,halfHeight:new C};break}return n[e.id]=t,t}}}function nv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iv=0;function sv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rv(n){let e=new tv,t=nv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new C);let s=new C,r=new _t,a=new _t;function o(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,T=0,E=0,I=0,A=0,D=0;c.sort(sv);for(let b=0,P=c.length;b<P;b++){let S=c[b],R=S.color,z=S.intensity,U=S.distance,L=null;if(S.shadow&&S.shadow.map&&(S.shadow.map.texture.format===Oi?L=S.shadow.map.texture:L=S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)u+=R.r*z,d+=R.g*z,h+=R.b*z;else if(S.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(S.sh.coefficients[H],z);D++}else if(S.isDirectionalLight){let H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let G=S.shadow,ie=t.get(S);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,i.directionalShadow[f]=ie,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=S.shadow.matrix,M++}i.directional[f]=H,f++}else if(S.isSpotLight){let H=e.get(S);H.position.setFromMatrixPosition(S.matrixWorld),H.color.copy(R).multiplyScalar(z),H.distance=U,H.coneCos=Math.cos(S.angle),H.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),H.decay=S.decay,i.spot[_]=H;let G=S.shadow;if(S.map&&(i.spotLightMap[I]=S.map,I++,G.updateMatrices(S),S.castShadow&&A++),i.spotLightMatrix[_]=G.matrix,S.castShadow){let ie=t.get(S);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,i.spotShadow[_]=ie,i.spotShadowMap[_]=L,E++}_++}else if(S.isRectAreaLight){let H=e.get(S);H.color.copy(R).multiplyScalar(z),H.halfWidth.set(S.width*.5,0,0),H.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=H,m++}else if(S.isPointLight){let H=e.get(S);if(H.color.copy(S.color).multiplyScalar(S.intensity),H.distance=S.distance,H.decay=S.decay,S.castShadow){let G=S.shadow,ie=t.get(S);ie.shadowIntensity=G.intensity,ie.shadowBias=G.bias,ie.shadowNormalBias=G.normalBias,ie.shadowRadius=G.radius,ie.shadowMapSize=G.mapSize,ie.shadowCameraNear=G.camera.near,ie.shadowCameraFar=G.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=S.shadow.matrix,T++}i.point[g]=H,g++}else if(S.isHemisphereLight){let H=e.get(S);H.skyColor.copy(S.color).multiplyScalar(z),H.groundColor.copy(S.groundColor).multiplyScalar(z),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let x=i.hash;(x.directionalLength!==f||x.pointLength!==g||x.spotLength!==_||x.rectAreaLength!==m||x.hemiLength!==p||x.numDirectionalShadows!==M||x.numPointShadows!==T||x.numSpotShadows!==E||x.numSpotMaps!==I||x.numLightProbes!==D)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=T,i.spotLightMatrix.length=E+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=D,x.directionalLength=f,x.pointLength=g,x.spotLength=_,x.rectAreaLength=m,x.hemiLength=p,x.numDirectionalShadows=M,x.numPointShadows=T,x.numSpotShadows=E,x.numSpotMaps=I,x.numLightProbes=D,i.version=iv++)}function l(c,u){let d=0,h=0,f=0,g=0,_=0,m=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let T=c[p];if(T.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),d++}else if(T.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let E=i.rectArea[g];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),g++}else if(T.isPointLight){let E=i.point[h];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),h++}else if(T.isHemisphereLight){let E=i.hemi[_];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Lh(n){let e=new rv(n),t=[],i=[],s=[];function r(h){d.camera=h,t.length=0,i.length=0,s.length=0}function a(h){t.push(h)}function o(h){i.push(h)}function l(h){s.push(h)}function c(){e.setup(t)}function u(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function av(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lh(n),e.set(s,[o])):r>=a.length?(o=new Lh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new C(1,0,0),new C(-1,0,0),new C(0,1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1)],uv=[new C(0,-1,0),new C(0,-1,0),new C(0,0,1),new C(0,0,-1),new C(0,-1,0),new C(0,-1,0)],Fh=new _t,Ir=new C,dc=new C;function hv(n,e,t){let i=new hr,s=new ke,r=new ke,a=new rt,o=new Pa,l=new Ia,c={},u=t.maxTextureSize,d={[li]:dn,[dn]:li,[Ut]:Ut},h=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Zt;g.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new dt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let p=this.type;this.render=function(A,D,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Du&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=yr);let b=n.getRenderTarget(),P=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Jn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let z=p!==this.type;z&&D.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(L=>L.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,L=A.length;U<L;U++){let H=A[U],G=H.shadow;if(G===void 0){Ne("WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ie=G.getFrameExtents();s.multiply(ie),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,G.mapSize.y=r.y));let oe=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=oe,G.map===null||z===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Ns){if(H.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new kt(s.x,s.y,{format:Oi,type:tn,minFilter:tt,magFilter:tt,generateMipmaps:!1}),G.map.texture.name=H.name+".shadowMap",G.map.depthTexture=new Nn(s.x,s.y,Bn),G.map.depthTexture.name=H.name+".shadowMapDepth",G.map.depthTexture.format=qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt}else H.isPointLight?(G.map=new Uo(s.x),G.map.depthTexture=new Ra(s.x,wn)):(G.map=new kt(s.x,s.y),G.map.depthTexture=new Nn(s.x,s.y,wn)),G.map.depthTexture.name=H.name+".shadowMap",G.map.depthTexture.format=qn,this.type===yr?(G.map.depthTexture.compareFunction=oe?Do:Io,G.map.depthTexture.minFilter=tt,G.map.depthTexture.magFilter=tt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=jt,G.map.depthTexture.magFilter=jt);G.camera.updateProjectionMatrix()}let ue=G.map.isWebGLCubeRenderTarget?6:1;for(let Z=0;Z<ue;Z++){if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Z),n.clear();else{Z===0&&(n.setRenderTarget(G.map),n.clear());let J=G.getViewport(Z);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),R.viewport(a)}if(H.isPointLight){let J=G.camera,ve=G.matrix,xe=H.distance||J.far;xe!==J.far&&(J.far=xe,J.updateProjectionMatrix()),Ir.setFromMatrixPosition(H.matrixWorld),J.position.copy(Ir),dc.copy(J.position),dc.add(cv[Z]),J.up.copy(uv[Z]),J.lookAt(dc),J.updateMatrixWorld(),ve.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Fh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Fh,J.coordinateSystem,J.reversedDepth)}else G.updateMatrices(H);i=G.getFrustum(),E(D,x,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===Ns&&M(G,x),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(b,P,S)};function M(A,D){let x=e.update(_);h.defines.VSM_SAMPLES!==A.blurSamples&&(h.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kt(s.x,s.y,{format:Oi,type:tn})),h.uniforms.shadow_pass.value=A.map.depthTexture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(D,null,x,h,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(D,null,x,f,_,null)}function T(A,D,x,b){let P=null,S=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(S!==void 0)P=S;else if(P=x.isPointLight===!0?l:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let R=P.uuid,z=D.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let L=U[z];L===void 0&&(L=P.clone(),U[z]=L,D.addEventListener("dispose",I)),P=L}if(P.visible=D.visible,P.wireframe=D.wireframe,b===Ns?P.side=D.shadowSide!==null?D.shadowSide:D.side:P.side=D.shadowSide!==null?D.shadowSide:d[D.side],P.alphaMap=D.alphaMap,P.alphaTest=D.alphaToCoverage===!0?.5:D.alphaTest,P.map=D.map,P.clipShadows=D.clipShadows,P.clippingPlanes=D.clippingPlanes,P.clipIntersection=D.clipIntersection,P.displacementMap=D.displacementMap,P.displacementScale=D.displacementScale,P.displacementBias=D.displacementBias,P.wireframeLinewidth=D.wireframeLinewidth,P.linewidth=D.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=n.properties.get(P);R.light=x}return P}function E(A,D,x,b,P){if(A.visible===!1)return;if(A.layers.test(D.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Ns)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);let z=e.update(A),U=A.material;if(Array.isArray(U)){let L=z.groups;for(let H=0,G=L.length;H<G;H++){let ie=L[H],oe=U[ie.materialIndex];if(oe&&oe.visible){let ue=T(A,oe,b,P);A.onBeforeShadow(n,A,D,x,z,ue,ie),n.renderBufferDirect(x,null,z,ue,A,ie),A.onAfterShadow(n,A,D,x,z,ue,ie)}}}else if(U.visible){let L=T(A,U,b,P);A.onBeforeShadow(n,A,D,x,z,L,null),n.renderBufferDirect(x,null,z,L,A,null),A.onAfterShadow(n,A,D,x,z,L,null)}}let R=A.children;for(let z=0,U=R.length;z<U;z++)E(R[z],D,x,b,P)}function I(A){A.target.removeEventListener("dispose",I);for(let x in c){let b=c[x],P=A.target.uuid;P in b&&(b[P].dispose(),delete b[P])}}}function dv(n,e){function t(){let F=!1,fe=new rt,K=null,Ae=new rt(0,0,0,0);return{setMask:function(me){K!==me&&!F&&(n.colorMask(me,me,me,me),K=me)},setLocked:function(me){F=me},setClear:function(me,re,De,Ye,Ht){Ht===!0&&(me*=Ye,re*=Ye,De*=Ye),fe.set(me,re,De,Ye),Ae.equals(fe)===!1&&(n.clearColor(me,re,De,Ye),Ae.copy(fe))},reset:function(){F=!1,K=null,Ae.set(-1,0,0,0)}}}function i(){let F=!1,fe=!1,K=null,Ae=null,me=null;return{setReversed:function(re){if(fe!==re){let De=e.get("EXT_clip_control");re?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=re;let Ye=me;me=null,this.setClear(Ye)}},getReversed:function(){return fe},setTest:function(re){re?ne(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(re){K!==re&&!F&&(n.depthMask(re),K=re)},setFunc:function(re){if(fe&&(re=ch[re]),Ae!==re){switch(re){case ma:n.depthFunc(n.NEVER);break;case ga:n.depthFunc(n.ALWAYS);break;case va:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case xa:n.depthFunc(n.EQUAL);break;case _a:n.depthFunc(n.GEQUAL);break;case ya:n.depthFunc(n.GREATER);break;case Ma:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ae=re}},setLocked:function(re){F=re},setClear:function(re){me!==re&&(me=re,fe&&(re=1-re),n.clearDepth(re))},reset:function(){F=!1,K=null,Ae=null,me=null,fe=!1}}}function s(){let F=!1,fe=null,K=null,Ae=null,me=null,re=null,De=null,Ye=null,Ht=null;return{setTest:function(bt){F||(bt?ne(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(bt){fe!==bt&&!F&&(n.stencilMask(bt),fe=bt)},setFunc:function(bt,ei,Vn){(K!==bt||Ae!==ei||me!==Vn)&&(n.stencilFunc(bt,ei,Vn),K=bt,Ae=ei,me=Vn)},setOp:function(bt,ei,Vn){(re!==bt||De!==ei||Ye!==Vn)&&(n.stencilOp(bt,ei,Vn),re=bt,De=ei,Ye=Vn)},setLocked:function(bt){F=bt},setClear:function(bt){Ht!==bt&&(n.clearStencil(bt),Ht=bt)},reset:function(){F=!1,fe=null,K=null,Ae=null,me=null,re=null,De=null,Ye=null,Ht=null}}}let r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,T=null,E=null,I=null,A=null,D=null,x=new vt(0,0,0),b=0,P=!1,S=null,R=null,z=null,U=null,L=null,H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ie=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(oe)[1]),G=ie>=1):oe.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),G=ie>=2);let ue=null,Z={},J=n.getParameter(n.SCISSOR_BOX),ve=n.getParameter(n.VIEWPORT),xe=new rt().fromArray(J),ce=new rt().fromArray(ve);function O(F,fe,K,Ae){let me=new Uint8Array(4),re=n.createTexture();n.bindTexture(F,re),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<K;De++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ae,0,n.RGBA,n.UNSIGNED_BYTE,me):n.texImage2D(fe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,me);return re}let te={};te[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(n.DEPTH_TEST),a.setFunc($i),Pt(!1),It(Pl),ne(n.CULL_FACE),ut(Jn);function ne(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function we(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Me(F,fe){return h[F]!==fe?(n.bindFramebuffer(F,fe),h[F]=fe,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function _e(F,fe){let K=g,Ae=!1;if(F){K=f.get(fe),K===void 0&&(K=[],f.set(fe,K));let me=F.textures;if(K.length!==me.length||K[0]!==n.COLOR_ATTACHMENT0){for(let re=0,De=me.length;re<De;re++)K[re]=n.COLOR_ATTACHMENT0+re;K.length=me.length,Ae=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,Ae=!0);Ae&&n.drawBuffers(K)}function et(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let Ue={[Ai]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Fu]:n.FUNC_REVERSE_SUBTRACT};Ue[Nu]=n.MIN,Ue[Uu]=n.MAX;let Je={[Bu]:n.ZERO,[Ni]:n.ONE,[Ou]:n.SRC_COLOR,[pa]:n.SRC_ALPHA,[Wu]:n.SRC_ALPHA_SATURATE,[Hu]:n.DST_COLOR,[Vu]:n.DST_ALPHA,[zu]:n.ONE_MINUS_SRC_COLOR,[Xn]:n.ONE_MINUS_SRC_ALPHA,[Gu]:n.ONE_MINUS_DST_COLOR,[ku]:n.ONE_MINUS_DST_ALPHA,[Xu]:n.CONSTANT_COLOR,[qu]:n.ONE_MINUS_CONSTANT_COLOR,[Yu]:n.CONSTANT_ALPHA,[Zu]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(F,fe,K,Ae,me,re,De,Ye,Ht,bt){if(F===Jn){m===!0&&(we(n.BLEND),m=!1);return}if(m===!1&&(ne(n.BLEND),m=!0),F!==Fi){if(F!==p||bt!==P){if((M!==Ai||I!==Ai)&&(n.blendEquation(n.FUNC_ADD),M=Ai,I=Ai),bt)switch(F){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Be("WebGLState: Invalid blending: ",F);break}else switch(F){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",F);break}T=null,E=null,A=null,D=null,x.set(0,0,0),b=0,p=F,P=bt}return}me=me||fe,re=re||K,De=De||Ae,(fe!==M||me!==I)&&(n.blendEquationSeparate(Ue[fe],Ue[me]),M=fe,I=me),(K!==T||Ae!==E||re!==A||De!==D)&&(n.blendFuncSeparate(Je[K],Je[Ae],Je[re],Je[De]),T=K,E=Ae,A=re,D=De),(Ye.equals(x)===!1||Ht!==b)&&(n.blendColor(Ye.r,Ye.g,Ye.b,Ht),x.copy(Ye),b=Ht),p=F,P=!1}function Ve(F,fe){F.side===Ut?we(n.CULL_FACE):ne(n.CULL_FACE);let K=F.side===dn;fe&&(K=!K),Pt(K),F.blending===Ji&&F.transparent===!1?ut(Jn):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ae=F.stencilWrite;o.setTest(Ae),Ae&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),N(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(F){S!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),S=F)}function It(F){F!==Pu?(ne(n.CULL_FACE),F!==R&&(F===Pl?n.cullFace(n.BACK):F===Iu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),R=F}function en(F){F!==z&&(G&&n.lineWidth(F),z=F)}function N(F,fe,K){F?(ne(n.POLYGON_OFFSET_FILL),(U!==fe||L!==K)&&(U=fe,L=K,a.getReversed()&&(fe=-fe),n.polygonOffset(fe,K))):we(n.POLYGON_OFFSET_FILL)}function Dt(F){F?ne(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function Ke(F){F===void 0&&(F=n.TEXTURE0+H-1),ue!==F&&(n.activeTexture(F),ue=F)}function gt(F,fe,K){K===void 0&&(ue===null?K=n.TEXTURE0+H-1:K=ue);let Ae=Z[K];Ae===void 0&&(Ae={type:void 0,texture:void 0},Z[K]=Ae),(Ae.type!==F||Ae.texture!==fe)&&(ue!==K&&(n.activeTexture(K),ue=K),n.bindTexture(F,fe||te[F]),Ae.type=F,Ae.texture=fe)}function ye(){let F=Z[ue];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Et(){try{n.compressedTexImage2D(...arguments)}catch(F){Be("WebGLState:",F)}}function w(){try{n.compressedTexImage3D(...arguments)}catch(F){Be("WebGLState:",F)}}function v(){try{n.texSubImage2D(...arguments)}catch(F){Be("WebGLState:",F)}}function V(){try{n.texSubImage3D(...arguments)}catch(F){Be("WebGLState:",F)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Be("WebGLState:",F)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Be("WebGLState:",F)}}function he(){try{n.texStorage2D(...arguments)}catch(F){Be("WebGLState:",F)}}function ge(){try{n.texStorage3D(...arguments)}catch(F){Be("WebGLState:",F)}}function $(){try{n.texImage2D(...arguments)}catch(F){Be("WebGLState:",F)}}function ee(){try{n.texImage3D(...arguments)}catch(F){Be("WebGLState:",F)}}function Ee(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function Ce(F,fe){d[F]!==fe&&(n.pixelStorei(F,fe),d[F]=fe)}function pe(F){xe.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),xe.copy(F))}function de(F){ce.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ce.copy(F))}function Ge(F,fe){let K=c.get(fe);K===void 0&&(K=new WeakMap,c.set(fe,K));let Ae=K.get(F);Ae===void 0&&(Ae=n.getUniformBlockIndex(fe,F.name),K.set(F,Ae))}function $e(F,fe){let Ae=c.get(fe).get(F);l.get(fe)!==Ae&&(n.uniformBlockBinding(fe,Ae,F.__bindingPointIndex),l.set(fe,Ae))}function ft(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ue=null,Z={},h={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,T=null,E=null,I=null,A=null,D=null,x=new vt(0,0,0),b=0,P=!1,S=null,R=null,z=null,U=null,L=null,xe.set(0,0,n.canvas.width,n.canvas.height),ce.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:we,bindFramebuffer:Me,drawBuffers:_e,useProgram:et,setBlending:ut,setMaterial:Ve,setFlipSided:Pt,setCullFace:It,setLineWidth:en,setPolygonOffset:N,setScissorTest:Dt,activeTexture:Ke,bindTexture:gt,unbindTexture:ye,compressedTexImage2D:Et,compressedTexImage3D:w,texImage2D:$,texImage3D:ee,pixelStorei:Ce,getParameter:Ee,updateUBOMapping:Ge,uniformBlockBinding:$e,texStorage2D:he,texStorage3D:ge,texSubImage2D:v,texSubImage3D:V,compressedTexSubImage2D:j,compressedTexSubImage3D:ae,scissor:pe,viewport:de,reset:ft}}function fv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,d=new Set,h,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,v){return g?new OffscreenCanvas(w,v):rr("canvas")}function m(w,v,V){let j=1,ae=Et(w);if((ae.width>V||ae.height>V)&&(j=V/Math.max(ae.width,ae.height)),j<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let he=Math.floor(j*ae.width),ge=Math.floor(j*ae.height);h===void 0&&(h=_(he,ge));let $=v?_(he,ge):h;return $.width=he,$.height=ge,$.getContext("2d").drawImage(w,0,0,he,ge),Ne("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+he+"x"+ge+")."),$}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),w;return w}function p(w){return w.generateMipmaps}function M(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(w,v,V,j,ae,he=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ge;j&&(ge=e.get("EXT_texture_norm16"),ge||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&ge&&($=ge.R16_EXT),V===n.SHORT&&ge&&($=ge.R16_SNORM_EXT)),v===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),v===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&ge&&($=ge.RG16_EXT),V===n.SHORT&&ge&&($=ge.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),v===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),v===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),v===n.RGB&&(V===n.UNSIGNED_SHORT&&ge&&($=ge.RGB16_EXT),V===n.SHORT&&ge&&($=ge.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),v===n.RGBA){let ee=he?ir:st.getTransfer(ae);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=ee===xt?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&ge&&($=ge.RGBA16_EXT),V===n.SHORT&&ge&&($=ge.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function I(w,v){let V;return w?v===null||v===wn||v===Bs?V=n.DEPTH24_STENCIL8:v===Bn?V=n.DEPTH32F_STENCIL8:v===Us&&(V=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wn||v===Bs?V=n.DEPTH_COMPONENT24:v===Bn?V=n.DEPTH_COMPONENT32F:v===Us&&(V=n.DEPTH_COMPONENT16),V}function A(w,v){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==jt&&w.minFilter!==tt?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function D(w){let v=w.target;v.removeEventListener("dispose",D),b(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&d.delete(v)}function x(w){let v=w.target;v.removeEventListener("dispose",x),S(v)}function b(w){let v=i.get(w);if(v.__webglInit===void 0)return;let V=w.source,j=f.get(V);if(j){let ae=j[v.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&P(w),Object.keys(j).length===0&&f.delete(V)}i.remove(w)}function P(w){let v=i.get(w);n.deleteTexture(v.__webglTexture);let V=w.source,j=f.get(V);delete j[v.__cacheKey],a.memory.textures--}function S(w){let v=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(v.__webglFramebuffer[j]))for(let ae=0;ae<v.__webglFramebuffer[j].length;ae++)n.deleteFramebuffer(v.__webglFramebuffer[j][ae]);else n.deleteFramebuffer(v.__webglFramebuffer[j]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[j])}else{if(Array.isArray(v.__webglFramebuffer))for(let j=0;j<v.__webglFramebuffer.length;j++)n.deleteFramebuffer(v.__webglFramebuffer[j]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let j=0;j<v.__webglColorRenderbuffer.length;j++)v.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[j]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let V=w.textures;for(let j=0,ae=V.length;j<ae;j++){let he=i.get(V[j]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(w)}let R=0;function z(){R=0}function U(){return R}function L(w){R=w}function H(){let w=R;return w>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function G(w){let v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function ie(w,v){let V=i.get(w);if(w.isVideoTexture&&gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){let j=w.image;if(j===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{we(V,w,v);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+v)}function oe(w,v){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){we(V,w,v);return}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+v)}function ue(w,v){let V=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){we(V,w,v);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+v)}function Z(w,v){let V=i.get(w);if(w.isCubeDepthTexture!==!0&&w.version>0&&V.__version!==w.version){Me(V,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+v)}let J={[Ki]:n.REPEAT,[hn]:n.CLAMP_TO_EDGE,[Sa]:n.MIRRORED_REPEAT},ve={[jt]:n.NEAREST,[Ku]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[tt]:n.LINEAR,[Ya]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},xe={[eh]:n.NEVER,[rh]:n.ALWAYS,[th]:n.LESS,[Io]:n.LEQUAL,[nh]:n.EQUAL,[Do]:n.GEQUAL,[ih]:n.GREATER,[sh]:n.NOTEQUAL};function ce(w,v){if(v.type===Bn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===tt||v.magFilter===Ya||v.magFilter===Sr||v.magFilter===bn||v.minFilter===tt||v.minFilter===Ya||v.minFilter===Sr||v.minFilter===bn)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,J[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,J[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,J[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,ve[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,xe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===jt||v.minFilter!==Sr&&v.minFilter!==bn||v.type===Bn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function O(w,v){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",D));let j=v.source,ae=f.get(j);ae===void 0&&(ae={},f.set(j,ae));let he=G(v);if(he!==w.__cacheKey){ae[he]===void 0&&(ae[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ae[he].usedTimes++;let ge=ae[w.__cacheKey];ge!==void 0&&(ae[w.__cacheKey].usedTimes--,ge.usedTimes===0&&P(v)),w.__cacheKey=he,w.__webglTexture=ae[he].texture}return V}function te(w,v,V){return Math.floor(Math.floor(w/V)/v)}function ne(w,v,V,j){let he=w.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,V,j,v.data);else{he.sort((Ce,pe)=>Ce.start-pe.start);let ge=0;for(let Ce=1;Ce<he.length;Ce++){let pe=he[ge],de=he[Ce],Ge=pe.start+pe.count,$e=te(de.start,v.width,4),ft=te(pe.start,v.width,4);de.start<=Ge+1&&$e===ft&&te(de.start+de.count-1,v.width,4)===$e?pe.count=Math.max(pe.count,de.start+de.count-pe.start):(++ge,he[ge]=de)}he.length=ge+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let Ce=0,pe=he.length;Ce<pe;Ce++){let de=he[Ce],Ge=Math.floor(de.start/4),$e=Math.ceil(de.count/4),ft=Ge%v.width,F=Math.floor(Ge/v.width),fe=$e,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ft),t.pixelStorei(n.UNPACK_SKIP_ROWS,F),t.texSubImage2D(n.TEXTURE_2D,0,ft,F,fe,K,V,j,v.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function we(w,v,V){let j=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(j=n.TEXTURE_3D);let ae=O(w,v),he=v.source;t.bindTexture(j,w.__webglTexture,n.TEXTURE0+V);let ge=i.get(he);if(he.version!==ge.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let K=st.getPrimaries(st.workingColorSpace),Ae=v.colorSpace===Tn?null:st.getPrimaries(v.colorSpace),me=v.colorSpace===Tn||K===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=m(v.image,!1,s.maxTextureSize);ee=ye(v,ee);let Ee=r.convert(v.format,v.colorSpace),Ce=r.convert(v.type),pe=E(v.internalFormat,Ee,Ce,v.normalized,v.colorSpace,v.isVideoTexture);ce(j,v);let de,Ge=v.mipmaps,$e=v.isVideoTexture!==!0,ft=ge.__version===void 0||ae===!0,F=he.dataReady,fe=A(v,ee);if(v.isDepthTexture)pe=I(v.format===Bi,v.type),ft&&($e?t.texStorage2D(n.TEXTURE_2D,1,pe,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,pe,ee.width,ee.height,0,Ee,Ce,null));else if(v.isDataTexture)if(Ge.length>0){$e&&ft&&t.texStorage2D(n.TEXTURE_2D,fe,pe,Ge[0].width,Ge[0].height);for(let K=0,Ae=Ge.length;K<Ae;K++)de=Ge[K],$e?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,de.width,de.height,Ee,Ce,de.data):t.texImage2D(n.TEXTURE_2D,K,pe,de.width,de.height,0,Ee,Ce,de.data);v.generateMipmaps=!1}else $e?(ft&&t.texStorage2D(n.TEXTURE_2D,fe,pe,ee.width,ee.height),F&&ne(v,ee,Ee,Ce)):t.texImage2D(n.TEXTURE_2D,0,pe,ee.width,ee.height,0,Ee,Ce,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){$e&&ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,pe,Ge[0].width,Ge[0].height,ee.depth);for(let K=0,Ae=Ge.length;K<Ae;K++)if(de=Ge[K],v.format!==pn)if(Ee!==null)if($e){if(F)if(v.layerUpdates.size>0){let me=tc(de.width,de.height,v.format,v.type);for(let re of v.layerUpdates){let De=de.data.subarray(re*me/de.data.BYTES_PER_ELEMENT,(re+1)*me/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,re,de.width,de.height,1,Ee,De)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,de.width,de.height,ee.depth,Ee,de.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,pe,de.width,de.height,ee.depth,0,de.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,de.width,de.height,ee.depth,Ee,Ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,pe,de.width,de.height,ee.depth,0,Ee,Ce,de.data)}else{$e&&ft&&t.texStorage2D(n.TEXTURE_2D,fe,pe,Ge[0].width,Ge[0].height);for(let K=0,Ae=Ge.length;K<Ae;K++)de=Ge[K],v.format!==pn?Ee!==null?$e?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,de.width,de.height,Ee,de.data):t.compressedTexImage2D(n.TEXTURE_2D,K,pe,de.width,de.height,0,de.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,de.width,de.height,Ee,Ce,de.data):t.texImage2D(n.TEXTURE_2D,K,pe,de.width,de.height,0,Ee,Ce,de.data)}else if(v.isDataArrayTexture)if($e){if(ft&&t.texStorage3D(n.TEXTURE_2D_ARRAY,fe,pe,ee.width,ee.height,ee.depth),F)if(v.layerUpdates.size>0){let K=tc(ee.width,ee.height,v.format,v.type);for(let Ae of v.layerUpdates){let me=ee.data.subarray(Ae*K/ee.data.BYTES_PER_ELEMENT,(Ae+1)*K/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ae,ee.width,ee.height,1,Ee,Ce,me)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,Ee,Ce,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,pe,ee.width,ee.height,ee.depth,0,Ee,Ce,ee.data);else if(v.isData3DTexture)$e?(ft&&t.texStorage3D(n.TEXTURE_3D,fe,pe,ee.width,ee.height,ee.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,Ee,Ce,ee.data)):t.texImage3D(n.TEXTURE_3D,0,pe,ee.width,ee.height,ee.depth,0,Ee,Ce,ee.data);else if(v.isFramebufferTexture){if(ft)if($e)t.texStorage2D(n.TEXTURE_2D,fe,pe,ee.width,ee.height);else{let K=ee.width,Ae=ee.height;for(let me=0;me<fe;me++)t.texImage2D(n.TEXTURE_2D,me,pe,K,Ae,0,Ee,Ce,null),K>>=1,Ae>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in n){let K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),ee.parentNode!==K){K.appendChild(ee),d.add(v),K.onpaint=Ye=>{let Ht=Ye.changedElements;for(let bt of d)Ht.includes(bt.image)&&(bt.needsUpdate=!0)},K.requestPaint();return}let Ae=0,me=n.RGBA,re=n.RGBA,De=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,Ae,me,re,De,ee),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ge.length>0){if($e&&ft){let K=Et(Ge[0]);t.texStorage2D(n.TEXTURE_2D,fe,pe,K.width,K.height)}for(let K=0,Ae=Ge.length;K<Ae;K++)de=Ge[K],$e?F&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,Ee,Ce,de):t.texImage2D(n.TEXTURE_2D,K,pe,Ee,Ce,de);v.generateMipmaps=!1}else if($e){if(ft){let K=Et(ee);t.texStorage2D(n.TEXTURE_2D,fe,pe,K.width,K.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Ce,ee)}else t.texImage2D(n.TEXTURE_2D,0,pe,Ee,Ce,ee);p(v)&&M(j),ge.__version=he.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function Me(w,v,V){if(v.image.length!==6)return;let j=O(w,v),ae=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+V);let he=i.get(ae);if(ae.version!==he.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let ge=st.getPrimaries(st.workingColorSpace),$=v.colorSpace===Tn?null:st.getPrimaries(v.colorSpace),ee=v.colorSpace===Tn||ge===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let Ee=v.isCompressedTexture||v.image[0].isCompressedTexture,Ce=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let re=0;re<6;re++)!Ee&&!Ce?pe[re]=m(v.image[re],!0,s.maxCubemapSize):pe[re]=Ce?v.image[re].image:v.image[re],pe[re]=ye(v,pe[re]);let de=pe[0],Ge=r.convert(v.format,v.colorSpace),$e=r.convert(v.type),ft=E(v.internalFormat,Ge,$e,v.normalized,v.colorSpace),F=v.isVideoTexture!==!0,fe=he.__version===void 0||j===!0,K=ae.dataReady,Ae=A(v,de);ce(n.TEXTURE_CUBE_MAP,v);let me;if(Ee){F&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ft,de.width,de.height);for(let re=0;re<6;re++){me=pe[re].mipmaps;for(let De=0;De<me.length;De++){let Ye=me[De];v.format!==pn?Ge!==null?F?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Ye.width,Ye.height,Ge,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,ft,Ye.width,Ye.height,0,Ye.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,0,0,Ye.width,Ye.height,Ge,$e,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De,ft,Ye.width,Ye.height,0,Ge,$e,Ye.data)}}}else{if(me=v.mipmaps,F&&fe){me.length>0&&Ae++;let re=Et(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,ft,re.width,re.height)}for(let re=0;re<6;re++)if(Ce){F?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,pe[re].width,pe[re].height,Ge,$e,pe[re].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ft,pe[re].width,pe[re].height,0,Ge,$e,pe[re].data);for(let De=0;De<me.length;De++){let Ht=me[De].image[re].image;F?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Ht.width,Ht.height,Ge,$e,Ht.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,ft,Ht.width,Ht.height,0,Ge,$e,Ht.data)}}else{F?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,Ge,$e,pe[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ft,Ge,$e,pe[re]);for(let De=0;De<me.length;De++){let Ye=me[De];F?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,0,0,Ge,$e,Ye.image[re]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+re,De+1,ft,Ge,$e,Ye.image[re])}}}p(v)&&M(n.TEXTURE_CUBE_MAP),he.__version=ae.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function _e(w,v,V,j,ae,he){let ge=r.convert(V.format,V.colorSpace),$=r.convert(V.type),ee=E(V.internalFormat,ge,$,V.normalized,V.colorSpace),Ee=i.get(v),Ce=i.get(V);if(Ce.__renderTarget=v,!Ee.__hasExternalTextures){let pe=Math.max(1,v.width>>he),de=Math.max(1,v.height>>he);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,he,ee,pe,de,v.depth,0,ge,$,null):t.texImage2D(ae,he,ee,pe,de,0,ge,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ae,Ce.__webglTexture,0,Dt(v)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ae,Ce.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(w,v,V){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){let j=v.depthTexture,ae=j&&j.isDepthTexture?j.type:null,he=I(v.stencilBuffer,ae),ge=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ke(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(v),he,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(v),he,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,he,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,w)}else{let j=v.textures;for(let ae=0;ae<j.length;ae++){let he=j[ae],ge=r.convert(he.format,he.colorSpace),$=r.convert(he.type),ee=E(he.internalFormat,ge,$,he.normalized,he.colorSpace);Ke(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Dt(v),ee,v.width,v.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Dt(v),ee,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ee,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ue(w,v,V){let j=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=i.get(v.depthTexture);if(ae.__renderTarget=v,(!ae.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),j){if(ae.__webglInit===void 0&&(ae.__webglInit=!0,v.depthTexture.addEventListener("dispose",D)),ae.__webglTexture===void 0){ae.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),ce(n.TEXTURE_CUBE_MAP,v.depthTexture);let Ee=r.convert(v.depthTexture.format),Ce=r.convert(v.depthTexture.type),pe;v.depthTexture.format===qn?pe=n.DEPTH_COMPONENT24:v.depthTexture.format===Bi&&(pe=n.DEPTH24_STENCIL8);for(let de=0;de<6;de++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,pe,v.width,v.height,0,Ee,Ce,null)}}else ie(v.depthTexture,0);let he=ae.__webglTexture,ge=Dt(v),$=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,ee=v.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===qn)Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,$,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,ee,$,he,0);else if(v.depthTexture.format===Bi)Ke(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,$,he,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,ee,$,he,0);else throw new Error("Unknown depthTexture format")}function Je(w){let v=i.get(w),V=w.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==w.depthTexture){let j=w.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),j){let ae=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,j.removeEventListener("dispose",ae)};j.addEventListener("dispose",ae),v.__depthDisposeCallback=ae}v.__boundDepthTexture=j}if(w.depthTexture&&!v.__autoAllocateDepthBuffer)if(V)for(let j=0;j<6;j++)Ue(v.__webglFramebuffer[j],w,j);else{let j=w.texture.mipmaps;j&&j.length>0?Ue(v.__webglFramebuffer[0],w,0):Ue(v.__webglFramebuffer,w,0)}else if(V){v.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[j]),v.__webglDepthbuffer[j]===void 0)v.__webglDepthbuffer[j]=n.createRenderbuffer(),et(v.__webglDepthbuffer[j],w,!1);else{let ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,he)}}else{let j=w.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),et(v.__webglDepthbuffer,w,!1);else{let ae=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,he)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ut(w,v,V){let j=i.get(w);v!==void 0&&_e(j.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Je(w)}function Ve(w){let v=w.texture,V=i.get(w),j=i.get(v);w.addEventListener("dispose",x);let ae=w.textures,he=w.isWebGLCubeRenderTarget===!0,ge=ae.length>1;if(ge||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=v.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let ee=0;ee<v.mipmaps.length;ee++)V.__webglFramebuffer[$][ee]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(ge)for(let $=0,ee=ae.length;$<ee;$++){let Ee=i.get(ae[$]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&Ke(w)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<ae.length;$++){let ee=ae[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let Ee=r.convert(ee.format,ee.colorSpace),Ce=r.convert(ee.type),pe=E(ee.internalFormat,Ee,Ce,ee.normalized,ee.colorSpace,w.isXRRenderTarget===!0),de=Dt(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,de,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),et(V.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),ce(n.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)_e(V.__webglFramebuffer[$][ee],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else _e(V.__webglFramebuffer[$],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(v)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let $=0,ee=ae.length;$<ee;$++){let Ee=ae[$],Ce=i.get(Ee),pe=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pe=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Ce.__webglTexture),ce(pe,Ee),_e(V.__webglFramebuffer,w,Ee,n.COLOR_ATTACHMENT0+$,pe,0),p(Ee)&&M(pe)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,j.__webglTexture),ce($,v),v.mipmaps&&v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)_e(V.__webglFramebuffer[ee],w,v,n.COLOR_ATTACHMENT0,$,ee);else _e(V.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,$,0);p(v)&&M($),t.unbindTexture()}w.depthBuffer&&Je(w)}function Pt(w){let v=w.textures;for(let V=0,j=v.length;V<j;V++){let ae=v[V];if(p(ae)){let he=T(w),ge=i.get(ae).__webglTexture;t.bindTexture(he,ge),M(he),t.unbindTexture()}}}let It=[],en=[];function N(w){if(w.samples>0){if(Ke(w)===!1){let v=w.textures,V=w.width,j=w.height,ae=n.COLOR_BUFFER_BIT,he=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(w),$=v.length>1;if($)for(let Ee=0;Ee<v.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let ee=w.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ee=0;Ee<v.length;Ee++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let Ce=i.get(v[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ce,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,ae,n.NEAREST),l===!0&&(It.length=0,en.length=0,It.push(n.COLOR_ATTACHMENT0+Ee),w.depthBuffer&&w.resolveDepthBuffer===!1&&(It.push(he),en.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,en)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,It))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let Ee=0;Ee<v.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);let Ce=i.get(v[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,Ce,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Dt(w){return Math.min(s.maxSamples,w.samples)}function Ke(w){let v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function gt(w){let v=a.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function ye(w,v){let V=w.colorSpace,j=w.format,ae=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==ji&&V!==Tn&&(st.getTransfer(V)===xt?(j!==pn||ae!==fn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",V)),v}function Et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.getTextureUnits=U,this.setTextureUnits=L,this.setTexture2D=ie,this.setTexture2DArray=oe,this.setTexture3D=ue,this.setTextureCube=Z,this.rebindTextures=ut,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ke,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function pv(n,e){function t(i,s=Tn){let r,a=st.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===Ja)return n.UNSIGNED_SHORT_4_4_4_4;if(i===$a)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xl)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hl)return n.BYTE;if(i===Gl)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Za)return n.INT;if(i===wn)return n.UNSIGNED_INT;if(i===Bn)return n.FLOAT;if(i===tn)return n.HALF_FLOAT;if(i===ql)return n.ALPHA;if(i===Yl)return n.RGB;if(i===pn)return n.RGBA;if(i===qn)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===br)return n.RED;if(i===Ka)return n.RED_INTEGER;if(i===Oi)return n.RG;if(i===ja)return n.RG_INTEGER;if(i===Qa)return n.RGBA_INTEGER;if(i===wr||i===Tr||i===Er||i===Ar)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===to||i===no||i===io)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===to)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===no)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===so||i===ro||i===ao||i===oo||i===lo||i===Rr||i===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===so||i===ro)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ao)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===oo)return r.COMPRESSED_R11_EAC;if(i===lo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Rr)return r.COMPRESSED_RG11_EAC;if(i===co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===_o||i===yo||i===Mo||i===So||i===bo||i===wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_o)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===To||i===Eo||i===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===To)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ro||i===Co||i===Cr||i===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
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

}`,yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ft({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mc=class extends Yn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new yc,p={},M=t.getContextAttributes(),T=null,E=null,I=[],A=[],D=new ke,x=null,b=new on;b.viewport=new rt;let P=new on;P.viewport=new rt;let S=[b,P],R=new Ga,z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let te=I[O];return te===void 0&&(te=new Ps,I[O]=te),te.getTargetRaySpace()},this.getControllerGrip=function(O){let te=I[O];return te===void 0&&(te=new Ps,I[O]=te),te.getGripSpace()},this.getHand=function(O){let te=I[O];return te===void 0&&(te=new Ps,I[O]=te),te.getHandSpace()};function L(O){let te=A.indexOf(O.inputSource);if(te===-1)return;let ne=I[te];ne!==void 0&&(ne.update(O.inputSource,O.frame,c||a),ne.dispatchEvent({type:O.type,data:O.inputSource}))}function H(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",G);for(let O=0;O<I.length;O++){let te=A[O];te!==null&&(A[O]=null,I[O].disconnect(te))}z=null,U=null,m.reset();for(let O in p)delete p[O];e.setRenderTarget(T),f=null,h=null,d=null,s=null,E=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",H),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(D),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,we=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=M.stencil?Bi:qn,we=M.stencil?Bs:wn);let _e={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(_e),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),E=new kt(h.textureWidth,h.textureHeight,{format:pn,type:fn,depthTexture:new Nn(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new kt(f.framebufferWidth,f.framebufferHeight,{format:pn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(O){for(let te=0;te<O.removed.length;te++){let ne=O.removed[te],we=A.indexOf(ne);we>=0&&(A[we]=null,I[we].disconnect(ne))}for(let te=0;te<O.added.length;te++){let ne=O.added[te],we=A.indexOf(ne);if(we===-1){for(let _e=0;_e<I.length;_e++)if(_e>=A.length){A.push(ne),we=_e;break}else if(A[_e]===null){A[_e]=ne,we=_e;break}if(we===-1)break}let Me=I[we];Me&&Me.connect(ne)}}let ie=new C,oe=new C;function ue(O,te,ne){ie.setFromMatrixPosition(te.matrixWorld),oe.setFromMatrixPosition(ne.matrixWorld);let we=ie.distanceTo(oe),Me=te.projectionMatrix.elements,_e=ne.projectionMatrix.elements,et=Me[14]/(Me[10]-1),Ue=Me[14]/(Me[10]+1),Je=(Me[9]+1)/Me[5],ut=(Me[9]-1)/Me[5],Ve=(Me[8]-1)/Me[0],Pt=(_e[8]+1)/_e[0],It=et*Ve,en=et*Pt,N=we/(-Ve+Pt),Dt=N*-Ve;if(te.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Dt),O.translateZ(N),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),Me[10]===-1)O.projectionMatrix.copy(te.projectionMatrix),O.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ke=et+N,gt=Ue+N,ye=It-Dt,Et=en+(we-Dt),w=Je*Ue/gt*Ke,v=ut*Ue/gt*Ke;O.projectionMatrix.makePerspective(ye,Et,w,v,Ke,gt),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Z(O,te){te===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(te.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let te=O.near,ne=O.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),R.near=P.near=b.near=te,R.far=P.far=b.far=ne,(z!==R.near||U!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),z=R.near,U=R.far),R.layers.mask=O.layers.mask|6,b.layers.mask=R.layers.mask&-5,P.layers.mask=R.layers.mask&-3;let we=O.parent,Me=R.cameras;Z(R,we);for(let _e=0;_e<Me.length;_e++)Z(Me[_e],we);Me.length===2?ue(R,b,P):R.projectionMatrix.copy(b.projectionMatrix),J(O,R,we)};function J(O,te,ne){ne===null?O.matrix.copy(te.matrixWorld):(O.matrix.copy(ne.matrixWorld),O.matrix.invert(),O.matrix.multiply(te.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(te.projectionMatrix),O.projectionMatrixInverse.copy(te.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=As*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(O){return p[O]};let ve=null;function xe(O,te){if(u=te.getViewerPose(c||a),g=te,u!==null){let ne=u.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let we=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,we=!0);for(let Ue=0;Ue<ne.length;Ue++){let Je=ne[Ue],ut=null;if(f!==null)ut=f.getViewport(Je);else{let Pt=d.getViewSubImage(h,Je);ut=Pt.viewport,Ue===0&&(e.setRenderTargetTextures(E,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(E))}let Ve=S[Ue];Ve===void 0&&(Ve=new on,Ve.layers.enable(Ue),Ve.viewport=new rt,S[Ue]=Ve),Ve.matrix.fromArray(Je.transform.matrix),Ve.matrix.decompose(Ve.position,Ve.quaternion,Ve.scale),Ve.projectionMatrix.fromArray(Je.projectionMatrix),Ve.projectionMatrixInverse.copy(Ve.projectionMatrix).invert(),Ve.viewport.set(ut.x,ut.y,ut.width,ut.height),Ue===0&&(R.matrix.copy(Ve.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),we===!0&&R.cameras.push(Ve)}let Me=s.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Ue=d.getDepthInformation(ne[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,s.renderState)}if(Me&&Me.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Ue=0;Ue<ne.length;Ue++){let Je=ne[Ue].camera;if(Je){let ut=p[Je];ut||(ut=new pr,p[Je]=ut);let Ve=d.getCameraImage(Je);ut.sourceTexture=Ve}}}}for(let ne=0;ne<I.length;ne++){let we=A[ne],Me=I[ne];we!==null&&Me!==void 0&&Me.update(we,te,c||a)}ve&&ve(O,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let ce=new Nh;ce.setAnimationLoop(xe),this.setAnimationLoop=function(O){ve=O},this.dispose=function(){}}},vv=new _t,kh=new We;kh.set(-1,0,0,0,1,0,0,0,1);function xv(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jl(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,T,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===dn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===dn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),T=M.envMap,E=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(E)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===dn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _v(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){let E=T.program;i.uniformBlockBinding(M,E)}function c(M,T){let E=s[M.id];E===void 0&&(g(M),E=u(M),s[M.id]=E,M.addEventListener("dispose",m));let I=T.program;i.updateUBOMapping(M,I);let A=e.render.frame;r[M.id]!==A&&(h(M),r[M.id]=A)}function u(M){let T=d();M.__bindingPointIndex=T;let E=n.createBuffer(),I=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,I,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,T,E),E}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return Be("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){let T=s[M.id],E=M.uniforms,I=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let A=0,D=E.length;A<D;A++){let x=Array.isArray(E[A])?E[A]:[E[A]];for(let b=0,P=x.length;b<P;b++){let S=x[b];if(f(S,A,b,I)===!0){let R=S.__offset,z=Array.isArray(S.value)?S.value:[S.value],U=0;for(let L=0;L<z.length;L++){let H=z[L],G=_(H);typeof H=="number"||typeof H=="boolean"?(S.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,R+U,S.__data)):H.isMatrix3?(S.__data[0]=H.elements[0],S.__data[1]=H.elements[1],S.__data[2]=H.elements[2],S.__data[3]=0,S.__data[4]=H.elements[3],S.__data[5]=H.elements[4],S.__data[6]=H.elements[5],S.__data[7]=0,S.__data[8]=H.elements[6],S.__data[9]=H.elements[7],S.__data[10]=H.elements[8],S.__data[11]=0):ArrayBuffer.isView(H)?S.__data.set(new H.constructor(H.buffer,H.byteOffset,S.__data.length)):(H.toArray(S.__data,U),U+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,E,I){let A=M.value,D=T+"_"+E;if(I[D]===void 0)return typeof A=="number"||typeof A=="boolean"?I[D]=A:ArrayBuffer.isView(A)?I[D]=A.slice():I[D]=A.clone(),!0;{let x=I[D];if(typeof A=="number"||typeof A=="boolean"){if(x!==A)return I[D]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(x.equals(A)===!1)return x.copy(A),!0}}return!1}function g(M){let T=M.uniforms,E=0,I=16;for(let D=0,x=T.length;D<x;D++){let b=Array.isArray(T[D])?T[D]:[T[D]];for(let P=0,S=b.length;P<S;P++){let R=b[P],z=Array.isArray(R.value)?R.value:[R.value];for(let U=0,L=z.length;U<L;U++){let H=z[U],G=_(H),ie=E%I,oe=ie%G.boundary,ue=ie+oe;E+=oe,ue!==0&&I-ue<G.storage&&(E+=I-ue),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=E,E+=G.storage}}}let A=E%I;return A>0&&(E+=I-A),M.__size=E,M.__cache={},this}function _(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",M),T}function m(M){let T=M.target;T.removeEventListener("dispose",m);let E=a.indexOf(T.__bindingPointIndex);a.splice(E,1),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Mv(){return $n===null&&($n=new ns(yv,16,16,Oi,tn),$n.name="DFG_LUT",$n.minFilter=tt,$n.magFilter=tt,$n.wrapS=hn,$n.wrapT=hn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Bo=class{constructor(e={}){let{canvas:t=ah(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([Qa,ja,Ka]),p=new Set([fn,wn,Us,Bs,Ja,$a]),M=new Uint32Array(4),T=new Int32Array(4),E=new C,I=null,A=null,D=[],x=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,S=!1,R=null;this._outputColorSpace=an;let z=0,U=0,L=null,H=-1,G=null,ie=new rt,oe=new rt,ue=null,Z=new vt(0),J=0,ve=t.width,xe=t.height,ce=1,O=null,te=null,ne=new rt(0,0,ve,xe),we=new rt(0,0,ve,xe),Me=!1,_e=new hr,et=!1,Ue=!1,Je=new _t,ut=new C,Ve=new rt,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function en(){return L===null?ce:1}let N=i;function Dt(y,B){return t.getContext(y,B)}try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"184"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),N===null){let B="webgl2";if(N=Dt(B,y),N===null)throw Dt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw Be("WebGLRenderer: "+y.message),y}let Ke,gt,ye,Et,w,v,V,j,ae,he,ge,$,ee,Ee,Ce,pe,de,Ge,$e,ft,F,fe,K;function Ae(){Ke=new R0(N),Ke.init(),F=new pv(N,Ke),gt=new y0(N,Ke,e,F),ye=new dv(N,Ke),gt.reversedDepthBuffer&&h&&ye.buffers.depth.setReversed(!0),Et=new I0(N),w=new jg,v=new fv(N,Ke,ye,w,gt,F,Et),V=new A0(P),j=new Nf(N),fe=new x0(N,j),ae=new C0(N,j,Et,fe),he=new L0(N,ae,j,fe,Et),Ge=new D0(N,gt,v),Ce=new M0(w),ge=new Kg(P,V,Ke,gt,fe,Ce),$=new xv(P,w),ee=new ev,Ee=new av(Ke),de=new v0(P,V,ye,he,g,l),pe=new hv(P,he,gt),K=new _v(N,Et,gt,ye),$e=new _0(N,Ke,Et),ft=new P0(N,Ke,Et),Et.programs=ge.programs,P.capabilities=gt,P.extensions=Ke,P.properties=w,P.renderLists=ee,P.shadowMap=pe,P.state=ye,P.info=Et}Ae(),_!==fn&&(b=new N0(_,t.width,t.height,s,r));let me=new Mc(P,N);this.xr=me,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Ke.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ke.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(y){y!==void 0&&(ce=y,this.setSize(ve,xe,!1))},this.getSize=function(y){return y.set(ve,xe)},this.setSize=function(y,B,Y=!0){if(me.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=y,xe=B,t.width=Math.floor(y*ce),t.height=Math.floor(B*ce),Y===!0&&(t.style.width=y+"px",t.style.height=B+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,y,B)},this.getDrawingBufferSize=function(y){return y.set(ve*ce,xe*ce).floor()},this.setDrawingBufferSize=function(y,B,Y){ve=y,xe=B,ce=Y,t.width=Math.floor(y*Y),t.height=Math.floor(B*Y),this.setViewport(0,0,y,B)},this.setEffects=function(y){if(_===fn){Be("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let B=0;B<y.length;B++)if(y[B].isOutputPass===!0){Ne("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ie)},this.getViewport=function(y){return y.copy(ne)},this.setViewport=function(y,B,Y,W){y.isVector4?ne.set(y.x,y.y,y.z,y.w):ne.set(y,B,Y,W),ye.viewport(ie.copy(ne).multiplyScalar(ce).round())},this.getScissor=function(y){return y.copy(we)},this.setScissor=function(y,B,Y,W){y.isVector4?we.set(y.x,y.y,y.z,y.w):we.set(y,B,Y,W),ye.scissor(oe.copy(we).multiplyScalar(ce).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(y){ye.setScissorTest(Me=y)},this.setOpaqueSort=function(y){O=y},this.setTransparentSort=function(y){te=y},this.getClearColor=function(y){return y.copy(de.getClearColor())},this.setClearColor=function(){de.setClearColor(...arguments)},this.getClearAlpha=function(){return de.getClearAlpha()},this.setClearAlpha=function(){de.setClearAlpha(...arguments)},this.clear=function(y=!0,B=!0,Y=!0){let W=0;if(y){let X=!1;if(L!==null){let Te=L.texture.format;X=m.has(Te)}if(X){let Te=L.texture.type,Pe=p.has(Te),be=de.getClearColor(),Ie=de.getClearAlpha(),Le=be.r,Ze=be.g,Qe=be.b;Pe?(M[0]=Le,M[1]=Ze,M[2]=Qe,M[3]=Ie,N.clearBufferuiv(N.COLOR,0,M)):(T[0]=Le,T[1]=Ze,T[2]=Qe,T[3]=Ie,N.clearBufferiv(N.COLOR,0,T))}else W|=N.COLOR_BUFFER_BIT}B&&(W|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),R=y},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),de.dispose(),ee.dispose(),Ee.dispose(),w.dispose(),V.dispose(),he.dispose(),fe.dispose(),K.dispose(),ge.dispose(),me.dispose(),me.removeEventListener("sessionstart",tu),me.removeEventListener("sessionend",nu),Gi.stop()};function re(y){y.preventDefault(),$l("WebGLRenderer: Context Lost."),S=!0}function De(){$l("WebGLRenderer: Context Restored."),S=!1;let y=Et.autoReset,B=pe.enabled,Y=pe.autoUpdate,W=pe.needsUpdate,X=pe.type;Ae(),Et.autoReset=y,pe.enabled=B,pe.autoUpdate=Y,pe.needsUpdate=W,pe.type=X}function Ye(y){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Ht(y){let B=y.target;B.removeEventListener("dispose",Ht),bt(B)}function bt(y){ei(y),w.remove(y)}function ei(y){let B=w.get(y).programs;B!==void 0&&(B.forEach(function(Y){ge.releaseProgram(Y)}),y.isShaderMaterial&&ge.releaseShaderCache(y))}this.renderBufferDirect=function(y,B,Y,W,X,Te){B===null&&(B=Pt);let Pe=X.isMesh&&X.matrixWorld.determinant()<0,be=Pd(y,B,Y,W,X);ye.setMaterial(W,Pe);let Ie=Y.index,Le=1;if(W.wireframe===!0){if(Ie=ae.getWireframeAttribute(Y),Ie===void 0)return;Le=2}let Ze=Y.drawRange,Qe=Y.attributes.position,Fe=Ze.start*Le,wt=(Ze.start+Ze.count)*Le;Te!==null&&(Fe=Math.max(Fe,Te.start*Le),wt=Math.min(wt,(Te.start+Te.count)*Le)),Ie!==null?(Fe=Math.max(Fe,0),wt=Math.min(wt,Ie.count)):Qe!=null&&(Fe=Math.max(Fe,0),wt=Math.min(wt,Qe.count));let Gt=wt-Fe;if(Gt<0||Gt===1/0)return;fe.setup(X,W,be,Y,Ie);let Vt,At=$e;if(Ie!==null&&(Vt=j.get(Ie),At=ft,At.setIndex(Vt)),X.isMesh)W.wireframe===!0?(ye.setLineWidth(W.wireframeLinewidth*en()),At.setMode(N.LINES)):At.setMode(N.TRIANGLES);else if(X.isLine){let nn=W.linewidth;nn===void 0&&(nn=1),ye.setLineWidth(nn*en()),X.isLineSegments?At.setMode(N.LINES):X.isLineLoop?At.setMode(N.LINE_LOOP):At.setMode(N.LINE_STRIP)}else X.isPoints?At.setMode(N.POINTS):X.isSprite&&At.setMode(N.TRIANGLES);if(X.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))At.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let nn=X._multiDrawStarts,Re=X._multiDrawCounts,_n=X._multiDrawCount,ht=Ie?j.get(Ie).bytesPerElement:1,An=w.get(W).currentProgram.getUniforms();for(let kn=0;kn<_n;kn++)An.setValue(N,"_gl_DrawID",kn),At.render(nn[kn]/ht,Re[kn])}else if(X.isInstancedMesh)At.renderInstances(Fe,Gt,X.count);else if(Y.isInstancedBufferGeometry){let nn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Re=Math.min(Y.instanceCount,nn);At.renderInstances(Fe,Gt,Re)}else At.render(Fe,Gt)};function Vn(y,B,Y){y.transparent===!0&&y.side===Ut&&y.forceSinglePass===!1?(y.side=dn,y.needsUpdate=!0,qr(y,B,Y),y.side=li,y.needsUpdate=!0,qr(y,B,Y),y.side=Ut):qr(y,B,Y)}this.compile=function(y,B,Y=null){Y===null&&(Y=y),A=Ee.get(Y),A.init(B),x.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),y!==Y&&y.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights();let W=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Te=X.material;if(Te)if(Array.isArray(Te))for(let Pe=0;Pe<Te.length;Pe++){let be=Te[Pe];Vn(be,Y,X),W.add(be)}else Vn(Te,Y,X),W.add(Te)}),A=x.pop(),W},this.compileAsync=function(y,B,Y=null){let W=this.compile(y,B,Y);return new Promise(X=>{function Te(){if(W.forEach(function(Pe){w.get(Pe).currentProgram.isReady()&&W.delete(Pe)}),W.size===0){X(y);return}setTimeout(Te,10)}Ke.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let jo=null;function Rd(y){jo&&jo(y)}function tu(){Gi.stop()}function nu(){Gi.start()}let Gi=new Nh;Gi.setAnimationLoop(Rd),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(y){jo=y,me.setAnimationLoop(y),y===null?Gi.stop():Gi.start()},me.addEventListener("sessionstart",tu),me.addEventListener("sessionend",nu),this.render=function(y,B){if(B!==void 0&&B.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;R!==null&&R.renderStart(y,B);let Y=me.enabled===!0&&me.isPresenting===!0,W=b!==null&&(L===null||Y)&&b.begin(P,L);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(B),B=me.getCamera()),y.isScene===!0&&y.onBeforeRender(P,y,B,L),A=Ee.get(y,x.length),A.init(B),A.state.textureUnits=v.getTextureUnits(),x.push(A),Je.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),_e.setFromProjectionMatrix(Je,Fn,B.reversedDepth),Ue=this.localClippingEnabled,et=Ce.init(this.clippingPlanes,Ue),I=ee.get(y,D.length),I.init(),D.push(I),me.enabled===!0&&me.isPresenting===!0){let Pe=P.xr.getDepthSensingMesh();Pe!==null&&Qo(Pe,B,-1/0,P.sortObjects)}Qo(y,B,0,P.sortObjects),I.finish(),P.sortObjects===!0&&I.sort(O,te),It=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,It&&de.addToRenderList(I,y),this.info.render.frame++,et===!0&&Ce.beginShadows();let X=A.state.shadowsArray;if(pe.render(X,y,B),et===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),(W&&b.hasRenderPass())===!1){let Pe=I.opaque,be=I.transmissive;if(A.setupLights(),B.isArrayCamera){let Ie=B.cameras;if(be.length>0)for(let Le=0,Ze=Ie.length;Le<Ze;Le++){let Qe=Ie[Le];su(Pe,be,y,Qe)}It&&de.render(y);for(let Le=0,Ze=Ie.length;Le<Ze;Le++){let Qe=Ie[Le];iu(I,y,Qe,Qe.viewport)}}else be.length>0&&su(Pe,be,y,B),It&&de.render(y),iu(I,y,B)}L!==null&&U===0&&(v.updateMultisampleRenderTarget(L),v.updateRenderTargetMipmap(L)),W&&b.end(P),y.isScene===!0&&y.onAfterRender(P,y,B),fe.resetDefaultState(),H=-1,G=null,x.pop(),x.length>0?(A=x[x.length-1],v.setTextureUnits(A.state.textureUnits),et===!0&&Ce.setGlobalState(P.clippingPlanes,A.state.camera)):A=null,D.pop(),D.length>0?I=D[D.length-1]:I=null,R!==null&&R.renderEnd()};function Qo(y,B,Y,W){if(y.visible===!1)return;if(y.layers.test(B.layers)){if(y.isGroup)Y=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(B);else if(y.isLightProbeGrid)A.pushLightProbeGrid(y);else if(y.isLight)A.pushLight(y),y.castShadow&&A.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||_e.intersectsSprite(y)){W&&Ve.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Je);let Pe=he.update(y),be=y.material;be.visible&&I.push(y,Pe,be,Y,Ve.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||_e.intersectsObject(y))){let Pe=he.update(y),be=y.material;if(W&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ve.copy(y.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ve.copy(Pe.boundingSphere.center)),Ve.applyMatrix4(y.matrixWorld).applyMatrix4(Je)),Array.isArray(be)){let Ie=Pe.groups;for(let Le=0,Ze=Ie.length;Le<Ze;Le++){let Qe=Ie[Le],Fe=be[Qe.materialIndex];Fe&&Fe.visible&&I.push(y,Pe,Fe,Y,Ve.z,Qe)}}else be.visible&&I.push(y,Pe,be,Y,Ve.z,null)}}let Te=y.children;for(let Pe=0,be=Te.length;Pe<be;Pe++)Qo(Te[Pe],B,Y,W)}function iu(y,B,Y,W){let{opaque:X,transmissive:Te,transparent:Pe}=y;A.setupLightsView(Y),et===!0&&Ce.setGlobalState(P.clippingPlanes,Y),W&&ye.viewport(ie.copy(W)),X.length>0&&Xr(X,B,Y),Te.length>0&&Xr(Te,B,Y),Pe.length>0&&Xr(Pe,B,Y),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function su(y,B,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){let Fe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new kt(1,1,{generateMipmaps:!0,type:Fe?tn:fn,minFilter:bn,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace})}let Te=A.state.transmissionRenderTarget[W.id],Pe=W.viewport||ie;Te.setSize(Pe.z*P.transmissionResolutionScale,Pe.w*P.transmissionResolutionScale);let be=P.getRenderTarget(),Ie=P.getActiveCubeFace(),Le=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(Z),J=P.getClearAlpha(),J<1&&P.setClearColor(16777215,.5),P.clear(),It&&de.render(Y);let Ze=P.toneMapping;P.toneMapping=Un;let Qe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),et===!0&&Ce.setGlobalState(P.clippingPlanes,W),Xr(y,Y,W),v.updateMultisampleRenderTarget(Te),v.updateRenderTargetMipmap(Te),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let wt=0,Gt=B.length;wt<Gt;wt++){let Vt=B[wt],{object:At,geometry:nn,material:Re,group:_n}=Vt;if(Re.side===Ut&&At.layers.test(W.layers)){let ht=Re.side;Re.side=dn,Re.needsUpdate=!0,ru(At,Y,W,nn,Re,_n),Re.side=ht,Re.needsUpdate=!0,Fe=!0}}Fe===!0&&(v.updateMultisampleRenderTarget(Te),v.updateRenderTargetMipmap(Te))}P.setRenderTarget(be,Ie,Le),P.setClearColor(Z,J),Qe!==void 0&&(W.viewport=Qe),P.toneMapping=Ze}function Xr(y,B,Y){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,Te=y.length;X<Te;X++){let Pe=y[X],{object:be,geometry:Ie,group:Le}=Pe,Ze=Pe.material;Ze.allowOverride===!0&&W!==null&&(Ze=W),be.layers.test(Y.layers)&&ru(be,B,Y,Ie,Ze,Le)}}function ru(y,B,Y,W,X,Te){y.onBeforeRender(P,B,Y,W,X,Te),y.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(P,B,Y,W,y,Te),X.transparent===!0&&X.side===Ut&&X.forceSinglePass===!1?(X.side=dn,X.needsUpdate=!0,P.renderBufferDirect(Y,B,W,X,y,Te),X.side=li,X.needsUpdate=!0,P.renderBufferDirect(Y,B,W,X,y,Te),X.side=Ut):P.renderBufferDirect(Y,B,W,X,y,Te),y.onAfterRender(P,B,Y,W,X,Te)}function qr(y,B,Y){B.isScene!==!0&&(B=Pt);let W=w.get(y),X=A.state.lights,Te=A.state.shadowsArray,Pe=X.state.version,be=ge.getParameters(y,X.state,Te,B,Y,A.state.lightProbeGridArray),Ie=ge.getProgramCacheKey(be),Le=W.programs;W.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Ze=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;W.envMap=V.get(y.envMap||W.environment,Ze),W.envMapRotation=W.environment!==null&&y.envMap===null?B.environmentRotation:y.envMapRotation,Le===void 0&&(y.addEventListener("dispose",Ht),Le=new Map,W.programs=Le);let Qe=Le.get(Ie);if(Qe!==void 0){if(W.currentProgram===Qe&&W.lightsStateVersion===Pe)return ou(y,be),Qe}else be.uniforms=ge.getUniforms(y),R!==null&&y.isNodeMaterial&&R.build(y,Y,be),y.onBeforeCompile(be,P),Qe=ge.acquireProgram(be,Ie),Le.set(Ie,Qe),W.uniforms=be.uniforms;let Fe=W.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Fe.clippingPlanes=Ce.uniform),ou(y,be),W.needsLights=Dd(y),W.lightsStateVersion=Pe,W.needsLights&&(Fe.ambientLightColor.value=X.state.ambient,Fe.lightProbe.value=X.state.probe,Fe.directionalLights.value=X.state.directional,Fe.directionalLightShadows.value=X.state.directionalShadow,Fe.spotLights.value=X.state.spot,Fe.spotLightShadows.value=X.state.spotShadow,Fe.rectAreaLights.value=X.state.rectArea,Fe.ltc_1.value=X.state.rectAreaLTC1,Fe.ltc_2.value=X.state.rectAreaLTC2,Fe.pointLights.value=X.state.point,Fe.pointLightShadows.value=X.state.pointShadow,Fe.hemisphereLights.value=X.state.hemi,Fe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Fe.spotLightMatrix.value=X.state.spotLightMatrix,Fe.spotLightMap.value=X.state.spotLightMap,Fe.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=A.state.lightProbeGridArray.length>0,W.currentProgram=Qe,W.uniformsList=null,Qe}function au(y){if(y.uniformsList===null){let B=y.currentProgram.getUniforms();y.uniformsList=ks.seqWithValue(B.seq,y.uniforms)}return y.uniformsList}function ou(y,B){let Y=w.get(y);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Cd(y,B){if(y.length===0)return null;if(y.length===1)return y[0].texture!==null?y[0]:null;E.setFromMatrixPosition(B.matrixWorld);for(let Y=0,W=y.length;Y<W;Y++){let X=y[Y];if(X.texture!==null&&X.boundingBox.containsPoint(E))return X}return null}function Pd(y,B,Y,W,X){B.isScene!==!0&&(B=Pt),v.resetTextureUnits();let Te=B.fog,Pe=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,be=L===null?P.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:st.workingColorSpace,Ie=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=V.get(W.envMap||Pe,Ie),Ze=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Fe=!!Y.morphAttributes.position,wt=!!Y.morphAttributes.normal,Gt=!!Y.morphAttributes.color,Vt=Un;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Vt=P.toneMapping);let At=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nn=At!==void 0?At.length:0,Re=w.get(W),_n=A.state.lights;if(et===!0&&(Ue===!0||y!==G)){let Ct=y===G&&W.id===H;Ce.setState(W,y,Ct)}let ht=!1;W.version===Re.__version?(Re.needsLights&&Re.lightsStateVersion!==_n.state.version||Re.outputColorSpace!==be||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==Le||W.fog===!0&&Re.fog!==Te||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Ce.numPlanes||Re.numIntersection!==Ce.numIntersection)||Re.vertexAlphas!==Ze||Re.vertexTangents!==Qe||Re.morphTargets!==Fe||Re.morphNormals!==wt||Re.morphColors!==Gt||Re.toneMapping!==Vt||Re.morphTargetsCount!==nn||!!Re.lightProbeGrid!=A.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Re.__version=W.version);let An=Re.currentProgram;ht===!0&&(An=qr(W,B,X),R&&W.isNodeMaterial&&R.onUpdateProgram(W,An,Re));let kn=!1,vi=!1,us=!1,Rt=An.getUniforms(),Wt=Re.uniforms;if(ye.useProgram(An.program)&&(kn=!0,vi=!0,us=!0),W.id!==H&&(H=W.id,vi=!0),Re.needsLights){let Ct=Cd(A.state.lightProbeGridArray,X);Re.lightProbeGrid!==Ct&&(Re.lightProbeGrid=Ct,vi=!0)}if(kn||G!==y){ye.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Rt.setValue(N,"projectionMatrix",y.projectionMatrix),Rt.setValue(N,"viewMatrix",y.matrixWorldInverse);let _i=Rt.map.cameraPosition;_i!==void 0&&_i.setValue(N,ut.setFromMatrixPosition(y.matrixWorld)),gt.logarithmicDepthBuffer&&Rt.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Rt.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),G!==y&&(G=y,vi=!0,us=!0)}if(Re.needsLights&&(_n.state.directionalShadowMap.length>0&&Rt.setValue(N,"directionalShadowMap",_n.state.directionalShadowMap,v),_n.state.spotShadowMap.length>0&&Rt.setValue(N,"spotShadowMap",_n.state.spotShadowMap,v),_n.state.pointShadowMap.length>0&&Rt.setValue(N,"pointShadowMap",_n.state.pointShadowMap,v)),X.isSkinnedMesh){Rt.setOptional(N,X,"bindMatrix"),Rt.setOptional(N,X,"bindMatrixInverse");let Ct=X.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),Rt.setValue(N,"boneTexture",Ct.boneTexture,v))}X.isBatchedMesh&&(Rt.setOptional(N,X,"batchingTexture"),Rt.setValue(N,"batchingTexture",X._matricesTexture,v),Rt.setOptional(N,X,"batchingIdTexture"),Rt.setValue(N,"batchingIdTexture",X._indirectTexture,v),Rt.setOptional(N,X,"batchingColorTexture"),X._colorsTexture!==null&&Rt.setValue(N,"batchingColorTexture",X._colorsTexture,v));let xi=Y.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&Ge.update(X,Y,An),(vi||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,Rt.setValue(N,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(Wt.envMapIntensity.value=B.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=Mv()),vi){if(Rt.setValue(N,"toneMappingExposure",P.toneMappingExposure),Re.needsLights&&Id(Wt,us),Te&&W.fog===!0&&$.refreshFogUniforms(Wt,Te),$.refreshMaterialUniforms(Wt,W,ce,xe,A.state.transmissionRenderTarget[y.id]),Re.needsLights&&Re.lightProbeGrid){let Ct=Re.lightProbeGrid;Wt.probesSH.value=Ct.texture,Wt.probesMin.value.copy(Ct.boundingBox.min),Wt.probesMax.value.copy(Ct.boundingBox.max),Wt.probesResolution.value.copy(Ct.resolution)}ks.upload(N,au(Re),Wt,v)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ks.upload(N,au(Re),Wt,v),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Rt.setValue(N,"center",X.center),Rt.setValue(N,"modelViewMatrix",X.modelViewMatrix),Rt.setValue(N,"normalMatrix",X.normalMatrix),Rt.setValue(N,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Ct=W.uniformsGroups;for(let _i=0,hs=Ct.length;_i<hs;_i++){let lu=Ct[_i];K.update(lu,An),K.bind(lu,An)}}return An}function Id(y,B){y.ambientLightColor.needsUpdate=B,y.lightProbe.needsUpdate=B,y.directionalLights.needsUpdate=B,y.directionalLightShadows.needsUpdate=B,y.pointLights.needsUpdate=B,y.pointLightShadows.needsUpdate=B,y.spotLights.needsUpdate=B,y.spotLightShadows.needsUpdate=B,y.rectAreaLights.needsUpdate=B,y.hemisphereLights.needsUpdate=B}function Dd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(y,B,Y){let W=w.get(y);W.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),w.get(y.texture).__webglTexture=B,w.get(y.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,B){let Y=w.get(y);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0};let Ld=N.createFramebuffer();this.setRenderTarget=function(y,B=0,Y=0){L=y,z=B,U=Y;let W=null,X=!1,Te=!1;if(y){let be=w.get(y);if(be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),ie.copy(y.viewport),oe.copy(y.scissor),ue=y.scissorTest,ye.viewport(ie),ye.scissor(oe),ye.setScissorTest(ue),H=-1;return}else if(be.__webglFramebuffer===void 0)v.setupRenderTarget(y);else if(be.__hasExternalTextures)v.rebindTextures(y,w.get(y.texture).__webglTexture,w.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ze=y.depthTexture;if(be.__boundDepthTexture!==Ze){if(Ze!==null&&w.has(Ze)&&(y.width!==Ze.image.width||y.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(y)}}let Ie=y.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Te=!0);let Le=w.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Le[B])?W=Le[B][Y]:W=Le[B],X=!0):y.samples>0&&v.useMultisampledRTT(y)===!1?W=w.get(y).__webglMultisampledFramebuffer:Array.isArray(Le)?W=Le[Y]:W=Le,ie.copy(y.viewport),oe.copy(y.scissor),ue=y.scissorTest}else ie.copy(ne).multiplyScalar(ce).floor(),oe.copy(we).multiplyScalar(ce).floor(),ue=Me;if(Y!==0&&(W=Ld),ye.bindFramebuffer(N.FRAMEBUFFER,W)&&ye.drawBuffers(y,W),ye.viewport(ie),ye.scissor(oe),ye.setScissorTest(ue),X){let be=w.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,be.__webglTexture,Y)}else if(Te){let be=B;for(let Ie=0;Ie<y.textures.length;Ie++){let Le=w.get(y.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,Le.__webglTexture,Y,be)}}else if(y!==null&&Y!==0){let be=w.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,Y)}H=-1},this.readRenderTargetPixels=function(y,B,Y,W,X,Te,Pe,be=0){if(!(y&&y.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=w.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Ie){ye.bindFramebuffer(N.FRAMEBUFFER,Ie);try{let Le=y.textures[be],Ze=Le.format,Qe=Le.type;if(y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be),!gt.textureFormatReadable(Ze)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Qe)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=y.width-W&&Y>=0&&Y<=y.height-X&&N.readPixels(B,Y,W,X,F.convert(Ze),F.convert(Qe),Te)}finally{let Le=L!==null?w.get(L).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(y,B,Y,W,X,Te,Pe,be=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=w.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Pe!==void 0&&(Ie=Ie[Pe]),Ie)if(B>=0&&B<=y.width-W&&Y>=0&&Y<=y.height-X){ye.bindFramebuffer(N.FRAMEBUFFER,Ie);let Le=y.textures[be],Ze=Le.format,Qe=Le.type;if(y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+be),!gt.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.bufferData(N.PIXEL_PACK_BUFFER,Te.byteLength,N.STREAM_READ),N.readPixels(B,Y,W,X,F.convert(Ze),F.convert(Qe),0);let wt=L!==null?w.get(L).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,wt);let Gt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lh(N,Gt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Fe),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Te),N.deleteBuffer(Fe),N.deleteSync(Gt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,B=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(y.image.width*W),Te=Math.floor(y.image.height*W),Pe=B!==null?B.x:0,be=B!==null?B.y:0;v.setTexture2D(y,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,Pe,be,X,Te),ye.unbindTexture()};let Fd=N.createFramebuffer(),Nd=N.createFramebuffer();this.copyTextureToTexture=function(y,B,Y=null,W=null,X=0,Te=0){let Pe,be,Ie,Le,Ze,Qe,Fe,wt,Gt,Vt=y.isCompressedTexture?y.mipmaps[Te]:y.image;if(Y!==null)Pe=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Le=Y.min.x,Ze=Y.min.y,Qe=Y.isBox3?Y.min.z:0;else{let Wt=Math.pow(2,-X);Pe=Math.floor(Vt.width*Wt),be=Math.floor(Vt.height*Wt),y.isDataArrayTexture?Ie=Vt.depth:y.isData3DTexture?Ie=Math.floor(Vt.depth*Wt):Ie=1,Le=0,Ze=0,Qe=0}W!==null?(Fe=W.x,wt=W.y,Gt=W.z):(Fe=0,wt=0,Gt=0);let At=F.convert(B.format),nn=F.convert(B.type),Re;B.isData3DTexture?(v.setTexture3D(B,0),Re=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(v.setTexture2DArray(B,0),Re=N.TEXTURE_2D_ARRAY):(v.setTexture2D(B,0),Re=N.TEXTURE_2D),ye.activeTexture(N.TEXTURE0),ye.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let _n=ye.getParameter(N.UNPACK_ROW_LENGTH),ht=ye.getParameter(N.UNPACK_IMAGE_HEIGHT),An=ye.getParameter(N.UNPACK_SKIP_PIXELS),kn=ye.getParameter(N.UNPACK_SKIP_ROWS),vi=ye.getParameter(N.UNPACK_SKIP_IMAGES);ye.pixelStorei(N.UNPACK_ROW_LENGTH,Vt.width),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vt.height),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,Qe);let us=y.isDataArrayTexture||y.isData3DTexture,Rt=B.isDataArrayTexture||B.isData3DTexture;if(y.isDepthTexture){let Wt=w.get(y),xi=w.get(B),Ct=w.get(Wt.__renderTarget),_i=w.get(xi.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Ct.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let hs=0;hs<Ie;hs++)us&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(y).__webglTexture,X,Qe+hs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,w.get(B).__webglTexture,Te,Gt+hs)),N.blitFramebuffer(Le,Ze,Pe,be,Fe,wt,Pe,be,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||w.has(y)){let Wt=w.get(y),xi=w.get(B);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Fd),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Nd);for(let Ct=0;Ct<Ie;Ct++)us?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.__webglTexture,X,Qe+Ct):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,X),Rt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xi.__webglTexture,Te,Gt+Ct):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xi.__webglTexture,Te),X!==0?N.blitFramebuffer(Le,Ze,Pe,be,Fe,wt,Pe,be,N.COLOR_BUFFER_BIT,N.NEAREST):Rt?N.copyTexSubImage3D(Re,Te,Fe,wt,Gt+Ct,Le,Ze,Pe,be):N.copyTexSubImage2D(Re,Te,Fe,wt,Le,Ze,Pe,be);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rt?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Re,Te,Fe,wt,Gt,Pe,be,Ie,At,nn,Vt.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Re,Te,Fe,wt,Gt,Pe,be,Ie,At,Vt.data):N.texSubImage3D(Re,Te,Fe,wt,Gt,Pe,be,Ie,At,nn,Vt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Te,Fe,wt,Pe,be,At,nn,Vt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Te,Fe,wt,Vt.width,Vt.height,At,Vt.data):N.texSubImage2D(N.TEXTURE_2D,Te,Fe,wt,Pe,be,At,nn,Vt);ye.pixelStorei(N.UNPACK_ROW_LENGTH,_n),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ht),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,An),ye.pixelStorei(N.UNPACK_SKIP_ROWS,kn),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,vi),Te===0&&B.generateMipmaps&&N.generateMipmap(Re),ye.unbindTexture()},this.initRenderTarget=function(y){w.get(y).__webglFramebuffer===void 0&&v.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?v.setTextureCube(y,0):y.isData3DTexture?v.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?v.setTexture2DArray(y,0):v.setTexture2D(y,0),ye.unbindTexture()},this.resetState=function(){z=0,U=0,L=null,ye.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var lt=n=>document.getElementById(n),ze=(n,e,t)=>Math.min(t,Math.max(e,n)),Oe=(n,e,t)=>n+(e-n)*t,pt=(n,e,t)=>{let i=ze((t-n)/(e-n),0,1);return i*i*(3-2*i)},qs=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,bv=window.MEADOW_ASSETS||{},wv=window.MEADOW_BASE||"assets/",Vc=n=>bv[n]||wv+n;async function td(n){let e=await fetch(Vc(n));if(!e.ok)throw new Error("missing "+n);return new Uint8Array(await e.arrayBuffer())}async function Ac(n){return JSON.parse(new TextDecoder().decode(await td(n)))}async function Tv(n){let e=new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip")));return new Uint8Array(await e.arrayBuffer())}async function Pn(n){let e=new Image,t=new Promise((i,s)=>{e.onload=()=>i(e),e.onerror=s});return e.src=Vc(n),t}function ui(n,e,t={}){let i=new Yt(n);return i.colorSpace=e?an:Tn,i.wrapS=i.wrapT=t.clamp?hn:Ki,i.anisotropy=t.aniso||4,i.minFilter=bn,i.generateMipmaps=!0,i.needsUpdate=!0,i}function Ev(n){let e=(n&32768)>>15,t=(n&31744)>>10,i=n&1023;return t===0?(e?-1:1)*Math.pow(2,-14)*(i/1024):t===31?i?NaN:(e?-1:1)*(1/0):(e?-1:1)*Math.pow(2,t-15)*(1+i/1024)}var Rc={start:0,scroll:!0,scrollSpeed:1,exposure:1,warmth:0,sunSize:3,sunGlow:1,rays:1,haze:1,stars:1,nightSky:1,meteors:1,moonSize:1,grassHeight:1,grassDensity:1,bladeColor:"#405e2b",tipColor:"#5f793b",dryColor:"#7c7452",dry:.08,wind:1,windDir:51.5,flowers:1,tree:!0,treeX:15.5,treeZ:-31,treeScale:1,treeTurn:0,leafTint:"#e7efdd",barkTint:"#f6f1ec",sway:1,van:!0,vanX:.3,vanZ:-7.4,vanScale:1,vanTurn:0,lights:"auto",headColor:"#fff0d7",windowColor:"#ffd19b",lightPower:1,birds:6,squirrel:!0,swallows:!0,motes:!0,music:!0,musicVol:1,natureVol:1,camHeight:1.58,camYaw:0,camTilt:0,fov:47,intro:!0,brush:1,spring:1,cursor:!0,breath:"breathe in|hold|breathe out|rest",sitSeconds:60,season:"summer",weather:"clear",switcher:!0,rainAmount:1,snowAmount:1,leafFall:1,wildflowers:1,springBlade:"#467a24",springTip:"#8fb24a",autumnBlade:"#5a5626",autumnTip:"#b58f45",winterBlade:"#7d7156",winterTip:"#cbbb95",blossomColor:"#a782dc",autumnLeafA:"#e0a531",autumnLeafB:"#cf5a1f",autumnLeafC:"#8f341a",snowColor:"#f3f6fa",flowerA:"#f3c227",flowerB:"#f7f4ec",flowerC:"#9a78e2"},Q=Object.assign({},Rc,window.MEADOW_CONFIG||{}),kr=n=>{let e=parseInt(String(n).slice(1),16);return[e>>16&255,e>>8&255,e&255].map(t=>(t/=255,t<=.04045?t/12.92:Math.pow((t+.055)/1.055,2.4)))};function gi(n){return function(){n|=0,n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function fi(n,e){let t=Math.imul(n,374761393)+Math.imul(e,668265263);return t=Math.imul(t^t>>>13,1274126177),((t^t>>>16)>>>0)/4294967296}function Av(n,e){let t=Math.floor(n),i=Math.floor(e),s=n-t,r=e-i,a=s*s*(3-2*s),o=r*r*(3-2*r),l=fi(t,i),c=fi(t+1,i),u=fi(t,i+1),d=fi(t+1,i+1);return Oe(Oe(l,c,a),Oe(u,d,a),o)}function Qn(n,e,t=4){let i=0,s=.5,r=0;for(let a=0;a<t;a++)i+=s*Av(n,e),r+=s,n*=2.03,e*=2.03,s*=.5;return i/r}function Rv(n=256){let e=new Uint8Array(n*n*4),t=(s,r,a,o)=>{let l=Math.floor(s),c=Math.floor(r),u=s-l,d=r-c,h=u*u*(3-2*u),f=d*d*(3-2*d),g=(_,m)=>fi((_%a+a)%a+o*977,(m%a+a)%a+o*131);return Oe(Oe(g(l,c),g(l+1,c),h),Oe(g(l,c+1),g(l+1,c+1),h),f)};for(let s=0;s<4;s++)for(let r=0;r<n;r++)for(let a=0;a<n;a++){let o=0,l=.5,c=0,u=4;for(let d=0;d<5;d++)o+=l*t(a/n*u,r/n*u,u,s+d*7),c+=l,u*=2,l*=.5;e[(r*n+a)*4+s]=Math.round(o/c*255)}let i=new ns(e,n,n,pn);return i.wrapS=i.wrapT=Ki,i.minFilter=bn,i.magFilter=tt,i.generateMipmaps=!0,i.needsUpdate=!0,i}var ot={x:0,z:8},Gs={x:15.5,z:-31};function Nt(n,e){let t=.55*Math.sin(n*.043+.6)*Math.cos(e*.037-.4);t+=.9*(Qn(n*.018+11,e*.018-7,3)-.5);let i=n-Gs.x,s=e-Gs.z;t+=1.6*Math.exp(-(i*i+s*s)/1352),t+=-.012*(e-ot.z)*pt(0,60,ot.z-e);let r=Math.hypot(n-ot.x,e-ot.z),a=pt(140,620,r),o=Qn(n*.0021+3,e*.0021+9,5);return t+=a*(78*Math.pow(o,1.7)+4+16*Qn(n*.009-4,e*.009+2,3)),t}function Cv(n,e,t){let i=.3,s=n.y-(Nt(n.x,n.z)+t);for(let r=0;r<260;r++){let a=.05+i*.02,o=i+a,l=n.x+e.x*o,c=n.y+e.y*o,u=n.z+e.z*o,d=c-(Nt(l,u)+t);if(d<0){let h=i,f=o;for(let g=0;g<10;g++){let _=(h+f)/2;n.y+e.y*_-(Nt(n.x+e.x*_,n.z+e.z*_)+t)<0?f=_:h=_}return{x:n.x+e.x*f,y:n.y+e.y*f,z:n.z+e.z*f,t:f}}if(s=d,i=o,i>160)break}return null}var mt=`
#define PI 3.14159265
uniform float uTime;
uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uSH[9];
uniform sampler2D uSkyA; uniform sampler2D uSkyB; uniform float uSkyMix; uniform float uSkyDimA; uniform float uGainA; uniform float uGainB;
uniform sampler2D uNoise; uniform vec2 uWindDir; uniform float uWind;
uniform sampler2D uShadow; uniform mat4 uShadowMat; uniform float uShadowStr;
uniform float uFog; uniform vec3 uFogTint; uniform float uCloud;
uniform sampler2D uSim; uniform vec4 uSimRect;
uniform sampler2D uField; uniform vec4 uFieldRect;
uniform float uNight; uniform vec3 uNightFog;
uniform vec4 uHead; uniform vec4 uHead2; uniform vec3 uHeadDir; uniform vec3 uHeadDir2; uniform vec4 uVanGlow; uniform vec4 uVanPos; uniform vec3 uHeadCol; uniform vec3 uWinCol;
uniform sampler2D uSkyR; uniform sampler2D uSkyS; uniform float uWxMix; uniform float uOver; uniform vec3 uOverGain;
uniform vec4 uSeason; uniform float uSnow; uniform float uWet; uniform float uRain; uniform float uSnowFall; uniform vec3 uSnowCol;
uniform sampler2D uHeight; uniform vec4 uHeightRect; uniform vec2 uTreeXZ; uniform vec3 uSkyAvg;
vec3 decodeSky(vec3 e){ vec3 s = e*e; return s/max(vec3(1.0)-s, vec3(0.004)); }
float groundAt(vec2 xz){ return textureLod(uHeight, (xz - uHeightRect.xy)/uHeightRect.zw, 0.0).r; }
vec2 skyUV(vec3 d){
  float el = degrees(asin(clamp(d.y,-1.0,1.0)));
  float az = degrees(atan(d.x, -d.z));
  return vec2(clamp((az+100.0)/200.0, 0.001, 0.999), clamp((el+6.0)/96.0, 0.002, 0.998));
}

vec3 wxSky(vec2 uv, float lod){
  if (uWxMix < 0.001) return decodeSky(textureLod(uSkyR, uv, lod).rgb);
  if (uWxMix > 0.999) return decodeSky(textureLod(uSkyS, uv, lod).rgb);
  return mix(decodeSky(textureLod(uSkyR, uv, lod).rgb), decodeSky(textureLod(uSkyS, uv, lod).rgb), uWxMix);
}
vec3 skyRad(vec3 d){
  vec2 uv = skyUV(d);
  vec3 s = vec3(0.0);
  if (uOver < 0.999) s = mix(decodeSky(texture2D(uSkyA, uv).rgb)*uSkyDimA*uGainA, decodeSky(texture2D(uSkyB, uv).rgb)*uGainB, uSkyMix);
  if (uOver > 0.001) s = mix(s, wxSky(uv, 0.0)*uOverGain, uOver);
  return s;
}

uniform sampler2D uFogLUT;
vec3 fogColor(vec3 dir){
  float az = degrees(atan(dir.x, -dir.z));
  return textureLod(uFogLUT, vec2(clamp((az + 100.0)/200.0, 0.001, 0.999), 0.5), 0.0).rgb;
}
vec3 fogColorFull(vec3 dir){
  vec3 h = normalize(vec3(dir.x, 0.03, dir.z));
  vec2 uv = skyUV(h);
  vec3 f = vec3(0.0);
  if (uOver < 0.999) {
    f = mix(decodeSky(textureLod(uSkyA, uv, 4.0).rgb)*uSkyDimA*uGainA, decodeSky(textureLod(uSkyB, uv, 4.0).rgb)*uGainB, uSkyMix) * uFogTint;
    f = mix(f, uNightFog, uNight*0.85);
  }
  if (uOver > 0.001) f = mix(f, wxSky(uv, 4.0)*uOverGain, uOver);
  return f;
}
float fogAmount(vec3 wp){
  float d = length(wp - cameraPosition);
  float hf = exp(-max(wp.y - 2.0, 0.0) * 0.018);
  return (1.0 - exp(-d * uFog)) * mix(0.55, 1.0, hf);
}
vec3 shIrr(vec3 n){
  float x=n.x, y=n.y, z=n.z;
  vec3 r = 3.141593*0.282095*uSH[0]
    + 2.094395*0.488603*(uSH[1]*y + uSH[2]*z + uSH[3]*x)
    + 0.785398*(1.092548*(uSH[4]*x*y + uSH[5]*y*z + uSH[7]*x*z) + 0.315392*uSH[6]*(3.0*z*z-1.0) + 0.546274*uSH[8]*(x*x-y*y));
  return max(r, vec3(0.0));
}
float gustAt(vec2 xz){
  float n1 = textureLod(uNoise, xz*0.0105 - uWindDir*uTime*0.050, 0.0).r;
  float n2 = textureLod(uNoise, xz*0.036 - uWindDir*uTime*0.135 + 0.37, 0.0).g;
  return smoothstep(0.36, 0.80, n1*0.72 + n2*0.28);
}
float cloudAt(vec3 wp){
  if (uCloud <= 0.0) return 1.0;
  float n = textureLod(uNoise, wp.xz*0.0019 - uWindDir*uTime*0.0021 + vec2(0.31,0.77), 0.0).b;
  return 1.0 - uCloud*smoothstep(0.56, 0.70, n)*0.6;
}
float shadowAt(vec3 wp, float bias, float spread){
  vec4 sp = uShadowMat*vec4(wp,1.0);
  vec3 c = sp.xyz*0.5+0.5;
  if (c.x<0.0||c.x>1.0||c.y<0.0||c.y>1.0||c.z>1.0) return 1.0;
  vec2 ts = spread/vec2(textureSize(uShadow,0));
  float s = 0.0;
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2(-1.0,-1.0)*ts).r);
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 1.0,-1.0)*ts).r);
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2(-1.0, 1.0)*ts).r);
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 1.0, 1.0)*ts).r);
  s += step(c.z-bias, texture2D(uShadow, c.xy).r)*2.0;
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 0.0,-1.6)*ts).r);
  s += step(c.z-bias, texture2D(uShadow, c.xy + vec2( 0.0, 1.6)*ts).r);
  return mix(1.0, s/8.0, uShadowStr);
}
float shadow1(vec3 wp, float bias){
  vec4 sp = uShadowMat*vec4(wp,1.0);
  vec3 c = sp.xyz*0.5+0.5;
  if (c.x<0.0||c.x>1.0||c.y<0.0||c.y>1.0||c.z>1.0) return 1.0;
  return mix(1.0, step(c.z-bias, textureLod(uShadow, c.xy, 0.0).r), uShadowStr);
}
vec3 vanLights(vec3 alb, vec3 N, vec3 wp){
  vec3 c = vec3(0.0);
  if (uHead.w > 0.0) {
    for (int i = 0; i < 2; i++) {
      vec3 lp = i == 0 ? uHead.xyz : uHead2.xyz;
      vec3 hd = normalize(i == 0 ? uHeadDir : uHeadDir2);
      vec3 L = lp - wp; float d = length(L); L /= d;
      float ca = dot(-L, hd);
      float cone = smoothstep(0.9781, 0.9976, ca);
      float reach = smoothstep(15.0, 9.0, d);
      c += alb*uHeadCol*cone*reach*uHead.w/(0.6 + d*d*0.06)*(0.4 + 0.6*max(dot(N, L), 0.0));
    }
  }
  if (uVanGlow.w > 0.0) {
    vec3 L = uVanGlow.xyz - wp; float d = length(L); L /= d;
    c += alb*uWinCol*uVanGlow.w/(1.0 + d*d*0.9)*(0.4 + 0.6*max(dot(N, L), 0.0));
  }
  return c;
}
float vanShade(vec3 wp){
  if (uVanPos.w <= 0.0) return 1.0;
  float d = length((wp.xz - uVanPos.xy)*vec2(0.8, 1.25));
  return 1.0 - uVanPos.w*smoothstep(uVanPos.z, uVanPos.z*0.3, d);
}
vec3 sunLight(vec3 alb, vec3 N, vec3 V, float sh, float rough, float trans, vec3 tcol){
  vec3 L = uSunDir;
  float ndl = dot(N, L);
  float nl = max(ndl, 0.0);
  vec3 diff = alb*(1.0/PI)*nl;
  vec3 H = normalize(L+V);
  float ndh = max(dot(N,H),0.0), ndv = max(dot(N,V),0.02);
  float a = rough*rough, a2 = a*a, dd = ndh*ndh*(a2-1.0)+1.0;
  float D = a2/(PI*dd*dd);
  float k = a*0.5;
  float G = ndv/(ndv*(1.0-k)+k) * nl/(nl*(1.0-k)+k+1e-4);
  float F = 0.04 + 0.96*pow(1.0-max(dot(H,V),0.0), 5.0);
  vec3 spec = vec3(D*G*F/(4.0*ndv));
  float back = max(-ndl, 0.0);
  float fwd = pow(max(dot(-V, L), 0.0), 5.0);
  vec3 tr = tcol*(back*0.55 + fwd*1.5)*trans*(1.0/PI);
  return uSunCol*sh*(diff + spec + tr);
}
`,Jo=`
vec4 fieldAt(vec2 xz){
  vec2 uv = (xz - uFieldRect.xy)/uFieldRect.zw;
  return textureLod(uField, uv, 0.0);
}
vec2 windVec(vec2 xz, float rnd, out float g){
  g = fieldAt(xz).r;
  vec2 perp = vec2(-uWindDir.y, uWindDir.x);
  float sway = sin(uTime*(1.7+rnd*0.9) + rnd*6.283 + dot(xz, vec2(0.61,0.37)));
  float flick = sin(uTime*(5.3+rnd*2.0) + rnd*17.0);
  return uWindDir*uWind*(0.10 + 0.78*g + 0.06*sway) + perp*uWind*(sway*(0.05+0.10*g) + flick*0.025*g);
}
vec2 touchAt(vec2 xz){
  vec2 uv = (xz - uSimRect.xy)/uSimRect.zw;
  if (uv.x<=0.0||uv.y<=0.0||uv.x>=1.0||uv.y>=1.0) return vec2(0.0);
  return textureLod(uSim, uv, 0.0).xy;
}
void stalk(vec2 D, float H, float t, out vec3 P, out vec3 T){
  float a = length(D);
  vec2 dd = a > 1e-4 ? D/a : vec2(0.0, 1.0);
  float tilt = a*1.12;
  vec3 tip = vec3(dd.x*sin(tilt), cos(tilt), dd.y*sin(tilt))*H;
  vec3 p1 = vec3(dd.x*sin(tilt*0.45), cos(tilt*0.45), dd.y*sin(tilt*0.45))*H*0.5;
  P = 2.0*t*(1.0-t)*p1 + t*t*tip;
  T = normalize(2.0*(1.0-t)*p1 + 2.0*t*(tip-p1) + vec3(0.0,1e-4,0.0));
}
`,vn=lt("gl"),at;try{at=new Bo({canvas:vn,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{at=null}if(!at||!at.capabilities.isWebGL2)throw lt("err").style.display="grid",new Error("webgl2");at.autoClear=!1;at.outputColorSpace=ji;var h1=at.getContext(),Pv=at.extensions.has("EXT_color_buffer_float")||at.extensions.has("EXT_color_buffer_half_float"),jn=new URLSearchParams(location.search),zt={dpr:Math.min(window.devicePixelRatio||1,1.3),msaa:jn.has("nomsaa")?0:4,grass:1},Iv=Math.min(window.innerWidth,window.innerHeight)<760||matchMedia("(pointer: coarse)").matches;Iv&&(zt.grass=.6,zt.dpr=Math.min(zt.dpr,1.5));jn.has("q")&&(zt.grass=parseFloat(jn.get("q")));var Xe=new on(47,1,.04,3e3),Dv=Rv(256),q={uTime:{value:0},uSunDir:{value:new C(0,.2,-1).normalize()},uSunCol:{value:new C(1,1,1)},uSH:{value:Array.from({length:9},()=>new C)},uSkyA:{value:null},uSkyB:{value:null},uSkyMix:{value:0},uSkyDimA:{value:1},uGainA:{value:1},uGainB:{value:1},uSunSize:{value:3},uMoonSize:{value:1},uStars:{value:1},uNoise:{value:Dv},uWindDir:{value:new ke(.62,.78).normalize()},uWind:{value:0},uShadow:{value:null},uShadowMat:{value:new _t},uShadowStr:{value:1},uFog:{value:.004},uFogTint:{value:new C(1,1,1)},uCloud:{value:0},uSim:{value:null},uSimRect:{value:new rt(-22,-40,44,54)},uNight:{value:0},uPixAng:{value:.001},uHeadCol:{value:new C(1,.87,.68)},uWinCol:{value:new C(1,.62,.32)},uHead:{value:new rt(0,0,0,0)},uHead2:{value:new rt(0,0,0,0)},uHeadDir2:{value:new C(-.75,-.1,.66)},uHeadDir:{value:new C(-.75,-.1,.66)},uVanGlow:{value:new rt(0,0,0,0)},uVanPos:{value:new rt(0,0,2.4,0)},uSunGlow:{value:1},uRayAmt:{value:0},uSunUV:{value:new C(.5,.5,0)},uSunDisc:{value:new rt(0,.1,-1,0)},uMoonDisc:{value:new rt(0,-1,0,0)},uNightFog:{value:new C(.42,.58,.92)},uMet:{value:Array.from({length:4},()=>new rt(0,0,0,-99))},uMetB:{value:Array.from({length:4},()=>new rt(30,1,10,0))},uField:{value:null},uFieldRect:{value:new rt(-96,-106,192,122)},uSkyR:{value:null},uSkyS:{value:null},uWxMix:{value:0},uOver:{value:0},uOverGain:{value:new C(1,1,1)},uSeason:{value:new rt(0,1,0,0)},uSnow:{value:0},uWet:{value:0},uRain:{value:0},uSnowFall:{value:0},uFogLUT:{value:null},uSnowCol:{value:new C(.9,.92,.95)},uTreeXZ:{value:new ke(15.5,-31)},uSkyAvg:{value:new C(.3,.3,.3)},uHeight:{value:null},uHeightRect:{value:new rt(-96,-106,192,122)}};function Lv(){let t=q.uHeightRect.value,i=new Uint16Array(384*244);for(let r=0;r<244;r++)for(let a=0;a<384;a++)i[r*384+a]=or.toHalfFloat(Nt(t.x+(a+.5)/384*t.z,t.y+(r+.5)/244*t.w));let s=new ns(i,384,244,br,tn);return s.minFilter=s.magFilter=tt,s.wrapS=s.wrapT=hn,s.needsUpdate=!0,s}q.uHeight.value=Lv();function Qt(n,e,t={},i={}){return new Ft({uniforms:Object.assign({},q,t),vertexShader:n,fragmentShader:e,...i})}var Or=1,cs=1,nd={type:tn,format:pn,depthBuffer:!1,minFilter:tt,magFilter:tt},Ws=null,En=[];function Fv(){Ws?.dispose(),Ws=new kt(Or,cs,{type:tn,depthBuffer:!0,samples:zt.msaa,minFilter:tt,magFilter:tt}),En.forEach(t=>t.dispose()),Zo.setSize(Math.max(1,Or>>2),Math.max(1,cs>>2)),En.length=0;let n=Or,e=cs;for(let t=0;t<6;t++)n=Math.max(1,n>>1),e=Math.max(1,e>>1),En.push(new kt(n,e,nd))}var Nv=new ci(-1,1,1,-1,0,1),$o=new Zt;$o.setAttribute("position",new ct([-1,-1,0,3,-1,0,-1,3,0],3));$o.setAttribute("uv",new ct([0,0,2,0,0,2],2));var kc=new dt($o);kc.frustumCulled=!1;var id=new Qi;id.add(kc);function hi(n,e){kc.material=n,at.setRenderTarget(e),at.render(id,Nv)}var Hi="varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",Hh={w:448,h:548},Xs=[0,1].map(()=>new kt(Hh.w,Hh.h,{type:Pv?tn:fn,depthBuffer:!1,minFilter:tt,magFilter:tt})),Fr=0,Cc=new Ft({uniforms:{uPrev:{value:null},uRect:q.uSimRect,uDt:{value:1/60},uTime:q.uTime,uB0:{value:new ke},uB1:{value:new ke},uBrushR:{value:.62},uBrushOn:{value:0},uMoveDir:{value:new ke(1,0)},uSpeed:{value:0},uRip:{value:Array.from({length:6},()=>new rt(0,0,-99,0))},uSeat:{value:new C(0,0,0)},uSpring:{value:1}},vertexShader:Hi,fragmentShader:`
    uniform sampler2D uPrev; uniform vec4 uRect; uniform float uDt; uniform float uTime;
    uniform vec2 uB0; uniform vec2 uB1; uniform float uBrushR; uniform float uBrushOn; uniform vec2 uMoveDir; uniform float uSpeed;
    uniform vec4 uRip[6]; uniform vec3 uSeat; uniform float uSpring;
    varying vec2 vUv;
    void main(){
      vec4 s = texture2D(uPrev, vUv);
      vec2 d = s.xy, v = s.zw;
      vec2 p = uRect.xy + vUv*uRect.zw;
      vec2 acc = -15.0*uSpring*d - 3.1*sqrt(uSpring)*v;
      for (int i=0;i<6;i++){
        vec4 r = uRip[i];
        float age = uTime - r.z;
        if (age < 0.0 || age > 5.0) continue;
        vec2 q = p - r.xy; float L = length(q);
        float rad = age*7.5;
        float q2 = (L-rad)/1.3; float w = exp(-q2*q2);
        acc += (q/max(L,1e-3)) * w * r.w * 70.0 * exp(-age*0.75) / (1.0 + L*0.05);
      }
      v += acc*uDt;
      d += v*uDt;
      if (uBrushOn > 0.0){
        vec2 ab = uB1 - uB0;
        float h = clamp(dot(p-uB0, ab)/max(dot(ab,ab),1e-6), 0.0, 1.0);
        vec2 q = p - (uB0 + ab*h);
        float L = length(q);
        float f = smoothstep(uBrushR, uBrushR*0.2, L);
        if (f > 0.0){
          vec2 rd = L > 1e-3 ? q/L : uMoveDir;
          vec2 T = (rd*0.95 + uMoveDir*min(uSpeed*0.18, 0.75)) * (0.55 + 0.75*f);
          float m = clamp(f*uDt*26.0*uBrushOn, 0.0, 1.0);
          d = mix(d, T, m);
          v *= 1.0 - m*0.9;
        }
      }
      if (uSeat.z > 0.0){
        vec2 q = p - uSeat.xy; float L = length(q);
        float f = smoothstep(1.15, 0.2, L)*uSeat.z;
        vec2 T = (q/max(L,1e-3))*1.2;
        float m = clamp(f*uDt*6.0, 0.0, 1.0);
        d = mix(d, T, m); v *= 1.0 - m;
      }
      d = clamp(d, vec2(-1.6), vec2(1.6));
      gl_FragColor = vec4(d, v);
    }`}),Uv=new Ft({vertexShader:Hi,fragmentShader:"void main(){ gl_FragColor = vec4(0.0); }"}),sd=new kt(256,192,{depthBuffer:!1,minFilter:tt,magFilter:tt});q.uField.value=sd.texture;var Bv=new Ft({uniforms:q,vertexShader:Hi,fragmentShader:mt+`
    varying vec2 vUv;
    void main(){
      vec2 xz = uFieldRect.xy + vUv*uFieldRect.zw;
      float n = textureLod(uNoise, xz*0.0019 - uWindDir*uTime*0.0021 + vec2(0.31,0.77), 0.0).b;
      gl_FragColor = vec4(gustAt(xz), n, 0.0, 1.0);
    }`}),Hc=new kt(256,1,{type:tn,depthBuffer:!1,minFilter:tt,magFilter:tt,wrapS:hn,wrapT:hn});q.uFogLUT.value=Hc.texture;var rd=new Ft({uniforms:q,vertexShader:Hi,fragmentShader:mt+`
    varying vec2 vUv;
    void main(){
      float az = radians(vUv.x*200.0 - 100.0);
      gl_FragColor = vec4(fogColorFull(vec3(sin(az), 0.03, -cos(az))), 1.0);
    }`,depthTest:!1,depthWrite:!1}),Xo=2048,Hr=new kt(Xo,Xo,{depthBuffer:!0});Hr.depthTexture=new Nn(Xo,Xo);Hr.depthTexture.type=wn;q.uShadow.value=Hr.depthTexture;var cn=new ci(-12,12,12,-12,1,260),qo=new Qi,Bt=new Qi,ad=new Ft({uniforms:Object.assign({},q,{uInvVP:{value:new _t}}),vertexShader:"varying vec2 vNdc; void main(){ vNdc = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }",fragmentShader:mt+`
    uniform mat4 uInvVP; uniform float uPixAng; uniform vec4 uMet[4]; uniform vec4 uMetB[4]; uniform vec4 uSunDisc; uniform vec4 uMoonDisc; uniform float uSunGlow; uniform float uSunSize; uniform float uMoonSize; uniform float uStars;
    varying vec2 vNdc;
    float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
    vec3 starLayer(vec3 d, float N, float prob, float bright, float sharp, float seed){
      float el = asin(clamp(d.y, -1.0, 1.0)), az = atan(d.x, -d.z);
      float rows = N*0.5;
      float iy = floor((el/PI + 0.5)*rows);
      float cel = cos(((iy + 0.5)/rows - 0.5)*PI);
      float cols = max(floor(N*cel), 1.0);
      float ix = floor((az/(2.0*PI) + 0.5)*cols);
      vec2 cell = vec2(ix, iy) + seed;
      if (h21(cell) > prob) return vec3(0.0);
      vec2 j = vec2(h21(cell + 1.7), h21(cell + 5.3))*0.6 + 0.2;
      float sel = ((iy + j.y)/rows - 0.5)*PI, saz = ((ix + j.x)/cols - 0.5)*2.0*PI;
      vec3 sd = vec3(sin(saz)*cos(sel), sin(sel), -cos(saz)*cos(sel));
      float ang = length(d - sd);
      float mag = pow(h21(cell + 9.1), sharp);
      float b = bright*mag + 0.12;
      float tw = 0.72 + 0.28*sin(uTime*(2.5 + 6.0*h21(cell + 3.3)) + h21(cell)*60.0);
      float g = exp(-pow(ang/(uPixAng*(0.75 + 0.5*mag)), 2.0));
      vec3 tint = mix(vec3(0.72, 0.82, 1.0), vec3(1.0, 0.85, 0.66), h21(cell + 2.2));
      return tint*b*g*tw;
    }
    vec3 meteors(vec3 d){
      float eld = degrees(asin(clamp(d.y, -1.0, 1.0))), azd = degrees(atan(d.x, -d.z));
      float pxd = degrees(uPixAng);
      vec3 c = vec3(0.0);
      for (int i = 0; i < 4; i++){
        vec4 m = uMet[i], mb = uMetB[i];
        float age = uTime - m.w;
        if (age < 0.0 || age > mb.y) continue;
        float life = age/mb.y;
        vec2 dir = vec2(cos(m.z), sin(m.z));
        vec2 head = m.xy + dir*mb.x*age;
        float ce = cos(radians(eld));
        vec2 p = vec2((azd - head.x)*ce, eld - head.y);
        vec2 dd = normalize(vec2(dir.x*ce, dir.y));
        float along = -dot(p, dd);
        float across = abs(p.x*dd.y - p.y*dd.x);
        float tail = mb.z*min(1.0, age*3.0);
        float fade = smoothstep(0.0, 0.12, life)*(1.0 - smoothstep(0.65, 1.0, life));
        float w = pxd*(1.3 - 0.6*clamp(along/max(tail, 1e-3), 0.0, 1.0));
        float trail = (along > 0.0 && along < tail) ? exp(-(across*across)/(w*w))*pow(1.0 - along/tail, 1.7) : 0.0;
        float headG = exp(-dot(p, p)/(pxd*pxd*3.5));
        c += vec3(0.82, 0.93, 1.0)*(trail + headG*1.8)*mb.w*fade;
      }
      return c;
    }
    void main(){
      vec4 p = uInvVP*vec4(vNdc, 1.0, 1.0);
      vec3 d = normalize(p.xyz/p.w - cameraPosition);
      vec3 c = min(skyRad(d), vec3(80.0));

      if (uSunDisc.w > 0.0) {
        float a = length(d - uSunDisc.xyz);
        float R = 0.0085*uSunSize;
        float low = smoothstep(0.45, 0.0, uSunDisc.y);
        vec3 sc = mix(vec3(1.0, 0.95, 0.86), vec3(1.0, 0.58, 0.26), low);
        float mu = sqrt(max(1.0 - (a*a)/(R*R), 0.0));
        float disc = smoothstep(R, R*0.93, a)*(0.5 + 0.5*mu);
        float g = uSunGlow;
        vec3 glow = sc*(exp(-a/0.035)*2.6 + exp(-a/0.14)*0.4 + exp(-a/0.5)*0.06)*g;

        vec2 hz2 = normalize(d.xz + 1e-5), sz2 = normalize(uSunDisc.xz + 1e-5);
        glow += sc*exp(-max(d.y, 0.0)*9.0)*pow(max(dot(hz2, sz2), 0.0), 6.0)*0.6*g*(0.4 + low);
        c += (sc*disc*170.0 + glow*1.25)*uSunDisc.w;
      }

      if (uMoonDisc.w > 0.0) {
        vec3 md = uMoonDisc.xyz;
        float a = length(d - md);
        float R = 0.0135*uMoonSize;
        if (a < R*1.05) {
          vec3 rt = normalize(cross(md, vec3(0.0, 1.0, 0.0)));
          vec3 up = cross(rt, md);
          vec2 q = vec2(dot(d - md, rt), dot(d - md, up))/R;
          float rr = dot(q, q);
          vec3 n = vec3(q, sqrt(max(1.0 - rr, 0.0)));
          float lit = smoothstep(-0.05, 0.14, dot(n, normalize(vec3(0.78, 0.22, 0.42))));
          float m1 = textureLod(uNoise, q*0.33 + vec2(0.41, 0.17), 0.0).a;
          float m2 = textureLod(uNoise, q*1.1 + vec2(0.13, 0.71), 0.0).r;
          float alb = 0.58 + 0.42*smoothstep(0.52, 0.36, m1) - 0.08*m2;
          vec3 mc = vec3(1.0, 0.97, 0.9)*alb*(lit*(0.55 + 0.45*n.z) + 0.03);
          c = mix(c, mc*22.0*uMoonDisc.w, smoothstep(1.0, 0.92, rr)*smoothstep(-0.01, 0.01, md.y + 0.004));
        }
        c += vec3(0.72, 0.8, 1.0)*(exp(-a/0.022)*0.35 + exp(-a/0.14)*0.07)*uMoonDisc.w;
      }
      if (uNight > 0.001 && d.y > -0.02) {
        float ext = smoothstep(-0.01, 0.16, d.y);
        float mw = dot(decodeSky(textureLod(uSkyB, skyUV(d), 3.0).rgb), vec3(0.3333));
        vec3 st = starLayer(d, 520.0, 0.10, 7.0, 7.0, 0.0) + starLayer(d, 1100.0, 0.07 + clamp(mw*0.15, 0.0, 0.2), 1.4, 9.0, 31.7);
        float dark = smoothstep(1.1, 0.35, dot(c, vec3(0.2126, 0.7152, 0.0722)));
        c += (st*ext*dark*uStars + meteors(d)*(1.0 - uOver))*uNight;
      }
      float hz = smoothstep(0.06, -0.04, d.y);
      c = mix(c, fogColor(d), hz);
      gl_FragColor = vec4(c, 1.0);
    }`,depthWrite:!1,depthTest:!1}),Gc=new dt($o,ad);Gc.frustumCulled=!1;Gc.renderOrder=-10;Bt.add(Gc);function Ov(){let t=new Float32Array(154413),i=new Float32Array(t.length),s=0;for(let o=0;o<=170;o++){let l=o===0?0:.35*Math.exp(o*(Math.log(9142.857142857143)/170));for(let c=0;c<=300;c++){let u=c/300*Math.PI*2,d=ot.x+Math.sin(u)*l,h=ot.z-Math.cos(u)*l,f=Nt(d,h),g=Math.max(.05,l*.01),_=Nt(d-g,h)-Nt(d+g,h),m=Nt(d,h-g)-Nt(d,h+g),p=Math.hypot(_,2*g,m);t[s]=d,t[s+1]=f,t[s+2]=h,i[s]=_/p,i[s+1]=2*g/p,i[s+2]=m/p,s+=3}}let r=[];for(let o=0;o<170;o++)for(let l=0;l<300;l++){let c=o*301+l,u=c+300+1;r.push(c,c+1,u,c+1,u+1,u)}let a=new Zt;return a.setAttribute("position",new yt(t,3)),a.setAttribute("normal",new yt(i,3)),a.setIndex(r),a}var zv=Qt("varying vec3 vWP; varying vec3 vN; void main(){ vWP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position,1.0); }",mt+`
  varying vec3 vWP; varying vec3 vN;
  void main(){
    vec3 V = normalize(cameraPosition - vWP);
    float dist = length(vWP - cameraPosition);
    float n1 = texture2D(uNoise, vWP.xz*0.0061).r;
    float n2 = texture2D(uNoise, vWP.xz*0.027 + 0.3).g;
    float n3 = texture2D(uNoise, vWP.xz*0.11 + 0.7).b;
    vec3 alb = mix(vec3(0.050,0.078,0.020), vec3(0.090,0.105,0.032), smoothstep(0.3,0.75,n1));
    alb = mix(alb, vec3(0.16,0.14,0.065), smoothstep(0.58,0.78,n2*0.6+n1*0.4)*0.55);

    alb = mix(alb, alb*vec3(0.9, 1.18, 0.8), uSeason.x);
    alb = mix(alb, mix(vec3(0.13,0.10,0.04), vec3(0.20,0.15,0.06), n1), uSeason.z*0.7 + uSeason.w*0.5);
    alb *= 0.82 + 0.36*n3;
    float under = 1.0 - smoothstep(48.0, 92.0, dist);
    alb = mix(alb, vec3(0.020,0.028,0.009), under*0.9);

    if (uSeason.z > 0.001) {
      float near = 1.0 - smoothstep(4.0, 13.0, length(vWP.xz - uTreeXZ));
      float lit = smoothstep(0.52, 0.66, n2*0.55 + n3*0.45 + near*0.35)*uSeason.z;
      vec3 lc = mix(vec3(0.36, 0.16, 0.035), vec3(0.42, 0.27, 0.05), n3);
      alb = mix(alb, lc*(0.6 + 0.5*n1), lit*(0.35 + 0.5*near));
    }

    float sn = 0.0;
    vec3 N = normalize(vN);
    if (uSnow > 0.001) {
      float cover = clamp((uSnow - 0.15 + (n1 - 0.5)*0.55 + (n2 - 0.5)*0.25)*2.2, 0.0, 1.0);
      sn = cover;
      vec3 sa = uSnowCol*(0.93 + 0.07*n3);
      alb = mix(alb, sa, sn);
      under *= 1.0 - sn;
      N = normalize(N + vec3(n2 - 0.5, 0.0, n3 - 0.5)*0.22*sn);
    }
    float wet = uWet*(1.0 - sn);
    alb *= 1.0 - 0.42*wet;
    float g = gustAt(vWP.xz);
    vec3 Nc = normalize(N + vec3(uWindDir.x, 0.0, uWindDir.y)*g*0.5*uWind*(1.0 - sn));
    float sh = shadowAt(vWP + N*0.05, 0.0015, 1.5) * cloudAt(vWP) * vanShade(vWP);
    vec3 c = sunLight(alb, Nc, V, sh*mix(1.0, 0.35, under), mix(mix(0.95, 0.45, wet), 0.7, sn), 0.7*(1.0-under)*(1.0 - sn), alb*vec3(1.8,2.0,0.8));
    c += alb*(1.0/PI)*shIrr(N)*mix(1.0, 0.5, under);
    c *= 1.0 + 0.22*g*uWind*(1.0-under)*(1.0 - sn);
    if (wet > 0.01) {
      float fr = 0.04 + 0.96*pow(1.0 - max(dot(N, V), 0.0), 5.0);
      c += skyRad(reflect(-V, N))*fr*wet*0.5*(1.0 - under*0.7);
    }
    if (sn > 0.01) {

      vec2 cell = floor(vWP.xz*70.0);
      float h = fract(sin(dot(cell, vec2(12.9898, 78.233)) + floor(dot(V, vec3(31.0, 17.0, 23.0))))*43758.5453);
      vec3 Hs = normalize(uSunDir + V);
      float gl = step(0.9965, h)*pow(max(dot(N, Hs), 0.0), 3.0)*(1.0 - smoothstep(6.0, 30.0, dist));
      c += uSunCol*sh*gl*sn*6.0;
    }
    c += vanLights(alb, N, vWP);
    c = mix(c, fogColor(-V), fogAmount(vWP));
    gl_FragColor = vec4(c, 1.0);
  }`),od=new dt(Ov(),zv);od.frustumCulled=!1;Bt.add(od);function Wc(n,e){let t=[],i=[];for(let a=0;a<n;a++){let o=a/n;e&&(o=1-Math.pow(1-o,1.7)),t.push(-1,o,0,1,o,0)}t.push(0,1,0);for(let a=0;a<n-1;a++){let o=a*2;i.push(o,o+1,o+2,o+1,o+3,o+2)}let s=(n-1)*2;i.push(s,s+1,n*2);let r=new gn;return r.setAttribute("position",new ct(t,3)),r.setIndex(i),r}var Vv=mt+Jo+`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iC;
uniform float uFadeNear; uniform float uFadeFar; uniform float uPix; uniform float uStem; uniform float uGrow;
uniform float uGrassH; uniform vec3 uBlade; uniform vec3 uTip; uniform vec3 uDryC; uniform float uDry;
varying vec3 vWP; varying vec3 vN; varying vec3 vS; varying float vT; varying float vSide;
varying vec3 vAlb; varying vec3 vFogC; varying float vFogF; varying float vSh; varying float vKind;
void main(){
  vec3 root = iA.xyz; float rnd = iA.w;
  float kind = iC.z;
  float dist = length(root - cameraPosition);
  float fade = 1.0 - smoothstep(uFadeNear, uFadeFar, dist);
  float Hh = iB.x * fade * uGrow * uGrassH;

  float sd = uSnow*(0.09 + 0.07*textureLod(uNoise, root.xz*0.11, 0.0).r);
  if (uSnow > 0.001 && kind < 2.5) {

    float tuft = smoothstep(0.52, 0.78, textureLod(uNoise, root.xz*0.21 + 0.4, 0.0).g);
    float keepP = mix(1.0, (uStem > 0.5 ? 0.25 : 0.035) + 0.42*tuft, uSnow);
    float keep = step(fract(rnd*31.7), keepP);
    Hh = Hh*keep > sd*1.35 ? Hh - sd : 0.0;
    root.y += sd;
  }
  float g;
  vec2 w = windVec(root.xz, rnd, g);
  if (uSnow > 0.001) w *= 1.0 - 0.45*uSnow;
  float stiff = kind > 1.5 ? 0.55 : clamp(Hh/0.55, 0.45, 1.5);
  vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w*(1.0 + 0.35*uWet) + w*stiff + touchAt(root.xz)*(kind > 2.5 ? 0.8 : 1.0);
  if (uRain > 0.001) {

    float ph = uTime*2.3 + rnd*41.0;
    float k = floor(ph), f = ph - k;
    float h = fract(sin(k*12.9898 + rnd*78.233)*43758.5453);
    float kick = step(1.0 - 0.55*uRain, h)*exp(-f*7.0)*sin(f*34.0);
    float ang = h*40.0;
    D += vec2(cos(ang), sin(ang))*kick*0.14*clamp(0.5/max(Hh, 0.12), 0.4, 2.0);
  }
  float a = length(D); if (a > 1.35) D *= 1.35/a;
  float t = position.y;
  vec3 P, T;
  stalk(D, Hh, t, P, T);

  vec3 S0 = vec3(-sin(iB.z), 0.0, cos(iB.z));
  vec3 Sb = a > 1e-3 ? vec3(-D.y, 0.0, D.x)/a : S0;
  if (dot(Sb, S0) < 0.0) Sb = -Sb;
  vec3 S = normalize(mix(S0, Sb, clamp(a, 0.0, 1.0)*0.6));
  S = normalize(S - T*dot(S, T));
  float wdt;
  if (uStem > 0.5) {
    float head = kind > 2.5 ? 0.0 : smoothstep(0.78, 0.83, t)*pow(max(sin(PI*clamp((t-0.79)/0.21,0.0,1.0)),0.0), 0.6);
    wdt = iB.y + head*0.0085;
  } else {
    wdt = iB.y * (1.0 - pow(t, 2.3)) * (0.78 + 0.22*smoothstep(0.0, 0.18, t));
  }
  wdt = max(wdt, dist*uPix*0.75*(1.0 - t*0.8));
  vec3 wp = root + P + S*position.x*wdt*0.5;
  vec3 N = normalize(cross(S, T));
  vWP = wp; vN = N; vS = S; vT = t; vSide = position.x; vKind = kind;

  float tone = iC.y, ct = floor(iC.w)/100.0;
  float pch = fract(iC.w);
  vec3 c1 = uBlade, c2 = uTip, c0 = uBlade*vec3(0.27, 0.27, 0.33);
  vec3 lush = c2*vec3(0.35, 0.62, 0.77), olive = c2*vec3(1.30, 0.87, 1.18);
  vec3 alb = mix(c0, c1, smoothstep(0.0, 0.42, t));
  vec3 tipc = mix(c2, mix(lush, olive, smoothstep(0.35, 0.75, pch)), 0.55);
  alb = mix(alb, tipc, smoothstep(0.38, 1.0, t)*(0.55 + 0.45*ct));
  alb = mix(alb, alb*vec3(1.14, 1.0, 0.78), smoothstep(0.55, 1.0, ct)*0.5);
  alb *= tone*(0.85 + 0.3*pch);
  bool isDry = (kind > 0.5 && kind < 1.5) ? fract(rnd*13.7) < uDry/0.08 : (kind < 0.5 && fract(rnd*7.31) < max(uDry - 0.08, 0.0)/0.92);
  if (isDry) alb = mix(uDryC*vec3(0.25, 0.31, 0.29), uDryC*tone, smoothstep(0.05,0.6,t));
  if (uStem > 0.5) {
    vec3 stemC = mix(vec3(0.045,0.075,0.02), vec3(0.14,0.16,0.06), t);
    vec3 headC = vec3(0.21, 0.175, 0.09)*tone;

    vec3 straw = uDryC*vec3(0.55, 0.5, 0.42)*tone;
    float ripe = uSeason.z + uSeason.w;
    stemC = mix(stemC, mix(straw*0.55, straw, t), ripe);
    headC = mix(mix(headC, vec3(0.09, 0.14, 0.04)*tone, uSeason.x), straw*1.15, ripe);
    alb = kind > 2.5 ? mix(vec3(0.05,0.085,0.025), vec3(0.11,0.17,0.06), t) : mix(stemC, headC, smoothstep(0.78, 0.84, t));
  }
  vAlb = alb;
  vec3 mid = root + vec3(0.0, Hh*0.6, 0.0);
  vSh = shadow1(mid, 0.004) * (1.0 - uCloud*smoothstep(0.56, 0.70, fieldAt(root.xz).g)*0.6) * vanShade(root);
  vFogF = fogAmount(wp);
  vFogC = vFogF > 0.004 ? fogColor(normalize(wp - cameraPosition)) : vec3(0.0);
  gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
}`,kv=mt+`
uniform float uStem;
varying vec3 vWP; varying vec3 vN; varying vec3 vS; varying float vT; varying float vSide;
varying vec3 vAlb; varying vec3 vFogC; varying float vFogF; varying float vSh; varying float vKind;
void main(){
  vec3 V = normalize(cameraPosition - vWP);
  vec3 N = normalize(vN);
  if (dot(N, V) < 0.0) N = -N;
  float t = clamp(vT, 0.0, 1.0);
  float side = clamp(vSide, -1.0, 1.0);
  vec3 Nr = normalize(N + normalize(vS + vec3(1e-5))*side*0.5);
  vec3 alb = max(vAlb, vec3(0.0));
  alb *= 0.9 + 0.14*(1.0 - abs(side));
  if (uStem > 0.5 && vKind < 2.5 && t > 0.79) alb *= 0.75 + 0.5*fract(sin(floor(t*95.0)*12.9898)*43758.5);
  float ao = mix(mix(0.16, 0.62, uSnow), 1.0, pow(t, 0.75));
  float self = mix(mix(0.22, 0.6, uSnow), 1.0, smoothstep(0.0, 0.8, t));
  alb *= 1.0 - 0.32*uWet;
  vec3 tcol = alb*vec3(1.85, 2.0, 0.9) + vec3(0.008, 0.012, 0.0);
  vec3 Nl = normalize(Nr + vec3(0.0, 0.55, 0.0));
  vec3 c = sunLight(alb, Nl, V, vSh*self, mix(0.56, 0.3, uWet), 1.0, tcol);
  c += alb*(1.0/PI)*shIrr(normalize(Nr + vec3(0.0, 0.7, 0.0)))*ao;
  if (uWet > 0.01) {

    float fr = 0.03 + 0.97*pow(1.0 - abs(dot(Nr, V)), 5.0);
    c += uSkyAvg*fr*uWet*0.22*ao;
  }
  c += vanLights(alb*mix(0.5, 1.0, t), Nl, vWP);
  c = mix(c, vFogC, vFogF);
  gl_FragColor = vec4(c, 1.0);
}`;function Xc(n){return Qt(Vv,kv,{uFadeNear:{value:64},uFadeFar:{value:92},uPix:{value:.001},uStem:{value:n?1:0},uGrow:q.uGrow,uGrassH:q.uGrassH,uBlade:q.uBlade,uTip:q.uTip,uDryC:q.uDryC,uDry:q.uDry},{side:Ut})}q.uGrow={value:1};q.uYellow={value:0};q.uFlowerA={value:new C(.9,.55,.02)};q.uFlowerB={value:new C(.93,.9,.84)};q.uFlowerC={value:new C(.33,.19,.76)};q.uGrassH={value:1};q.uBlade={value:new C};q.uTip={value:new C};q.uDryC={value:new C};q.uDry={value:.08};function Hv(){let n=gi(1234),e=470,t=qt.degToRad(64),i=92,s=7,r=[],a=0,o=3e3;for(let P=0;P<=o;P++){let S=.6+P/o*(i-.6),R=S<s?1:Math.pow(s/S,2.25);a+=R*S,r.push([S,a])}let l=a*((i-.6)/o)*2*t,c=Math.floor(l*e*zt.grass),u=P=>{let S=P*a,R=0,z=r.length-1;for(;R<z;){let U=R+z>>1;r[U][1]<S?R=U+1:z=U}return r[R][0]},d={A:[],B:[],C:[]},h={A:[],B:[],C:[]},f={A:[],B:[],C:[]},g={A:[],B:[],C:[]},_={A:[],B:[],C:[]},m=(P,S)=>{let z=Math.floor(P/.85),U=Math.floor(S/.85),L=1e9,H=0,G=0,ie=0;for(let oe=-1;oe<=1;oe++)for(let ue=-1;ue<=1;ue++){let Z=z+oe,J=U+ue,ve=(Z+fi(Z,J))*.85,xe=(J+fi(J+17,Z-5))*.85,ce=(ve-P)**2+(xe-S)**2;ce<L&&(L=ce,H=ve,G=xe,ie=fi(Z*3+1,J*7+2))}return{x:H,z:G,id:ie,d:Math.sqrt(L)}},p=(P,S,R,z,U,L)=>{let H=n(),G=m(S,R),ie=Qn(S*.06+3,R*.06-1,3),oe=.55+.9*pt(.25,.75,ie),ue=0,Z=n();Z<.075+.08*pt(.5,.8,ie)?ue=1:Z<.25&&(ue=2);let J,ve,xe=.75+.5*G.id;ue===1?(J=(.42+.45*n())*oe,ve=.0045+.002*n()):ue===2?(J=.11+.15*n(),ve=.0035+.0025*n()):(J=(.26+.36*n())*xe*oe,ve=.0065+.006*n());let ce=Math.hypot(S-ot.x,R-ot.z);J*=pt(.3,1.6,ce);let O=G.id*6.283+(n()-.5)*1.6,te=S-G.x,ne=R-G.z,we=Math.atan2(ne,te)+(n()-.5)*1.2,Me=(.08+.32*n()*n()+Math.min(G.d,.4)*.35)*(ue===1?1.5:1)*(J>.45?1.25:1),_e=.78+.42*n()*(.6+.4*G.id);P.A.push(S,Nt(S,R)-.02,R,H),P.B.push(J,ve*U,O,Me);let et=fi(Math.floor(S*.3),Math.floor(R*.3))*.5+.5*G.id,Ue=Qn(S*.021*4+.13*4,R*.021*4+.13*4,3);P.C.push(we,_e,ue,Math.floor(et*99)+Math.min(.999,Ue))};for(let P=0;P<c;P++){let S=u(n()),R=(n()*2-1)*t,z=ot.x+Math.sin(R)*S,U=ot.z-Math.cos(R)*S,L=S<s?1:Math.pow(S/s,1.15);p(S<7.5?d:S<24?h:f,z,U,S,L)}let M=Math.floor(Math.PI*7*7*e*.85*zt.grass);for(let P=0;P<M;P++){let S=7*Math.sqrt(n()),R=n()*Math.PI*2,z=R>Math.PI?R-2*Math.PI:R;if(Math.abs(z)<t&&S>.6)continue;let U=ot.x+Math.sin(R)*S,L=ot.z-Math.cos(R)*S;p(g,U,L,S,1)}let T={A:[],B:[],C:[]},E=Math.floor(16e3*zt.grass);for(let P=0;P<E;P++){let S=9*Math.sqrt(n()),R=n()*Math.PI*2;p(T,Gs.x+Math.cos(R)*S,Gs.z+Math.sin(R)*S,40,2.6)}let I=Math.floor(9e3*zt.grass);for(let P=0;P<I;P++){let S=2+Math.pow(n(),1.4)*40,R=(n()*2-1)*t,z=ot.x+Math.sin(R)*S,U=ot.z-Math.cos(R)*S,L=Qn(z*.06+3,U*.06-1,3);if(n()>.25+.75*pt(.3,.7,L))continue;let H=.55+.45*n();_.A.push(z,Nt(z,U)-.02,U,n()),_.B.push(H,.0018*(S<12?1:S/12),n()*6.283,.1+.3*n()),_.C.push(n()*6.283,.8+.4*n(),0,50.5)}let A=P=>{let S=P.A.length/4,R=new Uint32Array(S);for(let U=0;U<S;U++)R[U]=U;for(let U=S-1;U>0;U--){let L=Math.floor(n()*(U+1)),H=R[U];R[U]=R[L],R[L]=H}let z={A:new Float32Array(S*4),B:new Float32Array(S*4),C:new Float32Array(S*4),n:S};for(let U=0;U<S;U++)for(let L=0;L<4;L++)z.A[U*4+L]=P.A[R[U]*4+L],z.B[U*4+L]=P.B[R[U]*4+L],z.C[U*4+L]=P.C[R[U]*4+L];return z},D=(P,S,R)=>{let z=A(P),U=Wc(S,R);U.setAttribute("iA",new Mt(z.A,4)),U.setAttribute("iB",new Mt(z.B,4)),U.setAttribute("iC",new Mt(z.C,4)),U.instanceCount=z.n,U.userData.full=z.n;let L=new dt(U,Xc(R));return L.frustumCulled=!1,L},x={near:D(d,6,!1),mid:D(h,4,!1),far:D(f,2,!1),back:D(g,6,!1),stems:D(_,10,!0),patch:D(T,4,!1)},b=x.patch.geometry.attributes.iA.array;x.patchRel=new Float32Array(b.length/4*2);for(let P=0,S=0;P<b.length;P+=4,S+=2)x.patchRel[S]=b[P]-Gs.x,x.patchRel[S+1]=b[P+2]-Gs.z;return x}function ld(){let n=nt.patch.geometry.attributes.iA,e=n.array,t=nt.patchRel;for(let i=0,s=0;i<e.length;i+=4,s+=2){let r=Q.treeX+t[s],a=Q.treeZ+t[s+1];e[i]=r,e[i+1]=Nt(r,a)-.02,e[i+2]=a}n.needsUpdate=!0,nt.patch.visible=!!Q.tree}function Gr(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");e(i,n);let s=new fr(t);return s.colorSpace=an,s.minFilter=bn,s.generateMipmaps=!0,s}var Gv=Gr(256,(n,e)=>{let t=gi(77);n.translate(e/2,e/2);let i=e*.46;for(let r=0;r<520;r++){let a=t()*Math.PI*2,o=t()*2-1,l=Math.sqrt(1-o*o),c=i*l*(.88+.12*t()),u=Math.cos(a)*c,d=Math.sin(a)*c,h=o>0;n.strokeStyle=`rgba(255,255,255,${h?.32:.14})`,n.lineWidth=.7,n.beginPath(),n.moveTo(Math.cos(a)*i*.12,Math.sin(a)*i*.12),n.lineTo(u*.82,d*.82),n.stroke();for(let f=0;f<7;f++){let g=a+(f-3)*.16+(t()-.5)*.08,_=i*(.16+.05*t())*(.4+.6*l);n.strokeStyle=`rgba(255,255,255,${h?.42:.18})`,n.lineWidth=.55,n.beginPath(),n.moveTo(u*.82,d*.82),n.lineTo(u*.82+Math.cos(g)*_,d*.82+Math.sin(g)*_),n.stroke()}}let s=n.createRadialGradient(0,0,0,0,0,i*.16);s.addColorStop(0,"rgba(120,100,70,1)"),s.addColorStop(1,"rgba(150,130,100,0)"),n.fillStyle=s,n.beginPath(),n.arc(0,0,i*.16,0,Math.PI*2),n.fill()}),Wv=Gr(256,(n,e)=>{let t=gi(41);n.translate(e/2,e/2);let i=e*.46;for(let r=0;r<4;r++){let a=70-r*12,o=i*(1-r*.2);for(let l=0;l<a;l++){let c=l/a*Math.PI*2+t()*.08+r*.3,u=o*(.82+.18*t()),d=190+Math.floor(t()*60)-r*18;n.strokeStyle=`rgba(${d},${d},${d},0.95)`,n.lineWidth=3.2-r*.5,n.lineCap="round",n.beginPath(),n.moveTo(Math.cos(c)*o*.18,Math.sin(c)*o*.18),n.lineTo(Math.cos(c)*u,Math.sin(c)*u),n.stroke()}}let s=n.createRadialGradient(0,0,0,0,0,i*.3);s.addColorStop(0,"rgba(150,150,150,1)"),s.addColorStop(1,"rgba(210,210,210,0)"),n.fillStyle=s,n.beginPath(),n.arc(0,0,i*.3,0,Math.PI*2),n.fill()}),Xv=Gr(64,(n,e)=>{n.translate(e/2,e*.62),n.strokeStyle="rgba(255,255,255,0.9)",n.lineWidth=1,n.beginPath(),n.moveTo(0,e*.3),n.lineTo(0,-e*.05),n.stroke(),n.fillStyle="rgba(170,140,100,1)",n.beginPath(),n.ellipse(0,e*.3,2,5,0,0,Math.PI*2),n.fill();for(let t=0;t<15;t++){let i=-Math.PI/2+(t-7)*.2;n.strokeStyle="rgba(255,255,255,0.75)",n.lineWidth=.8,n.beginPath(),n.moveTo(0,-e*.05),n.lineTo(Math.cos(i)*e*.36,-e*.05+Math.sin(i)*e*.3),n.stroke()}}),pi=[];function qv(){let n=gi(99),e=[];for(let f=0;f<28;f++){let g=3.2+Math.pow(n(),1.2)*24,_=(n()*2-1)*.85;e.push({x:ot.x+Math.sin(_)*g,z:ot.z-Math.cos(_)*g,n:4+Math.floor(n()*10)})}for(let f of e)for(let g=0;g<f.n;g++){let _=f.x+(n()-.5)*3.2,m=f.z+(n()-.5)*3.2;pi.push({x:_,z:m,y:Nt(_,m)-.02,h:.42+.26*n(),r:n(),lean:.05+.15*n(),la:n()*6.283,blown:-1e9})}let t=pi.length,i=new Float32Array(t*4),s=new Float32Array(t*4),r=new Float32Array(t*4);pi.forEach((f,g)=>{i.set([f.x,f.y,f.z,f.r],g*4),s.set([f.h,.0052,f.r*6.28,f.lean],g*4),r.set([f.la,1,3,50.5],g*4)});let a=Wc(9,!0);a.setAttribute("iA",new Mt(i,4)),a.setAttribute("iB",new Mt(s,4)),a.setAttribute("iC",new Mt(r,4)),a.instanceCount=t;let o=new dt(a,Xc(!0));o.frustumCulled=!1;let l=new gn;l.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iA",new Mt(i,4)),l.setAttribute("iB",new Mt(s,4)),l.setAttribute("iC",new Mt(r,4));let c=new Float32Array(t).fill(-1e9),u=new Mt(c,1);u.setUsage(Os),l.setAttribute("iBlown",u),l.instanceCount=t;let d=Qt(mt+Jo+`
    attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute float iBlown; uniform float uYellow;
    varying vec2 vUv; varying float vA; varying vec3 vWP; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vYel;
    void main(){
      vYel = step(fract(iA.w*7.77 + 0.13), uYellow);
      vec3 root = iA.xyz;
      float g; vec2 w = windVec(root.xz, iA.w, g);
      vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w + w*0.55 + touchAt(root.xz)*0.8;
      float a = length(D); if (a > 1.35) D *= 1.35/a;
      vec3 P, T; stalk(D, iB.x, 1.0, P, T);
      vec3 c = root + P + T*0.012;
      float age = uTime - iBlown;
      float gone = vYel > 0.5 ? 0.0 : smoothstep(0.0, 0.35, age) * (1.0 - smoothstep(24.0, 30.0, age));
      float R = (vYel > 0.5 ? 0.021 : 0.026) * (1.0 - gone*0.85);
      vA = 1.0 - gone;
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      vec3 wp = c + (right*position.x + up*position.y)*R;
      vUv = position.xy*0.5 + 0.5; vWP = c;
      vSh = shadowAt(c, 0.004, 2.0)*cloudAt(c);
      vFogF = fogAmount(c); vFogC = fogColor(normalize(c - cameraPosition));
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,mt+`
    uniform sampler2D uPuff; uniform sampler2D uBloom; uniform vec3 uFlowerA;
    varying vec2 vUv; varying float vA; varying vec3 vWP; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vYel;
    void main(){
      vec4 t = vYel > 0.5 ? texture2D(uBloom, vUv) : texture2D(uPuff, vUv);
      float a = t.a*vA;
      if (a < 0.02) discard;
      vec3 V = normalize(cameraPosition - vWP);
      float back = pow(max(dot(-V, uSunDir), 0.0), 3.0)*(1.0 - vYel*0.7);
      vec3 alb = vYel > 0.5 ? uFlowerA*t.r*0.8 : t.rgb*0.95;
      vec3 c = alb*(1.0/PI)*(shIrr(vec3(0.0,1.0,0.0))*1.5 + uSunCol*vSh*(0.85 + 2.6*back));
      c = mix(c, vFogC, vFogF);
      gl_FragColor = vec4(c*a, a);
    }`,{uPuff:{value:Gv},uBloom:{value:Wv},uYellow:q.uYellow,uFlowerA:q.uFlowerA},{transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Ni,blendDst:Xn}),h=new dt(l,d);return h.frustumCulled=!1,h.renderOrder=5,{stems:o,puffs:h,blownAttr:u}}var Yv=Gr(512,(n,e)=>{let t=gi(64),i=e/2,s=(l,c,u,d,h,f)=>{n.save(),n.translate(l,c),n.rotate(u);let g=n.createLinearGradient(0,0,d,0);g.addColorStop(0,`rgb(${Math.round(f*.55)},0,0)`),g.addColorStop(.35,`rgb(${f},0,0)`),g.addColorStop(1,`rgb(${Math.round(f*.92)},0,0)`),n.fillStyle=g,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(d*.25,-h,d*.95,-h*.9,d,0),n.bezierCurveTo(d*.95,h*.9,d*.25,h,0,0),n.fill(),n.restore()},r=(l,c,u,d)=>{let h=n.createRadialGradient(l,c,0,l,c,u);h.addColorStop(0,`rgb(0,${d},0)`),h.addColorStop(.8,`rgb(0,${Math.round(d*.85)},0)`),h.addColorStop(1,"rgba(0,120,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(l,c,u,0,Math.PI*2),n.fill()},a=i/2,o=i/2;for(let l=0;l<5;l++)s(a,o,l/5*Math.PI*2+.3,i*.44,i*.2,235);r(a,o,i*.11,200),a=i*1.5,o=i/2;for(let l=0;l<26;l++)s(a,o,l/26*Math.PI*2+t()*.1,i*(.4+t()*.06),i*.045,230+Math.floor(t()*25));r(a,o,i*.14,255),a=i/2,o=i*1.5,[[-2.2,.36,.17],[-.95,.36,.17],[-2.9,.3,.14],[-.25,.3,.14],[1.57,.42,.2]].forEach(([l,c,u])=>s(a,o,l,i*c,i*u,215)),r(a,o,i*.07,230),a=i*1.5,o=i*1.5;for(let l=0;l<4;l++)s(a,o,l/4*Math.PI*2+.6,i*.32,i*.18,225);r(a,o,i*.06,255)}),Vo=[];function Zv(){let n=gi(271),e=qt.degToRad(66),t=Math.floor(4200*Math.max(.5,zt.grass)),i=0;for(;Vo.length<t&&i++<t*30;){let f=1.6+Math.pow(n(),1.6)*34,g=(n()*2-1)*e,_=ot.x+Math.sin(g)*f,m=ot.z-Math.cos(g)*f,p=Qn(_*.09+7,m*.09-3,3);if(n()>pt(.42,.68,p))continue;let M=Qn(_*.05-11,m*.05+5,2),T=M<.4?0:M<.56?1:M<.64?3:2,E=(T===1?.42:T===0?.55:T===2?.3:.36)*(.75+.5*n());Vo.push({x:_,z:m,y:Nt(_,m)-.02,h:E,r:n(),type:T,la:n()*6.283,lean:.04+.16*n()})}let s=Vo.length,r=new Float32Array(s*4),a=new Float32Array(s*4),o=new Float32Array(s*4);Vo.forEach((f,g)=>{r.set([f.x,f.y,f.z,f.r],g*4),a.set([f.h,.0014,f.r*6.28,f.lean],g*4),o.set([f.la,1,3,50.5+f.type*.1],g*4)});let l=Wc(6,!0);l.setAttribute("iA",new Mt(r,4)),l.setAttribute("iB",new Mt(a,4)),l.setAttribute("iC",new Mt(o,4)),l.instanceCount=s,l.userData.full=s;let c=new dt(l,Xc(!0));c.frustumCulled=!1;let u=new gn;u.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),u.setIndex([0,1,2,0,2,3]),u.setAttribute("iA",new Mt(r,4)),u.setAttribute("iB",new Mt(a,4)),u.setAttribute("iC",new Mt(o,4)),u.instanceCount=s,u.userData.full=s;let d=Qt(mt+Jo+`
    attribute vec4 iA; attribute vec4 iB; attribute vec4 iC;
    varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vType;
    void main(){
      vec3 root = iA.xyz;
      float g; vec2 w = windVec(root.xz, iA.w, g);
      vec2 D = vec2(cos(iC.x), sin(iC.x))*iB.w + w*0.5 + touchAt(root.xz)*0.85;
      float a = length(D); if (a > 1.35) D *= 1.35/a;
      vec3 P, T; stalk(D, iB.x, 1.0, P, T);
      vec3 c = root + P + T*0.004;
      float type = floor((fract(iC.w) - 0.5)*10.0 + 0.5);
      vType = type;
      float R = (type < 0.5 ? 0.022 : type < 1.5 ? 0.027 : type < 2.5 ? 0.017 : 0.012)*(0.85 + 0.3*fract(iA.w*9.1));

      vec3 toCam = normalize(cameraPosition - c);
      vec3 N = normalize(vec3(0.0, 1.0, 0.0)*0.8 + toCam*0.35 + T*0.4 + vec3(fract(iA.w*17.0) - 0.5, 0.0, fract(iA.w*29.0) - 0.5)*0.5);
      vec3 rgt = normalize(cross(N, abs(N.y) > 0.99 ? vec3(1.0, 0.0, 0.0) : vec3(0.0, 1.0, 0.0)));
      vec3 up = cross(rgt, N);
      float spin = iA.w*6.283;
      vec2 q = vec2(position.x*cos(spin) - position.y*sin(spin), position.x*sin(spin) + position.y*cos(spin));
      vec3 wp = c + (rgt*q.x + up*q.y)*R;
      vec2 cell = vec2(mod(type, 2.0), floor(type/2.0));
      vUv = (vec2(position.x, -position.y)*0.5 + 0.5)*0.5 + cell*0.5;
      vUv.y = 1.0 - vUv.y;
      vWP = c; vN = N;
      vSh = shadowAt(c, 0.004, 2.0)*cloudAt(c);
      vFogF = fogAmount(c); vFogC = fogColor(normalize(c - cameraPosition));
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,mt+`
    uniform sampler2D uWild; uniform vec3 uFlowerA; uniform vec3 uFlowerB; uniform vec3 uFlowerC;
    varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying float vSh; varying vec3 vFogC; varying float vFogF; varying float vType;
    void main(){
      vec4 t = texture2D(uWild, vUv);
      if (t.a < 0.35) discard;
      vec3 petal = vType < 0.5 ? uFlowerA : vType < 1.5 ? uFlowerB : vType < 2.5 ? uFlowerC : uFlowerC*vec3(0.62, 0.95, 1.5);
      vec3 mid = vType < 0.5 ? uFlowerA*vec3(0.75, 0.8, 0.4) : vType < 2.5 ? uFlowerA : vec3(0.9);
      float gm = clamp(t.g*1.6, 0.0, 1.0);
      vec3 alb = mix(petal*(0.25 + 0.75*t.r), mid*(0.4 + 0.6*t.g), gm);
      alb *= 1.0 - 0.25*uWet;
      vec3 V = normalize(cameraPosition - vWP);
      vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
      float ndl = dot(N, uSunDir);
      float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
      vec3 c = uSunCol*vSh*alb*(1.0/PI)*(max(ndl, 0.0)*0.85 + 0.25 + back*1.2);
      c += alb*(1.0/PI)*shIrr(normalize(N + vec3(0.0, 0.6, 0.0)))*0.9;
      c += vanLights(alb, N, vWP);
      c = mix(c, vFogC, vFogF);
      gl_FragColor = vec4(c, 1.0);
    }`,{uWild:{value:Yv},uFlowerA:q.uFlowerA,uFlowerB:q.uFlowerB,uFlowerC:q.uFlowerC},{side:Ut}),h=new dt(u,d);return h.frustumCulled=!1,{stems:c,heads:h,n:s}}var Jv=[-1,-1,0,1,-1,0,1,1,0,-1,1,0];function qc(n,e,t){let i=new gn;i.setAttribute("position",new ct(t||Jv,3)),i.setIndex([0,1,2,0,2,3]);let s=gi(e),r=new Float32Array(n*4),a=new Float32Array(n*4);for(let o=0;o<n;o++)r.set([s(),s(),s(),s()],o*4),a.set([s(),s(),s(),s()],o*4);return i.setAttribute("iR",new Mt(r,4)),i.setAttribute("iS",new Mt(a,4)),i.instanceCount=n,i}var Yc=`

  vec3 boxCentre(vec3 box){
    vec3 fwd = -vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
    vec2 f2 = normalize(fwd.xz + vec2(1e-5));
    return vec3(cameraPosition.x + f2.x*box.x*0.3, cameraPosition.y - 1.6, cameraPosition.z + f2.y*box.z*0.3);
  }
  vec2 boxXZ(vec2 r, vec3 ctr, vec3 box){ return ctr.xz + (fract(r - ctr.xz/box.xz) - 0.5)*box.xz; }
`,cd={transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Ni,blendDst:Xn};function $v(){let e=Qt(mt+Yc+`
    attribute vec4 iR; uniform vec3 uBox; uniform float uAmt; uniform float uPixAng;
    varying float vA; varying float vX; varying vec3 vCol;
    void main(){
      if (iR.w > uAmt) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec3 ctr = boxCentre(uBox);
      float spd = 7.0 + 3.0*fract(iR.w*71.3);
      vec2 drift = uWindDir*(0.5 + uWind*3.2);
      float H = uBox.y;
      float ty = fract(iR.y + uTime*spd/H);
      vec3 p;
      p.xz = boxXZ(iR.xz, ctr, uBox) + drift*(ty*H/spd);
      p.y = ctr.y + H*0.82 - ty*H;
      vec3 vel = normalize(vec3(drift.x, -spd, drift.y));
      float len = spd*0.03 + 0.05;
      vec3 toC = cameraPosition - p; float dist = length(toC);
      vec3 side = normalize(cross(vel, toC/dist));
      float wdt = max(0.0018, dist*uPixAng*0.85);
      vec3 wp = p + side*position.x*wdt - vel*(position.y*0.5 + 0.5)*len;
      vX = position.x;
      float edge = 1.0 - smoothstep(uBox.x*0.34, uBox.x*0.5, length(p.xz - ctr.xz));
      vA = edge*smoothstep(0.3, 1.5, dist)*smoothstep(0.0, 0.05, ty)*smoothstep(-0.05, 0.25, p.y - groundAt(p.xz));

      vec3 V = toC/dist;
      vCol = vA > 0.001 ? skyRad(normalize(vec3(-V.x, 0.4, -V.z)))*0.8 + vanLights(vec3(1.0), V, p)*3.0 : vec3(0.0);
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,`
    varying float vA; varying float vX; varying vec3 vCol;
    void main(){
      float a = vA*(1.0 - vX*vX);
      if (a < 0.002) discard;
      gl_FragColor = vec4(vCol*a*0.5, a*0.3);
    }`,{uBox:{value:new C(26,11,26)},uAmt:{value:0}},Object.assign({side:Ut},cd)),t=new dt(qc(16e3,808),e);return t.frustumCulled=!1,t.renderOrder=9,t}function Kv(){let e=Qt(mt+Yc+`
    attribute vec4 iR; uniform vec3 uBox; uniform float uAmt; uniform float uPixAng;
    varying float vA; varying vec2 vQ; varying vec3 vWP; varying float vBlur;
    void main(){
      if (iR.w > uAmt) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      vec3 ctr = boxCentre(uBox);
      float spd = 0.7 + 0.65*fract(iR.w*51.7);
      float H = uBox.y;
      float ty = fract(iR.y + uTime*spd/H);
      float tf = ty*H/spd;
      vec2 drift = uWindDir*(0.25 + uWind*1.5);
      float ph = iR.w*40.0;
      vec3 p;
      p.xz = boxXZ(iR.xz, ctr, uBox) + drift*tf;

      p.x += sin(uTime*(0.6 + iR.x) + ph)*0.3 + sin(tf*1.1 + ph*2.0)*0.25;
      p.z += cos(uTime*(0.5 + iR.z) + ph)*0.3 + cos(tf*0.9 + ph)*0.2;
      p.y = ctr.y + H*0.85 - ty*H;
      vec3 toC = cameraPosition - p; float dist = length(toC);
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      float size = 0.0055 + 0.0075*pow(fract(iR.w*13.7), 1.5);
      float blur = smoothstep(2.2, 0.5, dist);
      float S = max(size*(1.0 + blur*3.5), dist*uPixAng*1.5);
      vBlur = blur;
      float edge = 1.0 - smoothstep(uBox.x*0.34, uBox.x*0.5, length(p.xz - ctr.xz));
      vA = edge*smoothstep(0.15, 0.5, dist)*clamp(size*2.2/S, 0.2, 1.0)*smoothstep(0.0, 0.05, ty)*smoothstep(-0.02, 0.15, p.y - groundAt(p.xz));
      vQ = position.xy; vWP = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(p + (right*position.x + up*position.y)*S, 1.0);
    }`,mt+`
    varying float vA; varying vec2 vQ; varying vec3 vWP; varying float vBlur;
    void main(){
      float d = length(vQ);
      float a = vA*smoothstep(1.0, mix(0.3, 0.0, vBlur), d)*(1.0 - 0.55*vBlur);
      if (a < 0.003) discard;
      vec3 V = normalize(cameraPosition - vWP);
      float back = pow(max(dot(-V, uSunDir), 0.0), 4.0);
      vec3 c = uSnowCol*(1.0/PI)*(shIrr(vec3(0.0, 1.0, 0.0))*1.5 + uSunCol*(0.6 + back*1.5)) + vanLights(uSnowCol, V, vWP)*1.6;
      c = mix(c, fogColor(-V), fogAmount(vWP));
      gl_FragColor = vec4(c*a, a);
    }`,{uBox:{value:new C(24,10,24)},uAmt:{value:0}},cd),t=new dt(qc(36e3,909),e);return t.frustumCulled=!1,t.renderOrder=9,t}var jv=Gr(256,(n,e)=>{let t=e/2;((r,a,o,l)=>{n.save(),n.translate(r,a),n.rotate(-Math.PI/4);let c=n.createLinearGradient(-l,0,l,0);c.addColorStop(0,"rgb(190,190,190)"),c.addColorStop(.5,"rgb(240,240,240)"),c.addColorStop(1,"rgb(175,175,175)"),n.fillStyle=c,n.beginPath(),n.moveTo(0,-o),n.bezierCurveTo(l*1.2,-o*.5,l,o*.5,0,o*.8),n.bezierCurveTo(-l,o*.5,-l*1.2,-o*.5,0,-o),n.fill(),n.strokeStyle="rgb(120,120,120)",n.lineWidth=2,n.beginPath(),n.moveTo(0,-o*.9),n.lineTo(0,o),n.stroke();for(let u=-3;u<=3;u++)u&&(n.lineWidth=1,n.beginPath(),n.moveTo(0,u*o*.2),n.lineTo(Math.sign(u)*l*.7,u*o*.2-o*.18),n.stroke(),n.beginPath(),n.moveTo(0,u*o*.2),n.lineTo(-Math.sign(u)*l*.7,u*o*.2-o*.18),n.stroke());n.restore()})(t/2,t/2,t*.42,t*.22),n.save(),n.translate(t*1.5,t/2),n.fillStyle="rgb(225,225,225)",n.beginPath();for(let r=0;r<=60;r++){let a=r/60*Math.PI*2,o=t*.38*(.62+.38*Math.pow(Math.abs(Math.cos(a*2.5)),.6))*(a>Math.PI*.35&&a<Math.PI*.65?.4:1);n.lineTo(Math.cos(a-Math.PI/2)*o,Math.sin(a-Math.PI/2)*o)}n.fill(),n.strokeStyle="rgb(140,140,140)",n.lineWidth=1.5;for(let r of[-1.57,-.5,-2.64,.6,-3.7])n.beginPath(),n.moveTo(0,0),n.lineTo(Math.cos(r)*t*.33,Math.sin(r)*t*.33),n.stroke();n.restore(),n.save(),n.translate(t/2,t*1.5);let s=n.createLinearGradient(0,-t*.4,0,t*.4);s.addColorStop(0,"rgb(235,235,235)"),s.addColorStop(1,"rgb(170,170,170)"),n.fillStyle=s,n.beginPath(),n.moveTo(-t*.08,t*.38),n.bezierCurveTo(-t*.36,-t*.05,-t*.4,-t*.4,0,-t*.36),n.bezierCurveTo(t*.4,-t*.4,t*.36,-t*.05,t*.08,t*.38),n.closePath(),n.fill(),n.restore(),n.save(),n.translate(t*1.5,t*1.5),n.fillStyle="rgb(230,230,230)",n.beginPath(),n.ellipse(0,0,t*.26,t*.36,0,0,Math.PI*2),n.fill(),n.restore()});function Qv(){let e=Qt(mt+Jo+Yc+Nr+`
    attribute vec4 iR; attribute vec4 iS;
    uniform vec3 uCanopyC; uniform vec3 uCanopyR; uniform float uLeafAmt; uniform float uPetalAmt; uniform float uPetalShare; uniform vec3 uBox;
    varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying vec3 vCol; varying float vA;
    vec3 rot(vec3 v, vec3 k, float a){ return v*cos(a) + cross(k, v)*sin(a) + k*dot(k, v)*(1.0 - cos(a)); }
    void main(){
      bool petal = fract(iS.z*5.31) < uPetalShare;
      if (iR.w > (petal ? uPetalAmt : uLeafAmt)) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
      bool tree = iS.x < 0.62;
      vec3 p; float landed = 0.0, a = 1.0, t;
      if (tree) {

        float T = 16.0 + 12.0*iS.w;
        float ph = fract(uTime/T + iR.w*13.0);
        t = ph*T;
        vec3 s0 = uCanopyC + (iR.xyz*2.0 - 1.0)*uCanopyR*vec3(0.8, 0.55, 0.8);
        float g0 = groundAt(s0.xz);
        float fallT = max(s0.y - g0, 0.5)/(petal ? 0.8 : 1.15);
        float tf = min(t, fallT);
        vec2 d = uWindDir*(0.25 + uWind*1.5)*tf + vec2(sin(tf*1.6 + iS.y*20.0), cos(tf*1.25 + iS.w*20.0))*0.7*min(tf, 1.5);
        p = vec3(s0.x + d.x, mix(s0.y, g0, tf/fallT), s0.z + d.y);
        p.y = max(p.y, groundAt(p.xz) + 0.012);
        landed = step(fallT, t);
        a = smoothstep(0.0, 0.02, ph)*(1.0 - smoothstep(0.8, 1.0, ph));
      } else {

        vec3 box = uBox;
        vec3 ctr = boxCentre(box);
        float spd = 0.6 + uWind*2.6;
        t = uTime + iR.w*50.0;
        p.xz = boxXZ(iR.xz + uWindDir*uTime*spd/box.xz, ctr, box);
        float gust = fieldAt(p.xz).r;
        float lift = (0.25 + 0.75*max(0.0, sin(t*0.37 + iS.y*9.0)))*(0.5 + 1.8*gust);
        p.y = groundAt(p.xz) + 0.05 + lift*(0.5 + 1.5*iR.y);
        landed = 0.0;
        float edge = 1.0 - smoothstep(box.x*0.34, box.x*0.5, length(p.xz - ctr.xz));
        a = edge*smoothstep(0.4, 1.2, length(cameraPosition - p));
      }

      vec3 k = normalize(vec3(iS.y - 0.5, iS.z - 0.5 + 0.2, iS.w - 0.5));
      float ang = t*(2.2 + 3.5*iS.y) + iS.z*6.283;
      vec3 X = rot(vec3(1.0, 0.0, 0.0), k, ang), Z = rot(vec3(0.0, 0.0, 1.0), k, ang);
      float yaw = iS.y*6.283;
      vec3 Xl = vec3(cos(yaw), 0.0, sin(yaw)), Zl = vec3(-sin(yaw), 0.0, cos(yaw));
      X = normalize(mix(X, Xl, landed)); Z = normalize(mix(Z, Zl, landed));
      float size = petal ? 0.016 + 0.009*iS.w : 0.042 + 0.024*iS.w;
      vec3 wp = p + (X*position.x + Z*position.y)*size;
      int cell = petal ? (iS.x > 0.9 ? 3 : 2) : (iS.w > 0.55 ? 1 : 0);
      vec2 c2 = vec2(float(cell - (cell/2)*2), float(cell/2));
      vUv = (position.xy*0.5 + 0.5)*0.5 + vec2(c2.x, 1.0 - c2.y)*0.5;
      vN = normalize(cross(X, Z));
      float pick = fract(iS.w*7.3 + iR.z);
      vec3 au = mix(uAutA, uAutB, smoothstep(0.25, 0.65, pick));
      au = mix(au, uAutC, smoothstep(0.72, 0.96, pick));
      vCol = petal ? uBlossom*(0.9 + 0.2*iS.y) : au*(0.75 + 0.35*iS.y);
      vA = a;
      vWP = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,mt+`
    uniform sampler2D uFallTex;
    varying vec2 vUv; varying vec3 vWP; varying vec3 vN; varying vec3 vCol; varying float vA;
    void main(){
      vec4 t = texture2D(uFallTex, vUv);
      if (t.a < 0.4 || vA < 0.02) discard;
      vec3 V = normalize(cameraPosition - vWP);
      vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
      vec3 alb = vCol*t.r*(1.0 - 0.25*uWet);
      float ndl = dot(N, uSunDir);
      float sh = shadowAt(vWP, 0.003, 1.5)*cloudAt(vWP);
      float tr = pow(max(dot(-V, uSunDir), 0.0), 3.0);

      vec3 c = uSunCol*sh*alb*(1.0/PI)*(0.35 + 0.65*abs(ndl) + tr*1.8);
      c += alb*(1.0/PI)*shIrr(normalize(N*0.4 + vec3(0.0, 0.8, 0.0)))*1.1;
      c += vanLights(alb, N, vWP);
      c = mix(c, fogColor(-V), fogAmount(vWP));
      gl_FragColor = vec4(c*vA, vA);
    }`,Object.assign({},Ot,{uFallTex:{value:jv},uLeafAmt:{value:0},uPetalAmt:{value:0},uPetalShare:{value:0},uBox:{value:new C(22,4,22)}}),{side:Ut,transparent:!0,depthWrite:!0,blending:Fi,blendSrc:Ni,blendDst:Xn}),t=new dt(qc(1500,1717),e);return t.frustumCulled=!1,t.renderOrder=6,t}var ls=900,He={n:0,p:new Float32Array(ls*3),v:new Float32Array(ls*3),age:new Float32Array(ls),life:new Float32Array(ls),spin:new Float32Array(ls)},Js=new gn;Js.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));Js.setIndex([0,1,2,0,2,3]);var zr=new Mt(new Float32Array(ls*4),4);zr.setUsage(Os);Js.setAttribute("iP",zr);Js.instanceCount=0;var ex=Qt(mt+`
  attribute vec4 iP; varying vec2 vUv; varying float vA; varying vec3 vWP;
  void main(){
    vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
    vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
    float s = 0.03;
    float r = iP.w*6.283;
    vec2 q = vec2(position.x*cos(r*0.15) - position.y*sin(r*0.15), position.x*sin(r*0.15) + position.y*cos(r*0.15));
    vec3 wp = iP.xyz + (right*q.x + up*q.y)*s;
    vUv = position.xy*0.5+0.5; vA = clamp(iP.w, 0.0, 1.0); vWP = iP.xyz;
    gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
  }`,mt+`
  uniform sampler2D uSeed; varying vec2 vUv; varying float vA; varying vec3 vWP;
  void main(){
    vec4 t = texture2D(uSeed, vUv);
    float a = t.a*vA;
    if (a < 0.02) discard;
    vec3 V = normalize(cameraPosition - vWP);
    float back = pow(max(dot(-V, uSunDir), 0.0), 3.0);
    vec3 c = t.rgb*(1.0/PI)*(shIrr(vec3(0,1,0))*1.2 + uSunCol*(0.8 + 4.5*back));
    c = mix(c, fogColor(-V), fogAmount(vWP));
    gl_FragColor = vec4(c*a, a);
  }`,{uSeed:{value:Xv}},{transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Ni,blendDst:Xn}),Zc=new dt(Js,ex);Zc.frustumCulled=!1;Zc.renderOrder=6;function tx(n,e,t,i){for(let s=0;s<i&&!(He.n>=ls);s++){let r=He.n++,a=Math.random()*Math.PI*2,o=Math.random()*2-1,l=Math.sqrt(1-o*o);He.p[r*3]=n+Math.cos(a)*l*.02,He.p[r*3+1]=e+o*.02,He.p[r*3+2]=t+Math.sin(a)*l*.02,He.v[r*3]=Math.cos(a)*l*.5,He.v[r*3+1]=.35+Math.abs(o)*.4,He.v[r*3+2]=Math.sin(a)*l*.5,He.age[r]=0,He.life[r]=9+Math.random()*9,He.spin[r]=Math.random()}}function nx(n,e){let t=q.uWindDir.value,i=q.uWind.value,s=He.n;for(let a=0;a<s;a++){if(He.age[a]+=n,He.age[a]>He.life[a]){s--,He.p.copyWithin(a*3,s*3,s*3+3),He.v.copyWithin(a*3,s*3,s*3+3),He.age[a]=He.age[s],He.life[a]=He.life[s],He.spin[a]=He.spin[s],a--;continue}let o=He.p[a*3],l=He.p[a*3+1],c=He.p[a*3+2],u=Qn(o*.05-t.x*e*.05,c*.05-t.y*e*.05,2),d=t.x*i*(.9+2.2*u)+Math.sin(e*.7+a)*.25,h=t.y*i*(.9+2.2*u)+Math.cos(e*.6+a*1.3)*.25,f=.18+Math.sin(e*.9+a*.7)*.22-.08,g=1-Math.exp(-n*1.4);He.v[a*3]+=(d-He.v[a*3])*g,He.v[a*3+1]+=(f-He.v[a*3+1])*g,He.v[a*3+2]+=(h-He.v[a*3+2])*g,He.p[a*3]+=He.v[a*3]*n,He.p[a*3+1]=Math.max(He.p[a*3+1]+He.v[a*3+1]*n,Nt(o,c)+.3),He.p[a*3+2]+=He.v[a*3+2]*n}He.n=s;let r=zr.array;for(let a=0;a<s;a++){let o=He.age[a],l=He.life[a],c=pt(0,.3,o)*(1-pt(l-2.5,l,o));r[a*4]=He.p[a*3],r[a*4+1]=He.p[a*3+1],r[a*4+2]=He.p[a*3+2],r[a*4+3]=c*.999}zr.needsUpdate=!0,zr.clearUpdateRanges?.(),Js.instanceCount=s}function ix(){let e=new gn;e.setAttribute("position",new ct([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=gi(5),i=new Float32Array(880);for(let a=0;a<220;a++)i.set([(t()-.5)*30,t()*3.2+.15,-1-t()*28,t()],a*4);e.setAttribute("iA",new Mt(i,4)),e.instanceCount=220;let s=Qt(mt+`
    attribute vec4 iA; uniform vec3 uHome; varying vec2 vUv; varying float vB; varying vec3 vWP;
    void main(){
      vec3 p = iA.xyz;
      float t = uTime*0.12 + iA.w*40.0;
      p.x += sin(t*1.3 + iA.w*9.0)*0.8 + uWindDir.x*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
      p.z += cos(t*1.1 + iA.w*5.0)*0.8 + uWindDir.y*mod(uTime*0.35 + iA.w*30.0, 30.0) - 6.0;
      p.y += sin(t*2.0 + iA.w*3.0)*0.35;
      p += uHome;
      vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
      vec3 up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
      float s = 0.006 + 0.006*fract(iA.w*13.0);
      vec3 wp = p + (right*position.x + up*position.y)*s;
      vec3 V = normalize(cameraPosition - p);
      vB = pow(max(dot(-V, uSunDir), 0.0), 6.0)*smoothstep(0.0, 0.25, fract(iA.w*31.0 + uTime*0.03))*smoothstep(1.0, 0.75, fract(iA.w*31.0 + uTime*0.03));
      vUv = position.xy; vWP = p;
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,mt+`
    varying vec2 vUv; varying float vB; varying vec3 vWP;
    void main(){
      float d = length(vUv); if (d > 1.0) discard;
      float a = smoothstep(1.0, 0.0, d);
      vec3 c = uSunCol*vB*a*0.9*shadowAt(vWP, 0.0008, 1.5);
      gl_FragColor = vec4(c, 1.0);
    }`,{uHome:{value:new C(ot.x,0,ot.z)}},{transparent:!0,depthWrite:!1,blending:is}),r=new dt(e,s);return r.frustumCulled=!1,r.renderOrder=7,r}var Nr=`
uniform mat4 uTreeM; uniform vec3 uTreeBase; uniform float uTreeH; uniform float uSway; uniform vec3 uLeafTint; uniform vec3 uBarkTint;
uniform vec3 uBlossom; uniform vec3 uAutA; uniform vec3 uAutB; uniform vec3 uAutC;
vec3 treeWind(vec3 p, float leaf){
  float h = clamp((p.y - uTreeBase.y)/uTreeH, 0.0, 1.4);
  float g = gustAt(uTreeBase.xz + (p.xz - uTreeBase.xz)*0.35);
  vec2 wd = uWindDir; vec2 pd = vec2(-wd.y, wd.x);
  float sway = (0.3 + 0.7*g)*uWind*uSway;
  float t = uTime;
  vec3 off = vec3(wd.x, 0.0, wd.y)*(sway*0.55 + sin(t*0.85)*0.16*sway)*h*h;
  off += vec3(pd.x, 0.0, pd.y)*sin(t*0.61 + 1.3)*0.08*sway*h*h;
  vec2 r2 = p.xz - uTreeBase.xz; float r = length(r2);
  float bw = smoothstep(1.5, 8.0, r)*smoothstep(0.15, 0.6, h);
  vec3 n3 = textureLod(uNoise, p.xz*0.045 + vec2(t*0.045, -t*0.035), 0.0).rgb - 0.5;
  off += vec3(n3.x, n3.y*0.8, n3.z)*bw*sway*1.25;
  off.y += sin(t*1.6 + r*0.55 + p.x*0.3)*0.09*bw*sway;
  if (leaf > 0.0) {
    vec3 f = vec3(sin(t*8.3 + p.x*7.1 + p.y*3.3), sin(t*9.7 + p.z*6.3 + p.x*2.0), sin(t*7.1 + p.y*5.7 + p.z*2.2));
    off += f*0.032*leaf*(0.35 + g)*uWind;
  }
  return off;
}
`,sx=`
vec3 perturb(vec3 N, vec3 p, vec2 uv, vec3 tn){
  vec3 dp1 = dFdx(p), dp2 = dFdy(p); vec2 du1 = dFdx(uv), du2 = dFdy(uv);
  vec3 d2p = cross(dp2, N), d1p = cross(N, dp1);
  vec3 T = d2p*du1.x + d1p*du2.x, B = d2p*du1.y + d1p*du2.y;
  float inv = inversesqrt(max(max(dot(T,T), dot(B,B)), 1e-12));
  return normalize(mat3(T*inv, B*inv, N)*tn);
}
`;function rx(n){let t=new DataView(n.buffer,n.byteOffset,n.byteLength).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(n.subarray(4,4+t))),s=4+t+(4-t%4)%4,r=(l,c,u)=>new l(n.buffer.slice(n.byteOffset+s+c,n.byteOffset+s+c+u*l.BYTES_PER_ELEMENT)),a={};for(let[l,c]of Object.entries(i.parts)){let u=r(Uint16Array,c.pos,c.count*3),d=new Float32Array(c.count*3);for(let M=0;M<c.count;M++)for(let T=0;T<3;T++)d[M*3+T]=c.pmin[T]+u[M*3+T]/65535*(c.pmax[T]-c.pmin[T]);let h=r(Int8Array,c.nor,c.count*4),f=new Float32Array(c.count*3);for(let M=0;M<c.count;M++)for(let T=0;T<3;T++)f[M*3+T]=h[M*4+T]/127;let g=r(Float32Array,c.uv,c.count*2),_=r(Uint8Array,c.mat,c.count),m=c.idx32?r(Uint32Array,c.idx,c.tris*3):r(Uint16Array,c.idx,c.tris*3),p=new Zt;p.setAttribute("position",new yt(d,3)),p.setAttribute("normal",new yt(f,3)),p.setAttribute("uv",new yt(g,2)),p.setAttribute("aMat",new yt(new Float32Array(_),1)),p.setIndex(new yt(m,1)),a[l]=p}let o={};for(let[l,c]of Object.entries(i.instances)){let u=r(Uint16Array,c.off,c.count*12),d=new Float32Array(c.count*12);for(let h=0;h<d.length;h++)d[h]=Ev(u[h]);o[l]={count:c.count,data:d}}return{parts:a,inst:o}}var Ot={uTreeM:{value:new _t},uTreeBase:{value:new C},uTreeH:{value:13},uCanopyC:{value:new C},uCanopyR:{value:new C(8,5,8)},uSway:{value:1},uLeafTint:{value:new C(.8,.86,.72)},uBarkTint:{value:new C(.92,.88,.84)},uBlossom:{value:new C(.25,.17,.69)},uAutA:{value:new C},uAutB:{value:new C},uAutC:{value:new C}},Yo=new Wn,Pc=new Wn;function ax(n){let e=mt+Nr+`
    attribute float aMat;
    varying vec3 vWP; varying vec3 vN; varying vec2 vUv;
    void main(){
      vec4 w = uTreeM*vec4(position, 1.0);
      w.xyz += treeWind(w.xyz, 0.0);
      vWP = w.xyz; vN = normalize(mat3(uTreeM)*normal); vUv = uv;
      gl_Position = projectionMatrix*viewMatrix*w;
    }`,t=(l,c,u)=>mt+Nr+sx+`
    uniform sampler2D uMap; uniform sampler2D uNor; uniform vec3 uCanopyC; uniform vec3 uCanopyR;
    varying vec3 vWP; varying vec3 vN; varying vec2 vUv;
    void main(){
      vec3 V = normalize(cameraPosition - vWP);
      vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
      vec3 tn = texture2D(uNor, vUv).xyz*2.0 - 1.0;
      N = perturb(N, vWP, vUv, normalize(tn*vec3(1.0,1.0,0.9)));
      vec3 alb = texture2D(uMap, vUv).rgb*${u};
      alb *= 1.0 - 0.35*uWet;
      float up = smoothstep(0.2, 0.75, normalize(vN).y + (tn.x - 0.0)*0.15);
      alb = mix(alb, uSnowCol*0.9, uSnow*up*0.92);
      float inside = length((vWP - uCanopyC)/uCanopyR);
      float ao = mix(0.35, 1.0, smoothstep(0.2, 1.05, inside))*mix(0.55, 1.0, smoothstep(0.0, 2.5, vWP.y - uTreeBase.y));
      ao = mix(ao, 1.0, uSeason.w*0.55);
      float sh = shadowAt(vWP + N*0.04, 0.0009, 1.2)*cloudAt(vWP);
      vec3 c = sunLight(alb, N, V, sh, 0.78, 0.0, vec3(0.0));
      c += alb*(1.0/PI)*shIrr(N)*ao;
      c = mix(c, fogColor(-V), fogAmount(vWP));
      gl_FragColor = vec4(c, 1.0);
    }`,i=l=>mt+Nr+`
    attribute float aMat; attribute vec3 iM0; attribute vec3 iM1; attribute vec3 iM2; attribute vec3 iM3;
    varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying float vMat; varying vec2 vClu;
    void main(){

      vClu = vec2(fract(sin(dot(iM3, vec3(12.9898, 78.233, 37.719)))*43758.5453), fract(sin(dot(iM3, vec3(39.346, 11.135, 83.155)))*24634.6345));
      vec3 lp = iM0*position.x + iM1*position.y + iM2*position.z + iM3;
      vec3 ln = iM0*normal.x + iM1*normal.y + iM2*normal.z;
      vec4 w = uTreeM*vec4(lp, 1.0);
      w.xyz += treeWind(w.xyz, aMat > 0.5 ? 1.0 : 0.35);
      vWP = w.xyz; vN = normalize(mat3(uTreeM)*ln); vUv = uv; vMat = aMat;
      gl_Position = projectionMatrix*viewMatrix*w;
    }`,s=mt+Nr+`
    uniform sampler2D uLeaf; uniform sampler2D uBark; uniform vec3 uCanopyC; uniform vec3 uCanopyR; uniform float uA2C;
    varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying float vMat; varying vec2 vClu;
    void main(){

      if (vMat > 0.5 && vClu.x > 1.0 - 0.18*uSeason.z - 0.985*uSeason.w) discard;
      vec4 tx = vMat > 0.5 ? texture2D(uLeaf, vUv) : vec4(texture2D(uBark, vUv).rgb, 1.0);
      float a = tx.a;
      if (uA2C > 0.5) { a = clamp((a - 0.42)/max(fwidth(a), 1e-4) + 0.5, 0.0, 1.0); if (a < 0.01) discard; }
      else if (a < 0.45) discard;
      vec3 V = normalize(cameraPosition - vWP);
      vec3 N = normalize(vN);
      vec3 rel = (vWP - uCanopyC)/uCanopyR;
      float inside = length(rel);
      vec3 Nc = normalize(rel/uCanopyR);
      if (dot(N, Nc) < 0.0) N = -N;
      N = normalize(mix(N, Nc, 0.62));
      vec3 alb = tx.rgb*uLeafTint;
      float turned = 0.0;
      if (vMat > 0.5) {
        float l = dot(tx.rgb, vec3(0.299, 0.587, 0.114));

        float bloom = step(vClu.y, 0.62);
        vec3 sp = mix(alb*vec3(1.06, 1.18, 0.78), uBlossom*min(0.22 + 4.2*l, 1.1), bloom*0.94);

        float pick = fract(vClu.y*3.7 + vClu.x*0.31);
        vec3 au = mix(uAutA, uAutB, smoothstep(0.25, 0.65, pick));
        au = mix(au, uAutC, smoothstep(0.72, 0.96, pick))*min(0.16 + 5.0*l, 1.0);
        au = mix(au, alb*vec3(1.15, 1.0, 0.55), step(0.9, vClu.y)*0.75);
        alb = alb*uSeason.y + sp*uSeason.x + au*(uSeason.z + uSeason.w);
        turned = uSeason.z + uSeason.w + uSeason.x*bloom;
      } else {
        float up = smoothstep(0.2, 0.75, normalize(vN).y);
        alb = mix(alb, uSnowCol*0.9, uSnow*up*0.9);
      }
      alb *= 1.0 - 0.3*uWet;
      float ao = mix(0.22, 1.0, smoothstep(0.25, 1.05, inside));
      ao = mix(ao, 1.0, uSeason.w*0.55);
      float sh = shadowAt(vWP, 0.0016, 1.6)*cloudAt(vWP);
      sh *= mix(0.45, 1.0, smoothstep(0.35, 1.0, inside));
      vec3 c;
      if (vMat > 0.5) {
        float ndl = dot(N, uSunDir);
        float wrap = max((ndl + 0.6)/1.6, 0.0);
        float fwd = pow(max(dot(-V, uSunDir), 0.0), 4.0);
        vec3 tcol = alb*mix(vec3(1.5, 1.85, 0.6), vec3(1.55, 1.3, 0.75), turned);
        vec3 H = normalize(uSunDir + V);
        float spec = pow(max(dot(N, H), 0.0), 40.0)*0.25*max(ndl, 0.0);
        c = uSunCol*sh*(alb*(1.0/PI)*wrap*0.9 + tcol*(1.0/PI)*(fwd*1.5 + max(-ndl, 0.0)*0.3) + vec3(spec));
        c += alb*(1.0/PI)*shIrr(normalize(N + vec3(0.0, 0.9, 0.0)))*ao;
      } else {
        c = sunLight(alb, N, V, sh, 0.7, 0.0, vec3(0.0));
        c += alb*(1.0/PI)*shIrr(N)*ao;
      }
      c = mix(c, fogColor(-V), fogAmount(vWP));
      gl_FragColor = vec4(c, a);
    }`,r=l=>mt+`
    uniform sampler2D uLeaf; varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying float vMat; ${l?"varying vec2 vClu;":""}
    void main(){ ${l?"if (vMat > 0.5 && (vClu.x > 1.0 - 0.18*uSeason.z - 0.985*uSeason.w || texture2D(uLeaf, vUv).a < 0.5)) discard;":""} gl_FragColor = vec4(1.0); }`,a=l=>Object.assign({},Ot,l),o=zt.msaa>0;return{trunk:Qt(e,t("","","uBarkTint"),a({uMap:{value:n.trunk},uNor:{value:n.trunkN}}),{side:Ut}),branch:Qt(e,t("","","uBarkTint*vec3(1.033, 1.023, 1.024)"),a({uMap:{value:n.branch},uNor:{value:n.branchN}}),{side:Ut}),leaf:Qt(i(!1),s,a({uLeaf:{value:n.leaf},uBark:{value:n.branch},uA2C:{value:o?1:0}}),{side:Ut,alphaToCoverage:o}),barkDepth:Qt(e.replace("varying vec3 vWP; varying vec3 vN; varying vec2 vUv;","varying vec3 vWP; varying vec3 vN; varying vec2 vUv; varying float vMat;"),r(!1),a({}),{side:Ut}),leafDepth:Qt(i(!0),r(!0),a({uLeaf:{value:n.leaf}}),{side:Ut})}}var Jc=null,ko=null;function ox(n,e){let t=ax(e);Jc=n;let i=n.parts.trunk.attributes.position.array,s=0,r=0,a=0,o=1e9;for(let c=0;c<i.length;c+=3)o=Math.min(o,i[c+1]);for(let c=0;c<i.length;c+=3)i[c+1]<o+.6&&(s+=i[c],r+=i[c+2],a++);ko=new C(s/a,o,r/a),n.parts.branches.computeBoundingBox();let l=(c,u,d)=>{let h=new dt(c,u);h.frustumCulled=!1,Yo.add(h);let f=new dt(c,d);f.frustumCulled=!1,Pc.add(f)};l(n.parts.trunk,t.trunk,t.barkDepth),l(n.parts.branches,t.branch,t.barkDepth);for(let c of"abcde"){let u=n.parts["leaf_"+c],d=n.inst["leaf_"+c],h=new gn;for(let _ of["position","normal","uv","aMat"])h.setAttribute(_,u.attributes[_]);h.setIndex(u.index);let f=d.data,g=[0,1,2,3].map(()=>new Float32Array(d.count*3));for(let _=0;_<d.count;_++)for(let m=0;m<4;m++)for(let p=0;p<3;p++)g[m][_*3+p]=f[_*12+m*3+p];g.forEach((_,m)=>h.setAttribute("iM"+m,new Mt(_,3))),h.instanceCount=d.count,l(h,t.leaf,t.leafDepth)}return qo.add(Pc),Bt.add(Yo),Ic()}function Ic(){let n=.72*Q.treeScale,e=Nt(Q.treeX,Q.treeZ)-.25*Q.treeScale,t=new _t().makeTranslation(Q.treeX,e,Q.treeZ).multiply(new _t().makeRotationY(-.7+qt.degToRad(Q.treeTurn))).multiply(new _t().makeScale(n,n,n)).multiply(new _t().makeTranslation(-ko.x,-ko.y,-ko.z));Ot.uTreeM.value.copy(t),Ot.uTreeBase.value.set(Q.treeX,e,Q.treeZ),q.uTreeXZ.value.set(Q.treeX,Q.treeZ),Ot.uTreeH.value=19.3*n;let i=Jc.parts.branches.boundingBox.clone().applyMatrix4(t),s=i.getCenter(new C),r=i.getSize(new C);return Ot.uCanopyC.value.set(s.x,s.y+r.y*.08,s.z),Ot.uCanopyR.value.set(r.x*.55,r.y*.5,r.z*.55),Yo.visible=Pc.visible=!!Q.tree,mi={center:s,radius:Math.max(r.x,r.y,r.z)*.62,size:r,base:new C(Q.treeX,e,Q.treeZ),bb:i},qe.birdMesh&&fd(),nt&&nt.patch&&ld(),St.mesh&&(St.hw=Math.max(i.max.x-i.min.x,i.max.z-i.min.z)*.56,St.hh=(i.max.y-e)*1.04,St.mesh.material.uniforms.uSize.value.set(St.hw,St.hh),St.last=-9),mi}var St={rts:[],cam:new ci(-1,1,1,-1,1,400),mesh:null,last:-9,hw:10,hh:16};function lx(){for(let a=0;a<3;a++)St.rts.push(new kt(384,480,{type:tn,depthBuffer:!0,generateMipmaps:!0,minFilter:bn,magFilter:tt}));let n=mi.bb;St.hw=Math.max(n.max.x-n.min.x,n.max.z-n.min.z)*.56,St.hh=(n.max.y-mi.base.y)*1.04;let e=gi(31),t=[],i=[];for(let a=0;a<34;a++){let o=(e()*2-1)*(e()<.75?.85:1.35);if(Math.abs(o-.42)<.12)continue;let l=200+Math.pow(e(),1.1)*700,c=1+Math.floor(e()*e()*7),u=o;for(let d=0;d<c;d++){u+=(8+e()*22)/l;let h=l+(e()-.5)*40,f=ot.x+Math.sin(u)*h,g=ot.z-Math.cos(u)*h,_=.4+.75*e()*e()+.25*e();t.push(f,Nt(f,g)-.6,g,_*(e()<.5?-1:1)),i.push(Math.floor(e()*3)+.6+.5*e())}}let s=new gn;s.setAttribute("position",new ct([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("iP",new Mt(new Float32Array(t),4)),s.setAttribute("iV",new Mt(new Float32Array(i),1)),s.instanceCount=t.length/4;let r=Qt(mt+`
    attribute vec4 iP; attribute float iV; uniform vec2 uSize; varying vec2 vUv; varying vec3 vWP; varying float vView;
    void main(){
      vec3 base = iP.xyz;
      vec2 to = normalize(cameraPosition.xz - base.xz);
      vec3 right = vec3(-to.y, 0.0, to.x);
      float s = abs(iP.w);
      float squash = fract(iV)*1.0 + 0.0;
      vView = floor(iV);
      vec3 wp = base + right*position.x*uSize.x*s*(0.75 + 0.5*squash) + vec3(0.0, position.y*uSize.y*s*(1.15 - 0.3*squash), 0.0);
      vUv = vec2((iP.w < 0.0 ? -position.x : position.x)*0.5 + 0.5, position.y);
      vWP = wp;
      gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    }`,mt+`
    uniform sampler2D uImp0; uniform sampler2D uImp1; uniform sampler2D uImp2; varying vec2 vUv; varying vec3 vWP; varying float vView;
    void main(){
      vec4 t = vView < 0.5 ? texture2D(uImp0, vUv) : vView < 1.5 ? texture2D(uImp1, vUv) : texture2D(uImp2, vUv);
      float a = clamp((t.a - 0.5)/max(fwidth(t.a), 1e-3) + 0.5, 0.0, 1.0);
      if (a < 0.02) discard;
      vec3 c = t.rgb/max(t.a, 0.3)*0.7;
      vec3 V = normalize(cameraPosition - vWP);
      c = mix(c, fogColor(-V), fogAmount(vWP));
      gl_FragColor = vec4(c, a);
    }`,{uImp0:{value:St.rts[0].texture},uImp1:{value:St.rts[1].texture},uImp2:{value:St.rts[2].texture},uSize:{value:new ke(St.hw,St.hh)}},{alphaToCoverage:zt.msaa>0,side:Ut});St.mesh=new dt(s,r),St.mesh.frustumCulled=!1,Bt.add(St.mesh)}function cx(){let n=mi.base,e=St.cam,t=q.uFog.value,i=q.uCloud.value;q.uFog.value=0,q.uCloud.value=0;let s=Bt.children.map(a=>a.visible);Bt.children.forEach(a=>a.visible=a===Yo);let r=Math.atan2(n.x-ot.x,-(n.z-ot.z));St.rts.forEach((a,o)=>{let l=r+o*2.1,c=new C(Math.sin(l),0,-Math.cos(l));e.left=-St.hw,e.right=St.hw,e.top=St.hh,e.bottom=0,e.position.set(n.x,n.y,n.z).addScaledVector(c,-150),e.lookAt(n.x,n.y,n.z),e.near=100,e.far=220,e.updateProjectionMatrix(),e.updateMatrixWorld(),at.setRenderTarget(a),at.setClearColor(0,0),at.clear(!0,!0,!1),at.render(Bt,e)}),Bt.children.forEach((a,o)=>a.visible=s[o]),q.uFog.value=t,q.uCloud.value=i,at.setClearColor(0,1)}var le={mesh:null,video:null,lights:0,target:0,manual:!1,t0:-9,ref:1,front:new C,own:!1,W:1,H:1,groundV:0},ux=mt+`
    uniform sampler2D uVid; uniform sampler2D uMask; uniform vec3 uVanLight; uniform float uLights; uniform float uReady;
    uniform float uMode; uniform float uMaskOn;
    varying vec2 vUv; varying vec3 vWP;
    vec3 toLin(vec3 c){ return mix(c/12.92, pow((c + 0.055)/1.055, vec3(2.4)), step(0.04045, c)); }
    void main(){
      vec3 cp; float a;
      if (uMode < 0.5) {

        cp = texture2D(uVid, vec2(vUv.x*0.5, vUv.y)).rgb;
        a = texture2D(uVid, vec2(0.5 + vUv.x*0.5, vUv.y)).r;
        a = clamp((a - 0.04)/0.92, 0.0, 1.0);
        cp = clamp(cp/max(a, 0.02), 0.0, 1.0);
      } else if (uMode < 1.5) {

        vec3 c = texture2D(uVid, vUv).rgb;
        float g = c.g - max(c.r, c.b);
        a = 1.0 - clamp((g - 0.08)/0.30, 0.0, 1.0);
        cp = vec3(c.r, min(c.g, max(c.r, c.b)*1.02), c.b);
      } else if (uMode < 2.5) {
        vec4 c = texture2D(uVid, vUv); cp = c.rgb; a = c.a;
      } else {
        cp = texture2D(uVid, vUv).rgb; a = 1.0;
      }
      a *= uReady;
      vec4 m = uMaskOn > 0.5 ? texture2D(uMask, vUv) : vec4(0.0);
      vec3 col = toLin(cp);
      vec3 lit = col*uVanLight;
      vec3 V = normalize(cameraPosition - vWP);

      float win = m.r*uReady;
      float glow = uLights*(0.8 + 0.2*smoothstep(0.35, 0.8, vUv.y));
      vec3 glass = vec3(0.012, 0.014, 0.018)*uVanLight + fogColor(reflect(-V, vec3(0.0, 1.0, 0.0)))*0.05;
      vec3 winC = mix(glass, uWinCol*2.6, glow);
      float wa = win*0.94;
      vec3 c = lit*a + winC*wa*(1.0 - a);
      float alpha = a + wa*(1.0 - a);

      c += uHeadCol*m.g*uLights*36.0*uReady;
      c += vec3(1.0, 0.45, 0.08)*m.b*uLights*5.0*uReady;
      alpha = max(alpha, max(m.g, m.b)*uLights*uReady);
      c = mix(c, fogColor(-V)*alpha, fogAmount(vWP));
      gl_FragColor = vec4(c, alpha);
    }`;function Gh(n){let e=document.createElement("video");e.muted=!0,e.loop=!0,e.playsInline=!0,e.autoplay=!0,e.preload="auto",e.setAttribute("playsinline",""),e.setAttribute("muted",""),e.crossOrigin="anonymous",e.src=n;let t=()=>e.play().catch(()=>{});return t(),window.addEventListener("pointerdown",t,{once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden||t()}),e}async function hx(){let n=await Ac("van.json");le.meta=n;let e=Qt(mt+`
    varying vec2 vUv; varying vec3 vWP;
    void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,ux,{uVid:{value:null},uMask:{value:null},uVanLight:{value:new C(1,1,1)},uLights:{value:0},uReady:{value:0},uMode:{value:0},uMaskOn:{value:1},uHeadCol:{value:new C(1,.93,.8)},uWinCol:{value:new C(1,.64,.33)}},{transparent:!0,depthWrite:!1,blending:Fi,blendSrc:Ni,blendDst:Xn}),t=new dt(new Pi(1,1),e);t.renderOrder=4,Bt.add(t),le.mesh=t,Pn("van_mask.webp").then(i=>{let s=ui(i,!1,{clamp:!0});s.generateMipmaps=!1,s.minFilter=tt,e.uniforms.uMask.value=s}),le.beams=[Xh(),Xh()],await ud(await window.MEADOW_SUBJECT||null)}async function ud(n){let e=le.mesh.material.uniforms;e.uReady.value=0,le.video&&(le.video.pause(),le.video.removeAttribute("src"),le.video.load(),le.video=null),e.uVid.value&&e.uVid.value.dispose();let t=le.meta;if(!n||n.kind==="ours"){le.own=!1;let i=Gh(Vc("van.mp4"));le.video=i;let s=new Ds(i);s.colorSpace=Tn,s.minFilter=tt,s.magFilter=tt,s.generateMipmaps=!1,e.uVid.value=s,e.uMode.value=0,e.uMaskOn.value=1,le.W=t.widthM,le.H=t.heightM,le.groundV=t.groundV,le.lamps=t.lamps,le.hitBox=[.02,.62,.06,.97];let r=()=>e.uReady.value=1;i.addEventListener("loadeddata",r),i.readyState>=2&&r()}else{le.own=!0;let i=ze(+n.height||3,.3,30),s=1,r=1,a;if(n.kind==="video"){let o=Gh(n.url);le.video=o,await new Promise(l=>{o.readyState>=1?l():(o.addEventListener("loadedmetadata",l,{once:!0}),o.addEventListener("error",l,{once:!0}))}),s=o.videoWidth||16,r=o.videoHeight||9,a=new Ds(o),o.addEventListener("loadeddata",()=>e.uReady.value=1),o.readyState>=2&&(e.uReady.value=1)}else{let o=new Image;await new Promise(l=>{o.onload=l,o.onerror=l,o.src=n.url}),s=o.naturalWidth||1,r=o.naturalHeight||1,a=new Yt(o),a.needsUpdate=!0,e.uReady.value=1}a.colorSpace=Tn,a.minFilter=tt,a.magFilter=tt,a.generateMipmaps=!1,e.uVid.value=a,e.uMode.value=n.key==="green"?1:n.key==="none"?3:2,e.uMaskOn.value=0,le.aspect=s/r,le.H=i,le.W=i*le.aspect,le.groundV=.01,le.lamps=null,le.hitBox=[.04,.96,.02,.98]}$c()}function $c(){if(!le.mesh)return;let n=Q.vanScale,e=le.W*n,t=le.H*n,i=new Pi(e,t);i.translate(0,t/2-le.groundV*t,0),le.mesh.geometry.dispose(),le.mesh.geometry=i;let s=Q.vanX,r=Q.vanZ,a=Nt(s,r)-.04,o=new C(ot.x-s,0,ot.z-r).normalize();le.mesh.position.set(s,a,r),le.mesh.rotation.y=Math.atan2(o.x,o.z),le.mesh.visible=!!Q.van,le.toCam=o;let l=Math.atan2(o.x,o.z)-qt.degToRad(34-Q.vanTurn);le.front.set(Math.sin(l),-.17,Math.cos(l)).normalize();let c=new C(o.z,0,-o.x),d=(le.lamps||[[.4,.3],[.6,.3]]).map(([f,g])=>new C(s,a,r).addScaledVector(c,(f-.5)*e).add(new C(0,(g-le.groundV)*t,0)).addScaledVector(o,.6*n));le.lamp=d[0],le.lamp2=d[1],le.inside=new C(s,a+1.5*n,r).addScaledVector(o,.2);let h=qt.degToRad(4);le.dir1=le.front.clone().applyAxisAngle(Wh,h),le.dir2=le.front.clone().applyAxisAngle(Wh,-h),q.uHeadDir.value.copy(le.dir1),q.uHeadDir2.value.copy(le.dir2),le.beams.forEach((f,g)=>{f.position.copy(d[g]),f.quaternion.setFromUnitVectors(new C(0,-1,0),(g?le.dir2:le.dir1).clone().normalize())}),q.uVanPos.value.set(s,r,2.6*Math.max(.4,n*Math.min(1.6,le.W/3.74)),q.uVanPos.value.w),le.right=c,le.gy=a}var Wh=new C(0,1,0);function Xh(){let t=12*Math.tan(qt.degToRad(12)),i=new mr(.06,t,12,32,12,!0);i.translate(0,-12/2,0);let s=Qt(mt+`
    varying float vT; varying vec3 vWP; varying vec3 vN;
    void main(){ vT = -position.y/${12 .toFixed(1)}; vec4 w = modelMatrix*vec4(position, 1.0); vWP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`,mt+`
    uniform float uOn; uniform vec3 uCol; varying float vT; varying vec3 vWP; varying vec3 vN;
    void main(){
      vec3 V = normalize(cameraPosition - vWP);
      float edge = pow(abs(dot(normalize(vN), V)), 1.6);
      float a = uOn*edge*(pow(1.0 - vT, 2.2)*0.26 + exp(-vT*14.0)*0.5)*smoothstep(0.0, 0.015, vT);
      gl_FragColor = vec4(uCol*a, 1.0);
    }`,{uOn:{value:0},uCol:{value:new C(1,.88,.7)}},{transparent:!0,depthWrite:!1,blending:is,side:Ut}),r=new dt(i,s);return r.renderOrder=8,r.frustumCulled=!1,Bt.add(r),r}function hd(){let n=q.uSH.value,e=le.toCam.clone().multiplyScalar(.8).add(new C(0,.6,0)).normalize(),t=e.x,i=e.y,s=e.z,r=[0,1,2].map(c=>{let u=d=>d.getComponent(c);return Math.max(0,3.141593*.282095*u(n[0])+2.094395*.488603*(u(n[1])*i+u(n[2])*s+u(n[3])*t)+.785398*(1.092548*(u(n[4])*t*i+u(n[5])*i*s+u(n[7])*t*s)+.315392*u(n[6])*(3*s*s-1)+.546274*u(n[8])*(t*t-i*i)))}),a=q.uSunDir.value,o=q.uSunCol.value,l=Math.max(0,e.dot(a))*.9+.12*Math.max(0,a.y);return[r[0]+o.x*l,r[1]+o.y*l,r[2]+o.z*l]}function dx(n){if(!le.mesh)return;let e=Q.lights==="on"?!0:Q.lights==="off"?!1:q.uNight.value>.45,t=!le.own&&!!Q.van&&e!==le.manual;t!==(le.target===1)&&(le.target=t?1:0,le.t0=k.time,k.time>1&&xn.click());let i=k.time-le.t0;le.target===1?le.lights=i<.07?.85:i<.16?.05:i<.22?.7:i<.3?.2:Math.min(1,.2+(i-.3)*2.2):le.lights=Math.max(0,le.lights-n*3);let s=le.mesh.material.uniforms;s.uLights.value=le.lights;let r=hd(),a=pt(-1,5,Math.asin(ze(q.uSunDisc.value.y,-1,1))*57.3)*q.uSunDisc.value.w,o=Oe(.42,1,a)*(1-.35*q.uNight.value)/le.ref;s.uVanLight.value.set(r[0]*o,r[1]*o,r[2]*o);let l=le.lights*s.uReady.value*Q.lightPower,c=kr(Q.headColor),u=kr(Q.windowColor);s.uHeadCol.value.set(c[0],c[1],c[2]),s.uWinCol.value.set(u[0],u[1],u[2]),q.uHeadCol.value.set(c[0],c[1],c[2]),q.uWinCol.value.set(u[0],u[1],u[2]),q.uHead.value.set(le.lamp.x,le.lamp.y,le.lamp.z,l*34),q.uHead2.value.set(le.lamp2.x,le.lamp2.y,le.lamp2.z,l*34),le.beams.forEach(d=>{d.visible=l>.001,d.material.uniforms.uOn.value=l*(.35+.65*q.uNight.value)*(1+1.6*se.over),d.material.uniforms.uCol.value.set(c[0],c[1]*.97,c[2]*.95)}),q.uVanGlow.value.set(le.inside.x,le.inside.y,le.inside.z,l*1.4),q.uVanPos.value.w=Q.van?(.55*pt(-1,6,Math.asin(ze(q.uSunDir.value.y,-1,1))*57.3)+.2)*(1-.6*se.over):0}function dd(n,e){if(!le.mesh||!Q.van)return!1;let t=new Fs;t.setFromCamera(Ko(n,e),Xe);let i=t.intersectObject(le.mesh)[0],s=le.hitBox||[0,1,0,1];return!!(i&&i.uv&&i.uv.x>s[0]&&i.uv.x<s[1]&&i.uv.y>s[2]&&i.uv.y<s[3])}var fx=mt+`
  attribute vec3 color; attribute float aWing;
  attribute vec3 iP; attribute vec3 iX; attribute vec3 iY; attribute vec3 iZ; attribute vec2 iF;
  varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vWingV;
  void main(){
    vec3 p = position; vec3 n = normal;

    if (abs(aWing) > 0.0) {
      float s = sign(p.x);
      float ang = iF.x*s*(0.35 + 0.65*abs(aWing));
      float c = cos(ang), sn = sin(ang);
      p = vec3(p.x*c - p.y*sn*s*s, p.x*sn + p.y*c, p.z);
      n = vec3(n.x*c - n.y*sn, n.x*sn + n.y*c, n.z);
    }
    p *= iF.y;
    vec3 w = iP + iX*p.x + iY*p.y + iZ*p.z;
    vWP = w; vN = normalize(iX*n.x + iY*n.y + iZ*n.z); vC = color; vWingV = abs(aWing);
    gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.0);
  }`,px=mt+`
  uniform vec3 uTint;
  varying vec3 vWP; varying vec3 vN; varying vec3 vC; varying float vWingV;
  void main(){
    vec3 V = normalize(cameraPosition - vWP);
    vec3 N = normalize(vN); if (dot(N, V) < 0.0) N = -N;
    vec3 alb = vC*uTint;
    float sh = shadowAt(vWP, 0.002, 1.2)*cloudAt(vWP);
    vec3 c = sunLight(alb, N, V, sh, 0.6, 0.6*vWingV, alb*vec3(1.6, 1.4, 1.1));
    c += alb*(1.0/PI)*shIrr(N);
    c = mix(c, fogColor(-V), fogAmount(vWP));
    gl_FragColor = vec4(c, 1.0);
  }`;function qh(){let n=[],e=[],t=[],i=[],s=[],r=(d,h,f,g)=>{let _=n.length/3;d.forEach(m=>{n.push(...m.p),e.push(...m.n),t.push(...f),i.push(g?m.w:0)}),h.forEach(m=>s.push(_+m[0],_+m[1],_+m[2]))},a=(d,h,f)=>Array.from({length:6},(g,_)=>{let m=_/6*Math.PI*2;return{p:[Math.cos(m)*h,Math.sin(m)*h*.85,d],n:[Math.cos(m),Math.sin(m),0]}}),o=[[-.16,.012],[-.08,.04],[.02,.05],[.1,.038],[.15,.028],[.19,.012]],l=[],c=[];o.forEach(([d,h])=>l.push(...a(d,h)));for(let d=0;d<o.length-1;d++)for(let h=0;h<6;h++){let f=d*6+h,g=d*6+(h+1)%6,_=f+6,m=g+6;c.push([f,_,g],[g,_,m])}r(l,c,[.05,.05,.055],!1),r([{p:[0,.005,-.15],n:[0,1,0]},{p:[-.05,0,-.27],n:[0,1,0]},{p:[0,.003,-.22],n:[0,1,0]},{p:[.05,0,-.27],n:[0,1,0]}],[[0,1,2],[0,2,3]],[.04,.04,.045],!1);for(let d of[-1,1]){let h=[{p:[d*.03,.01,.06],n:[0,1,0],w:.1},{p:[d*.03,.01,-.06],n:[0,1,0],w:.1},{p:[d*.2,0,.03],n:[0,1,0],w:.55},{p:[d*.2,0,-.08],n:[0,1,0],w:.55},{p:[d*.38,-.01,-.06],n:[0,1,0],w:1}];r(h,[[0,2,1],[1,2,3],[2,4,3]],[.055,.055,.06],!0)}let u=new gn;return u.setAttribute("position",new ct(n,3)),u.setAttribute("normal",new ct(e,3)),u.setAttribute("color",new ct(t,3)),u.setAttribute("aWing",new ct(i,1)),u.setIndex(s),u}function mx(){let n=[],e=(o,l,c,u,d,h,f,g=10)=>{let _=new vr(1,g,Math.max(6,g-2));_.scale(o,l,c),_.translate(u,d,h);let m=new Float32Array(_.attributes.position.count*3);for(let p=0;p<m.length;p+=3)m.set(f,p);_.setAttribute("color",new yt(m,3)),_.setAttribute("aWing",new yt(new Float32Array(_.attributes.position.count),1)),_.deleteAttribute("uv"),n.push(_)},t=[.3,.12,.05],i=[.55,.45,.35],s=[.08,.05,.03];e(.045,.04,.09,0,.04,0,t),e(.035,.032,.04,0,.055,.095,t),e(.012,.016,.01,-.02,.085,.09,s,6),e(.012,.016,.01,.02,.085,.09,s,6),e(.03,.022,.06,0,.025,.01,i);for(let o=0;o<7;o++){let l=o/6,c=-.4-l*2.4,u=.11;e(.032+.012*Math.sin(l*3),.03,.04,0,.05+Math.sin(-c)*u*.9*l+.02,-.09-Math.cos(c)*u*l*.6-.02,t,8)}for(let[o,l]of[[-.035,.05],[.035,.05],[-.04,-.05],[.04,-.05]])e(.012,.012,.03,o,.008,l,t,6);let r=gx(n),a=new gn;for(let o of["position","normal","color","aWing"])a.setAttribute(o,r.attributes[o]);return a.setIndex(r.index),a}function gx(n){let e=0,t=0;n.forEach(d=>{e+=d.attributes.position.count,t+=d.index.count});let i=new Zt,s=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*3),o=new Float32Array(e),l=new Uint32Array(t),c=0,u=0;return n.forEach(d=>{s.set(d.attributes.position.array,c*3),r.set(d.attributes.normal.array,c*3),a.set(d.attributes.color.array,c*3),o.set(d.attributes.aWing.array,c);let h=d.index.array;for(let f=0;f<h.length;f++)l[u+f]=h[f]+c;c+=d.attributes.position.count,u+=h.length}),i.setAttribute("position",new yt(s,3)),i.setAttribute("normal",new yt(r,3)),i.setAttribute("color",new yt(a,3)),i.setAttribute("aWing",new yt(o,1)),i.setIndex(new yt(l,1)),i}function Sc(n,e,t){["iP","iX","iY","iZ"].forEach(r=>{let a=new Mt(new Float32Array(e*3),3);a.setUsage(Os),n.setAttribute(r,a)});let i=new Mt(new Float32Array(e*2),2);i.setUsage(Os),n.setAttribute("iF",i),n.instanceCount=e;let s=new dt(n,Qt(fx,px,{uTint:{value:new C(...t)}},{side:Ut}));return s.frustumCulled=!1,s}function bc(n,e,t,i,s,r,a){let o=n.geometry,l=i.clone().normalize(),c=new C().crossVectors(s,l).normalize(),u=new C().crossVectors(l,c);o.attributes.iP.setXYZ(e,t.x,t.y,t.z),o.attributes.iX.setXYZ(e,c.x,c.y,c.z),o.attributes.iY.setXYZ(e,u.x,u.y,u.z),o.attributes.iZ.setXYZ(e,l.x,l.y,l.z),o.attributes.iF.setXY(e,r,a)}function wc(n){["iP","iX","iY","iZ","iF"].forEach(e=>n.geometry.attributes[e].needsUpdate=!0)}var qe={birds:[],swallows:[],perches:[],trunk:[],sq:null},Tc=new C(0,1,0);function Yh(n,e){let t=n.length-1,i=ze(e,0,.99999)*t,s=Math.floor(i),r=i-s,a=h=>n[ze(h,0,t)],o=a(s-1),l=a(s),c=a(s+1),u=a(s+2),d=(h,f,g,_)=>.5*(2*f+(-h+g)*r+(2*h-5*f+4*g-_)*r*r+(-h+3*f-3*g+_)*r*r*r);return new C(d(o.x,l.x,c.x,u.x),d(o.y,l.y,c.y,u.y),d(o.z,l.z,c.z,u.z))}function fd(){let n=Jc,e=Ot.uTreeM.value,t=Ot.uCanopyC.value,i=Ot.uCanopyR.value;qe.perches.length=0,qe.trunk.length=0;for(let d of"ab"){let h=n.inst["leaf_"+d].data;for(let f=0;f<h.length;f+=36){let g=new C(h[f+9],h[f+10],h[f+11]).applyMatrix4(e),_=g.clone().sub(t).divide(i);_.length()>.5&&_.y>-.35&&qe.perches.push(g)}}let s=n.parts.trunk.attributes.position.array,r=Ot.uTreeBase.value,a=22,o=Array.from({length:a},()=>[]);for(let d=0;d<s.length;d+=3){let h=new C(s[d],s[d+1],s[d+2]).applyMatrix4(e),f=Math.floor((h.y-r.y)/.25);f>=0&&f<a&&o[f].push(h)}let l=new C(ot.x,0,ot.z),c=null,u=0;for(let d=1;d<a;d++){let h=o[d];if(h.length<24)break;let f=h[0],g=h[0],_=h.reduce((S,R)=>S.add(R),new C).multiplyScalar(1/h.length),m=0,p=0;for(let S of h){let R=Math.hypot(S.x-_.x,S.z-_.z);R>m&&(m=R,f=S)}for(let S of h){let R=Math.hypot(S.x-f.x,S.z-f.z);R>p&&(p=R,g=S)}let M=f.clone(),T=g.clone(),E=[],I=[];for(let S=0;S<8;S++){E=[],I=[];for(let R of h)((R.x-M.x)**2+(R.z-M.z)**2<(R.x-T.x)**2+(R.z-T.z)**2?E:I).push(R);if(!E.length||!I.length)break;M=E.reduce((R,z)=>R.add(z),new C).multiplyScalar(1/E.length),T=I.reduce((R,z)=>R.add(z),new C).multiplyScalar(1/I.length)}let A=Math.hypot(M.x-T.x,M.z-T.z),D,x;if(A<.55||!E.length||!I.length)D=_,x=h;else if(c){let S=Math.hypot(M.x-c.x,M.z-c.z),R=Math.hypot(T.x-c.x,T.z-c.z);[D,x]=S<R?[M,E]:[T,I]}else{let S=Math.hypot(M.x-l.x,M.z-l.z),R=Math.hypot(T.x-l.x,T.z-l.z);[D,x]=S<R?[M,E]:[T,I]}let b=x.map(S=>Math.hypot(S.x-D.x,S.z-D.z)).sort((S,R)=>S-R),P=b[Math.floor(b.length*.35)]*.9;if(d===3&&(u=P),d>4&&(P>Math.max(u,.2)*1.7||c&&Math.hypot(D.x-c.x,D.z-c.z)>.6))break;qe.trunk.push({y:r.y+(d+.5)*.25,x:D.x,z:D.z,r:Math.min(P,.32)}),c=D}qe.sqFace=Math.atan2(ot.z-r.z,ot.x-r.x),qe.birds.forEach(d=>{let h=qe.perches[d.pi%Math.max(1,qe.perches.length)];h&&(d.at=h.clone(),d.p.copy(h),d.state="perch",d.path=null)})}var Dc=14;function vx(n){fd();let e=qh();qe.birdMesh=Sc(e,Dc,[1,1,1]);for(let t=0;t<Dc;t++){let i=Math.floor(Math.random()*1e6),s=qe.perches[i%qe.perches.length];qe.birds.push({state:"perch",pi:i,p:s.clone(),at:s.clone(),timer:2+Math.random()*10,yaw:Math.random()*6.28,path:null,s:0,len:1,phase:Math.random()*6,look:0})}Bt.add(qe.birdMesh),qe.swMesh=Sc(qh(),3,[1,1,1]);for(let t=0;t<3;t++)qe.swallows.push({seed:Math.random()*100,prev:new C});Bt.add(qe.swMesh),qe.sqMesh=Sc(mx(),1,[1,1,1]),qe.sq={t:0},Bt.add(qe.sqMesh)}function xx(n,e){let t=Ot.uCanopyC.value,i=n.clone().sub(t).setY(0).normalize(),s=new C(-i.z,0,i.x).multiplyScalar(Math.random()<.5?-1:1),r=14+Math.random()*18,a=n.clone().addScaledVector(i,r*.6).addScaledVector(s,r*.5).setY(n.y+3+Math.random()*6),o=n.clone().addScaledVector(i,r).addScaledVector(s,-r*.3).setY(n.y+1+Math.random()*5),l=e.clone().sub(t).setY(0).normalize(),c=[n.clone(),n.clone().addScaledVector(i,2.5).setY(n.y+1.2),a,o,e.clone().addScaledVector(l,3).setY(e.y+1.5),e.clone()],u=0;for(let d=1;d<c.length;d++)u+=c[d].distanceTo(c[d-1]);return{pts:c,len:u*1.15}}function _x(n,e){if(!qe.birdMesh)return;qe.birdMesh.geometry.instanceCount=Q.tree?ze(Math.round(Q.birds*(1-.6*se.s[3])),0,Dc):0,qe.swMesh.visible=!!Q.swallows&&se.s[0]+se.s[1]>.5,qe.sqMesh.visible=!!(Q.squirrel&&Q.tree);let t=Math.max(q.uNight.value,se.over*.9),i=(1-pt(1.7,2.3,k.mode))*(1-se.over);qe.birds.forEach((o,l)=>{o.timer-=n;let c=.15,u=new C(Math.sin(o.yaw),0,Math.cos(o.yaw));if(o.state==="perch"){if(o.p.copy(o.at),Math.random()<n*.6&&(o.yaw+=(Math.random()-.5)*1.6),u.set(Math.sin(o.yaw),0,Math.cos(o.yaw)),c=.1+.05*Math.sin(e*3+l),o.timer<0&&t<.3)if(Math.random()<.45){let d=qe.perches.filter(h=>h.distanceTo(o.at)<2.2&&h!==o.at);if(d.length){o.state="hop",o.from=o.at.clone();let h=d[Math.floor(Math.random()*d.length)];o.pi=qe.perches.indexOf(h),o.at=h.clone(),o.s=0}o.timer=1+Math.random()*4}else{o.pi=Math.floor(Math.random()*qe.perches.length);let d=qe.perches[o.pi].clone();o.path=xx(o.at,d),o.at=d,o.s=0,o.state="fly"}}else if(o.state==="hop"){o.s+=n/.35;let d=Math.min(1,o.s);o.p.lerpVectors(o.from,o.at,d).y+=Math.sin(d*Math.PI)*.25,u.copy(o.at).sub(o.from).setY(0).normalize(),o.yaw=Math.atan2(u.x,u.z),c=.9*Math.sin(e*40),o.s>=1&&(o.state="perch",o.timer=2+Math.random()*8)}else{o.s+=n*(8+2*Math.sin(l))*(t>.3?2.5:1)/o.path.len;let d=Math.min(1,o.s),h=Yh(o.path.pts,d),f=Yh(o.path.pts,Math.min(1,d+.01));u.copy(f).sub(h),u.lengthSq()<1e-8&&u.set(0,0,1),o.p.copy(h),o.yaw=Math.atan2(u.x,u.z);let g=pt(.2,.6,Math.sin(e*.9+l*2))*(d>.15&&d<.8?1:0);c=Math.sin(e*13+o.phase)*(.95-.8*g)+.1,d>=1&&(o.state="perch",o.timer=4+Math.random()*14)}bc(qe.birdMesh,l,o.p,u.normalize(),Tc,c,1.6)}),wc(qe.birdMesh);let s=pt(2.2,2.7,k.mode);qe.swallows.forEach((o,l)=>{let c=o.seed,u=s>.5?.55:.32,d=e*u+c,h=new C(2+Math.sin(d*1.3)*14+Math.sin(d*3.1+c)*3,0,-18+Math.cos(d*.9+c)*10+Math.sin(d*2.3)*3);h.y=Nt(h.x,h.z)+(s>.5?3.5:1.6)+Math.sin(d*2.7+c)*(s>.5?1.5:.8);let f=h.clone().sub(o.prev);o.prev.copy(h),f.lengthSq()<1e-8&&f.set(1,0,0);let g=i*(1-s),_=s>.5?Math.sin(e*22+c)*1.1:Math.sin(e*16+c)*(Math.sin(d*4)>0?.9:.15);bc(qe.swMesh,l,h,f.normalize(),Tc,_,g>.3?s>.5?.8:.75:1e-4)}),wc(qe.swMesh);let r=qe.sq,a=qe.trunk;if(a.length>3){r.t+=n;let o=26,l=r.t%o/o,c=Math.max(1,a.length-1.5),u,d,h="climb",f=0,g=qe.sqFace;if(l<.3){let U=qs(l/.3);u=U*c,d=g-.9+Math.sin(U*5)*.8}else if(l<.42)u=c,d=g-.9+Math.sin(5)*.8,h="look";else if(l<.66){let U=qs((l-.42)/.24);u=(1-U)*c,d=g-.9+Math.sin(5-U*4)*.8,h="down"}else l<.9?(u=0,d=g+.5,h="ground",f=Math.sin((l-.66)/.24*Math.PI)):(u=0,d=g-.9,h="ground",f=0);let _=ze(u,0,a.length-1.001),m=Math.floor(_),p=_-m,M=a[m],T=a[Math.min(a.length-1,m+1)],E=Oe(M.x,T.x,p),I=Oe(M.z,T.z,p),A=Oe(M.r,T.r,p)+.02,D=Oe(M.y,T.y,p),x=new C(Math.cos(d),0,Math.sin(d)),b=new C(E+x.x*A,D,I+x.z*A),P=new C(0,h==="down"?-1:1,0).addScaledVector(new C(-x.z,0,x.x),.35),S=x.clone();if(h==="ground"){let U=new C(Math.cos(d),0,Math.sin(d));b=new C(E+U.x*(A+f*2.2),Nt(E,I)+.02,I+U.z*(A+f*2.2)),P=U.clone().multiplyScalar((l-.66)/.24<.5?1:-1),S=Tc.clone()}h==="look"&&P.applyAxisAngle(S,Math.sin(e*2.2)*.5);let R=h==="look"?0:Math.abs(Math.sin(e*15))*.02;b.addScaledVector(S,R);let z=t>.6;bc(qe.sqMesh,0,b,P.normalize(),S,0,z?1e-4:1.6),wc(qe.sqMesh)}}var Lr=new Ft({uniforms:{uSrc:{value:null},uTexel:{value:new ke},uFirst:{value:0}},vertexShader:Hi,fragmentShader:`
    uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uFirst; varying vec2 vUv;
    vec3 s(vec2 o){ return min(texture2D(uSrc, vUv + o*uTexel).rgb, vec3(uFirst > 0.5 ? 24.0 : 1e4)); }
    float w(vec3 c){ return 1.0/(1.0 + dot(c, vec3(0.2126,0.7152,0.0722))); }
    void main(){
      vec3 a = s(vec2(-2,-2)), b = s(vec2(0,-2)), c = s(vec2(2,-2));
      vec3 d = s(vec2(-1,-1)), e = s(vec2(1,-1));
      vec3 f = s(vec2(-2,0)), g = s(vec2(0,0)), h = s(vec2(2,0));
      vec3 i = s(vec2(-1,1)), j = s(vec2(1,1));
      vec3 k = s(vec2(-2,2)), l = s(vec2(0,2)), m = s(vec2(2,2));
      vec3 r;
      if (uFirst > 0.5) {
        a = max(a, 0.0); b = max(b, 0.0); c = max(c, 0.0); d = max(d, 0.0); e = max(e, 0.0); f = max(f, 0.0); g = max(g, 0.0);
        h = max(h, 0.0); i = max(i, 0.0); j = max(j, 0.0); k = max(k, 0.0); l = max(l, 0.0); m = max(m, 0.0);
        if (any(isnan(a+b+c+d+e+f+g+h+i+j+k+l+m))) { gl_FragColor = vec4(0.0); return; }
        vec3 g0 = (d+e+i+j)*0.25, g1 = (a+b+f+g)*0.25, g2 = (b+c+g+h)*0.25, g3 = (f+g+k+l)*0.25, g4 = (g+h+l+m)*0.25;
        float w0 = w(g0)*0.5, w1 = w(g1)*0.125, w2 = w(g2)*0.125, w3 = w(g3)*0.125, w4 = w(g4)*0.125;
        r = (g0*w0 + g1*w1 + g2*w2 + g3*w3 + g4*w4)/(w0+w1+w2+w3+w4);
      } else {
        r = (d+e+i+j)*0.125 + (a+c+k+m)*0.03125 + (b+f+h+l)*0.0625 + g*0.125;
      }
      gl_FragColor = vec4(r, 1.0);
    }`,depthTest:!1,depthWrite:!1}),Ec=new Ft({uniforms:{uSrc:{value:null},uTexel:{value:new ke},uRadius:{value:1}},vertexShader:Hi,fragmentShader:`
    uniform sampler2D uSrc; uniform vec2 uTexel; uniform float uRadius; varying vec2 vUv;
    void main(){
      vec2 t = uTexel*uRadius;
      vec3 c = texture2D(uSrc, vUv).rgb*4.0;
      c += (texture2D(uSrc, vUv+vec2(-t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(t.x,0.)).rgb + texture2D(uSrc, vUv+vec2(0.,-t.y)).rgb + texture2D(uSrc, vUv+vec2(0.,t.y)).rgb)*2.0;
      c += texture2D(uSrc, vUv+vec2(-t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(uSrc, vUv+vec2(-t.x,t.y)).rgb + texture2D(uSrc, vUv+vec2(t.x,t.y)).rgb;
      gl_FragColor = vec4(c/16.0, 1.0);
    }`,blending:is,depthTest:!1,depthWrite:!1,transparent:!0}),Zo=new kt(4,4,nd),Zh=new Ft({uniforms:{uSrc:{value:null},uSun:q.uSunUV},vertexShader:Hi,fragmentShader:`
    uniform sampler2D uSrc; uniform vec3 uSun; varying vec2 vUv;
    void main(){
      if (uSun.z <= 0.0) { gl_FragColor = vec4(0.0); return; }
      vec2 uv = vUv;
      vec2 st = (uSun.xy - uv)/48.0*0.92;
      vec3 acc = vec3(0.0); float w = 1.0;
      for (int i = 0; i < 48; i++) {
        uv += st;
        vec3 s = texture2D(uSrc, uv).rgb;
        float l = dot(s, vec3(0.2126, 0.7152, 0.0722));
        acc += s*smoothstep(5.0, 16.0, l)*w;
        w *= 0.965;
      }
      gl_FragColor = vec4(min(acc/48.0, vec3(6.0))*uSun.z, 1.0);
    }`,depthTest:!1,depthWrite:!1}),ki=new Ft({uniforms:{uScene:{value:null},uBloom:{value:null},uRays:{value:Zo.texture},uRayAmt:q.uRayAmt,uBloomAmt:{value:.05},uExposure:{value:1},uSat:{value:1},uWarm:{value:0},uContrast:{value:1},uVig:{value:.2},uTime:q.uTime,uRes:{value:new ke},uLift:{value:new C},uFade:{value:0}},vertexShader:Hi,fragmentShader:`
    uniform sampler2D uScene; uniform sampler2D uBloom; uniform sampler2D uRays; uniform float uRayAmt; uniform float uBloomAmt; uniform float uExposure;
    uniform float uSat; uniform float uWarm; uniform float uContrast; uniform float uVig; uniform float uTime; uniform vec2 uRes; uniform vec3 uLift; uniform float uFade;
    varying vec2 vUv;
    vec3 RRTAndODTFit(vec3 v){ vec3 a = v*(v + 0.0245786) - 0.000090537; vec3 b = v*(0.983729*v + 0.4329510) + 0.238081; return a/b; }
    vec3 aces(vec3 c){
      const mat3 i = mat3(0.59719,0.07600,0.02840, 0.35458,0.90834,0.13383, 0.04823,0.01566,0.83777);
      const mat3 o = mat3(1.60475,-0.10208,-0.00327, -0.53108,1.10813,-0.07276, -0.07367,-0.00605,1.07602);
      return clamp(o*RRTAndODTFit(i*c), 0.0, 1.0);
    }
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
    void main(){
      vec3 c = texture2D(uScene, vUv).rgb;
      vec3 b = texture2D(uBloom, vUv).rgb;
      if (any(isnan(c))) c = vec3(0.0);
      if (any(isnan(b))) b = vec3(0.0);
      c = mix(c, b, uBloomAmt);
      c += texture2D(uRays, vUv).rgb*uRayAmt;
      c *= uExposure;
      c *= vec3(1.0 + uWarm, 1.0 + uWarm*0.25, 1.0 - uWarm*0.6);
      c = aces(c);
      float l = dot(c, vec3(0.2126,0.7152,0.0722));
      c = mix(vec3(l), c, uSat);
      c = (c - 0.5)*uContrast + 0.5;
      c = c + uLift*(1.0 - c);
      vec2 q = vUv - 0.5; q.x *= uRes.x/uRes.y;
      c *= mix(1.0, smoothstep(1.15, 0.25, length(q)), uVig);
      c = max(c, 0.0);
      c = mix(12.92*c, 1.055*pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c));
      c += (hash(vUv*uRes + fract(uTime)*91.0) - 0.5)*(1.6/255.0);
      c *= 1.0 - uFade;
      gl_FragColor = vec4(c, 1.0);
    }`,depthTest:!1,depthWrite:!1}),zn=[{name:"Noon",rays:.12,sky:"sky_day",sunMul:1,shMul:1,exposure:1.62,cloud:.75,fog:7e-4,bloom:.01,warm:0,sat:1.03,contrast:1,lift:[0,0,.004],fogTint:[.92,.95,1],wind:.62},{name:"Golden hour",rays:.24,sky:"sky_golden",sunMul:.8,shMul:.85,exposure:.66,cloud:.2,fog:.001,bloom:.02,warm:.06,sat:1,contrast:1.06,lift:[.01,.005,0],fogTint:[.92,.9,.84],wind:.7},{name:"Dusk",rays:.18,sky:"sky_dusk",sunMul:1,shMul:1,exposure:.72,cloud:0,fog:55e-5,bloom:.012,warm:0,sat:1.04,contrast:1.06,lift:[.006,.004,.012],fogTint:[.5,.48,.56],wind:.45,minSun:[.55,.28,.14]},{name:"Night",sky:"sky_night",sunMul:1,shMul:1.25,exposure:.36,cloud:0,fog:.0011,bloom:.035,warm:-.07,sat:.78,contrast:1.08,lift:[0,.004,.014],fogTint:[.9,.95,1.05],wind:.32}],yx=[[-62,44],[-25,17],[3,.6],[-4,-16]],Mx=[[2,-40],[0,-26],[-3,-7],[-9,16]];function Jh(n,e){let t=Math.min(n.length-2,Math.max(0,Math.floor(e))),i=ze(e-t,0,1),s=a=>n[ze(a,0,n.length-1)],r=(a,o,l,c,u)=>.5*(2*o+(-a+l)*u+(2*a-5*o+4*l-c)*u*u+(-a+3*o-3*l+c)*u*u*u);return[0,1].map(a=>r(s(t-1)[a],s(t)[a],s(t+1)[a],s(t+2)[a],i))}var Ho=n=>n[0]*.2126+n[1]*.7152+n[2]*.0722,$h=(n,e)=>{let t=qt.degToRad(n),i=qt.degToRad(e);return new C(Math.sin(t)*Math.cos(i),Math.sin(i),-Math.cos(t)*Math.cos(i))};function Lc(n){let e=zn.length-1,t=Math.floor(ze(n,0,e)),i=Math.min(e,t+1),s=qs(ze(n-t,0,1)),r=zn[t],a=zn[i];q.uSkyA.value=r.tex,q.uSkyB.value=a.tex,q.uSkyMix.value=s,q.uSkyDimA.value=1,a.meta.moon&&(q.uSkyMix.value=Math.pow(s,1.7),q.uSkyDimA.value=1-.75*s);let[o,l]=Jh(yx,n),[c,u]=Jh(Mx,n),d=$h(o,l),h=$h(c,u),f=b=>{let P=b.meta.moon?[0,0,0]:b.meta.sunE.map(S=>S*b.sunMul);if(b.minSun)for(let S=0;S<3;S++)P[S]=Math.max(P[S],b.minSun[S]);return P},g=f(r),_=f(a),m=pt(-1.2,1.6,l),p=[0,1,2].map(b=>Oe(g[b],_[b],s)*m),M=pt(-1,6,u)*pt(1.9,2.7,n),T=[.78,.9,1.18].map(b=>b*2.3*M),E=Ho(T)>Ho(p),I=E?h:d,A=E?u:l;q.uSunDir.value.copy(I);let D=E?T:p;q.uSunCol.value.set(D[0],D[1],D[2]),q.uSunDisc.value.set(d.x,d.y,d.z,pt(-1.5,.5,l)*(1-pt(2.2,2.6,n))),q.uSunGlow.value=ze(Ho(p)/5.5,.25,1.4)*Q.sunGlow,q.uSunSize.value=Q.sunSize,q.uMoonSize.value=Q.moonSize,q.uStars.value=Q.stars,q.uGainA.value=r.meta.moon?Q.nightSky:1,q.uGainB.value=a.meta.moon?Q.nightSky:1,q.uRayAmt.value=Oe(r.rays??0,a.rays??0,s)*pt(-.5,3,l)*Q.rays,q.uMoonDisc.value.set(h.x,h.y,h.z,pt(1.95,2.6,n)*pt(-2,1,u));for(let b=0;b<9;b++){let P=r.meta.sh[b],S=a.meta.sh[b];q.uSH.value[b].set(Oe(P[0]*r.shMul,S[0]*a.shMul,s),Oe(P[1]*r.shMul,S[1]*a.shMul,s),Oe(P[2]*r.shMul,S[2]*a.shMul,s))}q.uCloud.value=Oe(r.cloud,a.cloud,s),q.uFog.value=Oe(r.fog,a.fog,s)*Q.haze,q.uFogTint.value.set(Oe(r.fogTint[0],a.fogTint[0],s),Oe(r.fogTint[1],a.fogTint[1],s),Oe(r.fogTint[2],a.fogTint[2],s));let x=ki.uniforms;x.uExposure.value=Oe(r.exposure,a.exposure,s)*Q.exposure,x.uBloomAmt.value=Oe(r.bloom,a.bloom,s),x.uWarm.value=Oe(r.warm,a.warm,s)+Q.warmth,x.uSat.value=Oe(r.sat,a.sat,s),x.uContrast.value=Oe(r.contrast,a.contrast,s),x.uLift.value.set(Oe(r.lift[0],a.lift[0],s),Oe(r.lift[1],a.lift[1],s),Oe(r.lift[2],a.lift[2],s)),Kc=Oe(r.wind,a.wind,s),q.uShadowStr.value=ze((A-.3)/3,0,1)*(E?.75:1),q.uNight.value=pt(2.45,2.95,n)}var Kc=.6,Sx=["spring","summer","autumn","winter"];var se={s:[0,1,0,0],rain:0,snow:0,cover:0,wet:0,over:0,mixS:0,cap:[0,1,0,0],capCover:0,capT:-9,sky:null};function bx(){let n=[0,0,0,0];return n[Math.max(0,Sx.indexOf(Q.season))]=1,{st:n,rain:Q.weather==="rain"?1:0,snow:Q.weather==="snow"?1:0}}function pd(n,e){let t=bx(),i=e?1:1-Math.exp(-n*1.15);for(let c=0;c<4;c++)se.s[c]+=(t.st[c]-se.s[c])*i;let s=e?1:1-Math.exp(-n*.75);se.rain+=(t.rain-se.rain)*s,se.snow+=(t.snow-se.snow)*s,se.over=Math.min(1,se.rain+se.snow),se.rain+se.snow>.001&&(se.mixS=se.snow/(se.rain+se.snow));let r=Math.max(se.s[3],t.snow*.85),a=r>se.cover,o=se.s[3]>=r-.02;se.cover=e?r:se.cover+(r-se.cover)*(1-Math.exp(-n*(a?o?1.1:.09:.22)));let l=t.rain;se.wet=e?l:se.wet+(l-se.wet)*(1-Math.exp(-n*(l>se.wet?.45:.07)))}var Kh=n=>{let e=[0,0,0];return n.forEach((t,i)=>{let s=kr(Q[t]);for(let r=0;r<3;r++)e[r]+=s[r]*se.s[i]}),e};function md(){let n=Kh(["springBlade","bladeColor","autumnBlade","winterBlade"]),e=Kh(["springTip","tipColor","autumnTip","winterTip"]);q.uBlade.value.set(n[0],n[1],n[2]),q.uTip.value.set(e[0],e[1],e[2]);let t=Q.dry;q.uDry.value=ze(se.s[0]*Math.min(t,.03)+se.s[1]*t+se.s[2]*Math.max(t,.42)+se.s[3]*Math.max(t,.55),0,.92),q.uSeason.value.set(se.s[0],se.s[1],se.s[2],se.s[3]),q.uSnow.value=se.cover,q.uWet.value=se.wet,q.uRain.value=se.rain*ze(Q.rainAmount,0,2),q.uSnowFall.value=se.snow*ze(Q.snowAmount,0,2),q.uOver.value=se.over,q.uWxMix.value=se.mixS,q.uYellow.value=se.s[0]*.8}var jh=[1,1.3,.85,.3],Qh=[[1,1,1],[1.07,.98,.88],[.86,.86,1],[.6,.7,1]];function gd(n){let e=Math.floor(ze(n,0,3)),t=Math.min(3,e+1),i=ze(n-e,0,1),s=Oe(jh[e],jh[t],i)*(1+se.mixS*.35*pt(1.5,3,n)),r=[0,1,2].map(c=>Oe(Qh[e][c],Qh[t][c],i)*s);q.uOverGain.value.set(r[0],r[1],r[2]);let a=se.over,o=ki.uniforms;o.uWarm.value+=.035*se.s[2]-.03*se.s[3],o.uSat.value*=1+.04*se.s[0]-.05*se.s[3],o.uExposure.value*=1-.12*se.cover;let l=q.uSH.value;if(a>.001&&se.sky){let c=se.sky.rain.meta.sh,u=se.sky.snow.meta.sh,d=se.mixS;for(let h=0;h<9;h++){let f=l[h];f.set(Oe(f.x,Oe(c[h][0],u[h][0],d)*r[0],a),Oe(f.y,Oe(c[h][1],u[h][1],d)*r[1],a),Oe(f.z,Oe(c[h][2],u[h][2],d)*r[2],a))}q.uSunCol.value.multiplyScalar(1-.9*a),q.uShadowStr.value*=1-.85*a,q.uSunDisc.value.w*=1-a,q.uMoonDisc.value.w*=1-a,q.uStars.value*=1-a,q.uRayAmt.value*=1-a,q.uCloud.value*=1-a,q.uFog.value*=1+a*Oe(2.8,1.7,d),q.uFogTint.value.lerp(new C(1,1,1),a),o.uSat.value*=1-.16*a,o.uContrast.value=Oe(o.uContrast.value,.98,a),o.uWarm.value=Oe(o.uWarm.value,-.02,a*.6),o.uExposure.value*=1+.32*a*(1-d),Kc*=1+a*Oe(.6,-.3,d)}{let c=u=>Math.max(0,.886227*l[0].getComponent(u)+1.023327*l[1].getComponent(u))/Math.PI;q.uSkyAvg.value.set(c(0),c(1),c(2))}if(se.cover>.001){let c=q.uSunDir.value,u=q.uSunCol.value,d=[0,1,2].map(f=>Math.max(0,3.141593*.282095*l[0].getComponent(f)+2.094395*.488603*l[1].getComponent(f))+u.getComponent(f)*Math.max(c.y,0)),h=kr(Q.snowColor);for(let f=0;f<3;f++){let g=se.cover*(h[f]*.85-.08)*d[f]/Math.PI;l[0].setComponent(f,l[0].getComponent(f)+g*1.7725),l[1].setComponent(f,l[1].getComponent(f)-g*1.535)}}}var k={time:0,mode:0,modeTarget:0,intro:0,sit:0,sitTarget:0,sitStart:0,ptr:{x:.5,y:.5,on:!1,down:!1,px:0,py:0,moved:0},look:{x:0,y:0},brush:null,brushPrev:null,brushSpeed:0,moveDir:new ke(1,0),gust:0,ripples:[],rippleIdx:0,lastInteract:0,zoom:1,zoomT:1,aim:new ke,aimT:new ke,baseFov:47},nt,On,Fc,mi,wx=new C;function jc(n){let e=k.time,t=Nt(ot.x,ot.z),i=qs(ze(k.intro,0,1)),s=qs(ze(k.sit,0,1));k.look.x+=(k.ptr.x-.5-k.look.x)*Math.min(1,n*1.8),k.look.y+=(k.ptr.y-.5-k.look.y)*Math.min(1,n*1.8);let r=k.look.x*(1-s*.5),a=k.look.y,o=Math.sin(e*(Math.PI*2/10))*.018*s,l=t+Q.camHeight,c=t+.5+o,u=t+.18,d=Oe(Oe(u,l,i),c,s),h=ot.x+r*.35*(1-s)+s*.25+Math.sin(e*.21)*.04,f=ot.z+s*-1.4;Xe.position.set(h,d,f);let g=ze((1.25-Xe.aspect)/.75,0,1),_=Oe(Oe(2.2,5.5,s),9.5,g)+r*2.8,m=-36,p=Nt(_,m)+Oe(Oe(7.5,2.6,i),6.2,s)-a*1.6+Math.sin(e*.17)*.06;Xe.lookAt(wx.set(_,p,m)),Xe.rotateY(qt.degToRad(-Q.camYaw)),Xe.rotateX(qt.degToRad(Q.camTilt)),Xe.rotateZ(Math.sin(e*.13)*.002+s*.012),k.zoom+=(k.zoomT-k.zoom)*Math.min(1,n*4),k.aim.lerp(k.aimT,Math.min(1,n*4));let M=1-1/k.zoom,T=qt.degToRad(k.baseFov)/2;Xe.rotateY(-k.aim.x*Math.atan(Math.tan(T)*Xe.aspect)*M),Xe.rotateX(k.aim.y*T*M);let E=k.baseFov/k.zoom;if(Math.abs(Xe.fov-E)>1e-4){Xe.fov=E,Xe.updateProjectionMatrix();let I=2*Math.tan(qt.degToRad(E)/2)/cs;q.uPixAng.value=Math.max(I,35e-5),nt&&[nt.near,nt.mid,nt.far,nt.back,nt.stems,nt.patch].forEach(A=>A.material.uniforms.uPix.value=I)}}function vd(n,e){let t=ze(e,1,6),i=k.zoom,s=k.aim.clone();k.zoom=1,k.aim.set(0,0),jc(0),Xe.updateMatrixWorld();let r=n.clone().project(Xe);k.zoom=i,k.aim.copy(s);let a=1-1/t,o=Math.atan(Math.tan(qt.degToRad(k.baseFov)/2)*Xe.aspect),l=qt.degToRad(k.baseFov)/2,c=Math.atan(r.x*Math.tan(o)),u=Math.atan(r.y*Math.tan(l));k.zoomT=t,k.aimT.set(c/(o*a),u/(l*a))}function Ko(n,e){let t=vn.getBoundingClientRect();return new ke((n-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1)}function xd(n,e){if(!Q.tree)return null;let t=Ko(n,e),i=new Fs;i.setFromCamera(t,Xe);let s=Ot.uCanopyC.value,r=Ot.uCanopyR.value,a=i.ray.origin,o=i.ray.direction,l=a.clone().sub(s).divide(r),c=o.clone().divide(r),u=c.dot(c),d=2*l.dot(c),h=l.dot(l)-.8,f=d*d-4*u*h;if(f>0){let p=(-d-Math.sqrt(f))/(2*u);if(p>0)return a.clone().addScaledVector(o,p)}let g=Ot.uTreeBase.value,_=(g.z-a.z)/o.z,m=a.clone().addScaledVector(o,_);return _>0&&Math.abs(m.x-g.x)<1.2&&m.y>g.y&&m.y<s.y?m:null}var di=lt("tip"),Ur={o:new C,d:new C};function Qc(n,e,t=.28){let i=Ko(n,e),s=new C(i.x,i.y,.5);return s.unproject(Xe),Ur.o.copy(Xe.position),Ur.d.copy(s).sub(Xe.position).normalize(),Cv(Ur.o,Ur.d,t)}vn.addEventListener("pointermove",n=>{let e=vn.getBoundingClientRect();k.ptr.x=(n.clientX-e.left)/e.width,k.ptr.y=(n.clientY-e.top)/e.height,k.ptr.px=n.clientX,k.ptr.py=n.clientY,k.ptr.on=!0,di.style.transform=`translate(${n.clientX}px, ${n.clientY}px)`,di.classList.add("on"),k.lastInteract=k.time,xn.rustleKick(Math.hypot(n.movementX||0,n.movementY||0))});vn.addEventListener("pointerleave",()=>{k.ptr.on=!1,di.classList.remove("on")});vn.addEventListener("pointerdown",n=>{if(n.defaultPrevented)return;if(k.ptr.down=!0,di.classList.add("press"),k.ptr.px=n.clientX,k.ptr.py=n.clientY,k.ptr.on=!0,di.style.transform=`translate(${n.clientX}px, ${n.clientY}px)`,k.zoomT<1.5&&xd(n.clientX,n.clientY)){let i=Ot.uTreeBase.value;vd(new C(i.x,i.y+4.2,i.z),3.4),lt("hint").classList.add("gone"),setTimeout(()=>di.classList.remove("press"),260);return}if(dd(n.clientX,n.clientY)){le.manual=!le.manual,xn.click(),setTimeout(()=>di.classList.remove("press"),260);return}let e=Qc(n.clientX,n.clientY);if(e)Ys(e.x,e.z,1);else if(q.uNight.value>.5){let t=Ur.d;Nc(qt.radToDeg(Math.atan2(t.x,-t.z))-4,qt.radToDeg(Math.asin(ze(t.y,-1,1)))+6,{bright:9})}else Ys(Xe.position.x+2,Xe.position.z-14,.8);setTimeout(()=>di.classList.remove("press"),260)});window.addEventListener("pointerup",()=>{k.ptr.down=!1});function _d(n){Q.scroll&&(k.modeTarget=ze(k.modeTarget+n*.0011*Q.scrollSpeed,0,zn.length-1),k.scrubbing=k.time,lt("hint").classList.add("gone"))}window.addEventListener("wheel",n=>{let e=n.target;!e.closest||!e.closest("#page")||e.closest(".ed,.notes")||n.ctrlKey||Q.scroll&&(n.preventDefault(),_d(n.deltaY))},{passive:!1});var Vr=null;vn.addEventListener("touchstart",n=>{n.touches.length===1&&(Vr=n.touches[0].clientY)},{passive:!0});vn.addEventListener("touchmove",n=>{if(Vr!==null&&n.touches.length===1){let e=n.touches[0].clientY;_d((Vr-e)*2.2),Vr=e}},{passive:!0});vn.addEventListener("touchend",()=>{Vr=null});vn.addEventListener("wheel",n=>{if(!n.ctrlKey)return;n.preventDefault();let e=k.zoomT;k.zoomT=ze(k.zoomT*Math.exp(-n.deltaY*.0016),1,6);let t=Ko(n.clientX,n.clientY);k.zoomT>e&&k.aimT.lerp(t.clone().multiplyScalar(1/Math.max(.35,1-1/k.zoomT)).clampScalar(-1,1),.35),k.zoomT<=1.02&&k.aimT.set(0,0),lt("hint").classList.add("gone")},{passive:!1});vn.addEventListener("dblclick",()=>{k.zoomT=1,k.aimT.set(0,0)});function Ys(n,e,t){let i=k.ripples;i[k.rippleIdx%6]={x:n,z:e,t:k.time,a:t},k.rippleIdx++,k.gust=Math.min(1.6,k.gust+.9*t),pi.forEach((s,r)=>{if(r>=(On.count??pi.length))return;let a=Math.hypot(s.x-n,s.z-e);a<9&&Math.random()<.85-a*.06&&setTimeout(()=>yd(r),a/7.5*1e3)}),xn.gust(t),lt("hint").classList.add("gone")}function yd(n){let e=pi[n];k.time-e.blown<26||(e.blown=k.time,On.blownAttr.array[n]=k.time,On.blownAttr.needsUpdate=!0,tx(e.x,e.y+e.h,e.z,26+Math.floor(Math.random()*14)),xn.puff(ze((e.x-Xe.position.x)/12,-.8,.8)))}var Go={slot:0,next:4};function Nc(n,e,t={}){let i=Go.slot++%4,s=t.ang??(Math.random()<.5?-Math.PI*(.62+Math.random()*.22):-Math.PI*(.16+Math.random()*.22));q.uMet.value[i].set(n,e,s,k.time),q.uMetB.value[i].set(26+Math.random()*22,.55+Math.random()*.6,7+Math.random()*10,t.bright??2.5+Math.random()*6)}function Tx(){if(q.uNight.value<.5||Q.meteors<=0){Go.next=k.time+2;return}k.time>Go.next&&(Nc(-55+Math.random()*120,26+Math.random()*40),Math.random()<.25&&setTimeout(()=>Nc(-40+Math.random()*100,30+Math.random()*35),300+Math.random()*700),Go.next=k.time+(2.5+Math.random()*6.5)/Q.meteors)}var xn=(()=>{let n=null,e,t,i,s,r,a,o,l,c,u,d,h,f=!1,g=Q.music!==!1,_=0,m=0,p={day:1,night:0,dusk:0,birds:1},M=[],T=null,E=Z=>440*Math.pow(2,(Z-69)/12);function I(Z,J,ve){let xe=Z.createBuffer(2,Z.sampleRate*J,Z.sampleRate);for(let ce=0;ce<2;ce++){let O=xe.getChannelData(ce),te=0;for(let ne=0;ne<O.length;ne++){let we=Math.random()*2-1;ve?(te=(te+.02*we)/1.02,O[ne]=te*3.5):O[ne]=we}}return xe}function A(Z,J){let ve=n.sampleRate*Z,xe=n.createBuffer(2,ve,n.sampleRate);for(let ce=0;ce<2;ce++){let O=xe.getChannelData(ce);for(let te=0;te<ve;te++)O[te]=(Math.random()*2-1)*Math.pow(1-te/ve,J)}return xe}function D(){n=new(window.AudioContext||window.webkitAudioContext),e=n.createGain(),e.gain.value=0;let Z=n.createDynamicsCompressor();Z.threshold.value=-14,Z.ratio.value=3,e.connect(Z).connect(n.destination),s=n.createConvolver(),s.buffer=A(3.4,2.6);let J=n.createGain();J.gain.value=.55,s.connect(J).connect(e),t=n.createGain(),t.gain.value=Q.natureVol,t.connect(e),i=n.createGain(),i.gain.value=0,i.connect(e);let ve=n.createGain();ve.gain.value=.9,i.connect(ve).connect(s);let xe=n.createBufferSource();xe.buffer=I(n,6,!0),xe.loop=!0,a=n.createBiquadFilter(),a.type="lowpass",a.frequency.value=500,a.Q.value=.6,r=n.createGain(),r.gain.value=.4;let ce=n.createGain();ce.gain.value=.4,xe.connect(a).connect(r).connect(ce).connect(t),xe.start();let O=n.createBufferSource();O.buffer=I(n,4,!1),O.loop=!0;let te=n.createBiquadFilter();te.type="bandpass",te.frequency.value=2600,te.Q.value=.5;let ne=n.createGain();ne.gain.value=.014,O.connect(te).connect(ne).connect(r),O.start();let we=n.createBufferSource();we.buffer=I(n,3,!1),we.loop=!0;let Me=n.createBiquadFilter();Me.type="bandpass",Me.frequency.value=3800,Me.Q.value=.9,o=n.createGain(),o.gain.value=0,we.connect(Me).connect(o).connect(t),we.start();let _e=n.createBufferSource();_e.buffer=I(n,5,!1),_e.loop=!0;let et=n.createBiquadFilter();et.type="bandpass",et.frequency.value=3200,et.Q.value=.35;let Ue=n.createBiquadFilter();Ue.type="highshelf",Ue.frequency.value=6e3,Ue.gain.value=-6,u=n.createGain(),u.gain.value=0,_e.connect(et).connect(Ue).connect(u).connect(t),_e.start();let Je=n.createBufferSource();Je.buffer=I(n,6,!0),Je.loop=!0;let ut=n.createBiquadFilter();ut.type="lowpass",ut.frequency.value=900,d=n.createGain(),d.gain.value=0,Je.connect(ut).connect(d).connect(t),Je.start(),h=n.createGain(),h.gain.value=1,h.connect(t),l=n.createGain(),l.gain.value=0,l.connect(t),[4380,4710].forEach((en,N)=>{let Dt=n.createOscillator();Dt.frequency.value=en;let Ke=n.createGain();Ke.gain.value=0;let gt=n.createOscillator();gt.type="square",gt.frequency.value=27+N*3;let ye=n.createGain();ye.gain.value=.5;let Et=n.createOscillator();Et.type="square",Et.frequency.value=1.3+N*.37;let w=n.createGain();w.gain.value=.5,gt.connect(ye),Et.connect(w);let v=n.createGain();v.gain.value=0,ye.connect(Ke.gain),w.connect(v.gain);let V=n.createStereoPanner();V.pan.value=N?.6:-.5,Dt.connect(Ke).connect(v).connect(V).connect(l),Dt.start(),gt.start(),Et.start()}),c=n.createGain(),c.gain.value=.9;let Ve=n.createBiquadFilter();Ve.type="highpass",Ve.frequency.value=700,c.connect(Ve).connect(t);let Pt=n.createGain();Pt.gain.value=.35,Ve.connect(Pt).connect(s);let It=n.currentTime;[["robin",.45,2],["blackbird",.25,5],["sparrow",-.55,3],["robin",.6,8],["pigeon",-.3,11],["owl",.35,6]].forEach(([en,N,Dt])=>M.push({kind:en,pan:N,next:It+Dt})),ie()}function x(Z,J,ve,xe,ce,O,te=0,ne="sine",we=c){let Me=n.createOscillator();if(Me.type=ne,Me.frequency.setValueAtTime(J,Z),Me.frequency.exponentialRampToValueAtTime(Math.max(40,ve),Z+xe),te){let Ue=n.createOscillator();Ue.frequency.value=te;let Je=n.createGain();Je.gain.value=J*.035,Ue.connect(Je).connect(Me.frequency),Ue.start(Z),Ue.stop(Z+xe+.05)}let _e=n.createGain();_e.gain.setValueAtTime(1e-4,Z),_e.gain.exponentialRampToValueAtTime(ce,Z+Math.min(.012,xe*.3)),_e.gain.exponentialRampToValueAtTime(1e-4,Z+xe);let et=n.createStereoPanner();et.pan.value=O,Me.connect(_e).connect(et).connect(we),Me.start(Z),Me.stop(Z+xe+.02)}let b=(Z,J)=>Z+Math.random()*(J-Z);function P(Z,J){let ve=.085*p.day*p.birds;if(Z.kind==="robin"){let xe=4+Math.floor(b(0,6));for(let ce=0;ce<xe;ce++){let O=b(2300,4800),te=b(.05,.13);x(J,O,O*b(.75,1.35),te,ve*b(.5,1),Z.pan),J+=te+b(.03,.1)}if(Math.random()<.5){let ce=b(3500,5200);for(let O=0;O<9;O++)x(J,ce,ce*.8,.025,ve*.5,Z.pan),J+=.035}return b(2.5,7)}if(Z.kind==="blackbird"){let xe=3+Math.floor(b(0,4));for(let ce=0;ce<xe;ce++){let O=b(1400,2700),te=b(.14,.34);x(J,O,O*b(.85,1.2),te,ve*.9,Z.pan,b(6,11)),J+=te+b(.04,.12)}return b(4,9)}if(Z.kind==="sparrow"){let xe=2+Math.floor(b(0,5)),ce=b(3600,4800);for(let O=0;O<xe;O++)x(J,ce,ce*.62,.035,ve*.7,Z.pan),J+=b(.1,.22);return b(1.5,5)}if(Z.kind==="pigeon"){let xe=[[.32,1],[.5,1.25],[.3,.9],[.3,.9],[.45,1]];for(let[ce,O]of xe)x(J,470*O,520*O,ce,ve*.55,Z.pan,0,"sine"),J+=ce+.12;return b(9,16)}if(Z.kind==="owl"){let xe=.07*p.night;return xe>.005&&(x(J,380,410,.55,xe,Z.pan),J+=1.4,x(J,395,400,.18,xe*.7,Z.pan),J+=.3,x(J,370,415,.9,xe,Z.pan,5)),b(12,22)}return 5}let S=[[50,57,62,66,69,73],[47,54,59,62,66,69],[43,50,55,59,62,66],[45,52,57,61,64,71]],R=[[47,54,59,62,66,69],[43,50,55,59,62,64],[40,47,52,55,59,62],[42,49,54,57,61,64]],z=0,U=0,L=0;function H(Z,J,ve,xe){let ce=n.createBiquadFilter();ce.type="lowpass",ce.frequency.value=520+900*xe,ce.Q.value=.4;let O=n.createGain();O.gain.setValueAtTime(1e-4,J),O.gain.linearRampToValueAtTime(.03,J+2.6),O.gain.setValueAtTime(.03,J+ve-2.5),O.gain.linearRampToValueAtTime(1e-4,J+ve+1.5),ce.connect(O).connect(i),Z.slice(0,4).forEach((te,ne)=>{for(let we of[-7,6]){let Me=n.createOscillator();Me.type=ne===0?"triangle":"sawtooth",Me.frequency.value=E(te),Me.detune.value=we;let _e=n.createGain();_e.gain.value=ne===0?.7:.22,Me.connect(_e).connect(ce),Me.start(J),Me.stop(J+ve+1.6)}})}function G(Z,J,ve,xe){let ce=n.createGain();ce.gain.setValueAtTime(1e-4,J),ce.gain.exponentialRampToValueAtTime(ve,J+.006),ce.gain.exponentialRampToValueAtTime(1e-4,J+2.8);let O=n.createBiquadFilter();O.type="lowpass",O.frequency.setValueAtTime(3200,J),O.frequency.exponentialRampToValueAtTime(700,J+1.2);let te=n.createStereoPanner();te.pan.value=xe,O.connect(ce).connect(te).connect(i),[[1,"triangle",1],[2,"sine",.35],[3,"sine",.12]].forEach(([ne,we,Me])=>{let _e=n.createOscillator();_e.type=we,_e.frequency.value=E(Z)*ne;let et=n.createGain();et.gain.value=Me,_e.connect(et).connect(O),_e.start(J),_e.stop(J+3)})}function ie(){U=n.currentTime+.3,L=setInterval(()=>{if(f)for(;U<n.currentTime+.6;){let Z=p.night>.5,J=(Z?R:S)[z%4],ve=8;H(J,U,ve,p.day*.8+.2);let xe=60/66,ce=Z?3:5,O=new Set;for(let te=0;te<ce;te++){let ne=Math.floor(Math.random()*16);if(O.has(ne))continue;O.add(ne);let we=J.slice(2).map(_e=>_e+12),Me=we[Math.floor(Math.random()*we.length)];G(Me,U+ne*xe*.5,(Z?.03:.045)*b(.6,1),b(-.4,.4))}U+=ve,z++}},120)}function oe(){if(!n||!f)return;let Z=n.currentTime,J=n.createBufferSource();J.buffer=I(n,.05,!1);let ve=n.createBiquadFilter();ve.type="bandpass",ve.frequency.value=2400,ve.Q.value=2;let xe=n.createGain();xe.gain.setValueAtTime(.12,Z),xe.gain.exponentialRampToValueAtTime(1e-4,Z+.04),J.connect(ve).connect(xe).connect(t),J.start(Z),x(Z,120,70,.08,.12,-.1,0,"sine",t)}function ue(Z){if(!n||!f)return;let J=n.currentTime,ve=n.createBufferSource();ve.buffer=I(n,.8,!1);let xe=n.createBiquadFilter();xe.type="lowpass",xe.frequency.value=1400;let ce=n.createGain();ce.gain.setValueAtTime(1e-4,J),ce.gain.exponentialRampToValueAtTime(.05,J+.08),ce.gain.exponentialRampToValueAtTime(1e-4,J+.7);let O=n.createStereoPanner();O.pan.value=Z,ve.connect(xe).connect(ce).connect(O).connect(t),ve.start(J)}return{get on(){return f},get music(){return g},toggle(){return n||D(),f=!f,f&&n.resume(),e.gain.setTargetAtTime(f?1.7:0,n.currentTime,.4),i.gain.setTargetAtTime(f&&g?.55*Q.musicVol:0,n.currentTime,.8),f},toggleMusic(){return g=!g,n&&i.gain.setTargetAtTime(f&&g?.55*Q.musicVol:0,n.currentTime,.8),g},setVolumes(){n&&(t.gain.setTargetAtTime(Q.natureVol,n.currentTime,.1),i.gain.setTargetAtTime(f&&g?.55*Q.musicVol:0,n.currentTime,.2))},update(Z,J,ve,xe){if(p.day=1-pt(1.6,2.4,ve),p.night=pt(2.2,2.8,ve),p.birds=(1.25*se.s[0]+se.s[1]+.5*se.s[2]+.12*se.s[3])*(1-.85*se.over),!n||!f)return;let ce=ze(Z,0,1.6),O=n.currentTime,te=1-.55*Math.max(se.cover,se.snow);a.frequency.setTargetAtTime((280+900*ce*J+120*J)*te,O,.25),r.gain.setTargetAtTime(.12+.45*ce*J,O,.3),m*=Math.exp(-xe*5),o.gain.setTargetAtTime(Math.min(.2,m*.012)*(1-.6*se.cover),O,.05);let ne=(.25*se.s[0]+se.s[1]+.6*se.s[2])*(1-se.over)*(1-se.cover);l.gain.setTargetAtTime(.012*pt(1.4,2.6,ve)*ne,O,.8);let we=ze(se.rain*Q.rainAmount,0,2);if(u.gain.setTargetAtTime(.11*we,O,.6),d.gain.setTargetAtTime(.05*we,O,.8),we>.02){_<O&&(_=O);let Me=18*we;for(;_<O+.12;){let _e=_,et=b(1800,7e3),Ue=b(.004,.012),Je=n.createBufferSource();Je.buffer=T||(T=I(n,.03,!1));let ut=n.createBiquadFilter();ut.type="bandpass",ut.frequency.value=et,ut.Q.value=b(2,6);let Ve=n.createGain();Ve.gain.setValueAtTime(1e-4,_e),Ve.gain.exponentialRampToValueAtTime(b(.02,.09),_e+.001),Ve.gain.exponentialRampToValueAtTime(1e-4,_e+Ue*4);let Pt=n.createStereoPanner();Pt.pan.value=b(-.9,.9),Je.connect(ut).connect(Ve).connect(Pt).connect(h),Je.start(_e),Je.stop(_e+.05),_+=-Math.log(1-Math.random())/Me}}for(let Me of M)if(O>Me.next){let _e=Me.kind==="owl"?p.night<.4:p.day<.2;Me.next=O+(_e?3:P(Me,O+.05))}},rustleKick(Z){k.brush&&(m=Math.min(18,m+Z*.12))},gust(Z){n&&f&&r.gain.setTargetAtTime(.75*Z,n.currentTime,.15)},click:oe,puff:ue,_probe(){let Z=n.createAnalyser();return Z.fftSize=2048,e.connect(Z),Z}}})();function Wo(n){k.modeTarget=ze(n,0,zn.length-1)}var Md=()=>{};(function(){let e=lt("dialSvg"),t=lt("dialSun"),i=lt("dialName"),s=u=>[20+53.3*u,10+34*u-3.6*u*u],r="";for(let u=0;u<=40;u++){let[d,h]=s(u/40*2.35);r+=(u?" L":"M")+d.toFixed(1)+" "+h.toFixed(1)}lt("dialArc").setAttribute("d",r);let a=lt("dialMoon"),o=-1;Md=u=>{let[d,h]=s(Math.min(u,2.35)),f=pt(2.2,2.9,u);t.setAttribute("transform",`translate(${d.toFixed(2)} ${(h+f*16).toFixed(2)})`),t.style.opacity=String(1-f),a.setAttribute("transform",`translate(180 ${(20+(1-f)*30).toFixed(2)})`),a.style.opacity=String(f);let g=Math.round(u);if(g!==o){o=g;let _=document.querySelector(`.dial .stops span[data-v="${g}"]`);i.textContent=_?_.textContent:zn[g].name,document.querySelectorAll(".dial .stops span").forEach(m=>m.classList.toggle("on",+m.dataset.v===g))}};let l=!1,c=u=>{let d=e.getBoundingClientRect();return ze(((u.clientX-d.left)/d.width*200-20)/53.3,0,3)};e.addEventListener("pointerdown",u=>{l=!0,e.setPointerCapture(u.pointerId),Wo(c(u))}),e.addEventListener("pointermove",u=>{l&&Wo(c(u))}),e.addEventListener("pointerup",()=>{l=!1}),document.querySelectorAll(".dial .stops span").forEach(u=>u.addEventListener("click",()=>Wo(+u.dataset.v)))})();var Br=()=>{};(function(){let e=lt("seasonSeg"),t=lt("weatherSeg"),i=lt("wx");!e||!t||(Br=()=>{e.querySelectorAll("[data-season]").forEach(s=>s.classList.toggle("on",s.dataset.season===Q.season)),t.querySelectorAll("[data-weather]").forEach(s=>s.classList.toggle("on",s.dataset.weather===Q.weather)),i&&(i.hidden=!Q.switcher)},e.addEventListener("click",s=>{let r=s.target.closest("[data-season]");r&&(Q.season=r.dataset.season,Br())}),t.addEventListener("click",s=>{let r=s.target.closest("[data-weather]");r&&(Q.weather=r.dataset.weather,Br())}),Br())})();lt("soundBtn").addEventListener("click",()=>{let n=xn.toggle();document.body.classList.toggle("audio",n)});lt("notesBtn").addEventListener("click",()=>lt("notes").classList.toggle("open"));lt("musicBtn").classList.toggle("off",!xn.music);lt("musicBtn").addEventListener("click",()=>{let n=xn.toggleMusic();lt("musicBtn").classList.toggle("off",!n),n&&!xn.on&&lt("soundBtn").click()});lt("gustBtn").addEventListener("click",()=>Ys(Xe.position.x+1.5,Xe.position.z-6,1.3));var Ex=()=>{let n=String(Q.breath||"").split("|").map(e=>e.trim());for(;n.length<4;)n.push("");return n};function eu(){k.sitTarget=1,k.sitStart=k.time,document.body.classList.add("sitting"),lt("done").classList.remove("on"),lt("notes").classList.remove("open"),xn.on||(xn.toggle(),document.body.classList.add("audio"))}function Wr(){k.sitTarget=0,document.body.classList.remove("sitting"),lt("done").classList.remove("on")}lt("sitBtn").addEventListener("click",eu);lt("upBtn").addEventListener("click",Wr);lt("upBtn2").addEventListener("click",Wr);lt("stayBtn").addEventListener("click",()=>{k.sitStart=k.time,lt("done").classList.remove("on")});window.addEventListener("keydown",n=>{n.key==="Escape"&&(Wr(),k.zoomT=1,k.aimT.set(0,0))});function Zs(){let n=vn.parentElement.getBoundingClientRect(),e=Math.max(1,Math.round(n.width)),t=Math.max(1,Math.round(n.height));at.setPixelRatio(zt.dpr),at.setSize(e,t,!1),Or=Math.round(e*zt.dpr),cs=Math.round(t*zt.dpr),Xe.aspect=e/t,k.baseFov=Q.fov*Oe(1,64/47,ze((1.25-Xe.aspect)/.75,0,1)),Xe.fov=k.baseFov/k.zoom,Xe.updateProjectionMatrix(),Fv(),ki.uniforms.uRes.value.set(Or,cs);let i=2*Math.tan(qt.degToRad(Xe.fov)/2)/cs;q.uPixAng.value=Math.max(i,35e-5),nt&&[nt.near,nt.mid,nt.far,nt.back,nt.stems,nt.patch].forEach(s=>s.material.uniforms.uPix.value=i)}window.addEventListener("resize",Zs);window.ResizeObserver&&new ResizeObserver(()=>Zs()).observe(vn.parentElement);var mn={frames:0,acc:0,checked:0,level:0};function Ax(n){if(mn.frames++,mn.acc+=n,mn.acc<2.5)return;let e=mn.acc/mn.frames*1e3;mn.frames=0,mn.acc=0,!(k.time<6)&&e>24&&mn.level<4&&(mn.level++,mn.level===1?(zt.dpr=Math.max(1,zt.dpr*.8),Zs()):mn.level===2?(zt.grass=.65,Uc()):mn.level===3?(zt.dpr=Math.max(.75,zt.dpr*.8),Zs()):mn.level===4&&(zt.grass=.45,Uc()))}function Uc(){for(let n of[nt.near,nt.mid,nt.far,nt.back,nt.stems,nt.patch])n.geometry.instanceCount=Math.floor(n.geometry.userData.full*zt.grass*ze(Q.grassDensity,.15,1))}var ed=new _t,Bc=performance.now(),Rx=0;function Cx(){let n=q.uSunDir.value,e=mi.center;cn.position.copy(e).addScaledVector(n,120),cn.up.set(0,1,0),cn.lookAt(e);let t=mi.radius;cn.left=-t,cn.right=t,cn.top=t,cn.bottom=-t,cn.near=120-t*1.6,cn.far=120+t*1.6+140,cn.updateProjectionMatrix(),cn.updateMatrixWorld(),q.uShadowMat.value.multiplyMatrices(cn.projectionMatrix,cn.matrixWorldInverse)}function Px(n){let e=Cc.uniforms;e.uDt.value=n,e.uBrushOn.value=k.brush?1:0,k.brush&&(e.uB1.value.set(k.brush.x,k.brush.z),e.uB0.value.copy(k.brushPrev?new ke(k.brushPrev.x,k.brushPrev.z):e.uB1.value),e.uMoveDir.value.copy(k.moveDir),e.uSpeed.value=k.brushSpeed,e.uBrushR.value=(.72+Math.min(.6,k.brush.t*.014))*Q.brush),k.ripples.forEach((i,s)=>i&&e.uRip.value[s].set(i.x,i.z,i.t,i.a));let t=qs(ze(k.sit,0,1));e.uSeat.value.set(ot.x+.25,ot.z-1.4,t),hi(Bv,sd),e.uPrev.value=Xs[Fr].texture,Fr^=1,hi(Cc,Xs[Fr]),q.uSim.value=Xs[Fr].texture}var Oc=!1;function Sd(n){requestAnimationFrame(Sd);let e=(n-Bc)/1e3;Bc=n,!Oc&&(bd(Math.min(.05,e)),e<.1&&Ax(e))}function bd(n){k.time+=n;let e=k.time;q.uTime.value=e,k.intro=Math.min(1,k.intro+n/5.2),k.sit+=(k.sitTarget-k.sit)*Math.min(1,n*.55);let t=k.modeTarget-k.mode;if(k.mode+=t*Math.min(1,n*2.6),Math.abs(t)<1e-4&&(k.mode=k.modeTarget),pd(n),Lc(k.mode),md(),gd(k.mode),Td(),hi(rd,Hc),Md(k.mode),k.gust*=Math.exp(-n*.55),q.uWind.value=(Kc*pt(0,1,k.intro*1.3)*Q.wind+k.gust*.55)*(.85+.15*Math.sin(e*.21)),q.uGrow.value=1,jc(n),Xe.updateMatrixWorld(),nt.back.visible=k.sit>.02,k.ptr.on&&k.intro>.35){let s=Qc(k.ptr.px,k.ptr.py);if(di.classList.toggle("sky",!s),s){if(k.brush){let r=s.x-k.brush.x,a=s.z-k.brush.z,o=Math.hypot(r,a);o>1e-4&&k.moveDir.set(r/o,a/o),k.brushSpeed=Oe(k.brushSpeed,o/Math.max(n,.001),.3),o>3?k.brushPrev=null:k.brushPrev={x:k.brush.x,z:k.brush.z}}k.brush=s;for(let r=0;r<(On.count??pi.length);r++){let a=pi[r];Math.abs(a.x-s.x)<.7&&Math.abs(a.z-s.z)<.7&&Math.hypot(a.x-s.x,a.z-s.z)<.55+s.t*.006&&!((a.r*7.77+.13)%1<q.uYellow.value)&&yd(r)}}else k.brush=null,k.brushPrev=null}else k.brush=null,k.brushPrev=null;if(Px(n),nx(n,e),Tx(),dx(n),_x(n,e),xn.update(Ix(Xe.position.x,Xe.position.z,e)+k.gust,q.uWind.value,k.mode,n),k.sitTarget>0){let s=e-k.sitStart,r=s%14/14,a=r<.3?0:r<.43?1:r<.8?2:3,o=lt("breath");o.dataset.ph!==String(a)&&(o.dataset.ph=String(a),o.style.opacity=0,setTimeout(()=>{o.textContent=Ex()[a],o.style.opacity=1},450));let l=Math.max(10,Q.sitSeconds);lt("ringFill").style.width=Math.min(100,s/l*100)+"%",s>l&&!lt("done").classList.contains("on")&&lt("done").classList.add("on"),a===0&&Math.floor(s/14)!==k.lastBreath&&(k.lastBreath=Math.floor(s/14),Ys(Xe.position.x+6,Xe.position.z-26,.7))}se.s.reduce((s,r,a)=>s+Math.abs(r-se.cap[a]),0)+Math.abs(se.cover-se.capCover)>.02&&k.time-se.capT>.25&&(St.last=-9,se.cap=se.s.slice(),se.capCover=se.cover,se.capT=k.time),Cx(),Math.abs(k.mode-St.last)>.03&&(at.setRenderTarget(Hr),at.setClearColor(16777215,1),at.clear(!0,!0,!1),at.render(qo,cn),cx(),St.last=k.mode),(Rx++&(mn.level>=3?1:0))===0&&(at.setRenderTarget(Hr),at.setClearColor(16777215,1),at.clear(!0,!0,!1),at.render(qo,cn)),ed.multiplyMatrices(Xe.projectionMatrix,Xe.matrixWorldInverse).invert(),ad.uniforms.uInvVP.value.copy(ed),at.setRenderTarget(Ws),at.setClearColor(0,1),at.clear(!0,!0,!1),at.render(Bt,Xe),Lr.uniforms.uSrc.value=Ws.texture;for(let s=0;s<En.length;s++){let r=s===0?Ws:En[s-1];Lr.uniforms.uSrc.value=r.texture,Lr.uniforms.uTexel.value.set(1/r.width,1/r.height),Lr.uniforms.uFirst.value=s===0?1:0,hi(Lr,En[s])}for(let s=En.length-1;s>0;s--)Ec.uniforms.uSrc.value=En[s].texture,Ec.uniforms.uTexel.value.set(1/En[s].width,1/En[s].height),hi(Ec,En[s-1]);{let s=new C(q.uSunDisc.value.x,q.uSunDisc.value.y,q.uSunDisc.value.z),r=new C;Xe.getWorldDirection(r);let a=Xe.position.clone().addScaledVector(s,1e3).project(Xe),o=r.dot(s),l=Math.max(Math.abs(a.x),Math.abs(a.y));q.uSunUV.value.set(a.x*.5+.5,a.y*.5+.5,o>.1&&q.uRayAmt.value>.001?pt(1.8,1,l)*q.uSunDisc.value.w:0),q.uSunUV.value.z>0?(Zh.uniforms.uSrc.value=En[0].texture,hi(Zh,Zo)):(at.setRenderTarget(Zo),at.setClearColor(0,1),at.clear(!0,!1,!1))}ki.uniforms.uScene.value=Ws.texture,ki.uniforms.uBloom.value=En[0].texture,ki.uniforms.uFade.value=1-pt(0,.35,k.intro),hi(ki,null)}function Ix(n,e,t){let i=q.uWindDir.value;return pt(.36,.8,Qn(n*.0105*4-i.x*t*.05*4,e*.0105*4-i.y*t*.05*4,2))}function wd(){let n=(se.s[0]+se.s[1]+.35*se.s[2])*(1-se.cover),e=Math.round(ze(Q.flowers,0,2)*n*pi.length/2);if(e!==On.count&&(On.puffs.geometry.instanceCount=e,On.stems.geometry.instanceCount=e,On.count=e),Tt.wild){let t=(se.s[0]+.3*se.s[1]+.06*se.s[2])*(1-se.cover)*ze(Q.wildflowers,0,2)*.75,i=Math.round(Tt.wild.n*ze(t,0,1));Tt.wild.stems.geometry.instanceCount=i,Tt.wild.heads.geometry.instanceCount=i,Tt.wild.stems.visible=Tt.wild.heads.visible=i>0}}var Tt={rain:null,snow:null,fall:null,wild:null};function Td(){if(!Tt.rain)return;let n=ze(q.uRain.value*.55,0,1),e=ze(q.uSnowFall.value*.8,0,1);document.documentElement.style.setProperty("--wxshade",(.22*se.cover+.06*se.over).toFixed(3)),Tt.rain.material.uniforms.uAmt.value=n,Tt.rain.visible=n>.002,Tt.snow.material.uniforms.uAmt.value=e,Tt.snow.visible=e>.002;let t=Tt.fall.material.uniforms,i=ze(Q.leafFall,0,2);t.uLeafAmt.value=ze((se.s[2]*.7+se.s[1]*.025+se.s[3]*.04)*i,0,1),t.uPetalAmt.value=ze(se.s[0]*.5*i,0,1),t.uPetalShare.value=se.s[0],Tt.fall.visible=!!Q.tree&&t.uLeafAmt.value+t.uPetalAmt.value>.002,wd()}var Vi=null;function Dx(){if(Vi)return Vi;let n=new gr(.92,1,96);n.rotateX(-Math.PI/2);let e=new ts({color:16777215,transparent:!0,opacity:.9,depthTest:!1,depthWrite:!1});return Vi=new dt(n,e),Vi.renderOrder=20,Vi.visible=!1,Vi.frustumCulled=!1,Bt.add(Vi),Vi}var os=null;function Ed(){let n=Dx();if(!os||os==="tree"&&!Q.tree||os==="van"&&!Q.van){n.visible=!1;return}let e=os==="tree"?Q.treeX:Q.vanX,t=os==="tree"?Q.treeZ:Q.vanZ,i=os==="tree"?2.6*Q.treeScale:Math.max(1.4,le.W*Q.vanScale*.45);n.position.set(e,Nt(e,t)+.06,t),n.scale.setScalar(i),n.visible=!0}function zc(n,e){let t=(...r)=>!n||r.some(a=>n.includes(a)),i=(r,a)=>{let o=kr(Q[r]);a.set(o[0],o[1],o[2])};i("bladeColor",q.uBlade.value),i("tipColor",q.uTip.value),i("dryColor",q.uDryC.value),q.uDry.value=ze(Q.dry,0,.6),q.uGrassH.value=ze(Q.grassHeight,.2,3),Ot.uSway.value=Q.sway,i("leafTint",Ot.uLeafTint.value),i("barkTint",Ot.uBarkTint.value),i("blossomColor",Ot.uBlossom.value),i("autumnLeafA",Ot.uAutA.value),i("autumnLeafB",Ot.uAutB.value),i("autumnLeafC",Ot.uAutC.value),i("snowColor",q.uSnowCol.value),i("flowerA",q.uFlowerA.value),i("flowerB",q.uFlowerB.value),i("flowerC",q.uFlowerC.value),t("season","weather","switcher")&&Br(),n&&t("blossomColor","autumnLeafA","autumnLeafB","autumnLeafC","snowColor")&&(St.last=-9);let s=qt.degToRad(Q.windDir);if(q.uWindDir.value.set(Math.cos(s),Math.sin(s)),Cc.uniforms.uSpring.value=ze(Q.spring,.2,4),document.body.classList.toggle("nohand",!Q.cursor),t("treeX","treeZ","treeScale","treeTurn","tree"))if(e){let r=qe.birdMesh,a=nt.patch;qe.birdMesh=null,nt.patch=null,Ic(),qe.birdMesh=r,nt.patch=a}else Ic();t("vanX","vanZ","vanScale","vanTurn","van")&&$c(),t("grassDensity")&&Uc(),t("flowers")&&wd(),t("motes")&&(Fc.visible=!!Q.motes),t("fov")&&Zs(),t("leafTint","barkTint")&&(St.last=-9),n&&t("start")&&(k.modeTarget=ze(Q.start,0,zn.length-1)),xn.setVolumes(),Ed()}async function Lx(){let[n,e,t,...i]=await Promise.all([td("tree.bin.gz").then(Tv),Promise.all(["sky_day.json","sky_golden.json","sky_dusk.json","sky_night.json"].map(Ac)),Promise.all(["sky_rain.json","sky_snow.json"].map(Ac)),Pn("trunk_diff.webp"),Pn("trunk_nor.webp"),Pn("branch_diff.webp"),Pn("branch_nor.webp"),Pn("leaf.webp"),Pn("sky_day.webp"),Pn("sky_golden.webp"),Pn("sky_dusk.webp"),Pn("sky_night.webp"),Pn("sky_rain.webp"),Pn("sky_snow.webp")]),s={trunk:ui(i[0],!0,{aniso:8}),trunkN:ui(i[1],!1),branch:ui(i[2],!0),branchN:ui(i[3],!1),leaf:ui(i[4],!0,{clamp:!0})},r=[i[5],i[6],i[7],i[8]].map(l=>ui(l,!1,{clamp:!0,aniso:4}));zn.forEach((l,c)=>{l.tex=r[c],l.meta=e[c]}),q.uSkyR.value=ui(i[9],!1,{clamp:!0,aniso:4}),q.uSkyS.value=ui(i[10],!1,{clamp:!0,aniso:4}),se.sky={rain:{meta:t[0]},snow:{meta:t[1]}};let a=rx(n);mi=ox(a,s),vx(a),lx(),await hx(),nt=Hv(),Bt.add(nt.far,nt.mid,nt.near,nt.back,nt.stems,nt.patch),nt.back.visible=!1,ld(),On=qv(),Bt.add(On.stems,On.puffs),Bt.add(Zc),Fc=ix(),Bt.add(Fc),Tt.wild=Zv(),Bt.add(Tt.wild.stems,Tt.wild.heads),Tt.rain=$v(),Tt.snow=Kv(),Tt.fall=Qv(),Bt.add(Tt.rain,Tt.snow,Tt.fall),Xs.forEach(l=>hi(Uv,l)),q.uSim.value=Xs[0].texture,k.mode=k.modeTarget=ze(+Q.start||0,0,zn.length-1),jn.has("mode")&&(k.mode=k.modeTarget=ze(parseFloat(jn.get("mode")),0,zn.length-1)),(jn.has("still")||!Q.intro)&&(k.intro=1),jn.has("season")&&(Q.season=jn.get("season")),jn.has("weather")&&(Q.weather=jn.get("weather")),pd(0,!0),zc(),Zs(),Lc(0),le.ref=Ho(hd())||1,Lc(k.mode),md(),gd(k.mode),Td(),hi(rd,Hc),jc(.016);let o=[Tt.rain,Tt.snow,Tt.fall,Tt.wild.stems,Tt.wild.heads].filter(l=>!l.visible);o.forEach(l=>l.visible=!0),at.compile(Bt,Xe),o.forEach(l=>l.visible=!1),at.compile(qo,cn),document.body.classList.remove("loading"),setTimeout(()=>document.body.classList.add("ready"),Q.intro?1600:200),Bc=performance.now(),requestAnimationFrame(Sd),Ad()}var Ad=()=>{};window.meadow={cfg:Q,defaults:Rc,ready:new Promise(n=>Ad=n),set(n,e){Object.assign(Q,n),zc(Object.keys(n),e)},reset(){Object.keys(Q).forEach(n=>delete Q[n]),Object.assign(Q,Rc),zc()},pick(n,e){return dd(n,e)?"van":xd(n,e)?"tree":null},ground(n,e){let t=Qc(n,e,0);return t?{x:t.x,z:t.z}:null},screenOf(n){let e=n==="van"?Q.vanX:Q.treeX,t=n==="van"?Q.vanZ:Q.treeZ,i=new C(e,Nt(e,t),t).project(Xe),s=vn.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}},select(n){os=n,Ed()},setSubject:ud,subjectHeight(n){!le.own||!le.aspect||(le.H=ze(+n||3,.3,30),le.W=le.H*le.aspect,$c())},subjectKey(n){le.own&&(le.mesh.material.uniforms.uMode.value=n==="green"?1:n==="none"?3:2)},time:()=>k.mode,setTime(n){k.modeTarget=ze(n,0,zn.length-1)},sitDown:eu,standUp:Wr,sendGust:Ys,step(n=1/60,e=1){Oc=!0;for(let t=0;t<e;t++)bd(n)},run(){Oc=!1}};window.__afield={FX:Tt,WX:se,get step(){return window.meadow.step},run:()=>window.meadow.run(),state:k,U:q,Q:zt,camera:Xe,perf:mn,sendGust:Ys,setMode:Wo,sitDown:eu,standUp:Wr,scene:Bt,renderer:at,composite:ki,IMP:St,VAN:le,audio:xn,LIFE:qe,lookAtPoint:vd,simRT:Xs,simIdx:()=>Fr,get grass(){return nt},get treeInfo(){return mi}};Lx().catch(n=>{console.error(n),window.__bootError=String(n&&n.stack||n);let e=lt("err");e.style.display="grid",e.textContent="Something went wrong: "+(n&&n.message||n)});})();
